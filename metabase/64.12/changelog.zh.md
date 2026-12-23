# Metabase 64.12

[官方更新日志](https://www.metabase.com/changelog/64#metabase-6412)

## 升级 | 64.12

### Metabase 开源版 | 64.12

- Docker 镜像：[`metabase/metabase:v0.64.12.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.64.12.x/metabase.jar)

### Metabase 商业版 | 64.12

- Docker 镜像：[`metabase/metabase-enterprise:v1.64.12.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.64.12.x/metabase.jar)

## 改进 | 64.12

### 管理

- 管理员可通过环境变量 `MB_ALLOW_CONNECTION_PARAMETERS` 或系统属性重新允许使用受限的数据库连接参数（例如 Athena 的 `ConnectionProvider`）。 [#89449](https://github.com/metabase/metabase/pull/89449)

### 性能优化

- 通过在每次查询运行中对每张被引用卡片仅编译一次并仅查询一次身份模拟状态，提升引用其他问题的原生问题执行速度，同时新增应用数据库语句与结果缓存活动的 Prometheus 指标。 [#89026](https://github.com/metabase/metabase/pull/89026)

### 嵌入

- 加固嵌入参数处理、沙箱用户的查询错误响应、重映射（remap）元数据、登录属性校验以及静态可视化（static-viz）SVG 渲染的安全性。 [#89420](https://github.com/metabase/metabase/pull/89420)
- 当 SDK 宿主应用运行低于 19.2 的 React 版本时，在 SDK 横幅、控制台警告、管理员通知和嵌入设置提示中发出警告。 [#89512](https://github.com/metabase/metabase/pull/89512)

### AI

- 修复 Metabot 在 Bedrock 上未缓存对话历史记录导致长对话消耗过多 Token 的问题（现已在 Bedrock 上缓存对话历史）。 [#89399](https://github.com/metabase/metabase/pull/89399)
- Metabot 现已在 Anthropic、Bedrock、Azure 和 Google Cloud 平台支持 Claude Opus 5.5 与 Sonnet 5.5 模型，并支持从 JSON 文本回复中生成结构化输出。 [#89519](https://github.com/metabase/metabase/pull/89519)
- Copilot Studio 的新版 Agent 现接收标准 MCP Schema，因此 `execute_query` 可接受原生查询对象与可选参数。 [#89382](https://github.com/metabase/metabase/pull/89382)

### 查询

- 修复早期阶段使用与显式连接相同的外键时，隐式连接列的检测问题。 [#89771](https://github.com/metabase/metabase/pull/89771)

## 错误修复 | 64.12

### 管理

- 修复配置文件中定义的数据库无法连接时阻断 Metabase 启动的问题（现可继续完成启动）。 [#89636](https://github.com/metabase/metabase/pull/89636)
- 修复取消云迁移后调度器停止且不再重启的问题。 [#84138](https://github.com/metabase/metabase/issues/84138)

### AI

- MCP：修复工具说明中仍引用同一 `tools/list` 响应里已被移除的工具的问题。 [#82383](https://github.com/metabase/metabase/issues/82383)

### 查询

- 修复存在多个数据库时，原生编辑器数据库选择器自动选中首个数据库并关闭的问题。 [#86171](https://github.com/metabase/metabase/pull/86171)

### 可视化

- 修复数字卡片和趋势卡片标题可用宽度受限的问题：标题现可利用更多可用卡片宽度，较长的数字卡片标题在较宽卡片上支持换行显示为两行，并在标题悬停提示中显示描述信息。 [#88399](https://github.com/metabase/metabase/pull/88399)

### 其他

- 修复应用数据库为 MySQL 且数据转换作业拉取上游转换时，作业报错 `Could not convert [#t ”…”] to class java.time.Instant!` 并失败的问题。 [#89483](https://github.com/metabase/metabase/issues/89483)
