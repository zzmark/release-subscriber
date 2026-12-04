# Metabase 62.17

[官方更新日志](https://www.metabase.com/changelog/62#metabase-6217)

## 升级 | 62.17

### Metabase 开源版 | 62.17

- Docker 镜像： [`metabase/metabase:v0.62.17.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.62.17.x/metabase.jar)

### Metabase 商业版 | 62.17

- Docker 镜像： [`metabase/metabase-enterprise:v1.62.17.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.62.17.x/metabase.jar)

## 发布说明 | 62.17

本版重点加强 Metabase 的安全性。其中许多改动已经包含在此前仅以 JAR 和 Docker 镜像发布的小版本中。

部分安全措施要求我们对 Metabase 做出破坏性变更。

**破坏性变更**包括：

- 不再支持以未记入文档的方式调用 Metabase API，也不再支持前端并非严格需要的调用方式
  - 一项较显著的 API 变更是，`/api/card/{card-id}/query/{export-format}` 端点现在要求 `parameters` 数组内每个参数都有非空的 `id`。可从卡片参数数组条目取得该 ID：GET /api/card/{card-id} 返回的 parameters 数组中，每个条目均含 id（UUID）、slug 和 target，可将筛选器名称映射到 ID 后重复使用。
- 用户现在必须对问题所依赖的一切内容拥有集合“查看”权限，涵盖整条依赖链上的模型、指标及其他问题。
  - 如果链上任一依赖项所在的集合未授予该用户查看权限，卡片将报权限错误，并指明其无权访问的项目。
- 序列化导出不再包含数据库密钥；导入仍然可用。

## 错误修复 | 62.17

### 管理

- 修复 v1.58 对 SC-2026-015 发出误报通知的问题 [#79404](https://github.com/metabase/metabase/issues/79404)

### 数据库

- SQL Server：修复当报表时区非 UTC 时，在 `datetimeoffset` 列上使用“今天”相对日期筛选器返回错误行的问题 [#78612](https://github.com/metabase/metabase/issues/78612)
- 修复缺少连接网络限制控制的问题，新增 `warehouse-allowed-hosts` 设置以控制 Metabase 可连接的网络 [#79181](https://github.com/metabase/metabase/pull/79181)
- 修复大规模 Databricks 部署启用多个目录时，因 IN 元组比较拖慢字段同步导致每个 Schema 耗时约 3.5 分钟的问题 [#79504](https://github.com/metabase/metabase/issues/79504)
- 修复 Mongo、MariaDB 等无 Schema 层级的数据库访问 /browse/databases/:id 页面时卡死并提示“Maximum update depth exceeded”的问题 [#73928](https://github.com/metabase/metabase/issues/73928)
- BigQuery：修复查询长度超过 1 MB 时直接暴露底层数据库技术错误而缺乏友好提示的问题 [#79019](https://github.com/metabase/metabase/issues/79019)

### 嵌入

- 修复嵌入式应用中无法将内容复制到剪贴板的问题 [#80067](https://github.com/metabase/metabase/issues/80067)
- Embedding SDK：修复在仪表板中调整表格列宽导致卡片崩溃并提示“Maximum update depth exceeded”（ResizeObserver 与 setState 循环）的问题 [#78557](https://github.com/metabase/metabase/issues/78557)

### 运维

- 修复 v1.63 依赖回填任务导致大型实例每小时因内存耗尽而崩溃的问题 [#79362](https://github.com/metabase/metabase/issues/79362)

### 查询

- 修复查询超时后 Metabase 显示不明确错误“query_processor.middleware.cache Error processing query: Assert failed: (some? %)”的问题 [#66655](https://github.com/metabase/metabase/issues/66655)
- 修复 Customer RCLS 权限组的用户无法使用指标的问题 [#76044](https://github.com/metabase/metabase/issues/76044)
- 修复更新卡片后查询缓存停止提供缓存结果的问题 [#78689](https://github.com/metabase/metabase/pull/78689)
