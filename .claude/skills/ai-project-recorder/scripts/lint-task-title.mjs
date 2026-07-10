#!/usr/bin/env node
/**
 * lint-task-title.mjs — task md humanTitle 字段校验（DEC-2026-05-041）
 *
 * 用途：pre-commit hook 拦截违反人话规则的 task md。AI 写 task 时**必须**显式填
 * humanTitle，否则 commit 卡住 —— 物理门控避免 prompt gating 不可靠。
 *
 * 规则（按严格度）：
 *   1. ❌ humanTitle 缺失（frontmatter 没这字段）
 *   2. ❌ humanTitle 为空字符串
 *   3. ❌ 含代码标识符（camelCase / 含点号文件路径 / 含下划线 ALL_CAPS）
 *   4. ❌ 含内部代号（T-NNN / DEC-NNN / Q\d+ / 7+ 位 git hash）
 *   5. ❌ 含数学符号（∪ ∩ ⊕ ⊃）
 *   6. ⚠ 警告（不卡）：长度 > 30 字
 *   7. ⚠ 警告（不卡）：纯英文（无中文字符，且不在常用术语白名单）
 *
 * Usage:
 *   node lint-task-title.mjs <file1.md> <file2.md> ...
 *   node lint-task-title.mjs --staged           # 校验 git staged task md
 *   node lint-task-title.mjs --all              # 校验 project-memory/开发任务/ 全部
 *   node lint-task-title.mjs --skip-old         # 跳过 humanTitle 缺失（仅校验有 humanTitle 的）
 *
 * Exit codes:
 *   0  全部通过
 *   1  至少一个文件违规
 *   2  参数错误
 */
import { readFile } from "node:fs/promises";
import { existsSync, readdirSync } from "node:fs";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import path from "node:path";

const execFileAsync = promisify(execFile);
const argv = process.argv.slice(2);

if (argv.includes("--help") || argv.includes("-h") || argv.length === 0) {
  console.log(getHelpText());
  process.exit(argv.length === 0 ? 2 : 0);
}

const opts = {
  staged: argv.includes("--staged"),
  all: argv.includes("--all"),
  skipOld: argv.includes("--skip-old"),
  files: argv.filter((a) => !a.startsWith("--"))
};

let files;
if (opts.staged) {
  files = await getStagedTaskMds();
} else if (opts.all) {
  files = listAllTaskMds();
} else if (opts.files.length) {
  files = opts.files;
} else {
  console.error("✗ 未指定文件 (用 --staged / --all / 显式列出)");
  process.exit(2);
}

if (!files.length) {
  console.log("✓ 没有 task md 需要校验");
  process.exit(0);
}

let hasError = false;
let hasWarning = false;
const errors = [];
const warnings = [];

for (const file of files) {
  const result = await lintFile(file);
  if (result.errors.length) {
    hasError = true;
    errors.push({ file, errors: result.errors });
  }
  if (result.warnings.length) {
    hasWarning = true;
    warnings.push({ file, warnings: result.warnings });
  }
}

if (errors.length) {
  console.error("");
  console.error(`🔴 ${errors.length} 个 task md 校验失败 (humanTitle 违反规则):`);
  console.error("");
  for (const e of errors) {
    console.error(`  ${e.file}:`);
    for (const err of e.errors) console.error(`    ❌ ${err}`);
  }
}

if (warnings.length) {
  console.error("");
  console.error(`⚠ ${warnings.length} 个 task md 警告 (不卡 commit):`);
  for (const w of warnings) {
    console.error(`  ${w.file}:`);
    for (const warn of w.warnings) console.error(`    ⚠ ${warn}`);
  }
}

if (hasError) {
  console.error("");
  console.error("修复建议：在 task md frontmatter 加 / 修正 humanTitle 字段");
  console.error("写作守则：全中文 ≤30 字 不含代码标识符/内部代号/git hash/数学符号 描述『做了什么』非『怎么做』");
  console.error("反例：feat · ChatSessionShare 加 expiresAt TTL");
  console.error("正例：分享会话链接默认 30 天后自动过期");
  process.exit(1);
}

if (!hasError && !hasWarning) {
  console.log(`✓ ${files.length} 个 task md 全部通过 humanTitle 校验`);
}
process.exit(0);

// ─── helpers ──────────────────────────────────────────

async function lintFile(file) {
  const errors = [];
  const warnings = [];

  if (!existsSync(file)) {
    errors.push(`文件不存在`);
    return { errors, warnings };
  }

  const raw = await readFile(file, "utf8");
  const fm = parseFrontmatter(raw);
  if (!fm) {
    errors.push(`frontmatter 缺失（无 --- YAML 头）`);
    return { errors, warnings };
  }

  // Rule 1: humanTitle 必须存在
  if (!("humanTitle" in fm)) {
    if (opts.skipOld) return { errors: [], warnings: [] };
    errors.push(`humanTitle 字段缺失（DEC-2026-05-041 要求新 task md 必填）`);
    return { errors, warnings };
  }

  const v = String(fm.humanTitle || "").trim();

  // Rule 2: humanTitle 不能空
  if (!v) {
    errors.push(`humanTitle 为空（必须填写人话标题）`);
    return { errors, warnings };
  }

  // Rule 3: 不含代码标识符
  // - camelCase 检测：含小写字母紧跟大写字母（aA）
  // - 文件路径检测：含 .ts/.tsx/.js/.mjs/.json/.md 等扩展名
  // - 函数名检测：含 () 圆括号
  if (/[a-z][A-Z]/.test(v)) {
    errors.push(`含 camelCase 代码标识符（如 ChatFolderPage / deriveMinioPublicBase），改人话描述`);
  }
  if (/\.(ts|tsx|js|jsx|mjs|cjs|json|md|html|css|scss)\b/i.test(v)) {
    errors.push(`含文件扩展名（.ts/.tsx 等），改人话描述`);
  }
  if (/\w+\(\)/.test(v)) {
    errors.push(`含函数调用语法（xxx()），改人话描述`);
  }

  // Rule 4: 不含内部代号
  if (/\bT-\d{3}\b/.test(v)) {
    errors.push(`含 T-NNN 任务编号（如 T-407 hotfix），改人话描述`);
  }
  if (/\bDEC-\d+\b/.test(v)) {
    errors.push(`含 DEC-NNN 决策编号，改人话描述`);
  }
  if (/\bREQ-\d+\b/.test(v)) {
    errors.push(`含 REQ-NNN 需求编号，改人话描述`);
  }
  if (/\bQ\d\+/.test(v) || /\bQ\d+(?:\+Q\d+)+/.test(v)) {
    errors.push(`含 Q1+Q2 内部决策点编号，改人话描述`);
  }
  if (/\b[0-9a-f]{7,40}\b/.test(v)) {
    errors.push(`含 git commit hash，改人话描述`);
  }

  // Rule 5: 不含数学符号
  if (/[∪∩⊕⊃⊂⇒⇔→←↔]/.test(v)) {
    errors.push(`含数学符号（∪∩⊕等），用『和/或/导致』等中文连词代替`);
  }

  // Rule 6: 长度警告
  const charLen = countChars(v);
  if (charLen > 30) {
    warnings.push(`humanTitle ${charLen} 字（>30 字推荐上限，但不卡）`);
  }

  // Rule 7: 纯英文警告
  if (!/[一-龥]/.test(v) && !isAllowedEnglishOnly(v)) {
    warnings.push(`humanTitle 无中文字符（推荐至少含一些中文描述）`);
  }

  return { errors, warnings };
}

function countChars(s) {
  // 简易：中文 1 字，ASCII 也 1 字（不分宽窄）
  return [...s].length;
}

function isAllowedEnglishOnly(s) {
  // 允许特定纯英文场景（如 SMTP / Docker / SSL 这种没好中文译名的术语）
  return /^(SMTP|Docker|SSL|TLS|HTTPS|OAuth|API|SDK|CLI|GPU|CPU|RAM)\b/i.test(s);
}

function parseFrontmatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return null;
  const body = match[1];
  const lines = body.split(/\r?\n/);
  const obj = {};
  for (const line of lines) {
    if (!line.trim() || line.trim().startsWith("#")) continue;
    const m = line.match(/^([A-Za-z_][A-Za-z0-9_]*)\s*:\s*(.*)$/);
    if (!m) continue;
    let val = m[2].trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    obj[m[1]] = val;
  }
  return obj;
}

async function getStagedTaskMds() {
  try {
    const { stdout } = await execFileAsync("git", ["diff", "--cached", "--name-only", "--diff-filter=AM"], {
      encoding: "utf8",
      timeout: 5000
    });
    return stdout
      .split("\n")
      .filter((p) => p.match(/project-memory\/开发任务\/T-\d+_.+\.md$/))
      .filter(Boolean);
  } catch {
    return [];
  }
}

function listAllTaskMds() {
  const dir = path.join(process.cwd(), "project-memory", "开发任务");
  if (!existsSync(dir)) return [];
  try {
    return readdirSync(dir)
      .filter((f) => /^T-\d+_.+\.md$/.test(f))
      .map((f) => path.join(dir, f));
  } catch {
    return [];
  }
}

function getHelpText() {
  return `
lint-task-title.mjs — task md humanTitle 字段校验 (DEC-2026-05-041)

Usage:
  node lint-task-title.mjs <file.md> ...       校验指定文件
  node lint-task-title.mjs --staged             校验 git staged task md
  node lint-task-title.mjs --all                校验 project-memory/开发任务/ 全部
  node lint-task-title.mjs --skip-old           跳过 humanTitle 缺失（仅校验有 humanTitle 的）

规则（违反任一 → exit 1）：
  1. humanTitle 字段必须存在
  2. humanTitle 不能空
  3. 不含代码标识符（camelCase / 文件扩展名 / 函数调用）
  4. 不含内部代号（T-NNN / DEC-NNN / REQ-NNN / Q1+Q2 / git hash）
  5. 不含数学符号（∪∩⊕→等）

写作守则：
  - 全中文（除常用术语 SMTP/Docker/SSL 等）
  - ≤30 字
  - 描述『做了什么』（用户视角），不描述『怎么做』（实现视角）
`.trim();
}
