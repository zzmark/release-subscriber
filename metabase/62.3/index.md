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

Metabase 62.3 新增搜索调试 API 并优化了 MCP 可视化选项、根集合创建与 SQL 防护技能调用，重点修复 MySQL/PlanetScale 升级至 62 后表被置为非活动状态的故障、租户子集合异常以及搜索排序退化问题。 [官网 Changelog](https://www.metabase.com/changelog/62#metabase-623)

## New Feature

- **搜索调试与 MCP 增强（OSS / Pro / Enterprise）**：新增搜索调试 API 以解释实体未出现在搜索结果中的原因 (#76233)；MCP 创建内容支持遵循显式传入的 `null` `collection_id` (#75727)，修正 MCP Apps 可视化选项 (#75876) 并重命名内联图表开关 (#75859)；管理员通知改按通知 ID 分组 (#75928)。
- **AI 防护技能优化（Pro/Enterprise）**：默认始终启用 SQL 防护技能以减少冗余工具调用 (#76176)，并修正转换功能升级页面的文案 (#74938)。

## Bugfix / Security

- **MySQL/PlanetScale 升级与搜索修复（OSS / Pro / Enterprise）**：修复升级至 1.62 后 MySQL/PlanetScale 所有表被标记为非活动状态导致图形界面问题失败的问题 (#75929)，以及近期变更导致的搜索结果排序质量下降 (#76174)。
- **多租户子集合修复（Pro/Enterprise）**：修复 62 版中无法正常创建和浏览租户子集合的问题 (#75968)。
