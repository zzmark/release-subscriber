## @hyperdx/app@2.34.0

### 次要版本变更

- 3d61cf92：为高基数时间图表系列设置上限，防止浏览器一次性渲染数千条折线。时间图表现在对每个磁贴物化并绘制有界数量的系列，同时提供按需查看其余系列的入口：悬停和固定工具提示中的“+N more”提示，以及解除单个图表上限的“load all series”操作。工具提示还会限制每帧渲染的行数，避免宽时间桶挂载数千个弹窗。External Dashboards API 跨磁贴类型以三态值暴露每个磁贴的系列数量上限——省略表示使用默认上限，`0` 表示不限制，正整数 `N` 表示取前 N 个。
- 97ca34df：功能：允许配置 `series` 表以加速指标查询。
- 329a6260：功能：应用内“What's new”更新日志现在展示根目录 `CHANGELOG.md` 中的跨包发布摘要，而非仅展示 app 单个包的更新日志。
- 1af1998c：新增 Terraform 导出助手，便于通过 ClickHouse Provider 纳管现有 HyperDX 资源。仪表盘、已保存搜索和已保存搜索告警页面上的“Export to Terraform”按钮会展示可直接粘贴的 `import {}` 块及可折叠的 Provider 配置；团队设置中的“API & Agents”区域支持下载涵盖仪表盘、告警、已保存搜索、数据源、连接和 Webhook 的导入文件。

  包含 Provider 尚无法表示的磁贴的仪表盘，以及 PromQL 数据源，会被排除在导出之外，并在 UI 和生成的文件中报告为已跳过。Provider 会通过 External API v2 回读仪表盘（会丢弃此类磁贴或将其替换为空折线图）并整块写回磁贴，因此导入这类仪表盘会导致下次 apply 时破坏对应磁贴。

  按设计仅导出导入块：资源配置由 `terraform plan -generate-config-out` 通过 Provider 读取生成，而非由 HyperDX 直接生成——External API 的仪表盘序列化采用字段白名单，直接用它生成 `dashboard_json` 可能会在 apply 时静默丢失磁贴设置。由于 Provider 仅建模了已保存搜索告警，磁贴告警暂不包含在导出中。

  Terraform 资源地址基于各资源的 ID 而非名称派生，因此在 HyperDX 中重命名资源并重新导出不会生成销毁后重建的计划。生成器位于 `@hyperdx/common-utils` 中，确保 API 与 UI 生成完全一致的产物。清单端点对每类列表设定 1000 条上限并报告被截断的类型，使超大规模团队能明确获知导出不完整，而非静默收到残缺清单。

  同时在 API 请求日志中对 `Authorization` 和 `Cookie` 请求头进行脱敏。

### 补丁变更

- 8f1f4e1d：新增“Show All Series”按钮，用于清除当前聚焦的图表系列。
  - 修复图表工具提示操作按钮渲染在工具提示下方被遮挡的问题。
  - 为图例中的“+N more”列表添加最大高度与滚动条。
- a379d502：修复：在 Traces 视图中点击关联到 Trace 的日志上的“Search”时出现 SQL 错误的问题。
- ce23da27：功能（dashboards）：为可准确重建事件查询的日志和 Trace 仪表盘磁贴新增“Replay”搜索操作。该操作会打开一个新的“搜索”标签页，并保留该磁贴的数据源、查询、筛选器及仪表盘时间范围。
- 78b4a250：修复：防止搜索页面默认选中不兼容的数据源类型。
- d059cb20：当流式 ClickHouse 响应头跨分块传输时保留查询结果行。
- 1b76584c：修复：防止图表悬停工具提示渲染在日期范围选择器上方。
- 17408ef1：在热力图悬停工具提示中显示百分位上下文。
- cf9314be：修复：在图表构建器中隐藏 Histogram 指标不支持的聚合函数。
- a42db648：精细调整 Mantine 主题样式：使用真正的 1px 标签栏线条及匹配的 1px 非激活标签悬停边框，代码块（Mantine `Code`）采用 `--color-bg-code` Token，SegmentedControl 的激活指示器新增边框、小圆角和专用的 `--color-bg-option-active` 背景。HyperDX 主按钮现在更加醒目，使用实心品牌绿背景而非淡色填充。
- 9ab1d901：修复：仅在所选数据库发生变化时才自动检测指标表。
- de527bfa：增强日志侧边面板中“View Trace”操作的视觉显著性：现在采用带 Trace 数据源图标的描边（次要）按钮、较大的紧凑尺寸并右对齐，使其从浅色元数据行中脱颖而出，不再混作不起眼的行内文字。首次打开包含关联 Trace 的日志时，会显示一次性气泡提示引导用户关注该按钮；用户明确确认（点击“Got it”或“View Trace”）后关闭且不再重复显示（按浏览器持久化）。该提示有意不拦截 Escape 键，保留侧边面板的正常行为。
- a15bf4f0：记住行侧边面板上次使用的标签页，而非每次打开都重置回 Overview，以便在 Column Values 中连续浏览多行时无需逐行重新点击该标签页。从 Surrounding Context 选择相邻行时也会保持在当前视图，而不会退回 Overview。针对特定标签页的导航（例如 View Trace）仍保持优先，若记住的标签页在当前行不可用则回退至该行的默认标签页。
- 5da600a8：修复：改进 Distributed 表执行 `SELECT *` 时的错误提示状态。
- d1c669dc：修复：在比率模式下使用比率值进行系列上限排名。

  使用“ratio”系列返回类型并设置了系列上限的图表，此前按裸分子而非实际绘制的比率对前 N 个系列排名，导致高比率但低流量的分组可能被比率低得多的高流量分组挤掉。排名现在使用与图表展示一致的 `divide(a, b)` 表达式。非比率图表生成的 SQL 与之前完全相同。

- 698cdc35：修复：统一缩写相对时间戳中的每个时间单位。

  复数月份此前会渲染为 `3mo.s ago`，而 `1 second`、`1 year` 和 `2 years` 完全没有缩写，导致会话列表和行侧边面板中混杂 `5m ago` 与 `2 years ago`。

- 16bdb404：修复：防止 JSON 属性查看器中的超长属性值覆盖绘制到键列上方。
- 347f0a69：修复：将点击“View Trace”后侧边面板的行查找限定在时间窗口内。
- 更新依赖 [3f87fe4b]
- 更新依赖 [94d028c8]
- 更新依赖 [a794562d]
- 更新依赖 [3d61cf92]
- 更新依赖 [fa73b84c]
- 更新依赖 [ed9d9a67]
- 更新依赖 [2d78083a]
- 更新依赖 [c97789a0]
- 更新依赖 [2468b256]
- 更新依赖 [97ca34df]
- 更新依赖 [f9c52445]
- 更新依赖 [6a35df06]
- 更新依赖 [1c3be6f0]
- 更新依赖 [d1c669dc]
- 更新依赖 [1af1998c]
- 更新依赖 [1af1998c]
- 更新依赖 [b082f700]
- 更新依赖 [347f0a69]
  - @hyperdx/api@2.34.0
  - @hyperdx/common-utils@0.25.0

## @hyperdx/common-utils@0.25.0

### 次要版本变更

- 3d61cf92：为高基数时间图表系列设置上限，防止浏览器一次性渲染数千条折线。时间图表现在对每个磁贴物化并绘制有界数量的系列，同时提供按需查看其余系列的入口：悬停和固定工具提示中的“+N more”提示，以及解除单个图表上限的“load all series”操作。工具提示还会限制每帧渲染的行数，避免宽时间桶挂载数千个弹窗。External Dashboards API 跨磁贴类型以三态值暴露每个磁贴的系列数量上限——省略表示使用默认上限，`0` 表示不限制，正整数 `N` 表示取前 N 个。
- 97ca34df：功能：允许配置 `series` 表以加速指标查询。
- 1af1998c：新增 Terraform 导出助手，便于通过 ClickHouse Provider 纳管现有 HyperDX 资源。仪表盘、已保存搜索和已保存搜索告警页面上的“Export to Terraform”按钮会展示可直接粘贴的 `import {}` 块及可折叠的 Provider 配置；团队设置中的“API & Agents”区域支持下载涵盖仪表盘、告警、已保存搜索、数据源、连接和 Webhook 的导入文件。

  包含 Provider 尚无法表示的磁贴的仪表盘，以及 PromQL 数据源，会被排除在导出之外，并在 UI 和生成的文件中报告为已跳过。Provider 会通过 External API v2 回读仪表盘（会丢弃此类磁贴或将其替换为空折线图）并整块写回磁贴，因此导入这类仪表盘会导致下次 apply 时破坏对应磁贴。

  按设计仅导出导入块：资源配置由 `terraform plan -generate-config-out` 通过 Provider 读取生成，而非由 HyperDX 直接生成——External API 的仪表盘序列化采用字段白名单，直接用它生成 `dashboard_json` 可能会在 apply 时静默丢失磁贴设置。由于 Provider 仅建模了已保存搜索告警，磁贴告警暂不包含在导出中。

  Terraform 资源地址基于各资源的 ID 而非名称派生，因此在 HyperDX 中重命名资源并重新导出不会生成销毁后重建的计划。生成器位于 `@hyperdx/common-utils` 中，确保 API 与 UI 生成完全一致的产物。清单端点对每类列表设定 1000 条上限并报告被截断的类型，使超大规模团队能明确获知导出不完整，而非静默收到残缺清单。

  同时在 API 请求日志中对 `Authorization` 和 `Cookie` 请求头进行脱敏。

### 补丁变更

- ed9d9a67：将搜索词中的 `_` 和 `%` 视为字面字符，而非 LIKE 通配符。

  搜索词此前直接插入 ILIKE 模式中，导致 ClickHouse 将其中的 `_` 和 `%` 解释为通配符。`ServiceName:user_service` 会同时匹配 `user-service` 和 `user.service`，而取反查询 `-ServiceName:user_service` 也会排除这些行。词元索引（Token-index）查询仍接收原始搜索词。

- c97789a0：正确拆分包含反斜杠转义引号的 SQL 表达式。
- 2468b256：修复：对搜索中的所有 `http://`、`https://` 和 `localhost:<port>` 进行编码，而不仅处理第一个。

  包含两个或以上 URL 的搜索此前未转义后续 URL 中的冒号，导致 Lucene 将其解析为字段查询。`http://a.com http://b.com` 会把第二个 URL 编译为 `http ILIKE '%//b.com%'`——变成对裸 `http` 标识符的谓词，而非搜索日志正文。

- 6a35df06：在 Lucene 范围查询中正确支持开放边界（`*`）、开区间边界（`{}`）及非数值边界。

  `Duration:[* TO 500]` 此前被编译为 `Duration BETWEEN '*' AND 500`，ClickHouse 会以 `TYPE_MISMATCH` 拒绝执行。`Duration:{100 TO 500}` 等开区间和半开区间也全被序列化为闭区间 `BETWEEN`。边界值此前通过 `parseFloat` 解析，导致 `Timestamp:[2024-01-01 TO 2024-06-01]` 变成 `BETWEEN 2024 AND 2024` 而匹配不到任何结果。搜索的自然语言解释现在也会标明排除的边界。

- d1c669dc：修复：在比率模式下使用比率值进行系列上限排名。

  使用“ratio”系列返回类型并设置了系列上限的图表，此前按裸分子而非实际绘制的比率对前 N 个系列排名，导致高比率但低流量的分组可能被比率低得多的高流量分组挤掉。排名现在使用与图表展示一致的 `divide(a, b)` 表达式。非比率图表生成的 SQL 与之前完全相同。

- b082f700：识别带时区或类型包装器的 ClickHouse 时间戳类型。

  `DateTime('UTC')` 此前未被归类为 DateTime，导致时间戳列同时包含 `Date` 分区列和 `DateTime` 列的数据源按 `Date` 分桶绘制图表——将一整天压缩为午夜的一根柱子。时间筛选器此前也仅为精确的 `Date` 类型用 `toDate()` 包装边界，导致 `Date32` 或 `Nullable(Date)` 列与 DateTime 边界比较时丢失整个起始日的数据。

- 347f0a69：修复：将点击“View Trace”后侧边面板的行查找限定在时间窗口内。

## @hyperdx/api@2.34.0

### 次要版本变更

- 3d61cf92：为高基数时间图表系列设置上限，防止浏览器一次性渲染数千条折线。时间图表现在对每个磁贴物化并绘制有界数量的系列，同时提供按需查看其余系列的入口：悬停和固定工具提示中的“+N more”提示，以及解除单个图表上限的“load all series”操作。工具提示还会限制每帧渲染的行数，避免宽时间桶挂载数千个弹窗。External Dashboards API 跨磁贴类型以三态值暴露每个磁贴的系列数量上限——省略表示使用默认上限，`0` 表示不限制，正整数 `N` 表示取前 N 个。
- fa73b84c：功能（mcp）：新增 `clickstack_emerging_signals` MCP 工具——一个双窗口 Drain 模式新颖性检测器，通过比对较早基线窗口与当前窗口挖掘出的日志/事件模式集合差值，揭示新出现或已消失的模式。该工具通过提取的 `mineWindowPatterns` 辅助函数与 `clickstack_event_patterns` 共享 Drain 采样与挖掘管道，并使用 `normalizeTemplate` 辅助函数在窗口间建立模式键映射。
- 97ca34df：功能：允许配置 `series` 表以加速指标查询。
- f9c52445：功能：新增 `/v1/prometheus/query_exemplars` 路由并加固 Prometheus 代理。

  新增 `query_exemplars` 路由：对于 Prometheus 后端连接，代理至 Prometheus 原生 `/api/v1/query_exemplars`；对于 ClickHouse 后端连接，返回空成功响应（ClickHouse 连接的 Exemplar 改为从指标表读取）。

  在新增路由的同时对共享代理进行了如下修复与加固：

  - 响应现在在任何提前返回之前均设置 `X-Content-Type-Options: nosniff`（代理自身的错误响应也携带该头），且不再透传上游的 `Content-Type`——所有响应统一标记为 `application/json`。连接主机由团队成员配置，其响应正文属于挂在同源下的不可信输出，而白名单极易被绕过：`application/json, text/html` 可以通过前缀锚定的 JSON 检查，浏览器却会采用最后一个媒体类型。
  - 客户端在正文传输中途离开不再计为后端错误。
  - 代理失败时递增 `prometheusQueryErrors`。此前 `proxyToPrometheus` 自行吞掉错误并正常返回，导致调用方的 `catch` 从未执行，四个代理端点在记录耗时的同时始终上报零错误。现在仅对 5xx 响应计数，避免用户编写的非法 PromQL 被误判为后端故障。
  - Exemplar 时间窗口改为自动收窄而非直接拒绝，使宽时间范围的仪表盘仍能正常工作。

- 1af1998c：新增 Terraform 导出助手，便于通过 ClickHouse Provider 纳管现有 HyperDX 资源。仪表盘、已保存搜索和已保存搜索告警页面上的“Export to Terraform”按钮会展示可直接粘贴的 `import {}` 块及可折叠的 Provider 配置；团队设置中的“API & Agents”区域支持下载涵盖仪表盘、告警、已保存搜索、数据源、连接和 Webhook 的导入文件。

  包含 Provider 尚无法表示的磁贴的仪表盘，以及 PromQL 数据源，会被排除在导出之外，并在 UI 和生成的文件中报告为已跳过。Provider 会通过 External API v2 回读仪表盘（会丢弃此类磁贴或将其替换为空折线图）并整块写回磁贴，因此导入这类仪表盘会导致下次 apply 时破坏对应磁贴。

  按设计仅导出导入块：资源配置由 `terraform plan -generate-config-out` 通过 Provider 读取生成，而非由 HyperDX 直接生成——External API 的仪表盘序列化采用字段白名单，直接用它生成 `dashboard_json` 可能会在 apply 时静默丢失磁贴设置。由于 Provider 仅建模了已保存搜索告警，磁贴告警暂不包含在导出中。

  Terraform 资源地址基于各资源的 ID 而非名称派生，因此在 HyperDX 中重命名资源并重新导出不会生成销毁后重建的计划。生成器位于 `@hyperdx/common-utils` 中，确保 API 与 UI 生成完全一致的产物。清单端点对每类列表设定 1000 条上限并报告被截断的类型，使超大规模团队能明确获知导出不完整，而非静默收到残缺清单。

  同时在 API 请求日志中对 `Authorization` 和 `Cookie` 请求头进行脱敏。

### 补丁变更

- 3f87fe4b：更新不存在的告警时返回 404。
- 94d028c8：更新不存在的仪表盘时返回未找到（404）响应。
- a794562d：更改告警数据源时清除过期的源特定告警引用。
- 2d78083a：修复：通过外部 API 和 MCP 暴露 `seriesLimit`。
- 1c3be6f0：外部 API 与 MCP 限流器改为以访问密钥（access key）为键，而非原始 `Authorization` 请求头。

  `validateUserAccessKey` 允许在 `Bearer ` 前出现任意文本，因此同一个访问密钥可以以无数种请求头拼写通过认证。限流器此前按完整请求头值分桶，变换前缀即可为每次请求获得全新配额。未携带可用访问密钥的请求现在回退按客户端 IP 限流。

- 1af1998c：将 `DELETE /team/invitation/:id` 限定在调用方所属团队范围内。此前仅按 ID 删除，任何已认证用户只要知晓 ID 即可撤销其他团队的待处理邀请。未知或不属于当前团队的 ID 现在返回 404。
- 更新依赖 [3d61cf92]
- 更新依赖 [ed9d9a67]
- 更新依赖 [c97789a0]
- 更新依赖 [2468b256]
- 更新依赖 [97ca34df]
- 更新依赖 [6a35df06]
- 更新依赖 [d1c669dc]
- 更新依赖 [1af1998c]
- 更新依赖 [b082f700]
- 更新依赖 [347f0a69]
  - @hyperdx/common-utils@0.25.0
