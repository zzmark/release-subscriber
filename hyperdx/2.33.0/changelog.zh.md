## @hyperdx/app@2.33.0

### 次要版本变更

- 8aeb2f32：为仪表盘新增只读 Kiosk 模式，提供精简顶栏和面向静态显示屏的自动实时刷新。
- b1e4e1d9：功能：URL 参数除数据源 ID 外，也支持传入数据源名称。

### 补丁变更

- b1e4e1d9：修复：数据源仍在加载时禁用无效的自动补全查询。
- b2165b41：功能（dashboards）：为仪表盘新增可选的关联（分面）筛选值功能。

  仪表盘与 Kubernetes 筛选栏新增“关联筛选”开关（位于筛选栏末端的双向箭头按钮）。启用后，每个筛选器的下拉列表仅显示与其他当前已选项共同出现的值——例如选择某个 `cluster` 后，`namespace` 下拉列表会收敛为该集群中的命名空间（Kubernetes 筛选栏还会结合自由文本搜索条件）。筛选器不会限制自身的候选项，因此多选功能依然可用。该功能默认关闭，因为条件关联值查询无法利用低开销的单键 Rollup，在大规模数据下成本更高；启用时，同一数据源的所有分面值通过单次 `groupUniqArrayIf` 扫描计算，而非每个筛选器各发一次查询。搜索页面的筛选器不受影响。

- cacdfe98：功能：在更多页面支持基于数据源名称的深链接。
- 7914ec09：修复时间图表的工具提示问题：点击图表外部现在会取消固定工具提示，固定的工具提示始终层叠在悬停工具提示上方，且系列数量较多时悬停工具提示会被限制在固定高度内而不再溢出图表（固定后可滚动查看全部系列）。
- 9327396c：修复已保存搜索的导航问题，使新建的搜索能够可靠加载其保存的配置。
- ab190d16：维护：将使用情况统计追踪迁移至 Reo.dev。
- e231d72e：修复：当查询处于错误状态时停止请求更多搜索分页。此前某页失败（例如慢时间窗口触发 ClickHouse 查询超时）后，`hasNextPage` 仍保持为 true，导致表格不断重发失败查询并停留在加载状态，掩盖错误信息且显示零结果。
- ec161d70：功能：将仪表盘磁贴的全屏查看操作移至顶层工具栏图标。

  “全屏查看”操作现在直接以图标形式显示在磁贴工具栏中，而非藏在“更多操作”菜单内，由两次点击简化为一次点击。工具栏折叠的窄磁贴仍将其保留在菜单中，快捷键 `f` 保持不变。

- 7b3e6d28：修复：即使被隔离的仪表盘系列排名超出折线数量上限，也仍会绘制该系列。

  此前，对位于单个图表折线渲染上限之外的时间图表系列执行隔离（或通过搜索/复选框筛选）会导致图表空白，因为上限裁切早于选择筛选执行。现在选择条件优先于上限，显式选中的系列始终会渲染，而过大的手动选择集仍受上限约束。

- fa1a0687：功能：在 SQL 编辑器中对缺失的参数或宏发出警告。
- 更新依赖 [017c296e]
- 更新依赖 [874a5e95]
- 更新依赖 [0e280949]
- 更新依赖 [1b658f3c]
- 更新依赖 [fa1a0687]
  - @hyperdx/api@2.33.0
  - @hyperdx/common-utils@0.24.1

## @hyperdx/common-utils@0.24.1

### 补丁变更

- fa1a0687：功能：在 SQL 编辑器中对缺失的参数或宏发出警告。

## @hyperdx/api@2.33.0

### 次要版本变更

- 874a5e95：功能（mcp）：新增数据源和 Webhook 管理工具，使从摄取到仪表盘的完整流程能够端到端自动化。新增 MCP 工具：`clickstack_save_source` / `clickstack_delete_source` 和 `clickstack_save_webhook` / `clickstack_delete_webhook`（省略 `id` 时执行创建，传入 `id` 时执行更新）。Webhook 逻辑现通过 `createWebhook` / `updateWebhook` / `deleteWebhook` 控制器共享：`createWebhook` 供内部 API、External API v2 和 MCP 共用；`updateWebhook` / `deleteWebhook` 供 External API v2 和 MCP 共用（内部 API 保留其带密钥脱敏的更新/删除流程）。

  `clickstack_describe_source` 现在返回可往返复用的 `config` 块——即 `clickstack_save_source` 接收的精确扁平结构，包含此前精简摘要所省略的字段（关联数据源 ID `logSourceId`/`traceSourceId`/`metricSourceId`/`sessionSourceId`、`defaultTableSelectExpression`、`parentSpanIdExpression`、`spanKindExpression`、物化视图等）。这消除了此前导致无法忠实克隆数据源的读写不对称问题：Agent 可以读取数据源的完整配置并直接传给 `clickstack_save_source` 完成克隆或“读取-修改-写回”操作。

  修复（alerts）：通过 API/MCP 创建且未保存正文的 Generic/incident.io Webhook（默认正文仅由 UI 表单填充，API/MCP 创建路径此前未应用）不再因 `Handlebars.compile(undefined)` 导致 `sendGenericWebhook` 崩溃，现已回退使用默认正文模板以确保告警正常触发。

### 补丁变更

- 017c296e：修复：解决 MCP 分组柱状图/饼图查询引发的 `DataCloneError`。
- 0e280949：修复：MCP 端点（`/api/mcp`）对 GET 和 DELETE 请求现在返回 405，不再中止符合规范的客户端连接。无状态的 Streamable HTTP 传输既不提供服务端主动发起的 SSE 流，也不支持客户端终止会话，因此对这些方法返回 `405 Method Not Allowed`（附带 `Allow: POST`），官方 MCP SDK 客户端（例如 Claude Code）会将其视为“不提供该能力，继续执行”而非连接失败。
- 1b658f3c：修复：告警任务在单个连接失败时不再退出，改为按连接隔离处理错误。
- 更新依赖 [fa1a0687]
  - @hyperdx/common-utils@0.24.1
