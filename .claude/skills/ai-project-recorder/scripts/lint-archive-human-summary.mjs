#!/usr/bin/env node
/**
 * lint-archive-human-summary.mjs — 校验归档 humanSummary 字段（DEC-2026-05-052）
 *
 * 用途：检查『面向人读』归档（决策记录/经验沉淀/阶段复盘/未解决短板）
 * 是否含 humanSummary 字段、是否人话写、英文是否在白名单或带中文翻译。
 *
 * 校验规则：
 *   1. humanSummary 必填
 *   2. ≤60 字（推荐上限警告，不卡）
 *   3. 不含禁词（camelCase 代码标识符 / T-NNN+DEC-NNN+REQ-NNN 内部代号 / 7 位 git hash / .ts/.tsx 扩展名 / 数学符号 ∪∩⊕）
 *   4. 英文术语：在白名单内放行；不在白名单的需带括号中文翻译（A6b 守则）
 *
 * Usage:
 *   node lint-archive-human-summary.mjs [options]
 *
 * Options:
 *   --target <type>   校验类别（decisions/lessons/retrospectives/open-issues/all），默认 all
 *   --staged          只校验 git staged 文件
 *   --all             校验所有归档
 *   --memory-root <d> 覆盖 memory.root（默认读 project-dev.config.json）
 *   --root <dir>      项目根（默认 cwd）
 *   --help            帮助
 *
 * Exit codes:
 *   0  全部通过
 *   1  有未通过项
 *   2  参数错误
 */
import { readFile, readdir, stat } from "node:fs/promises";
import { execSync } from "node:child_process";
import path from "node:path";
import { existsSync } from "node:fs";

// ─── 白名单（A6b · DEC-052）──────────────────────────────────────
// 允许不翻译的英文术语（首次出现也不必带括号）
const WHITELIST = new Set([
  // 基础设施
  "Docker", "MinIO", "Redis", "MongoDB", "nginx", "Nginx", "git", "Git",
  "npm", "pnpm", "yarn", "Node", "Node.js",
  // 协议
  "HTTP", "HTTPS", "TCP", "UDP", "IP", "SSL", "TLS", "SMTP", "IMAP", "POP3",
  "FTP", "SSH", "SSE", "OAuth", "OAuth2", "JWT", "DNS", "URL", "URI", "URN",
  // 数据格式
  "JSON", "YAML", "Markdown", "markdown", "MD", "HTML", "CSS", "XML", "CSV", "SQL",
  "docx", "xlsx", "pdf", "PDF", "Word", "word",
  // API/SDK
  "API", "SDK", "CLI", "REST", "GraphQL", "RPC", "gRPC", "WebSocket",
  // AI 厂商/产品/平台
  "OpenAI", "Claude", "Gemini", "DeepSeek", "ChatGPT", "Kimi", "Anthropic",
  "GPT", "LLM", "RAG", "ARK", "Tavily", "Codex",
  // 模型版本名
  "v4-flash", "v3", "v4",
  // 平台/系统
  "iOS", "Android", "Linux", "Windows", "macOS", "GitHub", "GitLab",
  "Ubuntu", "Debian", "Alpine", "PWA",
  // 框架/库/工具
  "React", "Vue", "Express", "Mongoose", "Vite", "Zustand", "AntD", "Antd",
  "Tailwind", "TipTap", "BullMQ", "Compose", "mongosh",
  // 通用技术术语（中文技术圈通用，无需翻译）
  "OCR", "SVG", "MVP", "Bug", "bug", "Dashboard", "Code", "chat",
  // 业务/通用
  "ALIGN", "Align", "ID", "UUID", "TTL", "URL", "UI", "UX", "QA", "CI", "CD",
  "AI", "ML", "OS", "DB", "PR", "MR"
]);

// 工程黑话禁词（缺中文翻译时禁用）
const FORBIDDEN_PATTERNS = [
  // camelCase 代码标识符（首字母小写 + 含大写）
  { re: /\b[a-z][a-zA-Z]*[A-Z][a-zA-Z]*\b/, name: "camelCase 代码标识符" },
  // PascalCase 类名（不在白名单内）
  // 注意：白名单先过滤，剩下的 PascalCase 才报错
  // 内部代号
  { re: /\b(T|DEC|REQ|REQ-CHG)-\d{3,}\b/, name: "内部代号（T/DEC/REQ-NNN）" },
  { re: /\bQ\d+=A\d+[a-z]?\b/, name: "Q&A 决策符号（Q1=A1b）" },
  // git hash（7+ 位 hex）
  { re: /\b[0-9a-f]{7,40}\b/, name: "git hash" },
  // 文件扩展名
  { re: /\.(ts|tsx|js|jsx|mjs|cjs|json|yaml|yml|md)\b/i, name: "文件扩展名" },
  // 数学符号
  { re: /[∪∩⊕→↔∀∃]/, name: "数学符号" },
];

const MAX_LENGTH = 60;

// ─── 参数解析 ──────────────────────────────────────────────
const argv = process.argv.slice(2);
if (argv.includes("--help") || argv.includes("-h")) {
  console.log(getHelpText());
  process.exit(0);
}

const args = parseArgs(argv);
const root = path.resolve(args.root || process.cwd());
const target = args.target || "all";
const memoryRoot = await resolveMemoryRoot(root, args.memoryRoot);

const TARGET_DIRS = {
  decisions: ["决策记录", "decisions"],
  lessons: ["经验沉淀", "lessons"],
  retrospectives: ["阶段复盘", "retrospectives"],
  "open-issues": ["未解决短板", "open-issues"],
};

const ALL_TARGETS = Object.keys(TARGET_DIRS);
const checkTargets = target === "all" ? ALL_TARGETS : [target];

// 收集要校验的文件
const filesToCheck = [];
if (args.staged) {
  const stagedFiles = getStagedFiles(root);
  for (const f of stagedFiles) {
    const abs = path.resolve(root, f);
    for (const t of checkTargets) {
      for (const dir of TARGET_DIRS[t]) {
        if (abs.includes(path.sep + dir + path.sep) && abs.endsWith(".md")) {
          filesToCheck.push({ path: abs, target: t });
        }
      }
    }
  }
} else {
  for (const t of checkTargets) {
    for (const dirName of TARGET_DIRS[t]) {
      const dirPath = path.join(memoryRoot, dirName);
      if (!existsSync(dirPath)) continue;
      const entries = await readdir(dirPath);
      for (const e of entries) {
        if (e.endsWith(".md")) {
          filesToCheck.push({ path: path.join(dirPath, e), target: t });
        }
      }
    }
  }
}

if (filesToCheck.length === 0) {
  console.log("✓ 没有要校验的归档");
  process.exit(0);
}

// ─── 校验 ──────────────────────────────────────────────────
const failures = [];
const warnings = [];

for (const file of filesToCheck) {
  const raw = await readFile(file.path, "utf8");
  const fm = parseFrontmatter(raw);
  const result = checkFile(fm, file);
  if (result.errors.length > 0) {
    failures.push({ file: file.path, errors: result.errors });
  }
  if (result.warnings.length > 0) {
    warnings.push({ file: file.path, warnings: result.warnings });
  }
}

if (failures.length > 0) {
  console.error(`✗ ${failures.length} / ${filesToCheck.length} 个归档未通过 humanSummary 校验：\n`);
  for (const f of failures) {
    console.error(`  ${path.relative(root, f.file)}:`);
    for (const err of f.errors) console.error(`    ✗ ${err}`);
  }
  console.error("\n修复建议：");
  console.error("  - frontmatter 加 humanSummary 字段");
  console.error("  - 全中文（除非常用术语 Docker/SSL/API/OpenAI 等无好中文译名）");
  console.error("  - ≤60 字（强制约束让你提炼）");
  console.error("  - 不含代码标识符（camelCase）/ 内部代号（T-NNN/DEC-NNN）/ git hash");
  console.error("  - 英文术语在白名单外要带括号翻译，如 embedding（向量化）");
  console.error("");
}

if (warnings.length > 0) {
  console.error(`⚠ ${warnings.length} 个归档有警告（不卡）：\n`);
  for (const w of warnings) {
    console.error(`  ${path.relative(root, w.file)}:`);
    for (const wn of w.warnings) console.error(`    ⚠ ${wn}`);
  }
  console.error("");
}

if (failures.length === 0) {
  console.log(`✓ ${filesToCheck.length} 个归档全部通过 humanSummary 校验`);
}

process.exit(failures.length > 0 ? 1 : 0);

// ─── helpers ─────────────────────────────────────────────

function parseArgs(argv) {
  const out = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--target") out.target = argv[++i];
    else if (a === "--root") out.root = argv[++i];
    else if (a === "--memory-root") out.memoryRoot = argv[++i];
    else if (a === "--staged") out.staged = true;
    else if (a === "--all") out.all = true;
  }
  return out;
}

async function resolveMemoryRoot(root, override) {
  if (override) return path.resolve(root, override);
  const cfgPath = path.join(root, "project-dev.config.json");
  if (existsSync(cfgPath)) {
    try {
      const cfg = JSON.parse(await readFile(cfgPath, "utf8"));
      if (cfg.memory?.root) return path.resolve(root, cfg.memory.root);
    } catch {}
  }
  return path.resolve(root, "project-memory");
}

function getStagedFiles(root) {
  try {
    const out = execSync("git diff --cached --name-only --diff-filter=ACMR", {
      cwd: root,
      encoding: "utf8",
    });
    return out.split("\n").filter(Boolean);
  } catch {
    return [];
  }
}

function parseFrontmatter(raw) {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!m) return null;
  const body = m[1];
  const lines = body.split(/\r?\n/);
  const obj = {};
  for (const line of lines) {
    if (!line.trim() || line.trim().startsWith("#")) continue;
    const mm = line.match(/^([A-Za-z_][A-Za-z0-9_]*)\s*:\s*(.*)$/);
    if (!mm) continue;
    const k = mm[1];
    let v = mm[2].trim();
    if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) {
      v = v.slice(1, -1);
    }
    obj[k] = v;
  }
  return obj;
}

function checkFile(fm, file) {
  const errors = [];
  const warnings = [];

  if (!fm) {
    errors.push("缺 frontmatter（YAML 头）");
    return { errors, warnings };
  }

  const hs = fm.humanSummary;
  if (!hs || hs.trim() === "") {
    errors.push("缺 humanSummary 字段（或为空）");
    return { errors, warnings };
  }

  // 长度警告
  if (hs.length > MAX_LENGTH) {
    warnings.push(`humanSummary ${hs.length} 字（>${MAX_LENGTH} 字推荐上限，但不卡）`);
  }

  // 禁词检测
  for (const { re, name } of FORBIDDEN_PATTERNS) {
    const matches = hs.match(re);
    if (matches) {
      // camelCase 例外：白名单内的允许
      if (name.includes("camelCase") && WHITELIST.has(matches[0])) continue;
      errors.push(`含 ${name}：'${matches[0]}'`);
    }
  }

  // 英文术语翻译检测（A6b）
  // 提取所有英文词
  const englishWords = hs.match(/\b[A-Za-z][A-Za-z0-9-]+\b/g) || [];
  for (const word of englishWords) {
    if (WHITELIST.has(word)) continue;
    // 长度 < 3 跳过（如 'a', 'is'）
    if (word.length < 3) continue;
    // 看是否在该词后面跟了中文括号
    const idx = hs.indexOf(word);
    const after = hs.slice(idx + word.length, idx + word.length + 20);
    // 容许 word（中文翻译）或 word(中文翻译) 或 word 中文翻译
    const hasTranslation = /^\s*[（(][^)）]*[一-龥][^)）]*[)）]/.test(after);
    if (!hasTranslation) {
      errors.push(`英文术语 '${word}' 不在白名单且未带括号中文翻译（DEC-052 A6b）`);
    }
  }

  return { errors, warnings };
}

function getHelpText() {
  return `
lint-archive-human-summary.mjs — 归档 humanSummary 校验 (DEC-2026-05-052)

Usage:
  node lint-archive-human-summary.mjs [options]

Options:
  --target <type>   决策记录(decisions) / 经验沉淀(lessons) /
                    阶段复盘(retrospectives) / 未解决短板(open-issues) / all
  --staged          只校验 git staged 文件
  --all             校验所有归档
  --memory-root <d> 覆盖 memory.root
  --root <dir>      项目根目录
  --help, -h

校验规则（DEC-052）：
  1. humanSummary 字段必填
  2. ≤60 字（推荐警告）
  3. 不含 camelCase 代码标识符 / 内部代号 / git hash / 文件扩展名 / 数学符号
  4. 英文不在白名单要带括号中文翻译（A6b）
`.trim();
}
