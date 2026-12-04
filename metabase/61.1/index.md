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

指标浏览器支持跨表、跨数据库计算指标。Pro 和 Enterprise 管理员可以按用户组控制 AI 工具和用量，也可以查看嵌入内容的使用情况。 [官网 Changelog](https://www.metabase.com/changelog/61#metabase-611)

## New Feature

- 指标表达式可以将两个数据源的指标相除，例如用收入除以日活跃用户数。
- 嵌入内容支持保存外观主题，访客嵌入可指定 JWT 刷新端点。主题功能仅限 Pro 和 Enterprise。
- 转换按实际运行次数计费，前 1,000 次免费。

## Bugfix / Security

- 修复 SQLite 外键关系同步失败，以及嵌入 SDK 样式影响宿主应用的问题。
