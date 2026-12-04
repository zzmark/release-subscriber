# Metabase 59.x

- [官方更新日志](https://www.metabase.com/changelog/59)
- [版本支持周期](https://www.metabase.com/version-support)
- 首发日期：`2026-02-12`｜停止支持（EOL）：`2026-09-01`
- 整合版本（共 21 个公开版本，另含 1 个私有安全修复区间 `59.20–59.28`，按版本号降序排列）：`59.31`、`59.30`、`59.29`、`59.20–59.28`、`59.19`、`59.18`、`59.17`、`59.16`、`59.15`、`59.14`、`59.12`、`59.11`、`59.10`、`59.9`、`59.8`、`59.7`、`59.6`、`59.5`、`59.4`、`59.3`、`59.2`、`59.1`

## Metabase 59.31

[官方更新日志](https://www.metabase.com/changelog/59#metabase-5931)

### 升级 | 59.31

#### Metabase 开源版 | 59.31

- Docker 镜像： [`metabase/metabase:v0.59.31.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.59.31.x/metabase.jar)

#### Metabase 商业版 | 59.31

- Docker 镜像： [`metabase/metabase-enterprise:v1.59.31.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.59.31.x/metabase.jar)

### 改进 | 59.31

#### 管理

- Metabase 现会在启动时自动加密静态加密数据库列中仍为明文的值 [#81498](https://github.com/metabase/metabase/pull/81498)
- 订阅和告警收件人信息现已加密，且发送时强制校验邮箱允许名单以提升安全性 [#81227](https://github.com/metabase/metabase/pull/81227)
- 拒绝与驱动默认角色哨兵值相同的模拟角色 [#80616](https://github.com/metabase/metabase/pull/80616)
- 通过 API 创建原生查询数据操作（Action）需要原生查询权限 [#80612](https://github.com/metabase/metabase/pull/80612)

#### 数据库

- 当所有目标 Schema 均已明确指定名称时，在服务端执行筛选以提升性能 [#81250](https://github.com/metabase/metabase/pull/81250)

#### 嵌入

- 通过 Embedding SDK 嵌入时，SAML 登录弹窗现可正常工作 [#80479](https://github.com/metabase/metabase/pull/80479)

#### 运维

- 性能分析包现包含完整的日志输出，便于排查问题 [#80848](https://github.com/metabase/metabase/pull/80848)

#### 查询

- 减少加载数据时不必要的服务器往返请求，提升加载性能 [#80958](https://github.com/metabase/metabase/pull/80958)

### 错误修复 | 59.31

#### 管理

- 修复序列化导出时指定的集合 ID 不存在却未显示清晰可操作错误信息的问题 [#80809](https://github.com/metabase/metabase/pull/80809)
- 修复应用数据库已有数据时 Metabase 在启动时自动加密的问题，改为使用新增的 `enable-encryption` 命令启用加密 [#81237](https://github.com/metabase/metabase/pull/81237)
- 修复拥有表级权限的非管理员用户调用数据库元数据端点失败的问题 [#81397](https://github.com/metabase/metabase/pull/81397)
- 修复 Slack 问题报告 API 未遵循 bug-reporting 功能开关且未将报告正确归属于已认证用户的问题 [#80467](https://github.com/metabase/metabase/pull/80467)
- 修复还原表或模型修订时的权限检查，确保按恢复后定义所指向的表进行验证 [#80553](https://github.com/metabase/metabase/pull/80553)
- 修复通用 OIDC 登录未要求 `email_verified` 声明的问题，防止通过未验证邮箱接管账号 [#80269](https://github.com/metabase/metabase/pull/80269)
- 修复 JWT SSO 组同步可能因特制组名声明导致任意 SQL 执行的安全漏洞 [#80615](https://github.com/metabase/metabase/pull/80615)

#### 数据库

- 修复 Postgres 中使用当前时间的筛选器未能按转换后的时区正确编译的问题 [#80155](https://github.com/metabase/metabase/issues/80155)
- 修复 ClickHouse 查询未应用报表时区导致日期筛选器偏差的问题 [#79671](https://github.com/metabase/metabase/issues/79671)

#### 嵌入

- 修复公开与嵌入端点过度暴露 `param_fields` 的安全问题，现仅针对公开的 Field 列和已启用参数返回该字段 [#81383](https://github.com/metabase/metabase/pull/81383)
- 修复嵌入式 SSO 登录期间未验证 SAML 弹窗消息来源的安全问题 [#80494](https://github.com/metabase/metabase/pull/80494)

#### 内容组织

- 修复 `PUT /api/notification/:id` 错误地删除并重建通知、导致请求体省略 id 时返回 404 的问题 [#79821](https://github.com/metabase/metabase/pull/79821)

#### 报表

- 修复通知邮件中参数与标题文本未正确转义的问题 [#80055](https://github.com/metabase/metabase/pull/80055)
- 修复邮件通知中仪表板标题卡片允许插入不安全链接或脚本的安全漏洞 [#80597](https://github.com/metabase/metabase/pull/80597)

## Metabase v59.30

[官方更新日志](https://www.metabase.com/changelog/59#metabase-v5930)

### 升级 | 59.30

#### Metabase 开源版 | 59.30

- Docker 镜像： [`metabase/metabase:v0.59.30.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.59.30.x/metabase.jar)

#### Metabase 商业版 | 59.30

- Docker 镜像： [`metabase/metabase-enterprise:v1.59.30.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.59.30.x/metabase.jar)

### 改进 | 59.30

#### 管理

- 拒绝与驱动默认角色哨兵值相同的模拟角色 [#80616](https://github.com/metabase/metabase/pull/80616)
- 通过 API 创建原生查询数据操作（Action）需要原生查询权限 [#80612](https://github.com/metabase/metabase/pull/80612)
- 新增使用服务端密钥对会话密钥进行签名的设置 [#80046](https://github.com/metabase/metabase/pull/80046)
- 为测试订阅的端点增加额外的权限检查 [#80136](https://github.com/metabase/metabase/pull/80136)
- 发送通知和使用内联渠道需要写入权限 [#80069](https://github.com/metabase/metabase/pull/80069)

#### 嵌入

- 嵌入功能现支持指定多个备用字体，而不仅限于单个字体 [#80442](https://github.com/metabase/metabase/pull/80442)

#### 内容组织

- 为评论和提及增加访问权限与可见性检查 [#80142](https://github.com/metabase/metabase/pull/80142)

### 错误修复 | 59.30

#### 数据库

- 修复保存查询执行信息时出错、字符串值被误按标识符引用的问题 [#74468](https://github.com/metabase/metabase/issues/74468)

#### 查询

- 修复查询超时后返回不明确错误“query_processor.middleware.cache Error processing query: Assert failed: (some? %)”的问题 [#66655](https://github.com/metabase/metabase/issues/66655)
- 修复移除默认行数限制后 Mongo 原生查询预览侧栏异常的问题 [#80395](https://github.com/metabase/metabase/pull/80395)

## Metabase 59.29

[官方更新日志](https://www.metabase.com/changelog/59#metabase-5929)

### 升级 | 59.29

#### Metabase 开源版 | 59.29

- Docker 镜像： [`metabase/metabase:v0.59.29.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.59.29.x/metabase.jar)

#### Metabase 商业版 | 59.29

- Docker 镜像： [`metabase/metabase-enterprise:v1.59.29.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.59.29.x/metabase.jar)

### 发布说明 | 59.29

本版本重点加强 Metabase 的安全性。其中许多改动已包含在此前仅以 JAR 和 Docker 镜像发布的小版本中。

部分安全措施要求我们对 Metabase 引入破坏性变更。

**破坏性变更**包括：

- 不再支持以未记入文档的方式调用 Metabase API，也不再支持前端并非严格需要的调用方式
  - 一项较显著的 API 变更是，`/api/card/{card-id}/query/{export-format}` 端点现在要求 `parameters` 数组内每个参数都有非空的 `id`。可从卡片的参数数组条目获取该 ID：`GET /api/card/{card-id}` 返回的 parameters 数组中，每个条目均包含 id（UUID）、slug 和 target，可将筛选器名称映射到 ID 后重复使用。
- 用户现在必须对问题所依赖的一切内容拥有集合“查看”权限，涵盖整条依赖链上的模型、指标及其他问题。
  - 如果链上任一依赖项所在的集合未授予该用户查看权限，卡片将返回权限错误，并指明其无权访问的项目。
- 序列化导出不再包含数据库密钥；导入功能仍然可用。

### 其他改进 | 59.29

- 改进安全公告受影响版本范围的显示 [#78649](https://github.com/metabase/metabase/pull/78649)
- 新增 `warehouse-allowed-hosts` 设置，用于控制 Metabase 允许连接的网络 [#79181](https://github.com/metabase/metabase/pull/79181)

### 错误修复 | 59.29

#### 管理

- 修复 v1.58 对 SC-2026-015 发出误报通知的问题 [#79404](https://github.com/metabase/metabase/issues/79404)
- 修复 JWT SSO 配合多租户使用时，携带现有租户有效 `@tenant` 的 JWT 间歇性创建非租户（内部）用户的问题 [#78413](https://github.com/metabase/metabase/issues/78413)

#### 数据库

- 修复启用多目录的大规模 Databricks 部署中，因 IN 元组比较拖慢字段同步导致每个 Schema 耗时约 3.5 分钟的问题 [#79504](https://github.com/metabase/metabase/issues/79504)
- 修复“Ambiguous URI path separator”错误 [#59984](https://github.com/metabase/metabase/issues/59984)

#### 嵌入

- 修复嵌入式应用中无法将内容复制到剪贴板的问题 [#80067](https://github.com/metabase/metabase/issues/80067)
- Embedding SDK：修复在仪表板中调整表格列宽导致卡片崩溃并提示“Maximum update depth exceeded”（ResizeObserver 与 setState 循环）的问题 [#78557](https://github.com/metabase/metabase/issues/78557)

#### 运维

- 修复 `GET /api/collection` 端点的性能瓶颈问题 [#79073](https://github.com/metabase/metabase/pull/79073)

#### 查询

- SQL Server：修复报表时区非 UTC 时，在 `datetimeoffset` 列上使用“今天”（相对日期）筛选器返回错误行的问题 [#78612](https://github.com/metabase/metabase/issues/78612)
- 修复 Customer RCLS 权限组的用户无法使用指标的问题 [#76044](https://github.com/metabase/metabase/issues/76044)

## Metabase 59.20 - Metabase 59.28

[官方更新日志](https://www.metabase.com/changelog/59#metabase-5920---metabase-5928)

Metabase 59.20–59.28 为专注加强 Metabase 安全性的私有版本。59.20–59.28 中的所有改动均已合并至公开版本 Metabase 59.29。

## Metabase 59.19

[官方更新日志](https://www.metabase.com/changelog/59#metabase-5919)

### 升级 | 59.19

#### Metabase 开源版 | 59.19

- Docker 镜像： [`metabase/metabase:v0.59.19.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.59.19.x/metabase.jar)

#### Metabase 商业版 | 59.19

- Docker 镜像： [`metabase/metabase-enterprise:v1.59.19.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.59.19.x/metabase.jar)

### 错误修复 | 59.19

- 修复 v1.62.5 阻止更新包含属于其他仪表板内部问题的卡片所在仪表板的问题 ([#78131](https://github.com/metabase/metabase/issues/78131))
- 修复启用数据库路由时访客嵌入筛选器下拉框无法正常工作的问题 ([#78224](https://github.com/metabase/metabase/issues/78224))

## Metabase 59.18

[官方更新日志](https://www.metabase.com/changelog/59#metabase-5918)

### 升级 | 59.18

#### Metabase 开源版 | 59.18

- Docker 镜像： [`metabase/metabase:v0.59.18.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.59.18.x/metabase.jar)

#### Metabase 商业版 | 59.18

- Docker 镜像： [`metabase/metabase-enterprise:v1.59.18.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.59.18.x/metabase.jar)

### 改进 | 59.18

- 修复 ClickHouse 上的增量转换 ([#77921](https://github.com/metabase/metabase/issues/77921))
- 根据能力优先级确定默认搜索引擎 ([#77418](https://github.com/metabase/metabase/issues/77418))

### 错误修复 | 59.18

**其他**

- 修复原生转换编辑器在使用变量时崩溃的问题 ([#78037](https://github.com/metabase/metabase/issues/78037))

## Metabase 59.17

[官方更新日志](https://www.metabase.com/changelog/59#metabase-5917)

### 升级 | 59.17

#### Metabase 开源版 | 59.17

- Docker 镜像： [`metabase/metabase:v0.59.17.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.59.17.x/metabase.jar)

#### Metabase 商业版 | 59.17

- Docker 镜像： [`metabase/metabase-enterprise:v1.59.17.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.59.17.x/metabase.jar)

## Metabase 59.16

[官方更新日志](https://www.metabase.com/changelog/59#metabase-5916)

### 升级 | 59.16

#### Metabase 开源版 | 59.16

- Docker 镜像： [`metabase/metabase:v0.59.16.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.59.16.x/metabase.jar)

#### Metabase 商业版 | 59.16

- Docker 镜像： [`metabase/metabase-enterprise:v1.59.16.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.59.16.x/metabase.jar)

### 错误修复 | 59.16

**嵌入**

- Embedding SDK：修复 Metabot 打开 SQL 编辑器时 `MetabotQuestion` 间歇性不显示 SQL 编辑器、仅显示结果窗口的问题 ([#76702](https://github.com/metabase/metabase/issues/76702))

## Metabase 59.15

[官方更新日志](https://www.metabase.com/changelog/59#metabase-5915)

### 升级 | 59.15

#### Metabase 开源版 | 59.15

- Docker 镜像： [`metabase/metabase:v0.59.15.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.59.15.x/metabase.jar)

#### Metabase 商业版 | 59.15

- Docker 镜像： [`metabase/metabase-enterprise:v1.59.15.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.59.15.x/metabase.jar)

### 改进 | 59.15

- 修复应用数据库重建索引将写入错误导向线上索引的问题 ([#76199](https://github.com/metabase/metabase/issues/76199))

### 错误修复 | 59.15

**查询**

- 修复按星期几分组的日期列中使用 COALESCE 时隐藏空值的问题 ([#76107](https://github.com/metabase/metabase/issues/76107))
- 修复嵌套查询中按小于天的粒度分组的 TIME 列被强制转换为 `timestamp` 并在 Postgres 上执行失败的问题 ([#75193](https://github.com/metabase/metabase/issues/75193))
- 修复聚合后仪表板下钻遗漏问题筛选器（仅表格图表生效）的问题 ([#75089](https://github.com/metabase/metabase/issues/75089))

**其他**

- 修复下载诊断信息时始终未包含仪表板定义的问题 ([#75602](https://github.com/metabase/metabase/issues/75602))

## Metabase 59.14

[官方更新日志](https://www.metabase.com/changelog/59#metabase-5914)

### 升级 | 59.14

#### Metabase 开源版 | 59.14

- Docker 镜像： [`metabase/metabase:v0.59.14.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.59.14.x/metabase.jar)

#### Metabase 商业版 | 59.14

- Docker 镜像： [`metabase/metabase-enterprise:v1.59.14.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.59.14.x/metabase.jar)

### 改进 | 59.14

- 进一步改进 HTTPS 检测逻辑 ([#75531](https://github.com/metabase/metabase/issues/75531))

## Metabase 59.12

[官方更新日志](https://www.metabase.com/changelog/59#metabase-5912)

### 升级 | 59.12

#### Metabase 开源版 | 59.12

- Docker 镜像： [`metabase/metabase:v0.59.12.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.59.12.x/metabase.jar)

#### Metabase 商业版 | 59.12

- Docker 镜像： [`metabase/metabase-enterprise:v1.59.12.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.59.12.x/metabase.jar)

### 改进 | 59.12

- 避免无效字符阻止应用数据库重建索引完成 ([#73759](https://github.com/metabase/metabase/issues/73759))

### 错误修复 | 59.12

**管理**

- 修复无法覆盖 c3p0 应用数据库连接池设置及不支持动态数据库凭据（AWS RDS IAM 身份验证）的问题 ([#72705](https://github.com/metabase/metabase/issues/72705))
- 修复带变量的原生问题显示通用服务器错误而非语法错误的问题 ([#71637](https://github.com/metabase/metabase/issues/71637))

**查询**

- 修复问题出在查询处理器（或其他组件）时错误显示“服务器故障”界面的问题 ([#71558](https://github.com/metabase/metabase/issues/71558))

## Metabase 59.11

[官方更新日志](https://www.metabase.com/changelog/59#metabase-5911)

### 升级 | 59.11

#### Metabase 开源版 | 59.11

- Docker 镜像： [`metabase/metabase:v0.59.11.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.59.11.x/metabase.jar)

#### Metabase 商业版 | 59.11

- Docker 镜像： [`metabase/metabase-enterprise:v1.59.11.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.59.11.x/metabase.jar)

### 改进 | 59.11

- 允许自定义数据操作（Action）使用身份模拟执行写入操作 ([#73580](https://github.com/metabase/metabase/issues/73580))
- 确保 Snowflake 驱动阻止 GET 和 PUT 命令 ([#73578](https://github.com/metabase/metabase/issues/73578))

### 错误修复 | 59.11

**数据库**

- 修复升级至 v0.60.3.8 后 MySQL 数据库设置失效的问题 ([#73804](https://github.com/metabase/metabase/issues/73804))

**查询**

- 修复仪表板上散点图下钻遗漏分类分组筛选器的回归问题 ([#73803](https://github.com/metabase/metabase/issues/73803))

## Metabase 59.10

[官方更新日志](https://www.metabase.com/changelog/59#metabase-5910)

### 升级 | 59.10

#### Metabase 开源版 | 59.10

- Docker 镜像： [`metabase/metabase:v0.59.10.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.59.10.x/metabase.jar)

#### Metabase 商业版 | 59.10

- Docker 镜像： [`metabase/metabase-enterprise:v1.59.10.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.59.10.x/metabase.jar)

### 改进 | 59.10

- 检查 MySQL 连接参数中是否存在不安全选项 ([#73510](https://github.com/metabase/metabase/issues/73510))
- 在 SET ROLE 语句中转义标识符里的引号 ([#73248](https://github.com/metabase/metabase/issues/73248))
- 修复：云端迁移出错时应允许重启 ([#73231](https://github.com/metabase/metabase/issues/73231))

### 错误修复 | 59.10

**数据库**

- 修复数据库名称包含逗号时 ClickHouse 连接失败的问题 ([#73175](https://github.com/metabase/metabase/issues/73175))

**查询**

- 修复两次汇总后进行第二次下钻时日期筛选器错误的问题 ([#72937](https://github.com/metabase/metabase/issues/72937))
- 修复模型与 JSON 展开场景下按展开字段分组失败并提示缺少 FROM 子句错误的问题 ([#70445](https://github.com/metabase/metabase/issues/70445))

## Metabase 59.9

[官方更新日志](https://www.metabase.com/changelog/59#metabase-599)

### 升级 | 59.9

#### Metabase 开源版 | 59.9

- Docker 镜像： [`metabase/metabase:v0.59.9.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.59.9.x/metabase.jar)

#### Metabase 商业版 | 59.9

- Docker 镜像： [`metabase/metabase-enterprise:v1.59.9.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.59.9.x/metabase.jar)

### 改进 | 59.9

- 在数据库同步期间保持应用数据库事务 ([#73246](https://github.com/metabase/metabase/issues/73246))
- 物化 describe-fields 结果值，不再使 Postgres 连接保持打开状态 ([#73121](https://github.com/metabase/metabase/issues/73121))
- 修复“管理 > 人员”分页中的竞态条件 ([#72888](https://github.com/metabase/metabase/issues/72888))

### 错误修复 | 59.9

**查询**

- 修复按特定顺序关联模型时编译出错误查询的问题 ([#73198](https://github.com/metabase/metabase/issues/73198))
- 修复运行查询时出现“Encountered unexpected token:`<eof>`”错误并导致页面崩溃的问题 ([#72858](https://github.com/metabase/metabase/issues/72858))
- 修复语句取消失败的问题 ([#72428](https://github.com/metabase/metabase/issues/72428))

## Metabase 59.8

[官方更新日志](https://www.metabase.com/changelog/59#metabase-598)

### 升级 | 59.8

#### Metabase 开源版 | 59.8

- Docker 镜像： [`metabase/metabase:v0.59.8.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.59.8.x/metabase.jar)

#### Metabase 商业版 | 59.8

- Docker 镜像： [`metabase/metabase-enterprise:v1.59.8.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.59.8.x/metabase.jar)

### 改进 | 59.8

- 新增安全中心，用于向管理员通知安全问题 ([#72346](https://github.com/metabase/metabase/issues/72346)) ([#72687](https://github.com/metabase/metabase/issues/72687))
- 添加 Astral 的安装支持 ([#72645](https://github.com/metabase/metabase/issues/72645))

### 错误修复 | 59.8

**管理**

- 修复示例数据库字段的 effective_type 为 null 的问题 ([#72282](https://github.com/metabase/metabase/issues/72282))

**数据库**

- 修复在 Athena/Trino/Presto 中从嵌套问题选择名为“source”的列时查询出错的问题 ([#70224](https://github.com/metabase/metabase/issues/70224))

**运维**

- 修复上报失败导致应用数据库事务中止、进而掩盖远程同步加载错误的问题 ([#72724](https://github.com/metabase/metabase/issues/72724))
- 修复远程同步从测试分支切回时失败的问题 ([#72284](https://github.com/metabase/metabase/issues/72284))

**查询**

- 修复 MB_UNAGGREGATED_QUERY_ROW_LIMIT 超过新的透视表行数上限时，透视表返回 500 错误的问题 ([#72157](https://github.com/metabase/metabase/issues/72157))

## Metabase 59.7

[官方更新日志](https://www.metabase.com/changelog/59#metabase-597)

### 升级 | 59.7

#### Metabase 开源版 | 59.7

- Docker 镜像： [`metabase/metabase:v0.59.7.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.59.7.x/metabase.jar)

#### Metabase 商业版 | 59.7

- Docker 镜像： [`metabase/metabase-enterprise:v1.59.7.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.59.7.x/metabase.jar)

### 改进 | 59.7

**其他**

- 为 Helping Hand 支持用户授予管理员访问权限 ([#72478](https://github.com/metabase/metabase/issues/72478))
- 修复公开仪表板数据操作（Action）端点中的校验逻辑 ([#72088](https://github.com/metabase/metabase/issues/72088))

### 错误修复 | 59.7

**数据库**

- 修复 v0.59.6.4 中 Athena 数据源出错的问题 ([#72532](https://github.com/metabase/metabase/issues/72532))

**查询**

- 修复 Datetimediff 返回错误结果的问题 ([#71551](https://github.com/metabase/metabase/issues/71551))
- 修复 v57 中嵌套查询丢失字段元数据导致时间列类型转换破坏查询的问题 ([#68065](https://github.com/metabase/metabase/issues/68065))
- 修复 SQL 编辑器中执行单次替换后“查找和替换”面板自动关闭的问题 ([#67716](https://github.com/metabase/metabase/issues/67716))

**其他**

- 修复订阅停止发送附件的问题 ([#71696](https://github.com/metabase/metabase/issues/71696))

## Metabase 59.6

[官方更新日志](https://www.metabase.com/changelog/59#metabase-596)

### 升级 | 59.6

#### Metabase 开源版 | 59.6

- Docker 镜像： [`metabase/metabase:v0.59.6.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.59.6.x/metabase.jar)

#### Metabase 商业版 | 59.6

- Docker 镜像： [`metabase/metabase-enterprise:v1.59.6.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.59.6.x/metabase.jar)

### 改进 | 59.6

- 修复已停用用户的支持访问授权密码重置失败的问题 ([#71598](https://github.com/metabase/metabase/issues/71598))

### 错误修复 | 59.6

- 修复通过 SQL 在包含数值转日期时间列的表上应用行级与列级安全时显示错误数值的问题 ([#69867](https://github.com/metabase/metabase/issues/69867))
- 修复模型元数据更改对聚合指标不生效的问题 ([#26755](https://github.com/metabase/metabase/issues/26755))
- 修复模型定义中包含关联（Join）时无法更新聚合列的模型元数据的问题 ([#71481](https://github.com/metabase/metabase/issues/71481))

## Metabase 59.5

[官方更新日志](https://www.metabase.com/changelog/59#metabase-595)

### 升级 | 59.5

#### Metabase 开源版 | 59.5

- Docker 镜像： [`metabase/metabase:v0.59.5.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.59.5.x/metabase.jar)

#### Metabase 商业版 | 59.5

- Docker 镜像： [`metabase/metabase-enterprise:v1.59.5.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.59.5.x/metabase.jar)

### 改进 | 59.5

- 只读模式下，在 Data Studio Library 空状态页面隐藏“新建指标”和“发布表”操作 ([#71112](https://github.com/metabase/metabase/issues/71112))

### 错误修复 | 59.5

**管理**

- 修复 1.59.2.6 加载分析数据时因栈溢出导致启动失败的问题 ([#70952](https://github.com/metabase/metabase/issues/70952))

**数据库**

- 修复升级至 v59 期间大型 metabase_table 执行迁移失败的问题 ([#70972](https://github.com/metabase/metabase/issues/70972))
- 修复在 Redshift 集群上运行包含自关联的问题时抛出错误的问题 ([#27887](https://github.com/metabase/metabase/issues/27887))

**嵌入**

- 修复在保留透视结构的情况下，下载通过 SDK 创建的透视表得到空白 CSV 文件的问题 ([#70757](https://github.com/metabase/metabase/issues/70757))
- 修复全宽仪表板嵌入因滚动条显示与隐藏循环而产生画面抖动的问题 ([#70704](https://github.com/metabase/metabase/issues/70704))

**查询**

- 修复在查询编辑器中对显示名称与数据库表名相同的表执行自关联时生成无效 SQL 的问题 ([#71231](https://github.com/metabase/metabase/issues/71231))
- 修复对包含展开 JSON 列的表执行自关联时因关联别名重复而失败的问题 ([#70438](https://github.com/metabase/metabase/issues/70438))
- 修复变量位于代码片段内时原生筛选器控件排序不可靠的问题 ([#69160](https://github.com/metabase/metabase/issues/69160))
- 修复因 BigQuery 对时间类型要求更严格导致增量转换在 BigQuery 上失败的问题 ([#71291](https://github.com/metabase/metabase/issues/71291))

**可视化**

- 修复透视表可能显示错误数值的问题 ([#70963](https://github.com/metabase/metabase/issues/70963))
- 修复 Redshift 中带 offset 表达式的透视表按两列分组时失败的问题 ([#70888](https://github.com/metabase/metabase/issues/70888))
- 修复“详情”可视化内容被挤压到左侧的问题 ([#70028](https://github.com/metabase/metabase/issues/70028))
- 修复鼠标悬停在散点图数据点上触发重新渲染的问题 ([#60654](https://github.com/metabase/metabase/issues/60654))

### 已修复 | 59.5

已确认在先前版本中修复的问题。

### 底层改进 | 59.5

**嵌入**

- 修复一处 Loki 不稳定测试 ([#71225](https://github.com/metabase/metabase/issues/71225))

**其他**

- 在 Loki 压力测试工作流中使用环境变量间接引用 ([#71349](https://github.com/metabase/metabase/issues/71349))
- 恢复并合并 PR #67694：在 db-operations-test 中禁用 sync_schema 副作用 ([#71201](https://github.com/metabase/metabase/issues/71201))
- 使用官方镜像 ([#71121](https://github.com/metabase/metabase/issues/71121))
- 删除 Claude 错误修复工作流 ([#70993](https://github.com/metabase/metabase/issues/70993))

## Metabase 59.4

[官方更新日志](https://www.metabase.com/changelog/59#metabase-594)

### 升级 | 59.4

#### Metabase 开源版 | 59.4

- Docker 镜像： [`metabase/metabase:v0.59.4.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.59.4.x/metabase.jar)

#### Metabase 商业版 | 59.4

- Docker 镜像： [`metabase/metabase-enterprise:v1.59.4.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.59.4.x/metabase.jar)

### 改进 | 59.4

- 在序列化导入期间清理数据库详情 ([#71311](https://github.com/metabase/metabase/issues/71311)) ([#71320](https://github.com/metabase/metabase/issues/71320))
- 列出增量转换的依赖项 ([#71316](https://github.com/metabase/metabase/issues/71316))
- 为评论通知邮件启用服务端渲染 ([#70938](https://github.com/metabase/metabase/issues/70938))

### 错误修复 | 59.4

**管理**

- 修复 v59 中配置了大量权限时搜索端点性能退化的问题 ([#70962](https://github.com/metabase/metabase/issues/70962))

**数据库**

- 修复表达式编辑器在 Snowflake VARIANT 列上使用 contains() 时提示“类型不兼容”的问题 ([#70221](https://github.com/metabase/metabase/issues/70221))

**嵌入**

- 修复静态/访客嵌入未翻译系列自定义工具提示的问题 ([#70434](https://github.com/metabase/metabase/issues/70434))

**运维**

- 修复请求取消后序列化任务未停止的问题 ([#46727](https://github.com/metabase/metabase/issues/46727))

**可视化**

- 修复“新建事件时间线”菜单中的图标下拉列表不显示图标的问题 ([#70766](https://github.com/metabase/metabase/issues/70766))
- 修复气泡大小输入框清空后仍保留原值的问题 ([#70709](https://github.com/metabase/metabase/issues/70709))

## Metabase 59.3

[官方更新日志](https://www.metabase.com/changelog/59#metabase-593)

### 升级 | 59.3

#### Metabase 开源版 | 59.3

- Docker 镜像： [`metabase/metabase:v0.59.3.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.59.3.x/metabase.jar)

#### Metabase 商业版 | 59.3

- Docker 镜像： [`metabase/metabase-enterprise:v1.59.3.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.59.3.x/metabase.jar)

### 破坏性变更 | 59.3

- 如果您正在使用**增量 SQL 转换**，需要将查询修改为使用表变量标签，否则这些转换将在 59.3 中停止工作。详见[在 SQL 增量转换中使用表标签](https://www.metabase.com/docs/latest/data-modeling/transforms/query#make-a-query-transform-incremental)。
  - 如果您未使用 SQL 转换，或者 SQL 转换并非增量模式，则不受影响。

### 改进 | 59.3

**管理**

- 当实例已存在名为“Data Analysts”的用户组时，为 Metabase 内置的数据分析师组使用其他名称 ([#70594](https://github.com/metabase/metabase/issues/70594))
- 当实例因付款问题处于只读模式时，向所有用户（而不仅是管理员）显示“只读”警告 ([#50593](https://github.com/metabase/metabase/issues/50593))
- 将 Athena 参数建议更新为使用 JDBC v3 驱动 ([#62689](https://github.com/metabase/metabase/issues/62689))

**Data Studio**

- 增量转换应使用表标签 ([#70573](https://github.com/metabase/metabase/issues/70573))
- 没有待运行的转换时不再执行转换作业 ([#70926](https://github.com/metabase/metabase/issues/70926))
- 为 Library 中的表和指标添加信息侧栏 ([#69673](https://github.com/metabase/metabase/issues/69673))

**查询**

- 支持为表变量指定别名行为 ([#70893](https://github.com/metabase/metabase/issues/70893))

**可视化**

- 修复 static-viz 中部分字符串的饼图颜色异常 ([#70640](https://github.com/metabase/metabase/issues/70640))
- 将基数最低的维度作为箱线图的默认维度 ([#70569](https://github.com/metabase/metabase/issues/70569))

**嵌入**

- 修复 SDK 问题标题的颜色闪烁 ([#70842](https://github.com/metabase/metabase/issues/70842))
- 修复 StepperWithCards 中按钮 DOM 嵌套异常 ([#70667](https://github.com/metabase/metabase/issues/70667))
- 修复嵌入筛选器弹窗中的多余项目 ([#70634](https://github.com/metabase/metabase/issues/70634))
- 嵌入功能的升级引导弹窗现可在云端打开 Data Studio 弹窗 ([#70565](https://github.com/metabase/metabase/issues/70565))

### 错误修复 | 59.3

**管理**

- 修复禁用内部 Metabot 后嵌入向导中 Metabot 组件消失的问题 ([#70818](https://github.com/metabase/metabase/issues/70818))
- 修复升级至 v0.59.1.6 后 /admin/people/groups 中大多数用户组消失的问题 ([#70629](https://github.com/metabase/metabase/issues/70629))
- 修复表元数据页面间歇性出现表名重叠的样式问题 ([#70093](https://github.com/metabase/metabase/issues/70093))
- 修复显示自定义主页仪表板前短暂闪现原始主页的问题 ([#69917](https://github.com/metabase/metabase/issues/69917))
- 修复本地化设置中的“货币”区域偶尔加载失败的问题 ([#69777](https://github.com/metabase/metabase/issues/69777))
- 修复管理面板中的密码生成器并非总能生成符合复杂度要求密码的问题 ([#68620](https://github.com/metabase/metabase/issues/68620))

**数据库**

- 修复新版 ClickHouse 驱动 v9.7.0 在启用“多数据库”时因无效 URL 导致连接中断（59.2 引入）的问题 ([#70798](https://github.com/metabase/metabase/issues/70798))
- 修复新版 ClickHouse 驱动 v9.7.0 在传入附加 JDBC 连接参数时连接中断的问题 ([#70777](https://github.com/metabase/metabase/issues/70777))
- 修复 v59 中端口留空时数据库连接失效的问题 ([#70696](https://github.com/metabase/metabase/issues/70696))
- 修复 ClickHouse 在已转换类型的时间戳字段上使用字段筛选器时生成无效 SQL 的问题 ([#70901](https://github.com/metabase/metabase/issues/70901))

**嵌入**

- 修复已翻译的访客/静态嵌入未翻译绑定到自定义列的筛选器已选选项的问题 ([#70433](https://github.com/metabase/metabase/issues/70433))

**报表**

- 修复等待问题加载完成后才允许搜索筛选器的问题 ([#70148](https://github.com/metabase/metabase/issues/70148))

**可视化**

- 修复从 56 升级后趋势可视化异常的问题 ([#70613](https://github.com/metabase/metabase/issues/70613))
- 修复透视表始终按天对日期时间分桶导致下钻失败的问题 ([#70358](https://github.com/metabase/metabase/issues/70358))
- 修复存在多个分组时饼图百分比不可见或难以辨认的问题 ([#68802](https://github.com/metabase/metabase/issues/68802))
- 修复原生 SQL 第一列为数值类型时通过邮件或 Slack 发送漏斗图出错的问题 ([#28568](https://github.com/metabase/metabase/issues/28568))

**其他**

- 修复部分 MBQL 查询未暴露损坏依赖项的问题 ([#69927](https://github.com/metabase/metabase/issues/69927))

### 已修复 | 59.3

已确认在先前版本中修复的问题。

### 底层改进 | 59.3

**其他**

- 减少 Embedding SDK 组件测试在内存中保留的测试数量 ([#70928](https://github.com/metabase/metabase/issues/70928))
- 为 rerun-workflows.yml 添加 403 错误处理 ([#70916](https://github.com/metabase/metabase/issues/70916))
- 为 Clojure 安装添加重试与校验和验证，并移除 continue-on-error ([#70700](https://github.com/metabase/metabase/issues/70700))

## Metabase 59.2

[官方更新日志](https://www.metabase.com/changelog/59#metabase-592)

### 升级 | 59.2

#### Metabase 开源版 | 59.2

- Docker 镜像： [`metabase/metabase:v0.59.2.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.59.2.x/metabase.jar)

#### Metabase 商业版 | 59.2

- Docker 镜像： [`metabase/metabase-enterprise:v1.59.2.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.59.2.x/metabase.jar)

### 破坏性变更

- ClickHouse：附加连接字符串选项必须以 `clickhouse_settings_` 为前缀，否则不会生效。详见 [ClickHouse 文档](https://www.metabase.com/docs/latest/databases/connections/clickhouse)。

### 改进 | 59.2

**转换**

- 移除转换变量中的多余设置 ([#70095](https://github.com/metabase/metabase/issues/70095))
- 将转换计量方式改为基于套餐层级的键 ([#70366](https://github.com/metabase/metabase/issues/70366))

**Metabot AI**

- 使 Metabot 能够接收转换错误 ([#70462](https://github.com/metabase/metabase/issues/70462))
- 为 Metabot 过滤掉非活动表 ([#70440](https://github.com/metabase/metabase/issues/70440))
- 改进 Metabot 中 `@` 提及菜单的外观 ([#69650](https://github.com/metabase/metabase/issues/69650))

**其他**

- 允许将 v58 中序列化的表加载到 v59 及更高版本 ([#70486](https://github.com/metabase/metabase/issues/70486))
- 在 SQL 编辑器中使用默认的 Metabot 对话配置 ([#70436](https://github.com/metabase/metabase/issues/70436))
- 修复 LeafletMap 中不完整的 URL 子串清理问题 ([#70428](https://github.com/metabase/metabase/issues/70428))
- 更新 jspdf 以修复安全漏洞 ([#70393](https://github.com/metabase/metabase/issues/70393))
- 在开源版的远程同步升级提示中不再调用商业版试用检查端点 ([#70349](https://github.com/metabase/metabase/issues/70349))

### 错误修复 | 59.2

**管理**

- 修复远程同步场景下无法在只读实例上更新仪表板缓存策略的问题 ([#70481](https://github.com/metabase/metabase/issues/70481))
- 修复模型使用带日期转换的关联字段且启用沙箱时，升级后模型中的哈希别名无法解析的问题 ([#70231](https://github.com/metabase/metabase/issues/70231))
- 修复订阅降级移除 SSO 功能后 SSO 用户被锁定的问题 ([#70171](https://github.com/metabase/metabase/issues/70171))
- 修复通过 CSV 上传到 Metabase Cloud Storage 创建的模型消失的问题 ([#69667](https://github.com/metabase/metabase/issues/69667))
- 修复有关语义搜索的无意义日志行 ([#70032](https://github.com/metabase/metabase/issues/70032))

**数据库**

- 修复 ClickHouse 无法正确读取 Nested 列的问题（将 ClickHouse JDBC 驱动升级至 0.9.6+） ([#70432](https://github.com/metabase/metabase/issues/70432))
- 修复 ClickHouse 驱动在 AWS Cloud ClickHouse 中错误地将表标记为非活动状态并截断带连字符的数据库名称（如 cs-backend-prod）的问题 ([#58691](https://github.com/metabase/metabase/issues/58691))

**嵌入**

- 修复 TopBar 无子元素时 StaticQuestion 布局出现空白区域的问题 ([#70391](https://github.com/metabase/metabase/issues/70391))
- 修复访客嵌入的表格可视化未撑满组件全宽（静态嵌入正常）的问题 ([#69831](https://github.com/metabase/metabase/issues/69831))

**查询**

- 修复模型自定义列为直接字段引用时出现空表达式键的问题 ([#70232](https://github.com/metabase/metabase/issues/70232))
- 修复带 offset 表达式的透视表在 Redshift 上因常量 PARTITION BY 失败的问题 ([#70088](https://github.com/metabase/metabase/issues/70088))
- 修复使用仪表板参数与问题筛选器（“排除日期”筛选器）的查询生成不一致 SQL 的问题 ([#68479](https://github.com/metabase/metabase/issues/68479))
- 修复模型自定义列名称在已保存的问题中无法持久化的问题 ([#65532](https://github.com/metabase/metabase/issues/65532))
- 修复在模型元数据中重命名的列在某些情况下未同步至下游问题的问题 ([#64490](https://github.com/metabase/metabase/issues/64490))
- 修复较小屏幕宽度下“筛选/汇总/编辑器”按钮不会折叠或换行的问题 ([#62784](https://github.com/metabase/metabase/issues/62784))

**可视化**

- 修复透视表渲染到仪表板时显示为空白卡片的问题 ([#70019](https://github.com/metabase/metabase/issues/70019))
- 修复应展示多个系列的饼图仅显示单个系列的问题 ([#52686](https://github.com/metabase/metabase/issues/52686))

**其他**

- 修复 v57 和 v58 中自托管 Pro 许可证被错误启用转换功能的问题 ([#70430](https://github.com/metabase/metabase/issues/70430))

## Metabase 59.1

[官方更新日志](https://www.metabase.com/changelog/59#metabase-591)

### 本次发布内容 | 59.1

- [新功能](https://www.metabase.com/changelog/59#new-features--591)
- [嵌入式分析更新](https://www.metabase.com/changelog/59#embedded-analytics-updates--591)
- [改进](https://www.metabase.com/changelog/59#enhancements--591)
- [主要界面变更](https://www.metabase.com/changelog/59#notable-ui-changes--591)
- [错误修复](https://www.metabase.com/changelog/59#bug-fixes--591)

### 升级 | 59.1

#### Metabase 开源版 | 59.1

- Docker 镜像： [`metabase/metabase:v0.59.1.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.59.1.x/metabase.jar)

#### Metabase 商业版 | 59.1

- Docker 镜像： [`metabase/metabase-enterprise:v1.59.1.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.59.1.x/metabase.jar)

### 新功能 | 59.1

#### Data Studio

[Data Studio](https://www.metabase.com/docs/v0.59/data-studio/overview) 提供用于整理和追踪数据的工具，让团队中的每个人都能信赖这些数据。

- **创建易于理解的语义层**，贴合团队理解业务的方式。
- **加速查询**，根据预期使用模式提前对表执行转换。
- **查看依赖关系图**，在问题影响报表前及时发现并修复。

Data Studio 包含以下能力：

- [**Library**\*](https://www.metabase.com/docs/v0.59/data-studio/library)：面向组织内最受信赖分析内容的精选空间，集中展示数据团队推荐的表、指标与 SQL 代码片段。
- [**数据结构**](https://www.metabase.com/docs/v0.59/data-studio/data-structure)：为表添加元数据，使数据表更易于使用。
- [**术语表**](https://www.metabase.com/docs/v0.59/exploration-and-organization/data-model-reference#glossary)：定义与业务相关的术语，帮助人员和 Agent 准确理解数据。
- [**依赖关系图**\*](https://www.metabase.com/docs/v0.59/data-studio/dependency-graph)：可视化展示各类内容之间的关联，便于在修改前评估变更影响。
- [**依赖诊断**\*](https://www.metabase.com/docs/v0.59/data-studio/dependency-diagnostics)：查看哪些项目存在损坏依赖，或哪些项目长期未被使用。
- [**转换**](https://www.metabase.com/docs/v0.59/data-studio/transforms/transforms-overview)：在 Metabase 中整理数据，将查询结果写回数据库，并在 Metabase 中复用为新查询的数据源。

Data Studio 配套提供[新权限](https://www.metabase.com/docs/v0.59/people-and-groups/managing#data-analysts)\*、[Git 同步](https://www.metabase.com/docs/v0.59/installation-and-operation/remote-sync)\*，并支持为写入操作添加[独立连接](https://www.metabase.com/docs/v0.59/databases/writeable-connection)\*。

* 适用于 [Pro 和 Enterprise 方案](https://www.metabase.com/pricing)。

#### 可视化

- [箱线图](https://www.metabase.com/docs/v0.59/questions/visualizations/box-plot)可视化 ([#10783](https://github.com/metabase/metabase/issues/10783))。
  - 呼声第二高的可视化图表类型现已上线！
  - 创建箱线图只需构建包含一个数值列和一至两个分组维度的查询，然后在可视化设置中选择“箱线图”。
- 为“大数字”可视化类型新增[条件颜色](https://www.metabase.com/docs/v0.59/questions/visualizations/numbers#conditional-colors)。
  - 可按条件为数值设置显示颜色，例如小于 10 显示为绿色、大于 10 显示为红色。

#### AI

- Metabase 开源版支持[单次文本转 SQL 生成](https://www.metabase.com/docs/v0.59/ai/sql-generation)
  - 面向所有用户的 AI 能力！开源自托管用户现可自带 Anthropic API 密钥生成 SQL 代码。
  - 前往 **管理设置 > AI** 启用后，即可在 SQL 编辑器中通过 Ctrl/Cmd+Shift+I 试用。
- [Agent API](https://www.metabase.com/docs/v0.59/ai/agent-api)（Pro/Enterprise）
  - 面向 LLM Agent 和外部工具的编程 API，可用于查询 Metabase 的语义层（表、指标、分群、度量），支持流式响应和认证端点。
- 支持分别配置嵌入式和内部 Metabot。

### 嵌入式分析更新 | 59.1

#### 模块化嵌入

- 模块化嵌入和 SDK 支持[内容翻译](https://www.metabase.com/docs/v0.59/embedding/translations) ([#63395](https://github.com/metabase/metabase/issues/63395))（Pro/Enterprise）。
  - 可翻译图表标题、列名甚至数据本身。上传词典并向嵌入传递区域设置（locale）参数即可生效。
  - 此前仅适用于静态/访客嵌入，现已在 v59 中扩展至认证模块化嵌入。
- 模块化嵌入支持[告警](https://www.metabase.com/docs/v0.59/embedding/components#attributes-1)（Pro/Enterprise）。
  - 模块化嵌入中的 `StaticQuestion` 和 `InteractiveQuestion` 组件现均提供启用邮件[告警](https://www.metabase.com/docs/v0.59/questions/alerts)的选项。
  - 提示：仪表板订阅已在 v58 中加入模块化嵌入。
- 模块化嵌入新增 [SQL 编辑器组件](https://www.metabase.com/docs/v0.59/embedding/components#question) [#67295](https://github.com/metabase/metabase/issues/67295)（Pro/Enterprise）
  - 现可通过交互式问题组件并传入 `question-id = new-native` 来嵌入 SQL 编辑器。
  - 请注意，Metabase 针对 SQL 的权限机制较为细致！若计划向嵌入用户开放 SQL 编辑器，请务必仔细查阅相关文档确认权限配置。
- 模块化嵌入支持自动刷新 ([#68195](https://github.com/metabase/metabase/issues/68195))（Pro/Enterprise）。
- 模块化嵌入提供 [`handleLink` 函数](https://www.metabase.com/docs/v0.59/embedding/sdk/plugins#handlelink)（Pro/Enterprise）。
  - 自定义嵌入组件中点击链接时的行为
  - 此前仅在 React SDK 中提供（自 v57 起），现已适用于任何模块化嵌入方案。
- 模块化嵌入[支持保存和编辑由 Metabot 创建的问题](https://www.metabase.com/docs/v0.59/embedding/sdk/ai-chat#props) ([#66073](https://github.com/metabase/metabase/issues/66073))
  - 此前嵌入式 Metabot 虽然可以生成问题或图表，但用户无法将其保存
  - 在 v59 中，可通过传入参数控制是否允许保存 Metabot 生成的问题。
- 启用数据库路由时现可使用访客嵌入，Metabase 将默认使用主数据库。
  - 访客嵌入不包含已登录的 Metabase 用户，因此无法实际“路由”查询。本次更新确保启用数据库路由后不会阻止访客嵌入功能，所有来自访客嵌入的查询都将路由至主数据库。

#### 租户

[租户](https://www.metabase.com/docs/v0.59/embedding/tenants)（仅限 Pro/Enterprise）于 v58 推出，用于简化多租户 Metabase 实例中的内容与权限管理。v59 带来以下改进：

- [通过 JWT 创建租户属性](https://www.metabase.com/docs/v0.59/embedding/tenants#setting-tenant-attributes-using-tenant-claims)。
  - 在 JWT 中传入 `@tenant.attribute` 即可创建租户属性，这些属性可用于配置数据权限。
  - 在 v58 中只能通过 Metabase 界面手动创建租户属性，而在 v59 中已可通过 JWT 自动完成配置。
- 配置租户集合的访问权限
  - 在 v58 中仅管理员可访问租户集合，在 v59 中可将租户集合的访问权限授予其他内部用户组

### 改进 | 59.1

- 新增[启用/禁用 Metabot](https://www.metabase.com/docs/v0.59/ai/metabot) 开关。
- 重新设计的[项目选择器](https://www.metabase.com/docs/v0.59/questions/query-builder/editor#pick-data)：支持上下文感知、带模型筛选的统一列表，以及一流的按名称和类型搜索体验。
- 支持通过三点菜单复制[文档](https://www.metabase.com/docs/v0.59/documents/introduction)。
- [远程同步](https://www.metabase.com/docs/v0.59/installation-and-operation/remote-sync)支持 [SQL 代码片段](https://www.metabase.com/docs/v0.59/questions/native-editor/snippets)。
- 允许设置可截断部分数据点的自定义 Y 轴范围 ([#10434](https://github.com/metabase/metabase/issues/10434))。
- Metabot 支持[度量和分群](https://www.metabase.com/docs/v0.59/data-modeling/segments)。
- 允许为隐藏表创建[度量和分群](https://www.metabase.com/docs/v0.59/data-modeling/segments)。

<details>
<summary>查看更多……</summary>

**Metabot**

- 始终在管理员上下文中执行由 Metabot 触发的重新指纹计算，以与同步行为保持一致 ([#70087](https://github.com/metabase/metabase/issues/70087))
- 更新 v59 示例可视化与仪表板 ([#70075](https://github.com/metabase/metabase/issues/70075))
- [59] 安全修复 ([#69923](https://github.com/metabase/metabase/issues/69923))
- 向已同步集合添加事件时将该集合标记为待同步（dirty）状态 ([#69768](https://github.com/metabase/metabase/issues/69768))
- 为包含多个指标的查询显示默认饼图或地图图表 ([#69664](https://github.com/metabase/metabase/issues/69664))
- 修正 Metabot 工具中用于获取字段值的函数 ([#69589](https://github.com/metabase/metabase/issues/69589))
- 为远程同步的“拉取更改”下拉菜单添加加载状态 ([#69380](https://github.com/metabase/metabase/issues/69380))
- 为高级功能实现数据库级缓存 ([#69241](https://github.com/metabase/metabase/issues/69241))
- 统一表可见性与可查询（can-query）语义 ([#69199](https://github.com/metabase/metabase/issues/69199))
- 远程同步处于只读模式时，禁止在问题编辑器中编辑代码片段 ([#69147](https://github.com/metabase/metabase/issues/69147))
- 修复：取消远程同步任务时关闭弹窗 ([#67613](https://github.com/metabase/metabase/issues/67613))
- 新增 `MB_MONITOR_PERFORMANCE` 配置选项 ([#69298](https://github.com/metabase/metabase/issues/69298))
- 解决 CVE-2026-25639 ([#69340](https://github.com/metabase/metabase/issues/69340))
- 升级 brace-expansion 安全依赖版本 ([#67401](https://github.com/metabase/metabase/issues/67401))
- 改进术语表去重交互体验 ([#68243](https://github.com/metabase/metabase/issues/68243))

**界面优化**

- 仪表板：将订阅入口移至操作菜单 ([#64950](https://github.com/metabase/metabase/issues/64950))
- Metabot 侧栏处于打开状态时，新建 SQL 问题不再自动打开数据参考侧栏 ([#70120](https://github.com/metabase/metabase/issues/70120))
- 在 Metabot 中按 Esc 键时关闭 @ 提及弹窗 ([#69485](https://github.com/metabase/metabase/issues/69485))
- 不再向自托管 Pro 用户在“更新”页面显示托管版升级引导 ([#69522](https://github.com/metabase/metabase/issues/69522))
- 向 Metabot 聊天框粘贴文本时保留换行符 ([#69493](https://github.com/metabase/metabase/issues/69493))
- 将 Metabot 侧栏占位文本行高统一设为 20px ([#69377](https://github.com/metabase/metabase/issues/69377))
- 调整代码编辑器大小时不误选查询文本 ([#68970](https://github.com/metabase/metabase/issues/68970))
- 改进 Metabot 聊天中未认证请求的错误提示 ([#69352](https://github.com/metabase/metabase/issues/69352))
- 为 Metabot 消息操作按钮添加工具提示 ([#69369](https://github.com/metabase/metabase/issues/69369))
- 在数据库连接界面中将 SSL/SSH 设置归组显示 ([#67682](https://github.com/metabase/metabase/issues/67682))
- 更新筛选器计数徽章的文字颜色 ([#68958](https://github.com/metabase/metabase/issues/68958))

</details>

### 主要界面变更 | 59.1

- 查询构建器中的数据选择器已精简，默认仅显示相关内容（例如当前数据库）。点击“浏览全部”可打开完整数据选择器。此外，现在只需直接在**数据**字段中输入即可内联搜索数据，无需打开完整选择器。
- 仪表板上的“订阅”按钮已从**共享**菜单移至**三点**菜单

### 错误修复 | 59.1

**管理**

- 修复邮件订阅在 Outlook 深色模式下无法正常阅读的问题 ([#68165](https://github.com/metabase/metabase/issues/68165))
- 修复从自定义组移除成员未记录到活动日志的问题 ([#66905](https://github.com/metabase/metabase/issues/66905))
- 修复令牌检查端点不可路由时应用无法加载的问题 ([#67697](https://github.com/metabase/metabase/issues/67697))
- 修复非管理员无法在数据参考中查看分群的问题 ([#63782](https://github.com/metabase/metabase/issues/63782))
- 修复 Databricks JDBC 无法同步 `TIMESTAMP_NTZ` 列的问题 ([#47359](https://github.com/metabase/metabase/issues/47359))
- 修复父表移除字段后数据模型未同步更新的问题 ([#45919](https://github.com/metabase/metabase/issues/45919))

**数据库**

- 修复数据源为模型时无法在 MySQL 布尔列上添加筛选器的问题 ([#65826](https://github.com/metabase/metabase/issues/65826))
- 修复同步 Redshift 外部表时字符串和枚举列类型为未知的问题 ([#63025](https://github.com/metabase/metabase/issues/63025))
- Druid：修复按名为“count”的字段分组时无法使用 count 聚合的问题 ([#10670](https://github.com/metabase/metabase/issues/10670))

**嵌入**

- [SDK] 修复行索引上的“查看详情”按钮无效的问题 ([#68975](https://github.com/metabase/metabase/issues/68975))
- 修复 IsSticky CSS 样式在页面开始滚动时即被应用而非面板实际吸顶时生效的问题 ([#66742](https://github.com/metabase/metabase/issues/66742))
- [SDK] 修复从仪表板下钻进入问题后“返回”链接无响应的问题 ([#68555](https://github.com/metabase/metabase/issues/68555))
- 修复 eajs 浏览器组件上的返回按钮无效的问题 ([#69273](https://github.com/metabase/metabase/issues/69273))
- 修复商业版使用许可证时 SDK 横幅中 Metabase 图标损坏的问题 ([#69215](https://github.com/metabase/metabase/issues/69215))

**文档**

- 修复查看文档时新增修订并触发报错的问题 ([#69293](https://github.com/metabase/metabase/issues/69293))
- 修复无法在文档中复制和粘贴图表的问题 ([#66504](https://github.com/metabase/metabase/issues/66504))
- 修复在文档中按住 Ctrl 点击链接未在新窗口打开的问题 ([#66448](https://github.com/metabase/metabase/issues/66448))
- 修复文档中可链接的表和仪表板选项受限的问题 ([#62727](https://github.com/metabase/metabase/issues/62727))
- 修复文档打印异常的问题 ([#66972](https://github.com/metabase/metabase/issues/66972))

**查询**

- 修复“查看 SQL”侧栏展开为 100% 宽度的断点触发过于激进的问题 ([#67767](https://github.com/metabase/metabase/issues/67767))
- 修复运行“同步数据库 Schema”后空 Schema 不可见的问题 ([#68378](https://github.com/metabase/metabase/issues/68378))
- 修复切换模型数据源后仪表板筛选器仍绑定到旧表的问题 ([#67679](https://github.com/metabase/metabase/issues/67679))
- 修复在文本字段上使用“包含”筛选反斜杠时不显示结果的问题 ([#67075](https://github.com/metabase/metabase/issues/67075))
- 修复按小时分组时“更新筛选器”点击行为未保留小时部分的问题 ([#58556](https://github.com/metabase/metabase/issues/58556))
- 修复模型中的自定义列在列选择器和查询中显示异常的问题 ([#50178](https://github.com/metabase/metabase/issues/50178))

**可视化**

- 修复条件格式设置深色背景的行在订阅中难以阅读的问题 ([#66833](https://github.com/metabase/metabase/issues/66833))
- 修复导出错误未上报至前端、而是生成无效导出文件的问题 ([#21937](https://github.com/metabase/metabase/issues/21937))
- 修复应用筛选器时点击地图图钉的详情视图会重置缩放级别的问题 ([#65076](https://github.com/metabase/metabase/issues/65076))
- 修复条形图工具提示未反映列重命名的问题 ([#68137](https://github.com/metabase/metabase/issues/68137))

**其他**

- 修复使用“本地符号 ($)”货币格式时 CSV 和 XLSX 下载出错的问题 ([#69779](https://github.com/metabase/metabase/issues/69779))
- 修复 OpenAPI 规范文档不符合 OpenAPI 3.1.0 规范的问题 ([#67748](https://github.com/metabase/metabase/issues/67748))
- 修复试用中添加 Python 转换后未自动启用的问题 ([#70109](https://github.com/metabase/metabase/issues/70109))
- 修复归档包含已收藏项目的集合后书签列表未更新的问题 ([#44499](https://github.com/metabase/metabase/issues/44499))
- 修复上传不正确的 CSV/TSV 文件类型时缺少错误状态提示的问题 ([#40589](https://github.com/metabase/metabase/issues/40589))
- 修复非字符串列名导致 Python 数据编辑器崩溃的问题 ([#67892](https://github.com/metabase/metabase/issues/67892))
