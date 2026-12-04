---
title: HyperDX 2.33.0 更新总结
description: HyperDX 2.33.0 的中文更新总结、原始 Changelog 与简体中文翻译。
---

<ReleaseCard
  software="HyperDX"
  version="2.33.0"
  date="2026-07-31"
  repository-url="https://github.com/hyperdxio/hyperdx"
  docs-url="https://www.hyperdx.io/docs/"
  release-url="https://github.com/hyperdxio/hyperdx/releases/tag/%40hyperdx/app%402.33.0"
/>

## 概览

HyperDX 2.33.0 聚合 `@hyperdx/app@2.33.0`、`@hyperdx/common-utils@0.24.1` 与 `@hyperdx/api@2.33.0` 的同周期变更，新增仪表盘只读 Kiosk 模式、基于数据源名称的 URL 参数与深链接、可选关联筛选值，并在 MCP 中补齐数据源与 Webhook 管理工具，打通自动化配置闭环。

## New Feature

- **仪表盘 Kiosk 模式与快捷操作**：新增面向静态展示屏的只读 Kiosk 模式，提供精简顶栏与自动实时刷新；磁贴全屏查看按钮提升至顶层工具栏（快捷键 `f` 保持不变）。
- **数据源名称深链接与关联筛选**：URL 参数及更多页面除 ID 外支持直接传入数据源名称；仪表盘与 Kubernetes 筛选栏新增可选“关联筛选”开关（默认关闭），启用时通过单次 `groupUniqArrayIf` 扫描按其余已选项收敛下拉候选值；SQL 编辑器新增缺失参数或宏的警告提示。
- **MCP 数据源与 Webhook 管理工具**：新增 `clickstack_save_source`、`clickstack_delete_source`、`clickstack_save_webhook` 与 `clickstack_delete_webhook` 工具，并与内部 API 及 External API v2 共享 Webhook 控制器；`clickstack_describe_source` 返回可直接传回 `clickstack_save_source` 的完整 `config` 结构（含关联数据源 ID 与物化视图等），支持 Agent 克隆及“读取-修改-写回”数据源。

## Bugfix / Security

- **告警与 Webhook 稳定性**：修复经由 API/MCP 创建且未配置正文的 Generic/incident.io Webhook 触发 `Handlebars.compile(undefined)` 导致 `sendGenericWebhook` 崩溃的问题（改为回退默认模板）；告警任务处理单个连接失败时不再整体退出。
- **MCP 协议与查询修复**：`/api/mcp` 端点对 `GET`/`DELETE` 返回 `405 Method Not Allowed`（带 `Allow: POST`），避免官方 MCP SDK 客户端（如 Claude Code）中断连接；修复 MCP 分组柱状图/饼图查询引发的 `DataCloneError`。
- **图表与搜索交互修复**：数据源加载期间禁用无效自动补全查询；查询失败（如 ClickHouse 超时）时停止继续请求分页，避免掩盖错误；修复时间图表工具提示的点击外部取消固定、层叠顺序与高度溢出问题；修复手动隔离超过折线数量上限的系列时图表变空的问题；修复新建已保存搜索的导航配置加载。
