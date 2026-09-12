# 我的 Codex 全局指令与 Skills

这是本机全局 `AGENTS.md`、个人 skills、IEEE 归档、系统 skills、插件包以及历史 skill 备份的可迁移快照。供另一台 Codex 读取并复刻使用。导出日期：2026-09-13（Asia/Shanghai）。

## 给另一台 Codex 的一句话

> 请克隆 git@github.com:TwilightXQY/my_codex_config.git，读取仓库根目录 AGENTS.md 和 README.md，按其中的流程将全局指令及个人 skills 安装到当前用户目录，备份已有同名文件，适配本机路径，恢复 skill 禁用配置，并按 PLUGINS.md 核对和安装所需插件，最后验证结果。不要安装历史备份中的旧 skills。

## 安装

需要 Git、可用的 GitHub SSH 账号和 Node.js 18 或以上版本。安装器仅使用 Node 内置模块，不需要 Python 或 npm 依赖。

```sh
git clone git@github.com:TwilightXQY/my_codex_config.git
cd my_codex_config
node scripts/install.mjs
node scripts/install.mjs --apply
```

第一条 Node 命令只校验快照并预览变更数量，第二条执行安装。默认目标是操作系统当前用户的 home。支持 `--home /absolute/path`，可在临时目录试装。

默认安装：

- 原始全局指令至 `~/.codex/AGENTS.md`，保留规则并把源用户 home 路径替换为目标 home。
- 16 个个人 skill 至 `~/.codex/skills/`，另保留 `.agents/skills/agent-reach` 的安装位置。
- 9 个 IEEE 子 skill 至 `~/.codex/skill-archives/ieee/`，保留由 `ieee-researcher` 调用的结构。
- 来源记录至 `~/.codex/SKILL_SOURCES.md`；其内容是历史记录，当前文件状态以 INVENTORY.md 为准。
- `skills.config` 的禁用条目合并到目标 `config.toml`，其余配置保留。
- Cowart 插件源至 `~/.codex/config-snapshot-marketplace/`，后续按 PLUGINS.md 注册安装。

同名文件发生变化时会先复制到 `~/.codex/config-import-backups/<时间戳>/`。本次修改清单位于 `~/.codex/config-import-reports/`。安装器不会删除目标机器上其他 skills；如需完全一致的启用集合，先对照索引列出额外 skills，由用户确定处理方式。

系统 skills 通常由 Codex 维护。只有确实需要恢复快照版本时才添加 `--include-system`，这会覆盖同名系统 skill 文件。历史备份默认只保存在仓库；`--include-backups` 可将其恢复至隐藏的 `.update-backups` 目录，不会将它们提升为当前个人 skills。

## 插件和运行环境

阅读 [PLUGINS.md](PLUGINS.md) 完成插件安装。仓库保留插件版本与文件，但不会自动注册全部缓存插件。缓存存在不代表当前启用；插件工具、账号授权、宿主运行时及 Node/Python 依赖需由目标机器提供。未收录 node_modules 和编译缓存。

安装器替换源机器 `/Users/dieinthesea` 的路径前缀。Conda 的 `/opt/homebrew/Caskroom/miniconda/base`、`/Applications`、浏览器与其他机器专属路径需要目标 Codex 检查。应按全局 Conda 策略核对目标环境，不能把路径替换当作依赖安装成功。此安装器面向默认 `~/.codex` 布局；自定义 CODEX_HOME 应由目标 Codex 单独适配。

安装后重启 Codex 或开启新会话，检查 `arming-thought`、`ieee-researcher` 与个人 skills 是否可见。插件功能应分别验证，不能仅凭文件复制成功宣称全部功能可用。

## 目录

| 路径 | 内容 |
|---|---|
| `AGENTS.md` | 给执行复刻的 Codex 的仓库操作入口 |
| `snapshot/codex/AGENTS.md` | 本机全局指令原文 |
| `snapshot/codex/skills/` | 个人、系统及隐藏历史备份，保持原目录层次 |
| `snapshot/codex/skill-archives/` | IEEE 归档 |
| `snapshot/agents/skills/` | 跨 agent 的个人 skill 安装副本 |
| `snapshot/plugins/` | 插件包快照，保留脚本、模板及许可证 |
| `manifest.json` | 文件 SHA-256、插件版本、排除项 |
| `INVENTORY.md` | 全部 158 个 SKILL.md 路径索引，含重复版本和历史备份 |
| `scripts/install.mjs` | 校验、备份、路径适配及安装 |

## 导出边界

本机原始配置保持原样；本仓库是整理后的副本。未导出登录凭证、SSH 密钥、会话、记忆数据库、完整 config.toml 和授权状态。历史备份中一份标注 `TSMC Restricted Secret` 的工艺模型附件已排除，详见 manifest；需要该模型的旧 skill 应从有权限的渠道单独配置。许可证与原作者署名随快照保留。

## 验证与回退

安装脚本每次运行都校验 manifest 中全部文件的 SHA-256。在临时 home 安装后再次预览，应显示 `changedFiles: 0`。要回退已有文件，可按报告将备份复制回原路径；本次新增文件可按报告逐个确认后移除，备份目录不包含原本不存在的文件。
