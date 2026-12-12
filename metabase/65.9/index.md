---
title: Metabase 65.9 更新总结
description: Metabase 开源版和商业版 65.9 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="65.9"
  date="2026-12-08"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.65.9"
/>

## 概览

Metabase 65.9（开源版 `v0.65.9.x` 与 Pro/Enterprise 商业版 `v1.65.9.x`）是一个聚焦订阅退订体验与 MCP/查询稳定性的维护版本，优化了订阅退订行为，并集中修复云迁移调度器停止、安全中心升级后误报、MCP 工具列表与参数兼容问题以及连接或早期阶段嵌套字段编译错误。[官网 Changelog](https://www.metabase.com/changelog/65#metabase-659)

## New Feature

- **订阅退订行为优化（OSS & Pro/Enterprise）**：优化订阅退订行为 (#88864)。

## Bugfix / Security

- **管理与云迁移调度修复**：修复取消云迁移后调度器停止且不再重启的问题 (#84138，Pro/Enterprise)；修复管理员刚升级到版本 X 后安全中心仍提示“更新至 X 或更高版本”的问题 (#85765，OSS & Pro/Enterprise)。
- **AI / MCP 工具兼容修复（OSS & Pro/Enterprise）**：反向移植经典版 Copilot Studio 的 MCP 查询处理修复 (#89380)；修复 MCP `tools/list` 响应中工具说明仍引用已被移除工具的问题 (#82383)；修复 MCP 将所有工具参数声明为 `required`（可选参数标为 `oneOf [T, null]`）导致 Claude Code 无法调用工具的问题 (#85089)。
- **查询编译修复（OSS & Pro/Enterprise）**：修复来自连接或早期阶段的嵌套字段可能被编译为不存在的列的问题 (#88106)。
