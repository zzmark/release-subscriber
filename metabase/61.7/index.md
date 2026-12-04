---
title: Metabase 61.7 更新总结
description: Metabase 开源版和商业版 61.7 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="61.7"
  date="2026-07-09"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.61.7"
/>

## 概览

本版更新随附依赖以纳入安全修复，同时改善 Metabot 处理大型数据库时的性能。 [官网 Changelog](https://www.metabase.com/changelog/61#metabase-617)

## New Feature

- MCP 的 create_question 和 create_dashboard 工具在显式传入空集合时可保存到根集合。

## Performance

- 改善 Metabot 处理大型数据库时的性能。

## Bugfix / Security

- 升级 Apache HTTP 客户端库、Jackson、Netty、DOMPurify 等依赖；修复升级后使用情况分析可能失效的问题。
