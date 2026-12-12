# Metabase 65.9

[官方更新日志](https://www.metabase.com/changelog/65#metabase-659)

## 升级 | 65.9

### Metabase 开源版 | 65.9

- Docker 镜像：[`metabase/metabase:v0.65.9.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.65.9.x/metabase.jar)

### Metabase 商业版 | 65.9

- Docker 镜像：[`metabase/metabase-enterprise:v1.65.9.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.65.9.x/metabase.jar)

## 改进 | 65.9

### 其他

- 优化订阅退订行为。 [#88864](https://github.com/metabase/metabase/pull/88864)

## 错误修复 | 65.9

### 管理

- 修复取消云迁移后调度器停止且不再重启的问题。 [#84138](https://github.com/metabase/metabase/issues/84138)
- 修复管理员升级到版本 X 后，安全中心仍提示“更新至 X 或更高版本”的问题。 [#85765](https://github.com/metabase/metabase/issues/85765)

### AI

- v65 反向移植：修复经典版 Copilot Studio 的 MCP 查询处理问题。 [#89380](https://github.com/metabase/metabase/pull/89380)
- MCP：修复工具说明中仍引用同一 `tools/list` 响应里已被移除的工具的问题。 [#82383](https://github.com/metabase/metabase/issues/82383)
- MCP：修复将所有工具参数都声明为“required”（可选参数标为 `oneOf [T, null]`），尽管省略这些参数也可正常运行、却导致 Claude Code 无法调用工具（64.3）的问题。 [#85089](https://github.com/metabase/metabase/issues/85089)

### 查询

- 修复来自连接或早期阶段的嵌套字段可能被编译为不存在的列的问题。 [#88106](https://github.com/metabase/metabase/pull/88106)
