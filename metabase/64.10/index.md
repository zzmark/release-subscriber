---
title: Metabase 64.10 更新总结
description: Metabase 开源版和商业版 64.10 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="64.10"
  date="2026-12-04"
  release-label="LTS"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.64.10"
/>

## 概览

Metabase 64.10 是面向开源版（`v0.64.10.x`）与商业版（`v1.64.10.x`）的维护补丁版本，重点修复序列化导入、Data Studio 查找替换、安全中心状态更新、MCP `execute_sql` 参数声明及旧修订记录兼容问题。 [官网 Changelog](https://www.metabase.com/changelog/64#metabase-6410)

## Bugfix / Security

- **序列化与 Data Studio 修复（Pro/Enterprise）**：修复取消隐藏表导致序列化导入失败的问题 (#77628)，以及 Data Studio 查找替换后仍保留旧表名引用导致 SQL 问题失效的问题 (#83275)。
- **安全中心、MCP 与修订记录修复（OSS & Pro/Enterprise）**：修复安全公告拉取失败时安全中心忽略错误并仍更新 `last_checked_at` 的问题 (#86907)；修复 MCP `tools/list` 将可选工具参数声明为 `required`（`oneOf: [T, null]`）导致省略假值的客户端无法调用 `execute_sql` (#87066)；修复 v0.64 保存含旧修订记录的问题时不生成新修订且 `GET /api/revision` 因修订快照 `card_schema` 升级返回 500 的问题 (#86251)。
