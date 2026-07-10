#!/usr/bin/env node
/**
 * 扫 project-memory/开发任务/T-NNN_<slug>.md 全部归档，重生 05_开发任务总表.md
 *
 * 这是 A 方案下的索引重生：05 总表是**自动派生**的，不允许手改。任务真源在归档文件。
 *
 * 跑：node scripts/rebuild-task-index.mjs
 * 或：pnpm memory:rebuild-index
 *
 * 输出列必须 >= 11 列以满足 dashboard parseTaskTable 硬约束（serve_wiki_browser.mjs）。
 */
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { resolve } from 'node:path';

const ROOT = resolve(process.cwd());
const ARCHIVE_DIR = resolve(ROOT, 'project-memory/开发任务');
const TARGET = resolve(ROOT, 'project-memory/05_开发任务总表.md');

const STATUS_LABEL = {
  done: '已完成',
  wait_verify: '待验证',
  wip: '进行中',
  planned: '未开始',
  blocked: '阻塞中',
  cancelled: '已取消',
};

function escapePipe(s) {
  return String(s ?? '').replace(/\|/g, '\\|').replace(/\n/g, ' ');
}

function parseFrontmatter(content) {
  // 取首尾两个 --- 之间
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
      // 多行 list（缩进 -）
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
    // 去引号
    if (val.startsWith('"') && val.endsWith('"')) val = val.slice(1, -1);
    obj[key] = val;
    i += 1;
  }
  return obj;
}

function shortDate(s) {
  if (!s) return '';
  const m = String(s).match(/^\d{4}-\d{2}-\d{2}/);
  return m ? m[0] : String(s).slice(0, 10);
}

function riskLabel(status) {
  if (status === 'wip') return '进行中';
  if (status === 'wait_verify') return '待验证';
  if (status === 'blocked') return '阻塞';
  if (status === 'planned') return '未排期';
  if (status === 'cancelled') return '已取消';
  return '';
}

function tNoNumeric(tNo) {
  const m = String(tNo || '').match(/T-(\d+)/);
  return m ? parseInt(m[1], 10) : 9e9;
}

function main() {
  const files = readdirSync(ARCHIVE_DIR).filter((f) => /^T-\d+_.+\.md$/.test(f));
  const rows = [];
  const stats = { done: 0, wait_verify: 0, wip: 0, planned: 0, blocked: 0, cancelled: 0, other: 0 };

  for (const f of files) {
    const fpath = resolve(ARCHIVE_DIR, f);
    const content = readFileSync(fpath, 'utf8');
    const fm = parseFrontmatter(content);
    if (!fm.t_no || !fm.id) continue;
    if (stats[fm.status] !== undefined) stats[fm.status] += 1;
    else stats.other += 1;
    rows.push({
      t_no: fm.t_no,
      slug: fm.id,
      title: fm.title || '',
      phase: fm.phase || '',
      status: fm.status || 'planned',
      priority: fm.priority || '',
      wip_at: fm.wip_at || '',
      done_at: fm.done_at || '',
      created_at: fm.created_at || '',
      proof_count: Array.isArray(fm.proof_paths) ? fm.proof_paths.length : 0,
      filename: f,
    });
  }

  rows.sort((a, b) => tNoNumeric(a.t_no) - tNoNumeric(b.t_no));

  const total = rows.length;
  const header = [
    '# 开发任务总表',
    '',
    `> **自动生成**，不要手改。修改任务请直接编辑 \`project-memory/开发任务/T-NNN_<slug>.md\`，然后跑 \`pnpm memory:rebuild-index\` 重建本表。`,
    `> 上次重建：${new Date().toISOString()}`,
    `> 共 ${total} 条任务：${Object.entries(stats)
      .filter(([, n]) => n > 0)
      .map(([k, n]) => `${STATUS_LABEL[k] || k} ${n}`)
      .join(' · ')}`,
    '',
    '| 任务编号 | 任务名称 | 所属模块 | 来源需求/决策 | 任务目标 | 当前状态 | 风险说明 | 交付结果 | 开始时间 | 更新时间 | 对应归档文件 |',
    '|---|---|---|---|---|---|---|---|---|---|---|',
  ];

  const tableRows = rows.map((r) => {
    const goal = escapePipe(r.title.slice(0, 40));
    const statusLabel = escapePipe(STATUS_LABEL[r.status] || r.status);
    const archiveLink = `[开发任务/${r.filename}](./开发任务/${r.filename})`;
    return `| ${r.t_no} | ${escapePipe(r.title)} | ${escapePipe(r.phase)} | \`${escapePipe(r.slug)}\` | ${goal} | ${statusLabel} | ${riskLabel(r.status)} | ${r.proof_count > 0 ? `${r.proof_count} proof` : ''} | ${shortDate(r.wip_at || r.created_at)} | ${shortDate(r.done_at || r.wip_at)} | ${archiveLink} |`;
  });

  writeFileSync(TARGET, [...header, ...tableRows, ''].join('\n'), 'utf8');

  console.log(`✓ ${TARGET}`);
  console.log(`  ${total} task indexed`);
  for (const [k, n] of Object.entries(stats)) {
    if (n > 0) console.log(`    ${STATUS_LABEL[k] || k}: ${n}`);
  }

  // T-383 · 收尾自动 chain audit-dashboard-anomalies 刷 dashboard JSON 缓存
  const AUDIT = resolve(ROOT, 'scripts/audit-dashboard-anomalies.mjs');
  if (existsSync(AUDIT)) {
    const r = spawnSync(process.execPath, [AUDIT], { cwd: ROOT, encoding: 'utf8' });
    if (r.status === 0) {
      const m = r.stdout.match(/fraud_done:\s*(\d+)[\s\S]*?bare_run:\s*(\d+)/);
      if (m) console.log(`✓ chain audit · fraud=${m[1]} bare=${m[2]}`);
      else console.log(`✓ chain audit`);
    } else {
      console.warn(`⚠ chain audit 失败（不影响索引重建）: ${r.stderr?.slice(0, 200)}`);
    }
  }
}

main();
