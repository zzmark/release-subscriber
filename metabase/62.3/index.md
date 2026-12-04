---
title: Metabase 62.3 更新总结
description: Metabase 开源版和商业版 62.3 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="62.3"
  date="2026-06-24"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.62.3"
/>

## 概览

本版提供解释搜索结果的调试 API，修复 MySQL、PlanetScale 升级后数据表不再可用，以及租户子集合故障。 [官网 Changelog](https://www.metabase.com/changelog/62#metabase-623)

## New Feature

- 可通过调试 API 查询某实体未出现在搜索结果中的原因。

## Bugfix / Security

- 修复升级到 1.62 后 MySQL 或 PlanetScale 中所有表被标记为非活动状态、导致图形界面问题失败的情况。
- 修复租户子集合的创建和浏览问题，以及近期变更导致的搜索排序质量下降。
