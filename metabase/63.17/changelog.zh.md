# Metabase 63.17

[官方更新日志](https://www.metabase.com/changelog/63#metabase-6317)

## 升级 | 63.17

### Metabase 开源版 | 63.17

- Docker 镜像：[`metabase/metabase:v0.63.17.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.63.17.x/metabase.jar)

### Metabase 商业版 | 63.17

- Docker 镜像：[`metabase/metabase-enterprise:v1.63.17.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.63.17.x/metabase.jar)

## 改进 | 63.17

### 管理

- 新增 MB_DISABLE_LEGACY_STARTUP_ENCRYPTION，可在发现旧版明文时拒绝启动，避免启动时自动加密。 [#82097](https://github.com/metabase/metabase/pull/82097)
- 在 GET /api/transform/run/:run-id 中检查对转换的读取权限。 [#81761](https://github.com/metabase/metabase/pull/81761)
- 启动时加密旧版明文时显示警告，并确保迁移不遗留明文。 [#81898](https://github.com/metabase/metabase/pull/81898)
- 使用各设置的名称作为加密上下文保存其值。 [#81751](https://github.com/metabase/metabase/pull/81751)
- 仅从已认证超级用户的请求推导 site-url。 [#81130](https://github.com/metabase/metabase/pull/81130)

### 数据库

- 尝试将转换的目标表更改为其源表之一时显示错误。 [#81676](https://github.com/metabase/metabase/pull/81676)

### 性能优化

- 优化 fix-sql-params 正则表达式。 [#81893](https://github.com/metabase/metabase/pull/81893)
- 无需设置参数时不再访问数据仓库服务器。 [#81727](https://github.com/metabase/metabase/pull/81727)

### 运维

- 向用户显示 HTTP 500 响应正文中的错误。 [#74693](https://github.com/metabase/metabase/pull/74693)
- 即使处于新安装模式，也会将示例数据库从 H2 迁移至 SQLite。 [#81596](https://github.com/metabase/metabase/pull/81596)
- 转义用户搜索字符串中的 LIKE 元字符。 [#81161](https://github.com/metabase/metabase/pull/81161)

### 嵌入

- 整理嵌入设置。 [#81452](https://github.com/metabase/metabase/pull/81452)

### AI

- Metabot 元数据遵守沙箱、身份模拟和路由规则。 [#81769](https://github.com/metabase/metabase/pull/81769)

## 错误修复 | 63.17

### 管理

- 修复分组同步包含大量映射时 JWT 管理设置页面崩溃的问题。 [#81838](https://github.com/metabase/metabase/issues/81838)
- 修复 LDAP 未校验服务器证书且未规范化同步属性的问题。 [#81039](https://github.com/metabase/metabase/pull/81039)

### 数据库

- 修复 MongoDB 中对连接集合（`$lookup`）的嵌套字段进行投影（`$project`）时映射无效的问题。 [#81546](https://github.com/metabase/metabase/issues/81546)
- 修复所有 sql-jdbc 驱动未对身份模拟查询执行单语句限制的问题。 [#81653](https://github.com/metabase/metabase/pull/81653)
- 修复 v0.60.12 中 BigQuery 宽结果集 CSV 导出约比 v0.53.9.5 慢 2.3 倍的问题。 [#79273](https://github.com/metabase/metabase/issues/79273)
- 修复转换为原生查询后未预选 MongoDB 表的问题。 [#80725](https://github.com/metabase/metabase/issues/80725)
- 修复 SQL Server 驱动总是发送 instanceName，导致无法连接 Microsoft Fabric 或 Synapse 无服务器实例的问题。 [#81270](https://github.com/metabase/metabase/issues/81270)

### 运维

- 修复 JAR 所在路径包含空格时 Metabase 初始化失败的问题。 [#81733](https://github.com/metabase/metabase/issues/81733)

### 嵌入

- 修复过期的会话 Cookie 覆盖有效嵌入会话请求头的问题。 [#81132](https://github.com/metabase/metabase/issues/81132)

### AI

- 修复缺少原生问题权限的用户可通过 Metabot 打开 SQL 编辑器的问题。 [#80290](https://github.com/metabase/metabase/issues/80290)

### 查询

- 修复升级至 v1.63.13/v1.63.14 后，MongoDB 带外键关系的字段无法联动筛选的问题。 [#80557](https://github.com/metabase/metabase/issues/80557)
- 修复同一字段用于连接和汇总时，仪表板时间分组筛选器关联到问题中错误字段的问题。 [#80098](https://github.com/metabase/metabase/issues/80098)
- 修复连接两张存在同名列的沙箱表时缺少 desired-alias->escaped 的问题。 [#70233](https://github.com/metabase/metabase/issues/70233)
- Postgres：修复原生查询使用 :: 进行类型转换时 SQLGlot 解析出错的问题。 [#81373](https://github.com/metabase/metabase/issues/81373)
- 修复 Redshift 将 ‘true’ 当作布尔值，与 character varying 比较时产生“operator does not exist: character varying = boolean”错误的问题。 [#80004](https://github.com/metabase/metabase/issues/80004)
- 修复模型的自定义列名未保存在已保存问题中的问题。 [#65532](https://github.com/metabase/metabase/issues/65532)
