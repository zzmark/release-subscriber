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

- 修复取消隐藏表导致序列化导入失败的问题。 [#77628](https://github.com/metabase/metabase/issues/77628)
- 修复安全公告获取失败时，安全中心忽略错误并仍更新 `last_checked_at` 的问题。 [#86907](https://github.com/metabase/metabase/issues/86907)

### AI

- MCP `tools/list`：修复将可选工具参数声明为 `required` 且类型为 `oneOf: [T, null]`、导致省略假值的客户端无法运行 `execute_sql` 的问题。 [#87066](https://github.com/metabase/metabase/issues/87066)

### 其他

- v0.64：修复修订快照的 card_schema 升级异常导致保存含旧修订记录的问题时不生成新修订且 GET /api/revision 返回 500 的问题。 [#86251](https://github.com/metabase/metabase/issues/86251)
- 修复 Data Studio 查找替换后仍保留对旧表名的引用、导致 SQL 问题失效的问题。 [#83275](https://github.com/metabase/metabase/issues/83275)
