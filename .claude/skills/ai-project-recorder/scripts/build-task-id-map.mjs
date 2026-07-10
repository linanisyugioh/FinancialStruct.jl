#!/usr/bin/env node
/**
 * 生成 / 增量维护 project-memory/runtime/task-id-map.json
 *
 * 两个数据源（2026-05-17 升级 - 加 archive 自扫）：
 *   1. dev-bus snapshot（首次 bootstrap 用）—— project-memory/archive/dev-bus-snapshot/tasks.json
 *   2. **现行 task md 自扫**—— project-memory/开发任务/T-NNN_<slug>.md（解 frontmatter t_no + id）
 *
 * 不再依赖谁主动调——任何新 task md 文件（无论由本会话还是并行 session 创建），
 * 跑一遍此脚本就自动入 map。
 *
 * 用法：node scripts/build-task-id-map.mjs
 *
 * 幂等：老 T-NNN 永不变。新 slug 续号。冲突（同一 T-NNN 指两个 slug）会报警退出。
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';

const ROOT = resolve(process.cwd());
const SNAPSHOT = resolve(ROOT, 'project-memory/archive/dev-bus-snapshot/tasks.json');
const ARCHIVE_DIR = resolve(ROOT, 'project-memory/开发任务');
const MAP_FILE = resolve(ROOT, 'project-memory/runtime/task-id-map.json');

function loadTasksFromSnapshot() {
  if (!existsSync(SNAPSHOT)) return [];
  const raw = JSON.parse(readFileSync(SNAPSHOT, 'utf8'));
  return Array.isArray(raw.tasks) ? raw.tasks : [];
}

function parseFrontmatter(content) {
  const m = content.match(/^---\n([\s\S]*?)\n---/);
  if (!m) return {};
  const obj = {};
  for (const line of m[1].split('\n')) {
    const km = line.match(/^([a-zA-Z_][a-zA-Z0-9_]*):\s*(.*)$/);
    if (!km) continue;
    let val = km[2].trim();
    if (val.startsWith('"') && val.endsWith('"')) val = val.slice(1, -1);
    obj[km[1]] = val;
  }
  return obj;
}

function loadTasksFromArchive() {
  if (!existsSync(ARCHIVE_DIR)) return [];
  const files = readdirSync(ARCHIVE_DIR).filter((f) => /^T-\d+_.+\.md$/.test(f));
  const out = [];
  for (const f of files) {
    const fm = parseFrontmatter(readFileSync(resolve(ARCHIVE_DIR, f), 'utf8'));
    if (fm.id && fm.t_no) {
      out.push({ id: fm.id, t_no: fm.t_no, wip_at: fm.wip_at, done_at: fm.done_at });
    }
  }
  return out;
}

function loadExistingMap() {
  if (!existsSync(MAP_FILE)) {
    return { schemaVersion: 1, generatedAt: null, slugToTNo: {}, tNoToSlug: {}, nextTNo: 1 };
  }
  return JSON.parse(readFileSync(MAP_FILE, 'utf8'));
}

function pickAnchorDate(task) {
  if (task.wip_at) return task.wip_at;
  if (task.done_at) return task.done_at;
  const m = String(task.id || '').match(/(\d{4}-\d{2}-\d{2})/);
  if (m) return m[1] + 'T00:00:00.000Z';
  return '2026-04-25T00:00:00.000Z';
}

function main() {
  const snapshotTasks = loadTasksFromSnapshot();
  const archiveTasks = loadTasksFromArchive();
  const state = loadExistingMap();

  // 一阶段：archive 现有 md 已带 t_no——若 map 没有则原样写入（保 md 的 t_no 优先）
  const conflicts = [];
  let respectedFromArchive = 0;
  for (const t of archiveTasks) {
    const existing = state.slugToTNo[t.id];
    const existingForTNo = state.tNoToSlug[t.t_no];
    if (existing && existing !== t.t_no) {
      conflicts.push(`slug ${t.id} 已映射 ${existing}，md 写 ${t.t_no}`);
      continue;
    }
    if (existingForTNo && existingForTNo !== t.id) {
      conflicts.push(`T-NNN ${t.t_no} 已映射 ${existingForTNo}，md 又指 ${t.id}`);
      continue;
    }
    if (!existing) {
      state.slugToTNo[t.id] = t.t_no;
      state.tNoToSlug[t.t_no] = t.id;
      const numeric = parseInt(t.t_no.slice(2), 10);
      if (numeric >= state.nextTNo) state.nextTNo = numeric + 1;
      respectedFromArchive += 1;
    }
  }
  if (conflicts.length > 0) {
    console.error('⚠ T-NNN 冲突——脚本不会自动修，需人工解决：');
    for (const c of conflicts) console.error('   · ' + c);
    process.exit(2);
  }

  // 二阶段：snapshot 的 slug 若仍无 T-NNN，按 anchor date 续号
  const snapshotNew = snapshotTasks
    .filter((t) => t.id && !state.slugToTNo[t.id])
    .map((t) => ({ id: t.id, anchor: pickAnchorDate(t) }))
    .sort((a, b) => (a.anchor !== b.anchor ? (a.anchor < b.anchor ? -1 : 1) : a.id < b.id ? -1 : 1));

  let newFromSnapshot = 0;
  for (const { id } of snapshotNew) {
    const tNo = `T-${String(state.nextTNo).padStart(3, '0')}`;
    state.slugToTNo[id] = tNo;
    state.tNoToSlug[tNo] = id;
    state.nextTNo += 1;
    newFromSnapshot += 1;
  }

  state.schemaVersion = 1;
  state.generatedAt = new Date().toISOString();

  mkdirSync(dirname(MAP_FILE), { recursive: true });
  writeFileSync(MAP_FILE, JSON.stringify(state, null, 2), 'utf8');

  console.log(`✓ ${MAP_FILE}`);
  console.log(`  total: ${Object.keys(state.slugToTNo).length}`);
  console.log(`  respected from archive md t_no: ${respectedFromArchive}`);
  console.log(`  assigned from snapshot anchor: ${newFromSnapshot}`);
  console.log(`  next T-NNN: T-${String(state.nextTNo).padStart(3, '0')}`);
}

main();
