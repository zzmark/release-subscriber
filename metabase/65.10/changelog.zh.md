# Metabase 65.10

[官方更新日志](https://www.metabase.com/changelog/65#metabase-6510)

## 升级 | 65.10

### Metabase 开源版 | 65.10

- Docker 镜像：[`metabase/metabase:v0.65.10.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.65.10.x/metabase.jar)

### Metabase 商业版 | 65.10

- Docker 镜像：[`metabase/metabase-enterprise:v1.65.10.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.65.10.x/metabase.jar)

## 改进 | 65.10

### 管理

- 防止设置指南覆盖其他组的数据沙箱。 [#87999](https://github.com/metabase/metabase/pull/87999)
- 管理员可通过环境变量 `MB_ALLOW_CONNECTION_PARAMETERS` 或系统属性重新允许使用受限的数据库连接参数（例如 Athena 的 `ConnectionProvider`）。 [#89449](https://github.com/metabase/metabase/pull/89449)

### 性能优化

- 通过在每次查询运行中对每张被引用卡片仅编译一次并仅查询一次身份模拟状态，提升引用其他问题的原生问题执行速度，同时新增应用数据库语句与结果缓存活动的 Prometheus 指标。 [#89026](https://github.com/metabase/metabase/pull/89026)

### 嵌入

- 加固嵌入参数处理、沙箱用户的查询错误响应、重映射（remap）元数据、登录属性校验以及静态可视化（static-viz）SVG 渲染的安全性。 [#89420](https://github.com/metabase/metabase/pull/89420)
- [v65] 当 SDK 宿主应用使用低于 19.2 的 React 版本时发出警告（GRO-1236）。 [#89506](https://github.com/metabase/metabase/pull/89506)

### AI

- Metabot 会在 Amazon Bedrock 上缓存对话历史记录，从而大幅减少长对话中未缓存输入 Token 的消耗。 [#89399](https://github.com/metabase/metabase/pull/89399)

### 查询

- 修复早期阶段使用与显式连接相同的外键时，隐式连接列的检测问题。 [#89771](https://github.com/metabase/metabase/pull/89771)

### 可视化

- 数字卡片和趋势卡片标题现可利用更多可用卡片宽度，较长的数字卡片标题在较宽卡片上支持换行显示为两行，并在标题悬停提示中显示描述信息。 [#88399](https://github.com/metabase/metabase/pull/88399)

## 错误修复 | 65.10

### 查询

- 修复后续阶段引用被先前汇总阶段隐藏的隐式连接时生成无效查询的问题。 [#89432](https://github.com/metabase/metabase/pull/89432)

### 其他

- 修复应用数据库为 MySQL 且数据转换作业拉取上游转换时，作业报错 `Could not convert [#t ”…”] to class java.time.Instant!` 并失败的问题。 [#89483](https://github.com/metabase/metabase/issues/89483)
