## @hyperdx/app@2.32.0

### 次要版本变更

- f5dafcc2：功能：在“帮助”菜单中新增“What's new”选项，以 Markdown 格式渲染并打开应用的更新日志。
- 7a4ad986：功能：升级筛选器与自动补全功能，将查询智能路由至最优的 Rollup。
- 7d806fb8：为仪表盘表格磁贴新增按列着色功能。在构建器表格磁贴中，现在可以为单列设置静态颜色，并叠加有序的条件规则（例如 `> 500` 时将单元格标红），对应数值磁贴的条件着色能力。规则在列编辑器中编写，并在渲染时按单元格应用，复用现有色板 Token，可在明暗主题间自动适配。

### 补丁变更

- de2c8a0c：功能：在指标名称下拉列表中展示指数直方图指标，由功能开关 `NEXT_PUBLIC_ENABLE_EXPONENTIAL_HISTOGRAMS` 控制。
- fcdcd781：功能（dashboards）：为开箱即用的 Browser RUM 仪表盘扩展两个新板块。

  **Sessions**：新增 **Recent Sessions** 表格，按最近活跃时间倒序列出客户端会话（页面浏览量、错误数、去重 Trace 数、用户、服务、最后活跃时间）；点击任意行可下钻至已按该会话筛选的 Trace 搜索视图，展示对应的客户端 Span（即客户端 Trace）。

  **Memory**：新增按页面统计的 JS 堆内存磁贴（已用堆内存的中位数和 P90，以及“Memory by Page”表格），数据源自 `documentLoad` Span 上的 `performance.memory.*` 属性。该数据仅反映 Chromium 访客（Firefox/Safari 不暴露按页面统计的内存信息），且需要会上报堆内存属性的 Browser SDK 版本。

  以上均完全通过现有磁贴机制实现（表格 `onClick` 下钻、Markdown 磁贴、字节数字格式），无需改动渲染器。

- dbe14965：修复：在 `VirtualMultiSelect` 中选中值后清空搜索输入框。
- e6e0907f：详情抽屉现在支持在点击外部区域时关闭。在“搜索”和“会话”页面中，点击结果表格或会话列表之外的区域会关闭已打开的抽屉；点击抽屉内部、其嵌套弹窗/模态框或结果表格则会保持打开。该行为默认对表格行侧边面板启用（可通过 `closeOnClickOutside={false}` 关闭）。
- 4372c78c：修复（mcp）：将 Codex CLI 安装示例更新为最新的 `codex mcp add --url ... --bearer-token-env-var ...` 语法。
- cad749f0：功能：拖拽或调整仪表盘磁贴大小时显示吸附网格。

  在拖拽或缩放仪表盘磁贴期间，磁贴下方会绘制其吸附对齐的网格，并高亮显示磁贴最终将落位的单元格，使放置目标一目了然。高亮区域会跟随磁贴实际落定的位置（包括网格自动压缩而偏离光标位置的情况），而非单纯跟随原始光标坐标。该覆盖层与 react-grid-layout 使用相同的几何布局，在磁贴开始移动时出现，释放后清除。

- ce8fb022：功能：新增接入设计 Token 的语义化组件变体。`Text` 新增 `warning`/`success` 变体，`Alert` 新增 `info`/`success`/`warning`/`danger` 变体（与 `Button`/`ActionIcon` 现有的 `danger` 变体并列）。提示框和柔和控件使用新的主题感知背景 Token `--color-bg-*-subtle`（及 `-subtle-hover`）——浅色模式下呈现柔和浅色调，深色模式下呈现更深色调——标题、图标与正文则使用对应的语义化颜色 Token 渲染。文本颜色经过调校，在两种主题的浅/深底色上均符合 WCAG AA（4.5:1）对比度标准。该变更同时适用于 HyperDX 与 ClickStack 主题（ClickStack 由于将 `yellow` 重映射为品牌金色，其 `warning` 采用橙色系），并新增 Storybook 示例（Components/Alert、Design Tokens/Semantic Variants）。
- eadea332：功能：在 Trace 视图中展示 OpenTelemetry Span Links。Trace 数据源新增可选字段 `spanLinksValueExpression`（自动从 OTel `Links` 列检测），Span 详情面板新增“Span Links”区域。每条链接提供“Open trace”操作，可在同一面板内就地打开关联 Trace，并通过面包屑导航逐步回退，同时以标签形式展示链接的 Trace 状态与属性。
- 9cb69915：功能（dashboard）：为表格磁贴新增表头分隔线和可选的交替行背景。

  在表格磁贴的吸顶表头与数据行之间新增常驻分隔线，使数据行向上滚动时边界依然清晰。新增 **Alternate Row Background** 显示设置（默认关闭），为表格磁贴提供斑马纹背景，方便阅读宽表。两项功能均支持明暗色彩模式。

- 7a47664e：修复：改进 Trace/Span 详情界面（HDX-4853）

  - 开启换行模式时，不含断点的超长 Span 属性值（例如 `url.path`）现在会完整换行，不再被截断。
  - 超长属性键（例如 `longtask.attribution.entry_type`）现在支持换行，且最大宽度限制为行宽的一半，避免将值列挤压至无法显示。
  - 新增切换按钮，可将所选 Span 的详情面板在瀑布图右侧（默认）和底部之间移动，恢复旧版上下布局。
  - Span 详情面板中的 Overview/Column Values 内容现在与标签栏左对齐，不再有额外的内边距缩进。

- ce8fb022：功能：为 HyperDX 和 ClickStack 主题基于 Mantine 的黄色新增 `--color-text-warning` 语义颜色 Token，并在 Semantic Colors Storybook 示例中注册。深色模式使用 `yellow-3`；浅色模式通过 `color-mix` 加深 `yellow-9`，使警告文本在浅色背景上满足 WCAG AA 对比度（约 4.7:1，原始 yellow-9 仅约 3:1）。由于 ClickStack 将 `yellow` 色板重映射为品牌金色，因此将默认 Mantine 黄色固定为十六进制值，确保两种主题的警告色保持一致。
- 更新依赖 [01508d1d]
- 更新依赖 [ad27a513]
- 更新依赖 [00eef721]
- 更新依赖 [641175d8]
- 更新依赖 [00eef721]
- 更新依赖 [7a4ad986]
- 更新依赖 [eadea332]
- 更新依赖 [9cb69915]
- 更新依赖 [7d806fb8]
- 更新依赖 [f5f9cd19]
- 更新依赖 [5dd6facb]
  - @hyperdx/api@2.32.0
  - @hyperdx/common-utils@0.24.0

## @hyperdx/common-utils@0.24.0

### 次要版本变更

- 7a4ad986：功能：升级筛选器与自动补全功能，将查询智能路由至最优的 Rollup。
- 7d806fb8：为仪表盘表格磁贴新增按列着色功能。在构建器表格磁贴中，现在可以为单列设置静态颜色，并叠加有序的条件规则（例如 `> 500` 时将单元格标红），对应数值磁贴的条件着色能力。规则在列编辑器中编写，并在渲染时按单元格应用，复用现有色板 Token，可在明暗主题间自动适配。

### 补丁变更

- ad27a513：修复：支持对非 Attribute 列执行直方图分位数聚合分组。
- 00eef721：功能：支持对指数直方图指标执行计数聚合。
- 00eef721：功能：为指数直方图指标实现分位数计算。
- eadea332：功能：在 Trace 视图中展示 OpenTelemetry Span Links。Trace 数据源新增可选字段 `spanLinksValueExpression`（自动从 OTel `Links` 列检测），Span 详情面板新增“Span Links”区域。每条链接提供“Open trace”操作，可在同一面板内就地打开关联 Trace，并通过面包屑导航逐步回退，同时以标签形式展示链接的 Trace 状态与属性。
- 9cb69915：功能（dashboard）：为表格磁贴新增表头分隔线和可选的交替行背景。

  在表格磁贴的吸顶表头与数据行之间新增常驻分隔线，使数据行向上滚动时边界依然清晰。新增 **Alternate Row Background** 显示设置（默认关闭），为表格磁贴提供斑马纹背景，方便阅读宽表。两项功能均支持明暗色彩模式。

- f5f9cd19：修复：在非时序图表中按所选时间范围聚合直方图指标。

## @hyperdx/api@2.32.0

### 补丁变更

- 01508d1d：修复：改进并标准化 Webhook URL 校验。

  ### `WEBHOOK_HOSTNAME_ALLOWLIST`

  使用此可选配置项，可放行本会被 SSRF 校验器拦截的主机名或私有/保留 IP 地址以接收 Webhook 投递。多个值以英文逗号分隔。主机名条目会同时允许其子域名，而 IPv4 或 IPv6 条目仅精确匹配该地址。该白名单不会绕过协议校验、Slack 主机名校验，也不会绕过针对已配置 ClickHouse 与 MongoDB 服务的精确主机与端口阻断规则。

  例如，以下配置放行 `localhost`、任意 `*.hooks.localhost` 子域名、精确 IPv4 地址 `10.0.0.1` 以及精确 IPv6 地址 `fd00::1`：

  ```env
  WEBHOOK_HOSTNAME_ALLOWLIST=localhost,hooks.localhost,10.0.0.1,fd00::1
  ```

- 641175d8：为 MCP 工具调用 Span 添加客户端名称和版本属性。
- 00eef721：功能：为指数直方图指标实现分位数计算。
- eadea332：功能：在 Trace 视图中展示 OpenTelemetry Span Links。Trace 数据源新增可选字段 `spanLinksValueExpression`（自动从 OTel `Links` 列检测），Span 详情面板新增“Span Links”区域。每条链接提供“Open trace”操作，可在同一面板内就地打开关联 Trace，并通过面包屑导航逐步回退，同时以标签形式展示链接的 Trace 状态与属性。
- 5dd6facb：功能：在 MCP 中新增指数直方图指标支持。
- 更新依赖 [ad27a513]
- 更新依赖 [00eef721]
- 更新依赖 [00eef721]
- 更新依赖 [7a4ad986]
- 更新依赖 [eadea332]
- 更新依赖 [9cb69915]
- 更新依赖 [7d806fb8]
- 更新依赖 [f5f9cd19]
  - @hyperdx/common-utils@0.24.0
