---
title: HyperDX 2.32.0 更新总结
description: HyperDX 2.32.0 的中文更新总结、原始 Changelog 与简体中文翻译。
---

<ReleaseCard
  software="HyperDX"
  version="2.32.0"
  date="2026-07-27"
  repository-url="https://github.com/hyperdxio/hyperdx"
  docs-url="https://www.hyperdx.io/docs/"
  release-url="https://github.com/hyperdxio/hyperdx/releases/tag/%40hyperdx/app%402.32.0"
/>

## 概览

HyperDX 2.32.0 聚合 `@hyperdx/app@2.32.0`、`@hyperdx/common-utils@0.24.0` 与 `@hyperdx/api@2.32.0` 的同周期变更，围绕仪表盘可视化、OpenTelemetry Trace 与指数直方图分析进行增强，并标准化了 API 层的 Webhook URL SSRF 校验机制。

## New Feature

- **仪表盘表格磁贴与交互增强**：构建器表格磁贴支持按列配置静态颜色及有序条件规则（例如 `> 500` 标红），并新增吸顶表头分隔线与可选斑马纹（**Alternate Row Background**）；拖拽或调整磁贴大小时绘制吸附网格并高亮实际落位单元格；“帮助”菜单新增以 Markdown 展示更新日志的“What's new”入口。
- **OpenTelemetry Span Links 与 Browser RUM 扩展**：Trace 数据源新增 `spanLinksValueExpression`（自动识别 OTel `Links` 列），可在 Span 详情面板的“Span Links”区域就地打开关联 Trace 并通过面包屑回退；内置 Browser RUM 仪表盘新增“Recent Sessions”与按页面统计 JS 堆内存的“Memory”板块（基于 Chromium `documentLoad` Span 的 `performance.memory.*` 属性）。
- **指数直方图指标与 MCP 增强**：`@hyperdx/common-utils` 与 `@hyperdx/api` 实现指数直方图指标的计数和分位数聚合，并在 MCP 工具中开放支持；前端在启用 `NEXT_PUBLIC_ENABLE_EXPONENTIAL_HISTOGRAMS` 后可于指标下拉框选择指数直方图；MCP 工具调用 Span 附带客户端名称与版本属性。
- **语义化设计 Token**：为 `Text`、`Alert` 组件引入语义化变体，以及满足明暗模式 WCAG AA 对比度的 `--color-bg-*-subtle`、`--color-text-warning` 等颜色 Token（覆盖 HyperDX 与 ClickStack 主题）。

## Performance

- 升级筛选器与自动补全查询逻辑，智能路由至最优 Rollup，降低查询扫描开销。

## Bugfix / Security

- **Webhook SSRF 校验标准化与白名单**：改进 Webhook URL 校验并新增 `WEBHOOK_HOSTNAME_ALLOWLIST` 可选配置，支持按域名（含子域）或精确 IPv4/IPv6 地址放行私网/保留地址，同时严格保留协议校验、Slack 域名校验及对 ClickHouse/MongoDB 主机端口的阻断。
- **直方图聚合修复**：修复按非 Attribute 列分组的直方图分位数聚合，以及非时序图表在所选时间范围内的直方图聚合。
- **界面与工具修复**：优化 Span 详情面板长属性键/值换行与右侧/底部布局切换（HDX-4853）；搜索和会话详情抽屉支持点击外部关闭（可通过 `closeOnClickOutside={false}` 关闭）；修复 `VirtualMultiSelect` 选中值后未清空输入的问题；将 MCP 的 Codex CLI 安装命令更新为 `codex mcp add --url ... --bearer-token-env-var ...`。
