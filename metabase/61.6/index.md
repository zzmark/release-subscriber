---
title: Metabase 61.6 更新总结
description: Metabase 开源版和商业版 61.6 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="61.6"
  date="2026-06-24"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.61.6"
/>

## 概览

本版修复数据库同步占用过多内存，以及 SQLite 问题保存后丢失自定义列类型的问题。 [官网 Changelog](https://www.metabase.com/changelog/61#metabase-616)

## Performance

- 同步默认表权限时，避免加载该数据库的整张 data_permissions 表而耗尽内存。

## Bugfix / Security

- 修复保存基于 SQLite 的问题后，自定义列类型没有保留的问题。
