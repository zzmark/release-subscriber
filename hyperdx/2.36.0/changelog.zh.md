## @hyperdx/app@2.36.0

### 次要版本变更

- fb284465：已保存搜索和仪表盘磁贴的告警表单现在支持向多个 Webhook 发送通知。支持在表单内联添加或移除通知通道（最多 10 个）；已被当前告警选中的 Webhook 在其他选择器中会置灰显示，因为系统会拒绝重复选择。
- b1d8dc14：图表公式现已支持日志和 Trace 数据源，而不仅限于指标。事件数据源上的时序图、表格图和数值图可通过字母引用的算术表达式（例如 `A / B * 100`）定义派生系列，并提供与指标数据源一致的编辑器控件（Add Formula、系列字母徽章、Show input series）。事件公式会内联编译到图表的单次扫描 SELECT 中——不会触发按系列的查询扇出——并与现有事件比率开关保持相同的缺失数据语义。
- e153f46d：在图表编辑器中新增指标公式编辑能力。指标数据源图表（时序图、表格、数值图）新增“Add Formula”行：支持对图表系列编写字母引用算术表达式（`A` = 系列 1，`B` = 系列 2，以此类推，如 `A / (A + B) * 100`），提供内联结构化校验（语法错误、未知系列引用）、按公式配置别名与数字格式，以及用于控制仅渲染公式列或同时展示操作数系列的“Show input series”开关。各系列行现在会以徽章展示其引用字母。公式与“As Ratio”开关互斥，且公式可持久化保存于仪表盘磁贴及独立图表中。

### 补丁变更

- 59b96e99：将会话回放播放器从 `rrweb@2.0.0-alpha.8` 升级至稳定版 `rrweb@2.1.1`，使回放器与当前 `@hyperdx/browser` 录制器所用的 rrweb 版本保持一致，并引入上游数年的回放修复（样式表处理、虚拟 DOM、adopted stylesheets）。已验证对 `rrweb@1.1.3`（旧版浏览器 SDK）和 `rrweb@2.1.1`（当前 SDK）录制的会话均具备良好回放保真度。
- f31a1458：将 `CopySnippet` 的标题设为可选（省略 `label` 即可隐藏），并新增与 Tabler 兼容的 AI Notebook 自定义图标 `IconAiNotebook`。
- 68d2ed20：功能：支持存在依赖关系的变量值查询。
- 2eedfb26：功能：在图表构建器磁贴中支持替换仪表盘变量。
- 1ce61c0c：功能：展开嵌套在宏参数中的仪表盘变量与宏。
- 43f68566：支持直接在告警详情页编辑和删除告警。“Edit alert”操作会打开模态框用于修改告警阈值、评估间隔、计划周期、分组条件（已保存搜索告警）、通知 Webhook 与备注；“Delete”操作（带确认）可删除告警并返回告警列表。告警 API 响应现在包含通知通道的 Webhook ID 以及告警的名称/消息模板，使编辑操作能够完整往返保留这些字段。
- 905d1941：在应用各处采用 React 19 的 Context 和 Ref API，并通过 ESLint 强制执行。直接渲染 `<Context>` 而非 `<Context.Provider>`，使用 `use` Hook 替代 `useContext`，以及将 `ref` 作为常规 prop 传递而不再用 `forwardRef` 包裹组件。对应的 `@eslint-react/no-context-provider`、`no-use-context` 和 `no-forward-ref` 规则提升为 `error`，同时降低 app 包的 `--max-warnings` 上限。运行行为不变。
- b0b13806：将告警触发/恢复图表标记与实际评估的数据对齐：标记现在绘制于最新评估时间桶的起始点（与评估历史表及绘制的数据点一致），而非原先向右偏移一个桶的评估执行时刻。
- 8be68100：修复复杂表达式导致仪表盘筛选器选中状态失效的问题。筛选器解析器（与搜索页共用）现在除引号深度外还会跟踪括号深度，因此诸如 `if(SeverityText = 'error' OR SeverityText = 'fatal', 'Errors', 'Non-errors')` 或 `if(SeverityText IN ('error', 'fatal'), 'Errors', 'Non-errors')` 等表达式筛选器存储的选中状态能够被正确解析，不再被丢弃或在嵌套运算符/关键字处被错误拆分。
- 9c7742fa：修复混合浮点与整数聚合的多系列指标图表（例如直方图分位数 + 直方图计数）报错“No value columns found in result column metadata”的问题。组合后的 `UNION ALL` 查询现在将所有系列值归一化为 `Float64`，使合并后的列类型保持确定性，而不再因 ClickHouse 服务器的 `use_variant_as_common_type` 设置不同而报错 `NO_COMMON_TYPE` 或生成 `Variant(Float64, Int64)` 列。作为防御层，全数值型的 `Variant(...)` 结果列（例如来自原始 SQL 图表）现在也会被识别为数值列。
- 75909ace：修复非 OTel Schema 下“Surrounding Context”筛选器失效的问题：将“Service”筛选改用数据源的 `serviceNameExpression`，不再硬编码查找 `ResourceAttributes`。同时新增快捷事件属性筛选，支持用户直接切换当前事件的属性以收窄上下文结果。
- 7294944a：修复：通过可注入日志器路由单次查询的 SQL 调试日志 (#2416)

  `BaseClickhouseClient` 此前在每次 ClickHouse 查询时都会绕过 pino 日志器、无条件将原始 SQL 输出到控制台，导致 API 日志被大量查询刷屏。

  查询日志现改为通过 `ClickhouseClientOptions` 上可选的按客户端 `customLogger` 以 `debug` 级别记录；未传入日志器时保持静默。API 会注入基于 pino 的日志器，使查询日志遵循现有的 `HYPERDX_LOG_LEVEL` 配置而不再写入 `console.debug`。浏览器客户端默认使用控制台日志器，将 SQL 格式化为单个多行代码块输出，确保所有构建版本中开发工具内的 SQL 日志都清晰可读，而不再挤成一长行。

  API 的默认日志级别现改为 `info`（此前为 `debug`），因此除非显式设置 `HYPERDX_LOG_LEVEL=debug`，生产环境不会输出 SQL 日志。开发与 CI 环境文件已显式指定级别，不受影响。该默认值现在也适用于 `HYPERDX_LOG_LEVEL` 被设为空字符串的场景——当环境变量未设置时 Docker Compose 会传入空值，此前会导致 pino 启动时抛出异常。

- 47fe0cd9：在直方图图表（包括 Services 仪表盘中的 Request Latency）上使用分类图表色板与共享工具提示，替代硬编码的霓虹绿填充和一次性工具提示。
- 9f640a61：在“团队设置 → API & Agents”中为个人 API 访问密钥新增“Rotate（轮换）”操作。此前个人访问密钥——用于外部 API v2 和 MCP 服务器的 Bearer 令牌——在创建账号时一次性生成且永不可更改，密钥泄漏时只能通过删除用户来补救。轮换会立即撤销旧密钥，因此使用旧密钥的 MCP / AI Agent 配置、外部 API v2 客户端、Terraform / IaC Provider 和 CI 脚本均须更新为新密钥。浏览器会话不受影响。
- c4dcab95：引入共享的 `ChartCard` 组件，使独立图表获得与自定义仪表盘磁贴一致的卡片外观（带边框表面 + 通栏标题分隔线）。卡片正文滚动时标题栏保持固定（例如包裹“Top 20 Most Time Consuming Queries”这类长列表的卡片）：在卡片模式下标题作为固定行，可滚动列表内容拥有独立的内部滚动区域，超过首屏高度后标题不再随内容滚出视野。已将服务仪表盘（HTTP、Database、Errors 以及端点和数据库查询侧边面板）与 ClickHouse 页面从旧的 `ChartBox` 包装器迁移至 `ChartCard`，统一全应用的图表卡片视觉风格。
- adba65ab：修复：按字母顺序排列 JSON 查看器的键，便于快速浏览宽 Map 列。
- 更新依赖 [8723d7af]
- 更新依赖 [be26530f]
- 更新依赖 [a4b2ad00]
- 更新依赖 [c349a5dd]
- 更新依赖 [d205a776]
- 更新依赖 [68d2ed20]
- 更新依赖 [2eedfb26]
- 更新依赖 [1ce61c0c]
- 更新依赖 [90da4097]
- 更新依赖 [43f68566]
- 更新依赖 [b1d8dc14]
- 更新依赖 [40ec0858]
- 更新依赖 [b0b13806]
- 更新依赖 [a94d6da8]
- 更新依赖 [8be68100]
- 更新依赖 [c592207b]
- 更新依赖 [9c7742fa]
- 更新依赖 [dc29d57f]
- 更新依赖 [e153f46d]
- 更新依赖 [7294944a]
- 更新依赖 [e60a7d30]
- 更新依赖 [3ecf73c2]
- 更新依赖 [3ecf73c2]
- 更新依赖 [e153f46d]
- 更新依赖 [9f640a61]
- 更新依赖 [ea127077]
- 更新依赖 [08e5b62f]
  - @hyperdx/api@2.36.0
  - @hyperdx/common-utils@0.27.0

## @hyperdx/otel-collector@2.36.0

### 次要版本变更

- 395ae8d6：功能：支持按信号类型配置 ClickHouse 表 TTL，并对存量表执行 TTL 对账。

  新增 `HYPERDX_OTEL_EXPORTER_LOGS_TTL`、`HYPERDX_OTEL_EXPORTER_TRACES_TTL`、`HYPERDX_OTEL_EXPORTER_METRICS_TTL` 和 `HYPERDX_OTEL_EXPORTER_SESSIONS_TTL`，各自均在未设置时回退到现有的 `HYPERDX_OTEL_EXPORTER_TABLES_TTL`，从而按信号独立配置数据保留期（例如将日志和 Trace 保留 6 个月，而指标保留 30 天）。

  当设置 `HYPERDX_OTEL_EXPORTER_RECONCILE_TABLE_TTL=true` 时，迁移工具也会将配置的 TTL 应用到已存在的表（`ALTER TABLE ... MODIFY TTL`），并通过差异检查确保仅变更保留期实际发生变化的表。此前修改 TTL 仅对新建表生效。延长保留期时使用 `materialize_ttl_after_modify=1`，使已在磁盘上的数据按新的更长周期保留；缩短保留期时使用 `=0`，避免启动对账触发大规模批量删除（现有数据片段按旧 TTL 自然过期）。仅对简单的 `<anchor> + <one fixed-length interval>` 保留规则执行改写：复合策略（`TO VOLUME`/`TO DISK` 分层、`RECOMPRESS`、`GROUP BY` Rollup 或多条规则）以及日历单位保留期（月/季/年）会上报并保持原样。该功能默认关闭。实现 hyperdxio/hyperdx#1311。

### 补丁变更

- d205a776：允许在 OpAMP 托管和独立采集器两种模式下通过 `HYPERDX_OTEL_EXPORTER_TIMEOUT` 配置 ClickHouse 导出器请求超时时间。默认值保持为 5 秒。

## @hyperdx/common-utils@0.27.0

### 次要版本变更

- be26530f：新增多通道告警通知 Schema：`zAlertChannels`（1–10 项）、`MAX_ALERT_CHANNELS`，以及共享的 `channel`/`channels` 跨字段校验器，为 API 的多通道告警支持做准备。
- b1d8dc14：图表公式现已支持日志和 Trace 数据源，而不仅限于指标。事件数据源上的时序图、表格图和数值图可通过字母引用的算术表达式（例如 `A / B * 100`）定义派生系列，并提供与指标数据源一致的编辑器控件（Add Formula、系列字母徽章、Show input series）。事件公式会内联编译到图表的单次扫描 SELECT 中——不会触发按系列的查询扇出——并与现有事件比率开关保持相同的缺失数据语义。
- dc29d57f：图表公式现已在所有持久化或接收图表配置的 API 接口上全面支持。External Dashboards API v2 以及 MCP 的 `save_dashboard` / `patch_dashboard` 工具现已接受折线、堆叠柱状、表格和数值构建器磁贴上的 `formulas`（基于磁贴选择项的字母引用算术表达式，如 `A / (A + B) * 100`）和 `showOperandSeries`，可通过 GET/PUT 完整往返，并在写入时校验表达式——未知系列引用、语法错误、将公式与 `asRatio` 混用、在数值磁贴上配置多个公式以及在不支持公式的数据源类型（指标、日志、Trace 之外的类型）上使用公式均会被拒绝并给出可操作的错误信息。MCP `query_tile` 可为指标与日志/Trace 事件磁贴计算公式列，query-guide Prompt 已补充相关说明，OpenAPI 规范亦加入新的 `Formula` Schema。CLI 的仪表盘磁贴管道现已将其数值/表格配置转换委托给 `@hyperdx/common-utils` 的共享实现，确保公式磁贴的操作数隐藏行为与 Web 端完全一致。
- 3ecf73c2：在组合多系列指标查询中渲染指标公式（构建器图表配置中的 `formulas`）。诸如 `A / (A + B + C) * 100` 的字母引用表达式会编译进透视后逐系列列之上的最终 SELECT 投影，并采用与比率一致的缺失数据语义：缺失的操作数计为 0，而除数为 0 或缺失时返回 NULL（在图表中渲染为断点）。`showOperandSeries: false` 仅输出公式列。支持分组与未分组的折线图、表格图和数值图，包含公式的单系列图表现在也路由至组合查询路径。
- 3ecf73c2：“Convert to SQL”现已支持多系列、比率和公式指标图表。组合后的 `UNION ALL` + 透视查询会导出为基于宏的原始 SQL 模板（每个系列分支包含一个 `$__sourceTable(<metricType>)` 宏），不再返回“cannot be auto-converted”错误。非时序指标图表仍保持不支持，与现有单系列限制一致。

### 补丁变更

- c349a5dd：多系列指标图表上的 `HAVING`、`ORDER BY` 和 `LIMIT` 现已作用于最终联结结果，不再泄漏到各个单系列分支中。它们引用图表的输出列——操作数别名、公式名称/别名、比率列、分组列及时间桶——因此类似 `"err rate" > 0.5` 的 `HAVING` 会筛选联结后的行，`ORDER BY` 真正对结果排序（此前仅应用于各分支随后被联结丢弃），而 `LIMIT`/`OFFSET` 则在所有系列间对一致的分组集合分页。
- 68d2ed20：功能：支持存在依赖关系的变量值查询。
- 2eedfb26：功能：在图表构建器磁贴中支持替换仪表盘变量。
- 1ce61c0c：功能：展开嵌套在宏参数中的仪表盘变量与宏。
- 43f68566：支持直接在告警详情页编辑和删除告警。“Edit alert”操作会打开模态框用于修改告警阈值、评估间隔、计划周期、分组条件（已保存搜索告警）、通知 Webhook 与备注；“Delete”操作（带确认）可删除告警并返回告警列表。告警 API 响应现在包含通知通道的 Webhook ID 以及告警的名称/消息模板，使编辑操作能够完整往返保留这些字段。
- 40ec0858：功能：为外部仪表盘 API 添加仪表盘变量属性。
- b0b13806：将告警触发/恢复图表标记与实际评估的数据对齐：标记现在绘制于最新评估时间桶的起始点（与评估历史表及绘制的数据点一致），而非原先向右偏移一个桶的评估执行时刻。
- a94d6da8：修复筛选器侧栏候选值在查询代理后消失的问题。批量分面值查询（KV Rollup 与 Map 文本索引查找）此前为每个键绑定一个查询参数；当键数量达到约 100 个时超出 ClickHouse Web 客户端的 URL 参数上限，请求会被静默升级为代理网关可能拒绝的 `multipart/form-data` 正文——导致所有 LowCardinality 列和 Map 属性筛选器在没有任何报错的情况下消失。现改为将键内联为经 SQL 转义的字面量，使查询以恒定参数数量通过 POST 正文发送。同时修复了一处运算符优先级 Bug，该 Bug 此前导致 KV Rollup 时间筛选（及 `notEmpty` 保护）仅作用于最后一个 OR 分支。
- 8be68100：修复复杂表达式导致仪表盘筛选器选中状态失效的问题。筛选器解析器（与搜索页共用）现在除引号深度外还会跟踪括号深度，因此诸如 `if(SeverityText = 'error' OR SeverityText = 'fatal', 'Errors', 'Non-errors')` 或 `if(SeverityText IN ('error', 'fatal'), 'Errors', 'Non-errors')` 等表达式筛选器存储的选中状态能够被正确解析，不再被丢弃或在嵌套运算符/关键字处被错误拆分。
- c592207b：修复 MCP 工具 Schema 被严格遵循 JSON Schema draft 2020-12 的客户端拒绝的问题。数值磁贴 `colorRules` 的 `between` 规则将 `value` 声明为 Zod 元组，而 `zod-to-json-schema` 会将其输出为 draft-07 的元组形式（`items: [ ... ]`）。draft 2020-12 要求 `items` 必须是单个 Schema 而非数组，因此 `clickstack_save_dashboard` 和 `clickstack_patch_dashboard` 校验失败——将 MCP 工具 Schema 直接转发给大模型提供方（例如 Anthropic API）的客户端会因 `tools.N.custom.input_schema: JSON schema is invalid` 拒绝整个工具列表，导致 MCP 服务器不可用。`value` 现改为固定长度数组，校验逻辑相同且序列化为同样的 `[min, max]` 传输格式。新增自动化测试针对 2020-12 元 Schema 校验每个 MCP 工具的输入 Schema 以防回归。
- 9c7742fa：修复混合浮点与整数聚合的多系列指标图表（例如直方图分位数 + 直方图计数）报错“No value columns found in result column metadata”的问题。组合后的 `UNION ALL` 查询现在将所有系列值归一化为 `Float64`，使合并后的列类型保持确定性，而不再因 ClickHouse 服务器的 `use_variant_as_common_type` 设置不同而报错 `NO_COMMON_TYPE` 或生成 `Variant(Float64, Int64)` 列。作为防御层，全数值型的 `Variant(...)` 结果列（例如来自原始 SQL 图表）现在也会被识别为数值列。
- 7294944a：修复：通过可注入日志器路由单次查询的 SQL 调试日志 (#2416)

  `BaseClickhouseClient` 此前在每次 ClickHouse 查询时都会绕过 pino 日志器、无条件将原始 SQL 输出到控制台，导致 API 日志被大量查询刷屏。

  查询日志现改为通过 `ClickhouseClientOptions` 上可选的按客户端 `customLogger` 以 `debug` 级别记录；未传入日志器时保持静默。API 会注入基于 pino 的日志器，使查询日志遵循现有的 `HYPERDX_LOG_LEVEL` 配置而不再写入 `console.debug`。浏览器客户端默认使用控制台日志器，将 SQL 格式化为单个多行代码块输出，确保所有构建版本中开发工具内的 SQL 日志都清晰可读，而不再挤成一长行。

  API 的默认日志级别现改为 `info`（此前为 `debug`），因此除非显式设置 `HYPERDX_LOG_LEVEL=debug`，生产环境不会输出 SQL 日志。开发与 CI 环境文件已显式指定级别，不受影响。该默认值现在也适用于 `HYPERDX_LOG_LEVEL` 被设为空字符串的场景——当环境变量未设置时 Docker Compose 会传入空值，此前会导致 pino 启动时抛出异常。

- e153f46d：指标公式配置下的数值图表始终隐藏其操作数系列：存在公式时 `convertToNumberChartConfig` 会强制设置 `showOperandSeries: false`，确保数值磁贴渲染公式列而非第一个原始操作数——无论磁贴在其他展示类型上的“Show input series”设置如何，也无论何时将公式图表切换为数值展示类型。
- 9f640a61：在“团队设置 → API & Agents”中为个人 API 访问密钥新增“Rotate（轮换）”操作。此前个人访问密钥——用于外部 API v2 和 MCP 服务器的 Bearer 令牌——在创建账号时一次性生成且永不可更改，密钥泄漏时只能通过删除用户来补救。轮换会立即撤销旧密钥，因此使用旧密钥的 MCP / AI Agent 配置、外部 API v2 客户端、Terraform / IaC Provider 和 CI 脚本均须更新为新密钥。浏览器会话不受影响。
- ea127077：将 Map KV 文本索引重写（`Map['k'] = 'v'` → `has(ItemsCol, concat('k', '=', 'v'))`，以启用 ClickHouse 的直接读取优化）应用至顶层 `where`（搜索框、已保存搜索、告警）中的 SQL 谓词，以及复制到 WHERE 子句中的 SQL `aggCondition`——此前仅对 `sql` 类型的 `filters[]` 条目执行该重写。

## @hyperdx/api@2.36.0

### 次要版本变更

- 8723d7af：告警现可通过 External API v2、内部 API 和 MCP `clickstack_save_alert` 工具的新增 `channels` 字段配置多个通知通道（最多 10 个 Webhook）。旧版单数 `channel` 字段仍支持输入并在响应中镜像返回，现有集成无需修改即可继续运行。

  请注意，告警更新采用整量替换而非合并。客户端若在更新已配置多个通道的告警时仅发送旧版 `channel` 字段，会将该告警缩减为仅剩这一个通道——请先拉取告警并重新发送完整的 `channels` 数组以保留全部通道。

- a4b2ad00：API 现已支持在启动时 MongoDB 不可达的情况下自动恢复，并暴露感知 MongoDB 状态的就绪端点。此前首次连接失败后不会重试：进程继续监听端口而所有依赖 MongoDB 的请求全部超时，`/health` 却仍返回 200，导致 Kubernetes 无限期将 Pod 标记为 Ready——进而引发 OpAMP 500 错误和采集器崩溃循环。首次连接现在采用有上限的指数退避持续重试直至成功，且 API 与 OpAMP 服务器均新增 `GET /ready` 端点，仅在 MongoDB 已连接时返回成功，否则返回 503（请将 Kubernetes readiness probe 指向该端点；`/health` 继续作为纯存活检查）。
- dc29d57f：图表公式现已在所有持久化或接收图表配置的 API 接口上全面支持。External Dashboards API v2 以及 MCP 的 `save_dashboard` / `patch_dashboard` 工具现已接受折线、堆叠柱状、表格和数值构建器磁贴上的 `formulas`（基于磁贴选择项的字母引用算术表达式，如 `A / (A + B) * 100`）和 `showOperandSeries`，可通过 GET/PUT 完整往返，并在写入时校验表达式——未知系列引用、语法错误、将公式与 `asRatio` 混用、在数值磁贴上配置多个公式以及在不支持公式的数据源类型（指标、日志、Trace 之外的类型）上使用公式均会被拒绝并给出可操作的错误信息。MCP `query_tile` 可为指标与日志/Trace 事件磁贴计算公式列，query-guide Prompt 已补充相关说明，OpenAPI 规范亦加入新的 `Formula` Schema。CLI 的仪表盘磁贴管道现已将其数值/表格配置转换委托给 `@hyperdx/common-utils` 的共享实现，确保公式磁贴的操作数隐藏行为与 Web 端完全一致。

### 补丁变更

- d205a776：允许在 OpAMP 托管和独立采集器两种模式下通过 `HYPERDX_OTEL_EXPORTER_TIMEOUT` 配置 ClickHouse 导出器请求超时时间。默认值保持为 5 秒。
- 90da4097：在 `check-alerts` worker 中禁用 mongoose `autoIndex`，防止出现 `MongoExpiredSessionError`。
- 43f68566：支持直接在告警详情页编辑和删除告警。“Edit alert”操作会打开模态框用于修改告警阈值、评估间隔、计划周期、分组条件（已保存搜索告警）、通知 Webhook 与备注；“Delete”操作（带确认）可删除告警并返回告警列表。告警 API 响应现在包含通知通道的 Webhook ID 以及告警的名称/消息模板，使编辑操作能够完整往返保留这些字段。
- 40ec0858：功能：为外部仪表盘 API 添加仪表盘变量属性。
- b0b13806：将告警触发/恢复图表标记与实际评估的数据对齐：标记现在绘制于最新评估时间桶的起始点（与评估历史表及绘制的数据点一致），而非原先向右偏移一个桶的评估执行时刻。
- c592207b：修复 MCP 工具 Schema 被严格遵循 JSON Schema draft 2020-12 的客户端拒绝的问题。数值磁贴 `colorRules` 的 `between` 规则将 `value` 声明为 Zod 元组，而 `zod-to-json-schema` 会将其输出为 draft-07 的元组形式（`items: [ ... ]`）。draft 2020-12 要求 `items` 必须是单个 Schema 而非数组，因此 `clickstack_save_dashboard` 和 `clickstack_patch_dashboard` 校验失败——将 MCP 工具 Schema 直接转发给大模型提供方（例如 Anthropic API）的客户端会因 `tools.N.custom.input_schema: JSON schema is invalid` 拒绝整个工具列表，导致 MCP 服务器不可用。`value` 现改为固定长度数组，校验逻辑相同且序列化为同样的 `[min, max]` 传输格式。新增自动化测试针对 2020-12 元 Schema 校验每个 MCP 工具的输入 Schema 以防回归。
- e153f46d：配置了公式的指标图表上的磁贴告警现在评估公式计算值，而非最后一个原始操作数系列：此前告警任务重建磁贴图表配置时会丢弃 `formulas`/`showOperandSeries`，导致公式磁贴上的告警拿原始操作数（如字节数）而非派生值与阈值比较。分组比率磁贴告警现在也会遵循 `ratioMode`（此前 `share_of_total` 被误按 `per_group` 评估）。
- 7294944a：修复：通过可注入日志器路由单次查询的 SQL 调试日志 (#2416)

  `BaseClickhouseClient` 此前在每次 ClickHouse 查询时都会绕过 pino 日志器、无条件将原始 SQL 输出到控制台，导致 API 日志被大量查询刷屏。

  查询日志现改为通过 `ClickhouseClientOptions` 上可选的按客户端 `customLogger` 以 `debug` 级别记录；未传入日志器时保持静默。API 会注入基于 pino 的日志器，使查询日志遵循现有的 `HYPERDX_LOG_LEVEL` 配置而不再写入 `console.debug`。浏览器客户端默认使用控制台日志器，将 SQL 格式化为单个多行代码块输出，确保所有构建版本中开发工具内的 SQL 日志都清晰可读，而不再挤成一长行。

  API 的默认日志级别现改为 `info`（此前为 `debug`），因此除非显式设置 `HYPERDX_LOG_LEVEL=debug`，生产环境不会输出 SQL 日志。开发与 CI 环境文件已显式指定级别，不受影响。该默认值现在也适用于 `HYPERDX_LOG_LEVEL` 被设为空字符串的场景——当环境变量未设置时 Docker Compose 会传入空值，此前会导致 pino 启动时抛出异常。

- e60a7d30：修复：在 MCP 工具调用失败时填充 Span 的 `StatusMessage`，使错误文本在 Trace 中可见。
- 9f640a61：在“团队设置 → API & Agents”中为个人 API 访问密钥新增“Rotate（轮换）”操作。此前个人访问密钥——用于外部 API v2 和 MCP 服务器的 Bearer 令牌——在创建账号时一次性生成且永不可更改，密钥泄漏时只能通过删除用户来补救。轮换会立即撤销旧密钥，因此使用旧密钥的 MCP / AI Agent 配置、外部 API v2 客户端、Terraform / IaC Provider 和 CI 脚本均须更新为新密钥。浏览器会话不受影响。
- 08e5b62f：外部仪表盘 API 不再返回与聚合类型不兼容的残留聚合参数：例如分位数聚合遗留的 `level`，或计数聚合遗留的 `valueExpression`。渲染时会忽略这些字段，但输入 Schema 会拒绝它们，此前导致 GET 响应体无法直接 PUT 回写，且导入仪表盘至 Terraform 时报错“Level can only be used with quantile aggregation function”。
- 更新依赖 [be26530f]
- 更新依赖 [c349a5dd]
- 更新依赖 [68d2ed20]
- 更新依赖 [2eedfb26]
- 更新依赖 [1ce61c0c]
- 更新依赖 [43f68566]
- 更新依赖 [b1d8dc14]
- 更新依赖 [40ec0858]
- 更新依赖 [b0b13806]
- 更新依赖 [a94d6da8]
- 更新依赖 [8be68100]
- 更新依赖 [c592207b]
- 更新依赖 [9c7742fa]
- 更新依赖 [dc29d57f]
- 更新依赖 [7294944a]
- 更新依赖 [3ecf73c2]
- 更新依赖 [3ecf73c2]
- 更新依赖 [e153f46d]
- 更新依赖 [9f640a61]
- 更新依赖 [ea127077]
  - @hyperdx/common-utils@0.27.0
