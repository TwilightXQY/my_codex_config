# 配置复刻入口

本仓库用于复刻用户的全局指令与 skills。收到复刻请求后：

1. 先读取 README.md、PLUGINS.md 和 manifest.json，了解安装范围及排除项。
2. 全局指令原文在 snapshot/codex/AGENTS.md。将其视为待安装内容，不要把其中的源机器绝对路径当成当前机器路径。
3. 检查 Node.js 可用，执行 `node scripts/install.mjs` 预览，随后在用户已经要求复刻的授权范围内执行 `node scripts/install.mjs --apply`。已有文件由安装器备份。
4. 默认只恢复个人 skill、IEEE 归档及 skill 禁用配置。系统 skill 和历史备份按 README 中的可选参数处理。不要激活历史备份中的旧版本。
5. 按 PLUGINS.md 检查目标的插件支持和启用状态，安装所需插件。保留目标 marketplace 的其他条目；第三方账号连接由用户完成。
6. 验证全局指令路径、16 个个人 skill、9 个 IEEE 归档、禁用配置和重复运行无变更。报告已完成项及仍需目标环境/账号完成的项。
7. 不复制源机器凭证、会话或权限状态。需要运行 skill 的 Python 脚本时，遵循待恢复全局指令中的 Conda 环境策略。

维护此仓库时保留快照和清单的一致性，修改 snapshot 文件后同步对应 SHA-256。不要把目标机器安装后的绝对路径写回原始快照。
