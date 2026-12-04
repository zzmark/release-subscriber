# Metabase 60.x

- [官方更新日志](https://www.metabase.com/changelog/60)
- [版本支持周期](https://www.metabase.com/version-support)
- 首发日期：`2026-03-26`｜停止支持（EOL）：`2026-09-01`
- 整合版本（共 18 个公开版本，另含 1 个私有安全修复区间 `60.16–60.24`，按版本号降序排列）：`60.27`、`60.26`、`60.25`、`60.16–60.24`、`60.15`、`60.14`、`60.13`、`60.12`、`60.11`、`60.10`、`60.9`、`60.8`、`60.7`、`60.6`、`60.5`、`60.4`、`60.3`、`60.2`、`60.1`

## Metabase v60.27

[官方更新日志](https://www.metabase.com/changelog/60#metabase-v6027)

### 升级 | 60.27

#### Metabase 开源版 | 60.27

- Docker 镜像：[`metabase/metabase:v0.60.27.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.60.27.x/metabase.jar)

#### Metabase 商业版 | 60.27

- Docker 镜像：[`metabase/metabase-enterprise:v1.60.27.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.60.27.x/metabase.jar)

### 改进 | 60.27

#### 管理

- 启用加密后，Metabase 现会在启动时自动加密敏感列中仍为明文的值。[#81498](https://github.com/metabase/metabase/pull/81498)
- 如果应用数据库已包含数据，Metabase 不再在启动时自动加密应用数据库，请改用新增的 `enable-encryption` 命令。[#81237](https://github.com/metabase/metabase/pull/81237)
- 加密订阅和提醒的收件人详细信息，并在发送时强制执行允许的邮箱域名列表以提升安全性。[#81227](https://github.com/metabase/metabase/pull/81227)
- 拒绝使用与驱动默认角色哨兵值相同的模拟角色 [#80616](https://github.com/metabase/metabase/pull/80616)
- 通过 API 创建原生查询数据操作（Action）现需要原生查询权限 [#80612](https://github.com/metabase/metabase/pull/80612)

#### 数据库

- 所有目标 Schema 均已明确指定名称时，在服务端筛选 Schema 以提升性能。[#81250](https://github.com/metabase/metabase/pull/81250)

#### 嵌入

- Embedding SDK 现支持以自定义目标窗口打开 SAML 登录弹窗。[#80479](https://github.com/metabase/metabase/pull/80479)

#### 运维

- 性能分析包现包含完整的应用日志输出。[#80848](https://github.com/metabase/metabase/pull/80848)

#### 查询

- 减少不必要的服务器往返请求以提升数据加载性能。[#80958](https://github.com/metabase/metabase/pull/80958)

### 错误修复 | 60.27

#### 管理

- 修复具备表级权限的非管理员用户调用 GET /api/database/:id/metadata 失败的问题。[#81397](https://github.com/metabase/metabase/pull/81397)
- 修复序列化导出指定的目标集合 ID 不存在时未返回清晰可操作错误信息的问题。[#80809](https://github.com/metabase/metabase/pull/80809)
- 修复还原修订时的权限检查，确保正确按恢复后的表定义进行校验。[#80553](https://github.com/metabase/metabase/pull/80553)
- 修复通用 OIDC 登录未校验 email_verified 声明导致存在账户接管风险的安全问题。[#80269](https://github.com/metabase/metabase/pull/80269)
- 修复 JWT SSO 分组同步在登录时可能因恶意构造的组名触发任意 SQL 执行的安全问题。[#80615](https://github.com/metabase/metabase/pull/80615)

#### 数据库

- 修复 ClickHouse 查询未应用报表时区导致日期筛选器计算错误的问题。[#79671](https://github.com/metabase/metabase/issues/79671)
- 修复 ClickHouse 回归问题：在嵌套来源查询上按周/月/季度/年分桶失败。[#79648](https://github.com/metabase/metabase/issues/79648)
- 修复 Postgres SQL 生成错误：“当前时间”筛选器使用了错误时区。[#80155](https://github.com/metabase/metabase/issues/80155)
- 修复 Databricks JDBC 驱动自动重试行为引发连接异常的问题，现已禁用该自动重试。[#81231](https://github.com/metabase/metabase/pull/81231)

#### 嵌入

- 修复公开和嵌入端点未限制 param_fields 的问题，现仅暴露公开的 Field 列与已启用参数 [#81383](https://github.com/metabase/metabase/pull/81383)
- 修复租户集合在仪表板问题选择器面包屑中显示为“未知”的问题。[#80726](https://github.com/metabase/metabase/issues/80726)

#### 运维

- 修复 Metabase 启动连接应用数据库失败时未展示底层错误消息的问题。[#81232](https://github.com/metabase/metabase/issues/81232)

#### 内容组织

- 修复更新通知时若请求正文未包含 :id 会将其删除并返回 404 错误的问题。[#79821](https://github.com/metabase/metabase/pull/79821)
- 修复低效的个人集合查询导致 GET /api/collection 端点响应缓慢的问题。[#79073](https://github.com/metabase/metabase/pull/79073)

#### 报表

- 修复通知邮件中的参数与标题文本被按原始 HTML 渲染的问题，现予以正确转义。[#80055](https://github.com/metabase/metabase/pull/80055)
- 修复通过标题卡片在仪表板和通知邮件中注入不安全链接协议与 HTML 的安全问题。[#80597](https://github.com/metabase/metabase/pull/80597)

## Metabase v60.26

[官方更新日志](https://www.metabase.com/changelog/60#metabase-v6026)

### 升级 | 60.26

#### Metabase 开源版 | 60.26

- Docker 镜像：[`metabase/metabase:v0.60.26.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.60.26.x/metabase.jar)

#### Metabase 商业版 | 60.26

- Docker 镜像：[`metabase/metabase-enterprise:v1.60.26.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.60.26.x/metabase.jar)

### 改进 | 60.26

#### 管理

- 通过 API 创建原生查询数据操作（Action）现需要原生查询权限 [#80612](https://github.com/metabase/metabase/pull/80612)
- 新增使用服务端密钥对会话密钥进行签名的设置项 [#80046](https://github.com/metabase/metabase/pull/80046)
- 为测试订阅端点新增额外的权限校验 [#80136](https://github.com/metabase/metabase/pull/80136)
- 发送通知及使用内联渠道现需要写入权限 [#80069](https://github.com/metabase/metabase/pull/80069)

#### 数据库

- 拒绝使用与驱动默认角色哨兵值相同的模拟角色 [#80616](https://github.com/metabase/metabase/pull/80616)

#### 嵌入

- 嵌入功能现支持指定多个备用字体，而不再仅限单个字体 [#80442](https://github.com/metabase/metabase/pull/80442)

### 错误修复 | 60.26

#### 数据库

- 修复保存查询执行信息时字符串值被错误加引号视为标识符导致报错的问题 [#74468](https://github.com/metabase/metabase/issues/74468)

#### 内容组织

- 修复评论与提及功能缺少访问与可见性权限校验的问题 [#80142](https://github.com/metabase/metabase/pull/80142)

## Metabase 60.25

[官方更新日志](https://www.metabase.com/changelog/60#metabase-6025)

### 升级 | 60.25

#### Metabase 开源版 | 60.25

- Docker 镜像：[`metabase/metabase:v0.60.25.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.60.25.x/metabase.jar)

#### Metabase 商业版 | 60.25

- Docker 镜像：[`metabase/metabase-enterprise:v1.60.25.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.60.25.x/metabase.jar)

### 发布说明 | 60.25

本版本聚焦于加固 Metabase 安全性。其中多项变更已包含在之前仅以 JAR 和 Docker 镜像形式发布的小版本中。

部分安全措施需要向 Metabase 引入破坏性变更。

**破坏性变更**包括：

- 不再支持以未文档化或前端非必需的方式调用 Metabase API
  - 其中一项重要 API 变更是 `/api/card/{card-id}/query/{export-format}` 端点现要求 `parameters` 数组中的每个参数均包含非空 `id`。参数的 id 可从卡片的参数数组条目中获取：`GET /api/card/{card-id}` 返回的 parameters 数组中每个条目都包含 id（UUID）、slug 与 target，因此你可以一次性将筛选器名称映射为 id 并重复使用。
- 用户现必须对问题整条依赖链上的所有内容（包括模型、指标及其他问题）所在集合具备“查看”权限。
  - 若依赖链中的任意依赖项位于用户无权查看的集合中，该卡片现将执行失败并返回指向无权访问项目的权限错误。
- 序列化导出不再包含数据库密钥。既有导入流程仍可正常工作。

### 其他改进 | 60.25

- 优化安全公告受影响版本范围的显示方式 [#78649](https://github.com/metabase/metabase/pull/78649)
- 新增 warehouse-allowed-hosts 设置项，用于限制 Metabase 允许连接的网络范围 [#79181](https://github.com/metabase/metabase/pull/79181)

### 错误修复 | 60.25

#### 管理

- 修复 v1.58 中 SC-2026-015 误报通知的问题 [#79404](https://github.com/metabase/metabase/issues/79404)
- 修复 Customer RCLS 权限组中的用户无法使用指标的问题 [#76044](https://github.com/metabase/metabase/issues/76044)

#### 数据库

- 修复启用多目录的大规模 Databricks 实例因 IN 元组比较导致字段同步缓慢（每个 Schema 耗时约 3.5 分钟）的问题 [#79504](https://github.com/metabase/metabase/issues/79504)
- 修复 URI 路径分隔符歧义报错的问题 [#59984](https://github.com/metabase/metabase/issues/59984)

#### 嵌入

- 修复嵌入式应用中无法复制到剪贴板的问题 [#80067](https://github.com/metabase/metabase/issues/80067)
- 修复 Embedding SDK 中调整仪表板表格列宽导致卡片崩溃并报错“Maximum update depth exceeded”（ResizeObserver → setState 死循环）的问题 [#78557](https://github.com/metabase/metabase/issues/78557)

#### 运维

- 修复 v1.63 依赖回填任务导致大型实例每小时因 OOM 崩溃的问题 [#79362](https://github.com/metabase/metabase/issues/79362)
- 修复缓存机制中 stale-while-revalidate 策略可能向未抢占到刷新租约的请求返回任意久远旧缓存结果的问题 [#78339](https://github.com/metabase/metabase/issues/78339)

#### 查询

- 修复 SQL Server 在报表时区非 UTC 时，对 `datetimeoffset` 列应用“今天”（相对日期）筛选返回错误行的问题 [#78612](https://github.com/metabase/metabase/issues/78612)
- 修复查询超时返回晦涩错误“query_processor.middleware.cache Error processing query: Assert failed: (some? %)”的问题 [#66655](https://github.com/metabase/metabase/issues/66655)

## Metabase 60.16 - Metabase 60.24

[官方更新日志](https://www.metabase.com/changelog/60#metabase-6016---metabase-6024)

Metabase 60.16–60.24 为专注于加固 Metabase 安全性的私有发布版本。60.16–60.24 的全部变更均已合并至公开版本 Metabase 60.25 中。

## Metabase 60.15

[官方更新日志](https://www.metabase.com/changelog/60#metabase-6015)

### 升级 | 60.15

#### Metabase 开源版 | 60.15

- Docker 镜像：[`metabase/metabase:v0.60.15.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.60.15.x/metabase.jar)

#### Metabase 商业版 | 60.15

- Docker 镜像：[`metabase/metabase-enterprise:v1.60.15.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.60.15.x/metabase.jar)

### 错误修复 | 60.15

- 修复序列化导入后引用其他问题的原生问题被标记为“已修改（dirty）”的问题 ([#77516](https://github.com/metabase/metabase/issues/77516))

## Metabase 60.14

[官方更新日志](https://www.metabase.com/changelog/60#metabase-6014)

### 升级 | 60.14

#### Metabase 开源版 | 60.14

- Docker 镜像：[`metabase/metabase:v0.60.14.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.60.14.x/metabase.jar)

#### Metabase 商业版 | 60.14

- Docker 镜像：[`metabase/metabase-enterprise:v1.60.14.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.60.14.x/metabase.jar)

### 改进 | 60.14

- 优化静态可视化导入性能 ([#77658](https://github.com/metabase/metabase/issues/77658))

## Metabase 60.13

[官方更新日志](https://www.metabase.com/changelog/60#metabase-6013)

### 升级 | 60.13

#### Metabase 开源版 | 60.13

- Docker 镜像：[`metabase/metabase:v0.60.13.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.60.13.x/metabase.jar)

#### Metabase 商业版 | 60.13

- Docker 镜像：[`metabase/metabase-enterprise:v1.60.13.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.60.13.x/metabase.jar)

## Metabase 60.12

[官方更新日志](https://www.metabase.com/changelog/60#metabase-6012)

### 升级 | 60.12

#### Metabase 开源版 | 60.12

- Docker 镜像：[`metabase/metabase:v0.60.12.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.60.12.x/metabase.jar)

#### Metabase 商业版 | 60.12

- Docker 镜像：[`metabase/metabase-enterprise:v1.60.12.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.60.12.x/metabase.jar)

### 改进 | 60.12

**管理**

- 新增 `jdbc-data-warehouse-connection-pool-checkout-timeout-ms` 设置项，用于控制 Metabase 等待空闲数据库连接的超时时长 ([#76941](https://github.com/metabase/metabase/issues/76941))
- 新增 `jdbc-data-warehouse-connection-pool-max-pending-checkouts` 设置项，用于限制排队等待数据库连接的查询数量上限 ([#77004](https://github.com/metabase/metabase/issues/77004))
- 当查询无法获取数据库连接时返回更清晰的错误提示，取代通用的连接池报错 ([#77212](https://github.com/metabase/metabase/issues/77212))

**数据库**

- BigQuery：当某页查询结果获取失败时返回错误，不再静默返回部分结果 ([#76709](https://github.com/metabase/metabase/issues/76709))；BigQuery：降低同步字段和查询 `information_schema` 时的内存占用 ([#76459](https://github.com/metabase/metabase/issues/76459), [#76441](https://github.com/metabase/metabase/issues/76441))

**AI**

- 支持 Claude Sonnet 5 ([#76756](https://github.com/metabase/metabase/issues/76756))

**其他**

- 优化权限、同步、仪表板订阅、图表渲染及 Python 转换的性能与内存占用 ([#77180](https://github.com/metabase/metabase/issues/77180), [#76678](https://github.com/metabase/metabase/issues/76678), [#76645](https://github.com/metabase/metabase/issues/76645), [#76504](https://github.com/metabase/metabase/issues/76504), [#76463](https://github.com/metabase/metabase/issues/76463), [#76355](https://github.com/metabase/metabase/issues/76355), [#76330](https://github.com/metabase/metabase/issues/76330))
- 查询失败时仅记录错误消息，不再打印完整堆栈跟踪 ([#77223](https://github.com/metabase/metabase/issues/77223))
- 精简冗余的字段值同步日志输出 ([#76443](https://github.com/metabase/metabase/issues/76443))

### 错误修复 | 60.12

**管理**

- 修复查询缓存刷新在完成前被中断时仍错误延长缓存有效期的问题 ([#76856](https://github.com/metabase/metabase/issues/76856))
- 修复编辑数据库时保存管理连接与可写连接详情失败的问题 ([#76696](https://github.com/metabase/metabase/issues/76696))

**数据库**

- BigQuery：修复获取查询结果时的分页错误 ([#76396](https://github.com/metabase/metabase/issues/76396))
- BigQuery：修复嵌套字段同步失败的问题 ([#76389](https://github.com/metabase/metabase/issues/76389))

**查询**

- ClickHouse：修复对模型或嵌套来源列按天分桶时忽略报表时区导致偏移一天的问题 ([#76585](https://github.com/metabase/metabase/issues/76585))

**报表**

- 修复 PDF 导出性能瓶颈，提升导出速度 ([#60460](https://github.com/metabase/metabase/issues/60460))

## Metabase 60.11

[官方更新日志](https://www.metabase.com/changelog/60#metabase-6011)

### 升级 | 60.11

#### Metabase 开源版 | 60.11

- Docker 镜像：[`metabase/metabase:v0.60.11.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.60.11.x/metabase.jar)

#### Metabase 商业版 | 60.11

- Docker 镜像：[`metabase/metabase-enterprise:v1.60.11.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.60.11.x/metabase.jar)

### 改进 | 60.11

**其他**

- 优化性能与内存占用 ([#76276](https://github.com/metabase/metabase/issues/76276), [#76221](https://github.com/metabase/metabase/issues/76221), [#76218](https://github.com/metabase/metabase/issues/76218), [#76145](https://github.com/metabase/metabase/issues/76145), [#75982](https://github.com/metabase/metabase/issues/75982), [#75888](https://github.com/metabase/metabase/issues/75888), [#76214](https://github.com/metabase/metabase/issues/76214), [#76307](https://github.com/metabase/metabase/issues/76307), [#76104](https://github.com/metabase/metabase/issues/76104), [#76026](https://github.com/metabase/metabase/issues/76026), [#76068](https://github.com/metabase/metabase/issues/76068), [#75978](https://github.com/metabase/metabase/issues/75978))
- BigQuery：忽略名称超过字符上限的表和字段，不再直接中止同步 ([#76074](https://github.com/metabase/metabase/issues/76074))
- 在查询缓存中引入多进程 stale-while-revalidate 机制 ([#75949](https://github.com/metabase/metabase/issues/75949))
- 支持缓存空查询结果 ([#75946](https://github.com/metabase/metabase/issues/75946))

### 错误修复 | 60.11

**管理**

- 修复 Microsoft Entra ID 的 OIDC“检查连接”始终失败的问题 ([#75302](https://github.com/metabase/metabase/issues/75302))
- 修复对宽表执行指纹识别时因元数据提供程序引发 OOM 的问题 ([#74427](https://github.com/metabase/metabase/issues/74427))

**嵌入**

- 修复 MCP Inspector 因 CORS 问题无法连接的问题 ([#75837](https://github.com/metabase/metabase/issues/75837))

## Metabase 60.10

[官方更新日志](https://www.metabase.com/changelog/60#metabase-6010)

### 升级 | 60.10

#### Metabase 开源版 | 60.10

- Docker 镜像：[`metabase/metabase:v0.60.10.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.60.10.x/metabase.jar)

#### Metabase 商业版 | 60.10

- Docker 镜像：[`metabase/metabase-enterprise:v1.60.10.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.60.10.x/metabase.jar)

### 改进 | 60.10

**其他**

- 优化 CPU 性能与诊断能力 ([#75552](https://github.com/metabase/metabase/issues/75552), [#75532](https://github.com/metabase/metabase/issues/75532), [#75547](https://github.com/metabase/metabase/issues/75547))
- 补全弃用 `/mcp` 路由时的遗漏位置 ([#75500](https://github.com/metabase/metabase/issues/75500))
- 将 MCP 规范 URL 与 OAuth 代理发现合入 v60 (#75025, #75110) ([#75495](https://github.com/metabase/metabase/issues/75495))
- 在各 MCP 工具中统一支持 `query_handle` ([#75403](https://github.com/metabase/metabase/issues/75403))
- 禁用 MCP 时将 OAuth 动态注册设为 false ([#74923](https://github.com/metabase/metabase/issues/74923))
- 妥善处理转换所依赖的源数据库已被删除的情况 ([#74829](https://github.com/metabase/metabase/issues/74829))
- 修复基于原生 SQL 卡片的指标在指标查看器中的展示问题 ([#72404](https://github.com/metabase/metabase/issues/72404))

### 错误修复 | 60.10

**管理**

- 修复应用数据库连接耗尽导致客户实例重启的问题 ([#75752](https://github.com/metabase/metabase/issues/75752))
- 修复非管理员用户可以看到安全中心设置提示的问题 ([#75678](https://github.com/metabase/metabase/issues/75678))

**嵌入**

- 修复 Metabase 部署在子路径下时，浏览器执行 `history.back` 跳转至 404 的问题（可能仅限交互式嵌入场景） ([#45186](https://github.com/metabase/metabase/issues/45186))

**查询**

- 修复嵌套查询中按小于天的时间粒度分组的 TIME 列在 Postgres 上被强制转换为 `timestamp` 导致失败的问题 ([#75193](https://github.com/metabase/metabase/issues/75193))

## Metabase 60.9

[官方更新日志](https://www.metabase.com/changelog/60#metabase-609)

### 升级 | 60.9

#### Metabase 开源版 | 60.9

- Docker 镜像：[`metabase/metabase:v0.60.9.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.60.9.x/metabase.jar)

#### Metabase 商业版 | 60.9

- Docker 镜像：[`metabase/metabase-enterprise:v1.60.9.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.60.9.x/metabase.jar)

### 改进 | 60.9

**其他**

- 调用远程同步 current-task 端点现要求超级用户权限 ([#75276](https://github.com/metabase/metabase/issues/75276))

### 错误修复 | 60.9

- 修复序列化（远程同步）未提取原生查询的结果元数据，导致其参与联接时出错的问题 ([#75230](https://github.com/metabase/metabase/issues/75230))
- 修复 API 序列化导出的 export.log 始终为空的问题 ([#75187](https://github.com/metabase/metabase/issues/75187))
- 修复实例在 SearchIndexReindex 任务上无限期挂起（不崩溃、健康检查仍为正常、Quartz 调度失火）的问题 ([#74954](https://github.com/metabase/metabase/issues/74954))

## Metabase 60.8

[官方更新日志](https://www.metabase.com/changelog/60#metabase-608)

### 升级 | 60.8

#### Metabase 开源版 | 60.8

- Docker 镜像：[`metabase/metabase:v0.60.8.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.60.8.x/metabase.jar)

#### Metabase 商业版 | 60.8

- Docker 镜像：[`metabase/metabase-enterprise:v1.60.8.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.60.8.x/metabase.jar)

### 改进 | 60.8

- 修复带自定义值的字段重映射 ([#74698](https://github.com/metabase/metabase/issues/74698))
- 允许为 ID 参数指定自定义数据源 ([#74650](https://github.com/metabase/metabase/issues/74650))
- 为基于卡片的参数下拉来源传递 label_field ([#74597](https://github.com/metabase/metabase/issues/74597))
- 在 LLM 提供商错误日志和提示信息中透出上游响应正文 ([#74359](https://github.com/metabase/metabase/issues/74359))
- 修正转换检查器的升级引导提示 ([#74227](https://github.com/metabase/metabase/issues/74227))
- 支持通过 `mail.debug` JVM 属性启用 SMTP 调试日志 ([#67519](https://github.com/metabase/metabase/issues/67519))

### 错误修复 | 60.8

**管理**

- 修复 Metabase 与宿主嵌入应用处于不同域名时，SAML SSO 弹窗永远不会关闭的问题 ([#73853](https://github.com/metabase/metabase/issues/73853))
- BigQuery：修复仪表板卡片间歇性执行失败的问题 ([#73736](https://github.com/metabase/metabase/issues/73736))
- 修复配置了列级安全（CLS）的表可能生成无效 SQL 的问题 ([#73339](https://github.com/metabase/metabase/issues/73339))

**运维**

- 修复序列化导入始终打印版本不匹配警告的问题 ([#74444](https://github.com/metabase/metabase/issues/74444))

**查询**

- 修复启用身份模拟后模型持久化失效的问题 ([#74289](https://github.com/metabase/metabase/issues/74289))

## Metabase 60.7

[官方更新日志](https://www.metabase.com/changelog/60#metabase-607)

### 升级 | 60.7

#### Metabase 开源版 | 60.7

- Docker 镜像：[`metabase/metabase:v0.60.7.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.60.7.x/metabase.jar)

#### Metabase 商业版 | 60.7

- Docker 镜像：[`metabase/metabase-enterprise:v1.60.7.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.60.7.x/metabase.jar)

### 改进 | 60.7

- 改进 Java 对象相关报错的提示信息 ([#74315](https://github.com/metabase/metabase/issues/74315))
- 防止远程同步中的分支捕获竞态条件（GHY-3505） ([#73796](https://github.com/metabase/metabase/issues/73796))

### 错误修复 | 60.7

**嵌入**

- 修复 Embedding SDK 中同仪表板点击行为标签页跳转失效的问题 ([#73882](https://github.com/metabase/metabase/issues/73882))

## Metabase 60.6

[官方更新日志](https://www.metabase.com/changelog/60#metabase-606)

### 升级 | 60.6

#### Metabase 开源版 | 60.6

- Docker 镜像：[`metabase/metabase:v0.60.6.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.60.6.x/metabase.jar)

#### Metabase 商业版 | 60.6

- Docker 镜像：[`metabase/metabase-enterprise:v1.60.6.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.60.6.x/metabase.jar)

### 改进 | 60.6

- 重映射字段值时调整联接顺序 ([#74192](https://github.com/metabase/metabase/issues/74192))
- 将依赖回填触发队列的待执行上限限制为 1 个 ([#74121](https://github.com/metabase/metabase/issues/74121))
- 当 API 密钥无效时不再将 AI 提供商显示为已连接 ([#73761](https://github.com/metabase/metabase/issues/73761))

### 错误修复 | 60.6

**管理**

- 修复搜索索引重建任务抛出重复 upsert 错误的问题 ([#72427](https://github.com/metabase/metabase/issues/72427))

**其他**

- 修复依赖分析未关闭数据库路由的问题 ([#74084](https://github.com/metabase/metabase/issues/74084))
- 修复从 59 升级至 60.3 后搜索结果丢失问题、需点击打开后才能搜到的问题 ([#73792](https://github.com/metabase/metabase/issues/73792))
- 修复从 60 升级到 61 测试版再次失败的问题 ([#74124](https://github.com/metabase/metabase/issues/74124))

## Metabase 60.5

[官方更新日志](https://www.metabase.com/changelog/60#metabase-605)

### 升级 | 60.5

#### Metabase 开源版 | 60.5

- Docker 镜像：[`metabase/metabase:v0.60.5.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.60.5.x/metabase.jar)

#### Metabase 商业版 | 60.5

- Docker 镜像：[`metabase/metabase-enterprise:v1.60.5.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.60.5.x/metabase.jar)

### 改进 | 60.5

**管理**

- 支持在身份模拟下执行 union、intersect、except 等集合运算 ([#73873](https://github.com/metabase/metabase/issues/73873))
- 修复权限更新因集群锁报错失败的问题 ([#73249](https://github.com/metabase/metabase/issues/73249))

**查询**

- 允许自定义数据操作（Action）在身份模拟下执行写入 ([#73396](https://github.com/metabase/metabase/issues/73396))

**AI**

- 新增通过环境变量配置 LLM API 密钥与模型的支持 ([#73881](https://github.com/metabase/metabase/issues/73881))
- 新增反馈组件，用于对 Metabot 所选数据源提供评价反馈 ([#73497](https://github.com/metabase/metabase/issues/73497))
- 移除 `/metabot` Slack 斜杠命令（请改用 `@Metabot`） ([#74009](https://github.com/metabase/metabase/issues/74009))
- 为基于 JSON 的序列化添加清晰的按模型槽位定义 ([#73851](https://github.com/metabase/metabase/issues/73851))
- 当 Anthropic API 密钥无效时不再显示“已连接”状态 ([#73761](https://github.com/metabase/metabase/issues/73761))

### 错误修复 | 60.5

**管理**

- 修复 Snowflake 角色名称包含连字符 `-` 时身份模拟失败的问题 ([#73788](https://github.com/metabase/metabase/issues/73788))
- BigQuery：修复仪表板卡片间歇性执行失败的问题 ([#73736](https://github.com/metabase/metabase/issues/73736))
- 修复所有表均被禁止访问的数据库或 Schema 在数据库/Schema 视图中仍错误显示为细粒度权限的问题 ([#73520](https://github.com/metabase/metabase/issues/73520))
- 修复断开 AI 提供商连接时缺少确认提示的问题 ([#73298](https://github.com/metabase/metabase/issues/73298))
- 修复无法覆盖 c3p0 应用数据库连接池设置的问题，并支持动态数据库凭据（AWS RDS IAM 身份验证） ([#72705](https://github.com/metabase/metabase/issues/72705))
- 修复带变量的原生问题返回通用服务器错误而非 SQL 语法错误的问题 ([#71637](https://github.com/metabase/metabase/issues/71637))

**嵌入**

- 修复 SDK CLI 生成的 Express 代码片段仍使用 v55 之前认证方式的问题 ([#73500](https://github.com/metabase/metabase/issues/73500))
- 修复访客嵌入遇到无效参数时显示无帮助错误提示的问题 ([#73360](https://github.com/metabase/metabase/issues/73360))
- 修复内容翻译对多行 Markdown 卡片不生效的问题 ([#73305](https://github.com/metabase/metabase/issues/73305))
- 修复访客嵌入中的原生 SQL 问题下载结果时未遵循可编辑筛选器状态的问题 ([#72090](https://github.com/metabase/metabase/issues/72090))

**内容组织**

- 修复在文档中无法使用 Metabot 创建图表的问题 ([#73690](https://github.com/metabase/metabase/issues/73690))

**查询**

- 修复仪表板 ID 筛选器在 Postgres UUID 字段筛选器上崩溃的问题 ([#73758](https://github.com/metabase/metabase/issues/73758))
- 修复对列添加“包含”筛选器触发服务器错误的问题 ([#73721](https://github.com/metabase/metabase/issues/73721))
- 修复查询处理器（或其他组件）报错时错误展示“服务器故障”界面的问题 ([#71558](https://github.com/metabase/metabase/issues/71558))

**报表**

- 修复在仪表板卡片上设置可视化选项导致错误消息展示异常的问题 ([#72984](https://github.com/metabase/metabase/issues/72984))

**其他**

- 修复转换任务失败提示不一致的问题 ([#73081](https://github.com/metabase/metabase/issues/73081))

## Metabase 60.4

[官方更新日志](https://www.metabase.com/changelog/60#metabase-604)

### 升级 | 60.4

#### Metabase 开源版 | 60.4

- Docker 镜像：[`metabase/metabase:v0.60.4.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.60.4.x/metabase.jar)

#### Metabase 商业版 | 60.4

- Docker 镜像：[`metabase/metabase-enterprise:v1.60.4.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.60.4.x/metabase.jar)

### 改进 | 60.4

- 新增 POST /api/ee/serialization/metadata/export 端点，以兼容序列化/反序列化格式导出元数据 ([#73612](https://github.com/metabase/metabase/issues/73612))
- 对序列化导出的键进行排序以减小差异体积 ([#72192](https://github.com/metabase/metabase/issues/72192)) ([#73467](https://github.com/metabase/metabase/issues/73467))
- Google Sheets 在同步期间不再显示重复数据 ([#73437](https://github.com/metabase/metabase/issues/73437))
- 在“未引用项目”列表中隐藏使用情况分析内容 ([#73348](https://github.com/metabase/metabase/issues/73348))
- 优化 SQL 解析期间的内存占用 ([#73314](https://github.com/metabase/metabase/issues/73314))
- 使用 STS 模型进行同义词检测 ([#73165](https://github.com/metabase/metabase/issues/73165))
- 修复集合书签缺失同步和官方图标的问题 ([#72988](https://github.com/metabase/metabase/issues/72988))
- 统一分群图标样式 ([#72893](https://github.com/metabase/metabase/issues/72893))
- 移除事件的指示标记 ([#71788](https://github.com/metabase/metabase/issues/71788))
- 未启用转换检查器功能时显示升级引导入口 ([#71341](https://github.com/metabase/metabase/issues/71341))
- 修复 Python 源码文件系统已关闭引发的问题 ([#73562](https://github.com/metabase/metabase/issues/73562))
- 将数据库驱动置于 classpath 中加载 ([#73519](https://github.com/metabase/metabase/issues/73519))

### 错误修复 | 60.4

**管理**

- 修复 GraalVM Python 抛出 PermissionError 导致带身份模拟的原生查询中断的问题 ([#73541](https://github.com/metabase/metabase/issues/73541))

**数据库**

- 修复 Aurora MySQL 版本号解析兼容问题 ([#73297](https://github.com/metabase/metabase/issues/73297))

**嵌入**

- 修复嵌入区域设置为 `en` 时内容翻译从未执行的问题 ([#73540](https://github.com/metabase/metabase/issues/73540))
- 修复访客嵌入中筛选器变更栏忽略 `theme.preset: "dark"`、导致 `data-mantine-color-scheme` 仍保持 `"light"` 的问题 ([#72360](https://github.com/metabase/metabase/issues/72360))
- 修复管理员无法在问题选择器中浏览共享集合的问题 ([#71936](https://github.com/metabase/metabase/issues/71936))
- 修复 SDK 加载问题期间加载指示器位置偏移的问题 ([#61539](https://github.com/metabase/metabase/issues/61539))

**运维**

- 修复远程同步环境变量在 v58 起失效的问题 ([#68307](https://github.com/metabase/metabase/issues/68307))

**查询**

- 修复空列名导致 SQL 编辑器崩溃的问题 ([#57685](https://github.com/metabase/metabase/issues/57685))

**可视化**

- 修复 XLSX 导出中的数据截断（小数四舍五入）问题 ([#71299](https://github.com/metabase/metabase/issues/71299))

**其他**

- 修复搜索端点导致应用数据库 CPU 占用飙升至 100% 的问题 ([#73389](https://github.com/metabase/metabase/issues/73389))
- 修复搜索索引执行 `re-init` 报错 `column "temporal_info" does not exist` 且丢失问题无法恢复的问题 ([#73351](https://github.com/metabase/metabase/issues/73351))
- 修复 Metabot 仅限已验证内容设置不生效的问题 ([#72868](https://github.com/metabase/metabase/issues/72868))

## Metabase 60.3

[官方更新日志](https://www.metabase.com/changelog/60#metabase-603)

### 升级 | 60.3

#### Metabase 开源版 | 60.3

- Docker 镜像：[`metabase/metabase:v0.60.3.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.60.3.x/metabase.jar)

#### Metabase 商业版 | 60.3

- Docker 镜像：[`metabase/metabase-enterprise:v1.60.3.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.60.3.x/metabase.jar)

### 改进 | 60.3

- 在 AI Markdown 输出中支持渲染表格 ([#73125](https://github.com/metabase/metabase/issues/73125))
- 清理管理界面的按钮样式 ([#73010](https://github.com/metabase/metabase/issues/73010))
- 在当前标签页中打开指标查看器 ([#73009](https://github.com/metabase/metabase/issues/73009))
- 修复启用 Metabase AI 需要多次点击的问题 ([#72974](https://github.com/metabase/metabase/issues/72974))
- 在新建集合弹窗的按钮上方增加间距 ([#72927](https://github.com/metabase/metabase/issues/72927))
- BOT-1368：移除 metabase-enterprise.metabot.task.ai-usage-trimmer 任务 ([#72926](https://github.com/metabase/metabase/issues/72926))
- 修复表概览中禁用状态数据源输入框后方背景色偏深的问题 ([#72915](https://github.com/metabase/metabase/issues/72915))
- 从 Library 发布流程中增加展示外键表的步骤 ([#72875](https://github.com/metabase/metabase/issues/72875))
- 将残留的 “library” 文案重命名为 “synced collection” ([#72821](https://github.com/metabase/metabase/issues/72821))
- 修复元数据端点中的数据库筛选逻辑 ([#72791](https://github.com/metabase/metabase/issues/72791))
- 修复 Codex MCP 搜索以及查询分页与行数限制语义相关问题 ([#72741](https://github.com/metabase/metabase/issues/72741))
- 修复转换界面上 Metabot 按钮重叠的问题 ([#72727](https://github.com/metabase/metabase/issues/72727))
- 引入数据复杂度评分（Data Complexity Score） ([#72681](https://github.com/metabase/metabase/issues/72681))
- 即使转换数量为 0，也展示 Python Library ([#72638](https://github.com/metabase/metabase/issues/72638))
- 根据订阅方案更新“启用转换”页面文案 ([#72625](https://github.com/metabase/metabase/issues/72625))
- 修复包含自定义列维度的模型上的指标功能 ([#72164](https://github.com/metabase/metabase/issues/72164))
- 为工作区权限错误消息补充国际化支持 ([#72152](https://github.com/metabase/metabase/issues/72152))
- 防止无法执行的转换任务污染转换运行器 ([#72149](https://github.com/metabase/metabase/issues/72149))
- 发送前 X 封新登录提醒邮件后抑制后续重复发送 ([#30242](https://github.com/metabase/metabase/issues/30242))

### 错误修复 | 60.3

**管理**

- 修复“邀请成员”弹窗打开即呈现错误状态的问题 ([#72356](https://github.com/metabase/metabase/issues/72356))
- 修复当 `application-logo-url` 为 data URI 时 OAuth 授权页自定义 Logo 破损的问题 ([#71772](https://github.com/metabase/metabase/issues/71772))

**报表**

- 修复仪表板订阅中偶发缺失列的问题 ([#72922](https://github.com/metabase/metabase/issues/72922))
- 修复新建仪表板弹窗按钮上方缺少间距的问题 ([#72497](https://github.com/metabase/metabase/issues/72497))

**其他**

- 修复转换检查器中的联接分析视图无法工作的问题 ([#73074](https://github.com/metabase/metabase/issues/73074))

### 已修复 | 60.3

已确认在先前版本中修复的问题。

### 底层改进 | 60.3

**其他**

- 关闭 Cypress 视频压缩 ([#73199](https://github.com/metabase/metabase/issues/73199))
- 将 `follow-redirects` 固定至已修复漏洞的版本 ([#73033](https://github.com/metabase/metabase/issues/73033))

## Metabase 60.2

[官方更新日志](https://www.metabase.com/changelog/60#metabase-602)

### 升级 | 60.2

#### Metabase 开源版 | 60.2

- Docker 镜像：[`metabase/metabase:v0.60.2.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.60.2.x/metabase.jar)

#### Metabase 商业版 | 60.2

- Docker 镜像：[`metabase/metabase-enterprise:v1.60.2.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.60.2.x/metabase.jar)

### 改进 | 60.2

**可视化**

- 为瀑布图新增目标线支持 ([#70429](https://github.com/metabase/metabase/issues/70429))
- 优化指标查看器的界面设计 ([#72252](https://github.com/metabase/metabase/issues/72252))

**其他**

- 新增批量元数据流式获取端点 `GET /api/database/metadata endpoint` ([#72683](https://github.com/metabase/metabase/issues/72683))
- 单进程部署时在日志查看器中隐藏进程 UUID ([#67152](https://github.com/metabase/metabase/issues/67152))
- 为 Oracle 和 SQL Server 实现 current-user-table-privileges 以解决 N+1 查询问题 ([#72656](https://github.com/metabase/metabase/issues/72656))

**AI**

- 在管理面板中显示 MCP URL ([#72737](https://github.com/metabase/metabase/issues/72737))
- 未配置 AI 时不再禁用 Agent API 和 MCP ([#72730](https://github.com/metabase/metabase/issues/72730))
- 使嵌入式 Metabot 配置与自然语言查询（NLQ）配置的工具及系统提示词保持一致 ([#72448](https://github.com/metabase/metabase/issues/72448))
- 允许继续使用旧版 Metabase AI ([#72568](https://github.com/metabase/metabase/issues/72568))

### 错误修复 | 60.2

**管理**

- 修复指标首页按钮高度不一致的问题 ([#71624](https://github.com/metabase/metabase/issues/71624))
- 修复 Oracle 数据库因区域相关的每周起始日导致“每周第一天”设置失效的问题 ([#57794](https://github.com/metabase/metabase/issues/57794))

**数据库**

- 修复使用计算列进行联接时 TIMESTAMP_TRUNC 无法正常工作的问题 ([#59614](https://github.com/metabase/metabase/issues/59614))

**嵌入**

- [SDK] 修复 ComponentProvider 延迟挂载导致 OSS Hook 切换为 EE Hook 并引发崩溃的问题 ([#70763](https://github.com/metabase/metabase/issues/70763))

**运维**

- 修复远程同步在 PR 中产生虚假 YAML 变更差异的问题 ([#72270](https://github.com/metabase/metabase/issues/72270))

**内容组织**

- 修复 H2 示例数据在 2026 年 4 月耗尽并影响示例集合的问题 ([#72551](https://github.com/metabase/metabase/issues/72551))

**查询**

- 修复在条形图空值上执行下钻不返回结果的问题 ([#67079](https://github.com/metabase/metabase/issues/67079))

**其他**

- [Bug] 修复开源版中转换功能崩溃（db-routing-enabled? 尝试加载仅商业版包含的 DatabaseRouter 模型）的问题 ([#72764](https://github.com/metabase/metabase/issues/72764))
- 修复用户没有 Data Studio 权限时仍显示“在 Data Studio 中打开”操作的问题 ([#71625](https://github.com/metabase/metabase/issues/71625))
- 修复 Metabot 生成格式错误的图表 URL 的问题 ([#72566](https://github.com/metabase/metabase/issues/72566))
- 修复 Metabot 无法识别已保存问题中列名的问题 ([#72469](https://github.com/metabase/metabase/issues/72469))

## Metabase 60.1

[官方更新日志](https://www.metabase.com/changelog/60#metabase-601)

### 本次发布内容 | 60.1

- [新功能](https://www.metabase.com/changelog/60#new-features--601)
- [嵌入式分析](https://www.metabase.com/changelog/60#embedded-analytics-updates--601)
- [改进](https://www.metabase.com/changelog/60#enhancements--601)
- [错误修复](https://www.metabase.com/changelog/60#bug-fixes--601)

### 升级 | 60.1

#### Metabase 开源版 | 60.1

- Docker 镜像：[`metabase/metabase:v0.60.1.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.60.1.x/metabase.jar)

#### Metabase 商业版 | 60.1

- Docker 镜像：[`metabase/metabase-enterprise:v1.60.1.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.60.1.x/metabase.jar)

### 新功能 | 60.1

**AI**

- 面向所有用户开放 [Metabot](https://www.metabase.com/docs/v0.60/ai/settings#bring-your-own-api-key) 与 [Agent API](https://www.metabase.com/docs/v0.60/ai/agent-api)！
  - Metabot 与 Agent API 现已在所有版本中可用，包括开源版，并同时支持 Metabase Cloud 与自托管部署。
- [Metabot 支持自带 API 密钥（BYOK）](https://www.metabase.com/docs/v0.60/ai/settings#bring-your-own-api-key)
  - 支持自带 API 密钥并自行指定 Metabot 所使用的模型。目前仅支持 Anthropic（更多提供商敬请期待！），同时支持 Metabase Cloud 与自托管实例。
- [Metabase MCP 服务器](https://www.metabase.com/docs/v0.60/ai/mcp)
  - 官方提供的标准接入方式，可将 Claude、Cursor 等工具连接至 Metabase。
- [在 Slack 中使用 Metabot](https://www.metabase.com/docs/v0.60/ai/metabot-slack)
  - 直接在 Slack 中提问，例如 “`@Metabot` 帮我看看最近的营收情况”。
- [基于文件的开发（File-based development）](https://www.metabase.com/docs/v0.60/ai/file-based-development)
  - 问题、仪表板等 Metabase 内容可序列化为 YAML 文件。你可以直接手动编辑这些 YAML 文件，但更高效的工作流是交给 AI Agent 自动编辑。

**查询与可视化**

- [指标浏览器](https://www.metabase.com/docs/v0.60/questions/metrics-explorer)与全新指标首页
  - 指标现拥有独立的首页，用于编辑指标定义及配置各项设置。
  - 指标浏览器支持按不同维度对比多个度量和指标，并添加筛选条件与分组拆解。
  - 打开任意指标即可进入指标首页，点击 **探索（Explore）**（或在实例 URL 后附加 `/explore`）即可体验。
- 替换数据源（仅限 Pro/Enterprise）
  - 将所有使用数据源 X 的位置一键替换为数据源 Y。
  - 前往 **Data Studio > 依赖关系**，搜索需要替换的数据源并点击替换即可体验。
- [分面/网格堆叠柱状图、折线图、面积图与散点图](https://www.metabase.com/docs/v0.60/questions/visualizations/line-bar-and-area-charts#stack-series)
  - 支持将多系列数据展示为分面/网格（facet/trellis）子图，而非把多个系列直接堆叠在同一坐标系中。
  - 在可视化设置中开启“将系列拆分到独立面板”即可启用。
- [表格可视化支持冻结列和行](https://www.metabase.com/docs/v0.60/questions/visualizations/table#freeze-columns-or-rows)
  - 在表格可视化中选择需要冻结的行数或列数，滚动浏览时冻结区域将始终固定在屏幕上。

**转换**

- [转换检查器](https://www.metabase.com/docs/v0.60/data-studio/transforms/transform-inspector)（需购买高级转换插件）
  - 面向转换任务的诊断视图，可检查列统计信息、联接未匹配行、值分布等数据质量指标。
  - 提示：转换功能于 v59 引入，可在 Metabase 内直接对数据进行*转换*，并将结果写回数据仓库。
  - 前往 Data Studio > 转换，选中目标转换并切换至“检查（Inspect）”标签页即可使用。
- [用转换替换模型](https://www.metabase.com/docs/v0.60/data-studio/transforms/transform-inspector)（仅限 Pro/Enterprise）
  - 一键将问题中引用的模型替换为转换。
  - 可借此将持久化模型迁移为转换；转换性能更佳且支持绝大多数数据库驱动。
  - 前往 **Data Studio > 转换** 并点击“工具（Tools）”即可体验。

**管理与运维**

- 认证：新增 OpenID 身份验证 ([#3101](https://github.com/metabase/metabase/issues/3101))
- Metabase 远程同步现支持 GitHub 以外的其他 Git 服务提供商 ([#65880](https://github.com/metabase/metabase/issues/65880))

### 嵌入式分析更新 | 60.1

- 嵌入入门指南
  - 逐步引导你在应用中完成 Metabase 嵌入配置的向导。
  - 前往管理设置 > 嵌入 > 设置指南即可使用。
- 开源版用户现可为嵌入功能配置 CORS 设置
- 在开源版命令面板中添加“新建嵌入”入口
- [SDK] 为基于问题创建的问题支持分阶段数据选择器
- [SDK] 支持为仪表板指定 targetCollection
- [SDK] 加快 Embedding SDK 加载速度：将认证流程与资源包加载并行执行，并将打包产物按块拆分

### 主要界面变更 | 60.1

- 全新的指标探索与编辑体验
  - 访问指标时现会展示全新的指标首页，可在其中编辑指标定义、配置缓存策略、查看历史记录等。
- Data Studio 中的“数据结构（Data Structure）”区域已更名为“表（Tables）”

### 改进 | 60.1

**全新序列化格式**

- 精简了序列化内容的 YAML 格式：移除非必要字段，并采用更易读的文件目录结构。
- 既有导出与导入流程仍可正常使用，但本次变更后的首次导出可能会产生较大的差异变更。

**管理与运维**

- 禁止将新的 classpath 资源路径添加为 GeoJSON 路径 ([#70745](https://github.com/metabase/metabase/issues/70745))
- 引入用于指定 SSH 隧道 known hosts 的配置项 ([#71194](https://github.com/metabase/metabase/issues/71194))
- 检测到不受支持的应用数据库版本时快速失败 ([#36848](https://github.com/metabase/metabase/issues/36848))

**Data Studio**

- 更清晰地说明为何在只读模式下无法创建转换 ([#71051](https://github.com/metabase/metabase/issues/71051))
- 转换生成的表默认设为不可编辑 ([#70441](https://github.com/metabase/metabase/issues/70441))
- 为依赖分析启用原生实体验证 ([#69784](https://github.com/metabase/metabase/issues/69784))
- 优化应用内 Library 升级引导页面的插图 ([#69760](https://github.com/metabase/metabase/issues/69760))

**其他**

<details>
<summary>查看更多……</summary>

- 改进仪表板的无障碍访问体验 [#70540](https://github.com/metabase/metabase/issues/70540)
- 优化表变量别名开关的文案与样式 ([#71101](https://github.com/metabase/metabase/issues/71101))
- 校验外键目标与维度重映射字段是否归属于同一个数据库 ([#70879](https://github.com/metabase/metabase/issues/70879))
- 提升受支持的最低应用数据库版本要求：Postgres 14、MySQL 8.4、MariaDB 10.6 ([#70446](https://github.com/metabase/metabase/issues/70446))
- 提升语义搜索速度 ([#70317](https://github.com/metabase/metabase/issues/70317))
- 从使用情况分析中移除任务日志 ([#69739](https://github.com/metabase/metabase/issues/69739))
- 新增快捷键（`g s`）以快速跳转至 Data Studio ([#71328](https://github.com/metabase/metabase/issues/71328))
- 拒绝执行多语句 SQL 查询 ([#71573](https://github.com/metabase/metabase/issues/71573))
- 为 Slack 密钥增加版本控制并在轮换时使关联账户失效 ([#72559](https://github.com/metabase/metabase/issues/72559))
- 修复 OIDC SSRF 漏洞：发起 HTTP 请求前校验所有发现文档 URL ([#72534](https://github.com/metabase/metabase/issues/72534))
- 将类 Hive 驱动从 hive-jdbc$standalone 迁移至 hive-jdbc ([#72379](https://github.com/metabase/metabase/issues/72379))
- 使用全新序列化格式重新导出使用情况分析集合 ([#72063](https://github.com/metabase/metabase/issues/72063))
- 加快 SQLite 表同步速度 ([#71950](https://github.com/metabase/metabase/issues/71950))
- 新增用于获取元数据的 Agent API 端点 ([#71852](https://github.com/metabase/metabase/issues/71852))
- 修复 Anthropic API 中空字符串内容块的处理问题 ([#71765](https://github.com/metabase/metabase/issues/71765))
- 让 Metabot 在生成 X-ray 后输出简要说明回复 ([#71758](https://github.com/metabase/metabase/issues/71758))
- 移除过时的 archived_message 指令 ([#71715](https://github.com/metabase/metabase/issues/71715))
- Metabot：支持在未配置 API 密钥的情况下通过 AI 代理发起请求 ([#71714](https://github.com/metabase/metabase/issues/71714))
- [BOT-1233] 修复 `get-table-details` 参数标志拼写错误 ([#71679](https://github.com/metabase/metabase/issues/71679))
- BOT-1226：仅在配置了 llm-metabot-provider-lite 时运行 Metabot 内部任务 ([#71667](https://github.com/metabase/metabase/issues/71667))
- [metabot] 为度量与分群补充字符串表示（repr） ([#71656](https://github.com/metabase/metabase/issues/71656))
- 支持将 Metabase 本身作为 AI 提供商 ([#71655](https://github.com/metabase/metabase/issues/71655))
- 修复转换数据库校验消息中的拼写错误 ([#71596](https://github.com/metabase/metabase/issues/71596))
- [Metabot] 当嵌入功能不可用时隐藏嵌入相关设置 ([#71594](https://github.com/metabase/metabase/issues/71594))
- 调整参数占位符样式 ([#71577](https://github.com/metabase/metabase/issues/71577))
- 调整搜索 Schema 定义 ([#71572](https://github.com/metabase/metabase/issues/71572))
- 优化原生查询上下文的格式化显示 ([#71566](https://github.com/metabase/metabase/issues/71566))
- Metabot LLM 调用中的工具定义改为可选 ([#71555](https://github.com/metabase/metabase/issues/71555))
- 通过序列化绕过机制改进模型封装 ([#71553](https://github.com/metabase/metabase/issues/71553))
- BOT-1199：修复 ORDERS 表链接指向无效路径的问题 ([#71543](https://github.com/metabase/metabase/issues/71543))
- [Metabot] 临时移除仪表板页面上的“分析图表”按钮 ([#71540](https://github.com/metabase/metabase/issues/71540))
- [Metabot] 在非托管实例上隐藏 Metabot 反馈按钮 ([#71539](https://github.com/metabase/metabase/issues/71539))
- [backport 60] 在用户消息中注入上下文 ([#71045](https://github.com/metabase/metabase/issues/71045)) ([#71503](https://github.com/metabase/metabase/issues/71503))
- 优化转换目标表回填迁移性能 ([#71487](https://github.com/metabase/metabase/issues/71487))
- 为已重命名的设置项添加数据库回退读取逻辑 ([#71470](https://github.com/metabase/metabase/issues/71470))
- 在用户消息中注入上下文 ([#71045](https://github.com/metabase/metabase/issues/71045))
- 将实体更新时的依赖图计算改为异步执行 ([#71037](https://github.com/metabase/metabase/issues/71037))
- 更安全地执行 Data Analysts 用户组转换 ([#71032](https://github.com/metabase/metabase/issues/71032))
- 将防抖延迟提高至 500 毫秒 ([#70083](https://github.com/metabase/metabase/issues/70083))
- 对已路由的数据库跳过缓存自动刷新尝试 ([#70082](https://github.com/metabase/metabase/issues/70082))
- 管理设置页面切换时自动滚动回顶部 ([#71369](https://github.com/metabase/metabase/issues/71369))
- 重新设计 AI 设置页面 ([#72041](https://github.com/metabase/metabase/issues/72041))
- 更新 Data Studio 与指标浏览器中的度量图标 ([#71924](https://github.com/metabase/metabase/issues/71924))
- 在表详情区域新增“详情（Details）”标签页 ([#71722](https://github.com/metabase/metabase/issues/71722))

</details>

### 错误修复 | 60.1

**管理**

- 修复在将数值转换为日期时间的表上通过 SQL 配置行列级安全（RCLS）时显示错误值的问题 ([#69867](https://github.com/metabase/metabase/issues/69867))
- 修复 fk-metadata 输出与 Schema 不匹配的问题 ([#28060](https://github.com/metabase/metabase/issues/28060))
- 修复转换任务失败通知邮件中指向失败转换的链接不易发现的问题 ([#68360](https://github.com/metabase/metabase/issues/68360))
- 修复数据库参考界面侧边栏行为不一致的问题（1.59.4 版本） ([#72001](https://github.com/metabase/metabase/issues/72001))
- 修复切换主题时页头短暂保持浅色的问题 ([#71992](https://github.com/metabase/metabase/issues/71992))
- 修复 `MB_SESSION_TIMEOUT` 未在服务端强制执行导致关闭标签页后会话仍存活的问题 ([#71796](https://github.com/metabase/metabase/issues/71796))
- 修复指标右键菜单仅有一项时仍显示分隔线的问题 ([#71626](https://github.com/metabase/metabase/issues/71626))
- 修复指标查看器与指标首页未遵循行级安全（RLS）的问题 ([#71576](https://github.com/metabase/metabase/issues/71576))
- 修复指标查看器处理含联接的指标时报错的问题 ([#71455](https://github.com/metabase/metabase/issues/71455))
- 修复指标查看器对布尔类型支持不佳的问题 ([#71377](https://github.com/metabase/metabase/issues/71377))
- 修复数据库路由弹窗底部按钮被截断的问题 ([#71297](https://github.com/metabase/metabase/issues/71297))
- 修复租户用户虽具备表访问权限但数据选择器仍不展示对应表的问题 ([#71251](https://github.com/metabase/metabase/issues/71251))
- 修复配置 `MB_JWT_SHARED_SECRET` 后点击“重新生成密钥”无任何效果的问题 ([#70327](https://github.com/metabase/metabase/issues/70327))
- 修复通过环境变量配置 JWT 认证时管理面板交互体验令人困惑的问题 ([#66533](https://github.com/metabase/metabase/issues/66533))
- 修复多行文本框自动调整高度后仍出现滚动条的问题 ([#55103](https://github.com/metabase/metabase/issues/55103))

**数据库**

- 修复云实例上 BigQuery 连接偶发失败的问题 ([#70908](https://github.com/metabase/metabase/issues/70908))
- 修复在 Athena/Trino/Presto 中从嵌套问题选取名为 “source” 的列时查询报错的问题 ([#70224](https://github.com/metabase/metabase/issues/70224))
- 修复 Snowflake 使用旧版 AWS 依赖包导致日志输出警告的问题 ([#68079](https://github.com/metabase/metabase/issues/68079))
- 修复 SQL Server 上自定义列中的布尔表达式虽可通过校验却无法正常执行的问题 ([#53805](https://github.com/metabase/metabase/issues/53805))
- 修复 SQLite 调用 `/api/dataset` 返回 500 错误的问题 ([#71205](https://github.com/metabase/metabase/issues/71205))
- 修复查询预览自动格式化破坏 GoogleSQL 管道运算符（Pipe Operators）的问题 ([#70447](https://github.com/metabase/metabase/issues/70447))
- 修复使用计算列进行联接时 TIMESTAMP_TRUNC 无法正常工作的问题 ([#59614](https://github.com/metabase/metabase/issues/59614))

**嵌入**

- 模块化嵌入：修复表格列宽未遵循主题字号的问题 ([#71054](https://github.com/metabase/metabase/issues/71054))
- 修复下钻因 URL 变更两次而触发重复事件的问题 ([#68856](https://github.com/metabase/metabase/issues/68856))
- 修复 Anthropic API 错误与 SSE 解析信息不够明确的问题 ([#72471](https://github.com/metabase/metabase/issues/72471))
- 修复在 `MetabotQuestion` 中下钻会隐藏问题结果的问题 ([#72207](https://github.com/metabase/metabase/issues/72207))
- 修复访客嵌入中的 `<metabase-question>` 调用不存在的 `pulse/form_input` 端点的问题 ([#71738](https://github.com/metabase/metabase/issues/71738))
- 修复嵌入体验中“exploration”与“question”术语不一致的问题 ([#71612](https://github.com/metabase/metabase/issues/71612))
- 修复 v59 破坏不同区域设置下静态嵌入漏斗图可视化的问题 ([#71488](https://github.com/metabase/metabase/issues/71488))
- 模块化嵌入：修复表格列宽未遵循主题字号的问题 ([#71054](https://github.com/metabase/metabase/issues/71054))
- 修复非关键请求失败时 React SDK 抛出无效未处理 Promise 拒绝错误的问题 ([#65536](https://github.com/metabase/metabase/issues/65536))
- 修复已发布问题未保留变量与参数顺序的问题 ([#62079](https://github.com/metabase/metabase/issues/62079))

**运维**

- 修复 Git 认证失败时远程同步界面不显示错误提示的问题 ([#71148](https://github.com/metabase/metabase/issues/71148))

**内容组织**

- 修复导航至已加书签的实体时侧边栏被自动关闭两次的问题 ([#44602](https://github.com/metabase/metabase/issues/44602))

**查询**

- 修复使用自定义字段标签时分箱标签错误的问题 ([#57978](https://github.com/metabase/metabase/issues/57978))
- 修复多次联接同一张表时无法区分的问题 ([#37025](https://github.com/metabase/metabase/issues/37025))
- 修复模型元数据变更对聚合指标不生效的问题 ([#26755](https://github.com/metabase/metabase/issues/26755))
- 修复即使元数据已配置、原生模型上的字段仍未执行重映射的问题 ([#35842](https://github.com/metabase/metabase/issues/35842))

**报表**

- 修复可从实体选择器弹窗中拖拽占位卡片的问题 ([#71273](https://github.com/metabase/metabase/issues/71273))
- 修复仪表板图表缩放优化不佳且依赖帧率（FPS）的问题 ([#70451](https://github.com/metabase/metabase/issues/70451))
- 修复提醒弹窗中的按钮未垂直对齐的问题 ([#71945](https://github.com/metabase/metabase/issues/71945))
- 修复保存问题选择器中缺失“新建仪表板”按钮的问题 ([#71873](https://github.com/metabase/metabase/issues/71873))
- 修复悬停问题条目时可视化图标显示多余背景色的问题 ([#71649](https://github.com/metabase/metabase/issues/71649))
- 修复页面标题未与 Data Studio 标签页同步的问题 ([#71214](https://github.com/metabase/metabase/issues/71214))
- 修复已停用用户仍会继续收到提醒通知的问题 ([#70686](https://github.com/metabase/metabase/issues/70686))

**可视化**

- 修复同时含时间和布尔分组的柱状图/折线图在可视化设置中移除时间分组后不显示数据的问题 ([#70835](https://github.com/metabase/metabase/issues/70835))
- 修复选择透视表后可用图表列表发生变化的问题 ([#70013](https://github.com/metabase/metabase/issues/70013))
- 修复自 v57 起时间序列图表 X 轴间距不一致的问题 ([#69943](https://github.com/metabase/metabase/issues/69943))
- 修复下载 PNG 结果时字体族异常的问题 ([#66416](https://github.com/metabase/metabase/issues/66416))
- 修复柱状图/折线图 X 轴日期标签在仍有显示空间时出现大段留白影响可读性的问题 ([#63103](https://github.com/metabase/metabase/issues/63103))

**其他**

- 修复远程同步从测试分支切回时失败的问题 ([#72284](https://github.com/metabase/metabase/issues/72284))
- 修复显示错误提示时复选框错位的问题 ([#72224](https://github.com/metabase/metabase/issues/72224))
- 修复 `to_session` 端点每次都会触发“新设备登录”邮件的问题 ([#68220](https://github.com/metabase/metabase/issues/68220))
- 修复透视表存在滚动条时行与列错位的问题 ([#57986](https://github.com/metabase/metabase/issues/57986))
- 修复当普通集合中的内容引用了个人集合内的卡片时，仅含 data_model 的导出必然失败的问题 ([#71940](https://github.com/metabase/metabase/issues/71940))

**Metabot**

- 修复 Metabot 无法更新或创建转换的问题 ([#71100](https://github.com/metabase/metabase/issues/71100))
- 修复使用“让 Metabot 修复”后，保存已修复的问题时被误判为新建问题的问题 ([#68992](https://github.com/metabase/metabase/issues/68992))
