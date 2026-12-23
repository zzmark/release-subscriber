## @hyperdx/app@2.49.0

### 次要版本变更

- 255b441e4: 支持通过结果表格上的“列”和“排序”弹出面板直接编辑搜索的 SELECT 和 ORDER BY，并整理表格控件行。
- c0e00548f: 为会话数据源新增“跳转兼容模式”设置。启用后，回放播放器在跳转进度时将不使用 rrweb 的虚拟 DOM，从而避免使用 Emotion 等 CSS-in-JS 库设置样式的页面在向前跳转后丢失样式。

### 补丁变更

- a8d9e7265: 将服务地图的 Beta 徽标改为在页面内显示，而非侧边栏中。
- e4bd7fa19: 修复招聘页面职位列表加载来源，改为从 ClickHouse Ashby 招聘看板（而非 Greenhouse）加载。
- 15efc0595: 在生成的 Lucene 筛选器中对值和字段名进行转义。
- 934b0b62a: 在生成的查询中为表和字段标识符加上引号，并对筛选值进行转义。
- 9b96252b2: 将服务地图、已保存搜索、仪表板、仪表板模板、导入仪表板和 LLM 预设仪表板加入 Cmd+K 菜单，并在本地模式下于该菜单中隐藏告警。
- 更新依赖 [616d0ef1d]
- 更新依赖 [b61b04f05]
- 更新依赖 [15efc0595]
- 更新依赖 [a45061e64]
- 更新依赖 [1d607a0f8]
- 更新依赖 [fe3729518]
- 更新依赖 [934b0b62a]
- 更新依赖 [c0e00548f]
  - @hyperdx/api@2.49.0
  - @hyperdx/common-utils@0.38.0

## @hyperdx/otel-collector@2.49.0

## @hyperdx/common-utils@0.38.0

### 次要版本变更

- c0e00548f: 为会话数据源新增“跳转兼容模式”设置。启用后，回放播放器在跳转进度时将不使用 rrweb 的虚拟 DOM，从而避免使用 Emotion 等 CSS-in-JS 库设置样式的页面在向前跳转后丢失样式。

### 补丁变更

- b61b04f05: 修复 clickstack_describe_source，使其为配有 KV Rollup 表的数据源返回列值样本（`lowCardinalityValues`），并在采样未返回任何结果时报告 `samplingWarnings`，而不再声称这些值为真实数据。`tcFromSource` 现会在编译时拒绝已水合的 Mongoose 文档。
- 15efc0595: 在生成的 Lucene 筛选器中对值和字段名进行转义。
- 934b0b62a: 在生成的查询中为表和字段标识符加上引号，并对筛选值进行转义。

## @hyperdx/api@2.49.0

### 次要版本变更

- a45061e64: 新增 `clickstack_delete_alert` 和 `clickstack_delete_saved_search` MCP 工具，使 Agent 无需调用 REST API 即可删除告警和已保存搜索。
- c0e00548f: 为会话数据源新增“跳转兼容模式”设置。启用后，回放播放器在跳转进度时将不使用 rrweb 的虚拟 DOM，从而避免使用 Emotion 等 CSS-in-JS 库设置样式的页面在向前跳转后丢失样式。

### 补丁变更

- 616d0ef1d: 修复（MCP）：使 clickstack_describe_source 返回列注释和物化表达式，并引导原始 SQL 优先使用物化列而非 Map 键。
- b61b04f05: 修复 clickstack_describe_source，使其为配有 KV Rollup 表的数据源返回列值样本（`lowCardinalityValues`），并在采样未返回任何结果时报告 `samplingWarnings`，而不再声称这些值为真实数据。`tcFromSource` 现会在编译时拒绝已水合的 Mongoose 文档。
- 1d607a0f8: 修复（MCP）：将包含大量系列的 PromQL 查询结果控制在响应大小上限以内

  此前在截断数据行后，`clickstack_promql` 以及针对 PromQL 磁贴的 `clickstack_query_tile` 仍会保留所有系列的标签，导致匹配数千个系列的查询返回数 MB 数据，而非约 50,000 个字符。现在结果仅保留大小允许范围内的数据行及其对应系列的标签，在最后一个系列被部分截断时给出说明，并建议使用 `sum by ()` 进行聚合以及使用 `topk()` 进行排序，以便查看关键系列。

- fe3729518: 修复（MCP）：即使某个 select 项自身的 `where` 使用了不同的查询语言，也将 `clickstack_table` 和 `clickstack_timeseries` 的顶层 `where` 应用到每个 select 项。此前该项会静默统计所有服务的行，且响应会附带一个 `warnings` 数组说明此事；该数组现已不再返回。
- 934b0b62a: 在生成的查询中为表和字段标识符加上引号，并对筛选值进行转义。
- 更新依赖 [b61b04f05]
- 更新依赖 [15efc0595]
- 更新依赖 [934b0b62a]
- 更新依赖 [c0e00548f]
  - @hyperdx/common-utils@0.38.0
