# Metabase 64.4

[官方更新日志](https://www.metabase.com/changelog/64#metabase-644)

## 升级 | 64.4

### Metabase 开源版 | 64.4

- Docker 镜像：[`metabase/metabase:v0.64.4.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.64.4.x/metabase.jar)

### Metabase 商业版 | 64.4

- Docker 镜像：[`metabase/metabase-enterprise:v1.64.4.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.64.4.x/metabase.jar)

## 功能增强 | 64.4

### 管理

- 只读表的数据模型控件现在显示为禁用，加载外键期间目标选择器显示“正在加载……”。 [#85093](https://github.com/metabase/metabase/pull/85093)
- 经远程同步的只读表现在在数据模型页显示为只读，同时禁用表和字段设置。 [#84934](https://github.com/metabase/metabase/pull/84934)
- 带有高级功能 Cookie 的未认证请求不再清除应用数据库中的共享许可证缓存。 [#82514](https://github.com/metabase/metabase/pull/82514)

### 数据库

- Metabase 可以直接使用 `java -jar metabase.jar` 启动，无需 `--add-opens`，Snowflake 驱动也无需额外的 JVM 参数即可工作。 [#85226](https://github.com/metabase/metabase/pull/85226)
- 对名称含下划线的 Athena 数据库，同步时避免重复扫描目录，加快同步速度。 [#84583](https://github.com/metabase/metabase/pull/84583)

### 性能

- 对联动筛选器或锁定的嵌入参数，查询仪表板筛选值时避免一对多连接造成行数倍增，执行更快且占用更少临时存储。 [#83955](https://github.com/metabase/metabase/pull/83955)

### 运维

- Docker 镜像不再信任 emSign ECC Root CA - G3，并阻止使用其已泄露的中间证书。 [#85066](https://github.com/metabase/metabase/pull/85066)

### 嵌入

- 宿主应用使用 React 18 配合 Embedding SDK 时，管理员会收到警告，管理页面也会显示可关闭的提示卡片。 [#84752](https://github.com/metabase/metabase/pull/84752)

### 查询

- 改进代码片段引用检查，防止循环引用或嵌套规模指数增长的片段耗尽服务器内存。 [#83685](https://github.com/metabase/metabase/pull/83685)

## 错误修复 | 64.4

### 管理

- 为另一张表添加行和列级安全（RCLS）后，已有表的 RCLS 配置被反转。 [#85440](https://github.com/metabase/metabase/issues/85440)
- 过大的请求头不再导致查询执行审计记录丢失。 [#82509](https://github.com/metabase/metabase/pull/82509)
- `query_execution` 分区查找没有限定 schema，导致在同一 Postgres 数据库下共享不同 schema 的实例无法继续创建分区。 [#83842](https://github.com/metabase/metabase/issues/83842)
- 在某些 schema 下打开资源库中的表时会出现权限错误。 [#84910](https://github.com/metabase/metabase/pull/84910)

### 数据库

- ClickHouse 驱动与 ClickHouse 26.9 不兼容。 [#82869](https://github.com/metabase/metabase/issues/82869)
- Azure 上的 Databricks 使用 Cloud Fetch 下载大型结果时收到 403。 [#79840](https://github.com/metabase/metabase/issues/79840)
- 查询因凭据错误失败后，连接池每隔 75 秒尝试新建连接，没有退避或超时。 [#84206](https://github.com/metabase/metabase/issues/84206)
- Snowflake：无法将数据库连接从用户名密码切换到 RSA 密钥，RSA 认证设置未生效。 [#84817](https://github.com/metabase/metabase/issues/84817)

### AI

- SDK MetabotQuestion 尝试创建原生 SQL 问题，却只生成 SQL 草稿并提示用户复制粘贴。 [#78149](https://github.com/metabase/metabase/issues/78149)

### 查询

- 存在无默认值的必填变量时，SQL 问题在保存时丢失列元数据。 [#83734](https://github.com/metabase/metabase/issues/83734)
- 原生透视表（MB_USE_NATIVE_PIVOT_TABLES）：超过 10,000 行时无法渲染，设置行数限制会导致总计为空。 [#83885](https://github.com/metabase/metabase/issues/83885)

### 组织管理

- MCP 客户端授权可能返回 431。 [#76305](https://github.com/metabase/metabase/issues/76305)

### 其他

- Metabot 的问题链接静默丢弃日期筛选条件（during / between absolute-datetime），导致合计值错误。 [#83113](https://github.com/metabase/metabase/issues/83113)
