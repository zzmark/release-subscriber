## @hyperdx/app@2.35.0

### 次要版本变更

- 88f62274：新增告警详情页（`/alerts/:id`），可将告警查询结果与阈值叠加绘图，并提供加宽的评估历史条与分页评估事件流（支持分组告警的逐组明细、评估分析列及按时间范围限定的游标分页）。告警页历史条现在会渲染出错的评估窗口并展示各窗口的错误详情。该功能由 `NEXT_PUBLIC_ENABLE_ALERT_DETAILS` 开关控制（默认关闭）。
- 8508b6c7：Terraform 导出现在生成团队作用域的导入 ID（`<team_id>/<resource_id>`），支持从承载多个团队的 ClickStack 部署中导入资源。每个导入资源新增 `team` 属性，Provider 将其标记为强制重建属性——生成的文件现已提示保留该属性。Provider 最低版本要求提升至 `>= 3.25.0`，该版本在导入时会剔除仅服务端使用的仪表盘 ID，使生成的仪表盘配置在 apply 时不再频繁变动磁贴 ID（及其关联的磁贴告警）。
- 72269ece：悬停在发布标记上时，现在会列出该聚合簇中的每一次发布，包含对应服务、版本号与发布时间。此前当图表系列数超出图例显示上限时，仅凭颜色无法识别服务，而折叠的“N releases”聚合簇也未列出任何发布名称。
- 08b8783b：在仪表盘磁贴图表上叠加发布标记，展示每个服务版本首次出现的时间，便于将部署节点与数据变化对齐比对。标记作用域限定在各磁贴实际绘制的数据范围内，并着色为对应服务的系列颜色；对于无法归属到具体可见折线的图表（例如跨多服务的聚合折线）会自动隐藏标记，避免标注无法归因的发布。
- d201b71f：为日志和 Trace 数据源新增可选的 `serviceVersionExpression` 字段，用于标识运行中的服务版本。默认使用 OpenTelemetry 的 `service.version` 资源属性；若团队的发布标识位于其他位置（例如 GitOps 下的容器镜像标签），可直接指向该字段而无需修改埋点。

### 补丁变更

- 05a3fd81：新增 AlertHistory 评估读模型与 `GET /alerts/:id/evaluations` 端点：按时间范围（受保留窗口约束）提供逐窗口评估历史，支持分组告警逐组明细、评估分析字段、`ERROR` 状态窗口的去重错误展示，以及能够始终跨空隙推进的游标分页；同时为 `ERROR` 状态 AlertHistory 行与评估分析补充读侧 Schema 与类型支持。
- c46ddaee：在仪表盘详情页删除仪表盘前要求二次确认。
- b9430a62：功能：为仪表盘筛选器新增广播和变量设置。
- 546dd442：功能：改进 SQL 编辑器中变量的校验与自动补全。
- cab98c7c：功能：在原始 SQL 磁贴中支持替换仪表盘变量。
- 90729734：统一使用 `Ref` 后缀命名 `useRef` 变量并通过 ESLint 强制约束。将 10 处被标记的引用（位于 `DOMPlayer`、`EditTimeChartForm`、`useMetadata`、`sessions` 和 `utils`）重命名为以 `Ref` 结尾，将 `@eslint-react/naming-convention/ref-name` 提升为 `error`，并降低 app 包的 `--max-warnings` 上限。运行行为不变。
- 018a6486：清理 ESLint 警告并收紧 Lint 规则。解决全部 `no-unused-vars` 和 `@typescript-eslint/ban-ts-comment` 警告（移除死代码并将 `@ts-ignore` 转换为附带说明的 `@ts-expect-error`），随后在 api/app/common-utils/cli/hdx-eval 配置中将上述规则提升为 `error`，在 app 中禁用噪声较多的 `@typescript-eslint/no-empty-function` 规则，并降低各包的 `--max-warnings` 上限以防回退。运行行为不变。
- 582f3940：在“加入团队”页面展示密码要求，并使前端校验清单与服务端策略保持一致。用户接受团队邀请设置密码时，现在会看到与认证/注册页面相同的实时密码策略清单，无需再猜测长度、大小写、数字与特殊字符规则。此前该清单与服务端存在两处偏差，可能导致服务端拒绝的密码在前端全绿通过：一是特殊字符规则范围宽于后端（仅含 `~`、反引号或空格等特殊字符的密码会通过清单却在提交时失败），二是未提示 72 字符上限（超长密码会通过清单却在提交时失败）。长度规则现在同时校验下限与上限，且全部密码策略校验（长度边界、大小写、数字及可接受特殊字符集）统一提取至 `@hyperdx/common-utils` 的共享模块，供前端清单与后端 `passwordSchema` 共用，彻底消除漂移。此外，当服务端拒绝密码时，“加入团队”页面现在会显示具体失败原因（例如“Password must include at least one special character (`!@#$%^&*(),.?":{}|<>;-+=`)”），而非笼统的“Password is invalid”，明确告知用户需要修改哪些部分及允许使用的特殊字符。
- 69a89aa9：修复：恢复 Lucene 自动补全功能。
- aedb514f：多系列指标图表现在作为单条组合 ClickHouse 查询运行，而不再为每个系列单独发查询并在客户端拼接。各系列查询通过 `UNION ALL` 合并，并在 SQL 中直接透视为每个（分组，时间桶）一行，包括比率图表（`seriesReturnType: 'ratio'`）及两种 `ratioMode` 变体（此前在浏览器/Node 端对两个结果集相除）。结果结构、列命名（含同名别名的 `__{index}` 消歧）、缺失间隔语义与比率语义均保持不变；多系列图表以更少的网络往返完成渲染，且多系列指标图表的“View SQL”现在可展示完整查询而非仅显示第一个系列。
- 463fd6a1：保留旧版 JSON URL 参数中的字面百分号序列。
- 更新依赖 [fd54ac78]
- 更新依赖 [05a3fd81]
- 更新依赖 [b9430a62]
- 更新依赖 [546dd442]
- 更新依赖 [cab98c7c]
- 更新依赖 [b6196031]
- 更新依赖 [de783063]
- 更新依赖 [018a6486]
- 更新依赖 [8508b6c7]
- 更新依赖 [582f3940]
- 更新依赖 [2d33b83b]
- 更新依赖 [4fa4975a]
- 更新依赖 [f891eb19]
- 更新依赖 [4c5ccfc4]
- 更新依赖 [6662379e]
- 更新依赖 [0ed72ddf]
- 更新依赖 [aedb514f]
- 更新依赖 [f34cfaed]
- 更新依赖 [d201b71f]
- 更新依赖 [711b905d]
- 更新依赖 [908b27ed]
  - @hyperdx/common-utils@0.26.0
  - @hyperdx/api@2.35.0

## @hyperdx/otel-collector@2.35.0

### 次要版本变更

- 8351d632：为独立模式下的 OTLP 接收端新增基于 OIDC 的 Bearer 令牌认证，作为现有静态 `OTLP_AUTH_TOKEN` 的替代方案。配置 `OIDC_ISSUER_URL` 和 `OIDC_AUDIENCE` 后，将基于 OIDC 提供方发布的 JWKS 校验传入的 OTLP 请求，而不再依赖单一的长期共享密钥。

### 补丁变更

- 58a467ae：改用 OpAMP 监管进程原生的 `passthrough_logs` 转发采集器日志，替代后台 `tail` 进程。旧方案中监管进程与 `tail` 进程在无同步机制的情况下向同一个 stdout 文件描述符写入，导致两路输出在行中交错截断。原生方案由监管进程通过自身日志器重新输出采集器日志，从而避免该问题。

## @hyperdx/common-utils@0.26.0

### 次要版本变更

- fd54ac78：将告警评估错误（查询错误、超时、Webhook 失败）持久化为 `ERROR` 状态的 AlertHistory 记录，而不再仅保存最新一次快照，并按评估窗口执行 upsert 使重试合并为单行。查询超时会被单独归类（`QUERY_TIMEOUT`，包括被 ClickHouse 查询客户端包装的超时）并附带可操作的提示信息。调度与回填计算会排除 `ERROR` 行，确保失败窗口仍会被重试和回填；一旦失败窗口恢复（通过同窗口重试或后续周期回填），其过期的 `ERROR` 行会被移除。每条历史记录还会记录评估分析指标（查询/Webhook 耗时、回填桶数）。
- 05a3fd81：新增 AlertHistory 评估读模型与 `GET /alerts/:id/evaluations` 端点：按时间范围（受保留窗口约束）提供逐窗口评估历史，支持分组告警逐组明细、评估分析字段、`ERROR` 状态窗口的去重错误展示，以及能够始终跨空隙推进的游标分页；同时为 `ERROR` 状态 AlertHistory 行与评估分析补充读侧 Schema 与类型支持。
- 8508b6c7：Terraform 导出现在生成团队作用域的导入 ID（`<team_id>/<resource_id>`），支持从承载多个团队的 ClickStack 部署中导入资源。每个导入资源新增 `team` 属性，Provider 将其标记为强制重建属性——生成的文件现已提示保留该属性。Provider 最低版本要求提升至 `>= 3.25.0`，该版本在导入时会剔除仅服务端使用的仪表盘 ID，使生成的仪表盘配置在 apply 时不再频繁变动磁贴 ID（及其关联的磁贴告警）。
- 0ed72ddf：新增指标公式表达式模型：在图表配置中引入 `formulas` 项（基于字母的系列引用——`A`、`B`、`C` 对应 `select` 位置）以及纯算术解析/校验器（`core/formula.ts`），输出经校验的 AST 及结构化校验错误（未知系列引用、空表达式、语法错误、非法词元）。这是实现 `A / (A + B + C) * 100` 等指标公式的基础设施，暂未包含查询渲染或 UI 变更。

### 补丁变更

- b9430a62：功能：为仪表盘筛选器新增广播和变量设置。
- 546dd442：功能：改进 SQL 编辑器中变量的校验与自动补全。
- cab98c7c：功能：在原始 SQL 磁贴中支持替换仪表盘变量。
- 018a6486：清理 ESLint 警告并收紧 Lint 规则。解决全部 `no-unused-vars` 和 `@typescript-eslint/ban-ts-comment` 警告（移除死代码并将 `@ts-ignore` 转换为附带说明的 `@ts-expect-error`），随后在 api/app/common-utils/cli/hdx-eval 配置中将上述规则提升为 `error`，在 app 中禁用噪声较多的 `@typescript-eslint/no-empty-function` 规则，并降低各包的 `--max-warnings` 上限以防回退。运行行为不变。
- 2d33b83b：在数值与 Bool 字段搜索中仅对 Map 下标转义一次。

  针对 `Bool` 和数值类型的三个等值分支此前即便面对已渲染的 Map 下标，仍会将列表达式按标识符再次转义，导致 `Measures.latency_ms:250` 把 `` `Measures`['latency_ms'] `` 包裹进第二层反引号，使 ClickHouse 将其误认为单个标识符而非 Map 查找。对数值型 Map 加上引号可临时绕过，但 `Map(String, Bool)` 列无论是否加引号都会受影响。

- aedb514f：多系列指标图表现在作为单条组合 ClickHouse 查询运行，而不再为每个系列单独发查询并在客户端拼接。各系列查询通过 `UNION ALL` 合并，并在 SQL 中直接透视为每个（分组，时间桶）一行，包括比率图表（`seriesReturnType: 'ratio'`）及两种 `ratioMode` 变体（此前在浏览器/Node 端对两个结果集相除）。结果结构、列命名（含同名别名的 `__{index}` 消歧）、缺失间隔语义与比率语义均保持不变；多系列图表以更少的网络往返完成渲染，且多系列指标图表的“View SQL”现在可展示完整查询而非仅显示第一个系列。

## @hyperdx/api@2.35.0

### 次要版本变更

- fd54ac78：将告警评估错误（查询错误、超时、Webhook 失败）持久化为 `ERROR` 状态的 AlertHistory 记录，而不再仅保存最新一次快照，并按评估窗口执行 upsert 使重试合并为单行。查询超时会被单独归类（`QUERY_TIMEOUT`，包括被 ClickHouse 查询客户端包装的超时）并附带可操作的提示信息。调度与回填计算会排除 `ERROR` 行，确保失败窗口仍会被重试和回填；一旦失败窗口恢复（通过同窗口重试或后续周期回填），其过期的 `ERROR` 行会被移除。每条历史记录还会记录评估分析指标（查询/Webhook 耗时、回填桶数）。
- 05a3fd81：新增 AlertHistory 评估读模型与 `GET /alerts/:id/evaluations` 端点：按时间范围（受保留窗口约束）提供逐窗口评估历史，支持分组告警逐组明细、评估分析字段、`ERROR` 状态窗口的去重错误展示，以及能够始终跨空隙推进的游标分页；同时为 `ERROR` 状态 AlertHistory 行与评估分析补充读侧 Schema 与类型支持。
- 4fa4975a：新增 `clickstack_query_tiles` MCP 工具，可在单次调用中批量验证多个仪表盘磁贴。该工具接收仪表盘 ID 与可选的磁贴 ID 列表（默认为全部非 Markdown 磁贴），以受限并发执行各磁贴查询，并返回精简的逐磁贴成功/失败摘要（状态、行数、错误信息及原始 SQL 宏警告）和汇总计数。单个磁贴查询失败会在结果中内联报告而不导致整次调用失败，使 Agent 只需一两次调用即可验证整个仪表盘，而不必为每个磁贴单独调用 `clickstack_query_tile`。`clickstack_save_dashboard` 的指引现已推荐使用该批量工具进行保存后验证。
- d201b71f：为日志和 Trace 数据源新增可选的 `serviceVersionExpression` 字段，用于标识运行中的服务版本。默认使用 OpenTelemetry 的 `service.version` 资源属性；若团队的发布标识位于其他位置（例如 GitOps 下的容器镜像标签），可直接指向该字段而无需修改埋点。

### 补丁变更

- b9430a62：功能：为仪表盘筛选器新增广播和变量设置。
- b6196031：当会话对应的用户已不存在时，将其视作已登出，而非令请求报错。此前删除团队成员后，其浏览器仍保留指向已删除用户文档的会话 Cookie，而 `deserializeUser` 会将缺失的用户报为错误而非未认证会话。由于 `passport.session()` 在所有路由之前执行，携带该 Cookie 的任何请求（不论路径或方法，包括 `POST /team/setup/:token` 和 `GET /logout` 等公共路由）都会返回 `500 Something went wrong :(`，导致被移除成员既无法接受新邀请，也无法清除自身会话。现在会从会话中丢弃失效 ID 并以未认证状态继续处理请求，受保护路由返回 401 并将浏览器重定向回登录页。
- de783063：清理 api 包中剩余的少量 ESLint 警告并强制执行规则。合并认证中间件中重复的 Express `declare global` 命名空间块（因必须使用 `namespace` + 空接口扩展模式，附带带注释的局部禁用），并为有意按状态码退出的进程入口（`src/index.ts`、`src/tasks/index.ts`）局部豁免 `n/no-process-exit`。`@typescript-eslint/no-namespace`、`no-empty-object-type` 和 `n/no-process-exit` 提升为 `error`，并降低 api 的 `--max-warnings` 上限。运行行为不变。
- 018a6486：清理 ESLint 警告并收紧 Lint 规则。解决全部 `no-unused-vars` 和 `@typescript-eslint/ban-ts-comment` 警告（移除死代码并将 `@ts-ignore` 转换为附带说明的 `@ts-expect-error`），随后在 api/app/common-utils/cli/hdx-eval 配置中将上述规则提升为 `error`，在 app 中禁用噪声较多的 `@typescript-eslint/no-empty-function` 规则，并降低各包的 `--max-warnings` 上限以防回退。运行行为不变。
- 582f3940：在“加入团队”页面展示密码要求，并使前端校验清单与服务端策略保持一致。用户接受团队邀请设置密码时，现在会看到与认证/注册页面相同的实时密码策略清单，无需再猜测长度、大小写、数字与特殊字符规则。此前该清单与服务端存在两处偏差，可能导致服务端拒绝的密码在前端全绿通过：一是特殊字符规则范围宽于后端（仅含 `~`、反引号或空格等特殊字符的密码会通过清单却在提交时失败），二是未提示 72 字符上限（超长密码会通过清单却在提交时失败）。长度规则现在同时校验下限与上限，且全部密码策略校验（长度边界、大小写、数字及可接受特殊字符集）统一提取至 `@hyperdx/common-utils` 的共享模块，供前端清单与后端 `passwordSchema` 共用，彻底消除漂移。此外，当服务端拒绝密码时，“加入团队”页面现在会显示具体失败原因（例如“Password must include at least one special character (`!@#$%^&*(),.?":{}|<>;-+=`)”），而非笼统的“Password is invalid”，明确告知用户需要修改哪些部分及允许使用的特殊字符。
- f891eb19：修复（mcp）：引导 Agent 优先使用构建器查询工具而非原始 SQL（HDX-4892）。遥测数据显示 Agent（Notebook 排查场景）在约 73% 的数据查询中使用了 `clickstack_sql`——通常用于构建器工具表达更可靠的单源聚合、Top-N 和时序查询（且原始 SQL 的出错率约为 2 倍）。现已改写 `clickstack_sql` 描述将其定位为最后手段，在 `clickstack_table`、`clickstack_timeseries` 和 `clickstack_search` 中补充“优先于 SQL 使用”的提示，并新增服务端 `instructions` 工具选择策略，在 `initialize` 阶段即透出指引，不再仅依赖可选的 `query_guide` Prompt。
- 4c5ccfc4：为每个 MCP 工具添加注解（`readOnlyHint`、`destructiveHint`），使客户端能够区分只读查询工具与变更类工具。读取/查询类工具标记为只读；保存/修补和删除类工具因可覆盖或删除现有资源标记为破坏性操作。与 MCP 规范默认值冗余的提示将被省略（例如只读工具不设置无意义的 `destructiveHint`）。
- 6662379e：功能：通过 MCP 暴露摘要指标（Summary Metrics）。
- f34cfaed：移除无法正常工作的 `GET /ext/silence-alert/:token` 端点及其死代码路径。
- 711b905d：引导仪表盘 MCP Agent 通过每个选择项上的按系列 `where` 筛选构建器磁贴（table、line、stacked_bar、number、pie、bar），该字段对应图表编辑器中可见的“Where”输入框。仪表盘 Prompt 与选择项 `where` 工具描述现均朝此方向引导，同时保存和修补工具在遇到上述磁贴类型的磁贴级 `where`/`whereLanguage` 时会报错并给出可操作提示（编辑器不会为这些类型渲染磁贴级筛选器，导致其不可见且无法编辑）。search、heatmap 和 event_patterns 磁贴保留磁贴级 `where`。
- 908b27ed：拒绝引用格式错误、缺失或属于其他团队连接的数据源写入请求。
- 更新依赖 [fd54ac78]
- 更新依赖 [05a3fd81]
- 更新依赖 [b9430a62]
- 更新依赖 [546dd442]
- 更新依赖 [cab98c7c]
- 更新依赖 [018a6486]
- 更新依赖 [8508b6c7]
- 更新依赖 [2d33b83b]
- 更新依赖 [0ed72ddf]
- 更新依赖 [aedb514f]
  - @hyperdx/common-utils@0.26.0
