---
title: Metabase 65.3 更新总结
description: Metabase 开源版和商业版 65.3 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="65.3"
  date="2026-11-06"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.65.3"
/>

## 概览

65.3 调整了数据库连接校验、Metabot 权限和原生查询编辑器，并修复身份模拟查询变慢的问题。 [官网 Changelog](https://www.metabase.com/changelog/65#metabase-653)

## New Feature

- 可通过 `MB_SQL_PARSING_TIMEOUT_MS` 配置 SQL 解析超时，默认值为 30,000 毫秒。
- 原生查询编辑器在多个数据库之间允许用户自行选择。仪表板支持在卡片上配置筛选器。

## Bugfix / Security

- 修复身份模拟校验为每次查询额外增加 10 至 40 秒延迟的问题，以及 ClickHouse 只读连接在补丁升级后失败的问题。
- 加强 JDBC 连接参数校验；Metabase Cloud 禁用无令牌的 Snowflake 工作负载身份联合。Metabot 仅向有原生查询权限的用户提供 SQL 工具。
- 修复启用新 SSO 用户通知后管理员仍收不到邮件的问题。
