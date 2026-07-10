#!/usr/bin/env node
import { createHash } from "node:crypto";
import { mkdir, readdir, readFile, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { configuredPath, loadProjectDevConfig, parseList } from "../../../scripts/project-dev-context.mjs";

const args = parseArgs(process.argv.slice(2));
const root = path.resolve(args.root ?? process.cwd());
const { config, configPath, found: configFound } = await loadProjectDevConfig(root, { config: args.config });
const out = configuredPath(root, args.out ?? config.docs.wikiIndex);
const configuredDirs = args.sources ? parseList(args.sources) : parseList(config.docs.sources);

const markdownFiles = [];
for (const dir of configuredDirs) {
  const abs = path.resolve(root, dir);
  if (await exists(abs)) {
    await collectMarkdown(abs, markdownFiles);
  }
}

const pages = [];
for (const file of markdownFiles.sort((a, b) => a.localeCompare(b, "zh-Hans-CN"))) {
  const content = await readFile(file, "utf8");
  const fileStat = await stat(file);
  const rel = normalizePath(path.relative(root, file));
  const title = extractTitle(content) ?? titleFromPath(file);
  const category = classify(rel, content);
  const headings = extractHeadings(content);
  const ids = extractIds(content);
  pages.push({
    id: stableId(rel),
    title,
    category,
    sourcePath: rel,
    summary: summarize(content),
    tags: buildTags(rel, category, content),
    relatedRequirements: ids.requirements,
    relatedDecisions: ids.decisions,
    relatedTasks: ids.tasks,
    relatedVersions: ids.versions,
    updatedAt: fileStat.mtime.toISOString(),
    headings,
    contentPreview: preview(content),
  });
}

const categories = {};
for (const page of pages) {
  categories[page.category] = (categories[page.category] ?? 0) + 1;
}

const index = {
  generatedAt: new Date().toISOString(),
  root: normalizePath(root),
  config: {
    path: normalizePath(path.relative(root, configPath)),
    found: configFound,
    project: config.project
  },
  sourceDirs: configuredDirs,
  stats: {
    pageCount: pages.length,
    categories,
  },
  pages,
};

await mkdir(path.dirname(out), { recursive: true });
await writeFile(out, `${JSON.stringify(index, null, 2)}\n`, "utf8");
console.log(`Generated ${pages.length} wiki pages -> ${normalizePath(path.relative(root, out))}`);

function parseArgs(argv) {
  const result = {};
  for (let index = 0; index < argv.length; index += 1) {
    const item = argv[index];
    if (item === "--root") result.root = argv[++index];
    else if (item === "--out") result.out = argv[++index];
    else if (item === "--sources") result.sources = argv[++index];
    else if (item === "--config") result.config = argv[++index];
    else if (item === "--help" || item === "-h") {
      console.log("Usage: node generate_wiki_index.mjs [--root .] [--config project-dev.config.json] [--out 项目记忆/wiki/wiki-index.json] [--sources 项目记忆,开发文档,docs]");
      process.exit(0);
    }
  }
  return result;
}

async function exists(target) {
  try {
    await stat(target);
    return true;
  } catch {
    return false;
  }
}

async function collectMarkdown(dir, files) {
  const entries = await readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const abs = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (![".git", "node_modules", "dist", "build", "coverage"].includes(entry.name)) {
        await collectMarkdown(abs, files);
      }
    } else if (entry.isFile() && entry.name.toLowerCase().endsWith(".md")) {
      files.push(abs);
    }
  }
}

function extractTitle(content) {
  const match = content.match(/^#\s+(.+?)\s*$/m);
  return match?.[1]?.trim();
}

function titleFromPath(file) {
  return path.basename(file, path.extname(file)).replace(/^\d+_/, "").replace(/_/g, " ");
}

function extractHeadings(content) {
  return [...content.matchAll(/^(#{1,4})\s+(.+?)\s*$/gm)]
    .map((match) => match[2].trim())
    .slice(0, 30);
}

function summarize(content) {
  const normalized = stripMarkdown(content)
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .filter((line) => !line.startsWith("|---"));
  return normalized.slice(0, 3).join(" ").slice(0, 240);
}

function preview(content) {
  return stripMarkdown(content).replace(/\s+/g, " ").trim().slice(0, 900);
}

function stripMarkdown(content) {
  return content
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[`*_>]/g, "");
}

function extractIds(content) {
  return {
    requirements: unique(content.match(/\bR-\d{3}\b/g)),
    decisions: unique(content.match(/\bD-\d{3}\b/g)),
    tasks: unique(content.match(/\bT-\d{3}\b/g)),
    versions: unique(content.match(/\b(?:UI-v\d+(?:\.\d+)*|v\d+(?:\.\d+)*|P0)\b/g)),
  };
}

function classify(rel, content) {
  const text = `${rel}\n${content.slice(0, 500)}`;
  if (/00_(?:项目总览|project_overview)|project overview|README/i.test(text)) return "project-overview";
  if (/讨论|01_讨论记录|discussion/i.test(text)) return "discussions";
  if (/代码说明|06_(?:代码变更|code_change)|code[- ]notes?|code change notes?/i.test(text)) return "code-notes";
  if (/测试|07_(?:测试问题|test_records)|test records?/i.test(text)) return "tests";
  if (/版本|08_(?:版本发布|release_notes)|release notes?/i.test(text)) return "releases";
  if (/复盘|09_(?:阶段复盘|retrospectives)|retrospectives?/i.test(text)) return "retrospectives";
  if (/经验|SOP|10_(?:经验沉淀|lessons_learned)|lessons learned/i.test(text)) return "lessons-and-sop";
  if (/需求|02_需求池|requirements?|requirements backlog|\bR-\d{3}\b/i.test(text)) return "requirements";
  if (/决策|03_决策|decision log|\bD-\d{3}\b/i.test(text)) return "decisions";
  if (/任务|05_(?:开发任务|development_tasks)|development tasks|\bT-\d{3}\b/i.test(text)) return "tasks";
  if (/架构|开发文档|architecture/i.test(text)) return "architecture";
  return "general";
}

function buildTags(rel, category, content) {
  const tags = new Set([category]);
  for (const part of rel.split("/").slice(0, -1)) {
    if (part && ![".", ".."].includes(part)) tags.add(part);
  }
  if (/前端|UI/i.test(content)) tags.add("frontend-ui");
  if (/会话|conversation/i.test(content)) tags.add("conversation");
  if (/Skill|SOP/i.test(content)) tags.add("skill-sop");
  if (/GitHub|git/i.test(content)) tags.add("git");
  return [...tags].slice(0, 12);
}

function stableId(input) {
  return createHash("sha1").update(input).digest("hex").slice(0, 12);
}

function unique(values) {
  return [...new Set(values ?? [])].sort();
}

function normalizePath(value) {
  return value.replace(/\\/g, "/");
}
