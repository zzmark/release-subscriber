---
title: Metabase 63.20 更新总结
description: Metabase 开源版和商业版 63.20 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="63.20"
  date="2026-10-19"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.63.20"
/>

## 概览

本版收紧数据库连接和公开数据透视端点的校验，修复模型缓存、远程同步和仪表板行为。 [官网 Changelog](https://www.metabase.com/changelog/63#metabase-6320)

## Bugfix / Security

- 限制 PDF 和 PNG 渲染使用的链接与图片地址，加强 Snowflake、Databricks、SQLite 和 JDBC 连接选项校验。
- 避免公开数据透视端点的错误响应泄露卡片 SQL 或列指纹，阻止受沙箱或身份模拟限制的用户经持久化模型缓存越权读取数据。
- 修复远程同步冲突重试、Postgres 列同步，以及删除仪表板导致订阅永久丢失的问题。
