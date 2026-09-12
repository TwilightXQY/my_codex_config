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

全局 Python/Conda 环境策略：
- 在运行任何 Python 相关命令之前（包括 `python`/`python3`、`pip`、`pytest`、notebook、Python 脚本、依赖检查或安装），先确定当前项目应使用的 Conda 环境；不要因为 `python` 或 `python3` 在 `PATH` 中可用就直接使用系统 Python。
- 先读取项目中的明确线索，如当前项目的 `AGENTS.md`、`README`、`environment.yml`、`conda-lock.yml`、`pyproject.toml`、`requirements*.txt`、`.python-version`、脚本 shebang 和启动命令。用户或项目已明确指定 Conda 环境/环境内解释器时优先遵循，但仍要确认它存在且可用。如果只有项目文档指定了非 Conda 解释器，而用户没有明确要求使用它，则报告该冲突并等待用户决定，不得借此跳过 Conda 检查。
- 发现 Conda 时，依次检查当前 shell 可见的 `conda`、`CONDA_EXE` 以及本机常见 Miniconda/Anaconda 安装路径（本机已知 Miniconda 路径为 `/opt/homebrew/Caskroom/miniconda/base`）；使用 `conda env list --json` 或等价命令枚举本地环境。
- 按以下证据选择候选环境：项目文档/配置的明确指定；环境名与仓库名或当前项目的相关性；环境路径与项目的关联；Python 版本与关键依赖是否匹配。不要只因为 `base` 存在就默认选它。
- 对候选环境只做非破坏性验证，例如通过 `conda run -n <env> python -V` 或 `conda run -p <prefix> ...` 检查 Python 版本并尝试导入项目关键依赖。选定一个明确匹配的环境后，首次执行前简短说明环境名/路径及选择依据，并始终使用 `conda run -n/-p` 或该环境的绝对路径解释器，不依赖交互式 `conda activate`。
- 如果找不到 Conda，或没有唯一且足以满足项目的环境（包括存在多个无法判定的候选、Python 版本不匹配、或关键依赖缺失），明确报告“缺失适合当前项目的 Conda 环境”，列出已发现的候选环境、判定依据和确切缺口，然后在当前回合停止执行并等待用户选择：（1）指定一个现有环境并授权安装缺失依赖；或（2）新建环境（同时给出建议的环境名、Python 版本和创建依据）。
- 在用户做出上述选择并明确授权前，不得自行向任何环境安装/升级/删除包，不得创建、删除或修改 Conda 环境，也不得退回使用系统 Python 继续任务。

全局 PDF 工具偏好：
- 遇到需要读取 PDF 信息或文本内容时，默认使用 conda 的 base 环境；优先直接调用 `/opt/homebrew/Caskroom/miniconda/base/bin/pdfinfo` 和 `/opt/homebrew/Caskroom/miniconda/base/bin/pdftotext`，或先激活 `base` 后再运行对应命令。该特例只适用于上述 PDF CLI 工具；如需运行 Python PDF 脚本或库，仍遵循“全局 Python/Conda 环境策略”。

全局 Skill 更新来源：
- 当用户要求“更新 skill / 更新所有 skill / 检查 skill 更新”时，先读取 `/Users/dieinthesea/.codex/SKILL_SOURCES.md`，并按其中记录的 GitHub 仓库、仓库内路径、当前 commit 和更新步骤执行；不要重新做繁杂的外部搜索，除非该文档明确标记来源未知或用户提供了新的仓库路径。

IEEE 全局路由：
- 遇到 IEEE、IEEE Xplore、IEEE SA、ANSI、IEC/ISO 对照、论文检索、标准检索、文献元数据、引用导出、PDF 下载、结果解析、期刊/会议浏览、翻页或排序任务时，优先调用 [$ieee-researcher](/Users/dieinthesea/.codex/skills/ieee-researcher/SKILL.md)。
- 遇到 IEEE 论文、投稿稿件、技术报告或相关材料的撰写、编辑、审阅、修改、润色、结构调整或引用核查时，先按文档操作选择对应的文档/写作工具，再由 `$ieee-researcher` 路由到需要的 IEEE 子 skill；不要把检索 skill 当成全文编辑器。
- `$ieee-researcher` 使用 `/Users/dieinthesea/.codex/skill-archives/ieee/` 中的归档子 skill：`ieee-search`（关键词检索）、`ieee-advanced-search`（作者/期刊/年份/DOI/布尔检索）、`ieee-standards-search`（IEEE/ANSI 标准及 IEC/ISO 对照）、`ieee-journal-browse`（期刊/会议/专题浏览）、`ieee-paper-detail`（论文详情）、`ieee-parse-results`（当前结果解析）、`ieee-navigate-pages`（翻页/排序）、`ieee-export`（引用导出/Zotero）、`ieee-download`（可访问 PDF 下载）。

默认行为：
- 仅把 [$arming-thought](/Users/dieinthesea/.codex/skills/arming-thought/SKILL.md) 作为总入口默认生效。
- 只有在任务明确匹配时，才按需加载其他 qiushi skills。
- 一次优先只选一个主 skill；确有必要时，再串联第二个。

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
