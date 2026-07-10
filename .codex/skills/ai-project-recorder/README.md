# AI辅助开发项目记录官（Codex / Claude Code Skill）

一个 Codex / Claude Code skill，把 AI 变成"会写代码的项目记录官"——自动帮你把讨论、结论、需求变更、代码改动、测试问题、阶段复盘写进结构化的项目记忆目录，可追踪、可回看、可复用。

默认目录仍是 `项目记忆/`。如果项目根目录存在 `project-dev.config.json`，本 skill 会优先读取 `memory.root`、`memory.tables` 和 `memory.archives`，从而适配 `project-memory/`、`docs/dev-memory/` 等不同项目结构。
当 `project.language` 为 `en`，或安装脚本传入 `--language en` 时，初始化脚本会生成英文总表文件名、英文归档目录和英文表头。

适合：**非技术背景用户依赖 AI 开发项目**的场景。

---

## 环境要求

- **Codex 或 Claude Code**：已安装，能开启会话
- **Bash 环境**（安装脚本需要）：
  - Windows：[Git for Windows](https://git-scm.com/download/win)（自带 Git Bash）或 WSL
  - macOS / Linux：系统自带，直接可用

---

## 三步安装

### 1. 解压本压缩包

把 `ai-project-recorder.zip` 解压到任意位置，比如桌面：

```
<某处>/ai-project-recorder/
├── README.md         ← 你正在读的这个
├── SKILL.md          ← skill 完整行为规范
└── install.sh        ← 一键安装脚本
```

### 2. 装到用户级（一次性操作，所有项目通用）

打开 **Git Bash**（Windows）或 **Terminal**（macOS/Linux），进入解压出来的目录：

```bash
cd <解压出的 ai-project-recorder 目录>
bash install.sh --user
```

装完后：
- 在 Codex 中，Skill 会优先复制到 `~/.codex/skills/ai-project-recorder/`
- 在 Claude Code 中，Skill 会复制到 `~/.claude/skills/ai-project-recorder/`
- 所有后续项目都能识别此 skill

如果你想在安装到用户级的同时，顺手初始化当前项目：

```bash
bash install.sh --user --with-memory
```

### 3. 每个新项目首次使用：初始化 `项目记忆/`

进入你的项目根目录，执行：

```bash
bash ~/.codex/skills/ai-project-recorder/install.sh --memory-only
```

如果你使用的是 Claude Code，则把上面的路径换成：

```bash
bash ~/.claude/skills/ai-project-recorder/install.sh --memory-only
```

自动创建：
- `项目记忆/` 下 11 个总表文件（各带表头模板）
- 9 个归档子目录（讨论记录/需求分析/决策记录/需求变更/开发任务/代码说明/测试记录/阶段复盘/经验沉淀）

**已存在的文件不会被覆盖**，可安全重复执行。

如果你的项目已经有统一配置文件：

```bash
bash ~/.codex/skills/ai-project-recorder/install.sh --memory-only --config project-dev.config.json
```

如果你要初始化英文项目记忆：

```bash
bash ~/.codex/skills/ai-project-recorder/install.sh --memory-only --language en --memory-root project-memory
```

如果只想临时指定目录：

```bash
bash ~/.codex/skills/ai-project-recorder/install.sh --memory-only --memory-root project-memory
```

---

## 可选：做一个更短的别名（推荐）

把以下两行加到 `~/.bashrc`（Windows Git Bash / Linux）或 `~/.zshrc`（macOS）：

```bash
alias mem-init='bash "$HOME/.claude/skills/ai-project-recorder/install.sh" --memory-only'
alias mem-skill-update='bash "$HOME/.claude/skills/ai-project-recorder/install.sh" --user'
```

如果你在 Codex 下使用，也可以改成：

```bash
alias mem-init='bash "$HOME/.codex/skills/ai-project-recorder/install.sh" --memory-only'
alias mem-skill-update='bash "$HOME/.codex/skills/ai-project-recorder/install.sh" --user'
```

以后新项目里直接输入 `mem-init` 就能一行搞定。

---

## 验证安装

重启 Codex / Claude Code 会话，在对话中输入：

```
/ai-project-recorder
```

应能触发 skill 加载。或者直接自然语言提问（比如"帮我按项目记录官规范分析这个需求"），Claude 也会自动调用此 skill。

---

## 它到底帮你做什么？

当你和 Claude 协作开发时，AI 会按本 skill 的规则自动：

| 你做的事 | AI 自动做的事 |
|---------|-------------|
| 提出新想法 | 写入 `02_需求池总表.md` + 生成需求分析归档 |
| 讨论后形成结论 | 写入 `03_决策日志总表.md` + 归档决策记录 |
| 要求开始开发 | 拆任务 + 写入 `05_开发任务总表.md` |
| 改完代码 | 写入 `06_代码变更说明总表.md` + 用"人话"解释改了什么 |
| 修改需求 | 写入 `04_变更记录总表.md`（留下原方案和新方案）|
| 测试/排查问题 | 写入 `07_测试问题总表.md` |
| 阶段复盘 | 写入 `09_阶段复盘总表.md` |
| 沉淀经验 | 写入 `10_经验沉淀库.md` |

每份记录同时更新"总表"和"独立归档文件"，便于长期回看。

---

## install.sh 参数速查

| 命令 | 作用 |
|------|------|
| `bash install.sh` | 项目级：装 skill 到**当前目录** `.codex/skills/` 或 `.claude/skills/` + 初始化 `项目记忆/` |
| `bash install.sh --user` | 用户级：优先装到 `~/.codex/skills/`，否则 `~/.claude/skills/` |
| `bash install.sh --user --with-memory` | 用户级安装后，顺手初始化当前项目的 `项目记忆/` |
| `bash install.sh --memory-only` | 仅初始化当前项目记忆目录，不复制 skill；若存在 `project-dev.config.json`，读取 `memory.root` |
| `bash install.sh --memory-only --memory-root project-memory` | 指定项目记忆目录，优先级高于配置文件 |
| `bash install.sh --memory-only --config project-dev.config.json` | 从指定配置文件读取 `memory.root`、`memory.tables`、`memory.archives`、`project.language` |
| `bash install.sh --memory-only --language en` | 使用英文项目记忆模板 |
| `bash install.sh --help` | 显示帮助 |

---

## 更新 skill

我发给你新版本 zip 后，解压覆盖、重新执行 `bash install.sh --user` 即可。已有的 `项目记忆/` 内容不受影响。

---

## 常见问题

**Q：我不会用 bash / Git Bash 怎么办？**
A：也可以让 Claude Code 代为安装。在新项目里对 Claude 说："把这份 SKILL.md（附上你收到的源文件路径）作为项目级 skill 装到本项目，并初始化 `项目记忆/` 目录骨架。" Claude 会自动完成。

**Q：Skill 没被识别？**
A：重启 Codex / Claude Code 会话。skill 只在会话启动时被扫描。

**Q：我想深度自定义规则？**
A：在 Codex 下直接改 `~/.codex/skills/ai-project-recorder/SKILL.md`，在 Claude Code 下改 `~/.claude/skills/ai-project-recorder/SKILL.md` 即可（或同目录复制一份改名作为你的定制版本，name 字段要同步改成新的 kebab-case 名）。

---

## 规范完整说明

完整的角色定位、7 条总原则、8 类触发动作、11 个总表字段、10 种归档模板、命名规则、输出风格、执行边界，都在 `SKILL.md` 里。

装好后有疑问可以直接问 Claude："给我讲一下 ai-project-recorder 这个 skill 是怎么工作的。"
