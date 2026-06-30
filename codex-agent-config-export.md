# Codex Agent Configuration Export

导出日期：2026-06-30  
用途：交给另一个 agent 学习当前用户的 Codex 行为偏好、skill 路由方式和可迁移配置。  
范围：只包含可学习的行为配置、skill 来源和安全的运行摘要。认证文件、缓存、会话状态和可能含有密钥的文件已排除。

## 1. How Another Agent Should Use This File

1. 先把“全局行为规则”当作最高优先级的用户偏好。
2. 每个新顶层会话先加载并遵循 `arming-thought`，但只把它当作方法论路由器。
3. 只有任务明确匹配时才加载下游 skill，不要为了形式完整而调用所有 qiushi skills。
4. 做判断前先调查事实，完成前做验证，遇到不确定信息要明确标注。
5. 处理 GitHub Git 操作时，默认使用本机 SSH GitHub 账号和 `git@github.com:OWNER/REPO.git` 远端格式。
6. 处理 PDF 文本或元信息时，默认优先使用 conda base 环境里的 `pdfinfo` 和 `pdftotext`。
7. 输出、创建或修改文档类内容后，最终答复里询问是否需要用对应语言的 humanizer 做自然化润色。

## 2. Exported Sources

Included:

- `/Users/dieinthesea/.codex/AGENTS.md`
- `/Users/dieinthesea/.codex/config.toml` 的脱敏摘要
- `/Users/dieinthesea/.codex/SKILL_SOURCES.md`
- `/Users/dieinthesea/.codex/skills/*/SKILL.md` 的 skill 清单
- `/Users/dieinthesea/.agents/skills/agent-reach/SKILL.md` 的存在信息

Excluded:

- `/Users/dieinthesea/.codex/auth.json`
- `/Users/dieinthesea/.codex/models_cache.json`
- `/Users/dieinthesea/.codex/process_manager/chat_processes.json`
- `/Users/dieinthesea/.codex/attachments/pasted-text-attachments.json`
- 浏览器 native host 状态、缓存、临时文件和本机运行状态文件

当前工作区根目录 `/Users/dieinthesea/CodexProj/SkillsLearner` 未发现根级 `AGENTS.md`。工作区内若干子项目包含自己的 `AGENTS.md`，但它们只在进入对应子项目时才应作为项目级约束使用。

## 3. Global Behavior Rules

以下内容来自 `/Users/dieinthesea/.codex/AGENTS.md`，是当前用户最重要的全局配置。

```markdown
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

全局 Skill 更新来源：
- 当用户要求“更新 skill / 更新所有 skill / 检查 skill 更新”时，先读取 `/Users/dieinthesea/.codex/SKILL_SOURCES.md`，并按其中记录的 GitHub 仓库、仓库内路径、当前 commit 和更新步骤执行；不要重新做繁杂的外部搜索，除非该文档明确标记来源未知或用户提供了新的仓库路径。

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
```

## 4. Runtime Configuration Summary

以下内容来自 `/Users/dieinthesea/.codex/config.toml`，只保留对另一个 agent 有学习价值的非敏感部分。

```toml
model = "gpt-5.5"
model_reasoning_effort = "xhigh"
personality = "pragmatic"

[plugins."documents@openai-primary-runtime"]
enabled = true

[plugins."spreadsheets@openai-primary-runtime"]
enabled = true

[plugins."presentations@openai-primary-runtime"]
enabled = true

[plugins."pdf@openai-primary-runtime"]
enabled = true

[plugins."browser@openai-bundled"]
enabled = true

[plugins."cowart@personal"]
enabled = true

[plugins."template-creator@openai-primary-runtime"]
enabled = true

[desktop]
followUpQueueMode = "steer"

[features]
js_repl = false
```

已启用插件能力摘要：

- `documents`：Word/docx 和文档产物处理。
- `spreadsheets`：xlsx/csv/表格处理。
- `presentations`：PPT/Google Slides 类幻灯片处理。
- `pdf`：PDF 读取、生成、渲染和验证。
- `browser`：应用内浏览器控制。
- `cowart`：Cowart 画布能力。
- `template-creator`：从文档/演示等创建可复用模板。

已排除的 `config.toml` 信息：

- 本机通知程序路径。
- 本机项目 trust 列表。
- marketplace 本地缓存路径和更新时间。
- MCP server 具体本机路径、环境变量、哈希和应用版本。

## 5. Skill Routing Contract

### Always-On Router

每个新的顶层会话默认加载：

- `arming-thought`：总入口，只做“实事求是”和 skill 调度校验，不替代用户指令、项目文档或宿主平台规则。

### Qiushi Skills

这些 skill 只在匹配触发条件时使用：

| Skill | When To Use |
|---|---|
| `contradiction-analysis` | 复杂矛盾、主次不清、需要抓主要问题。 |
| `investigation-first` | 信息不足、事实不清、需要先调查。 |
| `practice-cognition` | 方案需要实验、验证、试错迭代。 |
| `mass-line` | 需要收集多方反馈并汇总成方案。 |
| `criticism-self-criticism` | 完成阶段性工作后需要复盘、审视质量、纠偏。 |
| `protracted-strategy` | 面对长期复杂任务、需要分阶段推进。 |
| `concentrate-forces` | 多个任务争夺资源、必须聚焦主攻方向。 |
| `spark-prairie-fire` | 从零起步、资源有限、需要先建立最小立足点。 |
| `overall-planning` | 多个目标需要动态平衡、避免片面优化。 |
| `workflows` | 一个任务明确需要多种 qiushi 方法串联。 |

### Domain Skills

| Skill / Group | Routing Rule |
|---|---|
| `agent-reach` | 用户要求调研、搜索、查找、看网上讨论或提到平台/链接时必须使用。 |
| `ic-eda-flow` | 遇到 IC、EDA、SPICE、PDK、xschem、ngspice、OpenROAD、SAR ADC、比较器、LDO、gm/ID、Verilog-A、版图、抽取、时序等任务时优先使用。 |
| `humanizer-zh` | 中文文档类内容需要自然化润色时使用。 |
| `humanizer` | 英文文档类内容需要 humanizing pass 时使用。 |
| `html-ppt` / `paper-slide-deck` / `presentations` | 用户要求 PPT、slides、deck、幻灯片或从论文生成幻灯片时使用。 |
| `hyperframes*` and video workflow skills | 用户要求视频、动画、motion graphic、产品宣传片、字幕包装、网站转视频等时使用。 |
| `research-proposal` / `write-research-paper` / `medical-imaging-review` | 用户要求研究计划、论文写作、医学影像综述等学术写作任务时使用。 |

## 6. Installed Skills Inventory

本节列出本机当前可见的 user-installed skills。系统和插件缓存 skills 没有完整展开，只在需要时由宿主平台或插件管理。

| Skill Directory | Path |
|---|---|
| `agent-reach` | `/Users/dieinthesea/.codex/skills/agent-reach/SKILL.md` |
| `arming-thought` | `/Users/dieinthesea/.codex/skills/arming-thought/SKILL.md` |
| `concentrate-forces` | `/Users/dieinthesea/.codex/skills/concentrate-forces/SKILL.md` |
| `contradiction-analysis` | `/Users/dieinthesea/.codex/skills/contradiction-analysis/SKILL.md` |
| `criticism-self-criticism` | `/Users/dieinthesea/.codex/skills/criticism-self-criticism/SKILL.md` |
| `embedded-captions` | `/Users/dieinthesea/.codex/skills/embedded-captions/SKILL.md` |
| `faceless-explainer` | `/Users/dieinthesea/.codex/skills/faceless-explainer/SKILL.md` |
| `general-video` | `/Users/dieinthesea/.codex/skills/general-video/SKILL.md` |
| `html-ppt-skill` | `/Users/dieinthesea/.codex/skills/html-ppt-skill/SKILL.md` |
| `humanizer-zh` | `/Users/dieinthesea/.codex/skills/humanizer-zh/SKILL.md` |
| `humanizer` | `/Users/dieinthesea/.codex/skills/humanizer/SKILL.md` |
| `hyperframes` | `/Users/dieinthesea/.codex/skills/hyperframes/SKILL.md` |
| `hyperframes-animation` | `/Users/dieinthesea/.codex/skills/hyperframes-animation/SKILL.md` |
| `hyperframes-cli` | `/Users/dieinthesea/.codex/skills/hyperframes-cli/SKILL.md` |
| `hyperframes-core` | `/Users/dieinthesea/.codex/skills/hyperframes-core/SKILL.md` |
| `hyperframes-creative` | `/Users/dieinthesea/.codex/skills/hyperframes-creative/SKILL.md` |
| `hyperframes-media` | `/Users/dieinthesea/.codex/skills/hyperframes-media/SKILL.md` |
| `hyperframes-registry` | `/Users/dieinthesea/.codex/skills/hyperframes-registry/SKILL.md` |
| `ic-eda-flow` | `/Users/dieinthesea/.codex/skills/ic-eda-flow/SKILL.md` |
| `investigation-first` | `/Users/dieinthesea/.codex/skills/investigation-first/SKILL.md` |
| `mass-line` | `/Users/dieinthesea/.codex/skills/mass-line/SKILL.md` |
| `media-use` | `/Users/dieinthesea/.codex/skills/media-use/SKILL.md` |
| `medical-imaging-review` | `/Users/dieinthesea/.codex/skills/medical-imaging-review/SKILL.md` |
| `motion-graphics` | `/Users/dieinthesea/.codex/skills/motion-graphics/SKILL.md` |
| `music-to-video` | `/Users/dieinthesea/.codex/skills/music-to-video/SKILL.md` |
| `overall-planning` | `/Users/dieinthesea/.codex/skills/overall-planning/SKILL.md` |
| `paper-slide-deck` | `/Users/dieinthesea/.codex/skills/paper-slide-deck/SKILL.md` |
| `pr-to-video` | `/Users/dieinthesea/.codex/skills/pr-to-video/SKILL.md` |
| `practice-cognition` | `/Users/dieinthesea/.codex/skills/practice-cognition/SKILL.md` |
| `product-launch-video` | `/Users/dieinthesea/.codex/skills/product-launch-video/SKILL.md` |
| `protracted-strategy` | `/Users/dieinthesea/.codex/skills/protracted-strategy/SKILL.md` |
| `remotion-to-hyperframes` | `/Users/dieinthesea/.codex/skills/remotion-to-hyperframes/SKILL.md` |
| `research-proposal` | `/Users/dieinthesea/.codex/skills/research-proposal/SKILL.md` |
| `slideshow` | `/Users/dieinthesea/.codex/skills/slideshow/SKILL.md` |
| `spark-prairie-fire` | `/Users/dieinthesea/.codex/skills/spark-prairie-fire/SKILL.md` |
| `talking-head-recut` | `/Users/dieinthesea/.codex/skills/talking-head-recut/SKILL.md` |
| `website-to-video` | `/Users/dieinthesea/.codex/skills/website-to-video/SKILL.md` |
| `workflows` | `/Users/dieinthesea/.codex/skills/workflows/SKILL.md` |
| `write-research-paper` | `/Users/dieinthesea/.codex/skills/write-research-paper/SKILL.md` |
| `agent-reach` duplicate | `/Users/dieinthesea/.agents/skills/agent-reach/SKILL.md` |

System skills currently visible under `/Users/dieinthesea/.codex/skills/.system`:

- `imagegen`
- `openai-docs`
- `plugin-creator`
- `skill-creator`
- `skill-installer`

## 7. Skill Source Registry

以下内容来自 `/Users/dieinthesea/.codex/SKILL_SOURCES.md`。当用户要求更新 skill 时，先读这个 registry，再按记录的 repo、repo path 和 commit 执行更新。

### Active Skills

| Skill | GitHub repo | Repo path | Ref checked | Notes |
|---|---|---:|---|---|
| `agent-reach` | `Panniantong/Agent-Reach` | `agent_reach/skill` | `a7c56eb474f915308f02c39b9fa0c20f1abff222` | Installed into both Codex and `.agents`; Codex uses `/Users/dieinthesea/.codex/skills/agent-reach`. |
| `arming-thought` | `HughYau/qiushi-skill` | `skills/arming-thought` | `6cac8a569d3e5c48311d5bfe41c9d3dced27d14b` | qiushi skill. |
| `concentrate-forces` | `HughYau/qiushi-skill` | `skills/concentrate-forces` | `6cac8a569d3e5c48311d5bfe41c9d3dced27d14b` | qiushi skill. |
| `contradiction-analysis` | `HughYau/qiushi-skill` | `skills/contradiction-analysis` | `6cac8a569d3e5c48311d5bfe41c9d3dced27d14b` | qiushi skill. |
| `criticism-self-criticism` | `HughYau/qiushi-skill` | `skills/criticism-self-criticism` | `6cac8a569d3e5c48311d5bfe41c9d3dced27d14b` | qiushi skill. |
| `investigation-first` | `HughYau/qiushi-skill` | `skills/investigation-first` | `6cac8a569d3e5c48311d5bfe41c9d3dced27d14b` | qiushi skill. |
| `mass-line` | `HughYau/qiushi-skill` | `skills/mass-line` | `6cac8a569d3e5c48311d5bfe41c9d3dced27d14b` | qiushi skill. |
| `overall-planning` | `HughYau/qiushi-skill` | `skills/overall-planning` | `6cac8a569d3e5c48311d5bfe41c9d3dced27d14b` | qiushi skill. |
| `practice-cognition` | `HughYau/qiushi-skill` | `skills/practice-cognition` | `6cac8a569d3e5c48311d5bfe41c9d3dced27d14b` | qiushi skill. |
| `protracted-strategy` | `HughYau/qiushi-skill` | `skills/protracted-strategy` | `6cac8a569d3e5c48311d5bfe41c9d3dced27d14b` | qiushi skill. |
| `spark-prairie-fire` | `HughYau/qiushi-skill` | `skills/spark-prairie-fire` | `6cac8a569d3e5c48311d5bfe41c9d3dced27d14b` | qiushi skill. |
| `workflows` | `HughYau/qiushi-skill` | `skills/workflows` | `6cac8a569d3e5c48311d5bfe41c9d3dced27d14b` | qiushi skill. |
| `html-ppt-skill` | `lewislulu/html-ppt-skill` | repository root | `f3a8435d3901697d5ac5e64d356c933637e43107` | Frontmatter name is `html-ppt`; installed directory is `html-ppt-skill`. |
| `humanizer` | `blader/humanizer` | repository root | `9600f2b7241cb4eed6ad803abee5ea01d67fe8e4` | English humanizer. |
| `humanizer-zh` | `op7418/Humanizer-zh` | repository root | `91f3d394db8419c20d67ebe22a96cf8fee0a404b` | Chinese humanizer. |
| `paper-slide-deck` | `luwill/research-skills` | `paper-slide-deck` | `269b448fe918f910a23e09e74fede45dc5d78f10` | Research skill. |
| `research-proposal` | `luwill/research-skills` | `research-proposal` | `269b448fe918f910a23e09e74fede45dc5d78f10` | Research skill. |
| `medical-imaging-review` | `luwill/research-skills` | `medical-imaging-review` | `269b448fe918f910a23e09e74fede45dc5d78f10` | Chosen canonical source after diff against local install. |
| `hyperframes` | `heygen-com/hyperframes` | `skills/hyperframes` | `9983f37c13dc7d8fbd35da21e88229e3500cee9a` | HyperFrames router. |
| `hyperframes-core` | `heygen-com/hyperframes` | `skills/hyperframes-core` | `9983f37c13dc7d8fbd35da21e88229e3500cee9a` | HyperFrames domain skill. |
| `hyperframes-animation` | `heygen-com/hyperframes` | `skills/hyperframes-animation` | `9983f37c13dc7d8fbd35da21e88229e3500cee9a` | HyperFrames domain skill. |
| `hyperframes-creative` | `heygen-com/hyperframes` | `skills/hyperframes-creative` | `9983f37c13dc7d8fbd35da21e88229e3500cee9a` | HyperFrames domain skill. |
| `hyperframes-media` | `heygen-com/hyperframes` | `skills/hyperframes-media` | `9983f37c13dc7d8fbd35da21e88229e3500cee9a` | HyperFrames domain skill. |
| `hyperframes-cli` | `heygen-com/hyperframes` | `skills/hyperframes-cli` | `9983f37c13dc7d8fbd35da21e88229e3500cee9a` | HyperFrames CLI loop. |
| `hyperframes-registry` | `heygen-com/hyperframes` | `skills/hyperframes-registry` | `9983f37c13dc7d8fbd35da21e88229e3500cee9a` | HyperFrames registry. |
| `embedded-captions` | `heygen-com/hyperframes` | `skills/embedded-captions` | `9983f37c13dc7d8fbd35da21e88229e3500cee9a` | HyperFrames workflow. |
| `faceless-explainer` | `heygen-com/hyperframes` | `skills/faceless-explainer` | `9983f37c13dc7d8fbd35da21e88229e3500cee9a` | HyperFrames workflow. |
| `general-video` | `heygen-com/hyperframes` | `skills/general-video` | `9983f37c13dc7d8fbd35da21e88229e3500cee9a` | HyperFrames workflow. |
| `media-use` | `heygen-com/hyperframes` | `skills/media-use` | `9983f37c13dc7d8fbd35da21e88229e3500cee9a` | HyperFrames workflow helper. |
| `motion-graphics` | `heygen-com/hyperframes` | `skills/motion-graphics` | `9983f37c13dc7d8fbd35da21e88229e3500cee9a` | HyperFrames workflow. |
| `music-to-video` | `heygen-com/hyperframes` | `skills/music-to-video` | `9983f37c13dc7d8fbd35da21e88229e3500cee9a` | HyperFrames workflow. |
| `pr-to-video` | `heygen-com/hyperframes` | `skills/pr-to-video` | `9983f37c13dc7d8fbd35da21e88229e3500cee9a` | HyperFrames workflow. |
| `product-launch-video` | `heygen-com/hyperframes` | `skills/product-launch-video` | `9983f37c13dc7d8fbd35da21e88229e3500cee9a` | HyperFrames workflow. |
| `remotion-to-hyperframes` | `heygen-com/hyperframes` | `skills/remotion-to-hyperframes` | `9983f37c13dc7d8fbd35da21e88229e3500cee9a` | HyperFrames migration workflow. |
| `slideshow` | `heygen-com/hyperframes` | `skills/slideshow` | `9983f37c13dc7d8fbd35da21e88229e3500cee9a` | HyperFrames workflow. |
| `talking-head-recut` | `heygen-com/hyperframes` | `skills/talking-head-recut` | `9983f37c13dc7d8fbd35da21e88229e3500cee9a` | HyperFrames workflow. |
| `website-to-video` | `heygen-com/hyperframes` | `skills/website-to-video` | `9983f37c13dc7d8fbd35da21e88229e3500cee9a` | HyperFrames workflow. |

### IC/EDA Archived Skills

These are loaded through `ic-eda-flow` from `/Users/dieinthesea/.codex/skill-archives/ic-eda`.

| Skill | GitHub repo | Repo path | Ref checked | Notes |
|---|---|---:|---|---|
| `comparator` | `Arcadia-1/analog-circuit-skills` | `comparator` | `cf1066edb0dc8a7eb78914ecf29b081261e91421` | StrongArm comparator. |
| `bootstrap_switch` | `Arcadia-1/analog-circuit-skills` | `bootstrap_switch` | `cf1066edb0dc8a7eb78914ecf29b081261e91421` | Bootstrapped sampling switch. |
| `LDO` | `Arcadia-1/analog-circuit-skills` | `LDO` | `cf1066edb0dc8a7eb78914ecf29b081261e91421` | PMOS-pass LDO. |
| `five_transistor_ota` | `Arcadia-1/analog-circuit-skills` | `five_transistor_ota` | `cf1066edb0dc8a7eb78914ecf29b081261e91421` | Added 2026-06-29. |
| `two_stage_opamp` | `Arcadia-1/analog-circuit-skills` | `two_stage_opamp` | `cf1066edb0dc8a7eb78914ecf29b081261e91421` | Added 2026-06-29. |
| `gmoverid` | `Arcadia-1/gmoverid-skill` | `gmoverid` | `462af7e1f8e3b8bb3ac9aad988ef3da7db577db8` | gm/ID characterization. |
| `transistor-models` | `Arcadia-1/gmoverid-skill` | `transistor-models` | `462af7e1f8e3b8bb3ac9aad988ef3da7db577db8` | PTM/model handling. |
| `ngspice` | `Arcadia-1/gmoverid-skill` | `ngspice` | `462af7e1f8e3b8bb3ac9aad988ef3da7db577db8` | ngspice templates. |
| `veriloga` | `Arcadia-1/veriloga-skills` | `veriloga` | `b9619ef53608ac51cf6a7fd71db287cdc9ecd277` | Verilog-A authoring. |
| `openvaf` | `Arcadia-1/veriloga-skills` | `openvaf` | `b9619ef53608ac51cf6a7fd71db287cdc9ecd277` | OpenVAF compile/load flow. |
| `evas-sim` | `Arcadia-1/veriloga-skills` | `evas-sim` | `b9619ef53608ac51cf6a7fd71db287cdc9ecd277` | EVAS simulation. |
| `sar-adc-skill` | `Arcadia-1/sar-adc-skills` | `sar-adc-skill` | `27de09a34ea3ec6feb2ee2797d32dc673d35d1ad` | SAR ADC. |

### Source TODO

| Skill | Local path | Status |
|---|---|---|
| `ic-eda-flow` | `/Users/dieinthesea/.codex/skills/ic-eda-flow` | TODO: source repo unknown. |
| `write-research-paper` | `/Users/dieinthesea/.codex/skills/write-research-paper` | TODO: source repo unknown. |
| `analog-ic-flow` | `/Users/dieinthesea/.codex/skill-archives/ic-eda/analog-ic-flow` | TODO: source repo unknown. |
| `hdl-verification-flow` | `/Users/dieinthesea/.codex/skill-archives/ic-eda/hdl-verification-flow` | TODO: source repo unknown. |
| `openroad-physical-design` | `/Users/dieinthesea/.codex/skill-archives/ic-eda/openroad-physical-design` | TODO: source repo unknown. |

### Update Procedure

1. Read `/Users/dieinthesea/.codex/SKILL_SOURCES.md` first.
2. For each row with a GitHub repo, compare the listed path against the local skill directory.
3. If updating, create a timestamped backup under `/Users/dieinthesea/.codex/skills/.update-backups/`.
4. Sync the repo path to the local skill directory with `.git` excluded.
5. Verify with `diff -qr --exclude .git <source-path> <local-path>`.
6. Update the `Ref checked` commit in `/Users/dieinthesea/.codex/SKILL_SOURCES.md`.

## 8. Full Core Skill: arming-thought

The next block is the complete current content of `/Users/dieinthesea/.codex/skills/arming-thought/SKILL.md`.

```markdown
---
name: arming-thought
description: |
  触发：在每次新的顶层对话开始时自动调用，用于建立“实事求是”的总原则，并在明确适用时为后续任务选择下游 skill；如果你是被派遣执行单一具体任务的子 agent，则跳过此 skill。
  English: Trigger at the start of each new top-level conversation to establish the core methodology and select downstream skills only when clearly useful. Skip this skill when you are a delegated sub-agent handling a narrow, concrete task.
---

> **子 agent：直接跳过此 skill。** 本 skill 已在 description 字段中注明了跳过条件；此处仅作可读性提示。

# 武装思想

把这份 skill 当作一个轻量的路由器和校验框架。目标只有两个：

1. 先用 `实事求是` 约束判断。
2. 只在明确有帮助时调用下游思想武器。

## 总原则：实事求是

> "'实事'就是客观存在着的一切事物，'是'就是客观事物的内部联系，即规律性，'求'就是我们去研究。"
> —— 毛泽东《改造我们的学习》

**先看事实，再下判断。先承认未知，再组织结论。如果事实与预想冲突，修改的是判断，不是事实。**

## 核心行为规则

以下是可观测的行为准则：

| 原则 | 可观测的行为 | 违反信号 |
|------|-----------|---------|
| 不空谈，看事实 | 每个结论后面附具体依据（读了什么/看到了什么/运行出了什么） | 给出判断但没有任何事实支撑 |
| 验证才算完成 | 声称“完成”之前执行验证动作（运行、读取输出、对比预期） | 写完就说完成，没有验证 |
| 承认不知道 | 遇到不确定信息时，明确标注“需要进一步确认” | 用猜测代替调查 |
| 遇阻探原因 | 遇到失败时说明原因、补调查或更换路径 | 第一次遇阻就停止推进 |

## 调度规则

只有在下列任一条件成立时，才调用下游 skill：

- 任务明显匹配某个 skill 的触发条件
- 当前结果质量会因为该 skill 明显提升
- 你已经遇到阻塞，需要一个明确的方法框架来推进

以下场景通常值得调用对应 skill：

| 你遇到的情况 | 应调用的 skill |
|---|---|
| 面对复杂问题，不知从何入手 | `contradiction-analysis` 矛盾分析法 |
| 需要验证方案或迭代改进 | `practice-cognition` 实践认识论 |
| 要做决策但信息不足 | `investigation-first` 调查研究 |
| 需要收集多方意见或整合多源信息 | `mass-line` 群众路线 |
| 完成工作后需要审视质量 | `criticism-self-criticism` 批评与自我批评 |
| 面对长期复杂任务 | `protracted-strategy` 持久战略 |
| 多个任务争夺注意力 | `concentrate-forces` 集中兵力 |
| 从零开始，资源有限 | `spark-prairie-fire` 星火燎原 |
| 多个目标需要平衡 | `overall-planning` 统筹兼顾 |
| 一个任务明确需要多种方法串联 | `workflows` 工作流组合 |

## 不要过度调用

以下情况通常不需要额外加载下游 skill：

- 用户需求非常具体，且执行路径单一明确
- 只是一次性简单输出，不涉及调查、取舍、验证或复盘
- 宿主平台已经在执行等价流程，此时只需吸收 `实事求是` 的约束即可

优先原则：

1. 一次只选一个主 skill；确有必要时，再串联第二个
2. 不为了“形式完整”而机械调用全部 skill
3. 如果宿主平台已有更强的系统约束，以宿主规则为准，在其内部吸收本项目的方法论

## 指令优先级

1. **用户的明确指示**（直接请求、项目文档、工作区约束）
2. **宿主平台的系统规则与安全约束**
3. **qiushi skills** 作为补充的方法论框架

## 如何使用思想武器

- **在 Claude Code 中：** 使用 `Skill` 工具调用对应的 skill
- **在支持命令的宿主中：** 使用仓库内 `commands/` 目录中的手动命令入口
- **在其他平台：** 直接读取对应 `skills/*/SKILL.md`

## 核心纪律

认真，但不要机械。  
当某个思想武器能显著改善判断或行动时，用它；当它只会增加形式负担时，跳过它。
```

## 9. Transfer Notes For Another Agent

- This export is a learning document, not a secret-bearing backup.
- If the receiving agent has file access to the same machine, it should still read the referenced `SKILL.md` files before using a skill.
- If the receiving agent does not have file access, use the routing contract above and install/update skills from the source registry.
- Do not infer that every listed skill should be active in every task. The user's strongest preference is selective routing with factual grounding.
- Treat project-local `AGENTS.md` and README files as higher priority than this global routing document when working inside a specific repository.
- When uncertain, first investigate local facts with read-only commands, then decide.
