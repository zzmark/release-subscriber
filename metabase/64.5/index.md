---
title: Metabase 64.5 更新总结
description: Metabase 开源版和商业版 64.5 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="64.5"
  date="2026-11-13"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.64.5"
/>

## 概览

64.5 增加 SQL 解析超时配置，收紧原生查询和连接参数校验，并修复 ClickHouse 只读连接回归。 [官网 Changelog](https://www.metabase.com/changelog/64#metabase-645)

## New Feature

- 可通过 MB_SQL_PARSING_TIMEOUT_MS 设置 SQL 解析超时，默认 30 秒。仪表板改用新的卡片级筛选器界面。

## Bugfix / Security

- 加强模拟身份执行原生查询时的逐阶段校验，限制 Metabot 向没有原生查询权限的用户提供 SQL 工具。
- 校验 JDBC 连接参数与 pgvector URL；在 Metabase Cloud 禁止不携带令牌的 Snowflake 工作负载身份联合。
- 修复远程同步冲突后的重试、ClickHouse 只读连接，以及模拟身份查询校验增加 10 至 40 秒延迟的问题。
