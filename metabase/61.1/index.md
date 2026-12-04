---
title: Metabase 61.1 更新总结
description: Metabase 开源版和商业版 61.1 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="61.1"
  date="2026-05-14"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.61.1"
/>

## 概览

Metabase 61.1 重点升级嵌入式分析、AI 治理与指标探索能力。Pro/Enterprise 版新增嵌入使用情况分析、模块化嵌入主题及 AI 分组权限、用量上限与自定义提示词；全版本支持跨数据源指标算术运算、Metabot 多步骤查询、MCP 新工具及 30 余项修复。 [官网 Changelog](https://www.metabase.com/changelog/61#metabase-611)

## New Feature

- **嵌入使用情况分析与主题（Pro/Enterprise）**：使用情况分析集合新增嵌入仪表板（支持按嵌入项、认证类型、租户及可选 PII 维度分析，查询日志新增数据库路由/身份模拟列）；支持在**管理 > 嵌入 > 主题**保存并一键应用外观主题 (#73535)。
- **JWT 访客嵌入与移动端体验**：支持通过 `guestEmbedProviderUri` 自动续期访客 JWT (#69010) 并在 JWT 正文传参 (#47486，OSS / Pro / Enterprise)；改进移动端模块化嵌入触控体验，新增 `useMetabot` 钩子自定义嵌入式 AI 聊天布局（Pro/Enterprise）。
- **AI 治理与 Metabot 定制（Pro/Enterprise）**：新增按用户组的 AI 工具权限与 Token/消息限额、AI 使用情况分析、Metabot 名称与图标自定义及分工具系统提示词；Metabot 查询能力扩展至自定义表达式、自定义列、联接与多步骤查询。
- **跨数据源指标算术运算与 MCP（OSS / Pro / Enterprise）**：指标浏览器支持跨表、跨数据库对指标做算术运算，新增“总计”选项卡与分群筛选，并调整为左键打开分组菜单、逗号分隔多指标输入；MCP 迁至独立设置页 (#73838)，新增 `create_question` / `create_dashboard` 工具 (#72742) 与 Cursor 直达按钮 (#72890)。
- **转换计费与远程同步（Pro/Enterprise / Cloud）**：转换改为按次计费（前 1,000 次免费）并支持停用而不删除作业；优化序列化可读文件名、跳过默认值及 Git 同步清理过期 YAML (#71583、#71544、#71739)。

## Performance

- **Oracle / SQL Server 权限查询去 N+1（OSS / Pro / Enterprise）**：实现 `current-user-table-privileges`，消除表权限检查中的 N+1 查询瓶颈 (#72043)。
- **Anthropic 提示词缓存（Pro/Enterprise）**：为 Anthropic 模型启用提示词缓存以降低延迟与重复上下文开销 (#72851)。

## Bugfix / Security

- **升级、同步与查询修复（OSS / Pro / Enterprise）**：修复 60→61 beta 升级失败 (#74047)、SQLite 外键无法同步 (#45788)、Snowflake UUID 列同步失败 (#71595)、MongoDB/MariaDB 等无 Schema 层级数据库访问 `/browse/databases/:id` 卡死 (#73928)、嵌套 JSON 查询错误 (#73776)、Athena 字段筛选器报错 (#47003)、MCP 生成非法 SQL Server 2019 语法 (#73483) 及 Slack 频道改名后订阅失效 (#19496)。
- **嵌入、权限与 AI 修复（Pro/Enterprise）**：修复 Embedding SDK 样式泄漏至宿主应用 (#72956)、认证状态钩子初始恒为 `null` (#73608)、商业版嵌入翻译端点配置竞态与错误 (#73927、#71279)、远程同步文档修订失败 (#72293)、数据库/Schema 权限视图误标细粒度权限 (#73520)、保存文档默认选中已停用 Library (#73538) 及“让 Metabot 修复”重置 SQL 变量 (#68991)。
