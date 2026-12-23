---
title: HyperDX 2.49.0 更新总结
description: HyperDX 2.49.0 的中文更新总结、原始 Changelog 与简体中文翻译。
---

<ReleaseCard
  software="HyperDX"
  version="2.49.0"
  date="2026-12-14"
  repository-url="https://github.com/ClickHouse/ClickStack"
  docs-url="https://www.hyperdx.io/docs/"
  release-url="https://github.com/ClickHouse/ClickStack/releases/tag/%40hyperdx%2Fapp%402.49.0"
/>

## 概览

HyperDX 2.49.0 聚合了 `@hyperdx/app@2.49.0`、`@hyperdx/common-utils@0.38.0` 与 `@hyperdx/api@2.49.0` 的更新（同周期 `@hyperdx/otel-collector@2.49.0` 上游未提供单独的变更说明）。本版本在 `@hyperdx/app` 中支持直接通过结果表格的“列”与“排序”弹出面板编辑搜索的 `SELECT` 和 `ORDER BY`、整理表格控件行、扩充 `Cmd+K` 菜单入口，并为会话数据源新增基于无虚拟 DOM 跳转的“跳转兼容模式”以防止 CSS-in-JS 样式丢失；在 `@hyperdx/api` 与 `@hyperdx/common-utils` 中新增用于删除告警与已保存搜索的 MCP 工具，增强 `clickstack_describe_source` 的列注释、物化表达式与 KV Rollup 采样提示，收紧多系列 PromQL 响应大小上限，并修复跨语言 `where` 筛选、`tcFromSource` 编译期类型校验及查询和 Lucene 筛选器转义问题。

## New Feature

- **搜索结果表格与 `Cmd+K` 导航增强（`app`）**：支持直接通过结果表格上的“列”和“排序”弹出面板编辑搜索的 `SELECT` 与 `ORDER BY`，并整理表格控件行；将服务地图、已保存搜索、仪表板、仪表板模板、导入仪表板以及 LLM 预设仪表板加入 `Cmd+K` 菜单，同时在本地模式下于该菜单中隐藏告警入口。
- **会话回放“跳转兼容模式”（`app` / `common-utils` / `api`）**：为会话数据源新增“跳转兼容模式”设置。启用后，回放播放器在跳转进度时将不使用 rrweb 的虚拟 DOM，从而避免使用 Emotion 等 CSS-in-JS 库设置样式的页面在向前跳转后丢失样式。
- **MCP 告警与已保存搜索删除工具（`api`）**：新增 `clickstack_delete_alert` 与 `clickstack_delete_saved_search` MCP 工具，使 Agent 无需调用 REST API 即可删除告警和已保存搜索。

## Bugfix / Security

- **查询与筛选器标识符引用及转义加固（`app` / `common-utils` / `api`）**：在生成的查询中为表和字段标识符加上引号并对筛选值进行转义，同时在生成的 Lucene 筛选器中对值和字段名进行转义。
- **MCP 数据源描述与采样反馈修复（`api` / `common-utils`）**：修复 `clickstack_describe_source`，使其为配有 KV Rollup 表的数据源返回列值样本（`lowCardinalityValues`），并在采样未返回任何结果时报告 `samplingWarnings` 而非声称数值真实，同时返回列注释和物化表达式以引导原始 SQL 优先使用物化列而非 Map 键；`tcFromSource` 现会在编译时拒绝已水合的 Mongoose 文档。
- **MCP PromQL 响应控制与跨语言 `where` 修复（`api`）**：修复 `clickstack_promql` 及 PromQL 磁贴 `clickstack_query_tile` 在截断数据行后仍保留全部系列标签导致返回数 MB 数据的问题，现仅保留适配大小范围内的数据行及其对应系列标签，在尾部系列部分截断时给出说明并建议使用 `sum by ()` 与 `topk()`；修复 `clickstack_table` 与 `clickstack_timeseries` 在 select 项自身 `where` 使用不同语言时未应用顶层 `where` 的问题，并停止返回旧版 `warnings` 数组。
- **界面徽标与招聘信息数据源修复（`app`）**：将服务地图的 Beta 徽标改为在页面内显示而非侧边栏中；修复招聘页面职位列表加载来源，改为从 ClickHouse Ashby 招聘看板（而非 Greenhouse）加载。
