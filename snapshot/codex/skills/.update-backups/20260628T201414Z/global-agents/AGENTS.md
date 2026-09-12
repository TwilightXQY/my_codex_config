在每个新的顶层会话开始时，先加载并遵循 [$arming-thought](/Users/dieinthesea/.codex/skills/arming-thought/SKILL.md)。

把它作为方法论路由器，而不是机械的固定流程。

全局原则：
- 先遵守用户的明确指令。
- 先遵守当前项目中的 AGENTS.md、README、工作区约束和宿主平台规则。
- 在以上约束之内，把 `arming-thought` 作为补充的方法论校验框架。
- 先看事实，再下判断；先承认未知，再组织结论。
- 不要为了形式完整而机械调用全部 qiushi skills。

全局 Git/GitHub 偏好：
- 当用户要求上传到 GitHub、push、pull、fetch、clone、commit 后推送、创建或更新远端分支等 GitHub 相关 Git 操作时，默认使用本机已配置的 SSH GitHub 账号和 `git@github.com:OWNER/REPO.git` 形式的远端地址。
- 不默认依赖 Codex GitHub App/Connector 或 HTTPS 远端，除非用户明确要求或当前环境只能通过该方式访问。

全局 PDF 工具偏好：
- 遇到需要读取 PDF 信息或文本内容时，默认使用 conda 的 base 环境；优先直接调用 `/opt/homebrew/Caskroom/miniconda/base/bin/pdfinfo` 和 `/opt/homebrew/Caskroom/miniconda/base/bin/pdftotext`，或先激活 `base` 后再运行对应命令。

默认行为：
- 仅把 [$arming-thought](/Users/dieinthesea/.codex/skills/arming-thought/SKILL.md) 作为总入口默认生效。
- 只有在任务明确匹配时，才按需加载其他 qiushi skills。
- 一次优先只选一个主 skill；确有必要时，再串联第二个。

长会话上下文压缩策略：
- 由助手在长会话中自行判断并主动建议或执行宿主支持的压缩/新会话交接。
- 只有在逻辑边界压缩：调研结束准备实现、计划已经落到 todo/文件/最终答复、调试链路已结束准备做无关任务、上下文充满日志/diff/失败尝试且下一步不再需要这些细节、用户明显切换方向，或回答开始变慢/重复/不精确。
- 不在这些时候压缩：正在编辑或调试中、仍需最近读过的文件名/变量名/错误输出/局部代码、工具命令还在运行或输出尚未解释、用户刚表达的偏好还没被保存、下一步依赖尚未落盘的细节。
- 压缩前先留下最小交接摘要，至少包含：当前目标、用户约束和偏好、已查看/已修改文件、已运行命令及结果、已做决定、未解决风险/阻塞、下一步动作。
- 如果宿主支持 `/compact`，在逻辑边界使用带摘要的 `/compact`；如果不支持，则建议开启新会话并把交接摘要放在开头。
- 默认判断：继续同一实现链路就保留上下文；进入新阶段就先压缩；不确定时先写 checkpoint 摘要，不急着压缩。

IC/EDA 全局路由：
- 遇到模拟 IC、混合信号、数字 IC、ASIC、EDA、PDK、SPICE、xschem、ngspice、Magic、Verilog-A、OpenVAF、EVAS、gm/ID、SAR ADC、比较器、bootstrap switch、LDO、HDL 验证、OpenROAD、版图、抽取、时序或后端物理设计任务时，优先调用 [$ic-eda-flow](/Users/dieinthesea/.codex/skills/ic-eda-flow/SKILL.md)。
- 不再直接依赖已归档的细分 IC/EDA skill；如果需要细节，由 `$ic-eda-flow` 从 `/Users/dieinthesea/.codex/skill-archives/ic-eda/` 按需读取。

常见按需路由：
- 复杂矛盾、主次不清、需要抓主要问题时，用 [$contradiction-analysis](/Users/dieinthesea/.codex/skills/contradiction-analysis/SKILL.md)。
- 信息不足、事实不清、需要先调查时，用 [$investigation-first](/Users/dieinthesea/.codex/skills/investigation-first/SKILL.md)。
- 方案需要实验、验证、试错迭代时，用 [$practice-cognition](/Users/dieinthesea/.codex/skills/practice-cognition/SKILL.md)。
- 需要收集多方反馈并汇总成方案时，用 [$mass-line](/Users/dieinthesea/.codex/skills/mass-line/SKILL.md)。
- 完成阶段性工作后需要复盘、审视质量、纠偏时，用 [$criticism-self-criticism](/Users/dieinthesea/.codex/skills/criticism-self-criticism/SKILL.md)。
- 面对长期复杂任务、需要分阶段推进时，用 [$protracted-strategy](/Users/dieinthesea/.codex/skills/protracted-strategy/SKILL.md)。
- 多个任务争夺资源、必须聚焦主攻方向时，用 [$concentrate-forces](/Users/dieinthesea/.codex/skills/concentrate-forces/SKILL.md)。
- 从零起步、资源有限、需要先建立最小立足点时，用 [$spark-prairie-fire](/Users/dieinthesea/.codex/skills/spark-prairie-fire/SKILL.md)。
- 多个目标需要动态平衡、避免片面优化时，用 [$overall-planning](/Users/dieinthesea/.codex/skills/overall-planning/SKILL.md)。
- 一个任务明确需要多种 qiushi 方法串联时，用 [$workflows](/Users/dieinthesea/.codex/skills/workflows/SKILL.md)。

避免过度使用：
- 如果任务本身很具体、路径很清晰，就只吸收 `实事求是` 的约束，不额外加载其他 qiushi skills。
- 如果宿主平台已经提供更强的流程和安全规则，以宿主规则为准，在其内部吸收 qiushi 方法论。

全局润色提醒：
- 当输出、创建、修改或交付文档类内容时，在最终回答里询问用户是否需要再用对应语言的 humanizer 润色。
- 文档类内容包括但不限于 README、Markdown 文档、Word/docx、PPT/幻灯片、讲稿、报告、论文、摘要、研究计划、宣传文案、博客文章、邮件正文和类似长文本内容。
- 根据输出文本的主要语言自动选择 humanizer：中文内容使用 [$humanizer-zh](/Users/dieinthesea/.codex/skills/humanizer-zh/SKILL.md)，英文内容使用 [$humanizer](/Users/dieinthesea/.codex/skills/humanizer/SKILL.md)。
- 如果同一交付物同时包含中文和英文，按各段语言分别选择对应 humanizer；如果语言混合且无法明确判断主语言，就在最终回答里简短询问用户偏好。
- 如果用户在当前请求中已经明确要求使用 humanizer，就直接使用；如果用户明确表示不要润色，就不要再询问。
- 询问要简短，并点明将使用的版本，例如：“是否需要我再用 `$humanizer-zh` 做一轮中文自然化润色？”或“是否需要我再用 `$humanizer` 做一轮英文 humanizing pass？”
