---
title: Metabase 65.8 更新总结
description: Metabase 开源版和商业版 65.8 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="65.8"
  date="2026-12-04"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.65.8"
/>

## 概览

Metabase 65.8（开源版 `v0.65.8.x` 与 Pro/Enterprise 商业版 `v1.65.8.x`）是一个聚焦稳定性与性能回归的补丁版本，修复了 Postgres CTE 查询性能回归、安全中心公告检查状态更新、序列化导入与旧问题修订记录 500 错误四类问题。[官网 Changelog](https://www.metabase.com/changelog/65#metabase-658)

## Performance

- **Postgres 分阶段 CTE 查询性能回归（OSS & Pro/Enterprise）**：修复 v65 引入的 Postgres 分阶段查询公用表表达式（CTE）性能回归 (#87946)。

## Bugfix / Security

- **安全中心与序列化修复**：修复安全中心获取安全公告失败时仍更新 `last_checked_at` 且忽略失败的问题 (#86907，OSS & Pro/Enterprise)；修复取消隐藏数据表后导致序列化导入失败的问题 (#77628，Pro/Enterprise)。
- **旧问题修订记录修复（OSS & Pro/Enterprise）**：修复保存带有旧修订记录的问题时未生成新修订且 `GET /api/revision` 因修订快照 `card_schema` 升级返回 HTTP 500 的问题 (#86251)。
