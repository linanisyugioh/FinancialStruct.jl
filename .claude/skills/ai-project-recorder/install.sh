#!/usr/bin/env bash
# ai-project-recorder skill 一键安装脚本
#
# 用法：
#   bash install.sh                       # 项目级：安装 skill 并初始化项目记忆
#   bash install.sh --user                # 用户级：优先安装到 ~/.codex/skills/
#   bash install.sh --user --with-memory  # 用户级安装后，顺手初始化当前项目记忆
#   bash install.sh --memory-only         # 只初始化当前目录的项目记忆
#   bash install.sh --memory-only --memory-root project-memory
#   bash install.sh --memory-only --config project-dev.config.json
#   bash install.sh --memory-only --language en
#
# 特性：
#   - 已存在的总表文件不会被覆盖
#   - 优先读取 project-dev.config.json 的 memory.root / memory.tables / memory.archives / project.language
#   - 支持中文默认模板和英文项目记忆模板
#   - 同时兼容 Codex 和 Claude Code 的技能目录

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SKILL_NAME="ai-project-recorder"
MODE="project"
WITH_MEMORY_AFTER_USER=0
MEMORY_ROOT=""
CONFIG_PATH="project-dev.config.json"
LANGUAGE=""

print_help() {
  cat <<'EOF'
ai-project-recorder skill 一键安装脚本

用法：
  bash install.sh                       项目级安装到当前目录的 .codex/skills/ 或 .claude/skills/，并初始化项目记忆
  bash install.sh --user                用户级安装，优先写入 ~/.codex/skills/，否则 ~/.claude/skills/
  bash install.sh --user --with-memory  用户级安装后，继续初始化当前项目记忆
  bash install.sh --memory-only         仅初始化当前项目记忆目录
  bash install.sh --memory-only --memory-root project-memory
                                     指定项目记忆目录；优先级高于配置文件
  bash install.sh --memory-only --config project-dev.config.json
                                     从配置文件读取 memory.root / memory.tables / memory.archives / project.language
  bash install.sh --memory-only --language en
                                     不依赖配置文件，直接使用英文项目记忆模板
  bash install.sh --help                显示帮助
EOF
}

resolve_user_skill_root() {
  if [ -n "${CODEX_HOME:-}" ]; then
    echo "$CODEX_HOME/skills"
    return
  fi

  if [ -d "$HOME/.codex" ] || [[ "$SCRIPT_DIR" == "$HOME/.codex/skills/"* ]]; then
    echo "$HOME/.codex/skills"
    return
  fi

  echo "$HOME/.claude/skills"
}

resolve_project_skill_root() {
  if [ -d "$(pwd)/.codex" ]; then
    echo "$(pwd)/.codex/skills"
    return
  fi

  echo "$(pwd)/.claude/skills"
}

read_config_field() {
  local config="$1"
  local field="$2"
  if [ ! -f "$config" ]; then
    return 0
  fi

  node -e 'const fs=require("fs"); const [p,k]=process.argv.slice(1); try { let v=JSON.parse(fs.readFileSync(p,"utf8").replace(/^\uFEFF/,"")); for (const part of k.split(".")) v=v?.[part]; if (typeof v === "string" || typeof v === "number") process.stdout.write(String(v).trim()); } catch (_) {}' "$config" "$field" 2>/dev/null || true
}

resolve_memory_root() {
  if [ -n "$MEMORY_ROOT" ]; then
    echo "$MEMORY_ROOT"
    return
  fi

  local configured_root
  configured_root="$(read_config_field "$CONFIG_PATH" "memory.root")"
  if [ -n "$configured_root" ]; then
    echo "$configured_root"
    return
  fi

  echo "项目记忆"
}

resolve_language() {
  if [ -n "$LANGUAGE" ]; then
    echo "$LANGUAGE"
    return
  fi

  local configured_language
  configured_language="$(read_config_field "$CONFIG_PATH" "project.language")"
  if [ -n "$configured_language" ]; then
    echo "$configured_language"
    return
  fi

  echo "zh-CN"
}

is_english_language() {
  case "$1" in
    en|en-*|EN|EN-*) return 0 ;;
    *) return 1 ;;
  esac
}

resolve_table_file() {
  local key="$1"
  local zh_default="$2"
  local en_default="$3"
  local configured
  configured="$(read_config_field "$CONFIG_PATH" "memory.tables.$key")"
  if [ -n "$configured" ]; then
    echo "$configured"
  elif is_english_language "$PROJECT_LANGUAGE"; then
    echo "$en_default"
  else
    echo "$zh_default"
  fi
}

resolve_archive_dir() {
  local key="$1"
  local zh_default="$2"
  local en_default="$3"
  local configured
  configured="$(read_config_field "$CONFIG_PATH" "memory.archives.$key")"
  if [ -n "$configured" ]; then
    echo "$configured"
  elif is_english_language "$PROJECT_LANGUAGE"; then
    echo "$en_default"
  else
    echo "$zh_default"
  fi
}

resolve_absolute_path() {
  local input="$1"
  case "$input" in
    /*|[A-Za-z]:/*|[A-Za-z]:\\*) echo "$input" ;;
    *) echo "$(pwd)/$input" ;;
  esac
}

while [ "$#" -gt 0 ]; do
  case "$1" in
    --user) MODE="user" ;;
    --memory-only) MODE="memory" ;;
    --with-memory|--init-current-project) WITH_MEMORY_AFTER_USER=1 ;;
    --memory-root)
      shift
      if [ "$#" -eq 0 ]; then
        echo "--memory-root 需要一个目录参数"
        exit 1
      fi
      MEMORY_ROOT="$1"
      ;;
    --memory-root=*) MEMORY_ROOT="${1#*=}" ;;
    --config)
      shift
      if [ "$#" -eq 0 ]; then
        echo "--config 需要一个文件路径参数"
        exit 1
      fi
      CONFIG_PATH="$1"
      ;;
    --config=*) CONFIG_PATH="${1#*=}" ;;
    --language)
      shift
      if [ "$#" -eq 0 ]; then
        echo "--language 需要一个语言参数，例如 zh-CN 或 en"
        exit 1
      fi
      LANGUAGE="$1"
      ;;
    --language=*) LANGUAGE="${1#*=}" ;;
    -h|--help)
      print_help
      exit 0
      ;;
    *)
      echo "未知参数：$1"
      echo ""
      print_help
      exit 1
      ;;
  esac
  shift
done

install_skill() {
  local target_dir="$1"
  mkdir -p "$target_dir"
  cp "$SCRIPT_DIR/SKILL.md" "$target_dir/SKILL.md"
  if [ -f "$SCRIPT_DIR/README.md" ]; then
    cp "$SCRIPT_DIR/README.md" "$target_dir/README.md"
  fi
  cp "$SCRIPT_DIR/install.sh" "$target_dir/install.sh"
  chmod +x "$target_dir/install.sh" 2>/dev/null || true
  echo "    ✓ $target_dir/SKILL.md"
  if [ -f "$target_dir/README.md" ]; then
    echo "    ✓ $target_dir/README.md"
  fi
  echo "    ✓ $target_dir/install.sh"
}

# 装项目级"记忆维护工具链 + 物理门控 hook"（守则 G + SOP 硬条款：不靠记得）。
# 脚本随 skill 分发（skill 包 scripts/），全量装进项目 scripts/；并自动接线 .git/hooks/pre-commit。
install_recorder_tooling() {
  if [ ! -d "$SCRIPT_DIR/scripts" ]; then
    return 0
  fi
  mkdir -p scripts
  local n=0
  for f in "$SCRIPT_DIR/scripts/"*.mjs; do
    [ -e "$f" ] || continue
    cp "$f" scripts/ 2>/dev/null && n=$((n + 1))
  done
  echo "    ✓ scripts/ ← $n 个记忆维护脚本（发号器/撞号门控/对账/重建索引/lint人话/异常审计/任务锁/id映射）"
  echo "        · 取号：node scripts/alloc-task-id.mjs（绝不手动 read-max+1）"
  echo "        · 对账：node scripts/reconcile-md-vs-git.mjs（翻 done/wait_verify 前 SOP 硬条款）"
  echo "        · 重建索引：node scripts/rebuild-task-index.mjs"
  # 物理门控自动接线：无 pre-commit 则建（撞号 + 代码追踪 + 人话 lint），有则提示追加（不覆盖）
  if [ -d .git ]; then
    local hook=".git/hooks/pre-commit"
    if [ ! -f "$hook" ]; then
      cat > "$hook" <<'HK'
#!/usr/bin/env bash
# ai-project-recorder 物理门控（install.sh 自动接线）：撞号 + 代码追踪 + 人话 lint
node scripts/precommit-task-md-check.mjs || exit 1
[ -f scripts/lint-task-title.mjs ] && node scripts/lint-task-title.mjs || exit 1
HK
      chmod +x "$hook" 2>/dev/null || true
      echo "    ✓ .git/hooks/pre-commit 已自动接线（撞号 + 代码追踪 + 人话 lint 门控）"
    else
      echo "    ⚠ 已有 .git/hooks/pre-commit；请手动加：node scripts/precommit-task-md-check.mjs || exit 1"
    fi
  fi
  echo "    建议 package.json scripts 加：\"memory:rebuild-index\":\"node scripts/rebuild-task-index.mjs\"、\"memory:reconcile\":\"node scripts/reconcile-md-vs-git.mjs\"、\"task:alloc\":\"node scripts/alloc-task-id.mjs\""
  echo "    （脚本按默认布局 project-memory/开发任务/T-NNN_*.md；自定义 memory.root/英文目录需相应调整）"
}

if [ "$MODE" = "user" ]; then
  TARGET="$(resolve_user_skill_root)/$SKILL_NAME"
  echo "==> 安装 $SKILL_NAME（用户级：$TARGET）"
  install_skill "$TARGET"
  echo ""
  echo "✓ 用户级安装完成。"

  if [ "$WITH_MEMORY_AFTER_USER" != "1" ]; then
    echo ""
    echo "下一步："
    echo "  1) 重启 Codex / Claude Code 会话，skill 即被识别"
    echo "  2) 在新项目目录里执行以下命令以初始化项目记忆："
    echo "       bash \"$TARGET/install.sh\" --memory-only"
    echo ""
    echo "如果你希望安装时顺手初始化当前项目，可直接执行："
    echo "       bash install.sh --user --with-memory"
    exit 0
  fi

  echo ""
  echo "==> 继续初始化当前项目的项目记忆"
fi

if [ "$MODE" = "project" ]; then
  TARGET="$(resolve_project_skill_root)/$SKILL_NAME"
  echo "==> 安装 $SKILL_NAME（项目级：$TARGET）"
  install_skill "$TARGET"
fi

PROJECT_LANGUAGE="$(resolve_language)"
PROJECT_NAME="$(read_config_field "$CONFIG_PATH" "project.name")"
if [ -z "$PROJECT_NAME" ]; then
  if is_english_language "$PROJECT_LANGUAGE"; then
    PROJECT_NAME="Project"
  else
    PROJECT_NAME="（待填写）"
  fi
fi

MEMORY_ROOT="$(resolve_memory_root)"
MEM="$(resolve_absolute_path "$MEMORY_ROOT")"

OVERVIEW_FILE="$(resolve_table_file overview "00_项目总览.md" "00_project_overview.md")"
DISCUSSIONS_FILE="$(resolve_table_file discussions "01_讨论记录总表.md" "01_discussion_log.md")"
REQUIREMENTS_FILE="$(resolve_table_file requirements "02_需求池总表.md" "02_requirements_backlog.md")"
DECISIONS_FILE="$(resolve_table_file decisions "03_决策日志总表.md" "03_decision_log.md")"
CHANGES_FILE="$(resolve_table_file changes "04_变更记录总表.md" "04_change_log.md")"
TASKS_FILE="$(resolve_table_file tasks "05_开发任务总表.md" "05_development_tasks.md")"
CODE_NOTES_FILE="$(resolve_table_file codeNotes "06_代码变更说明总表.md" "06_code_change_notes.md")"
TESTS_FILE="$(resolve_table_file tests "07_测试问题总表.md" "07_test_records.md")"
RELEASES_FILE="$(resolve_table_file releases "08_版本发布记录.md" "08_release_notes.md")"
RETROSPECTIVES_FILE="$(resolve_table_file retrospectives "09_阶段复盘总表.md" "09_retrospectives.md")"
LESSONS_FILE="$(resolve_table_file lessons "10_经验沉淀库.md" "10_lessons_learned.md")"

DISCUSSIONS_DIR="$(resolve_archive_dir discussions "讨论记录" "discussions")"
REQUIREMENTS_DIR="$(resolve_archive_dir requirements "需求分析" "requirements")"
DECISIONS_DIR="$(resolve_archive_dir decisions "决策记录" "decisions")"
CHANGES_DIR="$(resolve_archive_dir changes "需求变更" "changes")"
TASKS_DIR="$(resolve_archive_dir tasks "开发任务" "tasks")"
CODE_NOTES_DIR="$(resolve_archive_dir codeNotes "代码说明" "code-notes")"
TESTS_DIR="$(resolve_archive_dir tests "测试记录" "test-records")"
RETROSPECTIVES_DIR="$(resolve_archive_dir retrospectives "阶段复盘" "retrospectives")"
LESSONS_DIR="$(resolve_archive_dir lessons "经验沉淀" "lessons")"

echo ""
echo "==> 初始化 $MEM"
echo "    · language: $PROJECT_LANGUAGE"
mkdir -p "$MEM"
for sub in "$DISCUSSIONS_DIR" "$REQUIREMENTS_DIR" "$DECISIONS_DIR" "$CHANGES_DIR" "$TASKS_DIR" "$CODE_NOTES_DIR" "$TESTS_DIR" "$RETROSPECTIVES_DIR" "$LESSONS_DIR"; do
  mkdir -p "$MEM/$sub"
done
echo "    ✓ 9 个归档子目录"

# 守则 G + SOP 硬条款 · 记忆维护工具链 + 物理门控 hook（随 skill 分发）
install_recorder_tooling

write_if_missing() {
  local target_path="$1"
  if [ -f "$target_path" ]; then
    echo "    · 跳过（已存在）：$(basename "$target_path")"
    return 1
  fi
  cat > "$target_path"
  echo "    ✓ $(basename "$target_path")"
}

TODAY="$(date +%Y-%m-%d)"

if is_english_language "$PROJECT_LANGUAGE"; then
  write_if_missing "$MEM/$OVERVIEW_FILE" <<EOF || true
# Project Overview

## Basic Information
- **Project name**: $PROJECT_NAME
- **Positioning**: (One sentence describing what the project does)
- **Tech stack**: (To be filled)
- **Stage**: Initial setup (project memory and development dashboard)

## Project Goals
- (To be filled)

## Target Users
- (To be filled)

## Current Version
- **Version**: v0.1
- **Created At**: $TODAY

## Current Scope
- (To be filled)

## Out of Scope
- (To be filled)

## Success Criteria
- (To be filled)

## Current Main Risks
- (To be filled)

## Recent Update
- Date: $TODAY
- Update: Initialized AI-assisted development project memory.
EOF

  write_if_missing "$MEM/$DISCUSSIONS_FILE" <<'EOF' || true
# Discussion Log

| Date | Topic | Module | Summary | Current conclusion | Added to requirements | Source file |
|---|---|---|---|---|---|---|
EOF

  write_if_missing "$MEM/$REQUIREMENTS_FILE" <<'EOF' || true
# Requirements Backlog

| ID | Requirement | Module | Description | Source | Priority | Status | Impact | Created At | Updated At | Notes | Source file |
|---|---|---|---|---|---|---|---|---|---|---|---|
EOF

  write_if_missing "$MEM/$DECISIONS_FILE" <<'EOF' || true
# Decision Log

| ID | Decision | Module | Final decision | Rationale | Alternatives | Rejected because | Impact | Decision date | Source file |
|---|---|---|---|---|---|---|---|---|---|
EOF

  write_if_missing "$MEM/$CHANGES_FILE" <<'EOF' || true
# Change Log

| ID | Change | Module | Date | Previous plan | New plan | Reason | Impact | Task sync | Test sync | Source file |
|---|---|---|---|---|---|---|---|---|---|---|
EOF

  write_if_missing "$MEM/$TASKS_FILE" <<'EOF' || true
# Development Tasks

| Task ID | Task name | Module | Source requirement/decision | Goal | Status | Risk | Delivery | Started At | Updated At | Source file |
|---|---|---|---|---|---|---|---|---|---|---|
EOF

  write_if_missing "$MEM/$CODE_NOTES_FILE" <<'EOF' || true
# Code Change Notes

| Date | Module | Goal | Files changed | File role | Change summary | Impact | Risk | Verification | Source file |
|---|---|---|---|---|---|---|---|---|---|
EOF

  write_if_missing "$MEM/$TESTS_FILE" <<'EOF' || true
# Test Records

| Date | Module | Test goal | Issue observed | Severity | Status | Fix summary | Retest result | Source file |
|---|---|---|---|---|---|---|---|---|
EOF

  write_if_missing "$MEM/$RELEASES_FILE" <<'EOF' || true
# Release Notes

| Version | Release date | Goal | New features | Improvements | Fixes | Known issues | Next focus |
|---|---|---|---|---|---|---|---|
EOF

  write_if_missing "$MEM/$RETROSPECTIVES_FILE" <<'EOF' || true
# Retrospectives

| Date | Stage | Completed | Not completed | Biggest issue | What worked | What to improve | Next recommendation | Source file |
|---|---|---|---|---|---|---|---|---|
EOF

  write_if_missing "$MEM/$LESSONS_FILE" <<'EOF' || true
# Lessons Learned

| Date | Topic | Scenario | Problem | Lesson | Recommended practice | Avoid | Reusable prompt/template | Source file |
|---|---|---|---|---|---|---|---|---|
EOF
else
  write_if_missing "$MEM/$OVERVIEW_FILE" <<EOF || true
# 项目总览

## 基本信息
- **项目名称**：$PROJECT_NAME
- **项目定位**：（一句话说明项目是做什么的）
- **技术栈**：（待填写）
- **项目阶段**：初始阶段（建立需求记录体系）

## 项目目标
- （待填写）

## 目标用户
- （待填写）

## 当前版本
- **版本号**：v0.1
- **创建时间**：$TODAY

## 本期范围
- （待填写）

## 暂不纳入范围
- （待填写）

## 成功标准
- （待填写）

## 当前主要风险
- （待填写）

## 最近更新
- 日期：$TODAY
- 更新内容：项目初始化，建立 AI 辅助开发项目记录体系
EOF

  write_if_missing "$MEM/$DISCUSSIONS_FILE" <<'EOF' || true
# 讨论记录总表

| 日期 | 讨论主题 | 所属模块 | 核心内容 | 当前结论 | 是否已进入需求池 | 对应文件 |
|---|---|---|---|---|---|---|
EOF

  write_if_missing "$MEM/$REQUIREMENTS_FILE" <<'EOF' || true
# 需求池总表

| 编号 | 需求名称 | 模块 | 需求描述 | 来源 | 优先级 | 状态 | 影响范围 | 创建时间 | 更新时间 | 备注 | 对应文件 |
|---|---|---|---|---|---|---|---|---|---|---|---|
EOF

  write_if_missing "$MEM/$DECISIONS_FILE" <<'EOF' || true
# 决策日志总表

| 编号 | 决策主题 | 模块 | 最终结论 | 决策原因 | 备选方案 | 放弃原因 | 影响范围 | 决策日期 | 对应文件 |
|---|---|---|---|---|---|---|---|---|---|
EOF

  write_if_missing "$MEM/$CHANGES_FILE" <<'EOF' || true
# 变更记录总表

| 编号 | 变更主题 | 模块 | 日期 | 原方案 | 新方案 | 变更原因 | 影响范围 | 任务同步 | 测试同步 | 对应文件 |
|---|---|---|---|---|---|---|---|---|---|---|
EOF

  write_if_missing "$MEM/$TASKS_FILE" <<'EOF' || true
# 开发任务总表

| 任务编号 | 任务名称 | 所属模块 | 来源需求/决策 | 任务目标 | 当前状态 | 风险说明 | 交付结果 | 开始时间 | 更新时间 | 对应归档文件 |
|---|---|---|---|---|---|---|---|---|---|---|
EOF

  write_if_missing "$MEM/$CODE_NOTES_FILE" <<'EOF' || true
# 代码变更说明总表

| 日期 | 所属模块 | 本次目标 | 修改文件 | 文件作用 | 变更说明 | 影响范围 | 风险 | 验证建议 | 对应归档文件 |
|---|---|---|---|---|---|---|---|---|---|
EOF

  write_if_missing "$MEM/$TESTS_FILE" <<'EOF' || true
# 测试问题总表

| 日期 | 所属模块 | 测试目标 | 问题现象 | 严重程度 | 当前状态 | 修复说明 | 复测结果 | 对应归档文件 |
|---|---|---|---|---|---|---|---|---|
EOF

  write_if_missing "$MEM/$RELEASES_FILE" <<'EOF' || true
# 版本发布记录

| 版本号 | 发布日期 | 版本目标 | 新增功能 | 优化项 | 修复项 | 已知遗留问题 | 下阶段重点 |
|---|---|---|---|---|---|---|---|
EOF

  write_if_missing "$MEM/$RETROSPECTIVES_FILE" <<'EOF' || true
# 阶段复盘总表

| 日期 | 阶段名称 | 已完成内容 | 未完成内容 | 最大问题 | 做对了什么 | 应改进什么 | 下阶段建议 | 对应文件 |
|---|---|---|---|---|---|---|---|---|
EOF

  write_if_missing "$MEM/$LESSONS_FILE" <<'EOF' || true
# 经验沉淀库

| 日期 | 经验主题 | 场景 | 问题表现 | 经验结论 | 推荐做法 | 避免事项 | 可复用模板 | 对应文件 |
|---|---|---|---|---|---|---|---|---|
EOF
fi

echo ""
echo "✓ 安装完成。"
echo ""
if [ "$MODE" = "project" ]; then
  echo "  - Skill 位置：$TARGET"
  echo "  - 项目记忆：$MEM"
  echo ""
  echo "下一步：重启 Codex / Claude Code 会话，即可使用 /ai-project-recorder"
elif [ "$MODE" = "memory" ] || [ "$WITH_MEMORY_AFTER_USER" = "1" ]; then
  if [ "$MODE" = "user" ]; then
    echo "  - Skill 位置：$TARGET"
  fi
  echo "  - 项目记忆：$MEM"
fi
