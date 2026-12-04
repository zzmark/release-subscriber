# Metabase 65.8

[官方更新日志](https://www.metabase.com/changelog/65#metabase-658)

## 升级 | 65.8

### Metabase 开源版 | 65.8

- Docker 镜像：[`metabase/metabase:v0.65.8.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.65.8.x/metabase.jar)

### Metabase 商业版 | 65.8

- Docker 镜像：[`metabase/metabase-enterprise:v1.65.8.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.65.8.x/metabase.jar)

## 错误修复 | 65.8

### 管理

- 修复取消隐藏数据表后，序列化数据导入失败的问题。[#77628](https://github.com/metabase/metabase/issues/77628)
- 修复安全中心忽略安全公告获取失败、仍更新 `last_checked_at` 的问题。[#86907](https://github.com/metabase/metabase/issues/86907)

### 性能优化

- 修复 Postgres 分阶段查询中公用表表达式（CTE）的性能回归。 [#87946](https://github.com/metabase/metabase/pull/87946)

### 其他

- v0.64：修复保存带有旧修订记录的问题时未创建新修订且 GET /api/revision 返回 500（修订快照的 card_schema 升级问题）的问题。 [#86251](https://github.com/metabase/metabase/issues/86251)
