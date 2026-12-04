---
title: Metabase 62.7 更新总结
description: Metabase 开源版和商业版 62.7 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="62.7"
  date="2026-07-29"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.62.7"
/>

## 概览

本版主要降低权限请求和数据库健康检查的成本，并修复 Metabot 同比增长查询。 [官网 Changelog](https://www.metabase.com/changelog/62#metabase-627)

## Performance

- 降低权限请求的内存占用，减少每个数据库运行健康检查的总次数。

## Bugfix / Security

- 修复 Metabot 同比增长查询在聚合时报告“需要数值”的问题。
