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

Metabase 65.7（开源版 `v0.65.7.x` 与 Pro/Enterprise 商业版 `v1.65.7.x`）重点修复多阶段连接查询的 1,000 倍以上性能回归与集群重复 `sync_schema` 问题，收紧 iframe 嵌入域名边界与 OAuth 刷新作用域校验，并恢复内部主机 GeoJSON 地图与 MCP `execute_sql` 客户端兼容。[官网 Changelog](https://www.metabase.com/changelog/65#metabase-657)

## Performance

- **消除多阶段模型连接严重慢查询（OSS & Pro/Enterprise）**：修复模型连接多阶段已保存问题时，基于该模型的问题在 v1.65 中执行耗时上升至 1,000 倍以上的回归 (#87571)。
- **合并多实例重复同步请求（OSS & Pro/Enterprise）**：修复共享同一应用数据库的多个实例或 Pod 并发执行未合并 `sync_schema` 请求的问题 (#87018)。

## Bugfix / Security

- **嵌入与 OAuth 安全加固（OSS & Pro/Enterprise）**：匹配允许嵌入 iframe 的主机白名单时严格校验域名边界 (#87466)；OAuth 刷新请求按授权流程收窄作用域，被拒时返回 `invalid_scope` (#84704)，并在无作用域刷新时绑定 MCP 资源 (#87719)。
- **管理、SSO、MCP 与驱动修复（OSS & Pro/Enterprise）**：修复自 63.19/64.1 起自定义地图无法从内部主机加载 GeoJSON (#87819)、对从未加密数据库执行 `enable-encryption` 失败 (#82786)、自 v58 起未用密码登录的 SSO 用户无法重置密码 (#87226，Pro/Enterprise)、MCP `tools/list` 将可选参数误标为必填导致部分客户端无法运行 `execute_sql` (#87066)，以及升级 MongoDB Java 驱动至 5.12+ 完整兼容 MongoDB 9.0 (#87472)。
