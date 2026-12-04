---
title: Metabase 63.17 更新总结
description: Metabase 开源版和商业版 63.17 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="63.17"
  date="2026-09-10"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.63.17"
/>

## 概览

本版调整旧版明文数据的启动处理，加强查询与转换权限检查，并修复多种数据库驱动问题。 [官网 Changelog](https://www.metabase.com/changelog/63#metabase-6317)

## New Feature

- 新增 MB_DISABLE_LEGACY_STARTUP_ENCRYPTION，可在发现旧版明文时阻止启动。

## Performance

- 优化 SQL 参数处理，避免无参数时访问数据仓库，并修复 BigQuery 宽结果集导出 CSV 的性能回归。

## Bugfix / Security

- 校验 LDAP 服务器证书，在 JDBC 驱动中限制模拟身份的查询执行多条语句，并修复借助 Metabot 绕过原生问题权限的问题。
- 修复 MongoDB 嵌套字段投影与联动筛选，以及 SQL Server 无法连接部分 Fabric 或 Synapse 实例的问题。
