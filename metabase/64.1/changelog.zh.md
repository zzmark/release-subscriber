# Metabase 64.1

[官方更新日志](https://www.metabase.com/changelog/64#metabase-641)

## 本版包含哪些内容？ | 64.1

Metabase v64 主要加强安全防护并改进用户体验。

- [破坏性变更](https://www.metabase.com/changelog/64#breaking-changes--641)
- [AI 更新](https://www.metabase.com/changelog/64#ai-updates--641)
- [嵌入式分析更新](https://www.metabase.com/changelog/64#embedded-analytics-updates--641)
- [新功能](https://www.metabase.com/changelog/64#new-features--641)
- [重要界面变更](https://www.metabase.com/changelog/64#notable-ui-changes--641)
- [功能增强](https://www.metabase.com/changelog/64#enhancements--641)
- [错误修复](https://www.metabase.com/changelog/64#bug-fixes--641)

## 升级 | 64.1

### Metabase 开源版 | 64.1

- Docker 镜像：[`metabase/metabase:v0.64.1.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.64.1.x/metabase.jar)

### Metabase 商业版 | 64.1

- Docker 镜像：[`metabase/metabase-enterprise:v1.64.1.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.64.1.x/metabase.jar)

## 破坏性变更 | 64.1

- **自定义可视化** SDK v2.0 调整了多项设置。
  - 如果自定义可视化存在以下情况，升级后可能无法工作：
    - 自定义设置使用名称 `column` 或 `column_settings`，需在升级到 Metabase 64 前重命名。`column` 现在是保留名称。
    - 标识符（`id`）包含 `:` 字符。
    - 使用 `colorScheme` 属性，需改为 `renderingContext.colorScheme`。
    - 使用 `ClickObject` 的 `settings` 属性。
    - 使用 `onChangeSettings` 覆盖 Metabase 内部可视化设置。

  详细说明及修复方法见[自定义可视化更新日志](https://github.com/metabase/metabase/blob/master/enterprise/frontend/src/custom-viz/CHANGELOG.md)。

  使用自定义可视化 SDK v1.x 开发的可视化仅保证在 Metabase 62 和 63 中工作。使用 SDK v2.x 开发的可视化保证在 Metabase 64 及更高版本中工作。
- 部分 **Metabot 环境变量已移除**（对应的设置仍保留）：
  - 移除的变量包括 `MB_METABOT_CHAT_SYSTEM_PROMPT`、`MB_METABOT_NLQ_SYSTEM_PROMPT`、`MB_METABOT_SQL_SYSTEM_PROMPT`、`MB_METABOT_ADVANCED_PERMISSIONS`、`MB_METABOT_LIMIT_UNIT`、`MB_METABOT_LIMIT_RESET_RATE` 和 `MB_METABOT_QUOTA_REACHED_MESSAGE`。
  - 请通过管理界面或配置文件修改这些设置。
- Metabot **将不再生成转换**。后续将提供用 AI 生成转换的新方式。
- 获取操作表单预填值的端点改为通过 POST 请求体传递参数值，替代 URL 查询字符串。 [#77939](https://github.com/metabase/metabase/pull/77939)
- 因开关组件更新，**已移除 `switch-off` 颜色令牌**，`MetabaseColorKey` 及对外公开的 `MetabaseEmbeddingColorKeyV2` / `MetabaseEmbeddingThemeV2["colors"]` 类型均受影响。
  - 如果使用模块化嵌入 SDK 并设置了 `colors: { "switch-off": ... }`，会出现类型错误。请重命名为 `switch-unchecked`。

## AI 更新 | 64.1

- 新版 **MCP v2**
  - 全面重构并改进 MCP 服务器。
  - 提供新工具，可读写 Metabase 中几乎所有类型的对象。
  - 支持操作问题、仪表板、指标、文档、筛选器、标签页、文本卡片、提醒等各种实体。
  - AI 客户端最初仅获得读取内容和资源的最低权限。当工具需要 SQL 或投递等更高权限时，Metabase 会要求用户通过安全流程追加授权。 [#82452](https://github.com/metabase/metabase/pull/82452)
  - OAuth 同意页上每个请求的权限范围都有独立复选框，可仅授予选定权限。 [#82527](https://github.com/metabase/metabase/pull/82527)
  - 新增词汇表工具，AI 客户端可以查询业务术语的定义，避免仅根据字面表述猜测。 [#82696](https://github.com/metabase/metabase/pull/82696)
  - 使用 `your-metabase-instance-url/api/metabase-mcp` 端点将智能体连接至 MCP 服务器。如果智能体已使用旧的 MCP v1，请移除连接器后重新添加。
- **更多 AI 模型与提供商**
  - Google AI 提供商（Gemini 和 Anthropic 模型）
  - Mistral AI 提供商
  - Z.AI 提供商
  - DeepSeek AI 提供商
  - Moonshot AI 提供商
  - OpenRouter 中的 GLM 5.3、deepseek-v4-pro-0813 和 Qwen 3.8 Max 模型
  - 自托管 vLLM 模型
  - 现在可以同时连接多个提供商。
  - 在**管理 > AI > AI 设置**中连接 AI 提供商或选择模型。
- **MCP 和 CLI 分析**
  - 查看 MCP 服务器和 CLI 工具的详细使用分析，包括用量、客户端及错误等。
  - 进入**监控 > MCP 分析**或**监控 > CLI 分析**。
- **对话历史**
  - 现在可以重新打开并继续此前与 Metabot 的对话和 AI 探索。
  - 对话自动保存。
  - 要查看此前的 Metabot 对话，请打开 Metabot 侧栏，点击**时钟**图标并选择近期对话。查看 AI 探索时，进入 **+ 新建 > AI 探索**，点击右上角的**时钟**图标。
- **Metabot 支持矩形树图和箱线图**
  - Metabot 可以创建这两种最近新增的图表。
  - 如果数据适合这些图表，直接要求 Metabot 创建矩形树图或箱线图即可。
- **改善 AI 使用体验**
  - 如果模型支持，Metabot 将显示其推理过程。
  - AI 探索中的内联图表增加“保存”和“复制”按钮，支持将图表粘贴到集合、文档及仪表板。
  - 当对话接近上下文窗口上限时，Metabot 会发出提示。
  - 现在可以从 Metabot 对话创建分支，并保留原始聊天。
  - SQL 编辑器顶部新增提示词切换按钮（此前只能使用键盘快捷键）。
  - Metabot 可检测响应是否因令牌数达到上限而被截断，或对话是否已达最大迭代次数，并提示用户继续对话。
  - ……以及更多更新

<details>

<summary>更多 AI 更新……</summary>

- Bedrock 的 Metabot 连接现在可使用 AWS 默认凭据链。 [#80512](https://github.com/metabase/metabase/pull/80512)
- Metabot 支持 Anthropic 快速模式。 [#80511](https://github.com/metabase/metabase/pull/80511)
- 更改大语言模型（LLM）提供商的基础 URL 时要求凭据。 [#81450](https://github.com/metabase/metabase/pull/81450)
- 对 LLM 提供商的基础 URL 强制实施网络策略。 [#81301](https://github.com/metabase/metabase/pull/81301)
- 关闭插图时仍显示 Metabot 插图开关。 [#81871](https://github.com/metabase/metabase/pull/81871)
- 针对 AI 权限被拒绝、提供商配置错误等已知问题，Slackbot 现在会给出具体错误消息。 [#81200](https://github.com/metabase/metabase/pull/81200)
- 改进上下文窗口。 [#81133](https://github.com/metabase/metabase/pull/81133)
- Metabot：对于含错误码的非 500 错误，移除无关数据。 [#81201](https://github.com/metabase/metabase/pull/81201)
- Metabot 使用情况分析的对话视图不再自动运行图表；须点击各图表的“运行查询”按钮。 [#81215](https://github.com/metabase/metabase/pull/81215)
- 读取 LLM 提供商之前刷新设置缓存。 [#81714](https://github.com/metabase/metabase/pull/81714)
- 禁用 MCP 服务器时隐藏其 URL。 [#81195](https://github.com/metabase/metabase/pull/81195)
- Metabot 元数据遵循行级安全策略、身份模拟和路由设置。 [#80723](https://github.com/metabase/metabase/pull/80723)
- 将 Metabot 的 Slack 回答作为 Markdown 块发布。 [#80652](https://github.com/metabase/metabase/pull/80652)
- 移除“解释图表”按钮。 [#80355](https://github.com/metabase/metabase/pull/80355)
- 支持为生成对话名称等简单任务单独指定小模型。 [#78954](https://github.com/metabase/metabase/pull/78954)
- 为已购买 AI 附加组件的组织订阅启用 AI 时，显示明确的错误消息。 [#80017](https://github.com/metabase/metabase/pull/80017)
- 如果会话在对话中途过期，Metabot 现在重定向至登录页面，不再卡住或显示难以理解的错误。 [#79742](https://github.com/metabase/metabase/pull/79742)
- 当提供商拒绝完成响应时，Metabot 现在显示内容过滤提示，不再静默失败。 [#79336](https://github.com/metabase/metabase/pull/79336)
- 在 AI 探索模式下隐藏 Metabot 侧栏。 [#79574](https://github.com/metabase/metabase/pull/79574)
- 提高 Anthropic 模型的 `max_tokens`。 [#79030](https://github.com/metabase/metabase/pull/79030)
- 恢复 Metabot 调试对话中可点击的工具调用。 [#79318](https://github.com/metabase/metabase/pull/79318)
- 以动画流式展示 Metabot 响应中的 Markdown。 [#78046](https://github.com/metabase/metabase/pull/78046)
- 增加用户对话历史和可恢复的对话。 [#77549](https://github.com/metabase/metabase/pull/77549)
- 改进 Metabot 的 LLM 错误处理：更好地检测流式输出中途失败和重试，并更清楚地报告无效 JSON。 [#78003](https://github.com/metabase/metabase/pull/78003)
- 如果应用数据库是启用了 pgvector 的 Postgres，语义搜索现在可以自动使用该数据库。 [#77371](https://github.com/metabase/metabase/pull/77371)

</details>

## 嵌入式分析更新 | 64.1

- 基于 Web Components 的模块化嵌入支持自定义可视化。 [#78133](https://github.com/metabase/metabase/pull/78133)
- 集合浏览器嵌入组件支持显示“全部”集合。 [#80881](https://github.com/metabase/metabase/pull/80881)
- 在嵌入会话中隐去 Metabot 的推理链细节。
- 如果应用使用 React 18，SDK 现在会显示警告，后续版本将要求 React 19。 [#82432](https://github.com/metabase/metabase/pull/82432)

<details>

<summary>更多嵌入式分析更新……</summary>

- 将嵌入主题颜色应用到图表中手动选择的颜色。 [#81014](https://github.com/metabase/metabase/pull/81014)
- 从公开和嵌入的原生查询中移除模板标签。 [#80574](https://github.com/metabase/metabase/pull/80574)
- 从嵌入和公开端点移除未使用的数据。 [#80510](https://github.com/metabase/metabase/pull/80510)
- 在嵌入向导中自动启用实体使用的自定义可视化。 [#79183](https://github.com/metabase/metabase/pull/79183)
- 在 SDK CollectionBrowser 中，showDashboardQuestions 默认为 false。 [#78038](https://github.com/metabase/metabase/pull/78038)
- 根据 SDK 主题颜色推导深色模式配色方案。 [#77269](https://github.com/metabase/metabase/pull/77269)
- 禁用自动重跑时，允许嵌入的问题按需重新运行。 [#83595](https://github.com/metabase/metabase/issues/83595)

</details>

## 新功能 | 64.1

这些领域的新功能见 [AI 更新](https://www.metabase.com/changelog/64#ai-updates--641)和[嵌入式分析更新](https://www.metabase.com/changelog/64#embedded-analytics-updates--641)。

**数据转换**

- 转换的**索引管理器**
  - 可在 Metabase 中为转换创建的表建立和维护索引。
  - 索引可改善常用查询的性能。
  - 进入 **Data Studio > 数据转换 > [你的转换] 索引**开始使用。
- **重新运行转换 DAG**
  - 现在可以一键重新运行转换的全部上游或下游依赖。
  - 打开转换页面，点击“运行”旁的 **v** 图标，选择要运行的 DAG 部分。
- 增量转换的**回溯窗口**
  - 增量转换通常只处理晚于检查点的行，因此会遗漏迟到的数据行且不发出提示。
  - 现在可设置回溯窗口，强制增量转换重新处理检查点之前已读取的数据，以补录迟到的行。
  - 在 **Data Studio > 数据转换 > [你的转换] > 设置**中配置。

**双因素认证**

Metabase v63 引入双因素认证（2FA），v64 新增以下功能：

- **强制注册双因素认证**
  - 管理员可要求实例中的用户立即注册双因素认证，或在指定日期前完成注册。
  - 尚未启用双因素认证的用户会收到配置提示。
  - 在**管理 > 认证 > 概览 > 双因素认证**中配置。
- **查看已注册的用户**
  - 管理员现在可查看已注册和未注册双因素认证的完整用户列表。
  - 在**管理 > 认证 > 概览 > 双因素认证**中查看注册名单。

**指标维度**

现在可以为指标定义一组精选分组维度，帮助用户以合理的方式拆分指标。

- 例如，使用“收入”指标的大多数人不必查看底表的全部 135 个维度，只需按日期、客户年龄、套餐或地点等维度查看收入。因此可将这些维度设为收入指标的维度。
- 选择一个默认维度，决定指标在仪表板和指标浏览器中的显示方式。
- 可重命名维度并调整顺序，方便使用指标。
- 打开指标，切换到**维度**标签页即可开始。

**监控**

“监控”是 Metabase 新增的顶级入口，汇集原有和新增的可观测性功能，包括：

- 内容管理（依赖诊断、出错的问题、提醒管理）
- 日志与活动（任务、作业、日志）
- AI 审计（用量统计、对话，以及 v64 新增的 MCP 和 CLI 分析）

点击 Metabase 右上角的**网格**图标，然后选择**监控**查看。

**可视化易用性改进**

- 为图表增加“复制值”点击操作。
- 为图表和查询结果增加“复制到剪贴板”操作（右下角）。

**数据库功能**

- 连接 Snowflake 时支持使用受口令保护的私钥。 [#43576](https://github.com/metabase/metabase/issues/43576)
- ClickHouse 支持 Offset() 函数。 [#79177](https://github.com/metabase/metabase/issues/79177)
- BigQuery 驱动支持 Google Cloud Universe Domain。 [#68607](https://github.com/metabase/metabase/pull/68607)
- SQL Server 和 Azure SQL 连接支持 Microsoft Entra ID（Azure AD）认证。Metabase 现已包含此认证所需的 MSAL4J 库。 [#37493](https://github.com/metabase/metabase/issues/37493)

## 重要界面变更 | 64.1

- 更新了多个组件的外观，颜色、尺寸和字体可能略有变化。
- 调整了仪表板数字卡片和趋势卡片的样式。其中数字卡片标题重新显示在数字下方。
- 指标和模型不再自动固定到集合顶部。
- 集合中的置顶项目不再支持以可视化形式显示。
- 仪表板自动刷新配置已移至仪表板的**三点**菜单。
- 远程同步分支选择器已从 Metabase 各页面的页头移至“管理 > 远程同步”。仍可在各页面*查看*分支，但须前往管理页面才能更改。
- 以下功能已移至应用新增的**监控**区域：
  - 从 Data Studio 移至“监控”：
    - 依赖诊断（此前位于 Data Studio）
  - 从“管理 > 工具”移至“监控”：
    - 出错的问题
    - 提醒管理
    - 任务（现称“后台任务”）
    - 作业（现称“计划作业”）
    - 日志（现称“应用日志”）
    - 模型缓存日志（现称“模型持久化日志”）
  - 从“管理 > AI”移至“监控”：
    - 使用审计
    - 对话
- 多项 Data Studio 功能调整了位置和名称：
  - “表”现称“已连接的数据”。
  - v59–63 中的“资源库”现称“语义层”。
  - “转换”现称“数据转换”。
  - 依赖诊断移至新增的“监控”区域。
- 允许的图片和 iframe 域名设置现位于“管理 > 设置 > 域名”。
- 账户级双因素认证设置和密码设置已整合至“你的账户 > 认证”。

## 功能增强 | 64.1

- 新的透视表后端实现显著改善性能。目前需手动启用，试用时将 `MB_USE_NATIVE_PIVOT_TABLES` 设为 `true`。
- 集合改进：
  - 在集合内筛选和搜索项目。
  - 缩小置顶区域。
  - 按住 Shift 点击可批量选取项目，按 Delete 或退格键移至回收站，按 Esc 取消。
- 资源库支持批量操作。 [#74701](https://github.com/metabase/metabase/issues/74701)
- 在数据参考中显示资源库。 [#74700](https://github.com/metabase/metabase/issues/74700)
- 在资源库中显示表的发布者和发布日期。 [#79074](https://github.com/metabase/metabase/issues/79074)
- 在 Data Studio 增加转换启用开关。可禁用转换以避免意外费用。
- 转换作业页面增加作业状态列。
- 为数据库、schema 和表提供便于阅读的永久链接。 [#8657](https://github.com/metabase/metabase/issues/8657)
- 在未同步内容警告中列出实际未同步的内容。
- 提醒现在必须指定时间，以免所有提醒都安排在上午 8 点。
- 改善 PDF 订阅中可视化图表的质量。
- 订阅的 PDF 中保留表格文字换行设置。
- 设置订阅时显示所有已连接的参数。

<details>

<summary>更多功能增强……</summary>

### 管理

- 只从 Slack 主机下载 Slackbot 文件。 [#82320](https://github.com/metabase/metabase/pull/82320)
- 明确地图瓦片服务器 URL 的设置说明，提醒用户避免将私钥嵌入 URL。 [#81835](https://github.com/metabase/metabase/pull/81835)
- 白标定制：邮件附件及内联图片文件名硬编码了 metabase_ 前缀。 [#81963](https://github.com/metabase/metabase/issues/81963)
- 按租户限定租户端点及定时推送接收人。 [#81765](https://github.com/metabase/metabase/pull/81765)
- 新增 map-tile-server-allowed-networks 设置。 [#81243](https://github.com/metabase/metabase/pull/81243)
- 更改频率时，计划选择器保留已选时间和日期，不再重置为默认值。 [#80758](https://github.com/metabase/metabase/pull/80758)
- 针对“基础”实体已不存在或停用时的凭据撤销，提供更明确的说明。 [#80556](https://github.com/metabase/metabase/pull/80556)
- 在用户端点及属性处理中一致地对待 API 密钥用户。 [#78976](https://github.com/metabase/metabase/pull/78976)
- 启用多租户时，权限图 API 隐藏所有租户组和租户用户。 [#74973](https://github.com/metabase/metabase/pull/74973)
- 改进会话管理。 [#80243](https://github.com/metabase/metabase/pull/80243)
- 在通用 OIDC 提供商中检查 email_verified 声明。 [#80269](https://github.com/metabase/metabase/pull/80269)
- 仅为具有渠道写入权限的调用者序列化渠道详细信息。 [#80057](https://github.com/metabase/metabase/pull/80057)
- 安全中心支持 Markdown 渲染。 [#79737](https://github.com/metabase/metabase/pull/79737)
- 默认显示提醒管理中的所有标签页。 [#79166](https://github.com/metabase/metabase/pull/79166)
- 远程同步已发布表时仅导出用户编辑过的字段元数据，以减少文件数量并缩短同步时间。 [#76843](https://github.com/metabase/metabase/pull/76843)
- 根据请求方法，通过请求体或参数接收 JWT。 [#75656](https://github.com/metabase/metabase/pull/75656)
- 安全中心公告增加各版本的下载链接。 [#77677](https://github.com/metabase/metabase/pull/77677)
- 在 OAuth 同意页显示重定向目标。 [#77578](https://github.com/metabase/metabase/pull/77578)
- 更新 OIDC 组映射并重新设计设置页。 [#81833](https://github.com/metabase/metabase/issues/81833)
- 自托管实例运行存在严重漏洞的 Metabase 版本时，向管理员显示“立即升级”横幅。 [#82214](https://github.com/metabase/metabase/pull/82214)

### 数据库

- 清空描述、语义类型（移除外键）或外键目标的操作结果现在可在同步后保留。 [#82246](https://github.com/metabase/metabase/pull/82246)
- 改进 Oracle 驱动对 JDBC URL 的解析。 [#80043](https://github.com/metabase/metabase/pull/80043)
- 将 ClickHouse 身份模拟角色作为单个标识符引用。 [#80820](https://github.com/metabase/metabase/pull/80820)
- SQL Server 转换目标表将 :type/Text 列创建为 nvarchar(max)，替代已弃用的 text 类型。 [#78861](https://github.com/metabase/metabase/pull/78861)
- 从 Redshift 连接 URL 中取出用户名和密码，写入专用字段，避免放入额外的 JDBC 选项。 [#78412](https://github.com/metabase/metabase/pull/78412)
- 在后端执行 50 MB 的 CSV 上传限制。 [#77363](https://github.com/metabase/metabase/pull/77363)

### 查询

- 改进 result_metadata.settings 的错误处理。 [#80909](https://github.com/metabase/metabase/pull/80909)
- 当无法跨库连接表或数据库时，数据选择器会通过提示说明原因。 [#78673](https://github.com/metabase/metabase/pull/78673)
- 在数据选择器的搜索结果中滤除其他用户的个人集合。 [#78353](https://github.com/metabase/metabase/pull/78353)
- 重新处理转换的完整上下游依赖 DAG。 [#76974](https://github.com/metabase/metabase/pull/76974)
- 为 SQL 驱动新增基于分组集的透视表编译路径，提高透视表查询性能。 [#76560](https://github.com/metabase/metabase/pull/76560)

### 可视化

- 为自定义可视化插件设置添加命名空间，避免插件覆盖 Metabase 内部的可视化设置。 [#81181](https://github.com/metabase/metabase/pull/81181)
- 在适用的钻取场景中保留自定义可视化。 [#79325](https://github.com/metabase/metabase/pull/79325)
- 拒绝在自定义可视化插件标识符中使用冒号。 [#81886](https://github.com/metabase/metabase/pull/81886)
- 将自定义可视化的 checkRenderable 设为可选。 [#81884](https://github.com/metabase/metabase/pull/81884)
- 在堆叠条形图中显示百分比，替代原始值。 [#67702](https://github.com/metabase/metabase/issues/67702)
- 自定义可视化 SDK 2.0。 [#78354](https://github.com/metabase/metabase/pull/78354)
- 在矩形树图中省略负值，避免产生错误百分比。 [#77601](https://github.com/metabase/metabase/pull/77601)
- 保留矩形树图中最大分块的实际占比，避免舍入为 100%。 [#77602](https://github.com/metabase/metabase/pull/77602)
- 如果 Excel 字符串以 `= + - @` 中的字符开头，避免将其当作公式。 [#81258](https://github.com/metabase/metabase/pull/81258)

### 组织管理

- 远程同步资源库时也同步词汇表条目，支持导出、导入和只读锁定。 [#82390](https://github.com/metabase/metabase/pull/82390)

### 其他

- 允许没有临时查询编写权限的用户向文档添加卡片。 [#80775](https://github.com/metabase/metabase/pull/80775)
- 更新“如何使用 Metabase”。 [#79024](https://github.com/metabase/metabase/pull/79024)
- “邀请查看”的组选择器列出所有组，并标明哪些组已经有权访问该仪表板或问题。 [#77898](https://github.com/metabase/metabase/pull/77898)
- 使用 JetBrains Mono 作为代码字体。 [#82278](https://github.com/metabase/metabase/pull/82278)
- 瓦片端点拒绝隐式连接的字段引用。 [#80480](https://github.com/metabase/metabase/pull/80480)
- 要求 API 端点显式声明 schema。 [#79521](https://github.com/metabase/metabase/pull/79521)
- 在初始设置流程中增加 AI 提供商配置步骤。 [#78001](https://github.com/metabase/metabase/pull/78001)
- 序列化时重新映射增量转换检查点筛选字段的 ID。 [#78666](https://github.com/metabase/metabase/pull/78666)
- 从分段和度量 API 中移除多余的表 ID。 [#77716](https://github.com/metabase/metabase/pull/77716)
- 改善文档读写性能。 [#76018](https://github.com/metabase/metabase/pull/76018)
- 改进 SVG 处理。 [#80249](https://github.com/metabase/metabase/pull/80249)
- 使用 Postgres 作为应用数据库时，对 query_execution 表进行分区。 [#78497](https://github.com/metabase/metabase/pull/78497)
- 发布时增加 LTS Docker 标签。 [#77885](https://github.com/metabase/metabase/pull/77885)
- 在 Quartz 不可用时改进队列处理。 [#78145](https://github.com/metabase/metabase/pull/78145)
- 读取配置文件时，如果 `config.yml` 不存在，则尝试读取 `config.yaml`。 [#73552](https://github.com/metabase/metabase/issues/73552)
- 持久化队列。 [#76352](https://github.com/metabase/metabase/pull/76352)

### 界面细节改进

- 度量和分段描述字段使用 Markdown。 [#80490](https://github.com/metabase/metabase/issues/80490)
- 修复撤销通知提示的位置偏差。 [#82045](https://github.com/metabase/metabase/pull/82045)
- 将对话用户组链接到筛选后的用量统计页。 [#81869](https://github.com/metabase/metabase/pull/81869)
- 将 SSO 认证设置页面划分为卡片区块。 [#81750](https://github.com/metabase/metabase/pull/81750)
- 重新设计数据库缓存设置界面。 [#80034](https://github.com/metabase/metabase/pull/80034)
- OpenRouter 提供商标志更新为新版品牌标识。 [#80253](https://github.com/metabase/metabase/pull/80253)
- 修复搜索筛掉一整组选项时，分组选择项上方出现多余分隔线的问题。 [#80197](https://github.com/metabase/metabase/pull/80197)
- 统一查询构建器面包屑导航的文字大小。 [#79889](https://github.com/metabase/metabase/pull/79889)
- 合并账户密码与安全标签页。 [#79677](https://github.com/metabase/metabase/pull/79677)
- 可视化不可用时，较长的通知提示支持换行。 [#79766](https://github.com/metabase/metabase/pull/79766)
- 表名较长时仍将移除表按钮保留在同一行。 [#79760](https://github.com/metabase/metabase/pull/79760)
- 增加 Data Studio 指南页面并重新组织侧栏导航。 [#76707](https://github.com/metabase/metabase/pull/76707)
- 当 Metabot 的响应没有文本时隐藏复制操作。 [#79727](https://github.com/metabase/metabase/pull/79727)
- 对齐增量转换提醒中的图标与文字。 [#79681](https://github.com/metabase/metabase/pull/79681)
- 修复开关组件标签紧贴开关的问题。 [#78685](https://github.com/metabase/metabase/issues/78685)
- 调整分享弹窗样式，将“复制链接”和“嵌入”按钮移至操作列表上方。 [#78584](https://github.com/metabase/metabase/pull/78584)
- 互换仪表板“订阅”和“自动刷新”操作的位置。 [#78063](https://github.com/metabase/metabase/pull/78063)
- AI 审计的对话表支持横向滚动。 [#78378](https://github.com/metabase/metabase/pull/78378)
- 调整 model-illustration.svg，使其适配浅色和深色模式。 [#68072](https://github.com/metabase/metabase/pull/68072)
- 表格加载骨架屏改用图案。 [#78361](https://github.com/metabase/metabase/pull/78361)
- 在实体选择器中显示加载骨架屏。 [#78160](https://github.com/metabase/metabase/pull/78160)
- 在记录详情 URL 中使用表的 slug。 [#78126](https://github.com/metabase/metabase/pull/78126)
- MCP 分析中的工具调用列表支持分页和排序。 [#77599](https://github.com/metabase/metabase/pull/77599)
- 将远程同步的分支切换移至“设置”，并为破坏性操作增加保护措施。 [#77286](https://github.com/metabase/metabase/pull/77286)
- 更新图表中时间线事件的展示界面。 [#76381](https://github.com/metabase/metabase/pull/76381)
- 在邀请、创建和编辑用户的表单中，将组选择下拉框改为多选。 [#76648](https://github.com/metabase/metabase/pull/76648)
- 更新侧边面板样式并增加带圆角的内嵌变体。 [#82747](https://github.com/metabase/metabase/pull/82747)

</details>

## 错误修复 | 64.1

### 管理

- 从 Postgres 切换至 BigQuery 时抛出 URL 格式错误异常。 [#77480](https://github.com/metabase/metabase/issues/77480)
- PUT /api/setting/last-used-native-database-id 返回 500。 [#76900](https://github.com/metabase/metabase/issues/76900)
- 更改允许加载 iframe 和图片的域名后，页面不会重新加载。 [#80489](https://github.com/metabase/metabase/issues/80489)
- 快速切换管理设置时发生竞态，保存失败可能导致最新更改丢失。 [#80737](https://github.com/metabase/metabase/pull/80737)
- reset-password 命令行工具为已停用用户生成不可用的令牌。 [#77561](https://github.com/metabase/metabase/issues/77561)
- 打开数据库表时权限路由失败。 [#81324](https://github.com/metabase/metabase/issues/81324)
- 界面无法设置或正确显示短于 1 小时的缓存时长。 [#79173](https://github.com/metabase/metabase/issues/79173)
- 使用已弃用驱动时，管理界面出现两条垂直滚动条。 [#77949](https://github.com/metabase/metabase/issues/77949)
- JWT SSO 和多租户：即使 JWT 携带现有租户的有效 `@tenant` 声明，也可能间歇性地创建非租户（内部）用户。 [#78413](https://github.com/metabase/metabase/issues/78413)
- 无法通过界面保存 Webhook 目标。 [#74812](https://github.com/metabase/metabase/issues/74812)
- SAML 身份验证成功后，日志会记录用户的姓和名 [#75322](https://github.com/metabase/metabase/issues/75322)
- 安全中心处于错误状态时布局错乱 [#76888](https://github.com/metabase/metabase/issues/76888)
- 租户头像显示为问号 [#73910](https://github.com/metabase/metabase/issues/73910)
- 远程同步提示“使用了未纳入远程同步的内容”，阻止配置，但用户无法找出阻塞项（已转为项目跟踪） [#78978](https://github.com/metabase/metabase/issues/78978)
- 新增 `MB_READABLE_PATHS` 和 `MB_WRITABLE_PATHS` 设置，限制 Metabase 可读写的配置文件路径，缓解文件读取安全问题 [#81794](https://github.com/metabase/metabase/pull/81794)
- 修复具有设置访问权限的非管理员可以修改 OIDC 提供商设置并以任意用户（包括管理员）身份登录的安全问题 [#83461](https://github.com/metabase/metabase/pull/83461)
- v64 对 `query_execution` 表进行分区后，会保留升级前的所有历史记录，两年后才删除 [#82740](https://github.com/metabase/metabase/issues/82740)
- 修复 pgvector 数据库凭据（用户名和密码）可能以明文出现在应用日志和错误消息中的安全问题 [#82930](https://github.com/metabase/metabase/pull/82930)
- 修复重命名或移动集合后，远程同步未更新集合内项目的仓库路径的问题 [#82865](https://github.com/metabase/metabase/pull/82865)
- 修复嵌套参数值来源卡片可能泄露用户无权查看的卡片值的安全问题 [#82600](https://github.com/metabase/metabase/pull/82600)
- 非管理员用户无法创建提醒 [#78101](https://github.com/metabase/metabase/issues/78101)
- OAuth 服务现在会在注册和授权时拒绝未注册的权限范围或空范围，并拒绝无权限范围的持有者令牌，修复通配权限范围导致的权限提升问题 [#82498](https://github.com/metabase/metabase/pull/82498)

### 数据库

- 无法更改 v42 之前创建的 Snowflake 连接的默认 schema [#65493](https://github.com/metabase/metabase/issues/65493)
- BigQuery 在跨越夏令时向前拨钟时，datetimeDiff(a, b, “day”) 的结果少一天 [#82193](https://github.com/metabase/metabase/issues/82193)
- 大规模 Databricks 启用多个目录时，IN 元组比较拖慢字段同步，每个 schema 约需 3.5 分钟 [#79504](https://github.com/metabase/metabase/issues/79504)
- SQL Server 增量转换的目标表从源表继承 IDENTITY 属性时，转换失败 [#77539](https://github.com/metabase/metabase/pull/77539)
- BigQuery 数据源似乎忽略了“Project ID (Override)”属性 [#73271](https://github.com/metabase/metabase/issues/73271)
- 修复常规同步错误包含用户已在表元数据或 Data Studio 中隐藏的表的问题 [#83494](https://github.com/metabase/metabase/pull/83494)
- 修复 Druid 驱动对主机和端口值的校验问题，防止额外 JDBC 连接属性引发服务端请求伪造和凭据泄露 [#83286](https://github.com/metabase/metabase/pull/83286)
- Snowflake 驱动的 HTTP 连接池泄漏，重启之前所有查询均被阻塞 [#83093](https://github.com/metabase/metabase/issues/83093)
- Metabase 解析用户定义的数据类型别名时错误地使用别名，而非底层类型 [#62335](https://github.com/metabase/metabase/issues/62335)
- 修复 ClickHouse 拒绝对 `system.data_skipping_indices` 执行 `SELECT` 导致所有请求的索引验证均失败的问题，改用 `SHOW CREATE TABLE` 读取索引并在界面显示错误 [#82573](https://github.com/metabase/metabase/pull/82573)
- 调整错误消息中受阻表 ID 的格式，使用不带千位分隔符的数字 [#82772](https://github.com/metabase/metabase/pull/82772)
- 已删除和已归档的表留下孤立的外键关系，阻碍 Data Studio 执行查找和替换 [#82615](https://github.com/metabase/metabase/issues/82615)

### 性能

- 首次启动应用数据库时，未释放的 JDBC 保存点拖慢审计数据库同步 [#77562](https://github.com/metabase/metabase/pull/77562)
- 修复表较多的实例上，非管理员调用集合项目或元数据端点时可能耗时数分钟的问题 [#83443](https://github.com/metabase/metabase/pull/83443)

### 运维

- 应用数据库的 c3p0 连接池在启动时未分派连接获取任务，获取连接会静默超时 30 秒，随后自行恢复 [#81440](https://github.com/metabase/metabase/issues/81440)
- 将序列化内容导入旧版 Metabase 可能损坏内容，且没有警告 [#78849](https://github.com/metabase/metabase/issues/78849)
- 自适应缓存策略忽略“最短查询时长”，缓存了所有查询 [#78340](https://github.com/metabase/metabase/issues/78340)
- 延长取消 Git 同步时短暂出现的灰色错误消息的显示时间 [#79029](https://github.com/metabase/metabase/issues/79029)
- 如果带有自定义下拉列表的 SQL 变量使用已删除数据库中的问题，序列化会失败 [#62297](https://github.com/metabase/metabase/issues/62297)
- 序列化导入后，引用其他问题的原生查询问题被标记为已修改 [#77516](https://github.com/metabase/metabase/issues/77516)
- 序列化会重置“last_used_at”，导致自动移入回收站功能失效 [#56115](https://github.com/metabase/metabase/issues/56115)
- 缓存刷新失败（例如结果过大）后未释放刷新租约，系统持续返回过期缓存 [#78075](https://github.com/metabase/metabase/issues/78075)
- 有超过 18,000 项差异时，远程同步推送界面卡住 [#77767](https://github.com/metabase/metabase/issues/77767)
- 序列化导出可能生成内容缺失或引用悬空的归档，直到导入时才报错 [#76763](https://github.com/metabase/metabase/pull/76763)
- 邮件提醒和订阅移除了表格摘要上的链接（此前整张表都是链接） [#34165](https://github.com/metabase/metabase/issues/34165)
- 永久删除仪表板时，其订阅也会被删除 [#81667](https://github.com/metabase/metabase/issues/81667)
- 为仪表板创建公开链接后，远程同步未将其标记为已更改 [#83004](https://github.com/metabase/metabase/issues/83004)
- 序列化导入后，JOIN 条件中的自定义表达式字面值失效 [#71792](https://github.com/metabase/metabase/issues/71792)

### 嵌入

- 可编辑仪表板在点击编辑后折叠 [#77509](https://github.com/metabase/metabase/issues/77509)
- 问题加载期间 SDK 加载指示器位置偏移 [#61539](https://github.com/metabase/metabase/issues/61539)
- 远程同步未复制卡片的嵌入设置（发布状态和参数），在只读实例上更新嵌入时界面和 API 均报授权错误 [#72752](https://github.com/metabase/metabase/issues/72752)
- 嵌入式 SDK 的 `useMetabot()` 在 Metabot 打开 SQL 编辑器时只显示结果窗口 [#76821](https://github.com/metabase/metabase/issues/76821)
- 传给 `MetabaseProvider` 的全局 `dashboardCardMenu` 插件不生效 [#76896](https://github.com/metabase/metabase/issues/76896)
- 嵌入结账向导未加载仪表板 [#76691](https://github.com/metabase/metabase/issues/76691)
- 为登录和退订页面设置较大的自定义图像可能拖慢从不展示该图像的嵌入页面 [#82605](https://github.com/metabase/metabase/issues/82605)
- 修复 `mapQuestionClickActions` SDK 插件的自定义操作未出现在 `EditableDashboard` 点击操作弹层的问题 [#82832](https://github.com/metabase/metabase/pull/82832)
- 修复带模板标签的原生 SQL 操作生成类型化 schema 时发生的错误（PersistentArrayMap nth 错误） [#82488](https://github.com/metabase/metabase/pull/82488)
- 修复在类型化 schema API 中包含资料库子集合时出现的错误 [#82513](https://github.com/metabase/metabase/pull/82513)
- 修复查询尚未完成时，`InteractiveQuestion` 和 `StaticQuestion` 短暂显示“运行代码”的空状态的问题，期间显示加载指示器 [#82693](https://github.com/metabase/metabase/pull/82693)
- 对于已归档或已移入回收站的卡片，嵌入式和公开仪表板不再返回行或数据 [#82529](https://github.com/metabase/metabase/pull/82529)
- 撤销对嵌入设置的合并开关调整，为不同嵌入方式恢复各自的设置 [#82570](https://github.com/metabase/metabase/pull/82570)

### AI

- Slackbot 上传失败时会将驱动的原始错误传递给模型 [#81202](https://github.com/metabase/metabase/pull/81202)
- Metabot 在自动修正 SQL 时错误地给标识符加引号，导致 Snowflake 等区分大小写的方言无法解析列 [#79674](https://github.com/metabase/metabase/pull/79674)
- Metabot 展示推理过程时，搜索工具会将单词查询拆成一个个字母 [#80107](https://github.com/metabase/metabase/pull/80107)
- Metabot 生成无效的 Slack 响应后停止回复 [#74943](https://github.com/metabase/metabase/issues/74943)
- 调整基于已保存问题或模型构建的多阶段问题时，Metabot 会生成无效查询 [#78799](https://github.com/metabase/metabase/pull/78799)
- Metabot 的同比增长查询在聚合处失败，提示需要数字 [#78494](https://github.com/metabase/metabase/issues/78494)
- 在 AI 功能连接页面无法选择 Sonnet 5 [#77637](https://github.com/metabase/metabase/pull/77637)
- 修复列值缓存列表被截断时，Metabot 静默构建错误筛选条件并返回错误查询结果的问题 [#82961](https://github.com/metabase/metabase/pull/82961)
- 修复升级至 v0.64 后 MCP 客户端断连的问题。系统不再强制撤销旧版 OAuth 令牌；令牌已过期或已撤销时正确返回 `invalid_grant`，使客户端重新认证 [#82950](https://github.com/metabase/metabase/pull/82950)
- 询问仪表板的筛选器时，Metabot 现在可以查看并描述它们 [#82959](https://github.com/metabase/metabase/pull/82959)
- 修复在管理 > AI > 自定义中使用默认图标启用 Metabot 插图后，插图开关消失的问题 [#82946](https://github.com/metabase/metabase/pull/82946)
- Slack 中的 Metabot 未使用系统提示词 [#79593](https://github.com/metabase/metabase/issues/79593)

### 查询

- 转换检查器中点击分析卡片打开问题时，可视化类型发生变化（饼图变为条形图） [#79794](https://github.com/metabase/metabase/issues/79794)
- 在 Postgres 中，使用 convertTimezone 的日期按报告时区显示 [#27186](https://github.com/metabase/metabase/issues/27186)
- 按需加载的字段值可能长时间无法显示 [#81753](https://github.com/metabase/metabase/pull/81753)
- 即使两个时区等效，系统也会显示时区不匹配的警告 [#14040](https://github.com/metabase/metabase/issues/14040)
- 在指标浏览器中选择指标会导致 /api/activity/recents 返回 HTTP 500 [#79571](https://github.com/metabase/metabase/issues/79571)
- 显示时间序列图表时，SQL 查询编辑器变慢 [#63819](https://github.com/metabase/metabase/issues/63819)
- 对于使用数据沙箱的用户，系统会静默撤销模型元数据覆盖设置（如重命名列或语义类型） [#79060](https://github.com/metabase/metabase/issues/79060)
- SQL 解析超时处理器因指标 `:metabase-sql-parsing/timeouts` 未注册而崩溃，掩盖真正的超时错误 [#77084](https://github.com/metabase/metabase/issues/77084)
- 创建自定义列后，来自不同连接的同名字段无法区分 [#76986](https://github.com/metabase/metabase/issues/76986)
- 未选择任何表时运行 Python 转换会返回未知错误 [#78092](https://github.com/metabase/metabase/issues/78092)
- 将日期时间分组设为“不分箱”时，数据仍按天分箱 [#72206](https://github.com/metabase/metabase/issues/72206)
- 工具提示消失时跳到视口左上角 [#77927](https://github.com/metabase/metabase/issues/77927)
- 通过复制的上传数据模型更新 CSV 数据时，会修改原模型或表 [#76147](https://github.com/metabase/metabase/issues/76147)
- 在表与地图映射下拉框中输入超过两个字母后，搜索框消失 [#77946](https://github.com/metabase/metabase/pull/77946)
- 修复在 v64 之前创建的指标升级后可能丢失默认维度和时间单位的问题 [#82596](https://github.com/metabase/metabase/pull/82596)
- 修复已有指标的维度显示名称，隐式连接的维度名称现在包含连接外键名称，避免重复的“ID”标签 [#79620](https://github.com/metabase/metabase/pull/79620)
- 对大型 schema，SQL 编辑器输入响应耗时约为 v54 之前 Ace 编辑器的两倍，在显示结果时更慢 [#77377](https://github.com/metabase/metabase/issues/77377)

### 仪表板

- 深色主题下，仪表板标签页的滚动按钮显示浅色渐变 [#82215](https://github.com/metabase/metabase/issues/82215)
- Metabase 部署在子路径时，刷新页面后仪表板未保留所选标签页 [#76946](https://github.com/metabase/metabase/issues/76946)
- 部分日期列的点击行为不生效 [#72863](https://github.com/metabase/metabase/issues/72863)
- 仪表板表格中的 varchar 列排序错误 [#67756](https://github.com/metabase/metabase/issues/67756)
- 复制出的仪表板标签页与原标签页共用页头筛选器 [#77002](https://github.com/metabase/metabase/issues/77002)
- 将附有 PDF 的 Slack 订阅发到私信时，消息中缺少 PDF 和可视化 [#78263](https://github.com/metabase/metabase/pull/78263)
- 尝试更新问题时，错误消息却提示用户正在移动问题 [#82617](https://github.com/metabase/metabase/issues/82617)
- 用点击行为更新仪表板筛选器时，该行为作用于表格所有行，未限定在所选列，导致其他列无法下钻或拆分 [#82956](https://github.com/metabase/metabase/issues/82956)

### 文档

- 文档中嵌入的卡片名称输入框缺少选区高亮 [#82494](https://github.com/metabase/metabase/issues/82494)
- 文档可视化设置侧栏中的关闭按钮位置错误 [#81348](https://github.com/metabase/metabase/issues/81348)
- 删除评论编辑器内的文本后，浮动菜单的工具提示出现在屏幕左上角 [#76365](https://github.com/metabase/metabase/issues/76365)
- 没有根集合整理权限的用户在现有文档中新建图表时无法保存 [#81837](https://github.com/metabase/metabase/issues/81837)

### 可视化

- 条形已在屏幕内显示，条形图仍提示所有数据点均在屏幕外 [#81721](https://github.com/metabase/metabase/pull/81721)
- 用于地图映射的维度值不唯一时，导出和订阅中的网格地图呈现单一颜色 [#80354](https://github.com/metabase/metabase/pull/80354)
- 图表首次渲染后，图例才闪现出来 [#79458](https://github.com/metabase/metabase/pull/79458)
- PDF 或邮件导出中的饼图未居中，图例遭截断 [#77303](https://github.com/metabase/metabase/pull/77303)
- 宽幅工具提示中的内容无法完整查看 [#68337](https://github.com/metabase/metabase/issues/68337)
- 将“在线上显示数据点”设为自动时，仅有一个数据点的拆分系列未显示该点 [#76723](https://github.com/metabase/metabase/issues/76723)
- 可视化设置的颜色选择器中，灰色出现两次 [#80823](https://github.com/metabase/metabase/issues/80823)
- 拖动时间轴时高亮的条形与查询结果不一致 [#58049](https://github.com/metabase/metabase/issues/58049)
- 趋势可视化无法用于 MongoDB 原生查询 [#80751](https://github.com/metabase/metabase/pull/80751)
- 即使禁用了下载，带 Visualizer 设置的问题仍在仪表板上显示下载选项 [#64333](https://github.com/metabase/metabase/issues/64333)
- 使用不含时区的字符串时，轴标签错误，与工具提示不一致 [#56580](https://github.com/metabase/metabase/issues/56580)
- 用于地图映射的维度值不唯一时，地图绘制错误 [#69659](https://github.com/metabase/metabase/issues/69659)
- 列基数缓存键冲突导致默认未应用透视表 [#48874](https://github.com/metabase/metabase/issues/48874)
- 刷新后自定义可视化恢复为标准可视化 [#76065](https://github.com/metabase/metabase/issues/76065)
- 详情组件缺少描述属性 [#68682](https://github.com/metabase/metabase/issues/68682)
- “条形”漏斗图显示空工具提示 [#76933](https://github.com/metabase/metabase/issues/76933)
- 透视表未按自定义表达式筛选 [#79023](https://github.com/metabase/metabase/issues/79023)
- 桑基图的点击行为可能将错误的节点值传给仪表板筛选器 [#78113](https://github.com/metabase/metabase/issues/78113)
- 在图表设置弹层中按 Esc 会提交新值 [#75868](https://github.com/metabase/metabase/issues/75868)
- 导出为 PDF 时，趋势图颜色错误 [#77001](https://github.com/metabase/metabase/issues/77001)
- 订阅预览中的 X 轴标签随浏览器窗口宽度变化而时隐时现 [#68049](https://github.com/metabase/metabase/issues/68049)
- 分类映射被处理两次，导致订阅中的横向条形图报“未找到系列” [#82654](https://github.com/metabase/metabase/issues/82654)

### 组织管理

- “附件最多可包含 2,000 行数据”是硬编码的错误说明 [#79861](https://github.com/metabase/metabase/issues/79861)
- 通过 POST /api/user 创建用户时，未同步创建其个人集合 [#78430](https://github.com/metabase/metabase/issues/78430)
- 从 Pro 降级后，资料库的处理方式不一致 [#73143](https://github.com/metabase/metabase/issues/73143)
- 访问 ID 为无效非数字值的实体时，一直显示加载指示器且没有错误提示 [#78725](https://github.com/metabase/metabase/issues/78725)
- 无法将项目拖入其当前所在集合的子集合 [#37329](https://github.com/metabase/metabase/issues/37329)
- 设置订阅时缺少时区详情 [#69496](https://github.com/metabase/metabase/issues/69496)
- 关闭“在首页显示欢迎消息”后，欢迎消息仍在首页显示 [#76325](https://github.com/metabase/metabase/issues/76325)
- 设置提醒时，翻译后的分钟单位显示为插值占位符 [#77265](https://github.com/metabase/metabase/issues/77265)
- 修复远程同步未正确同步指标维度变化的问题，并为开放维度整理功能之前的指标生成稳定的维度 ID [#82751](https://github.com/metabase/metabase/pull/82751)
- 修复尚无个人集合的新实例调用 `GET /api/collection` 时返回 500 的错误 [#83130](https://github.com/metabase/metabase/pull/83130)

### 报告

- Slack 或邮件提醒中的列名不正确 [#71069](https://github.com/metabase/metabase/issues/71069)
- 下载文件未采用透视表设置的货币符号格式 [#75877](https://github.com/metabase/metabase/issues/75877)
- 某个 `table.columns` 条目与结果列不再匹配时，导出会丢弃列可见性和顺序设置 [#75791](https://github.com/metabase/metabase/issues/75791)
- 关闭“新建事件”对话框时也会关闭“事件”对话框 [#80427](https://github.com/metabase/metabase/issues/80427)
- 自定义背景色的填充按钮在禁用时显示为彩色背景上的深色文字 [#79914](https://github.com/metabase/metabase/issues/79914)
- 空仪表板上的“导出为 PDF”按钮点击后无响应 [#79301](https://github.com/metabase/metabase/issues/79301)
- 仪表板卡片数据尚未加载时，复制标签页会导致崩溃 [#78876](https://github.com/metabase/metabase/issues/78876)
- 在深色模式下创建新事件，日期选择器无法显示所有月份 [#77094](https://github.com/metabase/metabase/issues/77094)
- 打印带图表的文档时，页边距增大且图表缩小 [#74181](https://github.com/metabase/metabase/issues/74181)

### 其他

- 在未保存的 SQL 问题或文档中无法导航到管理区域 [#82316](https://github.com/metabase/metabase/issues/82316)
- 问题提醒对话框中的“立即发送”按钮始终可用 [#79881](https://github.com/metabase/metabase/issues/79881)
- 深色主题下，提醒管理中当前标签页的计数徽标难以辨认 [#80125](https://github.com/metabase/metabase/issues/80125)
- 模型元数据编辑器存在界面问题 [#79711](https://github.com/metabase/metabase/issues/79711)
- 打开编辑侧栏时，旁边的仪表板页头被压缩 [#79431](https://github.com/metabase/metabase/pull/79431)
- 切换数据库类型时，数据库表单被清空 [#74569](https://github.com/metabase/metabase/issues/74569)
- 长指标名称在 `browse/metrics` 表格中溢出 [#78583](https://github.com/metabase/metabase/issues/78583)
- 作业页面切换标签页时会发生布局偏移 [#76993](https://github.com/metabase/metabase/issues/76993)
- 聚焦表名输入框后，Python 转换显示有未保存的更改 [#77712](https://github.com/metabase/metabase/pull/77712)
- 编辑仪表板时操作菜单过宽 [#76056](https://github.com/metabase/metabase/issues/76056)
- 新建操作对话框出现多余的垂直滚动条 [#76064](https://github.com/metabase/metabase/issues/76064)
