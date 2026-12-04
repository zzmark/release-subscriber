---
title: Metabase 62.4 更新总结
description: Metabase 开源版和商业版 62.4 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="62.4"
  date="2026-07-08"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.62.4"
/>

## 概览

Metabase 62.4 为 Metabase CLI 新增 OAuth 身份验证，并在 AI 使用情况分析中展示缓存 Token 用量，同时修复 MySQL 8.4 升级迁移失败、React Embedding SDK 下钻筛选与列标题编辑故障及 Metabot 无效查询问题。 [官网 Changelog](https://www.metabase.com/changelog/62#metabase-624)

## New Feature

- **Metabase CLI OAuth 登录与 MCP 改进（OSS / Pro / Enterprise）**：支持使用 OAuth 对 Metabase CLI 进行身份验证 (#75451)，并优化 `read_resource` 工具说明以提升 AI Agent 调用可靠性 (#76609)。
- **AI 使用情况分析与回复调整（Pro/Enterprise）**：在 AI 使用情况分析中展示缓存 Token 数据 (#76847)；Metabot 不再在 Markdown 回复中渲染图片 (#76280)。

## Bugfix / Security

- **MySQL 迁移修复（OSS / Pro / Enterprise）**：修复 v0.62.3.x 在 MySQL 上执行 `task_run_notification_id` 迁移报整数截断错误 (#76465)，以及 v0.62.2/v0.62.3 在 MySQL 8.4 上迁移失败的问题 (#76510)。
- **Embedding SDK 与 Metabot 修复（Pro/Enterprise）**：修复受控 `parameters` 属性泄漏至下钻目标仪表板导致点击筛选值丢失 (#76511)、编辑 React 模块化 Embedding SDK 渲染的原生 SQL 问题列标题触发致命错误 (#76455)，以及 Metabot 生成无效笔记本查询的问题 (#73676)。
