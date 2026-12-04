---
title: HyperDX 2.36.0 更新总结
description: HyperDX 2.36.0 的中文更新总结、原始 Changelog 与简体中文翻译。
---

<ReleaseCard
  software="HyperDX"
  version="2.36.0"
  date="2026-08-21"
  repository-url="https://github.com/hyperdxio/hyperdx"
  docs-url="https://www.hyperdx.io/docs/"
  release-url="https://github.com/hyperdxio/hyperdx/releases/tag/%40hyperdx/app%402.36.0"
/>

## 概览

HyperDX 2.36.0 聚合 `@hyperdx/app@2.36.0`、`@hyperdx/otel-collector@2.36.0`、`@hyperdx/common-utils@0.27.0` 与 `@hyperdx/api@2.36.0` 的同周期变更，全面落地跨指标/日志/Trace 的图表公式、多 Webhook 告警通知、个人 API 密钥轮换、采集器按信号 TTL 与存量表 TTL 对账，以及 MongoDB 启动自动重连与 `GET /ready` 就绪端点。

**升级注意事项**：API 默认日志级别由 `debug` 调整为 `info`，生产环境不再输出每条 ClickHouse SQL；多通道告警更新采用整量替换，仅发送旧版 `channel` 字段会覆盖多通道配置；Kubernetes 集群建议将 readiness probe 指向新增的 `GET /ready`。

## Breaking Change

- **API 默认日志级别调整**：API 默认日志级别从 `debug` 改为 `info`（同时修复空字符串 `HYPERDX_LOG_LEVEL` 导致 pino 启动抛错的问题），ClickHouse 查询 SQL 仅在显式设置 `HYPERDX_LOG_LEVEL=debug` 时输出 (#2416)。
- **多通道告警整量更新行为**：告警接口新增 `channels`（最多 10 个 Webhook）并兼容旧版单数 `channel`，但更新操作为整量替换而非合并；针对多通道告警仅提交 `channel` 会将其缩减为单一通道。

## New Feature

- **图表公式全链路支持**：图表编辑器、External Dashboards API v2、MCP（`save_dashboard`/`patch_dashboard`/`query_tile`）及 CLI 全面支持指标、日志与 Trace 图表的字母引用算术公式（如 `A / (A + B) * 100`）与 `showOperandSeries` 控制；“Convert to SQL”同步支持多系列、比率与公式指标图表。
- **多 Webhook 告警与详情页编辑**：已保存搜索和仪表盘磁贴告警支持配置最多 10 个 Webhook 通知通道，并可在告警详情页直接编辑或删除告警。
- **个人 API 访问密钥轮换**：在“团队设置 → API & Agents”中新增个人访问密钥（用于外部 API v2 与 MCP）的“Rotate”轮换功能，轮换后立即撤销旧密钥，不影响浏览器会话。
- **采集器按信号 TTL 与存量表对账**：`@hyperdx/otel-collector` 新增 `HYPERDX_OTEL_EXPORTER_{LOGS,TRACES,METRICS,SESSIONS}_TTL` 分别设置各信号表 TTL，新增 `HYPERDX_OTEL_EXPORTER_RECONCILE_TABLE_TTL=true`（默认关闭）自动对存量表执行差异化 `ALTER TABLE ... MODIFY TTL`（延长时物化保留旧数据，缩短时设为 `=0` 避免启动大删），并支持 `HYPERDX_OTEL_EXPORTER_TIMEOUT` 配置导出超时。
- **MongoDB 启动恢复与 `GET /ready` 就绪探针**：API 在启动连接 MongoDB 失败时以有上限指数退避持续重试，API 与 OpAMP 服务器均暴露 `GET /ready`（MongoDB 未就绪时返回 503，`/health` 保持纯存活探针）。
- **仪表盘变量与视觉升级**：支持依赖变量值查询、图表构建器磁贴变量替换、宏参数内嵌套变量/宏展开及外部 API 变量属性；“Surrounding Context”新增事件属性快捷筛选；会话回放播放器升级至稳定版 `rrweb@2.1.1`；引入共享 `ChartCard` 组件并统一直方图色板与工具提示。

## Performance

- **Map KV 文本索引重写扩展**：将 `Map['k'] = 'v'` → `has(ItemsCol, concat('k', '=', 'v'))` 的 ClickHouse 直接读取优化扩展至顶层 `where`（搜索框、已保存搜索、告警）与 SQL `aggCondition`。

## Bugfix / Security

- **密钥安全与凭据轮换**：个人 API 访问密钥支持按需轮换，解决此前密钥泄漏只能删除用户的安全隐患。
- **MCP 与外部 API 兼容性修复**：修复数值磁贴 `colorRules` `between` 规则输出 draft-07 元组格式导致严格 JSON Schema draft 2020-12 客户端（如 Anthropic API）整表拒绝 MCP 工具的问题；外部仪表盘 API 过滤掉与当前聚合不兼容的残留 `level`/`valueExpression`（修复 GET→PUT 与 Terraform 导入失败）；MCP 工具调用失败时写入 Span `StatusMessage`。
- **查询、告警与界面修复**：公式磁贴告警改用公式计算值评估，分组比率告警正确遵循 `ratioMode`；多系列指标的 `HAVING`/`ORDER BY`/`LIMIT` 改在最终联结结果上执行，混合浮点/整数聚合统一归一化为 `Float64`；批量分面值查询改为内联 SQL 字面量修复代理网关下筛选侧栏值消失及 KV Rollup OR 优先级问题；筛选解析器跟踪括号深度修复复杂 `if(...)` 表达式状态丢失；告警触发/恢复标记对齐至最新评估时间桶起点；在 `check-alerts` worker 禁用 mongoose `autoIndex` 避免 `MongoExpiredSessionError`；“Surrounding Context”服务筛选改用 `serviceNameExpression` 兼容非 OTel Schema；JSON 查看器按键名排序便于浏览宽 Map 列。
