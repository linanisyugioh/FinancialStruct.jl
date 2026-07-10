# project-dev-wiki Trae Adapter

Source asset: `skills/project-dev-wiki/SKILL.md`

This file is copied for Trae IDE context. Keep the original package asset as the source of truth.

---
name: project-dev-wiki
description: Project development workspace, Wiki generator, and knowledge navigator. Use when a user wants to create, refresh, search, or explain a development Wiki or project development dashboard from project memory, development documents, decision logs, task logs, code-change notes, release notes, SOP files, or Git history; also use when Codex needs to answer project-status or rationale questions with source references from a repo's documentation.
---

# Project Dev Wiki

## Purpose

Use this skill to turn project development records into a reusable development workspace. The workspace includes a navigable Wiki and a project dashboard. Treat both as reading and retrieval layers over source records, not as replacements for project memory.

This skill pairs well with `ai-app-dev-sop` and `ai-project-recorder`:

- `ai-app-dev-sop` decides the development stage and next step.
- `ai-project-recorder` maintains durable project memory.
- `project-dev-wiki` indexes, navigates, explains, and visualizes that memory.

## Core Rule

Always preserve source traceability. Every Wiki entry or answer should point back to its source file path. Do not invent Wiki content without a source.

## Typical Tasks

- Generate or refresh a Wiki index from `项目记忆/`, `开发文档/`, `docs/`, or similar project documentation folders.
- When a repository has `project-dev.config.json`, read project memory paths, Wiki output paths, runtime files, dashboard port, and status aliases from that config before falling back to built-in defaults.
- In this repository, use `scripts/project-dev-context.mjs` as the shared Node project-context loader. `skills/project-dev-wiki/scripts/project_dev_config.mjs` is now only a compatibility re-export for older imports.
- For new project setup in this repository, prefer `pnpm project-dev:init -- --root <path> --project-name "<name>" --memory-root project-memory`; pass `--language en` when the target project should use English memory table names, archive directories, and starter templates. Verify both Chinese and English starter templates with `pnpm project-dev:template:check`.
- For cross-repository packaging work, use the package bin shape `project-dev <command>` as the intended CLI boundary. In this repository the same entry is available through `node bin/project-dev.mjs` and package scripts such as `pnpm project-dev:migration:check`.
- Before publishing the project-dev toolkit as npm package `@aligndev/project-dev-toolkit`, run `pnpm project-dev:publish:check` and `npm pack --dry-run`. Treat the package `files` whitelist as the safety boundary: it must include only reusable Skill, CLI, browser, script, README, and starter-template assets, and must exclude app code, workspace package code, project memory, runtime state, temporary data, and Git metadata.
- Use `pnpm project-dev:migration:check` to validate the three-skill migration loop in a realistic second project: init config, seed recorder-style task/code/test records, update current-task and commit-scope runtime, then generate and inspect the Wiki index.
- Explain project status, decisions, requirements, tasks, UI rules, code changes, or SOP steps using source files.
- Build a Wiki homepage/category plan for a project.
- Prepare a searchable JSON index for a future UI or AI retrieval layer.
- Serve a reusable local Wiki browser for any project with a generated `wiki-index.json`.
- In portable toolkit projects, start the Project Dev Wiki/Dashboard with `project-dev dashboard --root .` from the target project root. This command reads `project-dev.config.json`, regenerates the configured Wiki index, and serves the configured Dashboard API before the browser is opened.
- Use the target project's `dashboard.port` and `dashboard.restartCommand` from `project-dev.config.json`. Do not reuse another project's port unless the target config explicitly says so.
- If the browser says it is not connected to a valid Dashboard API, verify that `project-dev.config.json` exists in the target root, restart with `project-dev dashboard --root .`, open the served `http://localhost:<dashboard.port>/dashboard.html` URL, and check `/api/dev-wiki/dashboard` before editing browser files.
- Serve a reusable project dashboard that shows mainline tasks, side tasks, feature tasks, evidence links, and next-step hints from the Wiki index.
- Generate dashboard data from project memory task tables, especially `项目记忆/05_开发任务总表.md`, instead of relying on hardcoded browser data.
- Show an all-task bus that lists every task from the development task table, with status distribution, type distribution, and a complete searchable task list independent from the grouped stage/workstream view.
- Treat `已承接` and `中止开发` as separate task-bus statuses, not as `待规划`. Adopted tasks remain important and searchable because later tasks have absorbed their scope; stopped tasks remain searchable historical records; neither should be offered as batch-development candidates.
- Show a readable logical task number in the all-task bus in addition to the permanent `T-###` id. Keep `T-###` stable for history, and use logical ids such as `P0-OPS-DASHBOARD-B15-S01` to express phase, track, domain, batch, and sequence.
- Keep the all-task bus as a separate dashboard view from grouped stage/workstream tasks; the left rail should provide a dedicated bus entry, and grouped task views should not render on the same screen as the bus.
- Keep Git/code status as a separate top-level dashboard view. The left rail should provide a dedicated `Git 状态` entry, and code status panels should not be embedded under the current planning group.
- Make all-task bus status cards and type chips clickable filters. Filters should stack with search, show an active state, support toggling off by clicking again, and provide a clear-filter action.
- Keep the dashboard left rail hierarchy clear: the top level is `任务总线` and `当前规划`; `全部`, `主线`, `支线`, and `功能` are children under `当前规划`.
- Make `当前规划` an interactive collapsible group in the dashboard left rail; use an icon that conveys planning or targeting, and preserve the child filters when expanded.
- Add verification signals to dashboard workstreams, including recent Git commits, code notes, test pages, extracted verification commands, and risk labels.
- Add a read-only Git status layer to the dashboard when available: current branch, dirty file counts, changed/untracked files, recent commits, current task commit match, suggested commit scope, and suggested commit message. Do not stage, commit, push, or mutate Git state from this first layer.
- If the target project has no `.git` directory, show an explicit Git-not-initialized state with copy-only `git init`, `git branch -M main`, and refresh commands. Do not present an empty Git status view as valid project state.
- Provide copy-only Git helpers before any mutating Git automation: suggested `git add` command, suggested `git commit` command, and a full copyable commit flow. Keep these as operator convenience text until an explicit confirmed commit action is requested.
- Show post-commit and remote sync signals in the Git status view when available: upstream branch, ahead/behind counts, latest commit, whether push or pull is likely needed, and copy-only refresh/push commands.
- Treat the Git status view as a commit package review surface: separate suggested files for the current task from unrelated working-tree changes, show staged/unstaged/untracked hints, and keep actual Git writes behind explicit user confirmation.
- When live Git commands are available, live Git status is authoritative. If `git status --short` is empty, treat the worktree as clean and do not fall back to stale runtime snapshots such as `项目记忆/runtime/git-status.json`; snapshots are only a fallback when Git itself is unavailable.
- Provide a read-only Git Graph view when useful: show uncommitted changes, recent commits, local/remote branch labels, authors, dates, hashes, parent relationships, task IDs, branch filtering, remote-branch visibility, commit detail files/diff preview, file-level patch expansion, patch copy helpers, and connector data for branch/merge line rendering. Keep graph actions read-only unless the user separately approves mutating Git operations. Use `pnpm wiki:graph:check` after Git Graph changes to verify dashboard resources, graph data, commit detail files, file patches, and interaction contracts.
- If `项目记忆/runtime/commit-scope-control-console.json` exists, expose it in the dashboard as an explicit commit-scope review card. Copyable `git add` commands from that scope must stay disabled until the user confirms the scope in the UI; the dashboard must still copy commands only and never mutate Git state by itself.
- If the dashboard exposes a real one-click staging action, the server API must enforce the safety boundary: local requests only, exact `scopeId`, `confirmed=true`, a fixed safety phrase, paths read only from the commit-scope JSON include list, no absolute paths, no `..`, no `.git`, no include/exclude overlap, no commit, and no push.
- Read the current execution state from `项目记忆/runtime/current-task.json` and show the task currently being developed separately from ordinary in-progress plan tasks.
- Provide dashboard command helpers for copying a single next step or selecting several task groups/next steps to generate a batch development instruction.
- Keep batch selection limited to not-started or planned work; completed items should remain evidence, not selectable batch tasks.
- Show quick-copy next-step candidates in their own dashboard section, separate from the current task and task-detail evidence panels. Candidate sources should include current runtime recommendations first, then not-started/planned tasks from the task table.
- Auto-refresh the dashboard every 5 minutes and show the refresh countdown as a green progress ring on the current execution icon.
- If the dashboard API is unavailable, show an explicit service/port error instead of falling back to hardcoded sample workstreams. The dashboard must not present placeholder data as real project state.
- Identify missing documentation needed for a complete project Wiki.

## Workflow

### 1. Locate Project Memory

Look for these folders first:

- `项目记忆/`
- `开发文档/`
- `docs/`
- `documentation/`

If `project-dev.config.json` exists, treat `memory.root`, `memory.tables`, `docs.sources`, `docs.wikiIndex`, and `runtime.*` as the project-specific source of truth. Node scripts should load this through `scripts/project-dev-context.mjs` so recorder, SOP, and Wiki tooling share one resolver instead of copying path logic.

If none exist, ask whether to create a project memory structure before generating a Wiki.

### 2. Classify Sources

Use these default categories:

| Category | Common Sources |
|---|---|
| project-overview | `00_项目总览.md`, `README.md` |
| discussions | discussion logs, `01_讨论记录总表.md` |
| requirements | `02_需求池总表.md`, `需求分析/`, `需求变更/` |
| decisions | `03_决策日志总表.md`, `决策记录/` |
| tasks | `05_开发任务总表.md`, `开发任务/` |
| code-notes | `06_代码变更说明总表.md`, `代码说明/` |
| tests | `07_测试问题总表.md`, `测试记录/` |
| releases | `08_版本发布记录.md` |
| retrospectives | `09_阶段复盘总表.md`, `阶段复盘/` |
| lessons-and-sop | `10_经验沉淀库.md`, `经验沉淀/`, `SOP` |
| architecture | `开发文档/`, architecture docs |

### 3. Generate an Index

Use the bundled script when a deterministic JSON index is useful:

```bash
node skills/project-dev-wiki/scripts/generate_wiki_index.mjs --root . --config project-dev.config.json
```

For another project root:

```bash
node path/to/project-dev-wiki/scripts/generate_wiki_index.mjs --root /path/to/project --out /path/to/project/wiki-index.json
```

The script scans Markdown files, extracts title, summary, category, tags, related IDs, source path, timestamps, and content preview. See `references/wiki-schema.md`.

### 4. Answer with Sources

When answering project knowledge questions:

1. Search the index if available.
2. Read the relevant source files if needed.
3. Summarize the answer.
4. Cite source file paths and, when possible, line numbers.
5. Flag uncertainty instead of guessing.

### 5. Keep Wiki Secondary

If project memory and Wiki disagree, treat project memory/source documents as authoritative. Refresh the Wiki index rather than editing Wiki output by hand.

### 6. Serve the Reusable Workspace Browser

When the user wants to view the Wiki or development dashboard in a browser, use the reusable dashboard command from the target project root:

```bash
project-dev dashboard --root .
```

This command regenerates the configured Wiki index and starts the Dashboard service. Open the URL printed by the command. Do not assume a fixed port; each project should use the available five-digit port in its own `project-dev.config.json`.

```text
http://localhost:<dashboard.port>/dashboard.html
```

Wiki view:

```text
http://localhost:<dashboard.port>/dev-wiki.html
```

Dashboard data API:

```text
http://localhost:<dashboard.port>/api/dev-wiki/dashboard
```

If `project-dev` is not installed yet, install or run the package entry first. Use the direct Node server only for package-internal debugging or when the CLI entry is unavailable:

```bash
node path/to/project-dev-wiki/scripts/serve_wiki_browser.mjs --root /path/to/project --config project-dev.config.json --port <dashboard.port>
```

The browser reads `wiki-index.json` through `/api/dev-wiki/index`. The Wiki view shows category filters, search, document summaries, source paths, tags, related IDs, headings, and content previews. The dashboard view shows mainline, side, and feature task groups with progress, next steps, and source evidence links.

The dashboard also includes a lightweight command generator. Use it to copy a single next-step instruction, select not-started task groups or next-step items, and generate a batch development prompt that can be pasted back into the AI conversation. Quick-copy next-step candidates should live in a dedicated section near the top of the dashboard, not inside the current-task card. The candidate section should show current runtime recommendations such as commit or next-task guidance even before the next task is formally registered in the task table. Completed items should not render batch selection actions. Treat generated commands as operator convenience text, not as a source of truth.

The current execution icon includes a 5-minute refresh countdown. The green ring shrinks over time and the page reloads automatically when the countdown reaches zero, so the dashboard can pick up fresh runtime state without manual refresh.

This endpoint reads the configured task table, usually `项目记忆/05_开发任务总表.md`, groups tasks into mainline, side, and feature workstreams, and links each workstream back to Wiki evidence by task ID.

Current execution state:

```text
项目记忆/runtime/current-task.json
```

This optional file is a short-lived runtime record. In configured projects, read it from `runtime.currentTask`. It is not a replacement for the task table. Use it to distinguish the task being actively developed in the current conversation from tasks that are merely in progress on the project plan.

Recommended fields:

- `status`: `active`, `just_completed`, `paused`, or `idle`.
- `taskId` / `title`: current task identity.
- `workstreamId`: dashboard workstream to focus when the page loads.
- `summary`: what is happening now.
- `startedAt` / `updatedAt`: timestamps.
- `taskSourcePath`: source task note.
- `next`: immediate steps.

Each workstream can include verification signals:

- `latestCommit`: recent Git commit matched by task IDs or workstream keywords.
- `latestCodeNote`: newest matching code-note Wiki page.
- `latestTestPage`: newest matching test Wiki page.
- `verificationCommands`: commands extracted from project memory and Wiki evidence.
- `riskLevel` / `riskLabel`: lightweight verification confidence.

## Recommended Workspace Outputs

For a project Wiki UI or static page, produce:

- Homepage: current stage, current version, active tasks, latest decisions, next recommended step.
- Category pages: requirements, decisions, tasks, code notes, tests, releases, SOP.
- Document pages: title, summary, source path, related IDs, updated time, content.
- Search: keyword, tag, category, date, related requirement/task/decision ID.
- Dashboard: mainline tasks, side tasks, feature tasks, progress, risk, evidence, and next-step recommendations.
- Dashboard API: current execution state, generated workstreams, source task count, display task IDs, full task IDs, evidence counts, and model cards.
- Git status: read-only branch, working tree counts, recent commits, current-task commit signal, and suggested commit scope.
- Verification signals: recent commits, code notes, test pages, command chips, and risk labels for each workstream.
- Command helpers: copy buttons for next steps, task group selection, selected-task chips, and a copyable batch instruction preview.
- Runtime refresh: 5-minute auto-refresh countdown ring on the current execution card.

## Missing Documentation Check

When the user asks for a Wiki and documentation is incomplete, report gaps such as:

- No project overview.
- Requirements exist but no decisions.
- Tasks exist but no code-change notes.
- Code changed but no verification record.
- SOP exists but no version baseline.

Then recommend the smallest next documentation action.

## Resources

- `scripts/generate_wiki_index.mjs`: generate a JSON Wiki index from Markdown project records.
- `scripts/serve_wiki_browser.mjs`: serve the reusable local development workspace browser.
- `browser/`: reusable browser UI assets, including Wiki and dashboard views.
- `references/wiki-schema.md`: index schema and category rules.
