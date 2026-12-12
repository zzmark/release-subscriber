# Metabase 64.11

[官方更新日志](https://www.metabase.com/changelog/64#metabase-6411)

## 升级 | 64.11

### Metabase 开源版 | 64.11

- Docker 镜像：[`metabase/metabase:v0.64.11.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.64.11.x/metabase.jar)

### Metabase 商业版 | 64.11

- Docker 镜像：[`metabase/metabase-enterprise:v1.64.11.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.64.11.x/metabase.jar)

## 改进 | 64.11

### 其他

- 优化订阅退订行为。 [#88864](https://github.com/metabase/metabase/pull/88864)

## 错误修复 | 64.11

### 管理

- 修复设置指南会覆盖其他组数据沙箱的问题。 [#87999](https://github.com/metabase/metabase/pull/87999)
- 修复管理员升级到版本 X 后，安全中心仍提示“更新至 X 或更高版本”的问题。 [#85765](https://github.com/metabase/metabase/issues/85765)

### AI

- MCP：修复将所有工具参数都声明为“required”（可选参数标为 `oneOf [T, null]`），尽管省略这些参数也可正常运行、却导致 Claude Code 无法调用工具（64.3）的问题。 [#85089](https://github.com/metabase/metabase/issues/85089)

### 查询

- 修复来自连接或早期阶段的嵌套字段可能被编译为不存在的列的问题。 [#88106](https://github.com/metabase/metabase/pull/88106)

### 其他

- v0.64：修复修订快照的 `card_schema` 升级异常导致保存含旧修订记录的问题时不生成新修订且 `GET /api/revision` 返回 500 的问题。 [#86251](https://github.com/metabase/metabase/issues/86251)
