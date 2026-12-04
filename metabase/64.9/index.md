---
title: Metabase 64.9 更新总结
description: Metabase 开源版和商业版 64.9 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="64.9"
  date="2026-11-29"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.64.9"
/>

## 概览

64.9 调整 iframe 允许域名的匹配逻辑，并修复共享应用数据库时重复运行 schema 同步的问题。 [官网 Changelog](https://www.metabase.com/changelog/64#metabase-649)

## New Feature

- 嵌入页面匹配允许的 iframe 主机时，严格检查域名边界。

## Bugfix / Security

- 修复自定义地图无法从内网主机读取 GeoJSON，以及从未启用过加密的数据库无法执行 enable-encryption 的问题。
- 修复已设置密码的单点登录用户可能无法重置密码的问题。
- 合并共享应用数据库的实例或 Pod 发出的并发 sync_schema 请求。
