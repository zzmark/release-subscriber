---
title: Metabase 64.11 更新总结
description: Metabase 开源版和商业版 64.11 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="64.11"
  date="2026-12-08"
  release-label="LTS"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.64.11"
/>

## 概览

Metabase 64.11（LTS 长期支持版）面向开源版（`v0.64.11.x`）与 Pro/Enterprise 商业版（`v1.64.11.x`）发布，优化了订阅退订行为，并重点修复设置指南覆盖其他组数据沙箱、安全中心升级后误报、MCP 工具参数声明兼容 Claude Code、连接或早期阶段嵌套字段编译错误以及旧问题修订记录 500 错误。[官网 Changelog](https://www.metabase.com/changelog/64#metabase-6411)

## New Feature

- **订阅退订行为优化（OSS & Pro/Enterprise）**：优化订阅退订行为 (#88864)。

## Bugfix / Security

- **沙箱与安全中心修复**：修复设置指南覆盖其他组数据沙箱的问题 (#87999，Pro/Enterprise)；修复管理员刚升级到版本 X 后安全中心仍提示“更新至 X 或更高版本”的问题 (#85765，OSS & Pro/Enterprise)。
- **MCP、查询与修订记录修复（OSS & Pro/Enterprise）**：修复 MCP 将所有工具参数声明为 `required`（可选参数标为 `oneOf [T, null]`）导致 Claude Code 无法调用工具的问题 (#85089)；修复来自连接或早期阶段的嵌套字段可能被编译为不存在的列的问题 (#88106)；修复 v0.64 保存含旧修订记录的问题时不生成新修订且 `GET /api/revision` 因修订快照 `card_schema` 升级返回 500 的问题 (#86251)。
