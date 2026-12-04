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

Metabase 63.20 面向开源版（`v0.63.20.x`）与商业版（`v1.63.20.x`），集中强化数据库连接与渲染安全校验，修复持久化模型缓存绕过沙箱限制的漏洞，并解决远程同步、Postgres JSON 展开同步、仪表板下钻与文档保存等问题。 [官网 Changelog](https://www.metabase.com/changelog/63#metabase-6320)

## New Feature

- **嵌入式问题按需重跑（Pro/Enterprise）**：关闭自动重新运行后，嵌入的问题仍可按需手动重新运行 (#83595)；移除嵌入首页的反馈表单 (#83930)。

## Bugfix / Security

- **连接参数、渲染与公开端点安全加固（OSS & Pro/Enterprise）**：渲染 PDF/PNG 时限制允许的链接和图片 URL 类型 (#82755)；加强 Snowflake、Databricks、Vertica、SQLite 与 Druid 的主机/端口及 JDBC 参数校验，阻断访问任意 URL/本地文件或实例化任意 Java 类的危险属性 (#83126, #83156, #83285, #82785, #83286)；公开数据透视查询错误响应不再泄露 SQL、名称、堆栈或列指纹 (#82531)；限制 `_metabase_metadata` 同步表仅可设置描述性元数据属性 (#83886)。
- **沙箱隔离、远程同步与权限修复（Pro/Enterprise）**：沙箱用户、身份模拟用户和数据库路由用户不再使用持久化模型缓存，防止借模型卡片绕过沙箱限制 (#82579)；修复 `mb git-sync` 冲突任务误标为上次同步 (#83683)与创建公开链接未标记仪表板变更 (#83004)；修复缺少根集合 Curate 管理权限时无法在现有文档保存新建图表 (#81837)。
- **数据库、查询与仪表板修复（OSS & Pro/Enterprise）**：修复 Postgres JSON 展开遇无 `SELECT` 权限列跳过整表同步 (#83790)、删除仪表板导致订阅永久丢失 (#81667)、从 0.55 升级后导出端点报 500 (#81323)，以及表格“更新仪表板筛选器”点击行为阻塞其他列下钻或分组 (#82956)。
