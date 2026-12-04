---
title: Metabase 62.18 更新总结
description: Metabase 开源版和商业版 62.18 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="62.18"
  date="2026-08-26"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.62.18"
/>

## 概览

本版加强原生查询操作、通知及订阅测试的权限检查，修复向旧版 Metabase 导入序列化数据可能损坏内容的问题。 [官网 Changelog](https://www.metabase.com/changelog/62#metabase-6218)

## New Feature

- 嵌入功能允许指定多个备用字体。

## Bugfix / Security

- 使用 API 创建原生查询操作时检查原生查询权限；发送通知和使用内联渠道需要写入权限。
- 修复切换到组级权限时仍保留全部租户用户的 Metabot 访问权限，以及 Mongo 原生查询预览侧栏异常的问题。
