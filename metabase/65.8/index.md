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

65.8 修复了序列化导入、安全公告检查、Postgres 查询性能和旧问题修订记录四类问题。[官网 Changelog](https://www.metabase.com/changelog/65#metabase-658) 同时提供开源版 `v0.65.8.x` 和商业版 `v1.65.8.x` 的镜像及 JAR。

## Performance

- 修复 Postgres 分阶段查询使用 CTE 时的性能回归。

## Bugfix / Security

- 修复取消隐藏表后序列化导入失败的问题。
- 修复安全中心获取公告失败时仍更新最后检查时间的问题。
- 修复保存带有旧修订记录的问题时无法创建新修订，以及读取修订记录返回 HTTP 500 的问题。
