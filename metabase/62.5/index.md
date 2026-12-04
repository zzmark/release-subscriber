---
title: Metabase 62.5 更新总结
description: Metabase 开源版和商业版 62.5 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="62.5"
  date="2026-07-16"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.62.5"
/>

## 概览

本版改进静态生成，修复权限图较大时创建数据库连接可能耗尽内存，以及仪表板卡片设置无法保存的问题。 [官网 Changelog](https://www.metabase.com/changelog/62#metabase-625)

## Bugfix / Security

- 修复大权限图导致新建数据库连接时内存耗尽的问题。
- 修复可视化编辑器中已更改的仪表板卡片设置在重载后还原的问题。
