# Metabase 65.1-65.2

来源：[官网 Changelog](https://www.metabase.com/changelog/65#metabase-651-652)

*说明：由于发布时间表配置有误，Metabase 65.2 紧随 65.1 发布，两者的发布内容相同。请下载 65.2 获取 v65 正式版。*

## 本版有哪些更新？ | 65.1-65.2

Metabase v65 新增研究模式、数据应用（Beta）、Monitor 管理工具、更多 AI 提供商和新的嵌入中心。

- [重要变更与破坏性变更](https://www.metabase.com/changelog/65#notable-and-breaking-changes--651-652)
- [AI 更新](https://www.metabase.com/changelog/65#ai-updates--651-652)
- [嵌入式分析更新](https://www.metabase.com/changelog/65#embedded-analytics-updates--651-652)
- [新功能](https://www.metabase.com/changelog/65#new-features--651-652)
- [重要界面变更](https://www.metabase.com/changelog/65#notable-ui-changes--651-652)
- [改进](https://www.metabase.com/changelog/65#enhancements--651-652)
- [错误修复](https://www.metabase.com/changelog/65#bug-fixes--651-652)

## 升级 | 65.1-65.2

### Metabase 开源版 | 65.1-65.2

- Docker 镜像： [`metabase/metabase:v0.65.2.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.65.2.x/metabase.jar)

### Metabase 商业版 | 65.1-65.2

- Docker 镜像： [`metabase/metabase-enterprise:v1.65.2.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.65.2.x/metabase.jar)

## 重要变更与破坏性变更 | 65.1-65.2

- **远程同步不再同步 Library 以外的集合**。
  - 从 Metabase v65 起，默认仅同步 Library 中的内容。
  - 已移除用于选择待同步集合的配置界面。
  - 如果此前配置了同步 Library 以外的集合，现有设置暂时仍能运行，但未来将弃用此功能。
  - 请将需要同步的内容移至 Library，避免今后影响工作流。
- **仅管理员可以*创建*数据操作（Action）**。
  - 数据操作（Action）允许用户直接修改数据库中的数据。
  - 此前，只要对支持数据操作（Action）的模型具有 Curate 管理权限且对数据具有 SQL 权限，用户就能创建数据操作（Action）。
- **配置了行级或列级安全策略的用户无法再*运行*数据操作（Action）**
- **Metabot 默认始终可以查看查询结果**
  - *说明：v65 之前，Metabot 在使用图表摘要工具时就已经可以查看查询结果。*
  - 此前，Metabot 在许多情况下无法查看查询结果。例如询问“我们有多少订单？”时，它可以绘制图表，但无法给出数量或回答后续问题。
  - 现在 Metabot 默认可以查看和处理查询结果。
  - 这意味着查询结果会发送给选定的 AI 提供商。
  - 可在**管理 > AI > Metabot 设置 > 允许 Metabot 读取查询结果**中关闭查询结果发送。
- **已移除 `MB_LLM_MAX_TOKENS` 环境变量**。Metabot 自行设置聊天输出上限（多数 AI 提供商为 32,000 个 Token）。Metabase 会忽略旧设置，可从环境或配置文件中移除。 [#82436](https://github.com/metabase/metabase/pull/82436)
- 创建转换或更改其目标时，如果目标表已经存在，现在返回 **`409 Conflict`，此前为 `403 Forbidden`**。在此情形下检查 `403` 的脚本或 API 客户端需改为检查 `409`。 [#83799](https://github.com/metabase/metabase/pull/83799)
- 已移除一些**不再使用的 API 端点**，直接调用会返回 `404`。
  - `POST /api/llm/generate-sql`。 [#82380](https://github.com/metabase/metabase/pull/82380)
  - `POST /api/product-feedback`，以前仅由嵌入首页的反馈表单调用。 [#83931](https://github.com/metabase/metabase/pull/83931)

## AI 更新 | 65.1-65.2

- **研究模式**
  - 研究模式运行并检查指标、维度和事件时间线的不同组合。
  - 描述想研究的问题，AI Agent 会生成包含指标和事件的研究计划；也可点击**手动设置**自行选择。
  - Metabase 为每种组合创建图表，并可用 AI 分析结果及排序。
  - 可以收藏或隐藏图表、发表评论、对图表局部执行**进一步探索**，并将图表添加到研究**摘要**。
  - 点击 **+ 新建 > AI 探索**，再点击**研究**，或在命令面板中搜索**新建研究**。
- **按组控制 MCP 工具访问权限**（Pro/Enterprise）
  - 管理员现在可以选择各组可用的 MCP 工具。MCP 客户端仅显示和运行当前用户所属组允许的工具。
  - 在**管理 > AI > 使用控制 > MCP 工具访问**中配置。
- **数据应用（Beta）**（Pro/Enterprise）
  - 使用自选 AI Agent，在语义层上构建自定义 React 应用。这些应用可使用 Metabase 定义的指标和数据，并通过数据操作（Action）将数据写回数据库。
  - 应用存放在通过**远程同步**连接的 Git 仓库中。
  - 管理员选择哪些组可以使用每个应用。
  - 用户可在左侧栏的**数据应用**中找到可用应用。
  - 入门步骤见[快速入门](https://www.metabase.com/docs/latest/data-apps/build)。
- **更多 AI 提供商和模型**
  - Ollama，用于自行托管模型
  - xAI（Grok）
  - Google Cloud 上的 Model Garden 端点，可连接部署在 Vertex AI 上的 GLM、Llama 等开放模型
  - Amazon Bedrock 推理配置文件及 `bedrock-runtime` 端点
  - 新增模型：Claude Opus 5.5、Claude Sonnet 5.5、Claude Fable 5.1 和 GPT-6 Astra
  - 在**管理 > AI**中连接 AI 提供商或选择模型。
- **更明确的错误信息**
  - AI 提供商返回额度耗尽或达到速率限制等错误时，Metabot 会显示具体错误。
  - Metabot 会说明回答提前结束的原因，例如达到长度限制或触发内容过滤。
- **改善 AI 使用体验**
  - 更新侧栏和整页视图中 Metabot 对话的样式
  - AI 系统提示编辑器支持 Markdown 语法高亮
  - Metabot 回复中提及的指标现在链接到对应的指标页面
  - 语义搜索可通过指定的任意 AI 提供商连接生成向量嵌入
  - ……以及更多改进

<details>
<summary>更多 AI 更新……</summary>

- 管理员可在“管理 > AI > 使用控制 > MCP 工具访问”中控制每个权限组可用的 MCP 工具。 [#82718](https://github.com/metabase/metabase/pull/82718)
- Metabot 对较长的思考时间使用分和秒显示，例如“思考了 1 分 14 秒”。 [#83977](https://github.com/metabase/metabase/pull/83977)
- 恢复 Metabot 反馈响应底部的内边距 [#83822](https://github.com/metabase/metabase/pull/83822)
- 改进 AI 系统提示中的 Markdown 语法高亮，使用等宽字体和品牌色标题。 [#83892](https://github.com/metabase/metabase/pull/83892)
- Metabot 支持通过 Ollama 使用自托管大语言模型 [#77874](https://github.com/metabase/metabase/issues/77874)
- Metabot 聊天在各提供商上统一将最大输出设为 32,000 个 Token，已移除 llm-max-tokens 设置，现有值将被忽略。 [#82436](https://github.com/metabase/metabase/pull/82436)
- 重新打开对话、创建分支或在 Slack 中使用时，Metabot 会说明回复提前停止的原因，例如长度限制或内容过滤。 [#82584](https://github.com/metabase/metabase/pull/82584)
- Metabot 可通过 Anthropic、Bedrock、Azure、Vertex 和 OpenRouter 使用 Claude Fable 5.1。 [#83836](https://github.com/metabase/metabase/pull/83836)
- Metabot 在聊天中以较低推理强度运行 GPT-5.4、Mini 和 Nano，并在 Bedrock 上显示 GPT 推理摘要。 [#83784](https://github.com/metabase/metabase/pull/83784)
- 语义搜索可通过任意命名的 AI 提供商连接生成向量嵌入。移除正在使用的连接时，对话框会提醒用户。 [#82521](https://github.com/metabase/metabase/pull/82521)
- 在 Anthropic、Bedrock、Azure 和 Google Cloud 的 Metabot 模型列表中加入 Claude Opus 5.5 和 Sonnet 5.5。 [#83647](https://github.com/metabase/metabase/pull/83647)
- Metabot 显示自带密钥（BYOK）提供商返回的具体错误，以便用户处理。 [#81242](https://github.com/metabase/metabase/issues/81242)
- 子探索加载时即可在侧栏中看到，图标由分支改为转角箭头。 [#82517](https://github.com/metabase/metabase/pull/82517)
- Metabot 自带模型（BYOM）支持 AWS Bedrock 推理配置文件和 bedrock-runtime 端点 [#79446](https://github.com/metabase/metabase/issues/79446)
- 支持 xAI（Grok）作为 Metabot AI 提供商 [#79894](https://github.com/metabase/metabase/issues/79894)
- Metabot 接受忽略强制工具调用的模型返回的 JSON 文本，使对话标题、示例问题及图表价值评估正常工作。 [#82974](https://github.com/metabase/metabase/pull/82974)
- 在 Metabot 管理页的 AI 系统提示编辑器中为 Markdown 提供语法高亮。 [#79675](https://github.com/metabase/metabase/pull/79675)
- 在 Metabot 的提及选择器中搜索后可再次用 @ 提及数据库，包括创建转换时。 [#82379](https://github.com/metabase/metabase/pull/82379)
- 更新侧面板和整页视图的 Metabot 对话样式，涵盖提示、输入、消息、加载指示、行内 SQL、图表和数据源。 [#82385](https://github.com/metabase/metabase/pull/82385)
- Google AI 提供商连接可使用 Model Garden 端点。该端点会显示在模型选择器中，并通过 Chat Completions 调用。 [#82276](https://github.com/metabase/metabase/pull/82276)
- 查看已移入回收站的 AI 探索时显示已归档实体横幅 [#83144](https://github.com/metabase/metabase/pull/83144)
- 隐藏未明确请求的探索图表变体（如按每日小时划分）的错误页 [#82450](https://github.com/metabase/metabase/pull/82450)
- 重新启用探索功能，并在请求开始时拒绝未知配置文件 [#82594](https://github.com/metabase/metabase/pull/82594)
- 改进 Slackbot 上传 CSV/TSV 的功能：错误信息更清晰、上传指标更准确，且能更安全地处理纯附件消息及上传失败 [#82216](https://github.com/metabase/metabase/pull/82216)
- AI 功能的 OpenAI、Azure 和 Bedrock 模型选择器新增 GPT-6 Astra [#82499](https://github.com/metabase/metabase/pull/82499)
- 点击 Metabot 回复中提及的指标可打开指标页，修复了失效链接 [#82348](https://github.com/metabase/metabase/pull/82348)
- Metabot 和 MCP 在校验基于已保存问题定义的指标时，使用卡片当前的底层表，避免使用过时的表记录。 [#85220](https://github.com/metabase/metabase/pull/85220)
- 仅允许管理员写入数据操作（Action）定义 [#85285](https://github.com/metabase/metabase/pull/85285)
- 按作用域区分 MCP 和 REST 的 OAuth 令牌（GHY-4969） [#84811](https://github.com/metabase/metabase/pull/84811)
- 移除使用会话或 API 密钥对 MCP 端点进行身份验证的方式。 [#84538](https://github.com/metabase/metabase/pull/84538)
- 分析图表时跳过空值 [#84261](https://github.com/metabase/metabase/pull/84261)
- 使 Metabot 和 MCP 搜索与语义层保持一致 [#82337](https://github.com/metabase/metabase/pull/82337)
- 停止提供已退役的 Claude Opus 4.1 [#83949](https://github.com/metabase/metabase/pull/83949)

</details>

## 嵌入式分析更新 | 65.1-65.2

- **嵌入中心**
  - 所有嵌入设置集中到了新的嵌入中心，分为入门、安全、认证、权限、租户、外观和本地化等标签页。
  - 模块化嵌入（含访客嵌入）和 React SDK 各有独立开关。
  - 点击 Metabase 右上角的**网格**图标，选择**嵌入中心**进入。
- 当应用使用不受支持的 React 版本时，Embedding SDK 会显示明确错误，避免应用崩溃。
- `useMetabot` 支持在达到步骤上限后继续执行，自定义 Metabot 组件可让用户继续对话。
- 公开仪表板和嵌入式仪表板以只读方式显示时间线事件。

<details>
<summary>更多嵌入式分析更新……</summary>

- 嵌入设置移至新的嵌入中心，包含入门、安全、认证和租户标签页，并为模块化嵌入、React SDK 和独立 Metabase 分别提供开关。 [#83772](https://github.com/metabase/metabase/pull/83772)
- 移除不再使用的 POST /api/product-feedback 端点和此前调用它的嵌入首页反馈表单。 [#83931](https://github.com/metabase/metabase/pull/83931)
- 如果被分配数据应用的组没有权限访问应用使用的表，应用会显示数据访问警告并提供数据权限设置链接。 [#83083](https://github.com/metabase/metabase/pull/83083)
- 通过为每个数据应用分配已有权限组来管理访问权限，取代为各应用自动生成专用组的做法。 [#83082](https://github.com/metabase/metabase/pull/83082)
- 在 useMetabot 中提供达到步骤上限后继续执行的功能 [#80310](https://github.com/metabase/metabase/issues/80310)
- 宿主应用的 React 版本不受支持时，Embedding SDK 会显示明确错误，避免崩溃 [#82435](https://github.com/metabase/metabase/pull/82435)
- 远程同步的推送及冲突变更列表新增“数据应用”分组，只读实例禁止编辑这些应用。 [#83797](https://github.com/metabase/metabase/pull/83797)
- 提醒管理员注意使用 React 18 的 SDK 宿主应用 [#84752](https://github.com/metabase/metabase/pull/84752)

</details>

## 新功能 | 65.1-65.2

这些领域的新功能见 [AI 更新](https://www.metabase.com/changelog/65#ai-updates--651-652)和[嵌入式分析更新](https://www.metabase.com/changelog/65#embedded-analytics-updates--651-652)。

**转换测试**

可以为转换创建测试，验证其行为是否符合预期。

- 创建一组输入测试行，以及转换根据这些输入必须生成的输出行。
- 运行转换，检查实际输出是否与输入对应的预期结果一致。
- 通过 Metabase CLI 创建测试，然后在 Data Studio 中运行。

**Monitor（监控）**

Monitor 新增三个页面（Pro/Enterprise）：

- **内容诊断**
  - 查找过时、重复、分布不均和运行缓慢的内容，以便整理 Metabase。
  - Metabase 每晚扫描一次内容。
- **API 密钥使用情况**
  - 通过可筛选的**密钥活动**和**事件**表，查看哪些 API 密钥调用了 Metabase 以及调用时间。
- **会话管理**
  - 查看当前会话，并支持筛选、排序和分页浏览。
  - 批量撤销会话。

点击 Metabase 右上角的**网格**图标，选择 **Monitor** 进入。

**仪表板上的事件**

- 仪表板的时间序列图现在显示保存对应问题时选定的时间线事件。
- 要显示或隐藏单张卡片的事件，请打开卡片的**三点菜单**（**…**），选择**事件**。要调整标签页内所有图表的事件，请使用仪表板页头的**三点菜单**。

**Library**

- **Library 中的仪表板**
  - Library 新增仪表板区域，用于存放仪表板及其问题。
  - 在 **Data Studio > 语义层**中创建和管理它们。
- **无需模型的数据操作（Action）**
  - 在 Library 中创建和管理查询数据操作（Action），无需关联模型。
  - 数据操作（Action）现在归属于集合。

**仪表板订阅**

- **自定义邮件主题**
  - 可为邮件订阅设置主题。留空时使用仪表板名称。

**查询和可视化体验改进**

- **每条 Y 轴可单独设置标签**：拆分 Y 轴时，两侧现在各有标签。打开图表设置中的**坐标轴**，找到新增的**右侧 Y 轴**组。
- **表格中的换行**：为某列启用**文本换行**后，单元格会保留数据中的换行符。
- **列选择器中的搜索**：表包含至少 10 列时，查询构建器的列选择器会显示搜索框，支持键盘导航。

**数据库功能**

- 数据库连接表单新增**测试连接**按钮，可在保存配置或开始同步前验证设置。
- 支持向自托管的单节点 ClickHouse 上传 CSV [#57124](https://github.com/metabase/metabase/issues/57124)

## 重要界面变更 | 65.1-65.2

- 嵌入设置已移至新的**嵌入中心**，详见[嵌入式分析更新](https://www.metabase.com/changelog/65#embedded-analytics-updates--651-652)。
- Data Studio 的 Library 中，SQL 片段和数据操作（Action）各有独立标签页。
- 为与侧栏一致，Data Studio 中的 Library 页面现已统一显示为“语义层”，包括标题、面包屑和浏览器标签页。
- 未自定义品牌颜色的实例现在使用饱和度更高的蓝色。
- 更新按钮、分段控件和折叠面板的样式。撤销提示始终使用深色外观，仪表板和权限编辑栏采用不透明背景。
- 仪表板加载时显示页头、筛选器和卡片的轮廓。
- 鼠标悬停或键盘焦点位于通知提示上时，提示保持打开。
- Data Analysts 组始终存在，仅在已开通高级功能或组中已有成员时显示。降级后成员保留原有权限，但不能添加新成员。

## 改进 | 65.1-65.2

- 加快应用加载：并行获取当前用户和设置，未更改的静态文件（图片、`embed.js`、语言文件）返回 `304`。
- 使用 Postgres 应用数据库的新安装实例启动更快
- 远程同步导入更可靠，连接测试结果直接显示在页面中，导出停止时会说明原因
- 序列化的 YAML 文件仅在 `serdes/meta` 中保存模型，不再保存 ID 和标签。仍可导入旧格式；升级后首次导出时大多数文件会有变化
- 在 Postgres 上，多阶段问题（如汇总后筛选）编译为使用 CTE（`WITH` 子句）的 SQL，取代嵌套子查询，因此**查看 SQL** 显示的内容会变化
- 对于不应具有字段值的字段，Metabot 和字段值查询不再为沙箱、身份模拟或路由用户查询数据仓库
- 比较区间跨越夏令时切换时，趋势图显示正确的比较日期
- 加快前后端透视表生成速度（需设置 `MB_USE_NATIVE_PIVOT_TABLES` 才能试用）

<details>
<summary>更多改进</summary>

### 管理 | 65.1-65.2

- 远程同步导入更可靠：首次导入时不再出现转换冲突，可在表存在前导入数据应用，连接占位数据库后保留字段设置，并避免并行转换在创建数据库 Schema 时冲突。 [#84117](https://github.com/metabase/metabase/pull/84117)
- 在 Monitor 中增加内容诊断，可查找过时、重复、分布不均和缓慢的内容，便于整理实例。 [#76328](https://github.com/metabase/metabase/pull/76328)
- 在 Monitor 中增加 API 密钥使用分析，按密钥记录调用，并提供可筛选的密钥活动表和事件表。 [#83726](https://github.com/metabase/metabase/pull/83726)
- 新增会话管理 API，管理员可筛选、排序、分页列出活动会话并批量撤销（付费功能）。 [#82285](https://github.com/metabase/metabase/pull/82285)
- 占位数据库在管理员数据库列表中显示为“未知”引擎。 [#83888](https://github.com/metabase/metabase/pull/83888)
- 远程同步设置直接显示连接测试结果及成功或失败图标，并在仓库 URL 字段下方显示失败原因。 [#83794](https://github.com/metabase/metabase/pull/83794)
- 远端在上次同步后发生变化时，远程同步会说明导出停止的原因，自动导入也不会重复处理尚未解决的冲突。 [#83682](https://github.com/metabase/metabase/pull/83682)
- Data Analysts 成为永久组，开通高级功能或已有成员时才显示。降级后保留权限，但禁止添加新成员。 [#81969](https://github.com/metabase/metabase/pull/81969)
- 序列化文件仅在 `serdes/meta` 中保留模型，仪表板卡片、标签页等嵌套实体则移除该字段。片段模板标签的导入导出方式与查询模板标签一致。仍可导入旧格式文件。 [#83723](https://github.com/metabase/metabase/pull/83723)
- 序列化时将字段维度写入字段的用户设置。远程同步与 CLI 导出一样，将表设置写入 `___tableusersettings` 文件。 [#83652](https://github.com/metabase/metabase/pull/83652)
- 被拒绝的 OAuth 令牌请求也计入限流 [#84920](https://github.com/metabase/metabase/pull/84920)
- 在部分情况下确保序列化结果逐字节一致 [#84948](https://github.com/metabase/metabase/pull/84948)
- 使用已签名的 JWT 换取 MCP 令牌 [#84320](https://github.com/metabase/metabase/pull/84320)
- 序列化时跳过实例本地时间戳 [#84654](https://github.com/metabase/metabase/pull/84654)
- 在更新设置页和安全中心增加停止支持（EOL）横幅 [#83276](https://github.com/metabase/metabase/pull/83276)

### 数据库 | 65.1-65.2

- [ClickHouse 驱动] 支持本地部署的单节点自托管 ClickHouse 上传 CSV [#57124](https://github.com/metabase/metabase/issues/57124)
- 数据库连接表单新增“测试连接”按钮，可在不保存设置或触发 Schema 同步的情况下检查连接。 [#83100](https://github.com/metabase/metabase/pull/83100)
- 在只读远程同步模式下禁用表的数据模型控件 [#85093](https://github.com/metabase/metabase/pull/85093)
- 在数据模型页上将只读远程同步表标为只读 [#84934](https://github.com/metabase/metabase/pull/84934)
- 从已建立索引的实体搜索结果中排除路由用户 [#82702](https://github.com/metabase/metabase/pull/82702)

### 性能优化 | 65.1-65.2

- 新安装时跳过多余的第二次审计数据库同步，加快 Postgres 应用数据库的启动。 [#83681](https://github.com/metabase/metabase/pull/83681)
- 对于不应包含字段值的字段，Metabot 和字段值查询不再为沙箱、身份模拟或路由用户查询数据仓库。 [#83482](https://github.com/metabase/metabase/pull/83482)
- 重新验证未更改的图片、embed.js 和语言文件等静态资源时返回 304，避免再次完整传输。 [#81937](https://github.com/metabase/metabase/pull/81937)
- 标签页空闲后，Metabase 在后台获取主要页面，让部署期间一直打开的标签页仍能访问这些页面。 [#82628](https://github.com/metabase/metabase/pull/82628)
- 并行请求当前用户和设置，加快已登录界面的显示速度。 [#82721](https://github.com/metabase/metabase/pull/82721)
- 改进前后端生成透视表的性能 [#82811](https://github.com/metabase/metabase/pull/82811)

### 运维 | 65.1-65.2

- 支持在不提供 –add-opens 标志的情况下运行 JAR [#85226](https://github.com/metabase/metabase/pull/85226)
- Docker 镜像不再信任 emSign ECC Root CA - G3 [#85066](https://github.com/metabase/metabase/pull/85066)
- 远程同步按行追踪转换内容 [#84655](https://github.com/metabase/metabase/pull/84655)

### 查询 | 65.1-65.2

- 探索现在显示在内容类型搜索筛选器、使用分析的内容视图和查看日志中。 [#83287](https://github.com/metabase/metabase/pull/83287)
- 表有 10 列或更多列时，查询构建器的列选择器提供支持键盘导航的搜索框。 [#83345](https://github.com/metabase/metabase/pull/83345)
- 在 Postgres 上，多阶段问题编译为一系列 CTE（`WITH` 子句），取代嵌套子查询。 [#81914](https://github.com/metabase/metabase/pull/81914)

### 仪表板 | 65.1-65.2

- 支持自定义订阅邮件的主题 [#63305](https://github.com/metabase/metabase/issues/63305)
- 仪表板显示时间线事件：时间序列图上显示标记，提供事件面板，在公开和嵌入式仪表板中以只读方式显示。 [#80119](https://github.com/metabase/metabase/pull/80119)
- 加载仪表板时立即展示页头、筛选器和卡片布局的骨架。 [#83288](https://github.com/metabase/metabase/pull/83288)
- 仪表板标签行下方只显示一条分隔线；吸顶筛选栏未吸顶时不再出现多余边框。 [#83295](https://github.com/metabase/metabase/pull/83295)

### 文档 | 65.1-65.2

- 保存文档时只发送新卡片接受的字段 [#84204](https://github.com/metabase/metabase/pull/84204)

### 可视化 | 65.1-65.2

- 表格视图中保留数据库数据里的换行符 [#6178](https://github.com/metabase/metabase/issues/6178)
- 趋势（SmartScalar）比较标签在跨越夏令时切换时显示正确的日期。 [#82457](https://github.com/metabase/metabase/pull/82457)
- 图表拆分 Y 轴时可单独设置右侧 Y 轴标签。 [#3897](https://github.com/metabase/metabase/issues/3897)

### 内容组织 | 65.1-65.2

- SQL 片段和数据操作（Action）在 Data Studio Library 中各有独立标签页，并分别显示远程同步标记。 [#84052](https://github.com/metabase/metabase/pull/84052)
- 位于根目录且未关联模型的数据操作（Action），现在会在类型化 Schema、Action 列表及依赖片段筛选中遵守数据操作根目录权限。 [#83966](https://github.com/metabase/metabase/pull/83966)
- 可直接在 Library 中创建和管理数据操作（Action），无需关联模型。 [#83662](https://github.com/metabase/metabase/pull/83662)
- 在 Library 中新增仪表板区域以存放仪表板及其问题，可在 Data Studio 的语义层页面管理。 [#83793](https://github.com/metabase/metabase/pull/83793)
- 在浏览数据库时新增“…”快捷链接菜单，有权限时可进入管理数据库、编辑元数据和查看 Schema。 [#83587](https://github.com/metabase/metabase/pull/83587)
- 查询数据操作（Action）无需依附模型，归属于集合；如果关联了模型，其所属集合会与模型保持同步。 [#83435](https://github.com/metabase/metabase/pull/83435)
- 除非已启用自定义集合，否则仅允许远程同步 Library、转换和其他应用命名空间 [#84889](https://github.com/metabase/metabase/pull/84889)
- 在 Data Studio 中加入 Library 仪表板 [#84078](https://github.com/metabase/metabase/pull/84078)
- 将粘贴时名称为空的图表保存为未命名问题 [#84262](https://github.com/metabase/metabase/pull/84262)

### 界面调整 | 65.1-65.2

- 修正仪表板数据操作（Action）选择列表的对齐并缩小内边距。 [#84054](https://github.com/metabase/metabase/pull/84054)
- 在字段顺序选择器中，将鼠标悬停在纯图标分段控件的任意位置或通过键盘聚焦时会显示工具提示，按 Escape 可关闭。 [#83746](https://github.com/metabase/metabase/pull/83746)
- 取消订阅确认页中的勾选图标改为放在浅品牌色圆形背景上 [#83894](https://github.com/metabase/metabase/pull/83894)
- 调整列和表信息弹窗的间距，稍微增大内边距并缩小列表间距。 [#83816](https://github.com/metabase/metabase/pull/83816)
- 仪表板及权限编辑栏使用不透明的品牌色或靛蓝背景，与模型及指标编辑器保持一致。 [#83785](https://github.com/metabase/metabase/pull/83785)
- 数据操作（Action）编辑器中的数据参考数据库窗格填满侧面板，让关闭按钮与标题保持适当间距。 [#83665](https://github.com/metabase/metabase/pull/83665)
- 数据操作（Action）表单编辑器的警告横幅及每个字段预览上方的分隔线适配深色模式。 [#83608](https://github.com/metabase/metabase/pull/83608)
- 时间线事件卡片使用标准悬停颜色。 [#83765](https://github.com/metabase/metabase/pull/83765)
- 外观设置中白标配色和字体表的表头字号略微增大。 [#83691](https://github.com/metabase/metabase/pull/83691)
- SegmentedControl 的图标、文字大小及间距保持一致，可视化类型选择器中的分段更宽。 [#83336](https://github.com/metabase/metabase/pull/83336)
- 在浅色和深色主题中，撤销提示都使用深色背景及适配深色的操作按钮。 [#83311](https://github.com/metabase/metabase/pull/83311)
- Data Studio Library 页的标题、面包屑、创建提示和浏览器标签标题统一改为“语义层”，与侧栏一致。 [#82224](https://github.com/metabase/metabase/pull/82224)
- 修复数据库设置步骤中过时的帮助链接，使其指向正确的高级版帮助页。 [#83396](https://github.com/metabase/metabase/pull/83396)
- 统一应用内分段控件的样式、大小和圆角。 [#82657](https://github.com/metabase/metabase/pull/82657)
- 研究摘要下方探索侧栏中的对话间距保持一致。 [#83257](https://github.com/metabase/metabase/pull/83257)
- 空的固定项拖放区改用标为“拖到此处以固定”的虚线框。 [#83131](https://github.com/metabase/metabase/pull/83131)
- 默认实例（未使用白标）改用饱和度更高的 Ocean 色阶，取代偏暗的品牌色。 [#82853](https://github.com/metabase/metabase/pull/82853)
- 根据 Figma 设计调整折叠面板的默认间距和图标，并新增禁用状态。 [#82562](https://github.com/metabase/metabase/pull/82562)
- 按照新的设计规范调整整个应用的按钮组件样式。 [#82236](https://github.com/metabase/metabase/pull/82236)
- 改进首页、集合、指标、数据、模型页面及其空状态的字体一致性和标题层级。 [#81888](https://github.com/metabase/metabase/pull/81888)
- 在小屏幕上，相邻的高卡片拉伸整行时，首页卡片图标和标签仍垂直居中。 [#83714](https://github.com/metabase/metabase/pull/83714)
- 更新 Anchor 组件样式 [#83333](https://github.com/metabase/metabase/pull/83333)

### 其他 | 65.1-65.2

- 远程同步仅通过表的用户设置追踪已发布的表 [#84564](https://github.com/metabase/metabase/pull/84564)
- 新配置的 Git 同步仅在启用 remote-sync-collections-enabled 时显示待同步集合 [#84802](https://github.com/metabase/metabase/pull/84802)
- 即使还没有 Library，远程同步设置也提供 Library 开关；空 Library 不再引发冲突 [#84665](https://github.com/metabase/metabase/pull/84665)
- 依赖关系图新增数据操作（Action） [#84312](https://github.com/metabase/metabase/pull/84312)
- 改进请求头校验 [#82509](https://github.com/metabase/metabase/pull/82509)

</details>

## 错误修复 | 65.1-65.2

### 管理

- 修复向已授权的指定 Schema 上传 CSV 后丢失后续 CSV 上传权限的问题 [#70292](https://github.com/metabase/metabase/issues/70292)
- 修复订阅执行失败后在管理工具中仍被标为“成功”的问题 [#76853](https://github.com/metabase/metabase/issues/76853)
- 修复审计日志未记录行级安全（RLS）限制的问题 [#71604](https://github.com/metabase/metabase/issues/71604)
- 修复缺少数据库时导致 Git 导入失败的问题 [#83574](https://github.com/metabase/metabase/pull/83574)
- 修复只有启动同步任务的用户才能看到远程同步进度对话框和取消按钮的问题 [#83579](https://github.com/metabase/metabase/pull/83579)
- 远程同步：修复未导出模型数据操作（Action）、且仪表板按钮数据操作（Action）仅在完整导出时才出现的问题 [#83347](https://github.com/metabase/metabase/pull/83347)
- 修复在目标 Schema 同步完成前通过远程同步导入 GUI 模型导致列永久缺失类型的问题 [#82945](https://github.com/metabase/metabase/pull/82945)
- 修复归档父集合时远程同步未从 Git 仓库移除嵌套集合、卡片和转换的问题 [#82876](https://github.com/metabase/metabase/pull/82876)
- 修复从 CLI 运行 `mb git-sync import` 时出现“expected_branch: missing required key”错误的问题 [#82874](https://github.com/metabase/metabase/pull/82874)
- 修复重启或崩溃中断远程同步任务后，Git 同步卡在进行中状态的问题 [#82553](https://github.com/metabase/metabase/pull/82553)
- 修复慢速网络下加载“数据”标签页时，权限标签页一直被加载指示遮挡的问题 [#82633](https://github.com/metabase/metabase/pull/82633)
- 修复 `query_execution` 分区查找未限定 Schema，导致共享 Postgres 数据库且使用不同 Schema 的实例停止创建分区的问题 [#83842](https://github.com/metabase/metabase/issues/83842)

### 数据库

- 修复创建转换或更改目标到已存在表时的错误状态码：改为返回 409 替代原来的 403 [#83799](https://github.com/metabase/metabase/pull/83799)
- 修复首次数据库同步失败时仅提示“Sync failed”的问题，现显示底层错误信息 [#83042](https://github.com/metabase/metabase/pull/83042)
- 修复新数据库首次同步执行无用 FieldValues 扫描的问题，缩短同步时间并减少任务历史中的冗余记录 [#82963](https://github.com/metabase/metabase/pull/82963)
- 修复已连接 Google Drive 的管理员仍会短暂看到连接对话框的问题 [#83009](https://github.com/metabase/metabase/pull/83009)

### 嵌入

- 修复 MCP 内嵌图表 iframe 未遵循白标配置的问题 [#82818](https://github.com/metabase/metabase/issues/82818)
- MCP：修复禁用内嵌图表后仍残留损坏图表卡片的问题 [#82819](https://github.com/metabase/metabase/issues/82819)
- 修复嵌入设置指南中的“移至共享集合”和“创建示例仪表板”按钮过早点击无响应的问题（现将在共享集合加载完成后再启用）。 [#83489](https://github.com/metabase/metabase/pull/83489)
- 修复 DataAppLink 在新标签页中打开 iframe 地址的问题，改为链接到应用的 Metabase 页面；同时修复更改 queries/ 或 actions/ 时开发服务器未重新构建的问题。 [#84733](https://github.com/metabase/metabase/pull/84733)

### AI

- 修复针对迷你模型元数据的 Metabot 凭据校验问题 [#84047](https://github.com/metabase/metabase/pull/84047)
- 修复 Metabot 单轮对话超过十分钟时停止且不给出回答的问题 [#83767](https://github.com/metabase/metabase/pull/83767)
- 修复 `sql` 配置文件在 Mistral 上返回提供商 400 错误以及在 Azure Claude 上间歇出现该错误的问题 [#83786](https://github.com/metabase/metabase/pull/83786)
- 修复添加 AI 提供商时未配置迷你模型的问题 [#83139](https://github.com/metabase/metabase/pull/83139)
- 修复 AI 模型选择器缺失 DeepSeek Flash 的问题，并将已保存的 deepseek-v4-flash 设置自动映射到 DeepSeek Flash。 [#83397](https://github.com/metabase/metabase/pull/83397)
- 修复 Metabase 托管 AI 设置对话框在渲染“Metabot AI 已就绪”状态前即被卸载的问题 [#82219](https://github.com/metabase/metabase/issues/82219)
- 修复 Metabot 模型选择器缺失 Qwen3.8 Max 的问题，并使已保存设置在 OpenRouter 上保留针对 Qwen 的特殊处理 [#83522](https://github.com/metabase/metabase/pull/83522)
- 修复打开 Metabot 创建的含日期筛选器的问题时崩溃或静默丢失筛选条件的问题 [#81947](https://github.com/metabase/metabase/pull/81947)
- 修复 Metabot 无法读取包含分组维度的指标的问题 [#82951](https://github.com/metabase/metabase/pull/82951)
- 修复 Metabot 的 Slack 提醒及仪表板订阅丢失计划日期，导致每周或每月计划失效的问题。 [#83043](https://github.com/metabase/metabase/pull/83043)
- 修复 Metabot 示例数据库引用不存在的 PUBLIC Schema 导致查找失败的问题 [#82958](https://github.com/metabase/metabase/pull/82958)
- 修复 Metabot 将失败的搜索记录为成功工具调用的问题 [#82941](https://github.com/metabase/metabase/pull/82941)
- 修复 Metabot 无法向文档添加基于已保存模型的图表的问题 [#82990](https://github.com/metabase/metabase/pull/82990)
- 修复开启“禁用所有 AI 功能”后仍显示新建 AI 探索按钮的问题 [#83145](https://github.com/metabase/metabase/pull/83145)
- 修复 Metabot 思考面板将失败工具调用显示为成功完成的问题（现标为“失败”）。 [#83044](https://github.com/metabase/metabase/pull/83044)
- 修复 Slack 对话历史中纯附件消息不显示文件名的问题，现可在 Metabot 对话上下文中展示附件文件名。 [#82631](https://github.com/metabase/metabase/pull/82631)
- 修复低评分数据复杂度徽章的绿色文字与绿色背景难以辨认的问题 [#82665](https://github.com/metabase/metabase/pull/82665)
- 修复 Metabot 权限检查漏洞，防止泄露用户无权查看的查询、转换或列详情 [#80083](https://github.com/metabase/metabase/pull/80083)
- 修复 Metabot 使用不兼容指标构建出无效问题的问题 [#80391](https://github.com/metabase/metabase/issues/80391)
- 修复授权 MCP 客户端时可能返回 431 错误的问题 [#76305](https://github.com/metabase/metabase/issues/76305)

### 查询

- 修复自定义表达式报错“] 无效”的问题 [#82328](https://github.com/metabase/metabase/issues/82328)
- 修复度量描述的 Markdown 格式显示不一致的问题 [#83309](https://github.com/metabase/metabase/issues/83309)
- 修复依赖关系图错误将 Python 转换标为损坏的问题 [#82979](https://github.com/metabase/metabase/pull/82979)
- 修复使用隐式外键连接的指标在指标浏览器中出现“Column PRODUCTS.PRICE not found”错误的问题 [#72558](https://github.com/metabase/metabase/pull/72558)
- 修复隐藏一列后未保留列顺序的问题 [#82476](https://github.com/metabase/metabase/issues/82476)
- 修复包含无默认值必填变量的 SQL 问题在保存时丢失列元数据的问题 [#83734](https://github.com/metabase/metabase/issues/83734)

### 仪表板

- 修复在仪表板问题选择器中悬停于问题上时看不到验证图标的问题 [#83400](https://github.com/metabase/metabase/issues/83400)
- 修复加载时仪表板卡片有时错位散开的问题 [#83620](https://github.com/metabase/metabase/pull/83620)

### 文档

- 修复文档中新建问题对话框出现多余垂直滚动条的问题 [#81350](https://github.com/metabase/metabase/issues/81350)
- 修复文档中评论按钮未对齐的问题 [#83322](https://github.com/metabase/metabase/issues/83322)
- 修复在保存完成前离开探索并返回时错误显示旧版探索摘要文档的问题 [#82442](https://github.com/metabase/metabase/pull/82442)

### 可视化

- Safari：修复手动设置 Y 轴最小值时瀑布图布局错乱的问题 [#82032](https://github.com/metabase/metabase/issues/82032)
- 修复保存尚未可视化的问题时设置错误默认可视化类型的问题 [#83091](https://github.com/metabase/metabase/issues/83091)
- 修复在慢于 UTC 的时区按小时比较时，SmartScalar 趋势比较“vs.”标签显示错误日期的问题 [#83394](https://github.com/metabase/metabase/pull/83394)
- 修复将图表加入可视化编辑器后系列颜色发生变化的问题 [#83415](https://github.com/metabase/metabase/issues/83415)
- 修复维度值为字面字符串“null”时饼图无法渲染的问题 [#81868](https://github.com/metabase/metabase/issues/81868)
- 修复横向过度滚动表格时意外触发浏览器后退或前进的问题 [#82922](https://github.com/metabase/metabase/pull/82922)
- 修复窄布局下可视化编辑器页头截断保存按钮的问题 [#82976](https://github.com/metabase/metabase/pull/82976)
- 修复订阅中未应用普通表格可视化透视视图的问题 [#76931](https://github.com/metabase/metabase/issues/76931)

### 内容组织

- 修复邀请用户后不显示“其他用户的个人集合”的问题 [#83316](https://github.com/metabase/metabase/issues/83316)
- 修复回收站集合的本地化名称未通过 Schema 校验导致侧栏无法加载的问题 [#82581](https://github.com/metabase/metabase/pull/82581)

### 界面调整

- 修复“分享”按钮在法语、德语、西班牙语、巴西葡萄牙语等语言中的翻译错误 [#83050](https://github.com/metabase/metabase/issues/83050)
- 修复内容诊断标签页缺少夜间扫描提示与列头未对齐的问题（现提供工具提示并将类型列表头居中于图标上方）。 [#84018](https://github.com/metabase/metabase/pull/84018)
- 修复仪表板问题选择器出现横向溢出的问题 [#83544](https://github.com/metabase/metabase/issues/83544)
- 修复 CopyButton 渲染为可点击 div 而非按钮导致影响无障碍操作的问题 [#83841](https://github.com/metabase/metabase/issues/83841)
- 修复已收藏指标图标与应用其余位置不一致的问题 [#83340](https://github.com/metabase/metabase/issues/83340)
- 修复无法使用 Tab 键遍历从侧栏打开的新建集合对话框的问题 [#83338](https://github.com/metabase/metabase/issues/83338)
- 修复其他用户的个人集合界面显示问题 [#79967](https://github.com/metabase/metabase/issues/79967)
- 修复“移除维度”和“可用维度”按钮大小不一致的问题 [#83313](https://github.com/metabase/metabase/issues/83313)
- 修复计划设置采用水平布局时控件未垂直对齐的问题 [#83405](https://github.com/metabase/metabase/issues/83405)
- 修复鼠标悬停在通知提示按钮上时按钮几乎不可见的问题 [#83086](https://github.com/metabase/metabase/issues/83086)
- 修复首次点击模态对话框背景未能关闭事件对话框的问题 [#83006](https://github.com/metabase/metabase/issues/83006)
- 修复侧栏项目标签较长时书签图标位置错位的问题 [#82938](https://github.com/metabase/metabase/issues/82938)
- 修复引导页“获取帮助”按钮变窄的问题，并用更清晰的多选控件替换搜索用户筛选标签。 [#83125](https://github.com/metabase/metabase/pull/83125)
- 修复鼠标悬停或键盘聚焦在通知提示上时仍自动关闭的问题（现将暂停倒计时，离开后按剩余时间继续）。 [#82957](https://github.com/metabase/metabase/pull/82957)
- 修复“将问题移入各自仪表板”对话框渲染两层叠加遮罩的问题 [#82217](https://github.com/metabase/metabase/issues/82217)
- 修复字段排序加载指示早于排序控件出现导致 Data Studio 布局偏移的问题 [#82645](https://github.com/metabase/metabase/pull/82645)

### 其他

- 修复评论中部分快捷表情回应失败的问题 [#80470](https://github.com/metabase/metabase/issues/80470)
- 修复在数据模型页查看只读远程同步表时返回 403 的问题 [#84910](https://github.com/metabase/metabase/pull/84910)
