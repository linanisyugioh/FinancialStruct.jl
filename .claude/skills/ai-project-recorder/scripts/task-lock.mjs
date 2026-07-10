#!/usr/bin/env node
/**
 * Task 跨 session 锁工具。
 *
 * 用法：
 *   node scripts/task-lock.mjs acquire T-NNN <session-tag>
 *   node scripts/task-lock.mjs release T-NNN
 *   node scripts/task-lock.mjs status  T-NNN
 *   node scripts/task-lock.mjs list-locked
 *
 * 在 task md frontmatter 加 / 删 字段：
 *   locked_by: "<session-tag>"
 *   locked_at: "<ISO timestamp>"
 *
 * 同一 task 已被其他 session 锁定时 acquire 会拒绝并 exit 1。
 * stale lock（超过 6 小时）可强制接管：acquire ... --force-stale
 */
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const ROOT = resolve(process.cwd());
const ARCHIVE_DIR = resolve(ROOT, 'project-memory/开发任务');
const STALE_HOURS = 6;

function findFile(tNo) {
  const files = readdirSync(ARCHIVE_DIR);
  return files.find((f) => f.startsWith(`${tNo}_`));
}

function parseFrontmatter(content) {
  const m = content.match(/^---\n([\s\S]*?)\n---/);
  if (!m) return { fm: {}, fmBlock: '', body: content };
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
  return { fm: obj, fmBlock: m[0], body: content.slice(m[0].length) };
}

function rewriteFm(filePath, mutate) {
  const content = readFileSync(filePath, 'utf8');
  const m = content.match(/^---\n([\s\S]*?)\n---/);
  if (!m) throw new Error('no frontmatter');
  const lines = m[1].split('\n');
  const newLines = mutate(lines);
  const out = `---\n${newLines.join('\n')}\n---${content.slice(m[0].length)}`;
  writeFileSync(filePath, out, 'utf8');
}

function setLockField(lines, sessionTag, nowIso) {
  // 先删 locked_by / locked_at（若存在），再追加新值
  const filtered = lines.filter((l) => !/^locked_(by|at):/.test(l));
  filtered.push(`locked_by: "${sessionTag}"`);
  filtered.push(`locked_at: "${nowIso}"`);
  return filtered;
}

function clearLockField(lines) {
  return lines.filter((l) => !/^locked_(by|at):/.test(l));
}

function isStale(lockedAt) {
  if (!lockedAt) return true;
  const diffMs = Date.now() - new Date(lockedAt).getTime();
  return diffMs > STALE_HOURS * 3600 * 1000;
}

function cmdAcquire(tNo, sessionTag, force) {
  const file = findFile(tNo);
  if (!file) {
    console.error(`✗ ${tNo} not found`);
    process.exit(2);
  }
  const fpath = resolve(ARCHIVE_DIR, file);
  const { fm } = parseFrontmatter(readFileSync(fpath, 'utf8'));
  if (fm.locked_by && fm.locked_by !== sessionTag) {
    if (!force && !isStale(fm.locked_at)) {
      console.error(`✗ ${tNo} locked by '${fm.locked_by}' since ${fm.locked_at}; refuse to acquire`);
      console.error(`  hint: add --force-stale if you believe the lock is dead (>${STALE_HOURS}h)`);
      process.exit(1);
    }
    if (isStale(fm.locked_at)) {
      console.error(`! stale lock (>${STALE_HOURS}h) by '${fm.locked_by}', taking over`);
    }
  }
  rewriteFm(fpath, (lines) => setLockField(lines, sessionTag, new Date().toISOString()));
  console.log(`✓ ${tNo} locked by '${sessionTag}'`);
}

function cmdRelease(tNo) {
  const file = findFile(tNo);
  if (!file) {
    console.error(`✗ ${tNo} not found`);
    process.exit(2);
  }
  const fpath = resolve(ARCHIVE_DIR, file);
  rewriteFm(fpath, clearLockField);
  console.log(`✓ ${tNo} unlocked`);
}

function cmdStatus(tNo) {
  const file = findFile(tNo);
  if (!file) {
    console.error(`✗ ${tNo} not found`);
    process.exit(2);
  }
  const fpath = resolve(ARCHIVE_DIR, file);
  const { fm } = parseFrontmatter(readFileSync(fpath, 'utf8'));
  if (!fm.locked_by) {
    console.log(`${tNo}: unlocked`);
  } else {
    const stale = isStale(fm.locked_at) ? ' (STALE)' : '';
    console.log(`${tNo}: locked by '${fm.locked_by}' since ${fm.locked_at}${stale}`);
  }
}

function cmdListLocked() {
  if (!existsSync(ARCHIVE_DIR)) return;
  const files = readdirSync(ARCHIVE_DIR).filter((f) => /^T-\d+_.+\.md$/.test(f));
  let any = false;
  for (const f of files) {
    const { fm } = parseFrontmatter(readFileSync(resolve(ARCHIVE_DIR, f), 'utf8'));
    if (fm.locked_by) {
      const stale = isStale(fm.locked_at) ? ' STALE' : '';
      console.log(`  ${fm.t_no} → ${fm.locked_by} @ ${fm.locked_at}${stale}`);
      any = true;
    }
  }
  if (!any) console.log('  (no locked tasks)');
}

function main() {
  const [cmd, tNo, ...rest] = process.argv.slice(2);
  const force = rest.includes('--force-stale');
  const sessionTag = rest.find((a) => !a.startsWith('--')) || `session-${process.pid}`;

  if (cmd === 'acquire') cmdAcquire(tNo, sessionTag, force);
  else if (cmd === 'release') cmdRelease(tNo);
  else if (cmd === 'status') cmdStatus(tNo);
  else if (cmd === 'list-locked') cmdListLocked();
  else {
    console.error('Usage:');
    console.error('  task-lock.mjs acquire T-NNN <session-tag> [--force-stale]');
    console.error('  task-lock.mjs release T-NNN');
    console.error('  task-lock.mjs status  T-NNN');
    console.error('  task-lock.mjs list-locked');
    process.exit(2);
  }
}

main();
