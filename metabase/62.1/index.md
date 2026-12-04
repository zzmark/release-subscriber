---
title: Metabase 62.1 更新总结
description: Metabase 开源版和商业版 62.1 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="62.1"
  date="2026-06-08"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.62.1"
/>

## 概览

本版推出 Metabase CLI、集中提醒管理和官方 AI 连接器。Pro 和 Enterprise 用户还可创建自定义可视化，在数据工作室查看数据库实体关系图。 [官网 Changelog](https://www.metabase.com/changelog/62#metabase-621)

## Breaking Change

- 旧版 Druid 驱动已弃用。上游建议改用 Druid JDBC 连接器。

## New Feature

- Metabase CLI 可创建仪表板、指标和转换。MCP 服务新增读取实体、创建集合和执行 SQL 的工具。
- 管理员可以批量编辑或删除提醒，并配置仪表板等界面允许加载图片的来源。
- 模块化嵌入支持程序化更新已显示的筛选条件，并改用 POST 传递 JWT。
