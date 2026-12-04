---
title: Metabase 61.20 更新总结
description: Metabase 开源版和商业版 61.20 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="61.20"
  date="2026-08-26"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.61.20"
/>

## 概览

本版加强对原生查询操作、订阅测试和发送通知的权限检查，并增加会话密钥签名设置。 [官网 Changelog](https://www.metabase.com/changelog/61#metabase-6120)

## New Feature

- 可通过设置启用服务端密钥为会话密钥签名，嵌入界面支持指定多个备用字体。

## Bugfix / Security

- 修复切换到组级权限后仍保留全部租户用户的 Metabot 访问权限，以及移除默认行数限制后 Mongo 原生查询预览异常的问题。
