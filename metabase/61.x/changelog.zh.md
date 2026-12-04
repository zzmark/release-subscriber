# Metabase 61.x

- [官方更新日志](https://www.metabase.com/changelog/61)
- [版本支持周期](https://www.metabase.com/version-support)
- 首发日期：`2026-04-30`｜停止支持（EOL）：`2026-09-01`
- 整合版本（共 12 个，按版本号降序排列）：`61.21`、`61.20`、`61.19`、`61.9`、`61.8`、`61.7`、`61.6`、`61.5`、`61.4`、`61.3`、`61.2`、`61.1`

## Metabase 61.21

[官方更新日志](https://www.metabase.com/changelog/61#metabase-6121)

### 升级 | 61.21

#### Metabase 开源版 | 61.21

- Docker 镜像： [`metabase/metabase:v0.61.21.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.61.21.x/metabase.jar)

#### Metabase 商业版 | 61.21

- Docker 镜像： [`metabase/metabase-enterprise:v1.61.21.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.61.21.x/metabase.jar)

### 改进 | 61.21

#### 管理

- 启动时，加密静态加密列中仍为明文的值 [#81498](https://github.com/metabase/metabase/pull/81498)
- 如果应用数据库已有数据，启动时不对其进行加密；新增 `enable-encryption` 命令 [#81237](https://github.com/metabase/metabase/pull/81237)
- 加密订阅和提醒的收件人信息，并在发送时强制检查允许名单 [#81227](https://github.com/metabase/metabase/pull/81227)
- 按数据库引擎执行健康检查 [#78813](https://github.com/metabase/metabase/pull/78813)
- 将密码和重置令牌存储在 auth_identity 中 [#80718](https://github.com/metabase/metabase/pull/80718)
- 补充其他 Metabot 环境变量的文档 [#79662](https://github.com/metabase/metabase/pull/79662)

#### 嵌入

- 允许将 Embedding SDK 设为 SAML 弹窗的目标 [#80479](https://github.com/metabase/metabase/pull/80479)

#### 运维

- 加载数据时省去多余的服务器往返请求 [#80958](https://github.com/metabase/metabase/pull/80958)

#### 查询

- 所有目标 Schema 均已明确指定名称时，在服务端筛选 [#81250](https://github.com/metabase/metabase/pull/81250)

### 错误修复 | 61.21

#### 管理

- 修复数据库元数据端点中按表查询权限的问题 [#81397](https://github.com/metabase/metabase/pull/81397)
- 修复探测初始连接时错误占用应用数据库连接池的问题 [#81232](https://github.com/metabase/metabase/issues/81232)
- 修复还原修订时未按恢复后定义所指向的表检查权限的问题 [#80553](https://github.com/metabase/metabase/pull/80553)
- 修复 Slack 问题报告未受 `bug-reporting-enabled` 设置控制，以及非匿名报告未强制归属于当前会话用户的问题 [#80467](https://github.com/metabase/metabase/pull/80467)
- 修复同步成员关系时未按字符串精确匹配 SSO 组名的问题 [#80615](https://github.com/metabase/metabase/pull/80615)

#### 数据库

- 修复处理日期时未考虑 ClickHouse 分桶规则的问题 [#79648](https://github.com/metabase/metabase/issues/79648)
- BigQuery：修复查询参数未将 java.math.BigInteger 映射为 INT64 的问题 [#78844](https://github.com/metabase/metabase/pull/78844)

#### 嵌入

- 修复在公开和嵌入端点中，未将 `:param_fields` 限制为公开的 Field 列及已启用参数的问题 [#81383](https://github.com/metabase/metabase/pull/81383)
- 修复未校验嵌入式 SAML 弹窗来源的问题 [#80494](https://github.com/metabase/metabase/pull/80494)

#### 运维

- 修复渲染通知邮件时未转义参数和标题文本的问题 [#80055](https://github.com/metabase/metabase/pull/80055)
- 修复导出目标 ID 不存在时未返回可操作错误信息的问题 [#80809](https://github.com/metabase/metabase/pull/80809)
- 修复通知 API 未遵循 HTTP PUT 规范的问题 [#79821](https://github.com/metabase/metabase/pull/79821)

#### 内容组织

- 修复未限制通知 Markdown 链接可用协议，以及未按邮箱地址比较订阅收件人差异的问题 [#80597](https://github.com/metabase/metabase/pull/80597)

#### 查询

- 修复在 Postgres 筛选条件中未按转换后的时区编译当前时间的问题 [#80155](https://github.com/metabase/metabase/issues/80155)
- 修复浏览无 Schema 层级的数据库中的表时未跳过字段的问题 [#79101](https://github.com/metabase/metabase/pull/79101)

#### 报表

- 修复租户集合在仪表板问题选择器中显示为未知的问题 [#80726](https://github.com/metabase/metabase/issues/80726)

## Metabase 61.20

[官方更新日志](https://www.metabase.com/changelog/61#metabase-6120)

### 升级 | 61.20

#### Metabase 开源版 | 61.20

- Docker 镜像： [`metabase/metabase:v0.61.20.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.61.20.x/metabase.jar)

#### Metabase 商业版 | 61.20

- Docker 镜像： [`metabase/metabase-enterprise:v1.61.20.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.61.20.x/metabase.jar)

### 改进 | 61.20

#### 管理

- 通过 API 创建原生查询数据操作（Action）需要原生查询权限 [#80612](https://github.com/metabase/metabase/pull/80612)
- 新增使用服务端密钥签署会话密钥的设置 [#80046](https://github.com/metabase/metabase/pull/80046)
- 为测试订阅的端点增加权限检查 [#80136](https://github.com/metabase/metabase/pull/80136)
- 发送通知和使用内联渠道需要写入权限 [#80069](https://github.com/metabase/metabase/pull/80069)

#### 数据库

- 拒绝使用与驱动默认角色哨兵值相同的模拟角色 [#80616](https://github.com/metabase/metabase/pull/80616)

#### 嵌入

- 嵌入功能现可指定多个备用字体，原来只能指定一个 [#80442](https://github.com/metabase/metabase/pull/80442)

### 错误修复 | 61.20

#### 管理

- 修复切换到组级权限时未清除“所有租户用户”的 Metabot 访问权限的问题 [#80394](https://github.com/metabase/metabase/issues/80394)

#### 数据库

- 修复保存查询执行信息时错误地将字符串值按标识符引用的问题 [#74468](https://github.com/metabase/metabase/issues/74468)

#### 查询

- 修复移除默认行数限制后 Mongo 原生查询预览侧栏异常的问题 [#80395](https://github.com/metabase/metabase/pull/80395)

## Metabase 61.19

[官方更新日志](https://www.metabase.com/changelog/61#metabase-6119)

### 升级 | 61.19

#### Metabase 开源版 | 61.19

- Docker 镜像： [`metabase/metabase:v0.61.19.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.61.19.x/metabase.jar)

#### Metabase 商业版 | 61.19

- Docker 镜像： [`metabase/metabase-enterprise:v1.61.19.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.61.19.x/metabase.jar)

### 发布说明 | 61.19

本版重点加强 Metabase 的安全性。其中许多改动已经包含在此前仅以 JAR 和 Docker 镜像发布的小版本中。

部分安全措施要求我们对 Metabase 做出破坏性变更。

**破坏性变更**包括：

- 不再支持以未记入文档的方式调用 Metabase API，也不再支持前端并非严格需要的调用方式
  - 一项较显著的 API 变更是，`/api/card/{card-id}/query/{export-format}` 端点现在要求 `parameters` 数组内每个参数都有非空的 `id`。可从卡片参数数组条目取得该 ID：GET /api/card/{card-id} 返回的 parameters 数组中，每个条目均含 id（UUID）、slug 和 target，可将筛选器名称映射到 ID 后重复使用。
- 用户现在必须对问题所依赖的一切内容拥有集合“查看”权限，涵盖整条依赖链上的模型、指标及其他问题。
  - 如果链上任一依赖项所在的集合未授予该用户查看权限，卡片将报权限错误，并指明其无权访问的项目。
- 序列化导出不再包含数据库密钥；导入仍然可用。

### 其他改进 | 61.19

#### 管理

- 安全公告现在更清楚地显示受影响的版本范围 [#78649](https://github.com/metabase/metabase/pull/78649)

#### 数据库

- 新增 warehouse-allowed-hosts 设置，控制 Metabase 可以连接的网络 [#79181](https://github.com/metabase/metabase/pull/79181)

#### 内容组织

- 提高 GET /api/collection 的性能 [#79073](https://github.com/metabase/metabase/pull/79073)

### 错误修复 | 61.19

#### 管理

- 修复 v1.58 对 SC-2026-015 发出误报通知的问题 [#79404](https://github.com/metabase/metabase/issues/79404)
- 修复 Customer RCLS 权限组的用户无法使用指标的问题 [#76044](https://github.com/metabase/metabase/issues/76044)
- 修复在 MySQL 中移除单表的创建查询权限时误删整个数据库权限的问题 [#74956](https://github.com/metabase/metabase/issues/74956)
- 修复添加新的组映射后用户预配控件变为“已禁用”的问题 [#75352](https://github.com/metabase/metabase/issues/75352)

#### 数据库

- 修复大规模 Databricks 部署启用多个目录时，因 IN 元组比较拖慢字段同步导致每个 Schema 耗时约 3.5 分钟的问题 [#79504](https://github.com/metabase/metabase/issues/79504)
- BigQuery：修复查询长度超过 1 MB 时直接暴露底层数据库技术错误而缺乏友好提示的问题 [#79019](https://github.com/metabase/metabase/issues/79019)
- 修复 URI 路径分隔符存在歧义的错误 [#59984](https://github.com/metabase/metabase/issues/59984)

#### 嵌入

- 修复嵌入式应用中无法将内容复制到剪贴板的问题 [#80067](https://github.com/metabase/metabase/issues/80067)
- Embedding SDK：修复在仪表板中调整表格列宽导致卡片崩溃并提示“Maximum update depth exceeded”（ResizeObserver 与 setState 循环）的问题 [#78557](https://github.com/metabase/metabase/issues/78557)

#### 运维

- 修复 v1.63 依赖回填任务导致大型实例每小时因内存耗尽而崩溃的问题 [#79362](https://github.com/metabase/metabase/issues/79362)
- 缓存：修复采用 stale-while-revalidate 时，未获得刷新租约的请求可能收到无时效上限的陈旧缓存结果的问题 [#78339](https://github.com/metabase/metabase/issues/78339)

#### 查询

- 修复查询超时后 Metabase 显示不明确错误“query_processor.middleware.cache Error processing query: Assert failed: (some? %)”的问题 [#66655](https://github.com/metabase/metabase/issues/66655)
- SQL Server：修复当报表时区非 UTC 时，在 `datetimeoffset` 列上使用“今天”相对日期筛选器返回错误行的问题 [#78612](https://github.com/metabase/metabase/issues/78612)

## Metabase 61.9

[官方更新日志](https://www.metabase.com/changelog/61#metabase-619)

### 升级 | 61.9

#### Metabase 开源版 | 61.9

- Docker 镜像： [`metabase/metabase:v0.61.9.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.61.9.x/metabase.jar)

#### Metabase 商业版 | 61.9

- Docker 镜像： [`metabase/metabase-enterprise:v1.61.9.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.61.9.x/metabase.jar)

### 改进 | 61.9

- 将目标数据库错误提示改进移植到本分支 ([#77893](https://github.com/metabase/metabase/issues/77893))
- 添加用户属性时，自动聚焦新的键字段 ([#77715](https://github.com/metabase/metabase/issues/77715))
- 支持从行和列安全设置直接浏览已保存的问题 ([#77614](https://github.com/metabase/metabase/issues/77614))

### 错误修复 | 61.9

**查询**

- 修复高级行级安全（RLS）规则使用仅选择部分字段的问题时重新映射失效的问题 ([#78187](https://github.com/metabase/metabase/issues/78187))

## Metabase 61.8

[官方更新日志](https://www.metabase.com/changelog/61#metabase-618)

### 升级 | 61.8

#### Metabase 开源版 | 61.8

- Docker 镜像： [`metabase/metabase:v0.61.8.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.61.8.x/metabase.jar)

#### Metabase 商业版 | 61.8

- Docker 镜像： [`metabase/metabase-enterprise:v1.61.8.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.61.8.x/metabase.jar)

## Metabase 61.7

[官方更新日志](https://www.metabase.com/changelog/61#metabase-617)

### 升级 | 61.7

#### Metabase 开源版 | 61.7

- Docker 镜像： [`metabase/metabase:v0.61.7.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.61.7.x/metabase.jar)

#### Metabase 商业版 | 61.7

- Docker 镜像： [`metabase/metabase-enterprise:v1.61.7.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.61.7.x/metabase.jar)

### 改进 | 61.7

**AI**

- 提高 Metabot 处理大型数据库时的性能 ([#76944](https://github.com/metabase/metabase/issues/76944), [#76588](https://github.com/metabase/metabase/issues/76588))
- 给 MCP 服务器的 `create_question` 和 `create_dashboard` 工具显式传入 null 集合时，现在可保存至根集合；此前会被默默保存至个人集合 ([#75727](https://github.com/metabase/metabase/issues/75727))

**其他**

- 更新随附依赖以纳入上游安全修复，涉及 Apache HTTP 客户端库、c3p0、Jackson、Netty、OpenTelemetry 及前端库 dompurify、js-yaml 和 markdown-it ([#77204](https://github.com/metabase/metabase/issues/77204), [#77000](https://github.com/metabase/metabase/issues/77000), [#76980](https://github.com/metabase/metabase/issues/76980), [#76899](https://github.com/metabase/metabase/issues/76899), [#76533](https://github.com/metabase/metabase/issues/76533), [#76531](https://github.com/metabase/metabase/issues/76531), [#76530](https://github.com/metabase/metabase/issues/76530), [#76529](https://github.com/metabase/metabase/issues/76529))

### 错误修复 | 61.7

**管理**

- 修复升级后使用情况分析可能失效的问题 ([#76421](https://github.com/metabase/metabase/issues/76421))

**内容组织**

- 修复提及另一张图表时无法向文档添加评论的问题 ([#70536](https://github.com/metabase/metabase/issues/70536))

## Metabase 61.6

[官方更新日志](https://www.metabase.com/changelog/61#metabase-616)

### 升级 | 61.6

#### Metabase 开源版 | 61.6

- Docker 镜像： [`metabase/metabase:v0.61.6.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.61.6.x/metabase.jar)

#### Metabase 商业版 | 61.6

- Docker 镜像： [`metabase/metabase-enterprise:v1.61.6.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.61.6.x/metabase.jar)

### 错误修复 | 61.6

**管理**

- 修复数据库同步时因 `set-default-table-permissions!` 加载该数据库整张 `data_permissions` 表而导致内存耗尽的问题 ([#76077](https://github.com/metabase/metabase/issues/76077))

**数据库**

- 修复保存基于 SQLite 数据库的问题后未保留自定义列类型的问题 ([#75604](https://github.com/metabase/metabase/issues/75604))

## Metabase 61.5

[官方更新日志](https://www.metabase.com/changelog/61#metabase-615)

### 升级 | 61.5

#### Metabase 开源版 | 61.5

- Docker 镜像： [`metabase/metabase:v0.61.5.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.61.5.x/metabase.jar)

#### Metabase 商业版 | 61.5

- Docker 镜像： [`metabase/metabase-enterprise:v1.61.5.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.61.5.x/metabase.jar)

### 改进 | 61.5

- 改进 CPU 性能 ([#75553](https://github.com/metabase/metabase/issues/75553), [#75533](https://github.com/metabase/metabase/issues/75533))
- 将 MCP 规范 URL 和 OAuth 代理发现支持移植到 v61 (#75025、#75110) ([#75494](https://github.com/metabase/metabase/issues/75494))
- 显示 MCP 保存问题的位置，默认保存到个人集合 ([#75491](https://github.com/metabase/metabase/issues/75491))
- 在无法访问的指标页面上更清楚地显示权限状态 ([#75068](https://github.com/metabase/metabase/issues/75068))

### 错误修复 | 61.5

**管理**

- 修复仅使用 OIDC 作为 SSO 提供程序时无法禁用密码登录的问题 ([#75252](https://github.com/metabase/metabase/issues/75252))

**查询**

- 修复原生 SQL 编辑器的搜索忽略所选数据库的问题 ([#75757](https://github.com/metabase/metabase/issues/75757))

## Metabase 61.4

[官方更新日志](https://www.metabase.com/changelog/61#metabase-614)

### 升级 | 61.4

#### Metabase 开源版 | 61.4

- Docker 镜像： [`metabase/metabase:v0.61.4.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.61.4.x/metabase.jar)

#### Metabase 商业版 | 61.4

- Docker 镜像： [`metabase/metabase-enterprise:v1.61.4.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.61.4.x/metabase.jar)

### 改进 | 61.4

- 从 `/api/session/properties` 响应中移除 `setup-token` ([#72908](https://github.com/metabase/metabase/issues/72908))
- 连接 Databricks 时检查 VolumeOperationAllowedLocalPaths ([#74375](https://github.com/metabase/metabase/issues/74375))
- 数据参考遵循沙箱限制 ([#74902](https://github.com/metabase/metabase/issues/74902))
- 为 MCP 服务器的 create_query 工具增加权限检查 ([#74869](https://github.com/metabase/metabase/issues/74869))
- 性能改进 ([#74326](https://github.com/metabase/metabase/issues/74326), [#74406](https://github.com/metabase/metabase/issues/74406), [#74706](https://github.com/metabase/metabase/issues/74706), [#74325](https://github.com/metabase/metabase/issues/74325))

### 错误修复 | 61.4

**查询**

- 修复对时间戳列使用自定义表达式 `between` 时未包含上界的问题 ([#74860](https://github.com/metabase/metabase/issues/74860))
- 修复图形界面问题按自定义表达式排序时部分日文名称引发错误的问题（目前仅在 BigQuery 中发现） ([#75117](https://github.com/metabase/metabase/issues/75117))
- 修复原生查询模板标签的维度使用 pMBQL 字段引用格式时 POST /api/card 失败并返回 HTTP 500 的问题 ([#74615](https://github.com/metabase/metabase/issues/74615))

**可视化**

- 修复从 55 升级到 57 后透视表设置异常的问题 ([#74950](https://github.com/metabase/metabase/issues/74950))

**其他**

- 修复 MCP 服务器处理带联接的问题时出现异常的问题 ([#73781](https://github.com/metabase/metabase/issues/73781))
- 修复通过邮件发送仪表板订阅时，.xlsx 附件中货币列缺少 $ 符号的问题 ([#73610](https://github.com/metabase/metabase/issues/73610))

## Metabase 61.3

[官方更新日志](https://www.metabase.com/changelog/61#metabase-613)

### 升级 | 61.3

#### Metabase 开源版 | 61.3

- Docker 镜像： [`metabase/metabase:v0.61.3.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.61.3.x/metabase.jar)

#### Metabase 商业版 | 61.3

- Docker 镜像： [`metabase/metabase-enterprise:v1.61.3.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.61.3.x/metabase.jar)

### 改进 | 61.3

**AI**

- 允许管理员购买 Metabot AI ([#74602](https://github.com/metabase/metabase/issues/74602))
- 为 ChatGPT 应用做好 MCP 适配准备 ([#74435](https://github.com/metabase/metabase/issues/74435))
- MCP：通知客户端工具列表已更改（GHY-3661） ([#74679](https://github.com/metabase/metabase/issues/74679))
- 在自托管实例中收集 Metabot 反馈 ([#74555](https://github.com/metabase/metabase/issues/74555))
- [AI 分析] 对全部 Metabot 表按 MB_AI_USAGE_MAX_RETENTION_DAYS 清理过期数据 ([#74035](https://github.com/metabase/metabase/issues/74035))
- [AI 分析] 日期筛选器遵循数据保留期 ([#74441](https://github.com/metabase/metabase/issues/74441))
- [AI 分析] 支持按资料、用户名和 IP 地址对会话排序 ([#74380](https://github.com/metabase/metabase/issues/74380))

**其他**

- 在管理设置中增加远程同步的升级入口 ([#73948](https://github.com/metabase/metabase/issues/73948))
- 转换页增加没有可写数据库时的提示状态 ([#72880](https://github.com/metabase/metabase/issues/72880))
- 对转换内部的查询使用转换超时设置 ([#72522](https://github.com/metabase/metabase/issues/72522))
- 移除序列化和反序列化输出中多余的卡片字段 ([#72055](https://github.com/metabase/metabase/issues/72055))

### 错误修复 | 61.3

**管理**

- 修复安全中心的测试通知被发送至无效地址的问题 ([#73693](https://github.com/metabase/metabase/issues/73693))
- 修复 AI 设置自动重新加载时界面闪烁并失去焦点的问题 ([#73489](https://github.com/metabase/metabase/issues/73489))

**嵌入**

- 修复前端错误总是被发送至无效端点的问题 ([#74599](https://github.com/metabase/metabase/issues/74599))
- 修复嵌入向导 SSO 流程第三步内边距过大的问题 ([#74342](https://github.com/metabase/metabase/issues/74342))
- 修复从 InteractiveDashboard 导航到另一个仪表板后样式错乱的问题 ([#74312](https://github.com/metabase/metabase/issues/74312))
- 修复模块化嵌入的 Metabase-Browser 组件中新建问题与新建仪表板保存选项不一致的问题 ([#72917](https://github.com/metabase/metabase/issues/72917))

**查询**

- 修复对 UUID 类型列使用搜索框筛选器且在筛选器配置中将值映射为标签时返回 500 错误的问题 ([#74766](https://github.com/metabase/metabase/issues/74766))
- 修复从 v59 直接升级到 v61 时迁移失败的问题 ([#74443](https://github.com/metabase/metabase/issues/74443))

**其他**

- 修复 render-minibar 抛出 NullPointerException 导致 Slack 和邮件通知失败的问题 ([#74007](https://github.com/metabase/metabase/issues/74007))

## Metabase 61.2

[官方更新日志](https://www.metabase.com/changelog/61#metabase-612)

### 升级 | 61.2

#### Metabase 开源版 | 61.2

- Docker 镜像： [`metabase/metabase:v0.61.2.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.61.2.x/metabase.jar)

#### Metabase 商业版 | 61.2

- Docker 镜像： [`metabase/metabase-enterprise:v1.61.2.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.61.2.x/metabase.jar)

### 改进 | 61.2

**Metabot**

- 即使尚未配置 Metabot，也显示聊天界面并提示用户配置 ([#72298](https://github.com/metabase/metabase/issues/72298))
- 在 Metabot 聊天的数据源控件中显示模型的正确路径 ([#74185](https://github.com/metabase/metabase/issues/74185))
- AI 聊天概览页查询区域的按钮保持原有大小 ([#74159](https://github.com/metabase/metabase/issues/74159))

**其他**

- 在 Cloud Starter 中隐藏空的使用情况跟踪区域 ([#74262](https://github.com/metabase/metabase/issues/74262))
- 改进问题和仪表板侧边面板中使用情况分析的升级提示 ([#73933](https://github.com/metabase/metabase/issues/73933))

### 错误修复 | 61.2

**管理**

- 修复无法在界面中使用 SQL 问题配置沙箱的问题 ([#74290](https://github.com/metabase/metabase/issues/74290))
- 修复点击“Install in Cursor”只会切换开关而无法启动安装的问题 ([#74258](https://github.com/metabase/metabase/issues/74258))

**嵌入**

- 修复笔记本编辑器中的保存按钮错误左对齐的问题 ([#73835](https://github.com/metabase/metabase/issues/73835))

## Metabase 61.1

[官方更新日志](https://www.metabase.com/changelog/61#metabase-611)

### 本版有哪些更新？ | 61.1

- [嵌入式分析更新](https://www.metabase.com/changelog/61#embedded-analytics-updates--611)
- [AI 更新](https://www.metabase.com/changelog/61#ai-updates--611)
- [新功能](https://www.metabase.com/changelog/61#new-features--611)
- [改进](https://www.metabase.com/changelog/61#enhancements--611)
- [错误修复](https://www.metabase.com/changelog/61#bug-fixes--611)

### 升级 | 61.1

#### Metabase 开源版 | 61.1

- Docker 镜像： [`metabase/metabase:v0.61.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.61.x/metabase.jar)

#### Metabase 商业版 | 61.1

- Docker 镜像： [`metabase/metabase-enterprise:v1.61.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.61.x/metabase.jar)

### 嵌入式分析更新 | 61.1

- **嵌入内容的详细使用情况分析**（Pro/Enterprise）
  - [使用情况分析](https://www.metabase.com/docs/latest/usage-and-performance-tools/usage-analytics)集合中新增仪表板，可按嵌入内容、身份验证类型和租户等维度查看浏览量和用户数。
  - 开启个人身份信息（PII）识别后，还可按主机、用户代理和 IP 等记录分析数据。
  - 查询日志分析新增列，显示查询是否使用了数据库路由或身份模拟。
- **模块化嵌入主题**（Pro/Enterprise）
  - 为嵌入内容创建并保存外观主题预设，包括字体和颜色，然后一键应用。
  - 前往**管理 > 嵌入 > 主题**创建并保存主题，然后在嵌入向导（Ctrl+k > 新建嵌入）中使用。
- **模块化嵌入的移动端体验**
  - 改进移动端嵌入组件中图表、可视化设置、查询构建器和集合浏览器的触控操作。
- **为使用 JWT 的访客嵌入添加令牌续期机制** ([#69010](https://github.com/metabase/metabase/issues/69010))
  - 以前访客嵌入的 JWT 不会自动重新生成，导致筛选器被重置等问题。
  - 现在可在主配置中指定 `guestEmbedProviderUri`，指向获取新 JWT 的端点。
- **嵌入式分析的其他更新**
  - 改进嵌入入门流程。连接数据库并创建仪表板后可以返回指南，设置行级安全性（RLS）时隐藏示例数据库。
  - 在模块化分析设置向导中添加 Pro 功能升级提示。
  - 新增 `useMetabot` 钩子，可自定义嵌入式 AI 聊天的布局。
  - Embedding SDK 的 npm 包发布工作流支持可信发布者。

### AI 更新 | 61.1

- **AI 权限控制与用量限制**（Pro/Enterprise）
  - 配置各用户组可以使用的 AI 工具，例如 AI 聊天和 SQL 生成，也可不给予任何工具权限。
  - 设置全局和各用户组的 Token 或消息数量上限。
  - 前往**管理 > AI > 使用权限**进行设置。
- **AI 使用情况分析**（Pro/Enterprise）
  - 按日期和用户组监测 Token 用量。
- **自定义 Metabot AI**（Pro/Enterprise）
  - 可设置 Metabase 内置 AI Agent 的名称和图标。
  - 前往**管理 > AI > 自定义**进行设置。
- **添加自己的系统提示词**（Pro/Enterprise）
  - 为 Metabot 的常规聊天、自然语言查询和 SQL 生成工具分别预设指令，作为对应工具的系统提示词。
  - 前往**管理 > AI > 系统提示词**进行设置。
- **改进 Metabot 的查询能力**
  - Metabot 现在可以在查询构建器中使用自定义表达式、创建自定义列、使用联接和构建多步骤查询等。

### 新功能 | 61.1

- 参阅**[AI 更新](https://www.metabase.com/changelog/61#ai-updates--610-beta)**和**[嵌入式分析更新](https://www.metabase.com/changelog/61#embedded-analytics-updates--610-beta)**。
- **转换按用量计费**
  - 按转换的实际运行次数单次计费，无需批量购买。
  - 前 1,000 次转换免费。
- **使用指标执行算术运算**
  - 在指标浏览器中可以对来自不同表和数据库的指标执行算术运算。例如，无论数据源如何，都可以用 `Revenue / Daily Active Users` 计算 `Revenue Per User`。
  - 打开一个指标，在顶部栏输入表达式即可开始。

### 重要界面变更 | 61.1

- 在指标浏览器中查看指标时，现使用*单击鼠标左键*打开分组菜单，原先需*单击鼠标右键*。
- 在指标浏览器顶部栏添加多个指标时，输入逗号，添加下一个指标并按 Enter。此操作取代了从列表中选择指标的方式。

### 改进 | 61.1

- 可以停用转换作业并保留配置
- 指标浏览器筛选器支持添加分群
- 指标浏览器新增“总计”选项卡，显示指标未经分组的总值
- 支持在 JWT 正文中传递参数 ([#47486](https://github.com/metabase/metabase/issues/47486))

<details>
<summary>更多改进……</summary>

**指标**

- 当指标查看器没有结果时，显示“无结果”提示 ([#73705](https://github.com/metabase/metabase/issues/73705))
- 在指标查看器中使用小型选择器和实体选择器 ([#73137](https://github.com/metabase/metabase/issues/73137))
- 修复指标查看器报“没有兼容维度”的问题 ([#72731](https://github.com/metabase/metabase/issues/72731))
- 修复指标查看器选项卡选择器中维度重复和“多个维度”标签错误的问题 ([#72637](https://github.com/metabase/metabase/issues/72637))
- 添加计算维度和图表关注度的函数 ([#72630](https://github.com/metabase/metabase/issues/72630))
- 支持使用数字作为指标名称 ([#71870](https://github.com/metabase/metabase/issues/71870))
- GDGT-2089：调整可视化设置侧边栏样式 ([#71472](https://github.com/metabase/metabase/issues/71472))

**远程同步与序列化**

- 修复 Python 转换的序列化和反序列化问题 ([#71735](https://github.com/metabase/metabase/issues/71735))
- 为序列化和反序列化的文件及文件夹使用易读的名称 ([#71583](https://github.com/metabase/metabase/issues/71583))
- 在序列化和反序列化时跳过默认值 ([#71544](https://github.com/metabase/metabase/issues/71544))
- 修复实体不存在时，其数据库、数据表或字段 ID 导致序列化和反序列化失败的问题 ([#72399](https://github.com/metabase/metabase/issues/72399))
- 修复 Git 同步，使其能够从托管的导出目录中移除过期的 YAML 文件 ([#71739](https://github.com/metabase/metabase/issues/71739))
- 远程同步发生冲突时，切换分支仅更新部分设置 ([#69874](https://github.com/metabase/metabase/issues/69874))

**转换**

- 未启用转换检查器时，显示该功能的升级提示 ([#71341](https://github.com/metabase/metabase/issues/71341))
- 创建转换时，为不可用的数据库显示工具提示 ([#70987](https://github.com/metabase/metabase/issues/70987))

**AI**

- 为 Anthropic 模型添加提示词缓存 ([#72851](https://github.com/metabase/metabase/issues/72851))
- 为 AI 分析、控制、自定义和提示词区域添加升级提示 ([#73515](https://github.com/metabase/metabase/issues/73515))
- 将 MCP 和 Agent API 移至独立的设置页面 ([#73838](https://github.com/metabase/metabase/issues/73838))
- 为 API 中的工具添加标题，以符合 Claude Connector 的要求 ([#73725](https://github.com/metabase/metabase/issues/73725))
- 改进多项 AI 搜索和查询工具功能 ([#73304](https://github.com/metabase/metabase/issues/73304))
- 在管理界面中为 MCP 设置添加直达 Cursor 的按钮 ([#72890](https://github.com/metabase/metabase/issues/72890))
- 新增 create_question 和 create_dashboard 两项 MCP 工具 ([#72742](https://github.com/metabase/metabase/issues/72742))
- 添加提供字段值的端点 ([#73003](https://github.com/metabase/metabase/issues/73003))

**管理**

- 为 Oracle 和 SQL Server 实现 current-user-table-privileges，修复 N+1 查询问题 ([#72043](https://github.com/metabase/metabase/issues/72043))

**其他**

- 在嵌入主题中使用正方形和八边形配色方案 ([#73535](https://github.com/metabase/metabase/issues/73535))
- 将参数放入 JWT 正文内部，修正参数位置 ([#47486](https://github.com/metabase/metabase/issues/47486))

</details>

### 错误修复 | 61.1

**管理**

- 修复远程同步加载文档时修订事件失败的问题 ([#72293](https://github.com/metabase/metabase/issues/72293))
- 修复在数据库或 Schema 视图中，所有表均已禁止访问的数据库或 Schema 仍显示为已设置细粒度权限的问题 ([#73520](https://github.com/metabase/metabase/issues/73520))
- 修复含 UUID 列的 Snowflake 表同步失败并提示“no Fields associated with it”的问题 ([#71595](https://github.com/metabase/metabase/issues/71595))
- 修复 SQLite 外键关系无法同步的问题 ([#45788](https://github.com/metabase/metabase/issues/45788))

**数据库**

- 修复使用 Metabase 字段筛选器查询 Athena 数据时发生字段匹配错误的问题 ([#47003](https://github.com/metabase/metabase/issues/47003))
- 修复查询报错提示函数 floor(money) 不存在的问题 ([#32068](https://github.com/metabase/metabase/issues/32068))

**嵌入**

- 修复身份验证嵌入流程中的竞态条件导致无法设置商业版翻译端点的问题 ([#73927](https://github.com/metabase/metabase/issues/73927))
- 修复 Embedding SDK 的身份验证状态钩子在初次加载后一直为 null、直到路由变化才更新的问题 ([#73608](https://github.com/metabase/metabase/issues/73608))
- 修复在模块化嵌入的面包屑导航中选择“新建探索”时提示信息不清晰的问题 ([#72918](https://github.com/metabase/metabase/issues/72918))
- 修复模块化嵌入导出 PDF 时缺少进度指示的问题 ([#72771](https://github.com/metabase/metabase/issues/72771))
- 修复商业版实例上访客嵌入设置错误内容翻译端点的问题 ([#71279](https://github.com/metabase/metabase/issues/71279))
- 修复在静态嵌入视图中，基于“包含”筛选运算符的联动下拉筛选器失效的问题 ([#57028](https://github.com/metabase/metabase/issues/57028))
- 修复 SDK 样式泄漏并影响宿主应用的问题 ([#72956](https://github.com/metabase/metabase/issues/72956))
- 修复模块化嵌入导出 PDF 时缺少进度指示的问题 ([#72771](https://github.com/metabase/metabase/issues/72771))
- 修复管理员无法在问题选择器中浏览共享集合的问题 ([#71936](https://github.com/metabase/metabase/issues/71936))

**内容组织**

- 修复 MongoDB、MariaDB 等无 Schema 层级的数据库访问 /browse/databases/:id 页面时卡死并提示“Maximum update depth exceeded”的问题 ([#73928](https://github.com/metabase/metabase/issues/73928))
- 修复保存文档时对话框默认选中已停用 Library 的问题 ([#73538](https://github.com/metabase/metabase/issues/73538))
- 修复文档加载状态提示未居中的问题 ([#73442](https://github.com/metabase/metabase/issues/73442))
- 修复新创建的问题需再次打开才会出现在最近使用列表中的问题 ([#70014](https://github.com/metabase/metabase/issues/70014))
- 修复点击侧边栏中已展开集合时界面闪烁的问题 ([#73291](https://github.com/metabase/metabase/issues/73291))

**查询**

- 修复嵌套问题包含 JSON 字段时 Metabase 构建查询有误的问题 ([#73776](https://github.com/metabase/metabase/issues/73776))
- 修复使用 MCP 时生成的 SQL Server 2019 查询将 TOP 与 OFFSET/FETCH 混用导致语法错误的问题 ([#73483](https://github.com/metabase/metabase/issues/73483))
- 修复范围字段筛选器为空时发送 null 参数导致运行按钮遮罩一直显示的问题 ([#70311](https://github.com/metabase/metabase/issues/70311))
- 修复已聚合的查询指标仍返回 `drill-thru/distribution` 下钻选项的问题 ([#34341](https://github.com/metabase/metabase/issues/34341))

**报表**

- 修复在仪表板上编辑数值卡片标题时，标题出现在“条件颜色”设置中的问题 ([#73070](https://github.com/metabase/metabase/issues/73070))
- 修复无法将仪表板中的问题保存到仪表板所在集合的问题 ([#71047](https://github.com/metabase/metabase/issues/71047))
- 修复某些情况下切换选项卡会意外重新运行查询的问题 ([#70534](https://github.com/metabase/metabase/issues/70534))

**其他**

- 修复从 60 升级到 61 beta 失败的问题 ([#74047](https://github.com/metabase/metabase/issues/74047))
- 修复启用 Slack 中的 Metabot 后，登录页错误显示“使用 SSO 登录”的问题 ([#73672](https://github.com/metabase/metabase/issues/73672))
- 修复在深色模式下打开 Data Studio 时短暂闪现浅色模式的问题 ([#72487](https://github.com/metabase/metabase/issues/72487))
- 修复使用“让 Metabot 修复”时重置 SQL 变量配置的问题 ([#68991](https://github.com/metabase/metabase/issues/68991))
- 修复 Slack 频道改名后仪表板订阅无法继续使用的问题 ([#19496](https://github.com/metabase/metabase/issues/19496))
