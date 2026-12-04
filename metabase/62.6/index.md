---
title: Metabase 62.6 更新总结
description: Metabase 开源版和商业版 62.6 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="62.6"
  date="2026-07-28"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.62.6"
/>

## 概览

本版修复 BigQuery 字段同步和订阅发送问题，调整 SDK v62 发布时的 npm 标签。 [官网 Changelog](https://www.metabase.com/changelog/62#metabase-626)

## Bugfix / Security

- 截断 BigQuery 字段描述查询中的 data_type，避免同步时耗尽内存。
- 移除字符串筛选器的默认值后，订阅可继续发送。单行数据无法解密时将其重置为空值，其余行继续处理。
