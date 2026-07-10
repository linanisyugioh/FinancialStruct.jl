#!/usr/bin/env node
/**
 * 对账：扫所有 status==done|wait_verify 的 task md，验证 proof_paths 全部已 git commit。
 *
 * 用途：
 *   1. 巡检诈降 task（md 声称 done 但代码 untracked / 仅 staged）
 *   2. SKILL.md D.1 规约的执行工具——AI 翻 done 前必须先跑此脚本
 *
 * 跑：
 *   - 全量：node scripts/reconcile-md-vs-git.mjs
 *   - 指定 T-NNN：node scripts/reconcile-md-vs-git.mjs T-365 T-367
 *
 * 输出语义：
 *   - all_committed     – 所有 proof_paths 已 commit 且工作树无修改
 *   - working_dirty     – proof file 在工作树有未 commit 改动（M / ??）
 *   - missing_file      – proof file 在文件系统不存在
 *   - out_of_repo       – frontmatter 标 out_of_repo: true，跳过 git 检查（合规）
 *
 * 退出码：
 *   0 = 全部合规（all_committed / out_of_repo）
 *   1 = 至少一个 task 异常
 */
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { resolve, isAbsolute } from 'node:path';

const ROOT = resolve(process.cwd());
const ARCHIVE_DIR = resolve(ROOT, 'project-memory/开发任务');

const filterTNos = process.argv.slice(2).filter((a) => /^T-\d+$/.test(a));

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

// 一次性批量拉 git 状态，存集合后 O(1) 查。
// 关键：`-c core.quotePath=false` 让 git 含中文路径时输出 UTF-8 不做八进制转义，
// 否则中文 proof_paths 永远跟 tracked set 比对不上 → 误报 'untracked'。
function loadGitState() {
  const tracked = new Set();
  const dirty = new Set();
  try {
    const lsOut = execSync('git -c core.quotePath=false ls-files', { encoding: 'utf8', cwd: ROOT, maxBuffer: 50 * 1024 * 1024 });
    for (const line of lsOut.split('\n')) {
      const p = line.trim();
      if (p) tracked.add(p.replace(/\\/g, '/'));
    }
  } catch {}
  try {
    const stOut = execSync('git -c core.quotePath=false status --porcelain', { encoding: 'utf8', cwd: ROOT, maxBuffer: 50 * 1024 * 1024 });
    for (const line of stOut.split('\n')) {
      if (!line.trim()) continue;
      const p = line.slice(3).trim();
      if (p) dirty.add(p.replace(/\\/g, '/'));
    }
  } catch {}
  return { tracked, dirty };
}

function isGitIgnored(file) {
  try {
    execSync(`git check-ignore "${file}"`, { cwd: ROOT, stdio: ['pipe', 'pipe', 'ignore'] });
    return true;
  } catch {
    return false;
  }
}

function fileGitState(file, gitState) {
  // 返回 'committed_clean' / 'working_dirty' / 'untracked' / 'missing' / 'out_of_repo' / 'gitignored'
  if (isAbsolute(file) || file.startsWith('D:') || file.startsWith('d:')) {
    return existsSync(file) ? 'out_of_repo' : 'missing';
  }
  const norm = file.replace(/\\/g, '/');
  const fullPath = resolve(ROOT, file);
  if (!existsSync(fullPath)) return 'missing';

  if (statSync(fullPath).isDirectory()) {
    for (const d of gitState.dirty) {
      if (d.startsWith(norm.endsWith('/') ? norm : norm + '/')) return 'working_dirty';
    }
    return 'committed_clean';
  }

  if (gitState.dirty.has(norm)) return 'working_dirty';
  if (gitState.tracked.has(norm)) return 'committed_clean';
  // 未追踪——可能是 gitignored（合规：.claude/ 等本地副本）或真 untracked
  if (isGitIgnored(file)) return 'gitignored';
  return 'untracked';
}

function main() {
  const files = readdirSync(ARCHIVE_DIR).filter((f) => /^T-\d+_.+\.md$/.test(f));
  const targets = [];
  for (const f of files) {
    const content = readFileSync(resolve(ARCHIVE_DIR, f), 'utf8');
    const fm = parseFrontmatter(content);
    if (filterTNos.length > 0 && !filterTNos.includes(fm.t_no)) continue;
    if (fm.status !== 'done' && fm.status !== 'wait_verify') continue;
    targets.push({ filename: f, fm });
  }

  const gitState = loadGitState();
  const verdicts = [];
  for (const { fm, filename } of targets) {
    const proofs = Array.isArray(fm.proof_paths) ? fm.proof_paths : [];
    const outOfRepo = String(fm.out_of_repo || '').toLowerCase() === 'true';
    if (outOfRepo) {
      verdicts.push({ tNo: fm.t_no, status: fm.status, verdict: 'out_of_repo', filename, issues: [] });
      continue;
    }
    if (proofs.length === 0) {
      verdicts.push({ tNo: fm.t_no, status: fm.status, verdict: 'no_proof', filename, issues: ['proof_paths empty'] });
      continue;
    }
    const issues = [];
    for (const p of proofs) {
      const s = fileGitState(p, gitState);
      // gitignored 视同 out_of_repo（合规）：.claude/ 等本地副本
      if (s === 'out_of_repo' || s === 'committed_clean' || s === 'gitignored') continue;
      issues.push(`${s}: ${p}`);
    }
    if (issues.length === 0) {
      verdicts.push({ tNo: fm.t_no, status: fm.status, verdict: 'all_committed', filename, issues: [] });
    } else {
      verdicts.push({
        tNo: fm.t_no,
        status: fm.status,
        verdict: 'working_dirty',
        filename,
        issues,
      });
    }
  }

  // 打印
  const groupOK = verdicts.filter((v) => ['all_committed', 'out_of_repo'].includes(v.verdict));
  const groupNG = verdicts.filter((v) => !['all_committed', 'out_of_repo'].includes(v.verdict));

  console.log(`\n${'='.repeat(78)}`);
  console.log(`MD vs Git 对账：${targets.length} 个 done/wait_verify task`);
  console.log('='.repeat(78));
  console.log(`✓ 合规 (committed / out_of_repo): ${groupOK.length}`);
  console.log(`✗ 异常 (working_dirty / missing / no_proof): ${groupNG.length}`);

  if (groupNG.length > 0) {
    console.log('\n--- 异常清单 ---');
    for (const v of groupNG) {
      console.log(`\n[${v.tNo}] (${v.status}) verdict=${v.verdict}`);
      console.log(`  file: ${v.filename}`);
      for (const issue of v.issues) console.log(`    · ${issue}`);
    }
  }

  console.log(`\n${'='.repeat(78)}\n`);

  process.exit(groupNG.length > 0 ? 1 : 0);
}

main();
