---
title: Metabase 63.15 更新总结
description: Metabase 开源版和商业版 63.15 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="63.15"
  date="2026-08-26"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.63.15"
/>

## 概览

本版加强会话、通知和序列化导入的安全检查，改进嵌入式 SAML 与字体配置。 [官网 Changelog](https://www.metabase.com/changelog/63#metabase-6315)

## New Feature

- 增加服务端签署会话密钥的设置，嵌入 SDK 可以作为 SAML 弹窗目标；嵌入内容可指定多个后备字体。

## Bugfix / Security

- 校验测试订阅的权限，并对发送通知或使用内联渠道要求写权限。
- 阻止将身份模拟角色设为保留值，修复向旧版本导入序列化数据可能无警告损坏内容的问题。
