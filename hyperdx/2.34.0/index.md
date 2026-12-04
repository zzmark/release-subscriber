---
title: HyperDX 2.34.0 更新总结
description: HyperDX 2.34.0 的中文更新总结、原始 Changelog 与简体中文翻译。
---

<ReleaseCard
  software="HyperDX"
  version="2.34.0"
  date="2026-08-07"
  repository-url="https://github.com/hyperdxio/hyperdx"
  docs-url="https://www.hyperdx.io/docs/"
  release-url="https://github.com/hyperdxio/hyperdx/releases/tag/%40hyperdx/app%402.34.0"
/>

## 概览

HyperDX 2.34.0 聚合 `@hyperdx/app@2.34.0`、`@hyperdx/common-utils@0.25.0` 与 `@hyperdx/api@2.34.0` 的同周期变更，重点引入高基数时间图表系列上限防护、Terraform 资源导入导出助手、`series` 指标加速表及 MCP 新兴信号检测工具，并修复外部 API/MCP 限流绕过、跨团队邀请撤销 IDOR 与 Prometheus 代理响应头 XSS 风险。

## New Feature

- **高基数时间图表上限与控制**：时间图表默认按磁贴限制物化与绘制的系列数量，同时限制工具提示每帧渲染行数，并提供“+N more”与“load all series”按需解除；外部 API 与 MCP 通过三态 `seriesLimit` 参数暴露配置（省略使用默认上限、`0` 为不限、正整数为前 N）。
- **Terraform 导出助手**：在仪表盘、已保存搜索、已保存搜索告警和团队设置“API & Agents”中提供“Export to Terraform”，生成基于资源 ID 命名的 `import {}` 块及清单（搭配 `terraform plan -generate-config-out` 使用）；自动跳过 Provider 暂不支持的磁贴与 PromQL 数据源，并在列表超过 1000 条时明确报告截断。
- **MCP 新兴信号检测与指标加速**：新增 `clickstack_emerging_signals` MCP 工具，基于双窗口 Drain 模式比对基线与当前窗口的新增/消失日志模式；支持配置 `series` 表加速指标查询；新增 `/v1/prometheus/query_exemplars` 代理路由。
- **跨包更新日志与交互体验**：应用内“What's new”改为展示根 `CHANGELOG.md` 的跨包摘要；日志与 Trace 磁贴支持“Replay”回放搜索；热力图悬停提示增加百分位上下文；行侧边面板记住上次使用的标签页并突出展示“View Trace”按钮。

## Performance

- 限制高基数时间图表的绘制系列数与工具提示单帧渲染行数，避免浏览器在宽时间桶下因渲染数千条折线或弹窗而卡顿。
- 支持配置 `series` 表以加速指标查询。

## Bugfix / Security

- **安全修复 — 限流绕过、跨团队 IDOR、XSS 加固与日志脱敏**：
  - 外部 API 与 MCP 限流器改为按访问密钥（access key）分桶（无可用密钥时回退至客户端 IP），修复通过变换 `Bearer ` 前缀文本绕过配额限制的问题。
  - 将 `DELETE /team/invitation/:id` 限定于调用方所属团队，防止已认证用户撤销其他团队的待处理邀请，越权或未知 ID 返回 404。
  - Prometheus 代理统一添加 `X-Content-Type-Options: nosniff` 并将响应强制标记为 `application/json`，不再透传不可信上游 `Content-Type`（防御如 `application/json, text/html` 绕过造成的同源 XSS）。
  - API 请求日志对 `Authorization` 和 `Cookie` 请求头进行脱敏。
- **查询与解析正确性修复**：将搜索词中的 `_` 和 `%` 作为字面字符转义，不再被 ClickHouse 视作 ILIKE 通配符；正确转义搜索中多个 `http://`/`https://`/`localhost:<port>` URL 的冒号；Lucene 范围查询正确处理 `*`、`{}` 与非数值日期边界；识别 `DateTime('UTC')`、`Date32` 与 `Nullable(Date)` 等 ClickHouse 时间戳类型；比率模式系列排名改用 `divide(a, b)` 表达式；正确拆分含反斜杠转义引号的 SQL 并保留跨分块流式 ClickHouse 响应头对应的结果行。
- **界面与 API 稳定修复**：修复 Traces 视图中日志跳转搜索报错、图表工具提示遮挡日期选择器、JSON 属性值覆盖键列、相对时间戳缩写不统一及“View Trace”后行查找未限定时间窗口等问题；更新不存在的告警或仪表盘返回 404；更改告警数据源时清理过期引用；修复 Prometheus 代理 5xx 错误统计。
