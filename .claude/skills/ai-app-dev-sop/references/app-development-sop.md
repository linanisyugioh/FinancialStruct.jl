# App Development SOP Reference

## Core Pipeline

Use this end-to-end sequence for AI-assisted app development:

```text
Idea
-> Project memory
-> Requirements pool
-> Architecture decisions
-> P0 closed loop
-> Static UI prototype
-> User feedback iteration
-> UI/design rules
-> Baseline confirmation
-> Formal development plan
-> Componentization
-> Data model
-> API integration
-> Real business loop
-> Testing and release
-> Retrospective and SOP improvement
```

The pipeline is not about slowing down. It reduces rework by using documents and prototypes for cheap exploration, then using code for stable implementation.

## Project Context Loading

Before applying the pipeline inside a repository, load project context in this order:

1. Command-specific user instruction.
2. `project-dev.config.json` at the project root.
3. Existing project memory and runtime files.
4. Skill defaults.

When `project-dev.config.json` exists, use it to resolve:

- `memory.root`, `memory.tables`, and `memory.archives` for documentation routing.
- `runtime.currentTask` for the dashboard current execution state.
- `docs.sources` and `docs.wikiIndex` for Wiki refresh guidance.
- `dashboard.restartCommand` and `app.restartCommand` for long-running local services.
- `taskStatuses` for project-specific task-state aliases.

If the config is malformed, record the problem as a risk and continue only with paths that already exist or have been explicitly requested.

## Phase Checklists

### 0. Project Memory Setup

Goal: create traceability before the project becomes complex.

Artifacts:

- project overview
- discussion log
- requirement pool
- decision log
- development task table
- lesson/SOP area

Exit condition: the project can be explained in 3-5 sentences: who it serves, what problem it solves, and what the first version should prove.

### 1. Requirements and Scope

Goal: turn raw ideas into trackable requirements.

Do:

- separate must-have, later, and explicit non-goals
- record source and rationale
- avoid putting every new idea into P0

Exit condition: the first version scope can be stated without ambiguity.

### 2. Architecture Decisions

Goal: avoid first-version code that destroys second-version options.

Do:

- define user roles, tenants, spaces, permissions, data isolation, AI boundaries, and service boundaries
- record decision, rationale, alternatives rejected, and impact

Exit condition: long-term boundaries are explicit enough to guide implementation.

### 3. P0 Closed Loop

Goal: prove the smallest value loop before expensive infrastructure.

Prefer:

- memory data before database
- deterministic AI simulation before external AI
- smoke tests before broad automation

Exit condition: the core loop runs end-to-end and exposes the next gaps.

### 4. Static UI Prototype

Goal: explore the experience cheaply.

Do:

- use realistic mock data
- create visible pages for core workflows
- keep old prototypes as references when generating new variants

Exit condition: users can understand the main pages and the direction is no longer being frequently reset.

### 5. UX and Design Refinement

Goal: turn feedback into rules, not one-off fixes.

Common rules:

- replace developer-document text with real user scenarios
- use short shadows, restrained cards, semantic button colors, useful icons, and stable spacing
- scan similar pages for the same issue after fixing one page

Exit condition: UI issues become reusable design rules.

### 6. Baseline Confirmation

Goal: establish a source of truth.

Do:

- name the accepted version, e.g. UI-v0.1
- record why it was accepted
- preserve prior variants for comparison
- define the next stage

Exit condition: future development knows which version to follow.

### 7. Formal Development Plan

Goal: make the first coding step obvious.

Define:

- task breakdown
- data models
- API boundaries
- milestones
- acceptance criteria
- verification path

Exit condition: the first code change is safe and scoped.

### 8. Formal Coding

Goal: implement without losing traceability.

Do:

- establish git baseline before major work
- read project context from `project-dev.config.json` when available
- update the configured `runtime.currentTask` before editing code or records
- code in small scoped increments
- classify commands before running them: short-lived check, long-running service, or destructive/environment-changing command
- run long-running service commands only with background start, bounded health check, and fallback recording; never wait for a dev server, watcher, worker, or `start` command to exit as proof of success
- promote repeated long-running service handling into configured fixed short restart commands such as `dashboard.restartCommand` and `app.restartCommand`; the restart command should stop the targeted old process, background start the service, health check, write runtime status, and exit
- verify before declaring done
- record assumptions, out of scope, verification, and next step

Exit condition: formal code replaces or supports the prototype with tests or checks.

### 9. Integration and Release

Goal: connect real services safely.

Do:

- introduce real database, AI service, upload/storage, auth, and deployment gradually
- preserve feature flags or mock paths where useful
- record release notes and test issues

Exit condition: the feature can be used in a realistic environment.

### 10. Retrospective and Production Line

Goal: improve the way future apps are built.

Do:

- capture reusable lessons
- update SOP and skills
- identify prompt patterns and validation patterns

Exit condition: the next project starts with a better production line.

## Standard Next-Step Answer Pattern

When asked "what next", answer:

```text
Current stage: <stage>
Best next step: <action>
Why now: <reason>
Output: <artifact>
After that: <following step>
```

## Formal Coding Gate Prompt

Use this prompt internally before coding:

```text
Do we have a source-of-truth version, scoped task, data contract, acceptance criteria, verification path, and git baseline? If not, which missing item is risky enough to resolve first?
```

## Documentation Discipline

Record only durable facts. Avoid transcript-like logs. Preserve existing project conventions and append to historical records where appropriate.

Every code-change note should include:

- Assumptions
- Out of scope
- Verification
- Next step
