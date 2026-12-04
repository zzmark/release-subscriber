# Metabase 64.5

[官方更新日志](https://www.metabase.com/changelog/64#metabase-645)

## 升级 | 64.5

### Metabase 开源版 | 64.5

- Docker 镜像：[`metabase/metabase:v0.64.5.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.64.5.x/metabase.jar)

### Metabase 商业版 | 64.5

- Docker 镜像：[`metabase/metabase-enterprise:v1.64.5.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.64.5.x/metabase.jar)

## 改进 | 64.5

### 管理

- 新增 MB_SQL_PARSING_TIMEOUT_MS 环境设置，可配置 SQL 解析超时时间（默认 30 秒）。 [#86085](https://github.com/metabase/metabase/pull/86085)
- 以身份模拟执行的原生查询现在按原始文本进行校验，拒绝隐藏在超长列表中的额外语句，并检查每个原生查询阶段（含连接数据源）。 [#84202](https://github.com/metabase/metabase/pull/84202)
- 自托管实例和开源版实例默认向 Metabase Track 发送匿名分析数据，并遵循匿名跟踪设置。 [#84252](https://github.com/metabase/metabase/pull/84252)

### 数据库

- 对构造 JDBC URL 的数据库连接信息（主机、端口、数据库、目录、账户）进行验证，拒绝字符 ? & ; #。 [#85741](https://github.com/metabase/metabase/pull/85741)
- 在 Metabase Cloud 中禁用缺少令牌的 Snowflake 工作负载身份联合（WIF），以防实例间互相访问数据。 [#85631](https://github.com/metabase/metabase/pull/85631)

### 嵌入

- 已发布的数据应用使用 Metabase 自带的 React，因而隐藏 React 18 警告；开发预览仍会显示警告。 [#85679](https://github.com/metabase/metabase/pull/85679)

### AI

- 对 pgvector 数据库 URL（MB_PGVECTOR_DB_URL）的严格校验会拒绝格式错误的主机及未编码字符；错误消息不再引用被拒绝的值。 [#85900](https://github.com/metabase/metabase/pull/85900)
- Metabot 不再向无权运行原生查询的用户提供 SQL 工具，包括残留 SQL 授权的沙箱用户。 [#85609](https://github.com/metabase/metabase/pull/85609)

### 仪表板

- 重新设计仪表板卡片的卡片级筛选器界面。 [#85577](https://github.com/metabase/metabase/pull/85577)

### 可视化

- 截断数字卡片和趋势卡片中放不下的数值，并移除仪表板卡片悬停阴影。 [#84599](https://github.com/metabase/metabase/pull/84599)

## 错误修复 | 64.5

### 管理

- 修复远程同步将发生冲突的同步记为上次同步的问题，重试时仍会检测并合并远程更改。 [#83684](https://github.com/metabase/metabase/pull/83684)
- 修复 MB_TRACING_ENABLED 在 63.21.1 中不生效的问题。 [#85691](https://github.com/metabase/metabase/issues/85691)

### 数据库

- ClickHouse：修复安装 0.64.4 补丁后只读连接失败（`Cannot modify 'max_execution_time' setting in readonly mode`）的问题。 [#85850](https://github.com/metabase/metabase/issues/85850)
- 修复身份模拟查询验证导致每次查询增加 10–40 秒延迟的问题。 [#85833](https://github.com/metabase/metabase/issues/85833)

### AI

- Metabot：修复 `construct_notebook_query` 拒绝对分组连接列的引用（`:lib/uuid` 缺少必需键）后返回空白响应并停止的问题。 [#83294](https://github.com/metabase/metabase/issues/83294)
