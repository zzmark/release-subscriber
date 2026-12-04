---
title: Metabase 61.3 更新总结
description: Metabase 开源版和商业版 61.3 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="61.3"
  date="2026-06-03"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.61.3"
/>

## 概览

管理员可以购买 Metabot AI。此版还调整 AI 使用情况分析，修复从 v59 直接升级到 v61 时的迁移失败。 [官网 Changelog](https://www.metabase.com/changelog/61#metabase-613)

## New Feature

- AI 使用情况分析支持按个人资料、用户名和 IP 地址对会话排序，日期筛选器遵循数据保留期。

## Bugfix / Security

- 修复渲染迷你条形图时抛出异常，导致 Slack 或邮件通知失败的问题。
- 修复 UUID 列使用值与标签映射时，搜索框筛选器返回 HTTP 500 的问题。
