# Metabase 64.10

[官方更新日志](https://www.metabase.com/changelog/64#metabase-6410)

## 升级 | 64.10

### Metabase 开源版 | 64.10

- Docker 镜像：[`metabase/metabase:v0.64.10.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.64.10.x/metabase.jar)

### Metabase 商业版 | 64.10

- Docker 镜像：[`metabase/metabase-enterprise:v1.64.10.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.64.10.x/metabase.jar)

## 错误修复 | 64.10

### 管理

- 取消隐藏表会导致序列化导入失败。 [#77628](https://github.com/metabase/metabase/issues/77628)
- 安全公告获取失败时，安全中心忽略错误，仍会更新 `last_checked_at`。 [#86907](https://github.com/metabase/metabase/issues/86907)

### AI

- MCP `tools/list` 将可选工具参数声明为 `required`，类型为 `oneOf: [T, null]`，导致省略假值的客户端无法运行 `execute_sql`。 [#87066](https://github.com/metabase/metabase/issues/87066)

### 其他

- v0.64：保存带有旧修订记录的问题时不会生成新修订，GET /api/revision 返回 500（修订快照的 card_schema 升级问题）。 [#86251](https://github.com/metabase/metabase/issues/86251)
- Data Studio 查找替换后仍保留对旧表名的引用，导致 SQL 问题失效。 [#83275](https://github.com/metabase/metabase/issues/83275)
