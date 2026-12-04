---
title: Metabase 63.19 更新总结
description: Metabase 开源版和商业版 63.19 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="63.19"
  date="2026-10-01"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.63.19"
/>

## 概览

本版为存在严重漏洞的自托管实例增加管理员提示，并修复嵌入、缓存和连接池问题。 [官网 Changelog](https://www.metabase.com/changelog/63#metabase-6319)

## New Feature

- 使用情况分析新增操作执行记录；嵌入 SDK 会向使用 React 18 的宿主应用提示后续的 React 19 要求。

## Performance

- 修复大型模式中 SQL 编辑器按键响应慢，以及 Snowflake HTTP 连接池泄漏导致查询被持续阻塞的问题。

## Bugfix / Security

- 修复嵌套卡片参数可能读取私有卡片数据、嵌入仪表板仍提供已归档卡片数据，以及日志可能记录语义搜索数据库凭据的问题。
- 修复自适应缓存策略忽略查询时长门槛和预热长期无访问参数组合的问题。
