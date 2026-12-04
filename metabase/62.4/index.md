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

Metabase CLI 支持 OAuth 登录，AI 使用情况分析可显示缓存的 token。本版还修复 MySQL 升级迁移和模块化嵌入的问题。 [官网 Changelog](https://www.metabase.com/changelog/62#metabase-624)

## New Feature

- 为 CLI 增加 OAuth 身份验证，在 AI 使用情况分析中显示缓存 token 的用量。

## Bugfix / Security

- 修复早期 62.x 版在 MySQL 8.4 上迁移失败的问题，以及嵌入式仪表板下钻后筛选值丢失的问题。
