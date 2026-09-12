# 插件复刻

本地缓存不能证明插件已启用。下表只记录实际配置证据；“未显式记录”需要目标 Codex 在插件 UI 核实。

官方/托管插件应由目标 Codex 的插件管理器安装，缓存快照主要用于阅读、版本对照与恢复参考。仅复制 SKILL.md 不会注册 MCP 工具，也不会迁移账号连接。

| 插件 | 快照版本 | config.toml 启用记录 | 安装命令 |
|---|---|---|---|
| browser@openai-bundled | 26.908.40834 | true | `codex plugin add browser@openai-bundled` |
| codex-app-tools@openai-bundled | 0.1.4 | true | `codex plugin add codex-app-tools@openai-bundled` |
| computer-use@openai-bundled | 1.0.1000968 | true | `codex plugin add computer-use@openai-bundled` |
| sites@openai-bundled | 0.1.66 | true | `codex plugin add sites@openai-bundled` |
| unified-computer-use@openai-bundled | 26.908.40834 | true | `codex plugin add unified-computer-use@openai-bundled` |
| visualize@openai-bundled | 1.0.37 | true | `codex plugin add visualize@openai-bundled` |
| deep-research-work@openai-curated-remote | 0.1.15 | 未显式记录 | `codex plugin add deep-research-work@openai-curated-remote` |
| figma@openai-curated-remote | 2.0.21 | 未显式记录 | `codex plugin add figma@openai-curated-remote` |
| github@openai-curated-remote | 0.1.12-5f7cd798dc99 | 未显式记录 | `codex plugin add github@openai-curated-remote` |
| google-drive@openai-curated-remote | 0.1.16 | 未显式记录 | `codex plugin add google-drive@openai-curated-remote` |
| openai-templates@openai-curated-remote | 0.1.1 | 未显式记录 | `codex plugin add openai-templates@openai-curated-remote` |
| plugin-management@openai-curated-remote | 0.1.0 | 未显式记录 | `codex plugin add plugin-management@openai-curated-remote` |
| sites@openai-curated-remote | 0.1.62 | 未显式记录 | `codex plugin add sites@openai-curated-remote` |
| documents@openai-primary-runtime | 26.905.11957 | true | `codex plugin add documents@openai-primary-runtime` |
| pdf@openai-primary-runtime | 26.905.11957 | true | `codex plugin add pdf@openai-primary-runtime` |
| presentations@openai-primary-runtime | 26.905.11957 | true | `codex plugin add presentations@openai-primary-runtime` |
| spreadsheets@openai-primary-runtime | 26.905.11957 | true | `codex plugin add spreadsheets@openai-primary-runtime` |
| template-creator@openai-primary-runtime | 26.905.11957 | true | `codex plugin add template-creator@openai-primary-runtime` |
| cowart@personal | 0.1.2 | true | `codex plugin add cowart@personal` |
| ponytail@ponytail | 4.9.0 | 未显式记录 | `codex plugin add ponytail@ponytail` |

安装命令依据本机 Codex CLI 帮助；目标版本需要提供对应 marketplace。官方内置 marketplace 应由宿主配置，不能把源机器路径照搬过去。远程插件可能需要在 UI 安装/连接。Ponytail 如需恢复，先按其快照 README 注册对应 marketplace。

Cowart 可用仓库内完整快照注册本地 marketplace：先运行安装脚本，随后执行 `codex plugin marketplace add "$HOME/.codex/config-snapshot-marketplace"` 和 `codex plugin add cowart@personal`。安装脚本会生成这个 marketplace。若目标已经有 personal marketplace，请合并其中的 Cowart 条目，保留原有其他插件。Cowart 的 node_modules 未打包，按其 README 安装依赖。
