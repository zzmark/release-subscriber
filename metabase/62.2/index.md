---
title: Metabase 62.2 更新总结
description: Metabase 开源版和商业版 62.2 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="62.2"
  date="2026-06-17"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.62.2"
/>

## 概览

Metabase 62.2 扩展了 OAuth 管理端点、MCP 反向代理支持与 Data Studio Schema 查看器细节，大幅降低 Metabot 首次交互的 Token 消耗并带来 CPU 性能优化，同时修复 MariaDB 62.x 兼容性、MySQL 权限误删、依赖检查 OOM 及多项筛选器与 CSV 上传问题。 [官网 Changelog](https://www.metabase.com/changelog/62#metabase-622)

## New Feature

- **OAuth 管理、MCP 与告警增强（OSS / Pro / Enterprise）**：新增 OAuth 客户端和令牌管理端点 (#74933)；告警管理计入 Webhook 渠道 (#75379)；支持 MCP 服务器 URL 别名 (#75025) 并修复 TLS 终止代理后的 MCP OAuth 发现 (#75110)；为基于模型定义的指标提供值预览 (#75169)。
- **Data Studio 与 Schema 查看器改进（Pro/Enterprise）**：使 Schema 查看器字段顺序与表元数据视图一致 (#75716)，对 MongoDB、MySQL 等无 Schema 层级的数据库直接显示数据库名 (#75616)，并将表操作整理至省略号菜单 (#75202)。

## Performance

- **CPU 与依赖检查内存优化（OSS / Pro / Enterprise）**：纳入两项 CPU 性能改进 (#75554、#75534)，并处理依赖检查导致的内存耗尽问题 (#75748)。
- **Metabot 按需加载技能（Pro/Enterprise）**：改为按需加载 Metabot 技能 (#75249)，解决首次交互即消耗约 10 万个 Token 的开销问题 (#75069)。

## Bugfix / Security

- **数据库与权限修复（OSS / Pro / Enterprise）**：修复 MariaDB 无法运行 62.x（含升级与新实例，#75458）、MySQL 移除单表创建查询权限时误删整库权限 (#74956)、Apache Druid 间歇性报错 (#75310)，以及 CSV 上传因标准化列名冲突写入错误列的问题 (#72421)。
- **查询、可视化与嵌入修复**：修复 BigQuery 字段筛选器失效 (#75570，OSS / Pro / Enterprise)、SQL 字段筛选器相对日期未遵循报表时区 (#74542，OSS / Pro / Enterprise)、筛选器报 `Missing field-ids for parameter` 崩溃 (#75407，OSS / Pro / Enterprise)、时间线事件间歇性未渲染 (#75566，OSS / Pro / Enterprise)，以及接受 SSO 条款前访客嵌入选项持续不可用的问题 (#75793，Pro/Enterprise)。
