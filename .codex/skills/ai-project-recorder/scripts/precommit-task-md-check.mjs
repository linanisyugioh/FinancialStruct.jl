#!/usr/bin/env node
/**
 * pre-commit hook：拒绝 commit 没在 wip/wait_verify task md 的 proof_paths 里出现的源文件。
 *
 * 逼 AI 必须先创/翻 task 再 commit。强约束（可用 git commit --no-verify 绕过，但不推荐）。
 *
 * 跑：自动由 .git/hooks/pre-commit 调用，也可手动 `node scripts/precommit-task-md-check.mjs`
 *
 * 退出码：
 *   0 = 全部 staged 源文件都在某 task md 的 proof_paths 里（合规）
 *   1 = 至少一个 staged 源文件无对应 task md（拒绝 commit）
 *
 * 白名单（自动放行，不要求 task md 引用）：
 *   - project-memory/、scripts/、docs/、.claude/、项目记忆/、开发文档/
 *   - *.md、*.json、*.jsonl、*.yaml、*.yml、*.lock、*.html、*.txt
 */
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { resolve } from 'node:path';

const ROOT = resolve(process.cwd());
const ARCHIVE_DIR = resolve(ROOT, 'project-memory/开发任务');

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

function loadStagedFiles() {
  try {
    const out = execSync('git diff --cached --name-only -z', {
      encoding: 'utf8',
      cwd: ROOT,
      maxBuffer: 50 * 1024 * 1024,
    });
    return out.split('\0').filter((s) => s.trim()).map((s) => s.replace(/\\/g, '/'));
  } catch {
    return [];
  }
}

/** 本次 commit 新增（A）的 task md 文件名（仅 basename）。
 *  用 --diff-filter=A --name-only -z：只出新增文件、NUL 分隔、**不**做八进制转义引号
 *  （非 -z 会把中文路径 开发任务/ 转义成 \345... 导致匹配失败 → T-685 自测踩坑）。 */
function loadAddedTaskFiles() {
  try {
    const out = execSync('git diff --cached --diff-filter=A --name-only -z', {
      encoding: 'utf8', cwd: ROOT, maxBuffer: 50 * 1024 * 1024,
    });
    const added = [];
    for (const raw of out.split('\0')) {
      const p = raw.replace(/\\/g, '/');
      if (!p.includes('/开发任务/') && !p.startsWith('开发任务/')) continue;
      const mm = p.match(/(?:^|\/)(T-\d+_.+\.md)$/);
      if (mm) added.push(mm[1]);
    }
    return added;
  } catch {
    return [];
  }
}

/**
 * 物理门控（T-685）：拒绝引入新撞号。
 * 本次新增的 task md 若其 t_no 已被另一个不同文件占用 → 跨 session 撞号，拒绝 commit。
 * 只查"新增文件"，故历史已存在的重号不会反复误伤（neither-added 不触发）。
 * 修法：跑 `node scripts/alloc-task-id.mjs` 拿一个真正空闲的号，重命名 + 改 frontmatter t_no。
 */
function findTaskNoCollisions() {
  const added = loadAddedTaskFiles();
  if (added.length === 0 || !existsSync(ARCHIVE_DIR)) return [];
  const byNo = new Map(); // t_no -> Set<filename>
  for (const f of readdirSync(ARCHIVE_DIR)) {
    const m = /^(T-\d+)_.+\.md$/.exec(f);
    if (!m) continue;
    if (!byNo.has(m[1])) byNo.set(m[1], new Set());
    byNo.get(m[1]).add(f);
  }
  const collisions = [];
  for (const f of added) {
    const m = /^(T-\d+)_/.exec(f);
    if (!m) continue;
    const files = byNo.get(m[1]);
    if (files && files.size > 1) collisions.push({ tNo: m[1], files: [...files] });
  }
  return collisions;
}

function loadOpenTaskProofs() {
  if (!existsSync(ARCHIVE_DIR)) return new Set();
  const proofs = new Set();
  for (const f of readdirSync(ARCHIVE_DIR).filter((x) => /^T-\d+_.+\.md$/.test(x))) {
    const fm = parseFrontmatter(readFileSync(resolve(ARCHIVE_DIR, f), 'utf8'));
    if (fm.status !== 'wip' && fm.status !== 'wait_verify') continue;
    if (Array.isArray(fm.proof_paths)) {
      for (const p of fm.proof_paths) proofs.add(p.replace(/\\/g, '/'));
    }
  }
  return proofs;
}

function isCovered(file, proofs) {
  if (proofs.has(file)) return true;
  // 接受目录级 proof（proof 列了父目录就算 cover）
  for (const pp of proofs) {
    if (!pp.endsWith('/')) {
      if (file.startsWith(pp + '/')) return true;
    } else {
      if (file.startsWith(pp)) return true;
    }
  }
  return false;
}

function main() {
  const staged = loadStagedFiles();
  if (staged.length === 0) {
    process.exit(0);
  }

  // T-685 · 物理门控：先拦跨 session 撞号（新增 task md 的 t_no 与现有别的文件冲突）。
  const collisions = findTaskNoCollisions();
  if (collisions.length > 0) {
    console.error('');
    console.error('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.error('  ⛔ pre-commit 拒绝：本次新增 task 与现有任务撞号（跨 session 并行取号冲突）：');
    console.error('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    for (const c of collisions) {
      console.error(`    · ${c.tNo} 被多个文件占用：`);
      for (const f of c.files) console.error(`        - ${f}`);
    }
    console.error('');
    console.error('  修法：跑发号器拿一个真正空闲的号，重命名文件 + 改 frontmatter t_no/id：');
    console.error('    node scripts/alloc-task-id.mjs');
    console.error('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.error('');
    process.exit(1);
  }

  const proofs = loadOpenTaskProofs();
  const uncovered = [];
  for (const f of staged) {
    if (!isSourceLike(f)) continue;
    if (!isCovered(f, proofs)) uncovered.push(f);
  }

  if (uncovered.length === 0) {
    process.exit(0);
  }

  console.error('');
  console.error('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.error('  ⛔ pre-commit 拒绝：以下源文件没有对应的 task md proof_paths 引用：');
  console.error('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  for (const f of uncovered) console.error(`    · ${f}`);
  console.error('');
  console.error('  修法（任选其一）：');
  console.error('    1. 创新 task md（project-memory/开发任务/T-NNN_*.md），status: wip，');
  console.error('       proof_paths 列入这些文件');
  console.error('    2. 把这些文件加入某个现有 wip/wait_verify task md 的 proof_paths');
  console.error('    3. 紧急绕过：git commit --no-verify（破坏审计闭环，避免使用）');
  console.error('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.error('');
  process.exit(1);
}

main();
