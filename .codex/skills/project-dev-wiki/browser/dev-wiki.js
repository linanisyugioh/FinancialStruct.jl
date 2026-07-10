const CATEGORY_LABELS = {
  all: "全部",
  "project-overview": "项目总览",
  discussions: "讨论",
  requirements: "需求",
  decisions: "决策",
  tasks: "任务",
  "code-notes": "代码说明",
  tests: "测试",
  releases: "发布",
  retrospectives: "复盘",
  "lessons-and-sop": "SOP",
  architecture: "架构"
};

const CATEGORY_ICONS = {
  all: "grid",
  "project-overview": "home",
  discussions: "message",
  requirements: "list",
  decisions: "branch",
  tasks: "check",
  "code-notes": "code",
  tests: "shield",
  releases: "tag",
  retrospectives: "clock",
  "lessons-and-sop": "book",
  architecture: "layers"
};

const ICONS = {
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  home: '<path d="m3 10 9-7 9 7"/><path d="M5 9.5V21h14V9.5"/><path d="M9 21v-7h6v7"/>',
  message: '<path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z"/>',
  list: '<path d="M8 6h13"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M3 6h.01"/><path d="M3 12h.01"/><path d="M3 18h.01"/>',
  branch: '<path d="M6 3v12"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="6" r="3"/><path d="M9 18h3a6 6 0 0 0 6-6V9"/>',
  check: '<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
  code: '<path d="m16 18 6-6-6-6"/><path d="m8 6-6 6 6 6"/><path d="m14 4-4 16"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-5"/>',
  tag: '<path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><path d="M7.5 7.5h.01"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5z"/>',
  layers: '<path d="m12 2 9 5-9 5-9-5z"/><path d="m3 12 9 5 9-5"/><path d="m3 17 9 5 9-5"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>'
};

const state = {
  index: null,
  category: "all",
  query: "",
  selectedId: ""
};

const categoryNav = document.querySelector("#categoryNav");
const statsStrip = document.querySelector("#statsStrip");
const searchInput = document.querySelector("#searchInput");
const resultMeta = document.querySelector("#resultMeta");
const resultTitle = document.querySelector("#resultTitle");
const resultList = document.querySelector("#resultList");
const detailContent = document.querySelector("#detailContent");
const resetButton = document.querySelector("#resetButton");
document.querySelector(".search-icon").innerHTML = icon("search");

function icon(name) {
  return `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${ICONS[name] ?? ICONS.grid}</svg>`;
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function formatDate(value) {
  if (!value) return "暂无更新时间";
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

function getCategoryLabel(category) {
  return CATEGORY_LABELS[category] ?? category;
}

function getPages() {
  const pages = state.index?.pages ?? [];
  const query = state.query.trim().toLowerCase();
  return pages
    .filter((page) => state.category === "all" || page.category === state.category)
    .filter((page) => {
      if (!query) return true;
      const haystack = [
        page.title,
        page.summary,
        page.sourcePath,
        page.contentPreview,
        ...(page.tags ?? []),
        ...(page.relatedTasks ?? []),
        ...(page.relatedDecisions ?? []),
        ...(page.relatedRequirements ?? [])
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(query);
    })
    .sort((a, b) => new Date(b.updatedAt ?? 0) - new Date(a.updatedAt ?? 0));
}

function renderCategories() {
  const categories = state.index?.stats?.categories ?? {};
  const ordered = ["all", ...Object.keys(categories).sort()];
  categoryNav.innerHTML = ordered
    .map((category) => {
      const count = category === "all" ? state.index.stats.pageCount : categories[category];
      return `
        <button class="category-button ${state.category === category ? "active" : ""}" type="button" data-category="${escapeHtml(category)}">
          ${icon(CATEGORY_ICONS[category])}
          <span>${escapeHtml(getCategoryLabel(category))}</span>
          <span class="category-count">${count ?? 0}</span>
        </button>
      `;
    })
    .join("");
}

function renderStats() {
  const stats = state.index.stats;
  const items = [
    ["页面", stats.pageCount],
    ["任务", stats.categories.tasks ?? 0],
    ["决策", stats.categories.decisions ?? 0],
    ["代码说明", stats.categories["code-notes"] ?? 0],
    ["需求", stats.categories.requirements ?? 0]
  ];
  statsStrip.innerHTML = items
    .map(([label, value]) => `<article class="stat"><span>${label}</span><strong>${value}</strong></article>`)
    .join("");
}

function renderResults() {
  const pages = getPages();
  resultMeta.textContent = `${pages.length} 条结果 · ${getCategoryLabel(state.category)}`;
  resultTitle.textContent = state.query ? `搜索：${state.query}` : `${getCategoryLabel(state.category)}文档`;

  if (!pages.length) {
    resultList.innerHTML = '<div class="empty">没有找到匹配文档。</div>';
    detailContent.innerHTML = '<div class="empty">换一个关键词或分类试试。</div>';
    return;
  }

  if (!pages.some((page) => page.id === state.selectedId)) {
    state.selectedId = pages[0].id;
  }

  resultList.innerHTML = pages
    .map((page) => {
      const tags = (page.tags ?? []).slice(0, 4).join(" · ");
      return `
        <button class="doc-row ${page.id === state.selectedId ? "active" : ""}" type="button" data-page-id="${escapeHtml(page.id)}">
          <span class="doc-icon">${icon(CATEGORY_ICONS[page.category])}</span>
          <span>
            <strong>${escapeHtml(page.title)}</strong>
            <span class="doc-source">${escapeHtml(page.sourcePath)}</span>
            <span class="doc-summary">${escapeHtml(page.summary)}</span>
            <span class="doc-tags">${escapeHtml(tags || getCategoryLabel(page.category))}</span>
          </span>
        </button>
      `;
    })
    .join("");

  renderDetail();
}

function renderDetail() {
  const page = (state.index?.pages ?? []).find((item) => item.id === state.selectedId);
  if (!page) {
    detailContent.innerHTML = '<div class="empty">请选择一篇文档。</div>';
    return;
  }

  const related = [
    ...(page.relatedRequirements ?? []),
    ...(page.relatedDecisions ?? []),
    ...(page.relatedTasks ?? []),
    ...(page.relatedVersions ?? [])
  ];
  const headings = (page.headings ?? []).slice(0, 16);

  detailContent.innerHTML = `
    <p class="eyebrow">${escapeHtml(getCategoryLabel(page.category))}</p>
    <h2 class="detail-title">${escapeHtml(page.title)}</h2>
    <div class="meta-row">更新时间：${escapeHtml(formatDate(page.updatedAt))}</div>
    <section class="source-box">
      <strong>来源文件</strong>
      <span>${escapeHtml(page.sourcePath)}</span>
      <span>Wiki ID：${escapeHtml(page.id)}</span>
    </section>
    <h3>摘要</h3>
    <p class="preview">${escapeHtml(page.summary)}</p>
    ${renderList("标签", page.tags)}
    ${renderList("关联编号", related, "id-list")}
    ${renderList("标题结构", headings, "heading-list")}
    <h3>内容预览</h3>
    <p class="preview">${escapeHtml(page.contentPreview)}</p>
  `;
}

function renderList(title, items = [], className = "tag-list") {
  if (!items.length) return "";
  return `
    <h3>${escapeHtml(title)}</h3>
    <ul class="${className}">
      ${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
    </ul>
  `;
}

function syncHash() {
  const params = new URLSearchParams(location.hash.replace(/^#/, ""));
  if (params.get("category")) state.category = params.get("category");
  if (params.get("page")) state.selectedId = params.get("page");
  if (params.get("q")) {
    state.query = params.get("q");
    searchInput.value = state.query;
  }
}

function writeHash() {
  const params = new URLSearchParams();
  if (state.category !== "all") params.set("category", state.category);
  if (state.selectedId) params.set("page", state.selectedId);
  if (state.query) params.set("q", state.query);
  const next = params.toString();
  history.replaceState(null, "", next ? `#${next}` : location.pathname);
}

function render() {
  renderCategories();
  renderStats();
  renderResults();
  writeHash();
}

categoryNav.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  state.category = button.dataset.category;
  state.selectedId = "";
  render();
});

resultList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-page-id]");
  if (!button) return;
  state.selectedId = button.dataset.pageId;
  renderResults();
  writeHash();
});

searchInput.addEventListener("input", () => {
  state.query = searchInput.value;
  state.selectedId = "";
  renderResults();
  writeHash();
});

resetButton.addEventListener("click", () => {
  state.category = "all";
  state.query = "";
  state.selectedId = "";
  searchInput.value = "";
  render();
});

async function boot() {
  detailContent.innerHTML = '<div class="empty">正在读取 Wiki 索引...</div>';
  const response = await fetch("/api/dev-wiki/index");
  if (!response.ok) {
    throw new Error("Wiki 索引读取失败");
  }
  state.index = await response.json();
  syncHash();
  render();
}

boot().catch((error) => {
  detailContent.innerHTML = `<div class="empty">${escapeHtml(error.message)}</div>`;
});
