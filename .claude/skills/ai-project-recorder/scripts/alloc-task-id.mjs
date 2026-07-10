#!/usr/bin/env node
/**
 * 原子任务发号器（根治跨 session 撞号 · T-684）。
 *
 * 撞号根因：多个并行 session 各自"读最大号 → +1"，没有跨 session 的发号锁，
 * 几乎同时取号就拿到同一个号（叫号机卡顿给俩人同一张号）。
 *
 * 本器用 mkdir 互斥锁（mkdir 在 Windows/POSIX 都是原子操作，已存在即抛 EEXIST）
 * 串行化"读最大号 → 预留 → +1"这段临界区，并把预留写进 reservations.json，
 * 关闭"已预留但 task md 还没落盘"的窗口期——下一个发号者即便在那一瞬来取号，
 * 也会看到预留、跳过该号。
 *
 * 用法:
 *   node scripts/alloc-task-id.mjs [--tag <session>]
 * 输出（stdout 只打这一行，便于脚本/AI 直接取用）:
 *   T-684
 *
 * 取号后请尽快创建 project-memory/开发任务/T-684_<slug>.md；落盘后预留会被自动回收。
 * 锁/预留是本机 runtime 状态（不入库），覆盖同机并行 session（撞号的真实场景）。
 */
import { mkdirSync, rmdirSync, readdirSync, readFileSync, writeFileSync, existsSync, statSync } from 'node:fs';
import { resolve } from 'node:path';
// 注意：锁目录恒为空，释放用 rmdirSync（空目录）。不用 rmSync({recursive,force})——
// 实测 Windows 上它对空目录"报成功但实际没删"（exists 仍 true），会导致锁永不释放、后续发号超时（T-684 踩坑）。

const ROOT = resolve(process.cwd());
const ARCHIVE_DIR = resolve(ROOT, 'project-memory/开发任务');
const RUNTIME_DIR = resolve(ROOT, 'project-memory/runtime');
const LOCK_DIR = resolve(RUNTIME_DIR, '.task-id-lock');
const RES_FILE = resolve(RUNTIME_DIR, 'task-id-reservations.json');

const LOCK_STALE_MS = 60_000;        // 锁超 60s 视为死锁，可接管（持锁进程崩了不至于卡死）
const RES_STALE_MS = 6 * 3600_000;   // 预留超 6h 仍未落盘 → 失效回收（取了号没建 md）
const MAX_WAIT_MS = 10_000;          // 抢锁最长等 10s

/** 同步阻塞 sleep（一次性脚本，用 Atomics.wait 真睡，不忙等烧 CPU）。 */
function sleep(ms) {
  Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
}

function acquireLock() {
  const start = Date.now();
  for (;;) {
    try {
      mkdirSync(LOCK_DIR); // 原子：已存在即抛 EEXIST
      return;
    } catch (e) {
      if (e.code !== 'EEXIST') throw e;
      // 死锁接管：锁目录太老（持锁者崩了）
      try {
        const age = Date.now() - statSync(LOCK_DIR).mtimeMs;
        if (age > LOCK_STALE_MS) { rmdirSync(LOCK_DIR); continue; }
      } catch { /* 锁刚被别人释放，重试即可 */ }
      if (Date.now() - start > MAX_WAIT_MS) throw new Error('task-id 发号锁等待超时（疑似死锁，请检查 .task-id-lock）');
      sleep(80);
    }
  }
}
function releaseLock() { try { rmdirSync(LOCK_DIR); } catch { /* noop */ } }

/** 扫描已落盘 task md 的最大号 + 全部已用号集合。 */
function scanFiles() {
  let max = 0;
  const ids = new Set();
  if (existsSync(ARCHIVE_DIR)) {
    for (const f of readdirSync(ARCHIVE_DIR)) {
      const m = /^T-(\d+)_.+\.md$/.exec(f);
      if (m) { const n = parseInt(m[1], 10); ids.add(n); if (n > max) max = n; }
    }
  }
  return { max, ids };
}

function loadReservations() {
  try {
    const j = JSON.parse(readFileSync(RES_FILE, 'utf8'));
    return Array.isArray(j.reservations) ? j.reservations : [];
  } catch { return []; }
}

/** 回收已落盘 / 过期的预留。 */
function pruneReservations(list, fileIds) {
  const now = Date.now();
  return list.filter((r) =>
    typeof r?.id === 'number'
    && !fileIds.has(r.id)                                   // 已落盘 → 文件扫描已覆盖
    && (now - new Date(r.at).getTime()) < RES_STALE_MS,     // 过期未落盘 → 失效
  );
}

function main() {
  const tagIdx = process.argv.indexOf('--tag');
  const tag = tagIdx >= 0 ? (process.argv[tagIdx + 1] || `session-${process.pid}`) : `session-${process.pid}`;

  if (!existsSync(RUNTIME_DIR)) mkdirSync(RUNTIME_DIR, { recursive: true });

  acquireLock();
  try {
    const { max: maxFile, ids: fileIds } = scanFiles();
    const reservations = pruneReservations(loadReservations(), fileIds);
    const maxRes = reservations.reduce((m, r) => Math.max(m, r.id), 0);
    const next = Math.max(maxFile, maxRes) + 1;

    reservations.push({ id: next, at: new Date().toISOString(), tag });
    writeFileSync(RES_FILE, JSON.stringify({ reservations, updatedAt: new Date().toISOString() }, null, 2), 'utf8');

    process.stdout.write(`T-${next}\n`);
  } finally {
    releaseLock();
  }
}

main();
