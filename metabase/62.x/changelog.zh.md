# Metabase 62.x

- [官方更新日志](https://www.metabase.com/changelog/62)
- [版本支持周期](https://www.metabase.com/version-support)
- 首发日期：`2026-06-01`｜停止支持（EOL）：`2026-09-01`
- 整合版本（共 10 个，按版本号降序排列）：`62.19`、`62.18`、`62.17`、`62.7`、`62.6`、`62.5`、`62.4`、`62.3`、`62.2`、`62.1`

## Metabase 62.19

[官方更新日志](https://www.metabase.com/changelog/62#metabase-6219)

### 升级 | 62.19

#### Metabase 开源版 | 62.19

- Docker 镜像： [`metabase/metabase:v0.62.19.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.62.19.x/metabase.jar)

#### Metabase 商业版 | 62.19

- Docker 镜像： [`metabase/metabase-enterprise:v1.62.19.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.62.19.x/metabase.jar)

### 改进 | 62.19

#### 管理

- 仅加密含机密信息或对完整性有严格要求的设置 [#81506](https://github.com/metabase/metabase/pull/81506)
- 启动时，加密静态加密列中仍为明文的值 [#81498](https://github.com/metabase/metabase/pull/81498)
- 如果应用数据库已有数据，启动时不对其进行加密；新增 `enable-encryption` 命令 [#81237](https://github.com/metabase/metabase/pull/81237)
- 加密订阅和提醒的收件人信息，并在发送时强制检查允许名单 [#81227](https://github.com/metabase/metabase/pull/81227)
- 将密码和重置令牌存储在 auth_identity 中 [#80718](https://github.com/metabase/metabase/pull/80718)

#### 嵌入

- 允许将 Embedding SDK 设为 SAML 弹窗的目标 [#80479](https://github.com/metabase/metabase/pull/80479)

#### 运维

- 加载数据时省去多余的服务器往返请求 [#80958](https://github.com/metabase/metabase/pull/80958)
- 在性能分析包中包含完整的日志输出 [#80848](https://github.com/metabase/metabase/pull/80848)

#### 查询

- 对转换的数据来源执行授权检查 [#80328](https://github.com/metabase/metabase/pull/80328)
- 所有目标 Schema 均已明确指定名称时，在服务端筛选 [#81250](https://github.com/metabase/metabase/pull/81250)

### 错误修复 | 62.19

#### 管理

- 修复数据库元数据端点中按表查询权限的问题 [#81397](https://github.com/metabase/metabase/pull/81397)
- 修复探测初始连接时错误占用应用数据库连接池的问题 [#81232](https://github.com/metabase/metabase/issues/81232)
- 修复导出目标 ID 不存在时未返回可操作错误信息的问题 [#80809](https://github.com/metabase/metabase/pull/80809)
- 修复还原修订时未按恢复后定义所指向的表检查权限的问题 [#80553](https://github.com/metabase/metabase/pull/80553)
- 修复 Slack 问题报告未受 `bug-reporting-enabled` 设置控制，以及非匿名报告未强制归属于当前会话用户的问题 [#80467](https://github.com/metabase/metabase/pull/80467)
- 修复通用 OIDC 提供程序未检查 `email_verified` 声明的问题 [#80269](https://github.com/metabase/metabase/pull/80269)
- 修复调用 GET /api/collection 时，填充 :is_personal 导致计算量呈平方增长的问题 [#79073](https://github.com/metabase/metabase/pull/79073)
- 修复同步成员关系时未按字符串精确匹配 SSO 组名的问题 [#80615](https://github.com/metabase/metabase/pull/80615)
- 修复未限制通知 Markdown 链接可用协议，以及未按邮箱地址比较订阅收件人差异的问题 [#80597](https://github.com/metabase/metabase/pull/80597)

#### 数据库

- 修复未正确设置 ClickHouse 报表时区的问题 [#79671](https://github.com/metabase/metabase/issues/79671)
- 修复处理日期时未考虑 ClickHouse 分桶规则的问题 [#79648](https://github.com/metabase/metabase/issues/79648)
- BigQuery：修复查询参数未将 java.math.BigInteger 映射为 INT64 的问题 [#78844](https://github.com/metabase/metabase/pull/78844)

#### 嵌入

- 修复 MCP Apps 界面凭据未在过期前刷新的问题 [#80853](https://github.com/metabase/metabase/issues/80853)
- 修复在公开和嵌入端点中，未将 `:param_fields` 限制为公开的 Field 列及已启用参数的问题 [#81383](https://github.com/metabase/metabase/pull/81383)
- 修复未校验嵌入式 SAML 弹窗来源的问题 [#80494](https://github.com/metabase/metabase/pull/80494)

#### 运维

- 修复通知 API 未遵循 HTTP PUT 规范的问题 [#79821](https://github.com/metabase/metabase/pull/79821)

#### 查询

- 修复未转义用户提供搜索字符串中的 LIKE 元字符的问题 [#81161](https://github.com/metabase/metabase/pull/81161)
- 修复在 Postgres 筛选条件中未按转换后的时区编译当前时间的问题 [#80155](https://github.com/metabase/metabase/issues/80155)

#### 报表

- 修复租户集合在仪表板问题选择器中显示为未知的问题 [#80726](https://github.com/metabase/metabase/issues/80726)

## Metabase 62.18

[官方更新日志](https://www.metabase.com/changelog/62#metabase-6218)

### 升级 | 62.18

#### Metabase 开源版 | 62.18

- Docker 镜像： [`metabase/metabase:v0.62.18.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.62.18.x/metabase.jar)

#### Metabase 商业版 | 62.18

- Docker 镜像： [`metabase/metabase-enterprise:v1.62.18.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.62.18.x/metabase.jar)

### 改进 | 62.18

#### 管理

- 通过 API 创建原生查询数据操作（Action）需要原生查询权限 [#80612](https://github.com/metabase/metabase/pull/80612)
- 为测试订阅的端点增加权限检查 [#80136](https://github.com/metabase/metabase/pull/80136)

#### 数据库

- 拒绝使用与驱动默认角色哨兵值相同的模拟角色 [#80616](https://github.com/metabase/metabase/pull/80616)

#### 嵌入

- 嵌入功能现可指定多个备用字体，原来只能指定一个 [#80442](https://github.com/metabase/metabase/pull/80442)

### 错误修复 | 62.18

#### 管理

- 修复发送通知和使用内联渠道缺少写入权限校验的问题 [#80069](https://github.com/metabase/metabase/pull/80069)

#### 数据库

- 修复保存查询执行信息时错误地将字符串值按标识符引用的问题 [#74468](https://github.com/metabase/metabase/issues/74468)

#### 运维

- 修复将序列化数据导入旧版 Metabase 时可能在无警告情况下损坏内容的问题 [#78849](https://github.com/metabase/metabase/issues/78849)

#### 查询

- 修复移除默认行数限制后 Mongo 原生查询预览侧栏异常的问题 [#80395](https://github.com/metabase/metabase/pull/80395)

#### 未分类

- 修复切换到组级权限时未清除“所有租户用户”的 Metabot 访问权限的问题 [#80394](https://github.com/metabase/metabase/issues/80394)

## Metabase 62.17

[官方更新日志](https://www.metabase.com/changelog/62#metabase-6217)

### 升级 | 62.17

#### Metabase 开源版 | 62.17

- Docker 镜像： [`metabase/metabase:v0.62.17.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.62.17.x/metabase.jar)

#### Metabase 商业版 | 62.17

- Docker 镜像： [`metabase/metabase-enterprise:v1.62.17.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.62.17.x/metabase.jar)

### 发布说明 | 62.17

本版重点加强 Metabase 的安全性。其中许多改动已经包含在此前仅以 JAR 和 Docker 镜像发布的小版本中。

部分安全措施要求我们对 Metabase 做出破坏性变更。

**破坏性变更**包括：

- 不再支持以未记入文档的方式调用 Metabase API，也不再支持前端并非严格需要的调用方式
  - 一项较显著的 API 变更是，`/api/card/{card-id}/query/{export-format}` 端点现在要求 `parameters` 数组内每个参数都有非空的 `id`。可从卡片参数数组条目取得该 ID：GET /api/card/{card-id} 返回的 parameters 数组中，每个条目均含 id（UUID）、slug 和 target，可将筛选器名称映射到 ID 后重复使用。
- 用户现在必须对问题所依赖的一切内容拥有集合“查看”权限，涵盖整条依赖链上的模型、指标及其他问题。
  - 如果链上任一依赖项所在的集合未授予该用户查看权限，卡片将报权限错误，并指明其无权访问的项目。
- 序列化导出不再包含数据库密钥；导入仍然可用。

### 错误修复 | 62.17

#### 管理

- 修复 v1.58 对 SC-2026-015 发出误报通知的问题 [#79404](https://github.com/metabase/metabase/issues/79404)

#### 数据库

- SQL Server：修复当报表时区非 UTC 时，在 `datetimeoffset` 列上使用“今天”相对日期筛选器返回错误行的问题 [#78612](https://github.com/metabase/metabase/issues/78612)
- 修复缺少连接网络限制控制的问题，新增 `warehouse-allowed-hosts` 设置以控制 Metabase 可连接的网络 [#79181](https://github.com/metabase/metabase/pull/79181)
- 修复大规模 Databricks 部署启用多个目录时，因 IN 元组比较拖慢字段同步导致每个 Schema 耗时约 3.5 分钟的问题 [#79504](https://github.com/metabase/metabase/issues/79504)
- 修复 Mongo、MariaDB 等无 Schema 层级的数据库访问 /browse/databases/:id 页面时卡死并提示“Maximum update depth exceeded”的问题 [#73928](https://github.com/metabase/metabase/issues/73928)
- BigQuery：修复查询长度超过 1 MB 时直接暴露底层数据库技术错误而缺乏友好提示的问题 [#79019](https://github.com/metabase/metabase/issues/79019)

#### 嵌入

- 修复嵌入式应用中无法将内容复制到剪贴板的问题 [#80067](https://github.com/metabase/metabase/issues/80067)
- Embedding SDK：修复在仪表板中调整表格列宽导致卡片崩溃并提示“Maximum update depth exceeded”（ResizeObserver 与 setState 循环）的问题 [#78557](https://github.com/metabase/metabase/issues/78557)

#### 运维

- 修复 v1.63 依赖回填任务导致大型实例每小时因内存耗尽而崩溃的问题 [#79362](https://github.com/metabase/metabase/issues/79362)

#### 查询

- 修复查询超时后 Metabase 显示不明确错误“query_processor.middleware.cache Error processing query: Assert failed: (some? %)”的问题 [#66655](https://github.com/metabase/metabase/issues/66655)
- 修复 Customer RCLS 权限组的用户无法使用指标的问题 [#76044](https://github.com/metabase/metabase/issues/76044)
- 修复更新卡片后查询缓存停止提供缓存结果的问题 [#78689](https://github.com/metabase/metabase/pull/78689)

## Metabase 62.7

[官方更新日志](https://www.metabase.com/changelog/62#metabase-627)

### 升级 | 62.7

#### Metabase 开源版 | 62.7

- Docker 镜像： [`metabase/metabase:v0.62.7.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.62.7.x/metabase.jar)

#### Metabase 商业版 | 62.7

- Docker 镜像： [`metabase/metabase-enterprise:v1.62.7.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.62.7.x/metabase.jar)

### 改进 | 62.7

- 降低权限请求的内存开销 ([#78723](https://github.com/metabase/metabase/issues/78723))
- 改进权限处理 ([#78811](https://github.com/metabase/metabase/issues/78811))
- 减少每个数据库执行健康检查的总次数 ([#78813](https://github.com/metabase/metabase/issues/78813))

### 错误修复 | 62.7

- 修复 Metabot 同比增长查询失败并提示聚合需要数值的问题 ([#78494](https://github.com/metabase/metabase/issues/78494))

## Metabase 62.6

[官方更新日志](https://www.metabase.com/changelog/62#metabase-626)

### 升级 | 62.6

#### Metabase 开源版 | 62.6

- Docker 镜像： [`metabase/metabase:v0.62.6.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.62.6.x/metabase.jar)

#### Metabase 商业版 | 62.6

- Docker 镜像： [`metabase/metabase-enterprise:v1.62.6.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.62.6.x/metabase.jar)

### 改进 | 62.6

**嵌入**

- 从 SDK v62 发布工作流中移除 `latest` 标签 ([#77976](https://github.com/metabase/metabase/issues/77976))
- 简化 SDK 发布流程和检查清单的维护 ([#77537](https://github.com/metabase/metabase/issues/77537))

**其他**

- 将目标数据库错误提示改进移植到本分支 ([#77892](https://github.com/metabase/metabase/issues/77892))
- 将 enablePutGet 设为 Snowflake 连接属性 ([#77731](https://github.com/metabase/metabase/issues/77731))
- [BOT-1840] 移除可视化编辑器专用的搜索索引列 ([#77684](https://github.com/metabase/metabase/issues/77684))
- 在 BigQuery 描述字段的 SQL 中截断 data_type，避免同步时内存耗尽 ([#78069](https://github.com/metabase/metabase/issues/78069))
- 将无法解密的行重置为空值，使其余行可继续解密 ([#78383](https://github.com/metabase/metabase/issues/78383))

### 错误修复 | 62.6

**其他**

- 修复移除字符串筛选器默认值后订阅无法发送的问题 ([#76854](https://github.com/metabase/metabase/issues/76854))

## Metabase 62.5

[官方更新日志](https://www.metabase.com/changelog/62#metabase-625)

### 升级 | 62.5

#### Metabase 开源版 | 62.5

- Docker 镜像： [`metabase/metabase:v0.62.5.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.62.5.x/metabase.jar)

#### Metabase 商业版 | 62.5

- Docker 镜像： [`metabase/metabase-enterprise:v1.62.5.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.62.5.x/metabase.jar)

### 改进 | 62.5

- 改进静态生成 ([#77225](https://github.com/metabase/metabase/issues/77225))

### 错误修复 | 62.5

**管理**

- 修复权限图较大时创建数据库连接可能导致内存耗尽的问题 ([#76644](https://github.com/metabase/metabase/issues/76644))

**报表**

- 可视化编辑器：修复仪表板卡片可视化设置无法保存、重新加载后还原的问题 ([#76819](https://github.com/metabase/metabase/issues/76819))

## Metabase 62.4

[官方更新日志](https://www.metabase.com/changelog/62#metabase-624)

### 升级 | 62.4

#### Metabase 开源版 | 62.4

- Docker 镜像： [`metabase/metabase:v0.62.4.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.62.4.x/metabase.jar)

#### Metabase 商业版 | 62.4

- Docker 镜像： [`metabase/metabase-enterprise:v1.62.4.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.62.4.x/metabase.jar)

### 改进 | 62.4

**AI**

- 在 AI 使用情况分析中显示缓存的 Token ([#76847](https://github.com/metabase/metabase/issues/76847))
- Metabot 不再在 Markdown 回复中渲染图片 ([#76280](https://github.com/metabase/metabase/issues/76280))
- 改进 `read_resource` 工具说明，使 AI Agent 能更可靠地使用该工具 ([#76609](https://github.com/metabase/metabase/issues/76609))

**其他**

- 使用 OAuth 对 Metabase CLI 进行身份验证 ([#75451](https://github.com/metabase/metabase/issues/75451))

### 错误修复 | 62.4

**数据库**

- 修复 v0.62.3.x 在 MySQL 上执行迁移 `task_run_notification_id` 失败并提示“Truncated incorrect INTEGER value: ‘null’”的问题 ([#76465](https://github.com/metabase/metabase/issues/76465))
- 修复 v0.62.3（以及 v0.62.2）无法在 MySQL 8.4 上成功迁移的问题（二次修复） ([#76510](https://github.com/metabase/metabase/issues/76510))

**嵌入**

- SDK：修复受控的 `parameters` 属性泄漏至下钻目标仪表板、导致点击行为设置的筛选值丢失的问题 ([#76511](https://github.com/metabase/metabase/issues/76511))
- 修复编辑 React 模块化 Embedding SDK 渲染的原生 SQL 问题列标题时发生致命错误的问题 ([#76455](https://github.com/metabase/metabase/issues/76455))

**AI**

- 修复 Metabot 生成无效笔记本查询的问题 ([#73676](https://github.com/metabase/metabase/issues/73676))

## Metabase 62.3

[官方更新日志](https://www.metabase.com/changelog/62#metabase-623)

### 升级 | 62.3

#### Metabase 开源版 | 62.3

- Docker 镜像： [`metabase/metabase:v0.62.3.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.62.3.x/metabase.jar)

#### Metabase 商业版 | 62.3

- Docker 镜像： [`metabase/metabase-enterprise:v1.62.3.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.62.3.x/metabase.jar)

### 改进 | 62.3

**AI**

- 修正 MCP Apps 可视化选择器中建议的可视化选项 ([#75876](https://github.com/metabase/metabase/issues/75876))
- 重命名管理设置中控制 MCP 内联图表的开关 ([#75859](https://github.com/metabase/metabase/issues/75859))
- 始终启用 SQL 防护技能以避免重复调用工具 ([#76176](https://github.com/metabase/metabase/issues/76176))
- 通过 MCP 创建内容时，遵循显式传入的 null collection_id ([#75727](https://github.com/metabase/metabase/issues/75727))

**其他**

- 新增搜索调试 API，解释某实体未出现在结果中的原因 ([#76233](https://github.com/metabase/metabase/issues/76233))
- 管理员通知按通知 ID 分组，而非按卡片 ID 分组 ([#75928](https://github.com/metabase/metabase/issues/75928))
- 修改转换功能升级推广页面上容易引起误解的文案 ([#74938](https://github.com/metabase/metabase/issues/74938))

### 错误修复 | 62.3

**管理**

- MySQL/PlanetScale：修复升级到 1.62 时将所有表标记为非活动状态导致图形界面问题失败的问题 ([#75929](https://github.com/metabase/metabase/issues/75929))
- 修复 62 版中无法正常创建和浏览租户子集合的问题 ([#75968](https://github.com/metabase/metabase/issues/75968))

**内容组织**

- 修复近期改动导致搜索结果排序质量下降的问题 ([#76174](https://github.com/metabase/metabase/issues/76174))

## Metabase 62.2

[官方更新日志](https://www.metabase.com/changelog/62#metabase-622)

### 升级 | 62.2

#### Metabase 开源版 | 62.2

- Docker 镜像： [`metabase/metabase:v0.62.2.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.62.2.x/metabase.jar)

#### Metabase 商业版 | 62.2

- Docker 镜像： [`metabase/metabase-enterprise:v1.62.2.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.62.2.x/metabase.jar)

### 改进 | 62.2

**管理**

- 在告警管理中统计 Webhook 渠道 ([#75379](https://github.com/metabase/metabase/issues/75379))
- 新增管理 OAuth 客户端和令牌的端点 ([#74933](https://github.com/metabase/metabase/issues/74933))

**可视化**

- 修复时间线事件偶尔未渲染的问题 ([#75566](https://github.com/metabase/metabase/issues/75566))
- 为基于模型定义的指标显示值预览 ([#75169](https://github.com/metabase/metabase/issues/75169))

**Data Studio**

- 使 Schema 查看器的字段顺序与表元数据视图一致 ([#75716](https://github.com/metabase/metabase/issues/75716))
- 对无 Schema 层级的数据库（MongoDB、MySQL 等），Schema 查看器显示数据库名 ([#75616](https://github.com/metabase/metabase/issues/75616))
- 在 Data Studio 的表视图中点击表集合时发送 expandedIds ([#75404](https://github.com/metabase/metabase/issues/75404))
- 用户没有发布权限时隐藏集合操作按钮 ([#75275](https://github.com/metabase/metabase/issues/75275))
- 将 Data Studio 表视图中的表操作移至省略号菜单 ([#75202](https://github.com/metabase/metabase/issues/75202))

**AI**

- 按需加载 Metabot 技能以减少 Token 消耗 ([#75249](https://github.com/metabase/metabase/issues/75249))
- 按字符串查找 load_skill ID，不再先转换为关键字 ([#75587](https://github.com/metabase/metabase/issues/75587))
- 修复位于 TLS 终止代理后方时的 MCP OAuth 发现 ([#75110](https://github.com/metabase/metabase/issues/75110))
- 支持 MCP 服务器 URL 别名 ([#75025](https://github.com/metabase/metabase/issues/75025))

**其他**

- 修复 formatDurationLong 在时间单位边界处的舍入 ([#75474](https://github.com/metabase/metabase/issues/75474))
- 在 OpenAPI 中将有默认值的参数标为可选 ([#75406](https://github.com/metabase/metabase/issues/75406))
- 改进 CPU 性能 ([#75554](https://github.com/metabase/metabase/issues/75554), [#75534](https://github.com/metabase/metabase/issues/75534))

### 错误修复 | 62.2

**管理**

- 修复在 MySQL 中移除单表的创建查询权限时误删整个数据库权限的问题 ([#74956](https://github.com/metabase/metabase/issues/74956))

**数据库**

- 修复 Apache Druid 间歇性报错的问题 ([#75310](https://github.com/metabase/metabase/issues/75310))

**嵌入**

- 修复接受 SSO 条款前访客嵌入选项一直不可用的问题 ([#75793](https://github.com/metabase/metabase/issues/75793))

**内容组织**

- CSV 上传：修复标准化后的列名发生冲突导致数据写入错误列的问题 ([#72421](https://github.com/metabase/metabase/issues/72421))

**查询**

- 修复 BigQuery 字段筛选器失效的问题 ([#75570](https://github.com/metabase/metabase/issues/75570))
- 修复筛选器崩溃并提示“Missing field-ids for parameter”的问题 ([#75407](https://github.com/metabase/metabase/issues/75407))
- 修复 SQL 字段筛选器的相对日期使用 UTC 日期边界而未遵循报表时区的问题 ([#74542](https://github.com/metabase/metabase/issues/74542))

**其他**

- 修复依赖检查导致内存耗尽的问题 ([#75748](https://github.com/metabase/metabase/issues/75748))
- 修复 MariaDB 上无法运行 62.x（升级与新实例均受影响）的问题 ([#75458](https://github.com/metabase/metabase/issues/75458))
- 修复 Metabot 首次交互消耗约 10 万个 Token 的问题 ([#75069](https://github.com/metabase/metabase/issues/75069))

## Metabase 62.1

[官方更新日志](https://www.metabase.com/changelog/62#metabase-621)

### 本版有哪些更新？ | 62.1

- [破坏性变更](https://www.metabase.com/changelog/62#breaking-changes--621)
- [AI 更新](https://www.metabase.com/changelog/62#ai-updates--621)
- [嵌入式分析更新](https://www.metabase.com/changelog/62#embedded-analytics-updates--621)
- [新功能](https://www.metabase.com/changelog/62#new-features--621)
- [改进](https://www.metabase.com/changelog/62#enhancements--621)
- [错误修复](https://www.metabase.com/changelog/62#bug-fixes--621)

### 升级 | 62.1

#### Metabase 开源版 | 62.1

- Docker 镜像： [`metabase/metabase:v0.62.1.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.62.1.x/metabase.jar)

#### Metabase 商业版 | 62.1

- Docker 镜像： [`metabase/metabase-enterprise:v1.62.1.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.62.1.x/metabase.jar)

### 破坏性变更 | 62.1

我们[将旧版 Druid 驱动标记为已弃用](https://github.com/metabase/metabase/pull/75142)。请改用 Druid JDBC 连接器。

### AI 更新 | 62.1

- 在常用 AI 工具中使用 Metabase 连接器：现提供用于 OpenAI Codex 和 Claude 的官方 Metabase 插件或连接器。
  - 前往 Codex 或 Claude 市场，搜索“Metabase”。
  - 注意：官方 Claude 连接器目前仅支持 URL 以 `metabaseapp.com` 结尾的 Metabase 实例。也可以添加自定义 Claude 连接器，指向自己的 Metabase MCP 服务器 URL。
- Metabase MCP 服务器新增工具，可读取任意 Metabase 实体（如仪表板）、创建集合和执行 SQL。
  - 可能需要断开连接，再重新连接并认证 MCP 服务器，才能看到新工具
- 在 AI 客户端中显示 Metabase 图表
  - 如果在 Claude 或 ChatGPT 等工具中使用 Metabase MCP 服务器或官方连接器，结果现在会渲染为可交互的 Metabase 图表。
  - 可以对 AI 说“显示我在 Metabase 中的客户”。已连接的 MCP 服务器会生成图表并显示在客户端中。可直接在 AI 客户端中切换可视化、下钻、更改时间范围等。

### 嵌入式分析更新 | 62.1

- 模块化嵌入改用 POST 传递 JWT，避免在浏览器中暴露 JWT，也避免查询长度限制。
- 可通过程序与嵌入仪表板或问题的筛选器交互 ([#68086](https://github.com/metabase/metabase/issues/68086))
  - 新增 `parameters` 属性，支持从应用传入所显示的筛选条件或参数
  - 此前只能传递初始参数
- 简化嵌入向导
  - 配置了 SSO 时，默认使用需要身份验证的嵌入方式
  - 选择嵌入类型的同时选择要嵌入的实体
  - 以及其他改进
  - 打开命令面板并输入“新建嵌入”即可试用

### 新功能 | 62.1

- **自定义可视化**（仅限 Pro/Enterprise） ([#2318](https://github.com/metabase/metabase/issues/2318))
  - 开发新的可视化并添加到 Metabase，像使用内置可视化一样使用它们，例如热力图
  - 定义自己的可视化设置
  - 与 Metabase 下钻、工具提示和其他图表工具集成
  - 从这个[示例](https://github.com/metabase/custom-viz-thumbs)开始
- **Schema 查看器**（仅限 Pro/Enterprise） ([#25956](https://github.com/metabase/metabase/issues/25956))
  - 显示数据库中各 Schema 的实体关系图（ERD）
  - 查看关联表、字段和类型，也可聚焦特定表
  - 前往 **Data Studio > Schema 查看器**试用
- **Metabase CLI**
  - 建立在 Metabase API 上的命令行界面
  - 可操作任意 Metabase 实体，包括创建仪表板、转换、指标等
  - 专为与 AI Agent 配合使用而设计
  - 在 npm 上查看 [Metabase CLI](https://www.npmjs.com/package/@metabase/cli)
- **集中管理告警**
  - 可在一个位置管理整个实例的所有告警，查找失去所属对象或发生错误的告警，并可批量编辑或删除
  - 目前仅支持告警；订阅管理即将推出！
  - 前往**管理 > 工具 > 告警管理**
- **图片的内容安全策略**
  - 新增管理设置，用于配置仪表板、记录显示、工具提示等位置允许加载图片的 URL
  - 此前允许任意 URL
  - 使用自定义可视化时需要设置图片 CSP
- **Library 中的子集合**（仅限 Pro/Enterprise）
  - 将表和指标整理到“市场营销”“销售”等子集合中
  - 适用集合权限规则

### 重要界面变更 | 62.1

- 自定义主页和着陆页两项管理设置合并为一个主页设置
- 将指标标签页的缓存配置移入 **…** 菜单

### 改进 | 62.1

- 为使用问题结果作为列表来源的下拉框添加标签
- 为 ID 筛选器提供下拉选择和搜索输入
- 移除已有活跃订阅的仪表板筛选器时显示警告
- 运行转换只需要该转换的读取权限
- 提高 Library 集合项目的搜索排名
- 在完整搜索页新增文档筛选器
- 不再向尚未接受邀请的管理员用户发邮件

<details>
<summary>更多改进……</summary>

**Metabot**

- 为每个已启用的内置 Metabot 预置建议提示词 ([#74951](https://github.com/metabase/metabase/issues/74951))
- 精简 Metabot 系统提示词，统一采用面向目标的写法 ([#74758](https://github.com/metabase/metabase/issues/74758))
- 始终显示“让 Metabot 修复”按钮 ([#74531](https://github.com/metabase/metabase/issues/74531))
- 禁用插图时，在 AI 探索页面隐藏 Metabot 标志 ([#73464](https://github.com/metabase/metabase/issues/73464))
- 点击文本框之外的区域时保存 Metabot 系统提示词 ([#73766](https://github.com/metabase/metabase/issues/73766))
- 使 Metabot 系统提示词文本框填满视口 ([#73908](https://github.com/metabase/metabase/issues/73908))
- AI 尚未配置时，将 Metabot 管理子页面重定向至索引页 ([#73775](https://github.com/metabase/metabase/issues/73775))

**查询**

- 将旧版 Druid 驱动标为已弃用 ([#75142](https://github.com/metabase/metabase/issues/75142))

**转换和 Data Studio**

- 在同一次作业运行中并行调度转换 ([#73098](https://github.com/metabase/metabase/issues/73098))
- 改善增量转换的标签说明 ([#74139](https://github.com/metabase/metabase/issues/74139))
- 将增量转换标签更新为“仅处理新数据” ([#75049](https://github.com/metabase/metabase/issues/75049))
- 转换运行列表可按耗时排序 ([#75102](https://github.com/metabase/metabase/issues/75102))
- 发布表时支持创建集合 ([#75261](https://github.com/metabase/metabase/issues/75261))
- 为转换超时机制增加观测能力 ([#73539](https://github.com/metabase/metabase/issues/73539))
- 增加对转换取消操作的观测 ([#73157](https://github.com/metabase/metabase/issues/73157))

**管理**

- 发送邮件时在日志中记录解析出的实际收件人 ([#74816](https://github.com/metabase/metabase/issues/74816))
- 反序列化不存在的引用时，创建非活动表和字段 ([#73741](https://github.com/metabase/metabase/issues/73741))
- 在未进行类型强制转换时修复并防止 effective_type 漂移 ([#72591](https://github.com/metabase/metabase/issues/72591))
- 将缓存策略选择器的单选按钮改为下拉框 ([#74948](https://github.com/metabase/metabase/issues/74948))
- 允许所有管理员用户启用最高至 Pro 的试用 ([#75056](https://github.com/metabase/metabase/issues/75056))
- 新增“strong-enough”密码类型 ([#75104](https://github.com/metabase/metabase/issues/75104))
- 仅在试用剩余不超过 7 天时显示警告横幅 ([#74971](https://github.com/metabase/metabase/issues/74971))

**其他**

- 将“探索”按钮移入图表卡片（UXW-4237） ([#74810](https://github.com/metabase/metabase/issues/74810))
- 更新指标首页的侧面板 ([#74809](https://github.com/metabase/metabase/issues/74809))
- 增加开发实例的升级入口 ([#74117](https://github.com/metabase/metabase/issues/74117))
- 增加租户功能的升级入口 ([#74188](https://github.com/metabase/metabase/issues/74188))
- CSV 追加和替换端点返回 204 No Content ([#74945](https://github.com/metabase/metabase/issues/74945))
- 空正文返回 null，取代空字符串 ([#74895](https://github.com/metabase/metabase/issues/74895))
- 调整表 API 中字段顺序的数据结构 ([#74890](https://github.com/metabase/metabase/issues/74890))
- GDGT-2495：规避 near-membrane 对 unsafe-eval 的要求 ([#74717](https://github.com/metabase/metabase/issues/74717))
- 支持编译时资源压缩和 Brotli 压缩 ([#72221](https://github.com/metabase/metabase/issues/72221))
- 整理 AI 用量限制的输入标签 ([#73606](https://github.com/metabase/metabase/issues/73606))
- 缩小“组限制”标题下的间距（UXW-3956） ([#73604](https://github.com/metabase/metabase/issues/73604))
- 移除“已使用的来源”中多余的滚动条 ([#74354](https://github.com/metabase/metabase/issues/74354))
- 关闭 Metabot 插图时，AI 聊天使用通用的空状态提示 ([#73607](https://github.com/metabase/metabase/issues/73607))
- 为嵌入式 Metabot 显示升级入口 ([#74109](https://github.com/metabase/metabase/issues/74109))
- 在 Data Studio 表元数据中按区域格式显示上次更新时间 ([#74001](https://github.com/metabase/metabase/issues/74001))
- 任务运行的日期筛选器排除当天 ([#73994](https://github.com/metabase/metabase/issues/73994))
- 在远程同步设置中为自动同步开关添加说明 ([#74507](https://github.com/metabase/metabase/issues/74507))
- 修复没有搜索结果时的字段筛选器 ([#74832](https://github.com/metabase/metabase/issues/74832))
- 在整个应用中为默认 Mantine Input 和 Select 添加悬停边框 ([#73945](https://github.com/metabase/metabase/issues/73945))

</details>

### 错误修复 | 62.1

**管理**

- 修复从首页永久删除指标后应用进入异常状态的问题 ([#74462](https://github.com/metabase/metabase/issues/74462))
- 修复无法永久删除租户集合的问题 ([#74461](https://github.com/metabase/metabase/issues/74461))
- 修复 MongoDB 忽略 X.509 身份验证（即使使用 additional-options 仍总是回退至 SCRAM-SHA-1）的问题 ([#73748](https://github.com/metabase/metabase/issues/73748))
- 修复使用情况分析活动日志中远程同步相关条目的版本始终为 null 的问题 ([#73329](https://github.com/metabase/metabase/issues/73329))
- 修复编辑字段可见性设置可能导致页面卡死的问题 ([#72916](https://github.com/metabase/metabase/issues/72916))
- 修复未填写访问令牌即保存远程同步设置后无法编辑已选集合的问题 ([#72745](https://github.com/metabase/metabase/issues/72745))
- 修复通过配置文件启用 SCIM 但尚未生成令牌时的界面错误 ([#72236](https://github.com/metabase/metabase/issues/72236))
- 修复测试或轮换远程同步 PAT 时必须重新配置全部设置的问题 ([#71149](https://github.com/metabase/metabase/issues/71149))
- 修复在同一会话中删除数据库后编辑组权限失败的问题 ([#68793](https://github.com/metabase/metabase/issues/68793))
- 修复管理设置“外观 > 品牌”中“加载消息”翻译有误的问题 ([#67513](https://github.com/metabase/metabase/issues/67513))
- 修复 MySQL 慢视图指纹计算不会超时且每次同步都会重试的问题 ([#65912](https://github.com/metabase/metabase/issues/65912))
- 修复即使字段没有更改，每处理一个字段仍更新 metabase_table 中 updated_at 的问题 ([#44946](https://github.com/metabase/metabase/issues/44946))

**数据库**

- 修复 Mongo 驱动在 CI 中产生大量重复日志的问题 ([#73514](https://github.com/metabase/metabase/issues/73514))
- 修复启用 partial_revokes 时 MySQL 可编辑表检查失败的问题 ([#73276](https://github.com/metabase/metabase/issues/73276))
- 修复 Datediff 无法正常工作的问题 ([#62148](https://github.com/metabase/metabase/issues/62148))
- 修复在 Metabase 中使用 Athena 时复杂正则表达式处理异常的问题 ([#33878](https://github.com/metabase/metabase/issues/33878))
- 修复 Metabase 为 Apache Hive 生成不受支持的含 ORDER BY 子句 SQL 的问题 ([#10973](https://github.com/metabase/metabase/issues/10973))

**嵌入**

- 修复 `useExistingSession` 身份验证错误指向错误文档页的问题 ([#74341](https://github.com/metabase/metabase/issues/74341))
- 修复站点 URL 配置有误时嵌入向导预览始终无法加载的问题 ([#74340](https://github.com/metabase/metabase/issues/74340))
- 修复将嵌入仪表板中的问题转换为 SQL 时缺少警告提示的问题 ([#74171](https://github.com/metabase/metabase/issues/74171))
- 修复 SDK 开发模式在渲染期间调用 setState 触发 React 警告日志的问题 ([#73943](https://github.com/metabase/metabase/issues/73943))

**运维**

- 修复登录请求日志未记录登录者身份的问题 ([#74017](https://github.com/metabase/metabase/issues/74017))
- 修复推送远程同步更改可能失败并提示“No remote-syncable content available”的问题 ([#73880](https://github.com/metabase/metabase/issues/73880))

**内容组织**

- 修复“浏览数据库”页面中表工具提示溢出的问题 ([#74433](https://github.com/metabase/metabase/issues/74433))
- 修复从回收站还原文档无效的问题 ([#74243](https://github.com/metabase/metabase/issues/74243))
- 修复搜索并点击“查看并筛选结果”后无法修改搜索词的问题 ([#71248](https://github.com/metabase/metabase/issues/71248))
- 修复 CSV 数值识别存在异常的问题 ([#57145](https://github.com/metabase/metabase/issues/57145))
- 修复关闭侧栏时集合不显示面包屑导航的问题 ([#46512](https://github.com/metabase/metabase/issues/46512))
- 修复还原卡片或仪表板失败时前端未显示错误信息的问题 ([#45070](https://github.com/metabase/metabase/issues/45070))
- 修复点击事件弹窗中溢出菜单外部区域时未能关闭菜单的问题 ([#41617](https://github.com/metabase/metabase/issues/41617))

**查询**

- 修复点击“持久化模型数据”开关后状态未更新的问题 ([#74449](https://github.com/metabase/metabase/issues/74449))
- 修复 SQL 编辑器自动补全建议对比度偏低的问题 ([#74313](https://github.com/metabase/metabase/issues/74313))
- Oracle：修复应用多个“包含”筛选器时，“此问题的 SQL”输出错误 SQL 的问题 ([#74086](https://github.com/metabase/metabase/issues/74086))
- 修复 Prometheus 未记录 SQL 解析超时的问题 ([#73180](https://github.com/metabase/metabase/issues/73180))
- 修复透视表下钻错误筛选上一个日期区间的问题 ([#71147](https://github.com/metabase/metabase/issues/71147))
- 修复对模型列汇总时未遵循其格式元数据的问题 ([#68692](https://github.com/metabase/metabase/issues/68692))
- 修复网格地图放大功能失效的问题 ([#46916](https://github.com/metabase/metabase/issues/46916))

**报表**

- 修复筛选器下拉框中出现两条垂直滚动条的问题 ([#74394](https://github.com/metabase/metabase/issues/74394))
- 修复在 master 分支渲染仪表板卡片时，浏览器控制台充斥“Error getting setting graph.tooltip_columns”类型错误的问题 ([#74132](https://github.com/metabase/metabase/issues/74132))
- 修复堆叠系列的时间线事件工具提示失效的问题 ([#74005](https://github.com/metabase/metabase/issues/74005))
- 修复“移动筛选器”下拉框中选中项文字颜色错误的问题 ([#73932](https://github.com/metabase/metabase/issues/73932))
- [0.56.6] 修复柱状图忽略“更新仪表板筛选器”点击行为、转而触发跨筛选器下钻的问题 ([#73448](https://github.com/metabase/metabase/issues/73448))
- 修复桑基图点击筛选器无法映射到来源、目标和值以外的列的问题 ([#72932](https://github.com/metabase/metabase/issues/72932))
- 修复替换数据源后未更新参数值来源 card_id 的问题 ([#72280](https://github.com/metabase/metabase/issues/72280))
- 修复部分散点图中框选筛选功能失效的问题 ([#71073](https://github.com/metabase/metabase/issues/71073))
- 修复 MySQL 表含 DATE 列时可编辑表无法添加新行的问题 ([#70647](https://github.com/metabase/metabase/issues/70647))

**可视化**

- 修复仪表板中表格卡片底部圆角显示异常的问题 ([#74639](https://github.com/metabase/metabase/issues/74639))
- 修复 Y 轴设置“格式”区域出现多余滚动条的问题 ([#74530](https://github.com/metabase/metabase/issues/74530))
- 修复按一天中的小时透视时表头包含当前日期的问题 ([#74525](https://github.com/metabase/metabase/issues/74525))
- 修复在 Cursor 中使用 MCP Apps 时图片无法加载的问题 ([#74493](https://github.com/metabase/metabase/issues/74493))
- 修复浅色模式下事件工具提示文字呈深色的问题 ([#73664](https://github.com/metabase/metabase/issues/73664))
- 修复瀑布图总计柱工具提示显示转换后数值的问题 ([#72696](https://github.com/metabase/metabase/issues/72696))
- 修复趋势卡片中主数值旁下标文字被截断的问题 ([#72443](https://github.com/metabase/metabase/issues/72443))
- 修复同时含折线与柱形的堆叠柱状图中，横轴零值与柱标签重叠的问题 ([#71396](https://github.com/metabase/metabase/issues/71396))
- 修复启用自定义行数上限后所填数值被重置的问题 ([#71276](https://github.com/metabase/metabase/issues/71276))
- 修复按系列拆分的条形图显示错误格式的问题 ([#70230](https://github.com/metabase/metabase/issues/70230))
- 修复数值以链接形式显示时未应用正确格式的问题 ([#56876](https://github.com/metabase/metabase/issues/56876))
- 修复更新透视表可视化数据时出现显示异常的问题 ([#56235](https://github.com/metabase/metabase/issues/56235))

**其他**

<details>
<summary>查看其他错误修复</summary>

- 修复无法在 Claude Web 或 Claude Code 中使用 MCP 的问题 ([#75084](https://github.com/metabase/metabase/issues/75084))
- MCP：修复 AI Agent 为 create_dashboard 响应编造链接的问题 ([#74385](https://github.com/metabase/metabase/issues/74385))
- 修复从 60 升级到 61 测试版再次失败的问题 ([#74124](https://github.com/metabase/metabase/issues/74124))
- 修复统计查询构建器需要点击两次“数据”的问题 ([#74115](https://github.com/metabase/metabase/issues/74115))
- 修复在命令面板搜索静态操作时首批结果延迟 500 毫秒才出现的问题 ([#73856](https://github.com/metabase/metabase/issues/73856))
- 修复修订历史中显示 `null` 而未显示集合 ID 的问题 ([#73681](https://github.com/metabase/metabase/issues/73681))
- 修复通用 Select 组件不支持键入时匹配选项的问题 ([#73546](https://github.com/metabase/metabase/issues/73546))
- 修复使用扩展拉丁字母的语言备用字体显示效果不佳的问题 ([#73544](https://github.com/metabase/metabase/issues/73544))
- 修复设置为“自定义”时调度器组件可能错位的问题 ([#73343](https://github.com/metabase/metabase/issues/73343))
- 修复 Python 转换界面中组件相互重叠的问题 ([#73290](https://github.com/metabase/metabase/issues/73290))
- 修复编辑已保存的问题时出现累计布局偏移（CLS）的问题 ([#72599](https://github.com/metabase/metabase/issues/72599))
- 修复切换数据库会清除正在编写的内联 SQL 提示词的问题 ([#72372](https://github.com/metabase/metabase/issues/72372))
- 修复保存转换弹窗打开时未保存更改警告失效的问题 ([#68355](https://github.com/metabase/metabase/issues/68355))
- 修复“删除订阅”确认弹窗翻译不完整的问题 ([#59667](https://github.com/metabase/metabase/issues/59667))
- 修复问题设置弹窗破坏导航的问题 ([#53826](https://github.com/metabase/metabase/issues/53826))

</details>
