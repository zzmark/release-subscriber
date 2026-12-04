---
title: Metabase 65.7 更新总结
description: Metabase 开源版和商业版 65.7 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="65.7"
  date="2026-11-29"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.65.7"
/>

## 概览

65.7 修复了多阶段连接查询的严重性能回归，并调整嵌入主机匹配、MCP 和集群同步行为。 [官网 Changelog](https://www.metabase.com/changelog/65#metabase-657)

## Performance

- 修复基于模型的问题在连接多阶段已保存问题时，查询耗时上升至原来 1,000 倍以上的问题。
- 修复共享同一应用数据库的多个实例并行处理重复 `sync_schema` 请求的问题。

## Bugfix / Security

- iframe 嵌入主机名单按域名边界匹配。修复内部主机的 GeoJSON 地图无法加载，以及部分 SSO 用户无法重置密码的问题。
- 修复 MCP 将可选参数误标为必填、导致部分客户端无法执行 `execute_sql` 的问题，并校验 OAuth 刷新请求的作用域。
