---
title: Metabase 64.4 更新总结
description: Metabase 开源版和商业版 64.4 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="64.4"
  date="2026-10-30"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.64.4"
/>

## 概览

64.4 改进 Athena 同步与仪表板筛选性能，修复 ClickHouse 26.9 兼容性及多种数据库连接问题。 [官网 Changelog](https://www.metabase.com/changelog/64#metabase-644)

## New Feature

- 可直接使用 `java -jar metabase.jar` 启动并使用 Snowflake 驱动，无须额外的 JVM 开放模块参数。
- 远程同步的只读表在数据模型页面禁用编辑控件，并向使用 React 18 的嵌入宿主应用管理员显示提示。

## Performance

- 含下划线的 Athena 数据库名称不再触发反复扫描目录。关联筛选器或带锁定参数的嵌入查询减少了重复行和临时存储。

## Bugfix / Security

- 修复 ClickHouse 26.9 兼容性、Azure Databricks 大文件下载和 Snowflake RSA 身份验证问题。
- 修复执行审计记录丢失、原生透视表超过 10,000 行时无法渲染，以及部分日期筛选器未传入 Metabot 问题链接的问题。
