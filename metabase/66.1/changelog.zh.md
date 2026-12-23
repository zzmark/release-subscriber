# Metabase 66.1

[官方更新日志](https://www.metabase.com/changelog/66#metabase-661)

## 本版有哪些更新？ | 66.1

Metabase v66 新增 Motherduck 驱动、嵌入式数据应用、远程同步 worktree、增强的 Metabot 能力、新的认证选项、更多可视化配置（现在可以隐藏图例了！）等诸多更新！

- [破坏性变更](https://www.metabase.com/changelog/66#breaking-changes--661)
- [AI 更新](https://www.metabase.com/changelog/66#ai-updates--661)
- [嵌入式分析更新](https://www.metabase.com/changelog/66#embedded-analytics-updates--661)
- [新功能](https://www.metabase.com/changelog/66#new-features--661)
- [重要界面变更](https://www.metabase.com/changelog/66#notable-ui-changes--661)
- [改进](https://www.metabase.com/changelog/66#enhancements--661)
- [错误修复](https://www.metabase.com/changelog/66#bug-fixes--661)

## 升级 | 66.1

### Metabase 开源版 | 66.1

- Docker 镜像：[`metabase/metabase:v0.66.1.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.66.1.x/metabase.jar)

### Metabase 商业版 | 66.1

- Docker 镜像：[`metabase/metabase-enterprise:v1.66.1.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.66.1.x/metabase.jar)

## 破坏性变更 | 66.1

- 从 v66 起，**Embedding SDK 不再支持 React 18**。请将应用升级至 React 19.2+，或继续使用 Metabase LTS 64 版本。
- **Agent API 在 v66 中已禁用并弃用**，并将于 v67 中移除。
  - 在 v66 中，管理员仍可在**管理 > AI** 设置中临时重新启用 Agent API；该选项将在 v67 中移除。
  - 请改用 [Metabase 官方 MCP 服务器](https://www.metabase.com/docs/latest/ai/mcp)。
- **序列化与远程同步格式变更**
  - 移除 `created_at` 及其他若干实例特定时间戳；`serdes/meta` 现在仅保留模型条目，不再包含其他属性；`visibility_type` 替换为 `data_layer`
  - 如果工作流中使用了远程同步或序列化，升级后首次导出将产生一次性差异。
- 已移除 `collection_preview` 参数。
  - `POST /api/card/:id/query` 不再将 `collection_preview: true` 视为剥离指标已保存分组（breakout）的请求。
  - 问题卡片（Card）、集合条目及仪表板条目的 API 不再返回 `collection_preview`。
  - 序列化导出不再包含 `collection_preview`。
- GET /api/card/:id 不再支持 `legacy-mbql` 选项；携带 `legacy-mbql=true` 的请求仍可成功，但始终以 MBQL 5 格式返回 `dataset_query`。请更新预期使用旧版 `dataset_query` 格式的 API 客户端。 [#87751](https://github.com/metabase/metabase/pull/87751)
- `/api/transform` 与 `/api/transform-job` 响应中的转换和转换任务现返回 `can_run` 而非 `can_execute`。请更新读取 `can_execute` 的 API 客户端。 [#89540](https://github.com/metabase/metabase/pull/89540)

## AI 更新 | 66.1

**Agent API 已禁用并弃用**

- 请改用 MCP 服务器

**Metabot 支持创建和编辑仪表板**。 [#68960](https://github.com/metabase/metabase/issues/68960)

- 支持添加、编辑、移动和移除图表、标题与链接，所有变更会立即保存。
- 支持操作仪表板筛选器和标签页
- 只需直接让 Metabot 创建仪表板即可开始使用。

**Metabot 提示词缓存（Prompt caching）**

- Metabot 现在会更频繁地复用缓存。此前 Metabot 在每轮对话开始时都会将完整历史记录写入缓存；现在则会直接从缓存读取历史记录。
- 这能带来更低成本和更快的响应速度，在长对话中尤为明显
- Metabot 写入缓存的 Token 数量减少至不到原来的一半，单次运行成本降低约 15%。
- 在 Amazon Bedrock 上，Metabot 现在也会缓存对话历史。

**新增提供商与模型**

- 通用 OpenAI 兼容提供商。
  - Metabot 现可使用任何支持工具调用的 OpenAI Chat Completions API 兼容服务端（包括 Grok）。
  - 前往**管理 > AI**，选择“OpenAI 兼容 API（OpenAI-compatible API）”作为提供商。
- 新增模型：支持推理能力的 Claude Haiku 5.5（Anthropic、Azure、Bedrock 与 Google）、Gemini 3.8 Flash（Google 与 OpenRouter）以及 GLM-5.3-Flash（Z.AI 与 OpenRouter）。

**改进 Metabot 错误处理**

- 某一步骤失败时，Metabot 会尝试其他方式继续推进，而不再直接停止并提示“出错了”（Something went wrong）。
- 覆盖错误 SQL、缺失数据表、搜索失败等情况。
- 为缺失聚合、上下文已满、提供商中断、订阅错误等情况提供更清晰的错误提示。

更多 AI 更新

在 AI 审计对话页面新增 JSON 下载功能 [#87490](https://github.com/metabase/metabase/pull/87490)
SQL 编辑器中的 Metabot 现可查找并复用你的 SQL 片段，并能理解查询中的片段引用。 [#86016](https://github.com/metabase/metabase/pull/86016)
将 Metabot 的查询超时时间上限缩短至 90 秒 [#87828](https://github.com/metabase/metabase/pull/87828)
仅限 Curated 内容的 Metabot 现会在集合条目、最近访问、仪表板与筛选器连接中列出基于 Curated 内容构建的非 Curated 指标。 [#86664](https://github.com/metabase/metabase/pull/86664)
当字段值包含竖线或换行符时，Metabot 不再误读查询结果和术语表；搜索索引更新计数现包含每一个批次。 [#86873](https://github.com/metabase/metabase/pull/86873)
Metabot 每轮最多可执行 20 步（此前为 15 步），降低复杂请求提前中止的概率。 [#86898](https://github.com/metabase/metabase/pull/86898)
Metabot 可直接查看当前浏览的未保存查询构建器（notebook）问题中的列（含模型列、自定义列与连接列），无需额外询问即可直接使用。 [#86194](https://github.com/metabase/metabase/pull/86194)
当 Metabot 仅为读取问题结果而编写 SQL 查询时，不再打开 SQL 编辑器。 [#86474](https://github.com/metabase/metabase/pull/86474)
当 Metabot 编辑基于用户修改后的 SQL 查询所构建的图表时，会保留用户已编辑的 SQL [#86519](https://github.com/metabase/metabase/pull/86519)
当问题涉及两个数据库时，Metabot 会为每个数据库各执行一次查询作答 [#86652](https://github.com/metabase/metabase/pull/86652)
Metabot 不再将未保存的查询误称为已保存，且指向其查询和图表的链接现可正常打开。 [#86444](https://github.com/metabase/metabase/pull/86444)
当 Metabot 在同一步骤中编辑并运行查询时，执行编辑后的 SQL [#86281](https://github.com/metabase/metabase/pull/86281)
当请求分析屏幕中已有的表格或单数值结果时，Metabot 会直接基于当前查询结果作答，而不会重新构建查询 [#86279](https://github.com/metabase/metabase/pull/86279)
当需要合并来自两个数据库的数据时，Metabot 现在会直接说明无法在单次查询中完成跨库合并，而不再在查询构建器或 SQL 中尝试变通方案。 [#86121](https://github.com/metabase/metabase/pull/86121)
Metabot 可编辑模型编辑器中已打开的已保存模型的 SQL，并将修改以待接受或拒绝的建议形式展示。 [#86120](https://github.com/metabase/metabase/pull/86120)
对于存储数字的文本列，Metabot 现在会建议恰当的类型转换或 case 分桶，而不再退回到编写 SQL。 [#86192](https://github.com/metabase/metabase/pull/86192)
文档中的 Metabot 现可列出数据库并读取其中的表，因此无需通过 @ 提及数据库即可构建 SQL 图表与模型图表。 [#86118](https://github.com/metabase/metabase/pull/86118)
文档中的 Metabot 现可在未通过 @ 提及数据库时自行选择合适的数据库来构建 SQL 图表，而不再直接结束当前对话轮次。 [#85899](https://github.com/metabase/metabase/pull/85899)
禁止 Metabot 为 Metabase 内部数据库（Internal Metabase Database）编写 SQL [#86123](https://github.com/metabase/metabase/pull/86123)
在 Slack 中将失败的 Metabot 工具调用明确显示为失败状态 [#85130](https://github.com/metabase/metabase/pull/85130)
当某一查询失败时，Metabot 搜索会保留其余部分结果，并对空结果或截断结果作出说明。 [#85174](https://github.com/metabase/metabase/pull/85174)
MCP 仪表板响应现会显示参数的默认值 [#85801](https://github.com/metabase/metabase/pull/85801)
新增控制 Metabot 读取表与问题中数据的开关 [#76601](https://github.com/metabase/metabase/issues/76601)
仅在用户可见界面时对 Metabot 推理输出进行节流展示 [#84969](https://github.com/metabase/metabase/issues/84969)
Metabot 的 SQL 工具返回更清晰的语法报错，将多条 SQL 语句作为独立错误提示，并在需要时建议改写为标准 SQL。 [#85049](https://github.com/metabase/metabase/pull/85049)
避免在 MCP 错误信息中暴露 SQL 与堆栈跟踪 [#85087](https://github.com/metabase/metabase/pull/85087)
Metabot 在 CountIf、SumIf 与 DistinctIf 聚合中会将整日日期边界转换为时间范围，而不再直接拒绝 [#84853](https://github.com/metabase/metabase/pull/84853)
Metabot 在遇到未知查询 ID、图表 ID 或不支持的图表类型时可自动恢复处理 [#85091](https://github.com/metabase/metabase/pull/85091)
Metabot 在预警、仪表板订阅及 Slack 图表请求失败时会将其报告为错误并附带恢复指引 [#84857](https://github.com/metabase/metabase/pull/84857)
Metabot 为查询和指标生成的 X-ray 链接现可打开可用的仪表板，并对查询执行权限校验；未保存的 SQL 查询将被拒绝并给出明确错误提示。 [#84868](https://github.com/metabase/metabase/pull/84868)
当 Metabot 流式连接关闭时断开上游 LLM 连接 [#85023](https://github.com/metabase/metabase/pull/85023)
MCP 不再将应用数据库故障误报为查询错误，且不再泄漏原始数据库错误文本。 [#84904](https://github.com/metabase/metabase/pull/84904)
在 MCP 的校验错误中显示正确的子句位置 [#84962](https://github.com/metabase/metabase/pull/84962)
当浏览器标签页处于隐藏状态时停止对 Metabot 输出文本做节流展示 [#84859](https://github.com/metabase/metabase/pull/84859)
在 Metabot 返回 X-ray 链接前校验数据源权限 [#84624](https://github.com/metabase/metabase/pull/84624)
Metabot 现可按 ID 运行你有权限读取的任意已保存问题或模型，而不局限于当前正在查看的对象。 [#84582](https://github.com/metabase/metabase/pull/84582)
Metabot 可构建查询构建器（notebook）查询以读取数值，而无需向用户展示图表。 [#84477](https://github.com/metabase/metabase/pull/84477)
在取消或超时后立即终止 Metabot 发起的查询 [#84360](https://github.com/metabase/metabase/pull/84360)
当对话超出模型上下文窗口时，Metabot 会显示“已满”提示及“新建对话”按钮，而不再反复报错。 [#83989](https://github.com/metabase/metabase/pull/83989)
防止行内 SQL 提示框重新抛出生成错误 [#84395](https://github.com/metabase/metabase/pull/84395)
Metabot 生成 SQL 期间，行内 SQL 提示框会显示“正在处理……”指示器。 [#84385](https://github.com/metabase/metabase/pull/84385)
当问题无法在查询构建器中构建时，Metabot 会执行自己编写的 SQL [#83623](https://github.com/metabase/metabase/pull/83623)
Metabot 可运行其构建的查询并读取结果 [#83413](https://github.com/metabase/metabase/pull/83413)
允许用户在 Slack 中断开其 Slack 账号与 Metabot 的关联 [#83918](https://github.com/metabase/metabase/pull/83918)
经典版 Copilot Studio Agent 现可向 MCP 服务器发送结构化查询并查看数值结果。 [#89381](https://github.com/metabase/metabase/pull/89381)

## 嵌入式分析更新 | 66.1

**现要求使用 React 19.2+**

- Metabase v66 不再支持基于 React 18 的应用。请将应用升级至 React 19.2+，或继续使用 Metabase LTS 64 版本。

**嵌入式数据应用**（仅限 Pro/Enterprise）

- v65 新增的数据应用（Data app）现可通过模块化嵌入配合 SSO 认证进行嵌入。
- 新增 `DataApp` 和 `metabase-data-app` 组件，以及嵌入配置向导中的新选项
- 可为租户权限组授予数据应用的访问权限
- 使用 `initialPath` 与 `onPathChange` 使宿主应用的 URL 与数据应用内部的页面导航保持同步。
- 前往**嵌入中心 > 新建嵌入**并选择**数据应用**。

**模块化嵌入数据选择器支持指标与语义层**（仅限 Pro/Enterprise）

- 嵌入式问题中的数据选择器现已支持指标，并可限制仅显示语义层内容
- 可使用 `entityTypes={["semantic-layer"]}` 或添加 `metric` 实体类型。

**允许公开访问与访客访问使用路由数据库** [#73899](https://github.com/metabase/metabase/issues/73899) [#76242](https://github.com/metabase/metabase/issues/76242)（仅限 Pro/Enterprise）

- 使用数据库路由时，管理员现可在主数据库连接上启用“允许匿名访问”（Allow anonymous access）
- 启用数据库路由后，该选项允许访客嵌入、公开嵌入以及公开链接的查看者访问主路由数据库上的数据。此前在启用数据库路由时，访客嵌入会静默使用主数据库，而公开链接和公开嵌入则会失败。
- 前往**管理 > 数据库**配置数据库路由连接。

**为点击行为打开的仪表板提供受控参数** [#78556](https://github.com/metabase/metabase/issues/78556)（仅限 Pro/Enterprise）

- 模块化嵌入仪表板组件现可控制用户通过点击行为打开的仪表板与 SQL 问题的筛选器
- 使用 `navigatedEntityParameters` 与 `onNavigatedEntityParametersChange`

**更多更新**

- 支持按实体 ID 浏览至仪表板标签页和仪表板卡片 [#84851](https://github.com/metabase/metabase/pull/84851)
- 在渲染 metabase-browser 前等待 SDK 登录完成 [#84866](https://github.com/metabase/metabase/pull/84866)
- 在 Embedding React SDK 中新增用于配置自定义可视化宿主页（donor iframe）URL 的 prop [#79703](https://github.com/metabase/metabase/issues/79703)

## 新功能 | 66.1

**Motherduck 驱动**

- 支持将 Metabase 连接至云端 Motherduck 实例。
- 注意：这并非通用 DuckDB 驱动，必须连接 Motherduck 实例。
- 目前 Motherduck 暂不支持数据操作（Action）、数据编辑与模型持久化，但支持 CSV 上传和转换。
- 前往**管理 > 数据库**添加新连接。

**动态目标值与范围** [#6514](https://github.com/metabase/metabase/issues/6514)

- 支持将另一个问题中的列用作仪表图（gauge）或数值图的目标值或范围值。
- 支持用于基于目标线的预警。
- 使用时，创建图表后在图表的**显示**设置中启用目标线，然后点击“目标值”字段中的**六边形**图标即可。

**更多可视化设置**

- 支持配置图表图例位置 [#8437](https://github.com/metabase/metabase/issues/8437)
- 支持为表格启用隔行底纹 [#13385](https://github.com/metabase/metabase/issues/13385)
- 支持为趋势线选择颜色和样式
- 在条形图（row chart）的提示框中支持更多指标
- 支持时长格式化 [#8875](https://github.com/metabase/metabase/issues/8875)

**全新“汇总”侧栏与透视表构建器**

- 查看图表时为**汇总**功能提供全新交互体验
- 无需打开查询构建器即可添加自定义汇总公式
- 支持使用 AI 生成公式
- 支持从经典的汇总/分组构建器切换为类似电子表格的行/列/值透视表构建器
- 使用时，打开一张表并点击顶部的**汇总**，输入“=”即可编写公式，或直接输入提示词以使用 AI。

**Git 集成支持 Worktree**（Pro/Enterprise）

- 为 Metabase 引入 Git worktree 支持。
- 管理员现可在共享的 Metabase 实例中于不同分支上各自开发内容。
- 此前所选分支是整个实例的全局状态；现在多人还可在同一个 worktree 中协作。
- 前往 **Data Studio > Worktrees** 创建并检出 worktree。

**Git 同步内容默认视为官方内容**（Pro/Enterprise）

- 从 Git 同步的内容现视为官方内容：它会显示在侧栏的**官方集合**区域中，且搜索与 Metabot 均会将其视为 Curated 内容。
- 启用 Git 集成后，无法再将新集合设为官方集合或验证条目。如果此前已使用官方集合或验证功能，升级后 Metabase 会保留其原有状态并继续正常工作。
- 前往 **Git 集成 > 高级**并使用**将已同步内容标记为官方**（Mark synced content as official）开关。

**实例健康检查**（Pro/Enterprise）

- 自动检查自托管实例的安全最佳实践合规情况。
- 检查项包括是否处于受支持版本、2FA、加密配置等。
- Metabase 会在**管理 > 安全中心 > 健康检查**中展示未通过的检查项。

**更多数据库功能**

- Oracle 支持数据库路由（Pro/Enterprise）
- MongoDB 支持透视表（需设置 `MB_USE_NATIVE_PIVOT_TABLES=true`） [#15008](https://github.com/metabase/metabase/issues/15008)

**更多数据库认证选项**

- BigQuery 支持应用默认凭据（Application Default Credentials）
- AWS Redshift 支持 IAM 认证 [#66466](https://github.com/metabase/metabase/issues/66466)
- Databricks 支持基于 HTTP 的工作负载身份联合（WIF）
- AWS 与 Azure 支持基于文件的工作负载身份联合（WIF）
- Databricks WIF 支持通用 OIDC 令牌（文件方式）
- Snowflake 支持外部 OAuth（External OAuth）

## 重要界面变更 | 66.1

- 我们持续更新 UI 组件：你会看到新的配色、按钮与开关外观以及更新后的图标等视觉调整。
- 图表视图中推出全新的“汇总”侧栏
- 默认图例位置现调整为底部（同时现已支持手动调整图例位置）
- 趋势线默认改为实线而非虚线（同时现已支持自定义线条样式）
- 原“样式”下拉菜单（常规、百分比、科学计数法、货币）现改为“格式”（Format）控件，按钮上直接展示示例值
- 主导航侧栏将保持展开状态，直到手动切换关闭
- 管理后台中的数据库列表现改为卡片网格布局
- 信息面板改用单列滚动布局替代标签页
- “远程同步”（Remote sync）已更名为“Git 集成”（Git integration）。其设置项由 `remote-sync-*` 更名为 `git-sync-*`（例如 `MB_GIT_SYNC_URL`），旧名称仍可兼容使用。

## 改进 | 66.1

- 支持在仪表板上折叠筛选器 [#50157](https://github.com/metabase/metabase/pull/50157)
- 横向条形图可视化支持交互式“其他”分组 [#57035](https://github.com/metabase/metabase/issues/57035)
- 更新横向条形图，改进刻度、标签颜色、图例行为与工具提示指标
- 数据应用支持从隔离源（isolated origin）加载
- 数据应用新增对百分位数（percentile）的支持
- 支持将 ClickHouse JSON 列展开为嵌套字段列
- 同步 Postgres 物化视图的字段描述
- 在查询备注（query remarks）中包含扩展信息
- 从 BigQuery 同步表和列描述
- 将查询构建器的多阶段查询编译为 CTE 而非子查询
- 不含任何转换的内置转换作业默认处于未启用状态，且序列化导入/导出不再更改转换作业的启用状态。
- 支持 Starburst/Trino 的 `number` 类型
- 在搜索中显示使用分析集合内的问题
- 词汇表支持搜索、排序与行内编辑
- 读写模式下的 Git 同步支持分支保护
- 支持从服务器目录（而非 Git 仓库）进行 Git 同步

更多改进……
管理 | 66.1

为设置管理员（Settings Managers）设置允许访问的设置页面白名单 [#83775](https://github.com/metabase/metabase/pull/83775)
使权限集能够正确求交集 [#87860](https://github.com/metabase/metabase/pull/87860)
在一个 Metabase 实例上修改的设置现可同步至共享同一应用数据库的其他实例，避免配置保持陈旧状态。 [#87699](https://github.com/metabase/metabase/pull/87699)
存在未确认的安全公告时，始终向管理员显示应用内横幅提示 [#86771](https://github.com/metabase/metabase/issues/86771)
MCP CORS 客户端名称现忽略大小写和空格，接受将“vscode”和“cursor”映射为“cursor-vscode”，并拒绝未知值 [#87632](https://github.com/metabase/metabase/pull/87632)
逗号分隔的设置项现会裁剪首尾空格并移除空白条目，保存格式错误或多行值时返回 400 错误。 [#87640](https://github.com/metabase/metabase/pull/87640)
在云迁移期间强制启用只读模式 [#85447](https://github.com/metabase/metabase/pull/85447)
在只读实例上，远程同步设置以卡片形式展示并提供“立即拉取变更”按钮，应用栏会显示分支名称及推送/拉取菜单。 [#86705](https://github.com/metabase/metabase/pull/86705)
当没有已启用的作业运行某转换的标签时，在该转换的标签上显示提示说明，并提供前往作业页面的链接。 [#85731](https://github.com/metabase/metabase/pull/85731)
管理员无法再重置或修改通过 SSO 登录的用户的密码 [#84940](https://github.com/metabase/metabase/pull/84940)
使用自定义 SMTP 服务器的托管实例现视为已完成邮件配置，从而可以正常发送订阅；未配置邮件时，邮件测试端点会返回错误。 [#84449](https://github.com/metabase/metabase/pull/84449)
在受邀加入通知和密码重置邮件的 mailto 链接中，包含 ?、# 或 % 的电子邮箱地址现可正确编码。 [#84388](https://github.com/metabase/metabase/pull/84388)
新建 Git 同步配置默认采用只读模式；当首次拉取将覆盖现有内容时会显示警告，且保存设置不再自动创建 Library [#90021](https://github.com/metabase/metabase/pull/90021)
防止配置向导覆盖其他权限组的数据沙箱 [#87999](https://github.com/metabase/metabase/pull/87999)
允许非管理员权限组通过应用权限访问安全中心 [#88163](https://github.com/metabase/metabase/issues/88163)
为数据库连接参数提供运维允许列表（Operator allowlist） [#89449](https://github.com/metabase/metabase/pull/89449)
隐式数据操作（Action，包括创建、更新和删除行）各自拥有独立的审计哈希和 Query 记录，不再按数据库共用一条。 [#89119](https://github.com/metabase/metabase/pull/89119)
在 Monitor 的数据应用日志中新增权限组和租户筛选器 [#88619](https://github.com/metabase/metabase/pull/88619)

数据库 | 66.1

对于支持嵌套字段的数据库驱动，合并同步不含嵌套字段的表 [#88126](https://github.com/metabase/metabase/pull/88126)
使用 ORDER BY (id) 声明的 ClickHouse 表（包括带引号且含逗号的名称以及表达式键）现可正确同步主键。 [#87848](https://github.com/metabase/metabase/pull/87848)
修复在某个转换正在运行并写入转换记录时删除该转换导致 Postgres 死锁的问题。 [#86736](https://github.com/metabase/metabase/pull/86736)
Pro 和 Enterprise 版本无需购买高级转换（Advanced Transforms）附加组件即可使用可写连接（Writable Connection） [#88848](https://github.com/metabase/metabase/pull/88848)

性能优化 | 66.1

加快内置字体加载速度：每种字体拆分为拉丁与非拉丁分块，页面仅下载实际渲染所需的字形范围。 [#82875](https://github.com/metabase/metabase/pull/82875)
权限检查仅加载所需的卡片列，从而加快语义搜索速度。 [#86985](https://github.com/metabase/metabase/pull/86985)
批量删除大量卡片时执行的数据库语句大幅减少，因为搜索不再为卡片修订、审核记录或按主键删除生成冗余快照。 [#82640](https://github.com/metabase/metabase/pull/82640)
优化更新探索（Explorations）摘要时的权限检查性能 [#85167](https://github.com/metabase/metabase/pull/85167)
透视表改为仅在点击单元格时才计算单元格点击下钻元数据，大幅降低浏览器内存占用并加快打开速度。 [#83055](https://github.com/metabase/metabase/pull/83055)
配置了 TTL 缓存策略的透视表卡片现可正确命中并使用缓存结果。 [#84718](https://github.com/metabase/metabase/pull/84718)
每次查询执行时仅编译各被引用卡片并查询一次身份模拟（impersonation）配置，加快引用其他问题的原生 SQL 问题执行速度，并新增应用数据库语句与结果缓存活动的 Prometheus 指标。 [#89026](https://github.com/metabase/metabase/pull/89026)

嵌入 | 66.1

加固嵌入参数处理、数据沙箱用户的查询错误响应、重映射（remap）元数据、登录属性校验以及静态可视化（static-viz）SVG 渲染的安全性。 [#89420](https://github.com/metabase/metabase/pull/89420)
数据应用支持 PDF 导出 [#87651](https://github.com/metabase/metabase/issues/87651)

查询 | 66.1

删除转换文件夹时一并删除其中的转换 [#86528](https://github.com/metabase/metabase/pull/86528)
删除模型卡片、模型索引或数据库时，现会同步从搜索结果中移除其数据操作（Action）和已索引实体。 [#78289](https://github.com/metabase/metabase/pull/78289)
ClickHouse UUID 列筛选器现会拒绝非规范格式的 UUID 值 [#86493](https://github.com/metabase/metabase/pull/86493)

仪表板 | 66.1

保存临时仪表板时，现会为所有新卡片（包括带有不存在的正数 ID 的卡片）检查创建权限以及时间线和目标引用。 [#88589](https://github.com/metabase/metabase/pull/88589)

可视化 | 66.1

支持在列覆盖设置中配置将货币标签显示在金额之前或之后 [#8903](https://github.com/metabase/metabase/issues/8903)
重新排序列时保留表格宽度 [#84673](https://github.com/metabase/metabase/pull/84673)
修复自定义可视化中的 formatValue 在未传入列时忽略数字格式化选项的问题 [#84605](https://github.com/metabase/metabase/issues/84605)
数字与趋势卡片标题现可利用更多可用卡片宽度，较长的数字卡片标题在较宽卡片上支持换行显示两行，并在标题工具提示中展示描述信息。 [#88399](https://github.com/metabase/metabase/pull/88399)

内容组织 | 66.1

仪表板和卡片的搜索结果现会在修改系列或撤销无变更操作后立即更新最后编辑者和编辑时间。 [#87619](https://github.com/metabase/metabase/pull/87619)
编辑搜索索引未读取的仪表板或卡片属性（如仪表板宽度）时，搜索索引仍会保持最新，同步更新最后编辑者和更新时间。 [#87484](https://github.com/metabase/metabase/pull/87484)
已删除的卡片、仪表板、集合等项目会立即从搜索结果中移除，不再滞留至每小时一次的重建索引。 [#78288](https://github.com/metabase/metabase/pull/78288)
“其他用户的个人集合”改为按行（而非按列）排列显示已排序的用户 [#83318](https://github.com/metabase/metabase/issues/83318)
基于应用数据库的搜索新增 MySQL 支持，并默认启用 [#87270](https://github.com/metabase/metabase/pull/87270)
在侧边导航栏中提升数据应用的可见性，并为管理员提供应用内引导指南 [#88908](https://github.com/metabase/metabase/pull/88908)

订阅与提醒 | 66.1

优化订阅的取消订阅行为 [#88864](https://github.com/metabase/metabase/pull/88864)

其他 | 66.1

在每日匿名统计上报中加入通过 Git 同步的内容数量。 [#84572](https://github.com/metabase/metabase/pull/84572)
当数据应用未上线时显示“未找到或已禁用”，而不再显示访问权限错误 [#87820](https://github.com/metabase/metabase/pull/87820)
为具有固定响应结构的 API 端点添加响应 Schema [#86442](https://github.com/metabase/metabase/pull/86442)
使 Postgres 转换测试在预期校验失败后仍可继续使用 [#86718](https://github.com/metabase/metabase/pull/86718)

## 错误修复 | 66.1

### 管理

- 修复在列元数据中编辑无关设置时自定义映射被重置的问题 [#43382](https://github.com/metabase/metabase/issues/43382)
- 修复已停用用户仍可使用有效令牌打开密码重置表单的问题 [#77560](https://github.com/metabase/metabase/issues/77560)
- 修复安全中心发送安全公告通知失败时未记录错误日志的问题 [#86895](https://github.com/metabase/metabase/issues/86895)
- 修复将文件夹树从个人集合移至共享集合后深层子文件夹缺失权限的问题 [#79136](https://github.com/metabase/metabase/issues/79136)
- 修复在可视化查询问题中取消勾选字段会导致配置了行级安全（RLS）的用户无法正常查询该问题的问题 [#66617](https://github.com/metabase/metabase/issues/66617)
- 修复管理后台“人员”页面始终不显示“已停用”标签页、导致无法通过界面重新启用已停用用户的问题 [#85503](https://github.com/metabase/metabase/issues/85503)
- 修复当所有 Schema/表均设为“可查看”时，同步将表标记为非活动状态后 Schema/数据库权限错误显示为“精细控制（Granular）”的问题 [#83913](https://github.com/metabase/metabase/issues/83913)
- 修复在配置文件中定义的用户在实例启动时被退出登录的问题 [#73591](https://github.com/metabase/metabase/issues/73591)
- 修复使用 H2 应用数据库时“使用分析”中的“活跃仪表板订阅”报找不到列（column not found）错误的问题 [#87232](https://github.com/metabase/metabase/issues/87232)
- 修复远程同步遇到不受信任的 TLS 证书时处于半初始化状态的问题 [#75476](https://github.com/metabase/metabase/issues/75476)
- 修复远程同步在删除子文件夹时推送预览错误将“Root”显示为已删除的问题 [#81707](https://github.com/metabase/metabase/issues/81707)
- 修复远程同步“拉取完成”对话框显示信息不一致、可能将所有项目均报告为已变更的问题 [#83521](https://github.com/metabase/metabase/issues/83521)
- 修复只读模式下远程同步“立即拉取变更”在拉取完成前就提示拉取成功的问题 [#83524](https://github.com/metabase/metabase/issues/83524)
- 修复即使携带 Accept-Encoding: identity 请求头，序列化导出归档仍被截断（流式响应输出流在成功时未关闭）的问题 [#80085](https://github.com/metabase/metabase/issues/80085)
- 修复包含字母数字混合段的环境变量被错误解析，导致显示为未设置或读取到错误值的问题 [#83713](https://github.com/metabase/metabase/issues/83713)
- 修复前端在保存更改后未刷新行级安全（RLS）设置导致报错的问题 [#81819](https://github.com/metabase/metabase/issues/81819)
- 修复 MySQL 应用数据库下无法保存设置（报错 class java.time.OffsetDateTime cannot be cast to class java.time.chrono.ChronoLocalDateTime）的问题 [#65043](https://github.com/metabase/metabase/issues/65043)
- 修复并加固 OIDC 重定向校验与 state Cookie 解码安全性 [#81129](https://github.com/metabase/metabase/pull/81129)
- 修复 OIDC 用户自动配置无法重新启用已停用账号并向用户抛出异常堆栈的问题 [#79412](https://github.com/metabase/metabase/issues/79412)
- 修复配置文件中的 `settings` 受顺序和状态影响导致部分有效配置失败的问题 [#72813](https://github.com/metabase/metabase/issues/72813)
- 修复 user_joined_notification 邮件中 mailto 链接错误指向管理员邮箱而非新用户邮箱的问题 [#83948](https://github.com/metabase/metabase/issues/83948)
- 修复目标实例中尚不存在对应数据库时，序列化导入未保留可视化设置中列顺序的问题 [#46084](https://github.com/metabase/metabase/issues/46084)
- 修复无法再通过界面设置 `enable-query-caching` 配置项的问题 [#59037](https://github.com/metabase/metabase/issues/59037)
- 修复包含任意文档的集合无法启用远程同步的问题 [#84697](https://github.com/metabase/metabase/pull/84697)
- 修复请求体中重复传入 id 的数据操作（Action）更新失败的问题 [#89413](https://github.com/metabase/metabase/pull/89413)
- 修复取消云迁移会停止调度器且之后不再重启的问题 [#84138](https://github.com/metabase/metabase/issues/84138)
- 修复“管理 > 表元数据”中的表搜索无法搜到已隐藏表的问题 [#87330](https://github.com/metabase/metabase/issues/87330)
- 修复 SQL 数据沙箱返回隐藏列时记录缺乏实际指导意义的“extra columns”日志消息的问题 [#85688](https://github.com/metabase/metabase/issues/85688)
- 修复升级至 v0.64.1 后因 Metabase 未遵守 cacerts 的 javaOpts 设置、仅接受旧版 JKS（导致 PKCS12 失败）而引起 LDAP 连接失败的问题 [#84819](https://github.com/metabase/metabase/issues/84819)
- 修复“使用分析”中的“最常查看的内容”仪表板未包含文档的问题 [#72037](https://github.com/metabase/metabase/issues/72037)
- 修复“添加地图”对话框仍显示上一张地图预览和区域属性的问题 [#86884](https://github.com/metabase/metabase/issues/86884)
- 修复“表元数据”和 Data Studio 未使用新版表 URL 的问题 [#84745](https://github.com/metabase/metabase/issues/84745)
- 修复 JWT / OIDC / SAML 的 Identity Provider URI 设置接受无协议头 URI 从而导致重定向失败的问题 [#76232](https://github.com/metabase/metabase/issues/76232)
- 修复成员关系尚未加载完成时点击“移除成员”导致权限组详情页崩溃的问题（商业版） [#86997](https://github.com/metabase/metabase/issues/86997)
- 修复只读实例上的远程同步在保存任意设置时会从 Git 重新加载全部内容的问题 [#83523](https://github.com/metabase/metabase/issues/83523)
- 修复远程同步导入报错提示用户“传入 continue_on_error”，但远程同步界面实际并无此方式的问题 [#84616](https://github.com/metabase/metabase/issues/84616)
- 修复两个实例向不同分支执行首次推送时远程同步产生重复 Library 的问题 [#66319](https://github.com/metabase/metabase/issues/66319)
- 修复数据沙箱权限对话框不显示设为“不包含”字段的问题 [#26385](https://github.com/metabase/metabase/issues/26385)
- 修复“此仪表板上最活跃用户”柱状图渲染错误的问题 [#83007](https://github.com/metabase/metabase/issues/83007)
- 修复使用分析可能直接展示无法阅读的原始加密列的问题 [#86520](https://github.com/metabase/metabase/issues/86520)
- 修复选择区域属性时“添加地图”模态框位置跳动的问题 [#86761](https://github.com/metabase/metabase/issues/86761)
- 修复安全中心按钮未对齐的问题 [#87097](https://github.com/metabase/metabase/issues/87097)
- 修复安全中心通知设置未过滤掉已停用用户的问题 [#87176](https://github.com/metabase/metabase/issues/87176)
- 修复 Worktree 创建 Git 拒绝或误读的分支名称并/或返回误导性错误的问题 [#88958](https://github.com/metabase/metabase/issues/88958)
- 修复归档受远程同步依赖阻塞的问题时静默失败且未向用户显示错误的问题 [#73831](https://github.com/metabase/metabase/issues/73831)
- 修复禁用远程同步或清除 Git URL、令牌后在 remote_sync_objects 表中残留记录的问题 [#81729](https://github.com/metabase/metabase/issues/81729)
- 修复“使用分析”中的模型与指标洞察跳转到按 type=question 过滤的问题概览页导致无法正常使用的问题 [#53601](https://github.com/metabase/metabase/issues/53601)
- 修复在使用分析“查询日志 > 运行时间（秒）”上点击“分布”时报错的问题 [#74168](https://github.com/metabase/metabase/issues/74168)
- 修复具备监控权限的非管理员用户查看报错问题时失败并提示“Query Processor store is not initialized”的问题 [#86747](https://github.com/metabase/metabase/issues/86747)

### 数据库

- 修复在调度器禁用时，因进程被终止而变为孤立状态的转换运行任务会永久阻塞该转换的问题 [#87998](https://github.com/metabase/metabase/issues/87998)
- 修复 ClickHouse 导致实例启动耗时过长的问题 [#52188](https://github.com/metabase/metabase/issues/52188)
- 修复使用 SSL Keystore 和 Truststore 连接 Oracle 失败并报 java.io.IOException: Invalid keystore format 的问题 [#28129](https://github.com/metabase/metabase/issues/28129)
- 修复将 SparkSQL 连接到 Apache Hive 时报错的问题 [#51843](https://github.com/metabase/metabase/issues/51843)
- 修复 SQLite 上使用 ISO 周数自定义表达式失败并提示“Sqlite doesn’t support extract isoweek”的问题 [#87843](https://github.com/metabase/metabase/issues/87843)
- 修复当表不存在或查询失败时 fingerprint-fields 任务执行失败的问题 [#61069](https://github.com/metabase/metabase/issues/61069)
- 修复对 MongoDB 执行指纹采集时抛出 `java.lang.IllegalArgumentException`（`ITemporalCoerceable` 协议未针对 `java.lang.Boolean` 实现 `:->temporal` 方法）的问题 [#45722](https://github.com/metabase/metabase/issues/45722)
- 修复同步期间连接断开产生海量日志的问题 [#65357](https://github.com/metabase/metabase/issues/65357)
- 修复无法同时为多个 BigQuery 数据库扫描筛选值的问题 [#86111](https://github.com/metabase/metabase/issues/86111)
- 修复启用数据库路由时公开链接无法返回数据的问题 [#73899](https://github.com/metabase/metabase/issues/73899)
- 修复失败的 ClickHouse 连接被反复重试导致日志刷屏的问题 [#85504](https://github.com/metabase/metabase/issues/85504)
- 修复 BigQuery 在 TIMESTAMP 列上执行 `datetimeAdd(…, n, "month")` 返回 UTC DATETIME、导致按月分组失败且结果月份发生偏移的问题 [#84494](https://github.com/metabase/metabase/issues/84494)
- 修复启用数据库路由时删除无路由器的数据库失败的问题 [#89906](https://github.com/metabase/metabase/issues/89906)
- 修复无法在 MongoDB 原生查询中创建 `ObjectId` 字段筛选器的问题 [#38288](https://github.com/metabase/metabase/issues/38288)
- 修复“SELECT privileges confirmed”日志过于冗长且缺乏实际价值的问题 [#74779](https://github.com/metabase/metabase/issues/74779)
- 修复在执行 Snowflake 权限检查时报错“Requesting a resilient connection, but we’re not in a resilient context”的问题 [#76902](https://github.com/metabase/metabase/issues/76902)
- 修复 SQL 数据库的权限检查不支持通配符的问题 [#38701](https://github.com/metabase/metabase/issues/38701)
- 修复 SparkSQL 获取分区表元数据字段时因主键冲突（`Duplicate entry 'dt-797-0' for key 'metabase_field.idx_unique_field'`）失败的问题 [#67965](https://github.com/metabase/metabase/issues/67965)
- 修复轮换后的 Snowflake 认证密钥未同步传播至其他 Metabase 节点的问题 [#71308](https://github.com/metabase/metabase/issues/71308)
- 修复删除示例数据库后该数据库仍会重新出现的问题 [#84370](https://github.com/metabase/metabase/issues/84370)
- 修复存在列表数据时 JSON 类型收窄（type narrowing）错误的问题 [#59381](https://github.com/metabase/metabase/issues/59381)
- 修复转换作业界面中的时区显示错误的问题 [#87686](https://github.com/metabase/metabase/issues/87686)
- 修复应用数据库为 MySQL 且转换作业拉取上游转换时失败并报错 `Could not convert [#t "…"] to class java.time.Instant!` 的问题 [#89483](https://github.com/metabase/metabase/issues/89483)
- 修复 Spark SQL 的累积聚合问题，改为使用窗口函数实现 [#40991](https://github.com/metabase/metabase/issues/40991)
- 修复 `/sync_schema` API 遇到“Connection is closed”错误后大量表被错误标记为非活动状态的问题。 [#61709](https://github.com/metabase/metabase/issues/61709)
- 修复使用 MySQL 驱动的 SingleStore 数据库同步失败的问题 [#68309](https://github.com/metabase/metabase/issues/68309)
- 修复 Postgres 中 SET SEARCH_PATH 事务挂起并停留在空闲（Idle）状态的问题 [#42862](https://github.com/metabase/metabase/issues/42862)
- 修复 MySQL 上 MB_DB_QUERY_TIMEOUT_MINUTES 未能终止超时查询的问题 [#59070](https://github.com/metabase/metabase/issues/59070)
- 修复在 MongoDB 中进行连接与聚合操作后无法查看自定义列值的问题 [#60404](https://github.com/metabase/metabase/issues/60404)
- 修复部分情况下引擎类型已更新的连接无法编辑数据库设置的问题 [#68629](https://github.com/metabase/metabase/issues/68629)
- 修复存在转换时无法删除数据库的问题 [#71657](https://github.com/metabase/metabase/issues/71657)
- 修复使用数据库路由的作业在执行 DependencyEntityCheck 时失败的问题 [#73438](https://github.com/metabase/metabase/issues/73438)
- 修复 BigQuery 同步内存溢出（OOM）问题：当数据集包含带动态键嵌套 STRUCT 的表时，get-nested-columns-for-tables 不再物化数百万行 COLUMN_FIELD_PATHS 记录 [#74413](https://github.com/metabase/metabase/issues/74413)
- 修复 Trino（Starburst）分区筛选出错时仅显示通用错误而非实际错误信息的问题 [#74699](https://github.com/metabase/metabase/issues/74699)
- 修复无法同步 MySQL 数据库 26.7.0 的问题 [#83703](https://github.com/metabase/metabase/issues/83703)
- 修复在 MySQL JSON 展开（Unfold）功能中使用 DateTime 类型失败的问题 [#58869](https://github.com/metabase/metabase/issues/58869)
- 修复删除数据库连接出错时未显示错误提示的问题 [#69309](https://github.com/metabase/metabase/issues/69309)
- 修复 MotherDuck 在不支持索引的情况下仍在转换页面提供“创建索引”选项且无说明的问题 [#88592](https://github.com/metabase/metabase/issues/88592)

### 性能优化

- 修复已定义的 metabase_sql_parsing_context_disposals_expired_total 指标未被递增统计的问题 [#87247](https://github.com/metabase/metabase/issues/87247)
- 解决缓存刷新仍持续重新运行已从仪表板移除的问题 [#82575](https://github.com/metabase/metabase/issues/82575)
- 修复设置缓存被持续频繁刷新的问题 [#68036](https://github.com/metabase/metabase/issues/68036)
- 修复尽管 MB_DB_QUERY_TIMEOUT_MINUTES 默认设为 20 分钟，问题查询仍可能持续占满 Metabase CPU 长达 10 小时的问题 [#80261](https://github.com/metabase/metabase/issues/80261)
- 修复关闭标签页后字段值查询未能取消的问题 [#66342](https://github.com/metabase/metabase/issues/66342)

### 运维

- 修复针对带哈希静态资源的 HEAD 请求返回 no-cache 响应头的问题 [#83307](https://github.com/metabase/metabase/issues/83307)
- 修复“Updated X entities of type Y”日志过于冗长且无实用价值的问题 [#74767](https://github.com/metabase/metabase/issues/74767)
- 修复对包含自定义大图背景的实例执行序列化时报错 Error during serialization: The incoming YAML document exceeds the limit 失败的问题 [#61165](https://github.com/metabase/metabase/issues/61165)
- 修复在 Windows 机器上导出名称包含空格的文件时导致导出损坏的问题 [#38319](https://github.com/metabase/metabase/issues/38319)
- 修复因 .dockerignore 忽略 .git 导致在容器环境中构建商业版（EE）Metabase Uberjar 失败并报错 fatal: not a git repository (or any of the parent directories): .git 的问题 [#83153](https://github.com/metabase/metabase/issues/83153)
- 修复携带 Accept-Encoding: gzip 请求序列化导出时生成不可用归档文件的问题 [#75165](https://github.com/metabase/metabase/issues/75165)
- 修复当配置文件中定义的任意数据库不可用时 Metabase 启动失败的问题 [#79399](https://github.com/metabase/metabase/issues/79399)
- 修复携带集合参数的序列化导出使用带参数的 IN 子句导致报错的问题 [#62033](https://github.com/metabase/metabase/issues/62033)
- 修复当结构不受支持时仍提供“恢复到以前的版本”选项的问题 [#16583](https://github.com/metabase/metabase/issues/16583)
- 修复客户实例中出现登录相关错误日志的问题 [#74272](https://github.com/metabase/metabase/issues/74272)

### 嵌入

- 修复即使设置了 isGuest: true，SDK 引导认证仍会发起 GET /auth/sso 请求的问题 [#82687](https://github.com/metabase/metabase/issues/82687)
- 修复从 Data Studio 嵌入数据应用时嵌入配置向导直接打开“获取代码”步骤的问题 [#87329](https://github.com/metabase/metabase/pull/87329)
- 修复分阶段数据选择器中“模型”和“已保存的问题”的返回链接无法通过键盘访问的问题 [#86375](https://github.com/metabase/metabase/issues/86375)
- 修复分阶段嵌入数据选择器未默认打开“我们的分析（Our analytics）”下的模型列表、而是打开最先加载的集合的问题 [#85714](https://github.com/metabase/metabase/issues/85714)
- 修复分阶段数据选择器的返回链接无法通过键盘访问的问题 [#86064](https://github.com/metabase/metabase/issues/86064)
- 修复缺少 AbortSignal.throwIfAborted 导致受限工业终端设备无法打开公开报表的问题 [#84832](https://github.com/metabase/metabase/issues/84832)
- 修复主题预览在未显示使用条款的情况下直接启用模块化嵌入的问题 [#83956](https://github.com/metabase/metabase/issues/83956)
- 修复在设置了 `jwtProviderUri` 时，SDK 与模块化嵌入显示“status: 402”而非后端返回的“embedding disabled”提示消息的问题 [#83434](https://github.com/metabase/metabase/issues/83434)
- 修复嵌入式分析 JS 在嵌入组件于 1 秒内卸载时抛出异常并跳过使用分析统计的问题 [#86996](https://github.com/metabase/metabase/issues/86996)
- 修复商业版（EE）开发模式下公开/嵌入链接中原生查询无法下载结果的问题 [#79779](https://github.com/metabase/metabase/issues/79779)

### AI

- 修复 Metabot 消息数用量限制按每次 LLM 调用而非用户消息计数的缺陷 [#85340](https://github.com/metabase/metabase/issues/85340)
- 修复 MCP 工具描述中引用了已从同一 tools/list 响应中裁剪掉的工具的问题 [#82383](https://github.com/metabase/metabase/issues/82383)
- 修复在未传入提示词（或未配置 Metabot）时打开 /metabot/new 导致顶部栏崩溃的问题 [#87252](https://github.com/metabase/metabase/issues/87252)
- 修复 Metabot 消息操作按钮在获得焦点时不可见的问题 [#85985](https://github.com/metabase/metabase/issues/85985)
- 修复 MCP 读取仪表板时会暴露无权限查看的系列卡片的名称和字段 ID 的问题 [#86866](https://github.com/metabase/metabase/pull/86866)
- 修复当 Agent 按名称引用数据库时 Metabot `read_resource` 仅返回空洞的“Not found”错误且缺乏纠错提示或名称解析、导致 Agent 消耗大量工具调用的问题 [#77040](https://github.com/metabase/metabase/issues/77040)
- 修复从问题页面向 Metabot 提问时失败并提示“Sorry, I ran into an error”的问题 [#85724](https://github.com/metabase/metabase/pull/85724)
- 修复 Metabot 在更新筛选器时生成错误自定义表达式的问题 [#73687](https://github.com/metabase/metabase/issues/73687)
- 修复语义搜索中带超长描述的项目建索引失败（报错“index row size exceeds btree maximum”）并陷入无限重试的问题 [#86784](https://github.com/metabase/metabase/issues/86784)
- 修复禁用插图时仍显示悲伤表情 Metabot 插图的问题 [#82759](https://github.com/metabase/metabase/issues/82759)
- 修复 Microsoft Azure AI 提供商使用未公开记录的 Bearer 认证回退行为的问题 [#84968](https://github.com/metabase/metabase/issues/84968)
- 修复生成消息期间发生错误或超时后 Metabot（AI 探索）整体中断的问题 [#78450](https://github.com/metabase/metabase/issues/78450)
- 修复即使在启用白标或禁用 `show-metabase-links` 时 Metabot 仍提及“Metabase”和官方文档链接的问题 [#84005](https://github.com/metabase/metabase/issues/84005)
- 修复 Metabot 最近对话下拉菜单出现内嵌滚动条和多余横向滚动的问题 [#87088](https://github.com/metabase/metabase/issues/87088)
- 修复无原生查询权限的用户可通过 Metabot 打开 SQL 编辑器的问题 [#80290](https://github.com/metabase/metabase/issues/80290)
- 修复当 Slack 邮箱匹配到已停用的 Metabase 用户时 Slack Connect OAuth 静默失败的问题 [#76574](https://github.com/metabase/metabase/issues/76574)
- 修复 AI 用量审计中“生成的查询”异常的问题 [#76815](https://github.com/metabase/metabase/issues/76815)

### 查询

- 修复按自定义日期列聚合时累计计数不准确的问题 [#62047](https://github.com/metabase/metabase/issues/62047)
- 修复查询构建器转换中无法重新运行预览且“⌘ + return”快捷键提示无效的问题 [#83979](https://github.com/metabase/metabase/issues/83979)
- 修复在就地搜索引擎上使用连接数据选择器搜索时隐藏所有模型和已保存问题的问题 [#82060](https://github.com/metabase/metabase/issues/82060)
- 修复对包含语义类型为百分比的 DOUBLE 列的表执行 SELECT * 原生 SQL 查询后，点击“探索结果”时该列被渲染为货币格式的问题 [#78368](https://github.com/metabase/metabase/issues/78368)
- 修复无法在自定义表达式中引用与源列同名的自定义列的问题 [#39677](https://github.com/metabase/metabase/issues/39677)
- 修复后续查询阶段引用被前一汇总阶段隐藏的隐式连接时生成无效查询的问题 [#89432](https://github.com/metabase/metabase/pull/89432)
- 修复包含筛选条件和列计数聚合的指标被其他查询引用时将空值也计入统计的问题 [#88988](https://github.com/metabase/metabase/issues/88988)
- 修复 Data Analysts 组无法创建、编辑或删除分群或度量的问题 [#86086](https://github.com/metabase/metabase/issues/86086)
- 修复在筛选器的自定义表达式中使用分群时无法退出表达式编辑器的问题 [#71317](https://github.com/metabase/metabase/issues/71317)
- 修复当模型作为 CTE 主体时将其替换为表会生成无效 SQL 的问题 [#85527](https://github.com/metabase/metabase/issues/85527)
- 修复更改已启用持久化的 SQL 模型的数据库时未更新模型持久化 db_id 的问题 [#57348](https://github.com/metabase/metabase/issues/57348)
- 修复当分箱列的范围筛选器位于 OR 条件内时，放大查看分箱柱状图会失败的问题 [#85716](https://github.com/metabase/metabase/issues/85716)
- 修复当模型不是初始数据源时模型持久化无法生效的问题 [#60505](https://github.com/metabase/metabase/issues/60505)
- 修复查询包含复合（OR）筛选条件时，点击外键单元格的“查看详情”会抛出未捕获错误的问题 [#85717](https://github.com/metabase/metabase/issues/85717)
- 修复仅包含原生查询的指标卡片在请求 GET /api/card/:id/query_metadata 时返回 500 错误的问题 [#82218](https://github.com/metabase/metabase/issues/82218)
- 修复连接条件引用源卡片中已重命名或已移除的列时显示晦涩错误提示的问题 [#78854](https://github.com/metabase/metabase/issues/78854)
- 修复 ClickHouse 的“上个月”筛选器在会话时区为太平洋时区时仍使用 UTC 边界的问题 [#87823](https://github.com/metabase/metabase/issues/87823)
- 修复 SQL 片段描述中 Markdown 渲染异常的问题 [#84143](https://github.com/metabase/metabase/issues/84143)
- 修复原生编辑器展开/折叠切换按钮无法通过键盘操作且缺少无障碍名称的问题 [#87208](https://github.com/metabase/metabase/issues/87208)
- 修复对于没有关联目标的模型外键列，`check-replace-source` 报错 `missing-foreign-key` 导致失败的问题 [#85529](https://github.com/metabase/metabase/issues/85529)
- 修复当早期阶段将同一外键用于显式连接时，无法正确识别隐式连接所引入列的问题 [#89771](https://github.com/metabase/metabase/pull/89771)
- 修复模型存在错误时无法更新该模型设置的问题 [#69928](https://github.com/metabase/metabase/issues/69928)
- 修复单元格内容超过 Excel 32,767 个字符限制时导出 XLSX 失败的问题 [#80572](https://github.com/metabase/metabase/issues/80572)
- 修复在 SQL 编辑器右键菜单中选择“运行选中内容”时，部分场景下会运行整段查询的问题 [#85379](https://github.com/metabase/metabase/issues/85379)
- 修复在 SQL 编辑器中使用 Ctrl/Cmd+Enter 取消查询行为不一致的问题 [#85710](https://github.com/metabase/metabase/issues/85710)
- 修复在两阶段问题的图表上执行“分组依据……”下钻操作时写入重复且无法解析的筛选器的问题 [#85718](https://github.com/metabase/metabase/issues/85718)
- 修复将既有连接的表更改为已保存问题时会额外添加新连接别名的问题 [#86663](https://github.com/metabase/metabase/issues/86663)
- 修复查询处理器（QP）在处理带偏移量的超长表名时将列名误判为表名的问题 [#64809](https://github.com/metabase/metabase/issues/64809)
- 修复原始 Schema 处于非活动状态时尝试选择其他 Schema 中的表报“未找到”错误的问题 [#67491](https://github.com/metabase/metabase/issues/67491)
- 修复复制粘贴临时即席问题（ad-hoc question）URL 后无法正常打开的问题 [#83090](https://github.com/metabase/metabase/issues/83090)
- 修复在查询仍在运行时保存问题后，再次编辑该问题会打开旧版本并在重新保存时静默回退之前更改的问题 [#84490](https://github.com/metabase/metabase/issues/84490)
- 修复原生 SQL 查询同时包含无文本注释行和字段筛选器时执行失败的问题 [#87105](https://github.com/metabase/metabase/issues/87105)
- 修复仅选择部分字段子集时编辑或移除具有依赖关系的自定义列失败的问题 [#88598](https://github.com/metabase/metabase/issues/88598)
- 修复当底层模型中的连接列未一并被选中时会生成无效 X-ray 的问题 [#46337](https://github.com/metabase/metabase/issues/46337)
- 修复格式化 CSV 导出针对部分语义类型将日期时间（datetime）仅输出为一天中的时间部分的问题 [#58361](https://github.com/metabase/metabase/issues/58361)
- 修复首次在查询构建器中打开时未应用分群的问题 [#67937](https://github.com/metabase/metabase/issues/67937)
- 修复格式化 Excel 导出文件中写入的日期不正确的问题 [#70417](https://github.com/metabase/metabase/issues/70417)
- 修复“X-ray > 与其他仪表板比较”中标题未对齐的问题 [#70815](https://github.com/metabase/metabase/issues/70815)
- 修复自定义表达式运算符将可选参数误判为必填参数的问题 [#72020](https://github.com/metabase/metabase/issues/72020)
- 修复 HighlightExpression 在表达式文本中渲染未转义 HTML 的问题 [#74389](https://github.com/metabase/metabase/issues/74389)
- 修复查看指标时触发无感自动更新（ghost update）的问题 [#76969](https://github.com/metabase/metabase/issues/76969)
- 修复创建模型时未保存其可视化设置的问题 [#76998](https://github.com/metabase/metabase/issues/76998)
- 修复界面中显示内部“pivot-grouping”表的问题 [#79651](https://github.com/metabase/metabase/issues/79651)
- 修复向 `/api/dataset` 提交旧版查询时丢失部分日期筛选器的问题 [#85072](https://github.com/metabase/metabase/issues/85072)
- 修复输入 `not` 时未显示 `notIn` 函数自动补全建议的问题 [#85693](https://github.com/metabase/metabase/issues/85693)

### 仪表板

- 修复仪表板信息侧栏中的实体 ID 卡片无法通过键盘展开的问题 [#85240](https://github.com/metabase/metabase/issues/85240)
- 修复保存在仪表板中的问题在仅用作可视化编辑器图层时会被移入回收站的问题 [#84708](https://github.com/metabase/metabase/issues/84708)
- 修复撤销删除仪表板标签页时会恢复删除标签页前已被移除的卡片的问题 [#84302](https://github.com/metabase/metabase/issues/84302)
- 修复数据应用在 Firefox 上无法正常运行的问题 [#87566](https://github.com/metabase/metabase/issues/87566)
- 修复自 v64 起数字卡片的卡片级筛选器会绘制在数值上方并在窄卡片上被截断的问题 [#84521](https://github.com/metabase/metabase/issues/84521)
- 修复删除标签页时未清理内联仪表板筛选器的问题 [#78567](https://github.com/metabase/metabase/issues/78567)
- 修复在自定义点击行为 URL 表单中按回车键（Enter）无法提交的问题 [#84843](https://github.com/metabase/metabase/issues/84843)
- 修复卡片参数值端点在达到 1000 个值上限时返回 has_more_values=false，导致无法触发服务端筛选搜索的问题 [#76143](https://github.com/metabase/metabase/issues/76143)
- 修复更改原生问题的仪表板筛选器运算符时会清空已选字段的问题 [#86918](https://github.com/metabase/metabase/issues/86918)
- 修复长表格作为仪表板最后一张卡片时，仪表板“导出为 PDF”无法正确分页拆分该表格的问题 [#83085](https://github.com/metabase/metabase/issues/83085)
- 修复远程同步删除被仪表板用作筛选器的内容后，仪表板中未同步清理对应引用并导致仪表板保存失败的问题 [#83382](https://github.com/metabase/metabase/issues/83382)
- 修复 PDF 导出和订阅中将空白仪表板卡片标题错误渲染为已保存问题名称的问题 [#82069](https://github.com/metabase/metabase/issues/82069)
- 修复仪表板卡片下拉菜单中的链接不是标准 HTML 锚点元素的问题 [#84841](https://github.com/metabase/metabase/issues/84841)
- 修复清空搜索框输入时 FieldValuesWidget 会清空候选值列表的问题 [#78096](https://github.com/metabase/metabase/issues/78096)
- 修复使用自动刷新时仪表板出现内存泄漏的问题 [#82660](https://github.com/metabase/metabase/issues/82660)
- 修复自 v0.63.19.2 起详情（对象）仪表板卡片忽略仪表板 URL 点击行为的问题 [#84760](https://github.com/metabase/metabase/issues/84760)
- 修复无法使用 Tab 键导航至仪表板添加图表侧栏中“换种方式可视化”按钮的问题 [#86780](https://github.com/metabase/metabase/issues/86780)
- 修复仪表板 PDF 导出中即便屏幕上完整可见的表格单元格内容也会被截断为“…”的问题 [#87049](https://github.com/metabase/metabase/issues/87049)
- 修复当列包含空值时从仪表板下载数据会缺失列的问题 [#52041](https://github.com/metabase/metabase/issues/52041)
- 修复移除仪表板筛选器后仍残留引用它的点击行为映射的问题 [#84278](https://github.com/metabase/metabase/issues/84278)
- 修复将筛选器从“等于”切换为“包含”时控件从下拉列表变为输入框的问题 [#84852](https://github.com/metabase/metabase/issues/84852)
- 修复仪表板筛选器列表中包含拖放状态提示文本的问题 [#88154](https://github.com/metabase/metabase/issues/88154)
- 修复从标签页移除带内联筛选器的卡片后复制该标签页会失败的问题 [#88616](https://github.com/metabase/metabase/issues/88616)

### 文档

- 修复文档中拖放图表需要执行两次撤销操作才能回退的问题 [#87610](https://github.com/metabase/metabase/issues/87610)
- 修复文档 SQL 弹窗中取消查询时错误显示“查询执行失败”的问题 [#85686](https://github.com/metabase/metabase/issues/85686)
- 修复文档中按 Delete 键可能将图表折叠为异常状态的问题 [#87615](https://github.com/metabase/metabase/issues/87615)
- 修复文档代码块内缺少语言选择菜单的问题 [#87628](https://github.com/metabase/metabase/issues/87628)
- 修复公开视图中文档图片宽度未受约束的问题 [#87635](https://github.com/metabase/metabase/issues/87635)

### 可视化

- 修复模型列表视图中标签图标填满整个 ID 与外键标签块的问题 [#87230](https://github.com/metabase/metabase/issues/87230)
- 修复仪表盘图（Gauge）设置的最小值大于最大值时交互式图表显示反向范围的问题 [#86182](https://github.com/metabase/metabase/issues/86182)
- 修复时间序列图 X 轴在空间充足时仍不均匀地跳过日期标签（如 27、29、31、1、2、3、5、7、9）的问题 [#86750](https://github.com/metabase/metabase/issues/86750)
- 修复在非 UTC 时区创建事件时出现异常行为的问题 [#24701](https://github.com/metabase/metabase/issues/24701)
- 修复为无法渲染的仪表板卡片打开可视化编辑器时应用崩溃的问题 [#83540](https://github.com/metabase/metabase/issues/83540)
- 修复自定义可视化模板图标使用 stroke="black" 的问题 [#85024](https://github.com/metabase/metabase/issues/85024)
- 修复对包含重映射值的数值字段执行自动分箱时出现意外空值的问题 [#58930](https://github.com/metabase/metabase/issues/58930)
- 修复包含非日期聚合的透视表中“累计求和”不生效的问题 [#52483](https://github.com/metabase/metabase/issues/52483)
- 修复通过“换种方式可视化”编辑仪表板卡片时会移除其点击行为的问题 [#84706](https://github.com/metabase/metabase/issues/84706)
- 修复对透视表使用“换种方式可视化”时会显示总计的问题 [#59656](https://github.com/metabase/metabase/issues/59656)
- 修复自 v64 起数字卡片会用“…”截断日期时间值并隐藏时间部分的问题 [#86266](https://github.com/metabase/metabase/issues/86266)
- 修复已验证卡片在可视化编辑器中未显示对应验证标记的问题 [#83403](https://github.com/metabase/metabase/issues/83403)
- 修复自定义可视化宿主在运行时未始终拒绝 `column` 或 `column_settings` 可视化设置的问题 [#84848](https://github.com/metabase/metabase/issues/84848)
- 修复静态漏斗图错误过滤掉空维度值的问题 [#45261](https://github.com/metabase/metabase/issues/45261)
- 修复数据库在工具提示内容中包含换行符时未按换行符渲染的问题 [#69157](https://github.com/metabase/metabase/issues/69157)
- 修复在可视化编辑器中切换数据时发生累计布局偏移（CLS）的问题 [#84840](https://github.com/metabase/metabase/issues/84840)
- 修复窗口变小时自定义可视化高度不会随之缩小的问题 [#85538](https://github.com/metabase/metabase/issues/85538)
- 修复切换至旧版透视表的列标题时格式设置未沿用的问题 [#13458](https://github.com/metabase/metabase/issues/13458)
- 修复非 ASCII 字符被显示为粗体的问题 [#22620](https://github.com/metabase/metabase/issues/22620)
- 修复导出 PNG 时网格地图（Grid map）网格发生偏移的问题 [#36648](https://github.com/metabase/metabase/issues/36648)
- 修复对象详情无法加载的问题 [#51393](https://github.com/metabase/metabase/issues/51393)
- 修复在原生编辑器中容易误删坐标轴选项的问题 [#64475](https://github.com/metabase/metabase/issues/64475)
- 修复透视表可视化中过滤掉此前已折叠的行分组后导致完全不显示任何记录的问题 [#68247](https://github.com/metabase/metabase/issues/68247)
- 修复过期的 columnValuesMapping 导致出现晦涩的“Invalid query: query cannot be empty”错误的问题 [#69310](https://github.com/metabase/metabase/issues/69310)
- 修复在可视化设置中读取配置项时缺少防御性检查可能破坏可视化渲染的问题 [#69790](https://github.com/metabase/metabase/issues/69790)
- 修复 Metabase 将字段值渲染为链接时会更改 URL 格式的问题 [#77352](https://github.com/metabase/metabase/issues/77352)
- 修复透视表中的空值无法使用“当单元格为空时”自定义条件格式高亮显示的问题 [#41708](https://github.com/metabase/metabase/issues/41708)
- 修复更改聚合指标的分组字段后指标可见性被重置的问题 [#42540](https://github.com/metabase/metabase/issues/42540)
- 修复时间序列图 X 轴忽略 convertTimezone 导致坐标轴标签与工具提示及表格显示不一致的问题 [#86946](https://github.com/metabase/metabase/issues/86946)
- 修复表格视图中主键（PK）列单元格未遵循自定义链接设置的问题 [#87195](https://github.com/metabase/metabase/issues/87195)
- 修复系列或扇区使用灰色强调色（由非十六进制颜色构建标记 CSS 类）时图表工具提示丢失颜色圆点的问题 [#87621](https://github.com/metabase/metabase/issues/87621)

### 内容组织

- 修复“了解我的数据”功能在大型数据库上运行极慢的问题 [#40476](https://github.com/metabase/metabase/issues/40476)
- 修复远程同步集合中的置顶项目在推送或拉取后未保留的问题 [#76825](https://github.com/metabase/metabase/issues/76825)
- 修复目标集合被最近使用的仪表板覆盖的问题 [#51851](https://github.com/metabase/metabase/issues/51851)
- 修复数据操作（Action）移动选择器显示其他命名空间中集合的问题 [#86193](https://github.com/metabase/metabase/issues/86193)
- 修复问题页面的回收站横幅在刷新页面前缺少“恢复”和“永久删除”按钮的问题 [#86249](https://github.com/metabase/metabase/issues/86249)
- 修复卡片更新请求报错时移动问题静默失败且无错误提示的问题 [#84634](https://github.com/metabase/metabase/issues/84634)
- 修复不含空格的超长集合名称会将集合页头按钮挤出屏幕的问题 [#86195](https://github.com/metabase/metabase/issues/86195)
- 修复通过 URL 访问问题或表时丢失数据库路径的问题 [#47715](https://github.com/metabase/metabase/issues/47715)
- 修复通过搜索栏获取的搜索结果与实际结果不一致的问题 [#59086](https://github.com/metabase/metabase/issues/59086)
- 修复只读用户访问 `collection/:id/permissions` 链接时不应弹出权限弹窗的问题 [#15354](https://github.com/metabase/metabase/issues/15354)
- 修复按创建者筛选搜索结果时不显示分群的问题 [#37188](https://github.com/metabase/metabase/issues/37188)
- 修复查看集合项目时，用户无权访问的父集合下的子集合会显示在所有祖先集合中的问题 [#50598](https://github.com/metabase/metabase/issues/50598)
- 修复已删除的已发布表未从 Library 中移除的问题 [#71195](https://github.com/metabase/metabase/issues/71195)
- 修复基于示例数据库的示例内容在修订历史中显示“undefined modified this”的问题 [#77942](https://github.com/metabase/metabase/issues/77942)
- 修复切换集合后在新项目加载完成前仍继续显示上一集合项目的问题 [#85954](https://github.com/metabase/metabase/issues/85954)

### 订阅和提醒

- 修复未保存提醒发出的邮件中仍包含“取消订阅/管理你的订阅”链接的问题 [#83951](https://github.com/metabase/metabase/issues/83951)
- 修复部分电子邮件客户端无法正常显示通知邮件内联图片的问题 [#56844](https://github.com/metabase/metabase/issues/56844)
- 修复订阅附件文件名包含 `:`（时间戳和 UTC 偏移量）导致文件在 macOS 和 Windows 上损坏的问题 [#86265](https://github.com/metabase/metabase/issues/86265)
- 修复包含多个渠道的仪表板订阅在后续渠道失败时，仍在“Monitor > 运行记录”中显示“成功”的问题 [#84656](https://github.com/metabase/metabase/pull/84656)
- 修复点击提醒的“立即发送”成功发送后缺少反馈提示的问题 [#84431](https://github.com/metabase/metabase/issues/84431)
- 修复只要有一位收件人的域名从已批准域名列表中移除，现有订阅就会停止向所有人发送邮件的问题 [#86858](https://github.com/metabase/metabase/issues/86858)
- 修复通知任务会将整个 Postgres 结果集物化加载到内存中的问题 [#74447](https://github.com/metabase/metabase/issues/74447)
- 修复无权查看订阅菜单的用户仍可在仪表板上看到该菜单的问题 [#87692](https://github.com/metabase/metabase/issues/87692)
- 修复仪表板订阅中点击已清空筛选器的“重置为默认值”图标无反应的问题 [#84727](https://github.com/metabase/metabase/issues/84727)
- 修复即使机器人已在频道中且已确认 API 访问权限，提醒下拉列表中仍未列出该 Slack 频道的问题 [#58449](https://github.com/metabase/metabase/issues/58449)
- 修复订阅和提醒产生的临时文件仅在 JVM 退出时删除，导致长期运行的容器耗尽磁盘空间的问题 [#77153](https://github.com/metabase/metabase/issues/77153)
- 修复包含“星期几”分组依据的趋势图在订阅输出中结果不一致的问题 [#55725](https://github.com/metabase/metabase/issues/55725)
- 修复自 56.4 起 Slack 问题预览变为居中对齐而非左对齐的问题 [#63392](https://github.com/metabase/metabase/issues/63392)
- 修复发送自连接表时静态可视化渲染崩溃的问题 [#64480](https://github.com/metabase/metabase/issues/64480)
- 修复升级后仪表板订阅处于异常状态导致无法发送的问题 [#67572](https://github.com/metabase/metabase/issues/67572)
- 修复仪表板订阅中静态可视化仪表盘图（Gauge）因无法解析 color-mix(…) 颜色字符串而渲染失败的问题 [#77566](https://github.com/metabase/metabase/issues/77566)
- 修复仪表板订阅始终渲染空白标签页标题的问题 [#57098](https://github.com/metabase/metabase/issues/57098)
- 修复在可视化编辑器中构建的漏斗图在订阅中无法正常渲染的问题 [#76922](https://github.com/metabase/metabase/issues/76922)
- 修复邮件订阅导出的仪表板 PDF 文件中西里尔/俄语文本显示错误的问题 [#78350](https://github.com/metabase/metabase/issues/78350)
- 修复仪表板订阅附件选择器显示问题名称而非仪表板卡片标题的问题 [#85996](https://github.com/metabase/metabase/issues/85996)

更多错误修复……
界面调整

修复按住 Cmd 点击“新建 > 问题”会关闭侧栏的问题 [#88103](https://github.com/metabase/metabase/issues/88103)
修复 MappedFieldPicker 样式不一致的问题 [#74404](https://github.com/metabase/metabase/issues/74404)
修复查询构建器数据选择器中存在多余分隔线的问题 [#76995](https://github.com/metabase/metabase/issues/76995)
修复自定义表达式弹出框始终出现垂直滚动条的问题 [#83212](https://github.com/metabase/metabase/issues/83212)
修复在问题中配置定时缓存时日期选择器的下拉箭头被截断的界面问题 [#84325](https://github.com/metabase/metabase/issues/84325)
修复地图上的筛选按钮悬停状态样式错误的问题 [#84723](https://github.com/metabase/metabase/issues/84723)
修复模型设置页出现两条垂直滚动条的问题 [#76997](https://github.com/metabase/metabase/issues/76997)
修复列选择器列表项右侧缺少水平内边距的问题 [#83209](https://github.com/metabase/metabase/issues/83209)
修复查询阶段预览始终出现垂直滚动条的问题 [#83327](https://github.com/metabase/metabase/issues/83327)
修复输入框外轮廓在仪表板卡片边角处被截断的问题 [#84842](https://github.com/metabase/metabase/issues/84842)
修复查询构建器返回按钮的工具提示位置错位且悬停时不显示的问题 [#85002](https://github.com/metabase/metabase/issues/85002)
修复在“审计 V2”中收藏 Metabase 分析项时显示不同图标的问题 [#36273](https://github.com/metabase/metabase/issues/36273)
修复无法点击关闭试用期剩余天数警告横幅的问题 [#79322](https://github.com/metabase/metabase/issues/79322)

其他

修复部分字段的 X-ray 功能无法正常生成的问题 [#78686](https://github.com/metabase/metabase/issues/78686)
修复默认 Lato 字体缺少部分特殊拉丁字符的问题 [#63381](https://github.com/metabase/metabase/issues/63381)
修复查看者语言与实例语言一致时内置界面翻译被重复加载两次的问题 [#83314](https://github.com/metabase/metabase/issues/83314)
修复通过 API 删除卡片或仪表板后直到下次重建索引才从应用数据库（AppDB）索引中移除的问题 [#66775](https://github.com/metabase/metabase/issues/66775)
修复点击转换“历史记录”无响应且 GET /api/revision?entity=transform 返回 500 错误的问题 [#86577](https://github.com/metabase/metabase/issues/86577)
修复 MCP 在省略 OAuth resource 参数时未设默认值导致 Microsoft Copilot Studio 无法连接的问题 [#86891](https://github.com/metabase/metabase/issues/86891)
修复在容器化环境中构建 Metabase 无法直接开箱完成的问题 [#58322](https://github.com/metabase/metabase/issues/58322)
修复数据库没有任何 Schema 时界面一直处于加载状态的问题 [#79450](https://github.com/metabase/metabase/issues/79450)
修复数据导出中包含可见性设为“仅在详情视图中显示”的列的问题 [#70909](https://github.com/metabase/metabase/issues/70909)
修复 SQL 转换编辑器中仅当光标位于 SQL 文本内时 Cmd+Return 才会运行查询的问题 [#83982](https://github.com/metabase/metabase/issues/83982)
修复法语本地化中季度和年份筛选器将所有季度均显示为“TT”而非 T1、T2、T3、T4 的问题 [#83015](https://github.com/metabase/metabase/issues/83015)
修复罗马尼亚语本地化已完成 100% 翻译但在 v0.63.18 中缺失的问题 [#82554](https://github.com/metabase/metabase/issues/82554)
修复站点 URL 子路径包含大写字母时内置字体加载失败的问题 [#82893](https://github.com/metabase/metabase/issues/82893)
修复安全中心在空状态下仍显示筛选器的问题 [#87095](https://github.com/metabase/metabase/issues/87095)
修复图表设置中的范围输入框仅在失去焦点（blur）时才更新图表的问题 [#83442](https://github.com/metabase/metabase/issues/83442)
修复分享弹出框中内边距不一致的问题 [#80440](https://github.com/metabase/metabase/issues/80440)
修复侧栏中已收藏项目的键盘导航问题 [#85912](https://github.com/metabase/metabase/issues/85912)
修复仪表板上数字卡片标题链接缺少可见焦点指示器的问题 [#85590](https://github.com/metabase/metabase/issues/85590)
修复在窄视口下同时存在长条目时面包屑导航会隐藏短条目的问题 [#79984](https://github.com/metabase/metabase/issues/79984)
修复搜索时“汇总”和“分组依据”菜单从触发按钮上方跳动到下方的问题 [#83538](https://github.com/metabase/metabase/issues/83538)
修复未分配数据操作（Action）的仪表板数据操作按钮高度错误且始终呈灰色的问题 [#85104](https://github.com/metabase/metabase/pull/85104)
修复查询构建器中连接来源和连接条件水平居中对齐的问题 [#84728](https://github.com/metabase/metabase/issues/84728)
修复查询构建器中行数限制块内边距不一致的问题 [#84730](https://github.com/metabase/metabase/issues/84730)
修复账户页面在切换标签页时发生水平跳动的问题 [#84881](https://github.com/metabase/metabase/issues/84881)
修复集合页面在拉取项目期间未显示加载状态的问题 [#83399](https://github.com/metabase/metabase/issues/83399)
修复账户设置中的“认证”标签页未显示为当前激活状态的问题 [#84880](https://github.com/metabase/metabase/issues/84880)
修复提醒管理中的标签页外观与 Monitor 中其余标签页不一致的问题 [#83646](https://github.com/metabase/metabase/issues/83646)
修复仪表板卡片图例中的链接不是标准 HTML 锚点元素的问题 [#83401](https://github.com/metabase/metabase/issues/83401)
修复问题提醒弹窗中开关标签未对齐的问题 [#84732](https://github.com/metabase/metabase/issues/84732)
修复仪表板筛选器弹出框出现水平滚动条的问题 [#83008](https://github.com/metabase/metabase/issues/83008)
修复管理设置页面在相互切换时发生水平跳动的问题 [#84548](https://github.com/metabase/metabase/issues/84548)
修复仪表板弹窗无法通过按 Esc 键或点击弹窗外部关闭的问题 [#83368](https://github.com/metabase/metabase/issues/83368)
修复事件弹窗出现两条垂直滚动条的问题 [#80408](https://github.com/metabase/metabase/issues/80408)
修复增量转换中的“了解更多”链接打开文档顶部而非跳转到增量章节的问题 [#83978](https://github.com/metabase/metabase/issues/83978)
修复 Monitor 中提醒错误信息溢出的问题 [#85217](https://github.com/metabase/metabase/issues/85217)
修复复制问题过程中问题名称输入框会短暂显示“- Duplicate”后缀的问题 [#85248](https://github.com/metabase/metabase/pull/85248)
修复依赖诊断将 CTE 列误报为异常的问题 [#75356](https://github.com/metabase/metabase/issues/75356)
修复所有数据应用标签页均显示相同标题的问题 [#85497](https://github.com/metabase/metabase/issues/85497)
修复依赖关系图中的描述未按 Markdown 渲染的问题 [#80491](https://github.com/metabase/metabase/issues/80491)
修复在依赖诊断中复制缺失列名时同时显示两个工具提示的问题 [#76885](https://github.com/metabase/metabase/issues/76885)
修复依赖诊断中取消选中某一行后该行仍显示为选中状态的问题 [#76884](https://github.com/metabase/metabase/issues/76884)
修复已删除的表未被识别为“损坏依赖”的问题 [#71196](https://github.com/metabase/metabase/issues/71196)
修复已保存日期筛选器文本（“过去 X 个月或本月”）的捷克语本地化显示错误的问题 [#66542](https://github.com/metabase/metabase/issues/66542)
修复从 Data Studio 的依赖关系图打开指标时会在主应用中打开该指标主页的问题 [#84380](https://github.com/metabase/metabase/issues/84380)
