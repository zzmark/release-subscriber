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

Metabase 62.7 重点优化权限请求的内存开销与处理效率，降低数据库健康检查频次，并修复 Metabot 同比增长查询报错问题。 [官网 Changelog](https://www.metabase.com/changelog/62#metabase-627)

## Performance

- **权限处理与健康检查优化（OSS / Pro / Enterprise）**：降低权限请求的内存占用 (#78723)、改进权限处理逻辑 (#78811)，并减少每个数据库执行健康检查的总次数 (#78813)。

## Bugfix / Security

- **Metabot 同比增长查询修复（Pro/Enterprise）**：修复 Metabot 执行同比增长查询时报错“expects a number in aggregation”（聚合需要数值）的问题 (#78494)。
