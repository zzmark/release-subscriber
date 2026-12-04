---
title: Metabase 64.9 更新总结
description: Metabase 开源版和商业版 64.9 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="64.9"
  date="2026-11-29"
  release-label="LTS"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.64.9"
/>

## 概览

Metabase 64.9 面向开源版（`v0.64.9.x`）与商业版（`v1.64.9.x`），加强嵌入 iframe 允许主机的域名边界校验，合并多实例并发 Schema 同步请求，并修复自定义地图加载内网 GeoJSON、首次加密应用数据库及 SSO 用户重置密码问题。 [官网 Changelog](https://www.metabase.com/changelog/64#metabase-649)

## Performance

- **多实例 Schema 同步去重（OSS & Pro/Enterprise）**：合并共享同一应用数据库的多个实例或 Pod 发出的 `sync_schema` 请求，避免重复并发同步带来的数据库负载 (#87018)。

## Bugfix / Security

- **嵌入与认证安全修复（OSS & Pro/Enterprise；SSO 与交互式嵌入为 Pro/Enterprise）**：匹配允许的 iframe 主机时强制检查域名边界，防止前缀绕过 (#87466)；修复自 v58 起未用密码登录的 SSO 用户即使已设置密码仍无法重置密码的问题 (#87226)。
- **管理与加密命令修复（OSS & Pro/Enterprise）**：修复自 63.19 和 64.1 起自定义地图无法从内部主机加载 GeoJSON 的回归 (#87819)，以及对从未加密过的数据库运行 `enable-encryption` 失败的问题 (#82786)。
