# Metabase 63.14

[官方更新日志](https://www.metabase.com/changelog/63#metabase-6314)

## 升级 | 63.14

### Metabase 开源版 | 63.14

- Docker 镜像：[`metabase/metabase:v0.63.14.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.63.14.x/metabase.jar)

### Metabase 商业版 | 63.14

- Docker 镜像：[`metabase/metabase-enterprise:v1.63.14.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.63.14.x/metabase.jar)

## 发布说明 | 63.14

此版本着重加强 Metabase 安全性。许多变更此前已纳入仅通过 JAR 和 Docker 镜像发布的小版本。

部分安全措施需要对 Metabase 引入破坏性变更。

**破坏性变更**包括：

- 不再支持以文档未说明的方式或以前端并非严格需要的方式使用 Metabase API。
  - 一项值得注意的 API 变更是：`/api/card/{card-id}/query/{export-format}` 端点现在要求 `parameters` 数组中的每个参数都有非空的 `id`。参数 ID 可从卡片的参数数组条目中取得。GET /api/card/{card-id} 返回的 parameters 数组中，每个条目都包含 id（UUID）、slug 和 target，可一次建立筛选器名称到 ID 的映射并重复使用。
- 用户现在需要对问题在整条依赖链上的所有依赖项拥有集合“查看”权限，包括模型、指标和其他问题。
  - 如果依赖链中有项目所在的集合未向用户授予“查看”权限，卡片会返回权限错误，指出用户无法访问的项目。
- 序列化导出不再包含数据库密钥。导入仍然可用。

## 其他改进 | 63.14

### 管理

- 安全公告现在清楚地显示受影响版本范围。 [#78649](https://github.com/metabase/metabase/pull/78649)

### 数据库

- 新增 warehouse-allowed-hosts 设置，用于控制 Metabase 可连接的网络。 [#79181](https://github.com/metabase/metabase/pull/79181)
- 优化无 Schema 层级的数据库的元数据端点响应载荷。 [#73928](https://github.com/metabase/metabase/issues/73928)
- BigQuery：在客户端拒绝过大的查询，并返回易于理解的错误消息 (#79020)。 [#79019](https://github.com/metabase/metabase/issues/79019)

### 嵌入

- 允许嵌入应用复制到剪贴板。 [#80067](https://github.com/metabase/metabase/issues/80067)

### 内容组织

- 过滤卡片 API 返回的创建者字段。 [#79065](https://github.com/metabase/metabase/pull/79065)
- 提升 GET /api/collection 的性能。 [#79073](https://github.com/metabase/metabase/pull/79073)

### 查询

- 提升字段值处理性能。 [#79132](https://github.com/metabase/metabase/pull/79132)

### 报表

- 从仪表板新建问题时，查询构建器会利用可用屏幕空间，改善显示拥挤的问题。 [#77270](https://github.com/metabase/metabase/pull/77270)

### 其他

- 通过 OpenRouter 启用 Kimi K3 和 Deepseek V4 Flash 0731。 [#79207](https://github.com/metabase/metabase/pull/79207)
- Metabot 的 AI 提供商新增 Mistral 选项。 [#78521](https://github.com/metabase/metabase/pull/78521)
- 在 Metabot 中新增 Z.AI 提供商。 [#78253](https://github.com/metabase/metabase/pull/78253)
- OpenRouter AI 提供商新增 Mistral Medium 3.5 模型。 [#78644](https://github.com/metabase/metabase/pull/78644)
- 通过 OpenRouter 支持 GLM-5.2 和 DeepSeek V4 Pro 模型。 [#78253](https://github.com/metabase/metabase/pull/78253)

## 错误修复 | 63.14

### 管理

- 修复 v1.58 收到 SC-2026-015 误报通知的问题。 [#79404](https://github.com/metabase/metabase/issues/79404)
- 修复属于客户 RCLS 权限组的用户无法使用指标的问题。 [#76044](https://github.com/metabase/metabase/issues/76044)

### 数据库

- 修复大型 Databricks 实例启用多个目录时，IN 元组比较拖慢字段同步、每个 Schema 约耗时 3.5 分钟的问题。 [#79504](https://github.com/metabase/metabase/issues/79504)
- [Snowflake] 修复 Schema 名称含下划线时，同步过程中日志大量输出“Failed to check if table is dynamic”堆栈跟踪的问题。 [#78541](https://github.com/metabase/metabase/issues/78541)

### 嵌入

- Embedding SDK：修复在仪表板中调整表列宽度时，ResizeObserver → setState 循环触发“Maximum update depth exceeded”并使卡片崩溃的问题。 [#78557](https://github.com/metabase/metabase/issues/78557)
- SDK：修复设置 `targetCollection="tenant"` 后保存目标静默回退至默认根集合“Our Analytics”、导致租户用户根本无法保存的问题。 [#77709](https://github.com/metabase/metabase/issues/77709)
- 修复嵌入式 editableDashboard 在“编辑问题”后失去返回导航的问题。 [#76796](https://github.com/metabase/metabase/issues/76796)

### 查询

- SQL Server：修复报表时区不是 UTC 时，在 `datetimeoffset` 列使用“今天”相对日期筛选器返回错误行的问题。 [#78612](https://github.com/metabase/metabase/issues/78612)
- 修复查询超时后只显示难以理解的 Metabase 错误“query_processor.middleware.cache Error processing query: Assert failed: (some? %)”的问题。 [#66655](https://github.com/metabase/metabase/issues/66655)
- 修复解析含大型 IN/ARRAY 字面量列表的 SQL 查询时，可能错误改写查询（例如更改 null 值）的问题。 [#74284](https://github.com/metabase/metabase/issues/74284)
