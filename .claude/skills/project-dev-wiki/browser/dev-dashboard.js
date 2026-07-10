const ICONS = {
  layout: '<rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="5" rx="2"/><rect x="13" y="10" width="8" height="11" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/>',
  line: '<path d="M4 6h16"/><path d="M4 12h10"/><path d="M4 18h16"/>',
  branch: '<path d="M6 3v12"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="6" r="3"/><path d="M9 18h3a6 6 0 0 0 6-6V9"/>',
  git: '<circle cx="6" cy="6" r="3"/><circle cx="18" cy="6" r="3"/><circle cx="12" cy="18" r="3"/><path d="M8.6 7.7 11 14.8"/><path d="M15.4 7.7 13 14.8"/><path d="M9 6h6"/>',
  box: '<path d="m21 8-9-5-9 5 9 5 9-5z"/><path d="M3 8v8l9 5 9-5V8"/><path d="M12 13v8"/>',
  database: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  play: '<path d="M8 5v14l11-7z"/>',
  copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  wand: '<path d="m15 4 5 5"/><path d="m14 5 5 5"/><path d="M4 20 19 5"/><path d="m5 5 1-2 1 2 2 1-2 1-1 2-1-2-2-1 2-1z"/><path d="m14 19 1-2 1 2 2 1-2 1-1 2-1-2-2-1 2-1z"/>',
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 2v3"/><path d="M12 19v3"/><path d="M2 12h3"/><path d="M19 12h3"/>',
  chevron: '<path d="m8 10 4 4 4-4"/>',
  alert: '<path d="M12 9v4"/><path d="M12 17h.01"/><path d="M10.3 3.9 2.4 17.5A2 2 0 0 0 4.1 20h15.8a2 2 0 0 0 1.7-2.5L13.7 3.9a2 2 0 0 0-3.4 0z"/>'
};

const WORKSTREAMS = [
  {
    id: "main-postgres",
    type: "main",
    title: "P0 PostgreSQL 正式化",
    status: "in_progress",
    progress: 82,
    taskIds: ["T-089", "T-090", "T-091", "T-092", "T-093", "T-094"],
    objective: "把 P0 从本地 JSON 推进到 PostgreSQL 可运行闭环。",
    next: ["完成 P0_REPOSITORY=postgres 端到端验证", "清理验证数据和启动脚本边界", "准备正式 API/前端联调"]
  },
  {
    id: "main-ui-real-data",
    type: "main",
    title: "用户端 UI 接真实数据",
    status: "in_progress",
    progress: 68,
    taskIds: ["T-076", "T-077", "T-078", "T-079"],
    objective: "让 UI-v0.1 不再只是原型，而是能驱动真实任务、提交、点评和附件。",
    next: ["补齐 postgres 模式下的前端验证", "整理错误提示和加载状态", "把附件上传入口统一到会话与提交"]
  },
  {
    id: "main-product-loop",
    type: "main",
    title: "产品 P0 闭环",
    status: "done",
    progress: 100,
    taskIds: ["T-065", "T-066", "T-067", "T-068", "T-069"],
    objective: "任务、作品、反馈、记忆和成就形成第一版产品闭环。",
    next: ["进入真实数据库和前端体验打磨", "补充端到端验收记录"]
  },
  {
    id: "side-wiki-skill",
    type: "side",
    title: "项目 Wiki Skill",
    status: "done",
    progress: 100,
    taskIds: ["T-072", "T-074", "T-075"],
    objective: "把项目记忆做成可检索、可浏览、可复用的开发知识库。",
    next: ["作为控制台的数据来源继续复用"]
  },
  {
    id: "side-sop-skill",
    type: "side",
    title: "AI 辅助开发 SOP Skill",
    status: "done",
    progress: 100,
    taskIds: ["T-073"],
    objective: "让 AI 按阶段判断、记录、建议下一步，形成可复用开发生产线。",
    next: ["把控制台纳入 SOP 的状态展示层"]
  },
  {
    id: "side-dev-dashboard",
    type: "side",
    title: "开发控制台 Skill",
    status: "planned",
    progress: 24,
    taskIds: ["R-029", "T-095"],
    objective: "把静态任务表升级为可视化项目指挥中心。",
    next: ["确认数据模型", "验证本页原型", "决定独立 Skill 还是并入 project-dev-wiki"]
  },
  {
    id: "feature-conversation",
    type: "feature",
    title: "会话层工作流",
    status: "done",
    progress: 100,
    taskIds: ["T-069", "T-093"],
    objective: "会话里可生成任务、提交作品、触发点评和产生勋章建议。",
    next: ["补充更细的意图识别和错误恢复"]
  },
  {
    id: "feature-attachments",
    type: "feature",
    title: "附件与作品素材",
    status: "in_progress",
    progress: 74,
    taskIds: ["T-079", "T-080", "T-081", "T-084", "T-094"],
    objective: "让聊天记录、作品和复盘材料成为可保存、可下载、可删除的真实附件。",
    next: ["完成 postgres 服务端到端验证", "规划对象存储切换", "补充权限和清理策略"]
  },
  {
    id: "feature-badges",
    type: "feature",
    title: "成就勋章闭环",
    status: "done",
    progress: 100,
    taskIds: ["T-066", "T-067", "T-092"],
    objective: "勋章由学习行为触发，经家长确认后进入长期展示。",
    next: ["后续接更完整规则引擎和前端确认体验"]
  }
];

const MODEL_CARDS = [
  {
    title: "TaskNode",
    items: ["id / title / type", "status / progress", "parentId / dependsOn", "taskIds / relatedRequirements"]
  },
  {
    title: "ProgressSignal",
    items: ["latestCommit", "latestCodeNote", "lastVerifiedAt", "riskLevel"]
  },
  {
    title: "EvidenceLink",
    items: ["sourcePath", "wikiPageId", "taskId", "category"]
  },
  {
    title: "DashboardView",
    items: ["mainline", "sideQuest", "featureArea", "detailPanel"]
  }
];

const TYPE_LABELS = {
  main: "主线任务",
  side: "支线任务",
  feature: "功能任务"
};

const STATUS_LABELS = {
  done: "已完成",
  in_progress: "进行中",
  wait_verify: "待验证",
  planned: "待规划",
  risk: "有风险",
  adopted: "已承接",
  stopped: "中止开发"
};

const STATUS_CLASS = {
  done: "status-done",
  in_progress: "status-progress",
  wait_verify: "status-wait-verify",
  planned: "status-planned",
  risk: "status-risk",
  adopted: "status-adopted",
  stopped: "status-stopped"
};
// 2026-05-16 v2：wait_verify 独立保留（不再合并 in_progress）；推荐区不接 wait_verify
// —— 已交付的 task 等用户验证，不算可推进的下一步任务。
const NON_BATCHABLE_TASK_STATUSES = new Set(["done", "adopted", "stopped", "wait_verify"]);

const BUS_TYPE_LABELS = {
  main: "主线",
  side: "支线",
  feature: "功能",
  other: "其他"
};

const AUTO_REFRESH_MS = 5 * 60 * 1000;

function getViewFromHash() {
  if (window.location.hash === "#bus") return "bus";
  if (window.location.hash === "#git") return "git";
  return "stage";
}

const state = {
  index: null,
  dashboard: null,
  dashboardError: "",
  view: getViewFromHash(),
  filter: "all",
  busStatusFilter: "all",
  busTypeFilter: "all",
  gitView: "status",
  gitBranchFilter: "all",
  gitShowRemoteBranches: true,
  selectedGraphHash: null,
  graphDetails: new Map(),
  graphDetailLoadingHash: "",
  planExpanded: true,
  query: "",
  selectedId: "main-postgres",
  selectedCommands: new Map(),
  refreshStartedAt: Date.now(),
  refreshRemainingMs: AUTO_REFRESH_MS,
  // DEC-2026-05-038: 多 task 并行 tab 切换
  activeTrackId: null,        // 选中的 workstreamId；null 走『刚完成排第一』默认
  tracksLastSeen: loadTracksLastSeen()  // localStorage 同步：{workstreamId: updatedAt|completedAt}
};

function loadTracksLastSeen() {
  try {
    const raw = localStorage.getItem("project-dev-tracks-last-seen");
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function persistTracksLastSeen() {
  try {
    localStorage.setItem("project-dev-tracks-last-seen", JSON.stringify(state.tracksLastSeen));
  } catch {}
}

const multiTrackTabsPanel = document.querySelector("#multiTrackTabs");
// DEC-2026-05-038: 事件委托 — 点击 tab 切换 activeTrackId + 清红点 + 重渲染
multiTrackTabsPanel?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-track-id]");
  if (!button) return;
  const trackId = button.dataset.trackId;
  if (!trackId) return;
  state.activeTrackId = trackId;
  const track = (state.dashboard?.activeTracks ?? []).find((t) => t.workstreamId === trackId);
  if (track) markTrackSeen(track);
  renderMultiTrackTabs();
  renderCurrentExecution();
});

const currentExecutionPanel = document.querySelector("#currentExecutionPanel");
const gitStatusPanel = document.querySelector("#gitStatusPanel");
const nextSuggestionsPanel = document.querySelector("#nextSuggestionsPanel");
const commandPanel = document.querySelector("#commandPanel");
const summaryGrid = document.querySelector("#summaryGrid");
const allTaskBusPanel = document.querySelector("#allTaskBusPanel");
const laneGrid = document.querySelector("#laneGrid");
const laneMeta = document.querySelector("#laneMeta");
const detailContent = document.querySelector("#detailContent");
const freshness = document.querySelector("#freshness");
const modelGrid = document.querySelector("#modelGrid");
const workspacePanel = document.querySelector(".workspace");
const modelPanel = document.querySelector(".model-panel");
const searchInput = document.querySelector("#searchInput");
const railTabs = Array.from(document.querySelectorAll(".rail-tab"));
const planToggle = document.querySelector("[data-toggle-plan]");
const planSubnav = document.querySelector("[data-plan-subnav]");

document.querySelectorAll("[data-icon]").forEach((node) => {
  node.innerHTML = icon(node.dataset.icon);
});

function icon(name) {
  return `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${ICONS[name] ?? ICONS.layout}</svg>`;
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function formatDate(value) {
  if (!value) return "暂无时间";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString("zh-CN", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit"
  });
}

function formatRemainingTime(ms) {
  const totalSeconds = Math.max(0, Math.ceil(ms / 1000));
  const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const seconds = String(totalSeconds % 60).padStart(2, "0");
  return `${minutes}:${seconds}`;
}

function getRefreshProgress() {
  return clamp((state.refreshRemainingMs / AUTO_REFRESH_MS) * 100, 0, 100);
}

function targetKey(target) {
  return `${target.kind}:${target.id || target.title}`;
}

function getSelectedTargets() {
  return Array.from(state.selectedCommands.values());
}

function parseTaskTarget(text, contextTitle = "下一步") {
  const value = String(text ?? "").trim();
  // 2026-05-17 v3.2：放宽分隔符——支持 T-NNN<冒号或空格>title，避免 current-task.json
  // 用空格分隔时 id 抽不出来导致跟 allTaskBus 兜底重复推荐
  const match = value.match(/(T-\d+)\s*[：:\s]\s*(.+)$/);
  return {
    kind: "next-step",
    id: match?.[1] ?? "",
    title: match?.[2]?.trim() || value || contextTitle,
    description: match ? "" : value,
    source: contextTitle
  };
}

function createWorkstreamTarget(workstream) {
  return {
    kind: "workstream",
    id: workstream.id,
    title: workstream.title,
    description: workstream.objective,
    source: TYPE_LABELS[workstream.type] ?? "任务组"
  };
}

function canBatchWorkstream(workstream) {
  // 2026-05-16 本地 patch（Align 用户配置）：放宽到 in_progress，匹配后端 isBatchableTask 同一原则。
  // 原因：实际项目里 workstream 长期处于 in_progress，仅认 planned 会让全局推荐区永远空。
  return workstream?.status === "planned" || workstream?.status === "in_progress";
}

function canBatchNextItem(item) {
  const value = String(item ?? "").trim();
  if (!value || /^(已完成|已承接|中止开发)/.test(value)) return false;
  const taskId = value.match(/\bT-\d{3,}\b/i)?.[0];
  const status = taskId ? getTaskStatus(taskId) : "";
  return !NON_BATCHABLE_TASK_STATUSES.has(status);
}

function canShowNextSuggestion(workstream, item) {
  // 2026-05-16 本地 patch（Align 用户配置）：同上放宽到 in_progress。
  return (workstream?.status === "planned" || workstream?.status === "in_progress") && canBatchNextItem(item);
}

function canShowRecommendedAction(item, execution = null) {
  const value = String(item ?? "").trim();
  if (!value || value.startsWith("刷新") || value.startsWith("确认") || value.startsWith("已完成")) {
    return false;
  }
  if (execution?.status === "just_completed") {
    return isFollowUpRecommendation(value);
  }
  return true;
}

function getTaskStatus(taskId) {
  const targetId = String(taskId ?? "").toUpperCase();
  const tasks = state.dashboard?.allTaskBus?.tasks ?? [];
  return tasks.find((task) => String(task.id ?? "").toUpperCase() === targetId)?.status ?? "";
}

function isFollowUpRecommendation(value) {
  return /\bT-\d{3,}\b/i.test(value) || /^(后续|下一步|建议|进入|提交)/.test(value);
}

function isSelected(target) {
  return state.selectedCommands.has(targetKey(target));
}

function toggleTarget(target) {
  const key = targetKey(target);
  if (state.selectedCommands.has(key)) {
    state.selectedCommands.delete(key);
  } else {
    state.selectedCommands.set(key, target);
  }
  render();
}

function clearSelectedTargets() {
  state.selectedCommands.clear();
  render();
}

function addTargets(targets) {
  targets.forEach((target) => {
    state.selectedCommands.set(targetKey(target), target);
  });
  render();
}

function buildSingleCommand(label, contextTitle = "开发控制台") {
  const target = parseTaskTarget(label, contextTitle);
  const title = target.id ? `${target.id}：${target.title}` : target.title;
  const verb = target.id ? "进入" : "执行";
  return [
    `${verb} ${title}`,
    "",
    "要求：先更新当前开发任务运行态；完成实现、验证和项目记忆记录；如果涉及长驻服务，用后台启动加短健康检查，避免前台卡住。"
  ].join("\n");
}

function buildBatchCommand(targets) {
  const lines = targets.map((target, index) => {
    const title = target.id && target.kind !== "workstream" ? `${target.id}：${target.title}` : target.title;
    return `${index + 1}. ${title}${target.source ? `（${target.source}）` : ""}`;
  });
  return [
    "进入批量开发任务：",
    ...lines,
    "",
    "执行要求：",
    "1. 先把 current-task.json 更新为本批次正在开发状态。",
    "2. 按顺序推进任务，发现阻塞时记录原因并跳到可继续的下一项。",
    "3. 每个任务完成后更新项目记忆、测试记录和控制台运行态。",
    "4. 本批结束后给出已完成、未完成、风险和建议提交范围。"
  ].join("\n");
}

function getNextSuggestionTargets() {
  const suggestions = [];
  const seen = new Set();
  const execution = getCurrentExecution();

  for (const item of execution?.next ?? []) {
    if (!canShowRecommendedAction(item, execution)) continue;
    const target = {
      ...parseTaskTarget(item, "推荐下一步"),
      kind: "recommendation",
      workstreamId: execution.workstreamId ?? "",
      workstreamTitle: "推荐下一步"
    };
    const key = targetKey(target);
    if (seen.has(key)) continue;
    seen.add(key);
    suggestions.push(target);
  }

  for (const workstream of getWorkstreams()) {
    if (!canBatchWorkstream(workstream)) continue;
    for (const item of workstream.next ?? []) {
      if (!canShowNextSuggestion(workstream, item)) continue;
      const target = parseTaskTarget(item, workstream.title);
      const key = targetKey(target);
      if (seen.has(key)) continue;
      seen.add(key);
      suggestions.push({
        ...target,
        workstreamId: workstream.id,
        workstreamTitle: workstream.title
      });
    }
  }

  // 2026-05-17 v4：推荐区只接『即时』候选——
  //   ① 真 wip（status === 'in_progress'）
  //   ② current-task.next 显式提到 T-NNN 的 planned（即 next_up）
  // planned 但**未被 current-task.next 提到**的归到 Backlog 区（renderBacklog），不进推荐。
  // 这样区分『即时区』vs『未排期归档区』的语义。
  const allTasks = state.dashboard?.allTaskBus?.tasks ?? [];
  const nextUpSet = getNextUpTNoSet();
  for (const task of allTasks) {
    if (suggestions.length >= 6) break;
    const taskTitle = task?.title || task?.name;
    if (!task?.id || !taskTitle) continue;
    const isWip = task.status === "in_progress";
    const isNextUpPlanned = task.status === "planned" && nextUpSet.has(task.id);
    if (!isWip && !isNextUpPlanned) continue;
    const item = `${task.id}：${taskTitle}`;
    const target = {
      ...parseTaskTarget(item, isWip ? "进行中" : "近期排上"),
      kind: "recommendation",
      workstreamId: "",
      workstreamTitle: isWip ? "进行中" : "近期排上"
    };
    const key = targetKey(target);
    if (seen.has(key)) continue;
    seen.add(key);
    suggestions.push(target);
  }

  return suggestions.slice(0, 6);
}

// 2026-05-17 v4：从 current-task.json next 数组抽出所有 T-NNN，作为『近期要排上』集合
function getNextUpTNoSet() {
  const execution = getCurrentExecution();
  const set = new Set();
  for (const item of execution?.next ?? []) {
    const m = String(item ?? "").match(/\bT-\d{3,}\b/g);
    if (m) for (const t of m) set.add(t);
  }
  return set;
}

function renderCurrentTaskPanel(execution, title, summary) {
  if (!execution?.taskId) {
    return `
      <p class="eyebrow">当前任务</p>
      <div class="current-task-box">
        <strong>暂无当前任务</strong>
        <span>等待下一个明确任务。</span>
      </div>
    `;
  }

  return `
    <p class="eyebrow">当前任务</p>
    <div class="current-task-box">
      <strong>${escapeHtml(execution.t_no ? `${execution.t_no} ${title}` : `${execution.taskId} ${title}`)}</strong>
      <span>${escapeHtml(summary)}</span>
      ${execution.taskSourcePath ? `<code>${escapeHtml(execution.taskSourcePath)}</code>` : ""}
    </div>
  `;
}

function countTextLines(value) {
  const text = String(value ?? "");
  if (!text) return 0;
  return text.split(/\r?\n/).length;
}

async function copyText(value, message = "已复制到剪贴板") {
  try {
    await navigator.clipboard.writeText(value);
  } catch {
    const textarea = document.createElement("textarea");
    textarea.value = value;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand("copy");
    textarea.remove();
  }
  showToast(message);
}

function showToast(message) {
  const existing = document.querySelector(".dashboard-toast");
  existing?.remove();
  const toast = document.createElement("div");
  toast.className = "dashboard-toast";
  toast.setAttribute("role", "status");
  toast.setAttribute("aria-live", "polite");
  toast.textContent = message;
  document.body.appendChild(toast);
  window.setTimeout(() => toast.remove(), 1800);
}

function shortenPath(filePath) {
  const value = String(filePath ?? "");
  if (value.length <= 42) return value;
  return `...${value.slice(-39)}`;
}

function quoteGitPath(filePath) {
  return `"${String(filePath ?? "").replaceAll('"', '\\"')}"`;
}

function getCommitScopeConfirmationKey(commitScope) {
  return `commit-scope-confirmed:${commitScope?.scopeId ?? "default"}`;
}

function isCommitScopeConfirmed(commitScope) {
  if (!commitScope) return false;
  return window.localStorage.getItem(getCommitScopeConfirmationKey(commitScope)) === "true";
}

function setCommitScopeConfirmed(commitScope, confirmed) {
  if (!commitScope) return;
  const key = getCommitScopeConfirmationKey(commitScope);
  if (confirmed) {
    window.localStorage.setItem(key, "true");
  } else {
    window.localStorage.removeItem(key);
  }
}

function buildCommitScopeCommands(commitScope) {
  const paths = (commitScope?.include ?? []).filter(Boolean);
  const add = paths.length ? `git add -- ${paths.map(quoteGitPath).join(" ")}` : "git status --short";
  const message = commitScope?.commitMessage || "chore: update control console batch";
  const commit = `git commit -m "${message.replaceAll('"', '\\"')}"`;
  const flow = [
    "# 先确认范围",
    "git status --short",
    "",
    "# 只暂存已确认的提交包",
    add,
    "",
    "# 复核暂存结果",
    "git diff --cached --name-only",
    "git diff --cached --check",
    "",
    "# 提交",
    commit
  ].join("\n");
  return { add, commit, flow };
}

async function requestStageCommitScope(commitScope, action) {
  const response = await fetch("/api/dev-wiki/git/stage-scope", {
    method: "POST",
    headers: {
      "content-type": "application/json"
    },
    body: JSON.stringify({
      action,
      scopeId: commitScope?.scopeId,
      confirmed: true,
      safetyPhrase: "STAGE_COMMIT_SCOPE"
    })
  });
  const payload = await response.json();
  if (!response.ok || !payload.ok) {
    throw new Error(payload.error || "暂存请求失败");
  }
  return payload;
}

async function requestGitCommitDetail(hash) {
  if (!hash) return null;
  const response = await fetch(`/api/dev-wiki/git/commit?hash=${encodeURIComponent(hash)}`);
  const payload = await response.json();
  if (!response.ok || !payload.ok) {
    throw new Error(payload.error || "读取提交详情失败");
  }
  return payload.commit;
}

function getPages() {
  return state.index?.pages ?? [];
}

function getWorkstreams() {
  if (state.dashboardError) return [];
  return state.dashboard?.workstreams ?? [];
}

function getCurrentExecution() {
  return state.dashboard?.currentExecution ?? null;
}

// DEC-2026-05-038: 后端排好序 (just_completed 优先 → wip → 其他；同状态按 updatedAt desc)
function getActiveTracks() {
  return state.dashboard?.activeTracks ?? [];
}

// 当前选中的 track。activeTrackId=null 走默认（后端排序第一条 = Q5『刚完成排第一』）；
// 找不到匹配的 workstreamId（如 task 已收尾、文件删了）也 fallback 第一条；
// 没有 activeTracks 则 fallback 旧 currentExecution。
function getActiveTrack() {
  const tracks = getActiveTracks();
  if (!tracks.length) return getCurrentExecution();
  if (state.activeTrackId) {
    const hit = tracks.find((t) => t.workstreamId === state.activeTrackId);
    if (hit) return hit;
  }
  return tracks[0];
}

// 红点判断：当前 track 的 updatedAt/completedAt 跟 localStorage 记的 lastSeen 不同 → 有更新
function trackHasUpdate(track) {
  const seen = state.tracksLastSeen[track.workstreamId];
  const cur = track.updatedAt || track.completedAt || track.startedAt || "";
  if (!seen) return true; // 没看过算有更新
  return seen !== cur;
}

// 用户点击 tab 时清红点
function markTrackSeen(track) {
  if (!track || !track.workstreamId) return;
  const cur = track.updatedAt || track.completedAt || track.startedAt || "";
  state.tracksLastSeen[track.workstreamId] = cur;
  persistTracksLastSeen();
}

function getGitStatus() {
  return state.dashboard?.gitStatus ?? null;
}

function getGitGraph() {
  return state.dashboard?.gitGraph ?? null;
}

function getCommitScope() {
  return state.dashboard?.commitScope ?? null;
}

function getAllTaskBus() {
  return state.dashboard?.allTaskBus ?? {
    total: 0,
    progress: 0,
    statusCounts: {},
    typeCounts: {},
    latestTasks: [],
    tasks: []
  };
}

function evidenceFor(workstream) {
  const ids = workstream.allTaskIds ?? workstream.taskIds ?? [];
  return getPages()
    .filter((page) => {
      const text = [
        page.title,
        page.summary,
        page.sourcePath,
        page.contentPreview,
        ...(page.relatedTasks ?? []),
        ...(page.relatedRequirements ?? [])
      ].join(" ");
      return ids.some((id) => text.includes(id));
    })
    .sort((a, b) => new Date(b.updatedAt ?? 0) - new Date(a.updatedAt ?? 0))
    .slice(0, 6);
}

function filteredWorkstreams() {
  const query = state.query.trim().toLowerCase();
  return getWorkstreams().filter((item) => state.filter === "all" || item.type === state.filter)
    .filter((item) => {
      if (!query) return true;
      const text = [
        item.title,
        item.objective,
        item.status,
        item.type,
        ...(item.taskIds ?? []),
        ...(item.next ?? [])
      ]
        .join(" ")
        .toLowerCase();
      return text.includes(query);
    });
}

function filteredAllTasks() {
  const query = state.query.trim().toLowerCase();
  return (getAllTaskBus().tasks ?? [])
    .filter((task) => state.busStatusFilter === "all" || task.status === state.busStatusFilter)
    .filter((task) => state.busTypeFilter === "all" || task.type === state.busTypeFilter)
    .filter((task) => {
      if (!query) return true;
      const text = [
        task.id,
        task.logicalId,
        task.title,
        task.type,
        task.typeLabel,
        task.module,
        task.status,
        task.rawStatus,
        task.goal,
        task.result,
        task.risk,
        task.archivePath
      ].join(" ").toLowerCase();
      return text.includes(query);
    });
}

function renderCurrentExecution() {
  if (!currentExecutionPanel) return;

  // DEC-2026-05-038: 优先用选中 track，没有 activeTracks 时 fallback 旧 currentExecution
  const execution = getActiveTrack();
  const status = execution?.status ?? "idle";
  const isActive = status === "active";
  const isCompleted = status === "just_completed";
  const className = isActive ? "is-active" : isCompleted ? "is-completed" : status === "invalid" ? "is-risk" : "is-idle";
  // DEC-2026-05-041: 优先用 humanTitle（给老板看的人话），fallback 技术 title（grep 索引保留）
  const title = execution?.humanTitle || execution?.title || "暂无当前任务";
  const summary = execution?.summary ?? "当前没有登记正在开发的任务。";

  currentExecutionPanel.innerHTML = `
    <article class="current-execution-card ${className}">
      <button
        type="button"
        class="current-execution-mark countdown-mark"
        style="--refresh-progress:${getRefreshProgress()}%"
        title="点击立即刷新；页面将在 ${formatRemainingTime(state.refreshRemainingMs)} 后自动刷新"
        aria-label="点击立即刷新；页面将在 ${formatRemainingTime(state.refreshRemainingMs)} 后自动刷新"
        data-refresh-now
      >
        <span>${icon(isActive ? "play" : isCompleted ? "check" : status === "invalid" ? "alert" : "clock")}</span>
      </button>
      <div class="current-execution-main">
        <div class="current-execution-top">
          <p class="eyebrow">当前执行态</p>
          <span class="execution-pill ${className}">${escapeHtml(execution?.statusLabel ?? "无当前任务")}</span>
        </div>
        <h2>${escapeHtml(execution?.t_no ? `${execution.t_no} ${title}` : execution?.taskId ? `${execution.taskId} ${title}` : title)}</h2>
        <p class="task-summary">${escapeHtml(summary)}</p>
        <div class="chip-row">
          ${execution?.stage ? `<span class="task-chip">${escapeHtml(execution.stage)}</span>` : ""}
          ${execution?.planStatus ? `<span class="task-chip">计划状态：${escapeHtml(execution.planStatus)}</span>` : ""}
          ${execution?.startedAt ? `<span class="task-chip">开始：${escapeHtml(formatDate(execution.startedAt))}</span>` : ""}
          ${execution?.updatedAt ? `<span class="task-chip">更新：${escapeHtml(formatDate(execution.updatedAt))}</span>` : ""}
        </div>
      </div>
      <div class="current-execution-side">
        ${renderCurrentTaskPanel(execution, title, summary)}
      </div>
    </article>
  `;
}

// DEC-2026-05-038: 渲染并行 task 线 tab 切换栏
// - 0-1 条 track：隐藏栏（只有一条线没必要 tab）
// - N>=2 条：横向 tab，每个 tab 显示 T-NNN 短标题 + status 徽章 + 红点（如有更新）
// - 选中 tab 用 .is-active；未选中默认第一个（Q5 后端排好序的 just_completed 排第一）
function renderMultiTrackTabs() {
  if (!multiTrackTabsPanel) return;
  const tracks = getActiveTracks();
  if (tracks.length < 2) {
    multiTrackTabsPanel.innerHTML = "";
    multiTrackTabsPanel.hidden = true;
    return;
  }
  multiTrackTabsPanel.hidden = false;
  const activeTrack = getActiveTrack();
  const activeId = activeTrack?.workstreamId ?? tracks[0]?.workstreamId;
  multiTrackTabsPanel.innerHTML = `
    <div class="multi-track-tabs-head">
      <span class="eyebrow">${tracks.length} 条并行任务线</span>
      <span class="multi-track-hint">点 tab 切换查看；红点 = 该线状态有更新未看过</span>
    </div>
    <div class="multi-track-tabs-row" role="tablist">
      ${tracks.map((track) => {
        const isActive = track.workstreamId === activeId;
        const hasUpdate = trackHasUpdate(track);
        const tNo = track.t_no || track.taskId || "—";
        // DEC-2026-05-041: tab 也优先用 humanTitle
        const titleShort = (track.humanTitle || track.title || "").slice(0, 24);
        const status = track.status || "idle";
        const statusLabel = track.statusLabel || status;
        const trackClass = ["multi-track-tab"];
        if (isActive) trackClass.push("is-active");
        trackClass.push(`is-status-${status}`);
        if (hasUpdate && !isActive) trackClass.push("has-update");
        return `
          <button
            type="button"
            class="${trackClass.join(" ")}"
            role="tab"
            aria-selected="${isActive ? "true" : "false"}"
            data-track-id="${escapeHtml(track.workstreamId)}"
            title="${escapeHtml(track.workstreamId)} · ${escapeHtml(statusLabel)}"
          >
            <span class="multi-track-tab-tno">${escapeHtml(tNo)}</span>
            <span class="multi-track-tab-title">${escapeHtml(titleShort)}</span>
            <span class="multi-track-tab-pill">${escapeHtml(statusLabel)}</span>
            ${hasUpdate && !isActive ? `<span class="multi-track-tab-dot" aria-hidden="true"></span>` : ""}
          </button>
        `;
      }).join("")}
    </div>
  `;
}

function renderGitStatus() {
  if (!gitStatusPanel) return;
  const gitStatus = getGitStatus();
  if (!gitStatus?.available) {
    gitStatusPanel.innerHTML = `
      <div class="git-page-head">
        <div>
          <p class="eyebrow">Git 状态</p>
          <h2>代码状态</h2>
        </div>
      </div>
      <article class="git-status-card">
        <div class="git-status-head">
          <div>
            <p class="eyebrow">代码状态</p>
            <h2>未检测到 Git 仓库</h2>
          </div>
        </div>
        <p class="task-summary">当前工作目录没有可读取的 Git 状态。</p>
        <p class="task-summary">如果这是新项目，请先在项目根目录执行 <code>git init</code>，然后刷新 Dashboard。</p>
      </article>
    `;
    return;
  }

  if (gitStatus.initialized === false) {
    const gitCommands = buildGitCommands(gitStatus, []);
    gitStatusPanel.innerHTML = `
      <div class="git-page-head">
        <div>
          <p class="eyebrow">Git 状态</p>
          <h2>代码状态</h2>
        </div>
        <span class="task-summary">Git 面板需要目标项目先初始化本地仓库。</span>
      </div>
      <article class="git-status-card is-dirty">
        <div class="git-status-head">
          <div>
            <p class="eyebrow">Git 未初始化</p>
            <h2>当前项目还没有 .git 目录</h2>
          </div>
          <span class="status-pill status-risk">需要 git init</span>
        </div>
        <p class="task-summary">${escapeHtml(gitStatus.setupHint || "先初始化本地 Git 仓库后，Dashboard 才能读取实时 Git 状态。")}</p>
        <p class="task-summary">这一步只创建本地 Git 元数据，不会提交、不添加远程，也不会推送代码。</p>
        <div class="git-command-bar">
          <button class="primary-command" type="button" data-copy-git-command="init">复制 git init</button>
          <button class="ghost-command" type="button" data-copy-git-command="flow">复制初始化流程</button>
          <button class="ghost-command" type="button" data-copy-git-command="refresh">复制刷新</button>
        </div>
        <pre class="git-command-preview">${escapeHtml(gitCommands.flow)}</pre>
      </article>
    `;
    return;
  }

  const recentCommits = gitStatus.recentCommits ?? [];
  const changedFiles = gitStatus.changedFiles ?? [];
  const suggestedFiles = gitStatus.suggestedFiles ?? [];
  const suggestedPathSet = new Set(suggestedFiles.map((file) => file.path));
  const otherChangedFiles = gitStatus.otherChangedFiles ?? changedFiles.filter((file) => !suggestedPathSet.has(file.path));
  const gitCommands = buildGitCommands(gitStatus, suggestedFiles);
  const commitScope = getCommitScope();
  const currentTaskLabel = gitStatus.currentTaskId
    ? `${gitStatus.currentTaskId} ${gitStatus.currentTaskHasCommit ? "已有提交" : "暂无提交"}`
    : "暂无当前任务";
  const graph = getGitGraph();

  gitStatusPanel.innerHTML = `
    <div class="git-page-head">
      <div>
        <p class="eyebrow">Git 状态</p>
        <h2>代码状态</h2>
      </div>
      <span class="task-summary">查看工作区改动、建议提交包、历史快照和提交图谱。</span>
    </div>
    <div class="git-view-tabs" role="tablist" aria-label="Git 视图">
      <button type="button" class="${state.gitView === "status" ? "is-active" : ""}" data-git-view="status">状态</button>
      <button type="button" class="${state.gitView === "graph" ? "is-active" : ""}" data-git-view="graph">提交图谱</button>
    </div>
    ${state.gitView === "graph" ? renderGitGraph(graph, gitStatus) : `
    <article class="git-status-card ${gitStatus.isDirty ? "is-dirty" : "is-clean"}">
      <div class="git-status-head">
        <div>
          <p class="eyebrow">代码状态</p>
          <h2>${escapeHtml(gitStatus.branch)}</h2>
        </div>
        <span class="status-pill ${gitStatus.isDirty ? "status-planned" : "status-done"}">
          ${gitStatus.isDirty ? `${escapeHtml(gitStatus.changedCount)} 个改动` : "工作区干净"}
        </span>
      </div>
      ${renderGitSyncSummary(gitStatus)}
      <div class="git-status-grid">
        <div class="git-metric">
          <span>已修改</span>
          <strong>${escapeHtml(gitStatus.modifiedCount ?? 0)}</strong>
        </div>
        <div class="git-metric">
          <span>未跟踪</span>
          <strong>${escapeHtml(gitStatus.untrackedCount ?? 0)}</strong>
        </div>
        <div class="git-metric">
          <span>当前任务</span>
          <strong>${escapeHtml(currentTaskLabel)}</strong>
        </div>
        <div class="git-metric">
          <span>远程同步</span>
          <strong>${escapeHtml(getGitSyncLabel(gitStatus))}</strong>
        </div>
        <div class="git-metric">
          <span>建议提交信息</span>
          <code>${escapeHtml(gitStatus.suggestedCommitMessage)}</code>
        </div>
      </div>
      <p class="task-summary">状态来源：${escapeHtml(getGitStatusSourceLabel(gitStatus.statusSource))}</p>
      <p class="task-summary">历史快照只在 Git 命令不可用时兜底；当前以实时 Git 状态为准，干净工作区不会读取旧快照提交包。</p>
      <div class="git-command-bar">
        <button class="ghost-command" type="button" data-copy-git-command="add">复制 add</button>
        <button class="ghost-command" type="button" data-copy-git-command="commit">复制 commit</button>
        <button class="primary-command" type="button" data-copy-git-command="flow">复制提交流程</button>
      </div>
      <button class="ghost-command" type="button" data-copy-git-command="push">复制 push</button>
      <button class="ghost-command" type="button" data-copy-git-command="refresh">复制刷新</button>
      <pre class="git-command-preview">${escapeHtml(gitCommands.flow)}</pre>
      ${renderCommitScopeReview(commitScope, gitStatus)}
      ${renderCommitReview(suggestedFiles, otherChangedFiles)}
      <div class="git-status-columns">
        <section>
          <p class="eyebrow">建议提交范围</p>
          <div class="git-file-list">
            ${
              suggestedFiles.length
                ? suggestedFiles.map(renderGitFile).join("")
                : `<span class="task-summary">暂无待提交文件。</span>`
            }
          </div>
        </section>
        <section>
          <p class="eyebrow">最近提交</p>
          <div class="git-commit-list">
            ${
              recentCommits.length
                ? recentCommits.map(renderGitCommit).join("")
                : `<span class="task-summary">暂无提交记录。</span>`
            }
          </div>
        </section>
      </div>
      ${
        changedFiles.length > suggestedFiles.length
          ? `<p class="task-summary">工作区共有 ${escapeHtml(changedFiles.length)} 个改动，已优先展示与当前任务最相关的 ${escapeHtml(suggestedFiles.length)} 个。</p>`
          : ""
      }
    </article>
    `}
  `;
}

function renderGitGraph(graph, gitStatus) {
  if (!graph?.available) {
    return `
      <article class="git-graph-card">
        <p class="task-summary">暂无可读取的 Git 提交图谱。</p>
      </article>
    `;
  }

  const rows = getFilteredGitGraphRows(graph);
  const selected = getSelectedGraphRow(graph, rows);
  const branchOptions = (graph.branches ?? [])
    .filter((branch) => state.gitShowRemoteBranches || branch.kind !== "remote")
    .slice(0, 24);
  const selectedDetail = selected?.hash ? state.graphDetails.get(selected.hash) : null;
  return `
    <article class="git-graph-card">
      <div class="git-graph-toolbar">
        <label>
          <span>Branches:</span>
          <select aria-label="Branches" data-git-branch-filter>
            <option value="all">Show All</option>
            ${branchOptions.map((branch) => `<option value="${escapeHtml(branch.name)}" ${state.gitBranchFilter === branch.name ? "selected" : ""}>${escapeHtml(branch.name)}</option>`).join("")}
          </select>
        </label>
        <label class="git-graph-check">
          <input type="checkbox" data-git-remote-toggle ${state.gitShowRemoteBranches ? "checked" : ""}>
          <span>Show Remote Branches</span>
        </label>
        <span class="task-chip">${escapeHtml(rows.length)} 条提交</span>
        <span class="task-chip">只读视图</span>
      </div>
      <div class="git-graph-layout">
        <section class="git-graph-table" aria-label="Git Graph 提交图谱">
          <div class="git-graph-header">
            <span>Graph</span>
            <span>Description</span>
            <span>Date</span>
            <span>Author</span>
            <span>Commit</span>
          </div>
          <div class="git-graph-rows">
            ${graph.uncommitted ? renderGitGraphUncommitted(graph.uncommitted, gitStatus) : ""}
            ${
              rows.length
                ? rows.map((row) => renderGitGraphRow(row, selected?.hash === row.hash)).join("")
                : `<div class="git-graph-empty">没有匹配当前搜索的提交。</div>`
            }
          </div>
        </section>
        <aside class="git-graph-detail">
          ${renderGitGraphDetail(selected, graph, selectedDetail)}
        </aside>
      </div>
      <p class="task-summary">图谱来自实时 Git log；工作区改动置顶，提交节点可点击查看任务编号、分支标签和父提交。</p>
    </article>
  `;
}

function getFilteredGitGraphRows(graph) {
  const rows = graph?.rows ?? [];
  const query = state.query.trim().toLowerCase();
  return rows.filter((row) => {
    if (state.gitBranchFilter !== "all" && !(row.branchNames ?? []).includes(state.gitBranchFilter)) {
      return false;
    }
    if (!state.gitShowRemoteBranches && isRemoteOnlyGraphRow(row)) {
      return false;
    }
    if (!query) return true;
    const refs = (row.refs ?? []).map((ref) => ref.name).join(" ");
    const tasks = (row.taskIds ?? []).join(" ");
    const branches = (row.branchNames ?? []).join(" ");
    return [row.subject, row.shortHash, row.author, refs, tasks, branches]
      .join(" ")
      .toLowerCase()
      .includes(query);
  });
}

function isRemoteOnlyGraphRow(row) {
  const branchNames = row.branchNames ?? [];
  if (!branchNames.length) return false;
  return branchNames.every((name) => name.startsWith("origin/") || name.startsWith("remotes/"));
}

function getSelectedGraphRow(graph, rows) {
  const allRows = graph?.rows ?? [];
  return allRows.find((row) => row.hash === state.selectedGraphHash)
    ?? rows[0]
    ?? allRows[0]
    ?? null;
}

function renderGitGraphUncommitted(uncommitted, gitStatus) {
  return `
    <button class="git-graph-row is-uncommitted" type="button" disabled>
      <span class="git-graph-cell">${renderGraphVisual({ lane: 0, activeLanes: [0], laneCount: 1 }, true)}</span>
      <span class="git-graph-description">
        <strong>${escapeHtml(uncommitted.subject)}</strong>
        <span class="git-graph-refs">
          <em>working tree</em>
          ${gitStatus?.branch ? `<em>${escapeHtml(gitStatus.branch)}</em>` : ""}
        </span>
      </span>
      <span>${escapeHtml(formatDate(uncommitted.committedAt))}</span>
      <span>*</span>
      <code>*</code>
    </button>
  `;
}

function renderGitGraphRow(row, selected) {
  const refs = (row.refs ?? []).filter((ref) => state.gitShowRemoteBranches || ref.kind !== "remote");
  const tasks = row.taskIds ?? [];
  const branches = (row.branchNames ?? [])
    .filter((name) => state.gitShowRemoteBranches || (!name.startsWith("origin/") && !name.startsWith("remotes/")))
    .filter((name) => !refs.some((ref) => ref.name === name))
    .slice(0, 2);
  return `
    <button class="git-graph-row ${selected ? "is-selected" : ""} ${row.isCurrentTask ? "is-current-task" : ""}" type="button" data-git-commit="${escapeHtml(row.hash)}">
      <span class="git-graph-cell">${renderGraphVisual(row, false)}</span>
      <span class="git-graph-description">
        <strong>${escapeHtml(row.subject)}</strong>
        <span class="git-graph-refs">
          ${refs.map((ref) => `<em class="${ref.kind === "remote" ? "is-remote" : ""}">${escapeHtml(ref.name)}</em>`).join("")}
          ${branches.map((name) => `<em class="${name.startsWith("origin/") || name.startsWith("remotes/") ? "is-remote" : ""}">${escapeHtml(name)}</em>`).join("")}
          ${tasks.map((taskId) => `<em class="is-task">${escapeHtml(taskId)}</em>`).join("")}
          ${row.isMerge ? `<em>merge</em>` : ""}
        </span>
      </span>
      <span>${escapeHtml(formatGraphDate(row.committedAt))}</span>
      <span>${escapeHtml(row.author || "-")}</span>
      <code>${escapeHtml(row.shortHash)}</code>
    </button>
  `;
}

function renderGraphVisual(row, uncommitted) {
  const laneCount = Math.max(1, Math.min(row.laneCount ?? 1, 6));
  const active = new Set((row.activeLanes ?? [row.lane]).map((lane) => Math.min(lane, laneCount - 1)));
  const connectors = (row.graphConnectors ?? []).map((connector) => ({
    from: Math.min(connector.from ?? row.lane ?? 0, laneCount - 1),
    to: Math.min(connector.to ?? row.lane ?? 0, laneCount - 1),
    kind: connector.kind ?? "branch"
  }));
  const laneMarkup = Array.from({ length: laneCount }, (_, lane) => {
    const isNode = lane === Math.min(row.lane ?? 0, laneCount - 1);
    const isConnectorLane = connectors.some((connector) => connector.from === lane || connector.to === lane);
    const isActive = active.has(lane) || isNode || isConnectorLane;
    return `
      <i class="git-graph-lane lane-${lane} ${isActive ? "is-active" : ""} ${isNode ? "is-node" : ""} ${uncommitted ? "is-uncommitted" : ""}">
        ${isNode ? "<b></b>" : ""}
      </i>
    `;
  }).join("");
  const connectorMarkup = connectors.map((connector) => {
    const leftLane = Math.min(connector.from, connector.to);
    const width = Math.max(11, Math.abs(connector.to - connector.from) * 11);
    const left = leftLane * 11 + 5;
    return `<i class="git-graph-connector is-${escapeHtml(connector.kind)}" style="--connector-left:${left}px;--connector-width:${width}px"></i>`;
  }).join("");
  return `${connectorMarkup}${laneMarkup}`;
}

function renderGitGraphDetail(row, graph, detail) {
  if (!row) {
    return `<p class="task-summary">选择一条提交查看详情。</p>`;
  }
  const refs = row.refs ?? [];
  const parents = row.parents ?? [];
  const tasks = row.taskIds ?? [];
  const loading = state.graphDetailLoadingHash === row.hash;
  const detailFiles = detail?.files ?? [];
  return `
    <div class="git-graph-detail-head">
      <p class="eyebrow">Commit Detail</p>
      <h3>${escapeHtml(row.shortHash)}</h3>
    </div>
    <p class="git-graph-detail-title">${escapeHtml(row.subject)}</p>
    <div class="git-graph-detail-grid">
      <span>作者</span><strong>${escapeHtml(row.author || "-")}</strong>
      <span>时间</span><strong>${escapeHtml(formatDate(row.committedAt))}</strong>
      <span>当前分支</span><strong>${escapeHtml(graph.branch || "-")}</strong>
      <span>父提交</span><strong>${escapeHtml(parents.length ? parents.map((hash) => hash.slice(0, 7)).join(", ") : "-")}</strong>
    </div>
    <div class="chip-row">
      ${refs.length ? refs.map((ref) => `<span class="task-chip">${escapeHtml(ref.name)}</span>`).join("") : `<span class="task-chip">无标签</span>`}
      ${tasks.map((taskId) => `<span class="task-chip">${escapeHtml(taskId)}</span>`).join("")}
    </div>
    <div class="git-graph-detail-actions" data-git-graph-detail-actions="${escapeHtml(row.hash)}">
      <button class="ghost-command" type="button" data-load-commit-detail="${escapeHtml(row.hash)}" ${loading ? "disabled" : ""}>
        ${loading ? "读取中..." : detail ? "刷新文件变更" : "查看文件变更"}
      </button>
      ${detail?.patch ? `<button class="ghost-command" type="button" data-copy-commit-patch="${escapeHtml(row.hash)}" aria-label="复制整个提交 patch">复制 patch</button>` : ""}
    </div>
    ${
      detail
        ? renderGitCommitDetailFiles(detailFiles, detail.patch)
        : `<p class="task-summary">点击“查看文件变更”读取该提交的文件列表和 patch 预览。</p>`
    }
  `;
}

function renderGitCommitDetailFiles(files, patch) {
  const patchLines = countTextLines(patch);
  return `
    <section class="git-commit-detail-files" data-git-commit-detail-ready="true">
      <p class="eyebrow">Changed Files</p>
      <div class="git-commit-detail-summary">
        <strong>${files.length} 个文件</strong>
        ${patch ? `<span>${patchLines} 行 patch</span>` : `<span>暂无 patch</span>`}
      </div>
      <div class="git-commit-file-list">
        ${
          files.length
            ? files.map((file, index) => renderGitCommitFileDetail(file, index)).join("")
            : `<span class="task-summary">该提交没有文件列表。</span>`
        }
      </div>
      ${
        patch
          ? `<details class="git-patch-preview"><summary>Patch 预览</summary><pre>${escapeHtml(patch)}</pre></details>`
          : ""
      }
    </section>
  `;
}

function renderGitCommitFileDetail(file, index) {
  const hasPatch = Boolean(file.patch);
  const patchLines = countTextLines(file.patch);
  return `
    <details class="git-commit-file-detail">
      <summary>
        <span class="git-file-status">${escapeHtml(file.status)}</span>
        <span class="git-file-path">${escapeHtml(file.path)}</span>
        <span class="task-chip">${escapeHtml(file.kind)}</span>
        ${hasPatch ? `<span class="task-summary">${patchLines} 行</span>` : ""}
      </summary>
      ${
        hasPatch
          ? `
            <div class="git-file-detail-actions">
              <button class="ghost-command" type="button" data-copy-file-patch="${index}" aria-label="复制 ${escapeHtml(file.path)} 的 patch">复制此文件 patch</button>
              ${file.previousPath ? `<span class="task-summary">来自：${escapeHtml(file.previousPath)}</span>` : ""}
            </div>
            <pre>${escapeHtml(file.patch)}</pre>
          `
          : `<p class="task-summary">该文件没有可展示的 patch 片段。</p>`
      }
    </details>
  `;
}

function formatGraphDate(value) {
  if (!value) return "-";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
}

function buildGitCommands(gitStatus, files) {
  if (gitStatus?.initialized === false) {
    const init = (gitStatus.setupCommands?.length
      ? gitStatus.setupCommands
      : ["git init", "git branch -M main", "git status --short"]
    ).join("\n");
    const refresh = [
      "git status --short",
      "git log -1 --oneline"
    ].join("\n");
    const flow = [
      "# 初始化本地 Git 仓库",
      init,
      "",
      "# 初始化后刷新 Dashboard Git 状态",
      "project-dev dashboard --root ."
    ].join("\n");
    return {
      init,
      add: init,
      commit: "git status --short",
      push: "git remote -v",
      refresh,
      flow
    };
  }

  const paths = (files ?? []).map((file) => file.path).filter(Boolean);
  const quotedPaths = paths.map(quoteGitPath);
  const add = quotedPaths.length ? `git add ${quotedPaths.join(" ")}` : "git status --short";
  const message = gitStatus?.suggestedCommitMessage ?? "chore: update project workspace";
  const commit = `git commit -m "${message.replaceAll('"', '\\"')}"`;
  const upstream = gitStatus?.upstream || `origin/${gitStatus?.branch ?? "HEAD"}`;
  const push = gitStatus?.remoteName
    ? `git push ${gitStatus.remoteName} ${gitStatus.branch}`
    : `git push -u origin ${gitStatus?.branch ?? "HEAD"}`;
  const refresh = [
    "git status --short",
    "git log -1 --oneline",
    `git rev-list --left-right --count HEAD...${upstream}`
  ].join("\n");
  const flow = [
    "# 建议先确认范围",
    "git status --short",
    "",
    "# 暂存建议提交包",
    add,
    "",
    "# 提交",
    commit,
    "",
    "# 提交后刷新状态",
    "git status --short",
    "git log -1 --oneline",
    "",
    "# 如需同步远程",
    push
  ].join("\n");
  return { add, commit, push, refresh, flow };
}

function renderGitSyncSummary(gitStatus) {
  const latestCommit = gitStatus.latestCommit;
  return `
    <div class="git-sync-strip">
      <div>
        <span>上游分支</span>
        <strong>${escapeHtml(gitStatus.upstream || "未设置")}</strong>
      </div>
      <div>
        <span>领先远程</span>
        <strong>${escapeHtml(gitStatus.aheadCount ?? 0)}</strong>
      </div>
      <div>
        <span>落后远程</span>
        <strong>${escapeHtml(gitStatus.behindCount ?? 0)}</strong>
      </div>
      <div>
        <span>最近提交</span>
        <strong>${escapeHtml(latestCommit ? `${latestCommit.shortHash} ${latestCommit.subject}` : "暂无")}</strong>
      </div>
    </div>
  `;
}

function renderCommitScopeReview(commitScope, gitStatus) {
  if (!commitScope) return "";
  if (!gitStatus?.isDirty) {
    return `
      <section class="commit-scope-card is-confirmed">
        <div class="commit-review-head">
          <div>
            <p class="eyebrow">提交范围确认</p>
            <h3>工作区已经干净</h3>
          </div>
          <span class="task-chip">无需暂存</span>
        </div>
        <p class="task-summary">实时 Git 状态没有发现待提交改动；旧提交范围只作为历史记录，不再显示暂存按钮。</p>
      </section>
    `;
  }

  const confirmed = isCommitScopeConfirmed(commitScope);
  const include = commitScope.include ?? [];
  const exclude = commitScope.excludeForThisCommit ?? [];
  const notes = commitScope.notes ?? [];
  const includePreview = include.slice(0, 12);
  const excludePreview = exclude.slice(0, 8);
  const moreInclude = Math.max(0, include.length - includePreview.length);
  const moreExclude = Math.max(0, exclude.length - excludePreview.length);

  return `
    <section class="commit-scope-card ${confirmed ? "is-confirmed" : ""}">
      <div class="commit-review-head">
        <div>
          <p class="eyebrow">提交范围确认</p>
          <h3>${escapeHtml(commitScope.title ?? "建议提交范围")}</h3>
        </div>
        <span class="task-chip">${escapeHtml(commitScope.status ?? "prepared")}</span>
      </div>
      <div class="commit-scope-meta">
        <div>
          <span>纳入</span>
          <strong>${escapeHtml(commitScope.includeCount ?? include.length)}</strong>
        </div>
        <div>
          <span>排除</span>
          <strong>${escapeHtml(commitScope.excludeCount ?? exclude.length)}</strong>
        </div>
        <div>
          <span>来源</span>
          <strong>${escapeHtml(shortenPath(commitScope.sourcePath ?? ""))}</strong>
        </div>
      </div>
      <div class="commit-review-grid">
        <section>
          <p class="eyebrow">本次建议暂存</p>
          <div class="commit-review-list">
            ${
              includePreview.length
                ? includePreview.map((filePath) => renderCommitScopePath(filePath, true)).join("")
                : `<span class="task-summary">暂无纳入文件。</span>`
            }
            ${moreInclude ? `<span class="task-summary">还有 ${escapeHtml(moreInclude)} 个文件，复制命令会包含完整清单。</span>` : ""}
          </div>
        </section>
        <section>
          <p class="eyebrow">本次明确排除</p>
          <div class="commit-review-list">
            ${
              excludePreview.length
                ? excludePreview.map((filePath) => renderCommitScopePath(filePath, false)).join("")
                : `<span class="task-summary">暂无排除文件。</span>`
            }
            ${moreExclude ? `<span class="task-summary">还有 ${escapeHtml(moreExclude)} 个排除项。</span>` : ""}
          </div>
        </section>
      </div>
      ${
        notes.length
          ? `<div class="commit-scope-notes">${notes.map((note) => `<span>${escapeHtml(note)}</span>`).join("")}</div>`
          : ""
      }
      <label class="commit-scope-confirm">
        <input type="checkbox" data-confirm-commit-scope ${confirmed ? "checked" : ""}>
        <span>我已确认本次只暂存上方“建议暂存”文件，不混入排除清单。</span>
      </label>
      <div class="git-command-bar">
        <button class="primary-command" type="button" data-copy-commit-scope="add" ${confirmed ? "" : "disabled"}>复制暂存命令</button>
        <button class="ghost-command" type="button" data-copy-commit-scope="commit" ${confirmed ? "" : "disabled"}>复制提交命令</button>
        <button class="ghost-command" type="button" data-copy-commit-scope="flow" ${confirmed ? "" : "disabled"}>复制审阅流程</button>
        <button class="ghost-command" type="button" data-stage-commit-scope="dry-run" ${confirmed ? "" : "disabled"}>检查暂存范围</button>
        <button class="danger-command" type="button" data-stage-commit-scope="stage" ${confirmed ? "" : "disabled"}>一键暂存</button>
      </div>
      <p class="task-summary">一键暂存只会提交到 Git 暂存区，不会自动 commit 或 push；服务端会再次校验 scopeId、确认短语和路径边界。</p>
    </section>
  `;
}

function renderCommitScopePath(filePath, included) {
  return `
    <div class="commit-review-row ${included ? "is-included" : ""}">
      <span class="git-file-status">${included ? "IN" : "OUT"}</span>
      <span class="git-file-path">${escapeHtml(filePath)}</span>
      <span class="task-chip">${included ? "建议" : "排除"}</span>
    </div>
  `;
}

function renderCommitReview(suggestedFiles, otherChangedFiles) {
  return `
    <section class="commit-review-card">
      <div class="commit-review-head">
        <div>
          <p class="eyebrow">提交包审阅</p>
          <h3>建议提交包</h3>
        </div>
        <span class="task-chip">${escapeHtml(suggestedFiles.length)} 个建议文件</span>
      </div>
      <div class="commit-review-grid">
        <section>
          <p class="eyebrow">建议纳入本次提交</p>
          <div class="commit-review-list">
            ${
              suggestedFiles.length
                ? suggestedFiles.map((file) => renderGitReviewFile(file, true)).join("")
                : `<span class="task-summary">暂无建议文件。</span>`
            }
          </div>
        </section>
        <section>
          <p class="eyebrow">其他工作区改动</p>
          <div class="commit-review-list">
            ${
              otherChangedFiles.length
                ? otherChangedFiles.map((file) => renderGitReviewFile(file, false)).join("")
                : `<span class="task-summary">没有额外改动。</span>`
            }
          </div>
        </section>
      </div>
      <p class="task-summary">审阅建议基于当前任务、项目记忆文件和控制台代码路径生成；实际提交前仍应先看 git status。</p>
    </section>
  `;
}

function renderGitReviewFile(file, included) {
  return `
    <div class="commit-review-row ${included ? "is-included" : ""}">
      <span class="git-file-status">${escapeHtml(file.status)}</span>
      <span class="git-file-path">${escapeHtml(file.path)}</span>
      <span class="task-chip">${escapeHtml(file.staged ? "已暂存" : file.unstaged ? "未暂存" : file.kind)}</span>
    </div>
  `;
}

function getGitSyncLabel(gitStatus) {
  if (!gitStatus.hasUpstream) return "未设置上游";
  if (gitStatus.needsPull) return `落后 ${gitStatus.behindCount}`;
  if (gitStatus.needsPush) return `待推送 ${gitStatus.aheadCount}`;
  return "已同步";
}

function getGitStatusSourceLabel(source) {
  if (source === "git") return "实时 Git 读取";
  if (source === "snapshot") return "运行态快照";
  if (source === "not-initialized") return "Git 未初始化";
  return "Git 日志兜底";
}

function renderGitFile(file) {
  return `
    <div class="git-file-row">
      <span class="git-file-status">${escapeHtml(file.status)}</span>
      <span class="git-file-path">${escapeHtml(file.path)}</span>
      <span class="task-chip">${escapeHtml(file.kind)}</span>
    </div>
  `;
}

function renderGitCommit(commit) {
  return `
    <div class="git-commit-row">
      <code>${escapeHtml(commit.shortHash)}</code>
      <span>${escapeHtml(commit.subject)}</span>
      <small>${escapeHtml(formatDate(commit.committedAt))}</small>
    </div>
  `;
}

function renderCommandPanel() {
  if (!commandPanel) return;
  const selectedTargets = getSelectedTargets();
  const hasSelected = selectedTargets.length > 0;
  const preview = hasSelected ? buildBatchCommand(selectedTargets) : "";

  commandPanel.innerHTML = `
    <article class="command-card ${hasSelected ? "has-selection" : ""}">
      <div class="command-heading">
        <span class="command-mark">${icon("wand")}</span>
        <div>
          <p class="eyebrow">开发指令</p>
          <h2>${hasSelected ? `已选择 ${selectedTargets.length} 项` : "从未开始任务中选择批量任务"}</h2>
        </div>
      </div>
      <div class="command-body">
        ${
          hasSelected
            ? `<div class="selected-command-list">
                ${selectedTargets.map((target) => `
                  <span class="selected-command-chip">
                    ${escapeHtml(target.id && target.kind !== "workstream" ? `${target.id} ${target.title}` : target.title)}
                    <button type="button" aria-label="移除" data-remove-target="${escapeHtml(targetKey(target))}">${icon("x")}</button>
                  </span>
                `).join("")}
              </div>`
            : `<p class="task-summary">只显示未开始或待规划的任务入口。适合一次选择 3-5 个连续任务，复制后直接粘贴到对话输入框。</p>`
        }
      </div>
      <div class="command-actions">
        <button class="primary-command" type="button" ${hasSelected ? "" : "disabled"} data-copy-batch>
          ${icon("copy")}
          复制批量指令
        </button>
        <button class="ghost-command" type="button" ${hasSelected ? "" : "disabled"} data-clear-selection>清空</button>
      </div>
      ${hasSelected ? `<pre class="command-preview">${escapeHtml(preview)}</pre>` : ""}
    </article>
  `;

  commandPanel.querySelector("[data-copy-batch]")?.addEventListener("click", () => {
    copyText(buildBatchCommand(getSelectedTargets()));
  });
  commandPanel.querySelector("[data-clear-selection]")?.addEventListener("click", clearSelectedTargets);
  commandPanel.querySelectorAll("[data-remove-target]").forEach((button) => {
    button.addEventListener("click", () => {
      state.selectedCommands.delete(button.dataset.removeTarget);
      render();
    });
  });
}

function renderNextSuggestions() {
  if (!nextSuggestionsPanel) return;
  const suggestions = getNextSuggestionTargets();
  const allSelected = suggestions.length > 0 && suggestions.every((target) => isSelected(target));

  nextSuggestionsPanel.innerHTML = `
    <article class="next-suggestions-card">
      <div class="next-suggestions-head">
        <div>
          <p class="eyebrow">下一步候选</p>
          <h2>推荐下一步与未开始任务</h2>
        </div>
        <div class="suggestion-head-actions">
          ${suggestions.length ? `
            <button class="mini-command-button suggestion-add-all ${allSelected ? "is-selected" : ""}" type="button" data-add-all-suggestions>
              ${allSelected ? "已全选" : "一键加入"}
            </button>
          ` : ""}
          <span class="suggestion-count">${suggestions.length}</span>
        </div>
      </div>
      ${
        suggestions.length
          ? `<div class="suggestion-list">
              ${suggestions.map((target, index) => `
                <div class="suggestion-item">
                  <div>
                    <strong>${escapeHtml(target.id ? `${target.id} ${target.title}` : target.title)}</strong>
                    <span>${escapeHtml(target.workstreamTitle)}</span>
                  </div>
                  <div class="next-action-buttons">
                    <button class="inline-icon-button" type="button" title="复制这条候选任务" data-copy-suggestion="${index}">
                      ${icon("copy")}
                    </button>
                    <button class="mini-command-button ${isSelected(target) ? "is-selected" : ""}" type="button" data-toggle-suggestion="${index}">
                      ${isSelected(target) ? "已选" : "加入批次"}
                    </button>
                  </div>
                </div>
              `).join("")}
            </div>`
          : `<p class="task-summary">暂无推荐下一步。可以先在当前运行态或任务总表补入下一批待规划任务。</p>`
      }
    </article>
    ${renderAnomalies()}
    ${renderBacklog()}
  `;
}

// 2026-05-17 v4：未排期 Backlog 区——所有 planned 但**没在 current-task.next 提到**的 task。
// 跟推荐下一步区分语义：推荐区是即时（小，≤6）；Backlog 区是持久档（大，可滚）。
function renderBacklog() {
  const allTasks = state.dashboard?.allTaskBus?.tasks ?? [];
  const nextUpSet = getNextUpTNoSet();
  const backlog = allTasks.filter((t) => {
    if (!t || t.status !== "planned") return false;
    if (nextUpSet.has(t.id)) return false; // 已进推荐区
    return true;
  });
  if (backlog.length === 0) return "";
  const top = backlog.slice(0, 10);
  return `
    <article class="next-suggestions-card" style="border-left:4px solid #92400e; margin-top:12px;">
      <div class="next-suggestions-head">
        <div>
          <p class="eyebrow">未排期归档</p>
          <h2>Backlog · 战略池 / 待评估</h2>
        </div>
        <div class="suggestion-head-actions">
          <span class="suggestion-count">${backlog.length}</span>
        </div>
      </div>
      <p class="task-summary" style="margin:8px 0 4px;">这些 planned task 未被当前执行态的 next 数组提及。点『加入批次』把其中一条拉进开发指令区，或把 T-NNN 加到 current-task.json 的 next 数组让它常驻推荐区。</p>
      <div class="suggestion-list">
        ${top.map((t) => {
          const target = backlogTarget(t);
          return `
          <div class="suggestion-item">
            <div>
              <strong>${escapeHtml(`${t.id} ${t.title || ""}`)}</strong>
              <span>${escapeHtml(t.module || t.phase || "未分类")}</span>
            </div>
            <div class="next-action-buttons">
              <button class="mini-command-button ${isSelected(target) ? "is-selected" : ""}" type="button" data-toggle-backlog="${escapeHtml(t.id)}">
                ${isSelected(target) ? "已选" : "加入批次"}
              </button>
            </div>
          </div>
        `;
        }).join("")}
        ${backlog.length > 10 ? `<p class="task-summary" style="margin:4px 0;">... 还有 ${backlog.length - 10} 条未列出</p>` : ""}
      </div>
    </article>
  `;
}

// 2026-05-17 T-374：Backlog task 用相同 target 结构跟推荐区共享 selectedCommands —— 同 T-NNN 不会重复加
function backlogTarget(task) {
  return {
    kind: "recommendation",
    id: task.id,
    title: task.title || "",
    description: "",
    source: "未排期归档",
    workstreamId: "",
    workstreamTitle: "未排期归档"
  };
}

// 2026-05-17 新增：异常 task 区域（fraud_done + bare_run）
// 数据源 project-memory/runtime/dashboard-anomalies.json，由 audit-dashboard-anomalies.mjs 生成
function renderAnomalies() {
  const a = state.dashboard?.anomalies;
  if (!a) return "";
  const fraudDone = Array.isArray(a.fraud_done) ? a.fraud_done : [];
  const bareRun = Array.isArray(a.bare_run) ? a.bare_run : [];
  const bareRunTotal = a.bare_run_total ?? bareRun.length;
  const stale = a.stale_current_task;
  if (fraudDone.length === 0 && bareRun.length === 0 && !stale) return "";
  return `
    <article class="next-suggestions-card" style="border-left:4px solid #b91c1c; margin-top:12px;">
      <div class="next-suggestions-head">
        <div>
          <p class="eyebrow">异常巡检</p>
          <h2>诈降 task 与裸跑代码</h2>
        </div>
        <div class="suggestion-head-actions">
          <span class="suggestion-count">${fraudDone.length + bareRun.length}</span>
        </div>
      </div>
      ${fraudDone.length > 0 ? `
        <div class="suggestion-list">
          <p class="task-summary" style="margin:8px 0 4px;"><strong>🚨 诈降 task</strong>（${fraudDone.length}）：md 声称 done/wait_verify 但 proof file 在工作树/未追踪</p>
          ${fraudDone.slice(0, 6).map((t) => `
            <div class="suggestion-item">
              <div>
                <strong>${escapeHtml(`${t.t_no} ${t.title || ""}`)}</strong>
                <span>状态=${escapeHtml(t.status)} | ${(t.offending_files || []).length} 文件 dirty</span>
              </div>
            </div>
          `).join("")}
        </div>
      ` : ""}
      ${bareRun.length > 0 ? `
        <div class="suggestion-list">
          <p class="task-summary" style="margin:8px 0 4px;"><strong>👻 裸跑代码</strong>（${bareRunTotal}）：工作树 dirty 但不在任何 wip/wait_verify task 的 proof_paths</p>
          ${bareRun.slice(0, 6).map((p) => `
            <div class="suggestion-item">
              <div>
                <strong>${escapeHtml(p)}</strong>
                <span>建议创 task md 或加入既有 task 的 proof_paths</span>
              </div>
            </div>
          `).join("")}
          ${bareRun.length > 6 ? `<p class="task-summary" style="margin:4px 0;">... 还有 ${bareRunTotal - 6} 个文件未列出</p>` : ""}
        </div>
      ` : ""}
      ${stale ? `
        <div class="suggestion-list">
          <p class="task-summary" style="margin:8px 0 4px;"><strong>⏱ current-task 游标 stale</strong>：当前执行态指向 ${escapeHtml(stale.current_t_no || "?")}（${escapeHtml(stale.current_completed_at || "")}），但最近 done 是 ${escapeHtml(stale.latest_done_t_no || "?")}（${escapeHtml(stale.latest_done_at || "")}），落后约 ${escapeHtml(String(stale.task_ahead_hours))}h。</p>
          <div class="suggestion-item">
            <div>
              <strong>修法</strong>
              <span>node scripts/flip-tasks-to-wait-verify.mjs ${escapeHtml(stale.latest_done_t_no)} --update-current-task</span>
            </div>
          </div>
        </div>
      ` : ""}
    </article>
  `;
}

function renderSummary() {
  const items = filteredWorkstreams();
  const doneCount = items.filter((item) => item.status === "done").length;
  const activeCount = items.filter((item) => item.status === "in_progress").length;
  const plannedCount = items.filter((item) => item.status === "planned").length;
  const average = items.length
    ? Math.round(items.reduce((sum, item) => sum + item.progress, 0) / items.length)
    : 0;
  const cards = [
    ["任务组", items.length, "当前筛选范围"],
    ["平均进度", `${average}%`, "按任务组估算"],
    ["进行中", activeCount, "需要持续推进"],
    ["已完成", doneCount, `待规划 ${plannedCount}`]
  ];

  summaryGrid.innerHTML = cards
    .map(
      ([label, value, hint]) => `
        <article class="summary-card">
          <p class="eyebrow">${escapeHtml(label)}</p>
          <strong>${escapeHtml(value)}</strong>
          <p class="task-summary">${escapeHtml(hint)}</p>
        </article>
      `
    )
    .join("");
}

function renderAllTaskBus() {
  if (!allTaskBusPanel) return;

  const bus = getAllTaskBus();
  const tasks = filteredAllTasks();
  const visibleTasks = tasks.slice(0, 80);
  const counts = bus.statusCounts ?? {};
  const typeCounts = bus.typeCounts ?? {};
  const done = counts.done ?? 0;
  const active = counts.in_progress ?? 0;
  const waitVerify = counts.wait_verify ?? 0;
  const planned = counts.planned ?? 0;
  const risk = counts.risk ?? 0;
  const adopted = counts.adopted ?? 0;
  const stopped = counts.stopped ?? 0;
  const hasFilter = state.busStatusFilter !== "all" || state.busTypeFilter !== "all";
  const filterLabel = [
    state.busStatusFilter !== "all" ? (STATUS_LABELS[state.busStatusFilter] ?? state.busStatusFilter) : "",
    state.busTypeFilter !== "all" ? (BUS_TYPE_LABELS[state.busTypeFilter] ?? state.busTypeFilter) : ""
  ].filter(Boolean).join(" / ");

  allTaskBusPanel.innerHTML = `
    <article class="panel all-task-bus-card">
      <div class="panel-head">
        <div>
          <p class="eyebrow">全部任务总线</p>
          <h2>全项目任务视图</h2>
          <p class="task-summary">这里直接读取开发任务总表，展示所有任务，不只看当前阶段或任务组。</p>
        </div>
        <div class="bus-total">
          <strong>${escapeHtml(bus.total ?? tasks.length)}</strong>
          <span>全部任务</span>
        </div>
      </div>
      <div class="bus-stat-grid">
        ${renderBusStat("已完成", done, "done")}
        ${renderBusStat("进行中", active, "in_progress")}
        ${renderBusStat("待验证", waitVerify, "wait_verify")}
        ${renderBusStat("未开始", planned, "planned")}
        ${renderBusStat("已承接", adopted, "adopted")}
        ${renderBusStat("中止开发", stopped, "stopped")}
        ${renderBusStat("风险", risk, "risk")}
      </div>
      <div class="bus-type-row">
        ${Object.entries(BUS_TYPE_LABELS).map(([type, label]) => `
          <button class="task-chip bus-filter-chip ${state.busTypeFilter === type ? "is-active" : ""}" type="button" data-bus-type="${escapeHtml(type)}">
            ${escapeHtml(label)} ${escapeHtml(typeCounts[type] ?? 0)}
          </button>
        `).join("")}
        ${hasFilter ? `<button class="bus-clear-filter" type="button" data-clear-bus-filter>清除筛选：${escapeHtml(filterLabel)}</button>` : ""}
      </div>
      <div class="all-task-table" role="table" aria-label="全部任务列表">
        <div class="all-task-row all-task-head" role="row">
          <span>任务</span>
          <span>逻辑编号</span>
          <span>类型</span>
          <span>状态</span>
          <span>模块</span>
          <span>更新时间</span>
        </div>
        ${
          visibleTasks.length
            ? visibleTasks.map(renderAllTaskRow).join("")
            : `<p class="bus-empty-state">暂无匹配任务。可以清除筛选或调整搜索关键词。</p>`
        }
      </div>
      ${
        tasks.length > visibleTasks.length
          ? `<p class="task-summary">当前筛选命中 ${tasks.length} 个任务，已显示最近 ${visibleTasks.length} 个。可用搜索继续缩小范围。</p>`
          : ""
      }
    </article>
  `;
}

function renderBusStat(label, value, status) {
  return `
    <button class="bus-stat ${state.busStatusFilter === status ? "is-active" : ""}" type="button" data-bus-status="${escapeHtml(status)}">
      <span class="status-pill ${STATUS_CLASS[status] ?? ""}">${escapeHtml(label)}</span>
      <strong>${escapeHtml(value)}</strong>
    </button>
  `;
}

function renderAllTaskRow(task) {
  const archive = task.archivePath
    ? `<a href="/dev-wiki.html#category=tasks&q=${encodeURIComponent(task.id)}">${escapeHtml(task.id)}</a>`
    : `<strong>${escapeHtml(task.id)}</strong>`;
  return `
    <div class="all-task-row" role="row">
      <span class="all-task-main">
        ${archive}
        <small>${escapeHtml(task.title)}</small>
      </span>
      <span class="logic-code">${escapeHtml(task.logicalId || "-")}</span>
      <span class="task-chip">${escapeHtml(task.typeLabel ?? BUS_TYPE_LABELS[task.type] ?? "其他")}</span>
      <span class="status-pill ${STATUS_CLASS[task.status] ?? ""}">${escapeHtml(STATUS_LABELS[task.status] ?? task.rawStatus ?? task.status)}</span>
      <span>${escapeHtml(task.module || "未分组")}</span>
      <span>${escapeHtml(task.updatedAt || task.startedAt || "暂无")}</span>
    </div>
  `;
}

function syncViewPanels() {
  const isBusView = state.view === "bus";
  const isGitView = state.view === "git";
  if (multiTrackTabsPanel) multiTrackTabsPanel.hidden = isGitView || multiTrackTabsPanel.innerHTML.trim() === "";
  if (currentExecutionPanel) currentExecutionPanel.hidden = isGitView;
  if (gitStatusPanel) gitStatusPanel.hidden = !isGitView;
  if (nextSuggestionsPanel) nextSuggestionsPanel.hidden = isGitView;
  if (commandPanel) commandPanel.hidden = isGitView;
  if (allTaskBusPanel) allTaskBusPanel.hidden = !isBusView;
  if (summaryGrid) summaryGrid.hidden = isBusView || isGitView;
  if (workspacePanel) workspacePanel.hidden = isBusView || isGitView;
  if (modelPanel) modelPanel.hidden = isBusView || isGitView;
}

function toggleBusStatusFilter(status) {
  state.busStatusFilter = state.busStatusFilter === status ? "all" : status;
  render();
}

function toggleBusTypeFilter(type) {
  state.busTypeFilter = state.busTypeFilter === type ? "all" : type;
  render();
}

function clearBusFilters() {
  state.busStatusFilter = "all";
  state.busTypeFilter = "all";
  render();
}

function syncRailPlan() {
  if (planToggle) {
    planToggle.setAttribute("aria-expanded", String(state.planExpanded));
    planToggle.classList.toggle("is-collapsed", !state.planExpanded);
  }
  if (planSubnav) {
    planSubnav.hidden = !state.planExpanded;
  }
}

function renderLanes() {
  const items = filteredWorkstreams();
  const lanes = ["main", "side", "feature"];
  laneMeta.textContent = `${items.length} 个任务组 · ${state.dashboard?.sourceTaskCount ?? 0} 个任务 · ${getPages().length} 条 Wiki 证据`;
  freshness.textContent = state.dashboard?.generatedAt
    ? `控制台更新 ${new Date(state.dashboard.generatedAt).toLocaleString("zh-CN")}`
    : "等待索引";

  laneGrid.innerHTML = lanes
    .map((lane) => {
      const laneItems = items.filter((item) => item.type === lane);
      return `
        <section class="lane">
          <div class="lane-title">
            <h3>${TYPE_LABELS[lane]}</h3>
            <span>${laneItems.length}</span>
          </div>
          <div class="task-list">
            ${laneItems.map(renderTaskCard).join("") || `<p class="task-summary">暂无匹配任务</p>`}
          </div>
        </section>
      `;
    })
    .join("");

  document.querySelectorAll(".task-card").forEach((card) => {
    card.addEventListener("click", () => {
      state.selectedId = card.dataset.id;
      render();
    });
    card.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      state.selectedId = card.dataset.id;
      render();
    });
  });

  document.querySelectorAll("[data-toggle-workstream]").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      const workstream = getWorkstreams().find((item) => item.id === button.dataset.toggleWorkstream);
      if (workstream) toggleTarget(createWorkstreamTarget(workstream));
    });
    button.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      event.stopPropagation();
      const workstream = getWorkstreams().find((item) => item.id === button.dataset.toggleWorkstream);
      if (workstream) toggleTarget(createWorkstreamTarget(workstream));
    });
  });
}

function renderTaskCard(item) {
  const progress = clamp(item.progress, 0, 100);
  const progressClass = item.status === "done" || item.status === "adopted" ? "done" : item.status === "planned" || item.status === "stopped" ? "planned" : "";
  const target = createWorkstreamTarget(item);
  const selected = isSelected(target);
  const batchable = canBatchWorkstream(item);
  return `
    <article class="task-card ${item.id === state.selectedId ? "is-selected" : ""}" role="button" tabindex="0" data-id="${escapeHtml(item.id)}">
      <div class="task-top">
        <span class="task-type">${TYPE_LABELS[item.type]}</span>
        <span class="task-card-actions">
          <span class="status-pill ${STATUS_CLASS[item.status]}">${STATUS_LABELS[item.status]}</span>
          ${batchable ? `
            <span class="task-select-button ${selected ? "is-selected" : ""}" role="button" tabindex="0" data-toggle-workstream="${escapeHtml(item.id)}">
              ${selected ? "已选" : "加入批次"}
            </span>
          ` : ""}
        </span>
      </div>
      <h3 class="task-title">${escapeHtml(item.title)}</h3>
      <p class="task-summary">${escapeHtml(item.objective)}</p>
      <div class="chip-row">${item.taskIds.map((id) => `<span class="task-chip">${escapeHtml(id)}</span>`).join("")}</div>
      <div class="progress-row">
        <div class="progress-track"><div class="progress-bar ${progressClass}" style="width:${progress}%"></div></div>
        <strong>${progress}%</strong>
      </div>
    </article>
  `;
}

function renderDetail() {
  const currentItems = filteredWorkstreams();
  let selected = currentItems.find((item) => item.id === state.selectedId);
  if (!selected) {
    selected = currentItems[0];
    state.selectedId = selected?.id ?? "";
  }
  if (!selected) {
    detailContent.innerHTML = `<p class="task-summary">请选择一个任务组查看详情。</p>`;
    return;
  }

  const evidence = evidenceFor(selected);
  const detailNextTitle = selected.status === "done" ? "最近完成" : "下一步";
  const detailNextItems = selected.next ?? [];
  detailContent.innerHTML = `
    <section class="detail-hero">
      <p class="eyebrow">${TYPE_LABELS[selected.type]}</p>
      <h2>${escapeHtml(selected.title)}</h2>
      <p class="task-summary">${escapeHtml(selected.objective)}</p>
      <div class="chip-row">
        <span class="status-pill ${STATUS_CLASS[selected.status]}">${STATUS_LABELS[selected.status]}</span>
        <span class="task-chip">${selected.progress}%</span>
        ${selected.taskCount ? `<span class="task-chip">${selected.taskCount} 个任务</span>` : ""}
        ${selected.taskIds.map((id) => `<span class="task-chip">${escapeHtml(id)}</span>`).join("")}
      </div>
    </section>
    <section>
      <p class="eyebrow">${detailNextTitle}</p>
      <ul class="next-list">
        ${detailNextItems.map((item, index) => {
          const target = parseTaskTarget(item, selected.title);
          const actionable = canBatchWorkstream(selected) && canBatchNextItem(item);
          return `
            <li class="next-action-item">
              <span>${escapeHtml(item)}</span>
              ${actionable ? `
                <span class="next-action-buttons">
                  <button class="inline-icon-button" type="button" title="复制这条下一步" data-copy-detail-next="${index}">
                    ${icon("copy")}
                  </button>
                  <button class="mini-command-button ${isSelected(target) ? "is-selected" : ""}" type="button" data-toggle-detail-next="${index}">
                    ${isSelected(target) ? "已选" : "加入批次"}
                  </button>
                </span>
              ` : ""}
            </li>
          `;
        }).join("")}
      </ul>
    </section>
    ${renderSignals(selected.signals)}
    <section>
      <p class="eyebrow">证据来源</p>
      <div class="evidence-list">
        ${
          evidence.length
            ? evidence
                .map(
                  (page) => `
                    <a href="/dev-wiki.html#category=${encodeURIComponent(page.category)}&page=${encodeURIComponent(page.id)}">
                      <strong>${escapeHtml(page.title)}</strong>
                      <span>${escapeHtml(page.sourcePath)}</span>
                    </a>
                  `
                )
                .join("")
            : `<p class="task-summary">暂无匹配 Wiki 证据。</p>`
        }
      </div>
    </section>
  `;
}

function renderSignals(signals = {}) {
  const latestCommit = signals.latestCommit;
  const latestCodeNote = signals.latestCodeNote;
  const latestTestPage = signals.latestTestPage;
  const commands = signals.verificationCommands ?? [];
  const riskLevel = signals.riskLevel ?? "high";
  return `
    <section>
      <p class="eyebrow">验证信号</p>
      <div class="signal-grid">
        <article class="signal-card">
          <span>最近提交</span>
          ${
            latestCommit
              ? `<strong>${escapeHtml(latestCommit.shortHash)} · ${escapeHtml(latestCommit.subject)}</strong><small>${escapeHtml(formatDate(latestCommit.committedAt))}</small>`
              : `<strong>暂无匹配提交</strong><small>后续提交信息会自动出现在这里</small>`
          }
        </article>
        <article class="signal-card">
          <span>代码说明</span>
          ${renderSignalPage(latestCodeNote, "暂无代码说明")}
        </article>
        <article class="signal-card">
          <span>测试记录</span>
          ${renderSignalPage(latestTestPage, "暂无测试记录")}
        </article>
        <article class="signal-card risk-${escapeHtml(riskLevel)}">
          <span>验证风险</span>
          <strong>${escapeHtml(signals.riskLabel ?? "缺少完整验证信号")}</strong>
          <small>匹配提交 ${signals.commitCount ?? 0} 条</small>
        </article>
      </div>
      <div class="command-list">
        ${
          commands.length
            ? commands.map((command) => `<code>${escapeHtml(command)}</code>`).join("")
            : `<span class="task-summary">暂无可提取的验证命令。</span>`
        }
      </div>
    </section>
  `;
}

function renderSignalPage(page, emptyText) {
  if (!page) {
    return `<strong>${escapeHtml(emptyText)}</strong><small>等待项目记忆补充</small>`;
  }
  return `
    <a class="signal-link" href="/dev-wiki.html#category=${encodeURIComponent(page.category)}&page=${encodeURIComponent(page.id)}">
      <strong>${escapeHtml(page.title)}</strong>
      <small>${escapeHtml(page.sourcePath)}</small>
    </a>
  `;
}

function renderModel() {
  const modelCards = state.dashboard?.modelCards ?? [];
  modelGrid.innerHTML = modelCards.map(
    (card) => `
      <article class="model-card">
        <h3>${escapeHtml(card.title)}</h3>
        <ul>${card.items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
      </article>
    `
  ).join("");
}

function render() {
  // 多项目同开时浏览器 tab title 全长一样难区分——把 project-dev.config.json 的
  // project.name 拼到 h1 + document.title 后（dev-bus task feat-dev-wiki-h1-project-name-2026-05-16）
  const projectName = state.dashboard?.projectConfig?.project?.name;
  if (projectName) {
    const headerH1 = document.querySelector(".dashboard-header h1");
    if (headerH1) headerH1.textContent = `AI 辅助开发进度 · ${projectName}`;
    document.title = `AI 辅助开发进度 · ${projectName}`;
  }
  railTabs.forEach((tab) => {
    const active = tab.dataset.view
      ? state.view === tab.dataset.view
      : state.view === "stage" && tab.dataset.filter === state.filter;
    tab.classList.toggle("is-active", active);
  });
  syncRailPlan();
  if (state.dashboardError) {
    renderDashboardLoadError();
    wireCommandActions();
    return;
  }
  syncViewPanels();
  if (state.view !== "git") {
    renderMultiTrackTabs();
    renderCurrentExecution();
    renderNextSuggestions();
    renderCommandPanel();
  }
  if (state.view === "bus") {
    renderAllTaskBus();
  } else if (state.view === "git") {
    renderGitStatus();
  } else {
    renderSummary();
    renderLanes();
    renderDetail();
    renderModel();
  }
  wireCommandActions();
}

function renderDashboardLoadError() {
  const message = state.dashboardError || "开发控制台数据读取失败。";
  const dashboardUrl = new URL("dashboard.html", window.location.href).toString();
  const apiUrl = new URL("/api/dev-wiki/dashboard", window.location.origin).toString();
  const hint = `请在当前项目根目录运行 project-dev dashboard --root .，然后打开 ${dashboardUrl}。如果端口不对，请以 project-dev.config.json 的 dashboard.port 为准，并验证 ${apiUrl}。`;
  const card = `
    <article class="dashboard-error-card">
      <button
        type="button"
        class="current-execution-mark countdown-mark"
        style="--refresh-progress:${getRefreshProgress()}%"
        title="点击立即刷新；页面将在 ${formatRemainingTime(state.refreshRemainingMs)} 后自动刷新"
        aria-label="点击立即刷新；页面将在 ${formatRemainingTime(state.refreshRemainingMs)} 后自动刷新"
        data-refresh-now
      >
        <span>${icon("alert")}</span>
      </button>
      <div>
        <p class="eyebrow">控制台数据不可用</p>
        <h2>当前页面没有连接到有效的 Dashboard API</h2>
        <p class="task-summary">${escapeHtml(message)}</p>
        <p class="task-summary">${escapeHtml(hint)}</p>
        <div class="chip-row">
          <span class="task-chip">端口来自 project-dev.config.json</span>
          <span class="task-chip">API：/api/dev-wiki/dashboard</span>
        </div>
      </div>
    </article>
  `;

  if (currentExecutionPanel) {
    currentExecutionPanel.hidden = state.view === "git";
    currentExecutionPanel.innerHTML = card;
  }
  if (gitStatusPanel) {
    gitStatusPanel.hidden = state.view !== "git";
    gitStatusPanel.innerHTML = `
      <div class="git-page-head">
        <div>
          <p class="eyebrow">Git 状态</p>
          <h2>代码状态</h2>
        </div>
      </div>
      ${card}
    `;
  }
  if (nextSuggestionsPanel) nextSuggestionsPanel.hidden = true;
  if (commandPanel) commandPanel.hidden = true;
  if (summaryGrid) summaryGrid.hidden = true;
  if (allTaskBusPanel) allTaskBusPanel.hidden = true;
  if (workspacePanel) workspacePanel.hidden = true;
  if (modelPanel) modelPanel.hidden = true;
  if (freshness) freshness.textContent = message;
}

function wireCommandActions() {
  document.querySelector("[data-refresh-now]")?.addEventListener("click", () => {
    window.location.reload();
  });

  const execution = getCurrentExecution();
  document.querySelectorAll("[data-copy-current-next]").forEach((button) => {
    button.addEventListener("click", () => {
      const item = execution?.next?.[Number(button.dataset.copyCurrentNext)];
      if (item) copyText(buildSingleCommand(item, execution?.title ?? "当前任务"));
    });
  });

  const selected = getWorkstreams().find((item) => item.id === state.selectedId);
  const suggestions = getNextSuggestionTargets();
  document.querySelectorAll("[data-copy-suggestion]").forEach((button) => {
    button.addEventListener("click", () => {
      const target = suggestions[Number(button.dataset.copySuggestion)];
      if (target) copyText(buildSingleCommand(target.id ? `${target.id}：${target.title}` : target.title, target.source));
    });
  });

  document.querySelectorAll("[data-toggle-suggestion]").forEach((button) => {
    button.addEventListener("click", () => {
      const target = suggestions[Number(button.dataset.toggleSuggestion)];
      if (target) toggleTarget(target);
    });
  });

  // 2026-05-17 T-374：Backlog 区『加入批次』按钮 —— 用 task.id 查 allTaskBus 构造 target
  document.querySelectorAll("[data-toggle-backlog]").forEach((button) => {
    button.addEventListener("click", () => {
      const tNo = button.dataset.toggleBacklog;
      const task = (state.dashboard?.allTaskBus?.tasks ?? []).find((t) => t?.id === tNo);
      if (task) toggleTarget(backlogTarget(task));
    });
  });

  document.querySelector("[data-add-all-suggestions]")?.addEventListener("click", () => {
    addTargets(suggestions);
  });

  const gitStatus = getGitStatus();
  const gitFiles = gitStatus?.suggestedFiles ?? [];
  const gitCommands = buildGitCommands(gitStatus, gitFiles);
  document.querySelectorAll("[data-copy-git-command]").forEach((button) => {
    button.addEventListener("click", () => {
      const key = button.dataset.copyGitCommand;
      copyText(gitCommands[key] ?? gitCommands.flow);
    });
  });

  const commitScope = getCommitScope();
  const commitScopeCommands = buildCommitScopeCommands(commitScope);
  document.querySelector("[data-confirm-commit-scope]")?.addEventListener("change", (event) => {
    setCommitScopeConfirmed(commitScope, event.currentTarget.checked);
    render();
  });
  document.querySelectorAll("[data-copy-commit-scope]").forEach((button) => {
    button.addEventListener("click", () => {
      if (!isCommitScopeConfirmed(commitScope)) {
        showToast("请先确认提交范围");
        return;
      }
      const key = button.dataset.copyCommitScope;
      copyText(commitScopeCommands[key] ?? commitScopeCommands.flow);
    });
  });
  document.querySelectorAll("[data-stage-commit-scope]").forEach((button) => {
    button.addEventListener("click", async () => {
      if (!isCommitScopeConfirmed(commitScope)) {
        showToast("请先确认提交范围");
        return;
      }
      const action = button.dataset.stageCommitScope === "stage" ? "stage" : "dry-run";
      button.disabled = true;
      const originalText = button.textContent;
      button.textContent = action === "stage" ? "暂存中..." : "检查中...";
      try {
        const result = await requestStageCommitScope(commitScope, action);
        showToast(action === "stage" ? `已暂存 ${result.fileCount} 个文件` : `范围可暂存：${result.fileCount} 个文件`);
        if (action === "stage") {
          window.setTimeout(() => window.location.reload(), 700);
        }
      } catch (error) {
        showToast(error instanceof Error ? error.message : "暂存请求失败");
      } finally {
        button.textContent = originalText;
        button.disabled = !isCommitScopeConfirmed(commitScope);
      }
    });
  });

  document.querySelectorAll("[data-git-view]").forEach((button) => {
    button.addEventListener("click", () => {
      state.gitView = button.dataset.gitView === "graph" ? "graph" : "status";
      render();
    });
  });

  document.querySelectorAll("[data-git-commit]").forEach((button) => {
    button.addEventListener("click", () => {
      state.selectedGraphHash = button.dataset.gitCommit;
      render();
    });
  });

  document.querySelector("[data-git-branch-filter]")?.addEventListener("change", (event) => {
    state.gitBranchFilter = event.currentTarget.value || "all";
    state.selectedGraphHash = null;
    render();
  });

  document.querySelector("[data-git-remote-toggle]")?.addEventListener("change", (event) => {
    state.gitShowRemoteBranches = event.currentTarget.checked;
    if (!state.gitShowRemoteBranches && (state.gitBranchFilter.startsWith("origin/") || state.gitBranchFilter.startsWith("remotes/"))) {
      state.gitBranchFilter = "all";
    }
    state.selectedGraphHash = null;
    render();
  });

  document.querySelector("[data-load-commit-detail]")?.addEventListener("click", async (event) => {
    const hash = event.currentTarget.dataset.loadCommitDetail;
    if (!hash) return;
    state.graphDetailLoadingHash = hash;
    render();
    try {
      const detail = await requestGitCommitDetail(hash);
      if (detail) state.graphDetails.set(hash, detail);
    } catch (error) {
      showToast(error instanceof Error ? error.message : "读取提交详情失败");
    } finally {
      state.graphDetailLoadingHash = "";
      render();
    }
  });

  document.querySelector("[data-copy-commit-patch]")?.addEventListener("click", (event) => {
    const hash = event.currentTarget.dataset.copyCommitPatch;
    const detail = hash ? state.graphDetails.get(hash) : null;
    if (detail?.patch) {
      copyText(detail.patch, `已复制提交 patch（${countTextLines(detail.patch)} 行）`);
    }
  });

  document.querySelectorAll("[data-copy-file-patch]").forEach((button) => {
    button.addEventListener("click", (event) => {
      const selectedHash = state.selectedGraphHash || getGitGraph()?.rows?.[0]?.hash;
      const detail = selectedHash ? state.graphDetails.get(selectedHash) : null;
      const file = detail?.files?.[Number(event.currentTarget.dataset.copyFilePatch)];
      if (file?.patch) {
        copyText(file.patch, `已复制文件 patch：${shortenPath(file.path)}`);
      }
    });
  });

  document.querySelectorAll("[data-bus-status]").forEach((button) => {
    button.addEventListener("click", () => toggleBusStatusFilter(button.dataset.busStatus));
  });

  document.querySelectorAll("[data-bus-type]").forEach((button) => {
    button.addEventListener("click", () => toggleBusTypeFilter(button.dataset.busType));
  });

  document.querySelector("[data-clear-bus-filter]")?.addEventListener("click", clearBusFilters);

  document.querySelectorAll("[data-copy-detail-next]").forEach((button) => {
    button.addEventListener("click", () => {
      const item = selected?.next?.[Number(button.dataset.copyDetailNext)];
      if (item) copyText(buildSingleCommand(item, selected?.title ?? "任务组"));
    });
  });

  document.querySelectorAll("[data-toggle-detail-next]").forEach((button) => {
    button.addEventListener("click", () => {
      const item = selected?.next?.[Number(button.dataset.toggleDetailNext)];
      if (item) toggleTarget(parseTaskTarget(item, selected?.title ?? "任务组"));
    });
  });
}

railTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    if (tab.dataset.view === "bus") {
      state.view = "bus";
      state.filter = "all";
      if (window.location.hash !== "#bus") window.history.replaceState(null, "", "#bus");
      window.scrollTo({ top: 0, behavior: "smooth" });
      render();
      return;
    }

    if (tab.dataset.view === "git") {
      state.view = "git";
      state.filter = "all";
      if (window.location.hash !== "#git") window.history.replaceState(null, "", "#git");
      window.scrollTo({ top: 0, behavior: "smooth" });
      render();
      return;
    }

    state.view = "stage";
    state.filter = tab.dataset.filter ?? "all";
    if (window.location.hash === "#bus" || window.location.hash === "#git") {
      window.history.replaceState(null, "", window.location.pathname);
    }
    render();
  });
});

planToggle?.addEventListener("click", () => {
  state.planExpanded = !state.planExpanded;
  syncRailPlan();
});

window.addEventListener("hashchange", () => {
  state.view = getViewFromHash();
  if (state.view === "bus") state.filter = "all";
  if (state.view === "git") state.filter = "all";
  render();
});

searchInput.addEventListener("input", (event) => {
  state.query = event.target.value;
  render();
});

function startAutoRefreshCountdown() {
  window.setInterval(() => {
    const elapsed = Date.now() - state.refreshStartedAt;
    state.refreshRemainingMs = Math.max(0, AUTO_REFRESH_MS - elapsed);
    const mark = document.querySelector(".countdown-mark");
    if (mark) {
      mark.style.setProperty("--refresh-progress", `${getRefreshProgress()}%`);
      const label = `点击立即刷新；页面将在 ${formatRemainingTime(state.refreshRemainingMs)} 后自动刷新`;
      mark.setAttribute("title", label);
      mark.setAttribute("aria-label", label);
    }
    if (state.refreshRemainingMs <= 0) {
      window.location.reload();
    }
  }, 1000);
}

async function init() {
  try {
    state.dashboardError = "";
    const [indexResponse, dashboardResponse] = await Promise.all([
      fetch("/api/dev-wiki/index"),
      fetch("/api/dev-wiki/dashboard")
    ]);
    if (!indexResponse.ok) {
      throw new Error(`读取 Wiki 索引失败：${indexResponse.status}`);
    }
    if (!dashboardResponse.ok) {
      throw new Error(`读取开发控制台 API 失败：${dashboardResponse.status}`);
    }
    state.index = await indexResponse.json();
    state.dashboard = await dashboardResponse.json();
    state.selectedId = state.dashboard.currentExecution?.workstreamId || state.dashboard.workstreams?.[0]?.id || state.selectedId;
  } catch (error) {
    state.index = { pages: [], generatedAt: "" };
    state.dashboard = null;
    state.dashboardError = error instanceof Error ? error.message : "读取失败";
    freshness.textContent = state.dashboardError;
  }
  render();
}

init();
startAutoRefreshCountdown();
