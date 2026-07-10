#!/usr/bin/env node
import { createReadStream } from "node:fs";
import { readFile, readdir, stat } from "node:fs/promises";
import { execFile } from "node:child_process";
import { createServer } from "node:http";
import path from "node:path";
import { promisify } from "node:util";
import { fileURLToPath } from "node:url";
import { configuredMemoryPath, configuredPath, loadProjectDevConfig } from "../../../scripts/project-dev-context.mjs";
import { resolveDashboardPort } from "../../../scripts/project-dev-port-utils.mjs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const skillRoot = path.resolve(__dirname, "..");
const browserRoot = path.join(skillRoot, "browser");
const execFileAsync = promisify(execFile);
const args = parseArgs(process.argv.slice(2));
const root = path.resolve(args.root ?? process.cwd());
const { config: projectDevConfig, configPath, found: configFound } = await loadProjectDevConfig(root, { config: args.config });
const port = await resolveDashboardPort(args.port ?? projectDevConfig.dashboard?.port, {
  host: projectDevConfig.dashboard?.host ?? "localhost",
  seed: root
});
const indexPath = configuredPath(root, args.index ?? projectDevConfig.docs?.wikiIndex);
const taskTablePath = configuredMemoryPath(root, projectDevConfig, "tasks");
const currentTaskPath = configuredPath(root, projectDevConfig.runtime?.currentTask);
const gitStatusSnapshotPath = configuredPath(root, projectDevConfig.runtime?.gitStatusSnapshot);
const commitScopePath = configuredPath(root, projectDevConfig.runtime?.commitScope);
const stageSafetyPhrase = "STAGE_COMMIT_SCOPE";

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8"
};

if (args.help) {
  printHelp();
  process.exit(0);
}

const server = createServer(async (request, response) => {
  const url = new URL(request.url ?? "/", `http://${request.headers.host ?? "localhost"}`);

  try {
    if (url.pathname === "/api/dev-wiki/index") {
      await sendWikiIndex(response);
      return;
    }

    if (url.pathname === "/api/dev-wiki/dashboard") {
      await sendDashboardData(response);
      return;
    }

    if (url.pathname === "/api/dev-wiki/git/stage-scope") {
      await handleStageCommitScope(request, response);
      return;
    }

    if (url.pathname === "/api/dev-wiki/git/commit") {
      await handleGitCommitDetail(url, response);
      return;
    }

    if (request.method !== "GET") {
      sendJson(response, 405, { error: "Method not allowed" });
      return;
    }

    await sendBrowserFile(response, url.pathname);
  } catch (error) {
    sendJson(response, 500, {
      error: error instanceof Error ? error.message : "Unknown error"
    });
  }
});

server.listen(port, () => {
  console.log(`Project Dev Workspace ready at http://localhost:${port}`);
  console.log(`Dashboard: http://localhost:${port}/dashboard.html`);
  console.log(`Wiki: http://localhost:${port}/dev-wiki.html`);
  console.log(`Root: ${normalize(root)}`);
  console.log(`Index: ${normalize(indexPath)}`);
});

async function sendWikiIndex(response) {
  const raw = await readFile(indexPath, "utf8");
  sendJson(response, 200, JSON.parse(raw));
}

async function sendDashboardData(response) {
  const [index, taskMarkdown, currentExecution, commitScope, allTracksRaw] = await Promise.all([
    readJsonFile(indexPath),
    readTextFile(taskTablePath),
    readCurrentExecutionTask(),
    readCommitScope(),
    readAllCurrentTaskTracks()
  ]);
  const tasks = parseTaskTable(taskMarkdown);
  const commits = await readGitCommits(root);
  const allTaskBus = buildAllTaskBus(tasks);
  const workstreams = buildWorkstreams(tasks, index, commits);
  const currentExecutionTask = enrichCurrentExecutionTask(currentExecution, tasks);
  const activeTracks = buildActiveTracks(allTracksRaw, tasks);
  const gitStatus = await buildGitStatus(root, currentExecutionTask, commits);
  const gitGraph = await buildGitGraph(root, gitStatus, currentExecutionTask);

  // 2026-05-17：读异常 task 报告（fraud_done + bare_run）
  // 文件由 scripts/audit-dashboard-anomalies.mjs 生成，存在就读，不存在留空
  const anomaliesPath = path.join(root, 'project-memory', 'runtime', 'dashboard-anomalies.json');
  let anomalies = null;
  try {
    const raw = await readJsonFile(anomaliesPath);
    if (raw) anomalies = raw;
  } catch {}

  sendJson(response, 200, {
    generatedAt: new Date().toISOString(),
    projectConfig: {
      path: normalize(path.relative(root, configPath)),
      found: configFound,
      project: projectDevConfig.project,
      dashboard: projectDevConfig.dashboard,
      memoryRoot: projectDevConfig.memory?.root,
      taskTable: projectDevConfig.memory?.tables?.tasks,
      wikiIndex: projectDevConfig.docs?.wikiIndex
    },
    source: normalize(taskTablePath),
    currentExecution: currentExecutionTask,
    activeTracks,
    sourceTaskCount: tasks.length,
    gitCommitCount: commits.length,
    gitStatus,
    gitGraph,
    commitScope,
    allTaskBus,
    workstreams,
    anomalies,
    modelCards: [
      {
        title: "TaskNode",
        items: ["id / title / type", "status / progress", "taskIds", "sourcePath"]
      },
      {
        title: "ProgressSignal",
        items: ["status", "progress", "updatedAt", "riskLevel"]
      },
      {
        title: "EvidenceLink",
        items: ["wikiPageId", "sourcePath", "taskId", "category"]
      },
      {
        title: "VerificationSignal",
        items: ["latestCommit", "latestCodeNote", "latestTestPage", "commands"]
      },
      {
        title: "CurrentExecutionState",
        items: ["status", "taskId", "startedAt", "updatedAt"]
      },
      {
        title: "AllTaskBus",
        items: ["allTasks", "statusCounts", "typeCounts", "latestTasks"]
      },
      {
        title: "GitStatus",
        items: ["branch", "changedFiles", "recentCommits", "currentTaskCommit"]
      },
      {
        title: "GitGraph",
        items: ["commits", "refs", "lanes", "uncommitted"]
      },
      {
        title: "DashboardView",
        items: ["currentTask", "allTaskBus", "mainline", "sideQuest", "featureArea", "detailPanel"]
      }
    ]
  });
}

async function handleStageCommitScope(request, response) {
  if (request.method !== "POST") {
    sendJson(response, 405, { error: "Method not allowed" });
    return;
  }
  if (!isLoopbackRequest(request)) {
    sendJson(response, 403, { error: "Git staging API only accepts local requests" });
    return;
  }

  const body = await readRequestJson(request);
  const result = await stageCommitScope(body);
  sendJson(response, result.ok ? 200 : 400, result);
}

async function handleGitCommitDetail(url, response) {
  const hash = url.searchParams.get("hash") ?? "";
  const detail = await readGitCommitDetail(hash);
  sendJson(response, detail.ok ? 200 : 400, detail);
}

async function stageCommitScope(body) {
  const action = body?.action === "stage" ? "stage" : "dry-run";
  const commitScope = await readCommitScope();

  if (!commitScope || commitScope.status === "invalid") {
    return { ok: false, error: "提交范围文件不可用" };
  }
  if (body?.scopeId !== commitScope.scopeId) {
    return { ok: false, error: "提交范围 ID 不匹配" };
  }
  if (body?.confirmed !== true) {
    return { ok: false, error: "需要先确认提交范围" };
  }
  if (body?.safetyPhrase !== stageSafetyPhrase) {
    return { ok: false, error: "安全确认短语不匹配" };
  }

  const include = commitScope.include ?? [];
  const exclude = new Set(commitScope.excludeForThisCommit ?? []);
  const overlap = include.filter((filePath) => exclude.has(filePath));
  if (overlap.length) {
    return {
      ok: false,
      error: "提交范围包含排除清单中的文件",
      overlap
    };
  }

  const validation = validateCommitScopePaths(include);
  if (!validation.ok) return validation;

  if (action === "dry-run") {
    return {
      ok: true,
      action,
      staged: false,
      scopeId: commitScope.scopeId,
      fileCount: validation.paths.length,
      files: validation.paths
    };
  }

  const output = await runGit(root, ["add", "--", ...validation.paths]);
  const statusRaw = await runGit(root, ["status", "--short"]);
  return {
    ok: true,
    action,
    staged: true,
    scopeId: commitScope.scopeId,
    fileCount: validation.paths.length,
    files: validation.paths,
    gitOutput: output.trim(),
    status: parseGitStatusFiles(statusRaw).slice(0, 80)
  };
}

function validateCommitScopePaths(paths) {
  if (!Array.isArray(paths) || !paths.length) {
    return { ok: false, error: "提交范围为空" };
  }

  const seen = new Set();
  const safePaths = [];
  for (const rawPath of paths) {
    const filePath = String(rawPath ?? "").trim().replaceAll("\\", "/");
    if (!filePath) {
      return { ok: false, error: "提交范围包含空路径" };
    }
    if (filePath.startsWith("/") || /^[A-Za-z]:\//.test(filePath)) {
      return { ok: false, error: `不允许绝对路径：${filePath}` };
    }
    if (filePath.split("/").includes("..")) {
      return { ok: false, error: `不允许上级目录路径：${filePath}` };
    }
    if (filePath === ".git" || filePath.startsWith(".git/")) {
      return { ok: false, error: "不允许操作 .git 目录" };
    }

    const resolved = path.resolve(root, filePath);
    const rootWithSep = root.endsWith(path.sep) ? root : `${root}${path.sep}`;
    if (resolved !== root && !resolved.startsWith(rootWithSep)) {
      return { ok: false, error: `路径越界：${filePath}` };
    }
    if (!seen.has(filePath)) {
      seen.add(filePath);
      safePaths.push(filePath);
    }
  }

  return { ok: true, paths: safePaths };
}

async function buildGitStatus(repoRoot, currentExecution, fallbackCommits) {
  const gitDir = await resolveGitDir(repoRoot);
  const snapshot = await readGitStatusSnapshot();
  const taskId = currentExecution?.taskId ?? "";

  if (!gitDir) {
    return buildUninitializedGitStatus(currentExecution);
  }

  const [branchRaw, statusRaw, logRaw, upstreamRaw, aheadBehindRaw, remoteRaw] = await Promise.all([
    runGit(repoRoot, ["rev-parse", "--abbrev-ref", "HEAD"]),
    runGit(repoRoot, ["status", "--short"]),
    runGit(repoRoot, ["log", "-5", "--pretty=format:%H%x09%h%x09%cI%x09%s"]),
    runGit(repoRoot, ["rev-parse", "--abbrev-ref", "--symbolic-full-name", "@{u}"]),
    runGit(repoRoot, ["rev-list", "--left-right", "--count", "HEAD...@{u}"]),
    runGit(repoRoot, ["remote", "-v"])
  ]);

  const branch = branchRaw.trim() || snapshot?.branch || await readGitBranch(gitDir) || "unknown";
  const liveGitAvailable = Boolean(gitDir || branchRaw.trim() || logRaw.trim());
  const files = statusRaw.trim()
    ? parseGitStatusFiles(statusRaw)
    : liveGitAvailable
      ? []
      : snapshot?.changedFiles ?? [];
  const recentCommits = parseGitLogOutput(logRaw);
  const commits = recentCommits.length ? recentCommits : fallbackCommits.slice(0, 5);
  const upstream = upstreamRaw.trim() || snapshot?.upstream || "";
  const remoteName = parseRemoteName(upstream, remoteRaw) || snapshot?.remoteName || "";
  const parsedAheadBehind = parseAheadBehind(aheadBehindRaw);
  const aheadCount = parsedAheadBehind.aheadCount || snapshot?.aheadCount || 0;
  const behindCount = parsedAheadBehind.behindCount || snapshot?.behindCount || 0;
  const currentTaskCommits = taskId
    ? commits.filter((commit) => (commit.subject ?? "").includes(taskId))
    : [];
  const suggestedFiles = suggestGitFilesForTask(files, currentExecution);
  const suggestedPathSet = new Set(suggestedFiles.map((file) => file.path));
  const otherChangedFiles = files.filter((file) => !suggestedPathSet.has(file.path)).slice(0, 24);

  return {
    available: Boolean(branch || files.length || commits.length),
    branch: branch || "unknown",
    upstream,
    remoteName,
    hasUpstream: Boolean(upstream),
    aheadCount,
    behindCount,
    needsPush: aheadCount > 0,
    needsPull: behindCount > 0,
    statusSource: liveGitAvailable ? "git" : snapshot ? "snapshot" : "git-log",
    generatedAt: new Date().toISOString(),
    isDirty: files.length > 0,
    changedCount: files.length,
    modifiedCount: files.filter((file) => file.status !== "??").length,
    untrackedCount: files.filter((file) => file.status === "??").length,
    stagedCount: files.filter((file) => file.staged).length,
    unstagedCount: files.filter((file) => file.unstaged).length,
    changedFiles: files.slice(0, 24),
    recentCommits: commits.slice(0, 5),
    latestCommit: commits[0] ?? null,
    currentTaskId: taskId,
    currentTaskHasCommit: currentTaskCommits.length > 0,
    currentTaskCommits,
    suggestedFiles,
    otherChangedFiles,
    suggestedCommitMessage: taskId
      ? `chore: update ${taskId} ${currentExecution?.title ?? ""}`.trim()
      : "chore: update project workspace"
  };
}

function buildUninitializedGitStatus(currentExecution) {
  const taskId = currentExecution?.taskId ?? "";
  const setupCommands = [
    "git init",
    "git branch -M main",
    "git status --short"
  ];

  return {
    available: true,
    initialized: false,
    setupRequired: true,
    branch: "未初始化 Git 仓库",
    upstream: "",
    remoteName: "",
    hasUpstream: false,
    aheadCount: 0,
    behindCount: 0,
    needsPush: false,
    needsPull: false,
    statusSource: "not-initialized",
    generatedAt: new Date().toISOString(),
    isDirty: false,
    changedCount: 0,
    modifiedCount: 0,
    untrackedCount: 0,
    stagedCount: 0,
    unstagedCount: 0,
    changedFiles: [],
    recentCommits: [],
    latestCommit: null,
    currentTaskId: taskId,
    currentTaskHasCommit: false,
    currentTaskCommits: [],
    suggestedFiles: [],
    otherChangedFiles: [],
    suggestedCommitMessage: taskId
      ? `chore: update ${taskId} ${currentExecution?.title ?? ""}`.trim()
      : "chore: update project workspace",
    setupCommands,
    setupHint: "当前项目根目录没有 .git 目录。先初始化本地 Git 仓库后，Dashboard 才能显示实时 Git 状态。"
  };
}

async function buildGitGraph(repoRoot, gitStatus, currentExecution) {
  if (gitStatus?.initialized === false) {
    return {
      available: false,
      setupRequired: true,
      branch: "",
      branches: [],
      showRemoteDefault: true,
      generatedAt: new Date().toISOString(),
      uncommitted: null,
      rows: []
    };
  }

  const [logRaw, branchRaw] = await Promise.all([
    runGit(repoRoot, [
      "log",
      "--topo-order",
      "--all",
      "--date=iso-strict",
      "--pretty=format:%H%x09%h%x09%P%x09%an%x09%cI%x09%D%x09%s",
      "-n",
      "120"
    ]),
    runGit(repoRoot, ["branch", "--all", "--format=%(refname:short)"])
  ]);
  const branches = parseGitBranches(branchRaw);
  const branchCommitMap = await buildBranchCommitMap(repoRoot, branches);
  const commits = parseGitGraphLog(logRaw, branchCommitMap);
  const graphRows = assignGitGraphLanes(commits);
  const uncommitted = gitStatus?.isDirty
    ? {
        type: "working-tree",
        shortHash: "*",
        subject: `Uncommitted Changes (${gitStatus.changedCount ?? 0})`,
        author: "",
        committedAt: new Date().toISOString(),
        refs: [],
        taskIds: [],
        files: gitStatus.changedFiles ?? []
      }
    : null;

  return {
    available: commits.length > 0 || Boolean(uncommitted),
    branch: gitStatus?.branch ?? "",
    branches,
    showRemoteDefault: true,
    generatedAt: new Date().toISOString(),
    uncommitted,
    rows: graphRows.map((row) => ({
      ...row,
      isCurrentTask: Boolean(
        currentExecution?.taskId && row.taskIds.includes(currentExecution.taskId)
      )
    }))
  };
}

async function readGitCommitDetail(hash) {
  if (!/^[0-9a-f]{7,40}$/i.test(hash)) {
    return { ok: false, error: "无效的 commit hash" };
  }

  const canonical = (await runGit(root, ["rev-parse", "--verify", `${hash}^{commit}`])).trim();
  if (!/^[0-9a-f]{40}$/i.test(canonical)) {
    return { ok: false, error: "未找到对应 commit" };
  }

  const [metaRaw, bodyRaw, filesRaw, patchRaw] = await Promise.all([
    runGit(root, ["show", "-s", "--format=%H%x09%h%x09%an%x09%ae%x09%cI%x09%P%x09%D%x09%s", canonical]),
    runGit(root, ["show", "-s", "--format=%B", canonical]),
    runGit(root, ["show", "--name-status", "--format=", "-M", "--find-renames", canonical]),
    runGit(root, ["show", "--format=", "--patch", "--stat", "--find-renames", "--unified=24", canonical])
  ]);

  const [fullHash, shortHash, author, authorEmail, committedAt, parentRaw = "", refsRaw = "", subject = ""] = metaRaw.trim().split("\t");
  return {
    ok: true,
    commit: {
      hash: fullHash || canonical,
      shortHash: shortHash || canonical.slice(0, 7),
      author,
      authorEmail,
      committedAt,
      parents: parentRaw.split(" ").filter(Boolean),
      refs: parseGitRefs(refsRaw),
      subject,
      body: bodyRaw.trim(),
      taskIds: extractTaskIds(`${subject}\n${bodyRaw}`),
      files: attachFilePatches(parseGitNameStatus(filesRaw), patchRaw),
      patch: trimPatch(patchRaw)
    }
  };
}

async function buildBranchCommitMap(repoRoot, branches) {
  const limitedBranches = (branches ?? []).slice(0, 24);
  const entries = await Promise.all(limitedBranches.map(async (branch) => {
    const raw = await runGit(repoRoot, ["log", "--format=%H", "-n", "120", branch.name, "--"]);
    const hashes = raw.split(/\r?\n/).filter(Boolean);
    return [branch.name, new Set(hashes)];
  }));
  return entries;
}

function parseGitGraphLog(raw, branchCommitMap = []) {
  return raw
    .split(/\r?\n/)
    .filter(Boolean)
    .map((line) => {
      const [hash, shortHash, parentRaw = "", author = "", committedAt = "", refsRaw = "", subject = ""] = line.split("\t");
      const parents = parentRaw.split(" ").filter(Boolean);
      const refs = parseGitRefs(refsRaw);
      const branchNames = branchCommitMap
        .filter(([, hashes]) => hashes.has(hash))
        .map(([name]) => name);
      return {
        hash,
        shortHash: shortHash || hash?.slice(0, 7) || "",
        parents,
        author,
        committedAt,
        refs,
        branchNames,
        subject: subject || "Git 记录",
        taskIds: extractTaskIds(subject),
        isMerge: parents.length > 1,
        hasRemoteRef: refs.some((ref) => ref.kind === "remote") || branchNames.some((name) => isRemoteBranchName(name))
      };
    })
    .filter((item) => item.hash);
}

function parseGitRefs(raw) {
  return raw
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean)
    .map((name) => {
      const normalized = name
        .replace(/^HEAD ->\s*/, "")
        .replace(/^tag:\s*/, "");
      return {
        name: normalized,
        kind: normalized.startsWith("origin/") || normalized.startsWith("remotes/") ? "remote" : "local"
      };
    });
}

function parseGitBranches(raw) {
  return raw
    .split(/\r?\n/)
    .map((item) => item.trim().replace(/^\*\s*/, ""))
    .filter(Boolean)
    .map((name) => ({
      name,
      kind: isRemoteBranchName(name) ? "remote" : "local"
    }));
}

function isRemoteBranchName(name) {
  return String(name ?? "").startsWith("remotes/") || String(name ?? "").startsWith("origin/");
}

function parseGitNameStatus(raw) {
  return raw
    .split(/\r?\n/)
    .filter(Boolean)
    .map((line) => {
      const parts = line.split("\t").filter(Boolean);
      const status = parts[0] ?? "";
      return {
        status,
        path: parts.at(-1) ?? "",
        previousPath: parts.length > 2 ? parts[1] : "",
        kind: getGitFileKind(parts.at(-1) ?? "")
      };
    })
    .filter((file) => file.path);
}

function attachFilePatches(files, patchRaw) {
  const patchMap = splitPatchByFile(patchRaw);
  return files.map((file) => ({
    ...file,
    patch: trimPatch(patchMap.get(file.path) ?? "")
  }));
}

function splitPatchByFile(raw) {
  const chunks = String(raw ?? "").split(/\n(?=diff --git )/g).filter(Boolean);
  const map = new Map();
  for (const chunk of chunks) {
    const match = chunk.match(/^diff --git a\/(.+?) b\/(.+?)\n/);
    if (!match) continue;
    map.set(match[2], chunk.trim());
  }
  return map;
}

function trimPatch(raw) {
  const value = String(raw ?? "").trim();
  if (value.length <= 20000) return value;
  return `${value.slice(0, 20000)}\n\n... patch truncated ...`;
}

function extractTaskIds(text) {
  return Array.from(new Set(String(text ?? "").match(/\bT-\d{3}\b/g) ?? []));
}

function assignGitGraphLanes(commits) {
  const lanes = [];
  let maxLaneCount = 1;

  return commits.map((commit) => {
    let laneIndex = lanes.indexOf(commit.hash);
    if (laneIndex === -1) {
      laneIndex = lanes.length;
      lanes.push(commit.hash);
    }

    const before = lanes.slice();
    const parents = commit.parents ?? [];
    if (parents.length) {
      lanes[laneIndex] = parents[0];
      parents.slice(1).forEach((parent, offset) => {
        if (!lanes.includes(parent)) lanes.splice(laneIndex + 1 + offset, 0, parent);
      });
    } else {
      lanes.splice(laneIndex, 1);
    }

    const after = lanes.slice();
    maxLaneCount = Math.max(maxLaneCount, before.length, after.length, laneIndex + 1);
    const laneLimit = 6;
    const parentLanes = parents
      .map((parent) => after.indexOf(parent))
      .filter((index) => index >= 0)
      .map((index) => Math.min(index, laneLimit - 1));
    const graphConnectors = Array.from(new Set(parentLanes))
      .filter((targetLane) => targetLane !== Math.min(laneIndex, laneLimit - 1))
      .map((targetLane) => ({
        from: Math.min(laneIndex, laneLimit - 1),
        to: targetLane,
        kind: parents.length > 1 ? "merge" : "branch"
      }));

    return {
      ...commit,
      lane: laneIndex,
      laneCount: Math.min(Math.max(maxLaneCount, before.length, after.length, 1), laneLimit),
      mergeLaneSpan: graphConnectors.length,
      graphConnectors,
      activeLanes: Array.from(new Set([...before, ...after]))
        .map((hash) => before.indexOf(hash) >= 0 ? before.indexOf(hash) : after.indexOf(hash))
        .filter((index) => index >= 0)
        .slice(0, laneLimit)
    };
  });
}

async function readGitStatusSnapshot() {
  try {
    const raw = (await readFile(gitStatusSnapshotPath, "utf8")).replace(/^\uFEFF/, "");
    const parsed = JSON.parse(raw);
    return {
      branch: parsed.branch ?? "",
      upstream: parsed.upstream ?? "",
      remoteName: parsed.remoteName ?? "",
      aheadCount: Number.parseInt(parsed.aheadCount, 10) || 0,
      behindCount: Number.parseInt(parsed.behindCount, 10) || 0,
      changedFiles: Array.isArray(parsed.changedFiles) ? parsed.changedFiles : []
    };
  } catch {
    return null;
  }
}

async function readGitBranch(gitDir) {
  if (!gitDir) return "";
  const raw = await readTextFile(path.join(gitDir, "HEAD"));
  const match = raw.match(/^ref:\s+refs\/heads\/(.+)$/m);
  return match?.[1]?.trim() ?? raw.trim().slice(0, 7);
}

async function runGit(repoRoot, gitArgs) {
  try {
    const { stdout } = await execFileAsync("git", ["-c", "core.quotepath=false", "-C", repoRoot, ...gitArgs], {
      encoding: "utf8",
      timeout: 5000,
      windowsHide: true,
      maxBuffer: 1024 * 1024
    });
    return stdout;
  } catch {
    return "";
  }
}

function parseGitStatusFiles(raw) {
  return raw
    .split(/\r?\n/)
    .filter(Boolean)
    .map((line) => {
      const indexStatus = line[0] ?? "";
      const workTreeStatus = line[1] ?? "";
      const status = line.slice(0, 2).trim() || line.slice(0, 2);
      const filePath = line.slice(3).trim();
      return {
        status,
        path: filePath,
        kind: getGitFileKind(filePath),
        staged: status === "??" ? false : indexStatus !== " " && indexStatus !== "",
        unstaged: status === "??" ? true : workTreeStatus !== " " && workTreeStatus !== ""
      };
    })
    .filter((item) => item.path);
}

function getGitFileKind(filePath) {
  if (filePath.startsWith("项目记忆/") || filePath.startsWith("椤圭洰璁板繂/")) return "project-memory";
  if (filePath.startsWith("skills/")) return "skill";
  if (filePath.startsWith("apps/") || filePath.startsWith("packages/") || filePath.startsWith("scripts/")) return "code";
  if (filePath.endsWith(".md")) return "docs";
  return "other";
}

function parseGitLogOutput(raw) {
  return raw
    .split(/\r?\n/)
    .filter(Boolean)
    .map((line) => {
      const [hash, shortHash, committedAt, subject] = line.split("\t");
      return {
        hash,
        shortHash: shortHash || hash?.slice(0, 7) || "",
        committedAt,
        subject: subject ?? ""
      };
    })
    .filter((commit) => commit.hash);
}

function parseAheadBehind(raw) {
  const [aheadRaw, behindRaw] = raw.trim().split(/\s+/);
  return {
    aheadCount: Number.parseInt(aheadRaw, 10) || 0,
    behindCount: Number.parseInt(behindRaw, 10) || 0
  };
}

function parseRemoteName(upstream, remoteRaw) {
  if (upstream.includes("/")) return upstream.split("/")[0];
  const firstRemote = remoteRaw.split(/\r?\n/).find(Boolean);
  return firstRemote?.split(/\s+/)[0] ?? "";
}

function suggestGitFilesForTask(files, currentExecution) {
  const taskId = currentExecution?.taskId ?? "";
  const taskTitle = currentExecution?.title ?? "";
  const taskIds = taskId.split(/[~,\s]+/).filter(Boolean);
  const isDashboardGitTask = /Git|控制台|提交包|代码状态/.test(`${taskId} ${taskTitle}`);
  const keywords = [...taskIds, taskTitle, "current-task.json"].filter(Boolean);
  const matched = files.filter((file) => {
    if (keywords.some((keyword) => file.path.includes(keyword))) return true;
    if (!isDashboardGitTask) return false;
    return (
      file.path.startsWith("skills/project-dev-wiki/") ||
      file.path.includes("05_开发任务总表.md") ||
      file.path.includes("06_代码变更说明总表.md") ||
      file.path.includes("07_测试问题总表.md") ||
      file.path.includes("wiki/wiki-index.json")
    );
  });
  return (matched.length ? matched : files).slice(0, 16);
}

async function readJsonFile(filePath) {
  const raw = await readFile(filePath, "utf8");
  return JSON.parse(raw);
}

async function readRequestJson(request) {
  let raw = "";
  for await (const chunk of request) {
    raw += chunk;
    if (raw.length > 32 * 1024) {
      throw new Error("Request body is too large");
    }
  }
  return raw.trim() ? JSON.parse(raw) : {};
}

function isLoopbackRequest(request) {
  const address = request.socket?.remoteAddress ?? "";
  return address === "::1" || address === "127.0.0.1" || address === "::ffff:127.0.0.1";
}

async function readTextFile(filePath) {
  try {
    return await readFile(filePath, "utf8");
  } catch {
    return "";
  }
}

async function readCurrentExecutionTask() {
  const raw = await readTextFile(currentTaskPath);
  if (!raw.trim()) {
    return {
      schemaVersion: 1,
      status: "idle",
      sourcePath: normalize(currentTaskPath)
    };
  }

  try {
    return JSON.parse(raw);
  } catch (error) {
    return {
      schemaVersion: 1,
      status: "invalid",
      statusLabel: "运行态文件异常",
      sourcePath: normalize(currentTaskPath),
      summary: error instanceof Error ? error.message : "current-task.json 解析失败"
    };
  }
}

// DEC-2026-05-038: 多 worktree 并行支持。扫 runtime/ 目录下所有 current-task*.json
// 文件——每个 workstream 一份独立文件，物理 fs 隔离避免互相覆盖。
// 旧 current-task.json 保留作 fallback。
async function readAllCurrentTaskTracks() {
  const runtimeDir = path.dirname(currentTaskPath);
  const baseName = path.basename(currentTaskPath, ".json"); // 通常是 "current-task"
  const tracks = [];
  let entries;
  try {
    entries = await readdir(runtimeDir);
  } catch {
    return tracks;
  }
  for (const entry of entries) {
    // 匹配 current-task.json 或 current-task-<workstreamId>.json
    if (!entry.startsWith(`${baseName}`) || !entry.endsWith(".json")) continue;
    const filePath = path.join(runtimeDir, entry);
    const raw = await readTextFile(filePath);
    if (!raw.trim()) continue;
    try {
      const parsed = JSON.parse(raw);
      // 推断 workstreamId：① 文件名后缀 ② frontmatter 字段 ③ 'default' fallback
      let inferredId = "default";
      if (entry !== `${baseName}.json`) {
        const m = entry.match(new RegExp(`^${baseName}-(.+)\\.json$`));
        if (m) inferredId = m[1];
      }
      const workstreamId = parsed.workstreamId || inferredId;
      // mtime 作为 updatedAt 兜底（task md 没显式写 updatedAt 字段时用文件时间）
      let mtime = null;
      try {
        const st = await stat(filePath);
        mtime = st.mtimeMs;
      } catch {}
      tracks.push({
        ...parsed,
        workstreamId,
        sourcePath: normalize(filePath),
        sourceFile: entry,
        _mtime: mtime
      });
    } catch {
      // 单个文件解析失败不影响其他 track
    }
  }
  return tracks;
}

// DEC-2026-05-038 Q5: just_completed 排第一 → wip → 其他；同状态按 updatedAt/mtime desc
function buildActiveTracks(rawTracks, tasks) {
  const enriched = rawTracks.map((t) => {
    const richTask = enrichCurrentExecutionTask(t, tasks);
    return {
      ...richTask,
      workstreamId: t.workstreamId,
      sourceFile: t.sourceFile,
      _mtime: t._mtime
    };
  });
  const statusWeight = (status) => {
    if (status === "just_completed") return 0; // Q5: 刚完成排第一
    if (status === "wip" || status === "in_progress" || status === "active") return 1;
    if (status === "idle") return 9;
    return 5;
  };
  const tsOf = (t) => {
    const u = t.updatedAt || t.completedAt || t.startedAt || "";
    const parsed = Date.parse(u);
    if (!Number.isNaN(parsed)) return parsed;
    return t._mtime || 0;
  };
  return enriched
    .sort((a, b) => {
      const wa = statusWeight(a.status);
      const wb = statusWeight(b.status);
      if (wa !== wb) return wa - wb;
      return tsOf(b) - tsOf(a);
    })
    .map(({ _mtime, ...rest }) => rest); // 删 _mtime 内部字段，不外泄
}

async function readCommitScope() {
  const raw = await readTextFile(commitScopePath);
  if (!raw.trim()) return null;

  try {
    const parsed = JSON.parse(raw);
    const include = Array.isArray(parsed.include) ? parsed.include.filter(Boolean) : [];
    const excludeForThisCommit = Array.isArray(parsed.excludeForThisCommit)
      ? parsed.excludeForThisCommit.filter(Boolean)
      : [];
    return {
      schemaVersion: parsed.schemaVersion ?? 1,
      scopeId: parsed.scopeId ?? "commit-scope",
      title: parsed.title ?? "建议提交范围",
      status: parsed.status ?? "prepared",
      updatedAt: parsed.updatedAt ?? "",
      commitMessage: parsed.commitMessage ?? "",
      include,
      excludeForThisCommit,
      notes: Array.isArray(parsed.notes) ? parsed.notes : [],
      includeCount: include.length,
      excludeCount: excludeForThisCommit.length,
      sourcePath: normalize(commitScopePath)
    };
  } catch (error) {
    return {
      schemaVersion: 1,
      scopeId: "commit-scope-invalid",
      title: "提交范围文件异常",
      status: "invalid",
      include: [],
      excludeForThisCommit: [],
      notes: [error instanceof Error ? error.message : "commit scope 解析失败"],
      includeCount: 0,
      excludeCount: 0,
      sourcePath: normalize(commitScopePath)
    };
  }
}

function enrichCurrentExecutionTask(currentExecution, tasks) {
  const status = currentExecution?.status ?? "idle";
  // 2026-05-17 T-376：双 key 匹配——current-task.json 可能用 t_no 或 slug 作 taskId
  // parseTaskTable 出的 task.id 是 T-NNN；logicalId 是源 slug（来自总表第 4 列）
  const matchedTask = tasks.find((task) =>
    task.id === currentExecution?.t_no ||
    task.logicalId === currentExecution?.taskId ||
    task.id === currentExecution?.taskId
  );
  return {
    schemaVersion: currentExecution?.schemaVersion ?? 1,
    status,
    statusLabel: currentExecution?.statusLabel ?? getExecutionStatusLabel(status),
    t_no: currentExecution?.t_no ?? matchedTask?.id ?? "",
    taskId: currentExecution?.taskId ?? "",
    title: currentExecution?.title ?? matchedTask?.name ?? "暂无当前任务",
    humanTitle: currentExecution?.humanTitle ?? "", // DEC-2026-05-041: 人话标题给 dashboard 优先渲染
    workstreamId: currentExecution?.workstreamId ?? "",
    stage: currentExecution?.stage ?? "",
    summary: currentExecution?.summary ?? matchedTask?.goal ?? "当前没有登记正在开发的任务。",
    startedAt: currentExecution?.startedAt ?? "",
    updatedAt: currentExecution?.updatedAt ?? "",
    sourcePath: normalize(currentExecution?.sourcePath ? path.resolve(root, currentExecution.sourcePath) : currentTaskPath),
    taskSourcePath: currentExecution?.taskSourcePath ?? matchedTask?.archivePath ?? "",
    planStatus: matchedTask?.rawStatus ?? "",
    next: Array.isArray(currentExecution?.next) ? currentExecution.next : []
  };
}

function getExecutionStatusLabel(status) {
  if (status === "active") return "当前正在开发";
  if (status === "just_completed") return "刚完成";
  if (status === "paused") return "已暂停";
  if (status === "invalid") return "运行态异常";
  return "无当前任务";
}

function parseTaskTable(markdown) {
  return markdown
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => /^\|\s*T-\d+\s*\|/.test(line))
    .map((line) => splitMarkdownRow(line))
    .filter((cells) => cells.length >= 11)
    .map((cells) => ({
      id: cells[0],
      name: cells[1],
      module: cells[2],
      source: cells[3],
      goal: cells[4],
      rawStatus: cells[5],
      risk: cells[6],
      result: cells[7],
      startedAt: cells[8],
      updatedAt: cells[9],
      archivePath: cells[10],
      status: normalizeTaskStatus(cells[5])
    }));
}

function splitMarkdownRow(line) {
  return line
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((cell) => cell.trim());
}

function normalizeTaskStatus(status) {
  const normalized = status.toLowerCase();
  if (status.includes("已承接") || normalized.includes("adopted")) return "adopted";
  if (status.includes("中止") || normalized.includes("stopped") || normalized.includes("cancelled")) return "stopped";
  if (status.includes("已完成") || normalized.includes("done") || normalized.includes("completed")) return "done";
  if (status.includes("阻塞") || status.includes("风险") || normalized.includes("blocked") || normalized.includes("risk")) return "risk";
  // 2026-05-16 v2：把『待验证』独立出来，不再合并进 in_progress——
  // 推荐区只接 in_progress（真 wip）+ planned，wait_verify 视为『已交付待验证』不算可推进。
  if (status.includes("待验证") || normalized.includes("to verify") || normalized.includes("wait_verify") || normalized.includes("wait verify")) {
    return "wait_verify";
  }
  if (
    status.includes("进行") ||
    status.includes("开发中") ||
    normalized.includes("in progress") ||
    normalized.includes("in-progress") ||
    normalized.includes("developing")
  ) return "in_progress";
  return "planned";
}

function buildAllTaskBus(tasks) {
  const normalizedTasks = tasks
    .map((task) => {
      const type = classifyTaskType(task);
      return {
        id: task.id,
        logicalId: buildLogicalTaskId(task, type),
        title: task.name,
        type,
        typeLabel: getTaskTypeLabel(type),
        module: task.module,
        status: task.status,
        rawStatus: task.rawStatus,
        goal: task.goal,
        result: task.result,
        risk: task.risk,
        startedAt: task.startedAt,
        updatedAt: task.updatedAt,
        archivePath: task.archivePath,
        sourcePath: normalize(taskTablePath)
      };
    })
    .sort((a, b) => getTaskNumber(b.id) - getTaskNumber(a.id));

  return {
    sourcePath: normalize(taskTablePath),
    total: normalizedTasks.length,
    progress: summarizeProgress(tasks),
    statusCounts: countBy(normalizedTasks, "status"),
    typeCounts: countBy(normalizedTasks, "type"),
    latestTasks: normalizedTasks.slice(0, 12),
    tasks: normalizedTasks
  };
}

function classifyTaskType(task) {
  const matchedRule = dashboardGroupRules.find((rule) => taskMatchesRule(task, rule));
  return matchedRule?.type ?? "other";
}

function getTaskTypeLabel(type) {
  if (type === "main") return "主线";
  if (type === "side") return "支线";
  if (type === "feature") return "功能";
  return "其他";
}

function buildLogicalTaskId(task, type) {
  const taskNumber = getTaskNumber(task.id);
  const phase = task.status === "adopted" ? "ADPT" : task.status === "stopped" ? "HIST" : taskNumber >= 65 ? "P0" : "DISC";
  const track = getLogicalTrack(task, type);
  const domain = getLogicalDomain(task);
  const batch = Math.max(1, Math.ceil(taskNumber / 10));
  const sequence = ((taskNumber - 1) % 10) + 1;
  return `${phase}-${track}-${domain}-B${String(batch).padStart(2, "0")}-S${String(sequence).padStart(2, "0")}`;
}

function getLogicalTrack(task, type) {
  const text = [task.module, task.source, task.goal, task.result].join(" ");
  if (text.includes("工程协作") || text.includes("Skill") || text.includes("控制台") || text.includes("Git")) return "OPS";
  if (type === "main") return "MAIN";
  if (type === "feature") return "FEAT";
  if (type === "side") return "SIDE";
  return "DISC";
}

function getLogicalDomain(task) {
  const text = [task.module, task.name, task.source, task.goal, task.result, task.archivePath].join(" ");
  if (text.includes("控制台")) return "DASHBOARD";
  if (text.includes("Git")) return "GIT";
  if (text.includes("Wiki")) return "WIKI";
  if (text.includes("SOP")) return "SOP";
  if (text.includes("PostgreSQL") || text.includes("数据库") || text.includes("Repository")) return "DB";
  if (text.includes("账号") || text.includes("权限") || text.includes("登录") || text.includes("注册")) return "AUTH";
  if (text.includes("会话")) return "CHAT";
  if (text.includes("附件") || text.includes("FileStorage") || text.includes("上传")) return "FILE";
  if (text.includes("成就") || text.includes("勋章")) return "BADGE";
  if (text.includes("前端") || text.includes("UI")) return "UI";
  if (text.includes("家庭") || text.includes("成员") || text.includes("空间")) return "FAMILY";
  return "ARCH";
}

function countBy(items, key) {
  return items.reduce((counts, item) => {
    const value = item[key] || "unknown";
    counts[value] = (counts[value] ?? 0) + 1;
    return counts;
  }, {});
}

async function readGitCommits(repoRoot) {
  const gitDir = await resolveGitDir(repoRoot);
  if (!gitDir) return [];

  const raw = await readTextFile(path.join(gitDir, "logs", "HEAD"));
  const seen = new Set();
  return raw
    .split(/\r?\n/)
    .filter(Boolean)
    .reverse()
    .map(parseGitLogEntry)
    .filter(Boolean)
    .filter((commit) => {
      if (seen.has(commit.hash)) return false;
      seen.add(commit.hash);
      return true;
    })
    .slice(0, 60);
}

async function resolveGitDir(repoRoot) {
  const dotGit = path.join(repoRoot, ".git");
  try {
    const dotGitStat = await stat(dotGit);
    if (dotGitStat.isDirectory()) return dotGit;
    if (dotGitStat.isFile()) {
      const raw = await readFile(dotGit, "utf8");
      const match = raw.match(/^gitdir:\s*(.+)$/m);
      if (!match) return "";
      return path.resolve(repoRoot, match[1].trim());
    }
  } catch {
    return "";
  }
  return "";
}

function parseGitLogEntry(line) {
  const [meta, message = ""] = line.split("\t");
  const parts = meta.split(" ");
  const hash = parts[1];
  const timestamp = Number(parts.at(-2));
  if (!/^[0-9a-f]{40}$/i.test(hash) || hash === "0000000000000000000000000000000000000000") {
    return null;
  }
  const subject = message
    .replace(/^commit(?: \(.*\))?:\s*/i, "")
    .replace(/^merge .+?:\s*/i, "")
    .trim();
  return {
    hash,
    shortHash: hash.slice(0, 7),
    committedAt: Number.isFinite(timestamp) ? new Date(timestamp * 1000).toISOString() : "",
    subject: subject || "Git 记录"
  };
}

const dashboardGroupRules = [
  {
    id: "main-database-foundation",
    type: "main",
    title: "P0 数据库与真实后端",
    keywords: ["PostgreSQL", "数据库", "Repository", "迁移", "P0 JSON", "Outbox", "SessionEvent", "FileStorage"]
  },
  {
    id: "main-product-loop",
    type: "main",
    title: "产品 P0 闭环",
    keywords: ["产品闭环", "用户协作", "会话层", "成就", "成员角色", "工作空间", "任务 / 提交 / 反馈"]
  },
  {
    id: "main-ui-real-data",
    type: "main",
    title: "用户端 UI 与真实交互",
    keywords: ["前端工程", "UI-v0.1", "真实交互", "正式上传", "用户端", "组件化"]
  },
  {
    id: "side-dev-workspace",
    type: "side",
    title: "AI 辅助开发工作台",
    keywords: ["工程协作", "Skill", "Wiki", "SOP", "开发控制台", "GitHub", "端口"]
  },
  {
    id: "feature-conversation",
    type: "feature",
    title: "会话层工作流",
    keywords: ["会话层", "conversation", "会话"]
  },
  {
    id: "feature-attachments",
    type: "feature",
    title: "附件与作品素材",
    keywords: ["附件", "上传", "下载", "删除", "FileStorage", "对象存储", "作品素材"]
  },
  {
    id: "feature-badges",
    type: "feature",
    title: "成就勋章闭环",
    keywords: ["成就", "勋章", "成长记录", "Badge"]
  },
  {
    id: "feature-data-events",
    type: "feature",
    title: "数据持久化与事件底座",
    keywords: ["数据持久化", "事件日志", "Outbox", "SessionEvent", "PostgreSQL", "状态持久化"]
  }
];

function buildWorkstreams(tasks, index, commits) {
  const activeTasks = tasks.filter((task) => task.status !== "planned" || getTaskNumber(task.id) >= 65);
  return dashboardGroupRules
    .map((rule) => {
      const matched = activeTasks
        .filter((task) => taskMatchesRule(task, rule))
        .sort((a, b) => getTaskNumber(a.id) - getTaskNumber(b.id));
      return createWorkstream(rule, matched, index, commits);
    })
    .filter((item) => item.taskIds.length > 0);
}

function taskMatchesRule(task, rule) {
  const text = [
    task.id,
    task.name,
    task.module,
    task.source,
    task.goal,
    task.risk,
    task.result,
    task.archivePath
  ].join(" ");
  return rule.keywords.some((keyword) => text.includes(keyword));
}

function createWorkstream(rule, tasks, index, commits) {
  const status = summarizeStatus(tasks);
  const allTaskIds = tasks.map((task) => task.id);
  const latestTasks = [...tasks].sort((a, b) => getTaskNumber(b.id) - getTaskNumber(a.id)).slice(0, 4);
  const displayTaskIds = [...tasks]
    .sort((a, b) => getTaskNumber(b.id) - getTaskNumber(a.id))
    .slice(0, 12)
    .map((task) => task.id);
  const modules = topValues(tasks.map((task) => task.module.split("/")[0]?.trim()).filter(Boolean), 3);
  const nextTasks = tasks.filter(isBatchableTask).slice(-3);
  const evidencePages = getEvidencePages(index, allTaskIds);
  const matchedCommits = commits.filter((commit) => commitMatchesRule(commit, rule, allTaskIds));

  return {
    id: rule.id,
    type: rule.type,
    title: rule.title,
    status,
    progress: summarizeProgress(tasks),
    taskIds: displayTaskIds,
    allTaskIds,
    taskCount: tasks.length,
    objective: `${tasks.length} 个任务，覆盖 ${modules.join("、") || "项目开发"}。`,
    next: nextTasks.length
      ? nextTasks.map((task) => `${task.id}：${task.name}`)
      : latestTasks.map((task) => `已完成：${task.id} ${task.name}`),
    updatedAt: latestTasks[0]?.updatedAt ?? "",
    sourcePath: normalize(taskTablePath),
    evidenceCount: evidencePages.length,
    signals: createVerificationSignals(status, evidencePages, matchedCommits, tasks)
  };
}

function commitMatchesRule(commit, rule, taskIds) {
  const subject = commit.subject ?? "";
  const lowerSubject = subject.toLowerCase();
  return (
    taskIds.some((id) => subject.includes(id)) ||
    rule.keywords.some((keyword) => lowerSubject.includes(keyword.toLowerCase()) || subject.includes(keyword))
  );
}

function createVerificationSignals(status, evidencePages, commits, tasks) {
  const sortedPages = [...evidencePages].sort((a, b) => new Date(b.updatedAt ?? 0) - new Date(a.updatedAt ?? 0));
  const latestCodeNote = sortedPages.find((page) => page.category === "code-notes");
  const latestTestPage = sortedPages.find((page) => page.category === "tests");
  const verificationCommands = extractVerificationCommands(sortedPages, tasks).slice(0, 6);
  const latestCommit = commits[0] ?? null;
  const riskLevel = getVerificationRiskLevel(status, latestCommit, verificationCommands, latestTestPage);

  return {
    latestCommit,
    latestCodeNote: latestCodeNote ? summarizeEvidencePage(latestCodeNote) : null,
    latestTestPage: latestTestPage ? summarizeEvidencePage(latestTestPage) : null,
    verificationCommands,
    commitCount: commits.length,
    riskLevel,
    riskLabel: getRiskLabel(riskLevel)
  };
}

function summarizeEvidencePage(page) {
  return {
    id: page.id,
    title: page.title,
    category: page.category,
    sourcePath: page.sourcePath,
    updatedAt: page.updatedAt
  };
}

function extractVerificationCommands(pages, tasks) {
  const commands = [];
  const seen = new Set();
  const chunks = [
    ...pages.map((page) => `${page.summary ?? ""}\n${page.contentPreview ?? ""}`),
    ...tasks.map((task) =>
      [task.goal, task.risk, task.result, task.archivePath].join("\n")
    )
  ];
  for (const text of chunks) {
    const matches = text.matchAll(/`([^`]+)`/g);
    for (const match of matches) {
      const command = match[1].trim();
      if (!isVerificationCommand(command) || seen.has(command)) continue;
      seen.add(command);
      commands.push(command);
    }
  }
  return commands;
}

function isVerificationCommand(command) {
  return /^(pnpm|npm|node|git diff|git status|python|curl|Invoke-WebRequest|http:\/\/localhost|https?:\/\/localhost)/i.test(command);
}

function getVerificationRiskLevel(status, latestCommit, commands, testPage) {
  if (status === "risk") return "high";
  if (latestCommit && commands.length && testPage) return "low";
  if (latestCommit && commands.length) return "medium";
  if (commands.length) return "medium";
  return "high";
}

function getRiskLabel(level) {
  if (level === "low") return "已有提交与验证记录";
  if (level === "medium") return "有部分验证信号";
  return "缺少完整验证信号";
}

function summarizeStatus(tasks) {
  if (!tasks.length) return "planned";
  if (tasks.some((task) => task.status === "risk")) return "risk";
  if (tasks.some((task) => task.status === "in_progress")) return "in_progress";
  if (tasks.some((task) => task.status === "wait_verify")) return "wait_verify";
  if (tasks.some(isBatchableTask)) return "planned";
  if (tasks.every((task) => task.status === "adopted")) return "adopted";
  if (tasks.every((task) => task.status === "stopped")) return "stopped";
  if (tasks.every((task) => isClosedTaskStatus(task.status))) return "done";
  return "planned";
}

function summarizeProgress(tasks) {
  if (!tasks.length) return 0;
  // wait_verify 算 85（代码已交付，等用户验证；介于 in_progress 70 与 adopted 90 之间）
  const scores = { done: 100, adopted: 90, wait_verify: 85, in_progress: 70, risk: 45, planned: 20, stopped: 0 };
  return Math.round(tasks.reduce((sum, task) => sum + (scores[task.status] ?? 50), 0) / tasks.length);
}

function isBatchableTask(task) {
  // 2026-05-16 v2：推荐区接 planned + in_progress（真 wip），但**不**接 wait_verify。
  // wait_verify 是『已交付等用户验证』，不算可推进的下一步任务。
  // 配合 normalizeTaskStatus 把 wait_verify 独立出来不再合并进 in_progress。
  // 未来发布 npm 包时根据用户调研决定是否保留此行为。
  return task?.status === "planned" || task?.status === "in_progress";
}

function isClosedTaskStatus(status) {
  return status === "done" || status === "adopted" || status === "stopped";
}

function getEvidencePages(index, taskIds) {
  const pages = index?.pages ?? [];
  return pages.filter((page) => {
    const text = [
      page.title,
      page.summary,
      page.sourcePath,
      page.contentPreview,
      ...(page.relatedTasks ?? [])
    ].join(" ");
    return taskIds.some((id) => text.includes(id));
  });
}

function topValues(values, limit) {
  const counts = new Map();
  for (const value of values) counts.set(value, (counts.get(value) ?? 0) + 1);
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([value]) => value);
}

function getTaskNumber(id) {
  return Number(id.replace(/\D/g, "")) || 0;
}

async function sendBrowserFile(response, pathname) {
  const route = pathname === "/" || pathname === "/dev-wiki.html" ? "/index.html" : pathname;
  const filePath = path.resolve(browserRoot, decodeURIComponent(route.slice(1)));

  if (!filePath.startsWith(browserRoot)) {
    sendJson(response, 403, { error: "Forbidden" });
    return;
  }

  try {
    const fileStat = await stat(filePath);
    if (!fileStat.isFile()) {
      sendJson(response, 404, { error: "Not found" });
      return;
    }

    const extension = path.extname(filePath);
    response.writeHead(200, {
      "content-type": mimeTypes[extension] ?? "application/octet-stream"
    });
    createReadStream(filePath).pipe(response);
  } catch {
    sendJson(response, 404, { error: "Not found" });
  }
}

function sendJson(response, statusCode, body) {
  response.writeHead(statusCode, {
    "content-type": "application/json; charset=utf-8",
    "access-control-allow-origin": "*"
  });
  response.end(JSON.stringify(body, null, 2));
}

function parseArgs(argv) {
  const result = {};
  for (let index = 0; index < argv.length; index += 1) {
    const item = argv[index];
    if (item === "--root") result.root = argv[++index];
    else if (item === "--config") result.config = argv[++index];
    else if (item === "--index") result.index = argv[++index];
    else if (item === "--port") result.port = argv[++index];
    else if (item === "--help" || item === "-h") result.help = true;
  }
  return result;
}

function printHelp() {
  console.log([
    "Usage: node skills/project-dev-wiki/scripts/serve_wiki_browser.mjs [--root .] [--config project-dev.config.json] [--index project-memory/wiki/wiki-index.json] [--port auto|PORT]",
    "",
    "Serves the reusable Project Dev Workspace browser for any project that has a wiki-index.json.",
    "When project-dev.config.json exists, paths and ports are read from it unless CLI args override them.",
    "Dashboard: /dashboard.html",
    "Wiki: /dev-wiki.html",
    "Dashboard data: /api/dev-wiki/dashboard"
  ].join("\n"));
}

function normalize(value) {
  return value.replace(/\\/g, "/");
}
