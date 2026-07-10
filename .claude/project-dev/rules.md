# Project Dev Rules for Claude Code

This repository uses project-dev-toolkit for AI-assisted development memory, task state, and commit-scope control.

## Required Context

- Read `project-dev.config.json` before changing project memory paths.
- Treat `project-memory` as the project memory root.
- Read and update `project-memory/runtime/current-task.json` for active task state.
- Use `project-memory/runtime/commit-scope-control-console.json` for suggested commit boundaries when it exists.
- Use `project-memory/wiki/wiki-index.json` as the generated Project Dev Wiki index.
- Start the Project Dev Wiki/Dashboard with `project-dev dashboard --root .`; it regenerates `project-memory/wiki/wiki-index.json` and serves `http://localhost:46195/dashboard.html`.
- Verify `http://localhost:46195/api/dev-wiki/dashboard` returns live project data before treating the browser page as valid.
- The Dashboard Git view requires a local Git repository. If `.git` is missing in a new project, initialize local Git with `git init` and `git branch -M main`; do not add remotes, commit, or push unless the user explicitly asks.

## Development Loop

1. Before a batch task, set `project-memory/runtime/current-task.json` to an active task with the task id, title, stage, summary, and next steps.
2. Work through tasks in order. If a task is blocked, record the reason and continue with the next unblocked task.
3. After each finished task, update project memory, test evidence, and runtime state.
4. Keep task records in `project-memory/05_开发任务总表.md`, code notes in `project-memory/06_代码变更说明总表.md`, and test records in `project-memory/07_测试问题总表.md`.
5. Do not include secrets, tokens, private customer data, or local machine credentials in project memory, adapter rules, SOLO task packs, or suggested commit scopes.

## Tooling

- Initialize a new workspace with `project-dev init --root . --project-name "Project Name"`.
- Check reusable templates with `project-dev check-template`.
- Check a second-project migration loop with `project-dev check-migration`.
- Check package release readiness with `project-dev check-publish`.
- Export a sanitized SOLO task package with `project-dev export-solo --root . --out .solo/project-dev`.
- If the Dashboard says it is not connected to a valid API, confirm `project-dev.config.json`, the configured port `46195`, and the served URL from `project-dev dashboard --root .` before editing browser files. Do not reuse another project's port unless this project's config says so.
- If the Git status view is empty or says Git is not initialized, run `git rev-parse --is-inside-work-tree` first; for a new project use `git init`, then refresh the Dashboard.
