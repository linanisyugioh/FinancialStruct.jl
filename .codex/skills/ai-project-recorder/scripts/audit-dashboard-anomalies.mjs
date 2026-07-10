#!/usr/bin/env node
/**
 * 扫两类异常 task / 工作树状态，输出 project-memory/runtime/dashboard-anomalies.json
 *
 * 异常类型：
 *   A. fraud_done   - status=done|wait_verify 但 proof_paths 有 working_dirty / untracked
 *   B. bare_run     - 工作树 dirty/untracked 源文件 但**不在任何** wip/wait_verify 的 proof_paths 里
 *
 * 自动跳过：
 *   - .claude/ 整目录（gitignored 本地副本）
 *   - project-memory/ 自身
 *   - scripts/、docs/、*.md、*.json 这种非源码
 *
 * dashboard server 读此 JSON 出"异常 task"区域。
 *
 * 跑：node scripts/audit-dashboard-anomalies.mjs
 * 或：pnpm memory:audit-anomalies
 */
import { readFileSync, writeFileSync, readdirSync, existsSync, statSync, mkdirSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { resolve, dirname } from 'node:path';

const ROOT = resolve(process.cwd());
const ARCHIVE_DIR = resolve(ROOT, 'project-memory/开发任务');
const OUT_FILE = resolve(ROOT, 'project-memory/runtime/dashboard-anomalies.json');

// 路径白名单：以下前缀的 dirty 文件不算 bare_run
const NON_SOURCE_PREFIXES = [
  'project-memory/',
  'scripts/',
  'docs/',
  '.claude/',
  '项目记忆/',
  '开发文档/',
];
const NON_SOURCE_SUFFIXES = ['.md', '.json', '.jsonl', '.yaml', '.yml', '.lock', '.html', '.txt'];

function isSourceLike(p) {
  for (const prefix of NON_SOURCE_PREFIXES) if (p.startsWith(prefix)) return false;
  for (const suffix of NON_SOURCE_SUFFIXES) if (p.endsWith(suffix)) return false;
  return true;
}

function parseFrontmatter(content) {
  const m = content.match(/^---\n([\s\S]*?)\n---/);
  if (!m) return {};
  const obj = {};
  const lines = m[1].split('\n');
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    const km = line.match(/^([a-zA-Z_][a-zA-Z0-9_]*):\s*(.*)$/);
    if (!km) {
      i += 1;
      continue;
    }
    const key = km[1];
    let val = km[2].trim();
    if (val === '') {
      const list = [];
      let j = i + 1;
      while (j < lines.length && /^\s+-\s+/.test(lines[j])) {
        list.push(lines[j].replace(/^\s+-\s+/, '').replace(/^"(.*)"$/, '$1'));
        j += 1;
      }
      obj[key] = list;
      i = j;
      continue;
    }
    if (val.startsWith('"') && val.endsWith('"')) val = val.slice(1, -1);
    obj[key] = val;
    i += 1;
  }
  return obj;
}

function loadGitDirty() {
  const dirty = new Set();
  try {
    // -z: NUL 分隔输出，不引用非 ASCII 路径——避免中文路径被 git 包成 "xxx" 形式
    const out = execSync('git status --porcelain -z', { encoding: 'utf8', cwd: ROOT, maxBuffer: 50 * 1024 * 1024 });
    for (const entry of out.split('\0')) {
      if (!entry.trim()) continue;
      // 格式：XY <space> path（不再有引号包裹）
      const p = entry.slice(3).trim().replace(/\\/g, '/');
      if (p) dirty.add(p);
    }
  } catch {}
  return dirty;
}

function loadAllTasks() {
  if (!existsSync(ARCHIVE_DIR)) return [];
  return readdirSync(ARCHIVE_DIR)
    .filter((f) => /^T-\d+_.+\.md$/.test(f))
    .map((f) => ({ filename: f, fm: parseFrontmatter(readFileSync(resolve(ARCHIVE_DIR, f), 'utf8')) }));
}

function main() {
  const tasks = loadAllTasks();
  const dirty = loadGitDirty();

  // A. fraud_done：只查 wait_verify 状态（最近声称已交付待用户验证的 task）。
  // 不查 done——历史 done task 的 proof_paths 跟当下工作树偶然碰撞是噪音。
  const fraudDone = [];
  for (const { filename, fm } of tasks) {
    if (fm.status !== 'wait_verify') continue;
    if (String(fm.out_of_repo || '').toLowerCase() === 'true') continue;
    const proofs = Array.isArray(fm.proof_paths) ? fm.proof_paths : [];
    const offending = [];
    for (const p of proofs) {
      const norm = p.replace(/\\/g, '/');
      // 绝对路径（仓库外）跳过
      if (/^[A-Za-z]:/.test(p) || p.startsWith('/')) continue;
      if (dirty.has(norm)) offending.push(norm);
    }
    if (offending.length > 0) {
      fraudDone.push({
        t_no: fm.t_no,
        title: fm.title,
        status: fm.status,
        filename,
        offending_files: offending,
      });
    }
  }

  // B. bare_run：工作树 source-like dirty 文件 不在任何 wip/wait_verify proof_paths 里
  const wipProofs = new Set();
  for (const { fm } of tasks) {
    if (fm.status !== 'wip' && fm.status !== 'wait_verify') continue;
    const proofs = Array.isArray(fm.proof_paths) ? fm.proof_paths : [];
    for (const p of proofs) wipProofs.add(p.replace(/\\/g, '/'));
  }

  const bareRun = [];
  for (const file of dirty) {
    if (!isSourceLike(file)) continue;
    if (wipProofs.has(file)) continue;
    // 也接受目录前缀：proof 列了父目录就算 cover
    let covered = false;
    for (const pp of wipProofs) {
      if (file.startsWith(pp.endsWith('/') ? pp : pp + '/')) {
        covered = true;
        break;
      }
    }
    if (!covered) bareRun.push(file);
  }

  // C. stale_current_task：current-task.completedAt 跟 task md 最近 done_at 比对
  // - completedAt > 6h 前 + 期间有更新的 task done_at → stale
  // - taskId 对应 task md 不存在 → stale
  const CURRENT_TASK = resolve(ROOT, 'project-memory/runtime/current-task.json');
  let staleCurrentTask = null;
  if (existsSync(CURRENT_TASK)) {
    try {
      const cur = JSON.parse(readFileSync(CURRENT_TASK, 'utf8'));
      const curCompleted = cur.completedAt ? new Date(cur.completedAt).getTime() : 0;
      const now = Date.now();
      const hoursStale = curCompleted ? (now - curCompleted) / 3600000 : Infinity;

      // 找当前 taskId 是否还存在 task md
      const curTaskExists = tasks.some(({ fm }) => fm.id === cur.taskId);

      // 找最近 done_at 的 task md
      let latestDoneAt = 0;
      let latestDoneTNo = '';
      for (const { fm } of tasks) {
        if (!fm.done_at) continue;
        const t = new Date(fm.done_at).getTime();
        if (Number.isFinite(t) && t > latestDoneAt) {
          latestDoneAt = t;
          latestDoneTNo = fm.t_no;
        }
      }
      const taskAheadHours = latestDoneAt > curCompleted ? (latestDoneAt - curCompleted) / 3600000 : 0;

      const isStale =
        !curTaskExists ||
        (curCompleted > 0 && taskAheadHours > 6); // 当前游标比最近 task done_at 旧 6h+

      if (isStale) {
        staleCurrentTask = {
          current_t_no: cur.t_no || '',
          current_task_id: cur.taskId || '',
          current_completed_at: cur.completedAt || '',
          hours_stale: Math.round(hoursStale * 10) / 10,
          latest_done_t_no: latestDoneTNo,
          latest_done_at: latestDoneAt ? new Date(latestDoneAt).toISOString() : '',
          task_ahead_hours: Math.round(taskAheadHours * 10) / 10,
          current_task_exists: curTaskExists,
        };
      }
    } catch {}
  }

  const anomalies = {
    schemaVersion: 1,
    generatedAt: new Date().toISOString(),
    summary: {
      fraud_done_count: fraudDone.length,
      bare_run_count: bareRun.length,
      stale_current_task: staleCurrentTask ? 1 : 0,
    },
    fraud_done: fraudDone,
    bare_run: bareRun.slice(0, 20), // 上限 20 个，避免 dashboard 卡片过长
    bare_run_total: bareRun.length,
    stale_current_task: staleCurrentTask,
  };

  mkdirSync(dirname(OUT_FILE), { recursive: true });
  writeFileSync(OUT_FILE, JSON.stringify(anomalies, null, 2), 'utf8');

  console.log(`✓ ${OUT_FILE}`);
  console.log(`  fraud_done: ${fraudDone.length}`);
  console.log(`  bare_run:   ${bareRun.length}`);
  if (fraudDone.length > 0) {
    console.log('\n  诈降 task：');
    for (const t of fraudDone) console.log(`    · ${t.t_no} ${t.title?.slice(0, 50)} - ${t.offending_files.length} files dirty`);
  }
  if (bareRun.length > 0) {
    console.log('\n  裸跑代码（前 5）：');
    for (const p of bareRun.slice(0, 5)) console.log(`    · ${p}`);
  }
  if (staleCurrentTask) {
    console.log('\n  ⏱ current-task 游标 stale：');
    console.log(`    当前: ${staleCurrentTask.current_t_no} @ ${staleCurrentTask.current_completed_at}`);
    console.log(`    最近 done: ${staleCurrentTask.latest_done_t_no} @ ${staleCurrentTask.latest_done_at}`);
    console.log(`    落后 ${staleCurrentTask.task_ahead_hours}h`);
    console.log(`    修法：node scripts/flip-tasks-to-wait-verify.mjs ${staleCurrentTask.latest_done_t_no} --update-current-task`);
  }
}

main();
