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

本版扩展 OAuth 管理和数据工作室的模式查看器，减少 Metabot 加载技能时的 token 消耗。 [官网 Changelog](https://www.metabase.com/changelog/62#metabase-622)

## New Feature

- 新增管理 OAuth 客户端和令牌的端点，提醒管理计入 Webhook 渠道。

## Performance

- Metabot 改为按需加载技能，减少首次交互需要的上下文。

## Bugfix / Security

- 修复 SQL 字段筛选器的相对日期忽略报表时区，以及 CSV 列名标准化后数据写入错误列的问题。
