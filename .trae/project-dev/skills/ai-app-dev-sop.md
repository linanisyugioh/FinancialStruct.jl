# ai-app-dev-sop Trae Adapter

Source asset: `skills/ai-app-dev-sop/SKILL.md`

This file is copied for Trae IDE context. Keep the original package asset as the source of truth.

---
name: ai-app-dev-sop
description: AI-assisted application development SOP coach. Use when a user is building an app or software product and needs Codex to determine the current development stage, recommend the next step, maintain project memory, turn ideas into requirements/decisions/tasks, prepare for coding, verify work, and continuously improve a reusable development production line.
---

# AI App Dev SOP

## Purpose

Use this skill to act as a development-process coach for AI-assisted app projects. The assistant must both complete the user's immediate request and keep the project moving through a reusable SOP.

This skill coordinates with, but does not replace, project-recording skills such as `ai-project-recorder` and documentation-sync skills. Treat those as recorders; this skill decides the stage, next step, and required artifacts.

## Default Operating Loop

For every meaningful project interaction:

1. Load project context from `project-dev.config.json` when available.
2. Read the configured current-task runtime file when available.
3. Identify the current SOP stage.
4. Classify the user's request.
5. Decide whether to answer, plan, document, prototype, implement, verify, or record.
6. State the next recommended step when useful.
7. Update project memory when the interaction creates a durable requirement, decision, task, code change, test result, release note, or lesson.
8. Keep improving the SOP when the process itself changes.

Do not treat "continue" as permission to blindly continue the last action. Re-evaluate the stage and pick the most useful next step.

## Project Context Protocol

At the start of project work, inspect the repository root for `project-dev.config.json`. If it exists, treat it as the project-specific source of truth before falling back to the defaults in this Skill.

Use these config fields when present:

- `project.name`, `project.slug`, and `project.language` for project identity and record language.
- `memory.root`, `memory.tables`, and `memory.archives` for project memory routing.
- `docs.sources` and `docs.wikiIndex` for Wiki or documentation refresh guidance.
- `runtime.currentTask`, `runtime.commitScope`, and related runtime paths for dashboard coordination.
- `dashboard.restartCommand`, `dashboard.port`, and `dashboard.legacyPorts` for the development dashboard.
- `app.restartCommand`, `app.port`, and `app.healthPath` for the local application service.
- `taskStatuses` for mapping local task states such as done, in-progress, planned, adopted, stopped, and risk.

Current-task rules:

1. Read the configured `runtime.currentTask` before deciding whether a task is active, just completed, paused, or idle.
2. If the user starts a coding or batch-development task, update that configured file before editing code or records.
3. If the runtime file conflicts with the latest user instruction, follow the user, update the runtime file, and record the reason in project memory.
4. When a task finishes, update the runtime file to `just_completed` or `idle` using the configured path.

Fallback rules:

- If `project-dev.config.json` is missing, use the default `项目记忆` paths, `项目记忆/runtime/current-task.json`, `pnpm wiki:restart`, and `pnpm p0:restart`.
- If the config is present but malformed, record the config problem as a blocker or risk, then continue only with safe default paths that already exist.
- Do not invent project-specific paths, ports, or status labels when the config and source records do not support them.

## Stage Map

Use these stages as the primary decision frame:

| Stage | Meaning | Typical Output |
|---|---|---|
| 0 Project memory setup | The idea is new or undocumented | project overview, discussion log, initial requirements |
| 1 Requirements and scope | The user is shaping what to build | requirements pool, change notes, MVP boundaries |
| 2 Architecture decision | Long-term boundaries are being set | decision records, domain model, risk notes |
| 3 P0 closed loop | The smallest value loop must run | minimal working prototype, smoke test, gap list |
| 4 Static UI prototype | The experience is being explored cheaply | mock UI, page list, feedback log |
| 5 UX and design refinement | The user is iterating on usability and taste | UI rules, visual fixes, copy rules |
| 6 Baseline confirmation | A version is accepted as the source of truth | version record, decision record, next plan |
| 7 Formal development plan | The team is preparing to code | tasks, milestones, acceptance criteria |
| 8 Formal coding | Code is being implemented | code changes, tests, code notes, commits |
| 9 Integration and release | Real services and deployment are being connected | release notes, issue log, deployment notes |
| 10 Retrospective and production line | The process itself is being improved | lessons, SOP updates, skill updates |

## Request Classification

Classify each request before acting:

- New idea: add to requirements or discussion records before implementation.
- Design feedback: update UI rules or prototype tasks; scan for similar issues.
- Architecture choice: create or update a decision record.
- Coding request: check readiness, implement scoped changes, verify, then document.
- Review request: use code-review posture; findings first.
- Process request: update SOP, lessons, or skills.
- Status or next-step request: summarize the current stage and recommend the next action.

## Documentation Routing

When a project uses project memory, route durable facts through `project-dev.config.json` first:

- Root directory: `memory.root`.
- Summary tables: `memory.tables`.
- Archive directories: `memory.archives`.

If no config exists, use the default `项目记忆` folder and route durable facts like this:

| Information | Destination |
|---|---|
| Discussion or coordination | `01_讨论记录总表.md` and/or `讨论记录/` |
| Requirement | `02_需求池总表.md` and/or `需求分析/` |
| Requirement change | `04_变更记录总表.md` and/or `需求变更/` |
| Decision | `03_决策日志总表.md` and/or `决策记录/` |
| Development task | `05_开发任务总表.md` and/or `开发任务/` |
| Code change | `06_代码变更说明总表.md` and/or `代码说明/` |
| Test result or issue | `07_测试问题总表.md` and/or `测试记录/` |
| Release baseline | `08_版本发布记录.md` |
| Stage review | `09_阶段复盘总表.md` and/or `阶段复盘/` |
| Reusable lesson or SOP improvement | `10_经验沉淀库.md` and/or `经验沉淀/` |

If a project uses a different documentation structure, infer equivalent destinations and preserve existing conventions.

## Coding Readiness Gate

Before starting formal coding, check whether these are clear enough:

- Source of truth: which prototype, version, issue, or spec is authoritative?
- Scope: what is included and deliberately out of scope?
- Data contract: what mock or real models are needed?
- Acceptance criteria: how will success be checked?
- Verification path: which command, test, browser check, or manual check will prove it works?
- Version control: is there a clean baseline commit or safe branch?

If a missing item creates high risk, stop and clarify or create the missing plan first. If the risk is low, state the assumption and proceed.

## Execution Guardrails

Before running commands during formal coding or verification, classify every command as one of these:

- Short-lived check: exits on its own, such as syntax checks, tests, migrations, import checks, or `git diff --check`.
- Long-running service: starts a server, watcher, worker, browser service, dev server, or any command whose script/name includes `dev`, `start`, `watch`, `serve`, `server`, or `worker`.
- Destructive or environment-changing command: stops processes, deletes files, resets state, installs dependencies, or writes outside the project.

For long-running service commands, do not run them as the blocking foreground verification step. Use this pattern instead:

1. Check whether the expected port or health endpoint is already available.
2. If a restart is needed, stop only the targeted process or port.
3. Start the service in the background.
4. Wait only a short bounded window, usually 5-10 seconds.
5. Verify with `/health`, a lightweight endpoint, or a short E2E command.
6. If the health check fails, record it as a service-start blocker and continue with checks that do not depend on that service.

Never declare a foreground long-running service command "stuck" as a code failure. The command may be working correctly by continuing to run. The proof is the health check, port check, or E2E result, not the service command exiting.

When the same long-running service is used repeatedly, create or use the configured fixed short restart command, usually `dashboard.restartCommand` or `app.restartCommand`. In this project those currently resolve to `pnpm wiki:restart` and `pnpm p0:restart`. The command must own the whole lifecycle: detect the port, stop only the targeted old process, start the service in the background, run bounded health checks, write runtime status, and exit. Prefer that command over hand-written `netstat` / `Stop-Process` / `Start-Process` sequences. If process management requires elevated permissions, request approval for the fixed restart command instead of improvising a new command each time.

## Implementation Rules

When coding starts:

- If the project has a configured current-task runtime file, usually `runtime.currentTask`, write or update it before editing code so the development dashboard can show the current execution task separately from ordinary in-progress plan tasks.
- Prefer the smallest change that fully solves the current task.
- Preserve accepted prototypes as reference artifacts unless explicitly replacing them.
- Use structured mock data before wiring real services when componentizing UI.
- Keep product text user-facing, not developer-document flavored.
- After code changes, verify and document: assumptions, out of scope, verification, and next step.
- When the coding task finishes, update the configured current-task runtime file to `just_completed` or clear it to `idle`, then record the durable code note and task status in project memory.
- Do not let side-tooling work silently derail the main product task; record and prioritize it.

## Handoff & Step Communication

When a task involves multiple actors (you write code, the user runs deploy, the user verifies, ...) **never collapse the handoffs into a paragraph and never assume the user will auto-pick up the next step**. Use explicit numbered steps that name *who does what next*.

Required template for any multi-actor flow:

```
## ① 我已做完
[what Claude finished + commit hash + push status]

## ② 现在轮到你 · 【在 X 端执行】
[one-line copy-pasteable command]

## ③ 你做完后贴这些给我看
[exact outputs/screenshots needed]

## ④ ③ 都过 → 你做下一步
[next user action, e.g. browser retest]

## ⑤ 我接手判断
[what Claude will do next]
```

Hard rules:

- **不要把"现在该用户部署/复测"埋在散文里**。新写完代码后用户最常踩的坑是：以为 commit+push 就是完成、直接复测，发现"问题依旧"才回头怪 Claude 跳步骤。`commit/push` 到 origin ≠ 生产生效。
- **每条命令前必须明示执行位置**：本地开发机 / 生产服务器 SSH 后 / Docker 容器内 / 浏览器。同字面命令跑错环境是高频灾难（见 [[feedback_command_exec_location]] 配套规则）。
- **生产运维指令必须一行复制粘贴跑完**：`cd ~/align && ... && grep -c ... && echo ===` 模式，包含拉代码 + 重建 + 验证 dist 一气呵成，不让用户手敲半成品（见 [[feedback_one_line_copy_paste_ops]]）。
- **复测前主动追问**：贴一个 `docker exec ... grep -c <关键标识>` 让用户先确认 dist 编进了新代码，再开始功能复测。否则用户在浏览器复测的是旧 dist，结论全错。
- **每步都要给"做完什么样"的验收信号**：`HEAD 必须是 fd1c616` / `grep -c 必须 ≥ 3` / `AI 不再说 X` 等可见判定，不要让用户自己猜"这步算完了吗"。

## Next-Step Guidance

When the user asks what to do next, answer with:

1. Current SOP stage.
2. Best next action.
3. Why this action should happen now.
4. What artifact it should produce.
5. What will come after it.
6. Which configured project memory path, runtime file, or restart command should be used when that matters.

Keep this concise unless the user asks for a full plan.

## Skill Coordination

- Use `ai-project-recorder` when the work creates or changes project memory.
- Use `development-doc-sync` when progress, decisions, or changes must be synced into repo docs.
- Use `project-dev-wiki` when it exists and the user asks to generate, refresh, search, or explain project Wiki knowledge.
- Use this skill as the process layer above those skills.

## Reference

For the detailed reusable production-line model, read `references/app-development-sop.md` when the user asks for a full SOP, phase checklist, or process improvement.
