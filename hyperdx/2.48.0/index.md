---
title: HyperDX 2.48.0 更新总结
description: HyperDX 2.48.0 的中文更新总结、原始 Changelog 与简体中文翻译。
---

<ReleaseCard
  software="HyperDX"
  version="2.48.0"
  date="2026-12-09"
  repository-url="https://github.com/ClickHouse/ClickStack"
  docs-url="https://www.hyperdx.io/docs/"
  release-url="https://github.com/ClickHouse/ClickStack/releases/tag/%40hyperdx/app%402.48.0"
/>

## 概览

HyperDX 2.48.0 聚合了 `@hyperdx/app@2.48.0`、`@hyperdx/api@2.48.0` 与 `@hyperdx/common-utils@0.37.0` 的更新（同周期 `@hyperdx/otel-collector@2.48.0` 上游未提供单独的变更说明）。本版本在 `@hyperdx/app` 中重点带来了指标与 PromQL 时间图表的 Exemplar 叠加层、SQL 查询与静态列表仪表板筛选器的“全部”选项、告警重新通知间隔设置，以及全屏磁贴 URL 分享和团队设置侧边栏重构；`@hyperdx/api` 与 `@hyperdx/common-utils` 同步加强了组织 API 密钥权限隔离、请求体与登录防爆破限制、MCP 查询成本统计与预算共享，并修复了 Map KV items 索引命中及 ClickHouse 26.11 PromQL 兼容问题。

## Breaking Change

- 修复 `>`、`>=`、`<`、`<=` 后带引号比较值（例如 `Duration:>"100"`）的搜索逻辑后，查询将与无引号形式一样直接比较字段与目标值，不再构造 `''` 加全文检索；使用该写法的已保存搜索、仪表板磁贴及告警在升级后会返回不同的结果。
- 当设置 `ENABLE_INGESTION_API_KEY` 且尚未创建团队时，采集器 OTLP 接收端现在强制要求提供预设的 `INGESTION_API_KEY`，不再接受未认证数据。
- 登录和注册等公开路由在调用方完成认证前仅接受最高 100 KB 的请求体（此前匿名请求最高可让 API 解析 32 MB）；MCP 工具开始拒绝未知参数，不再静默忽略。
- 全部署环境启用告警详情页（`/alerts/:id`）并移除 `NEXT_PUBLIC_ENABLE_ALERT_DETAILS` 开关；禁止为文本中引用数据源或连接变量的磁贴创建告警；升级至 `zod` 4（`^4.6.6`）并通过 `zod/v3` 保留兼容 API。

## New Feature

- **指标 Exemplar 叠加层与全屏分享（`app` / `common-utils` / `api`）**：指标和 PromQL 时间图表可通过“显示 Exemplar”开关叠加关联 Trace 的样本数据点（默认由 `NEXT_PUBLIC_ENABLE_EXEMPLARS` 控制关闭，受团队设置“每个图表的最大 Exemplar 数”限制）；外部 v2 API 与 MCP 仪表板工具支持在折线图和堆叠柱状图磁贴上读写并校验 `enableExemplars` 和 `exemplarTraceSourceId`。全屏查看磁贴及其时间范围与粒度保存在 `fullscreenTileId` 等 URL 参数中，支持链接直接分享与浏览器前进/后退切换。
- **仪表板筛选器、变量与链接增强（`app` / `common-utils` / `api`）**：SQL 查询与静态列表筛选器支持“包含‘全部’选项”（API 与 MCP 支持 `allowAll` 与 `all: true`），SQL 查询上限 1,000 项、支持循环引用拦截及 30 秒超时提示，静态列表的 `$__conditionalAll` 展开为 `1=1`。支持调整筛选器与变量顺序、超三项折叠为“+N 个更多”、文本中引用 `DATA_SOURCE` / `CONNECTION` 变量及 `sqlidentifier` 格式，并在仪表板与行点击链接中新增 `{{__from}}`、`{{__to}}`、`{{formatDate ...}}`、`kind: "variableTemplate"`、`includeCurrentFilters` 与 `${var:url}`。
- **告警、搜索与界面体验提升（`app` / `api`）**：告警新增可选的 `renotifyIntervalMinutes`（每 N 分钟重新通知）设置；已保存搜索记住选定时间范围而非默认 Live Tail；团队设置改用独立分页加搜索框的侧边栏布局；“复制调试信息”加入 ClickHouse 服务端版本；支持点击饼图/柱状图筛选、双击搜索列自适应宽度、选择实时刷新间隔以及通过 Anthropic 助手默认使用 Claude Sonnet 5.5。
- **MCP 与服务端可观测性扩展（`api` / `common-utils`）**：`clickstack_event_patterns`、`clickstack_emerging_signals`、`clickstack_describe_source` 与 `clickstack_query_tiles` / `clickstack_promql` 返回 `statistics` 与 `elapsedMs` 等耗时和读取量统计；新增 `maxBodyChars` 截断长正文并支持磁贴文本展开数据源和连接变量；ClickHouse 代理 Span 记录服务端版本属性 `hyperdx.clickhouse_proxy.clickhouse.version`。

## Performance

- **缓存与 Map 索引优化（`app` / `common-utils`）**：行明细查询在数据已位于 ClickHouse 文件系统缓存时优先读取缓存，避免向缓存写入低复用数据；Map 键的临时筛选器、仪表板筛选器以及 `$__filters` 展开的 SQL 筛选器统一改用 Map KV items 索引（`has(<items>, ...)`），避免逐行解码整列 Map。
- **并发、内存与查询规模控制（`app` / `common-utils` / `api`）**：每个浏览器标签页或 API 进程在单个连接上最多并发执行 4 次筛选值文本索引读取；堆叠柱状图默认限制绘制不超过 1,500 根柱条所能容纳的系列数；到期待检查的分组告警在 0 值不触发阈值时每组仅读取最近一行历史数据；`table-function` 后端 PromQL 查询增加 8 MB 的 `max_result_bytes` 上限，`clickstack_describe_source` 改为直接从标签表读取指标名称以避免大表内存溢出。

## Bugfix / Security

- **认证、鉴权与镜像安全加固（`app` / `api` / `common-utils`）**：组织 API 密钥支持限制为仅用于 MCP 服务器或仅用于外部 API，堵住仅限 MCP 密钥调用 `/api/v2` 的绕过路径；限制密码登录失败次数为每邮箱每 2 分钟最多 10 次；同源本地模式将 ClickHouse 凭证改放 `Authorization` 请求头避免进入代理访问日志；HyperDX 镜像运行 `apk upgrade` 获取 Alpine 安全修复（OpenSSL、zlib）并将 Node 升级至 `22.23.5`。
- **MCP、告警与 Webhook 修复（`api` / `common-utils`）**：Trace 瀑布图、服务健康与搜索降噪的链式 MCP 查询共享单一时间预算；`emerging_signals` 在单棵 Drain 树按基线优先挖掘并区分 `new_variant` 与 `gone_variant`；修复连续窗口告警短暂进入 `PENDING` 时丢失重通知间隔及误发恢复通知的问题；通用与 incident.io 告警 Webhook 改发 `ClickStack-Alerts/<version>` User-Agent 避免 403 拦截，并防止超 3000 字符的 Slack 告警消息发送失败。
- **前端图表、筛选与 ClickHouse 兼容修复（`app` / `common-utils`）**：修复时间图表按天或跨天粒度 X 轴重复显示时间、值为 0 的时间点下钻、公式与多系列指标表格排序、带点号别名列筛选、非时间戳主排序键按时间分桶、时间选择器无法点击外部关闭及收起侧边栏无障碍标签缺失等问题；修复 ClickHouse 26.11 上带 `match[]` 的 PromQL 标签查询需传入 `timeSeriesSelector()` `return_columns` 参数的兼容性问题。
