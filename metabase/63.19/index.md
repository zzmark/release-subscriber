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

Metabase 63.19 面向开源版（`v0.63.19.x`）与商业版（`v1.63.19.x`），为自托管实例新增严重漏洞“立即升级”管理员横幅，修复嵌套卡片权限绕过、嵌入式已归档卡片数据泄露及 pgvector 数据库凭据明文入日志等安全隐患，并解决 Snowflake 连接池泄漏与大型 Schema 下 SQL 编辑器卡顿问题。 [官网 Changelog](https://www.metabase.com/changelog/63#metabase-6319)

## New Feature

- **安全告警横幅（OSS & Pro/Enterprise）**：自托管实例运行存在严重漏洞的版本时，向管理员展示“立即升级”提示横幅 (#82214)。
- **审计与嵌入兼容提醒（Pro/Enterprise）**：使用情况分析新增数据操作（Action）执行记录 (#82257)；Embedding SDK 向仍使用 React 18 的宿主应用发出即将要求 React 19 的提醒 (#82432)。

## Performance

- **SQL 编辑器与连接池稳定性优化（OSS & Pro/Enterprise）**：修复大型 Schema 下 SQL 编辑器按键响应较 v54 之前 Ace 编辑器慢约一倍、显示查询结果时更慢的性能退化 (#77377)，以及 Snowflake 驱动 HTTP 连接池泄漏导致所有查询阻塞直至重启的问题 (#83093)。
- **缓存策略修正（Pro/Enterprise）**：修复自适应缓存策略忽略“最短查询时长”而缓存全部查询 (#78340)，以及预先刷新按历史累计热度而非近期热度预热参数组合的问题 (#78341)。

## Bugfix / Security

- **权限、认证与凭据安全修复（OSS & Pro/Enterprise；嵌入、SAML 与远程同步为 Pro/Enterprise）**：修复嵌套卡片参数 `values_source_config.card_id` 权限绕过泄露私有卡片数据 (#82600)、嵌入式仪表板仍返回已归档卡片数据 (#82529)，以及应用日志明文泄露 `pgvector` / 语义搜索数据库凭据 (#82930)；修复 Auth0 的 SAML 单点注销缺少 `SessionIndex` (#77837)，以及远程同步重命名或移动集合时未同步更新内部条目路径 (#82865)。
- **嵌入组件、数据库与界面修复（OSS & Pro/Enterprise；Embedding SDK 与 Data Studio 为 Pro/Enterprise）**：修复 Embedding SDK 中 `mapQuestionClickActions` 自定义操作不显示 (#82832)、`InteractiveQuestion`/`StaticQuestion` 加载期闪现空状态 (#82693)及实体导航丢失点击筛选 (#82409)；修复已删除/归档表遗留外键阻塞 Data Studio 查找替换 (#82615)、非管理员无法创建提醒 (#78101)、自定义数据类型别名解析错误 (#62335)、订阅行图报“Series not found” (#82654)，以及新实例无个人集合时 `GET /api/collection` 返回 500 (#83130)。
