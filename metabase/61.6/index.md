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

Metabase 61.6 修复数据库同步过程中因全表加载权限数据导致的内存耗尽问题，并解决 SQLite 问题保存后丢失自定义列类型的故障。 [官网 Changelog](https://www.metabase.com/changelog/61#metabase-616)

## Performance

- **避免同步默认表权限时内存耗尽（OSS / Pro / Enterprise）**：修复 `set-default-table-permissions!` 在数据库同步期间加载该数据库整张 `data_permissions` 表导致的 OOM 问题 (#76077)。

## Bugfix / Security

- **SQLite 自定义列类型持久化修复（OSS / Pro / Enterprise）**：修复保存基于 SQLite 数据库的问题后，自定义列类型未被保留的问题 (#75604)。
