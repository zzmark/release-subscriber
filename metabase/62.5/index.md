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

Metabase 62.5 改进了静态生成能力，修复大权限图场景下新建数据库连接导致内存耗尽的问题，以及可视化编辑器修改仪表板卡片设置后无法持久化保存的故障。 [官网 Changelog](https://www.metabase.com/changelog/62#metabase-625)

## Performance

- **大权限图内存溢出修复与静态生成改进（OSS / Pro / Enterprise）**：修复权限图较大时创建数据库连接可能触发 OOM 的问题 (#76644)，并改进静态生成逻辑 (#77225)。

## Bugfix / Security

- **可视化编辑器持久化修复（OSS / Pro / Enterprise）**：修复可视化编辑器中对仪表板卡片可视化设置的更改未能保存、页面重新加载后还原的问题 (#76819)。
