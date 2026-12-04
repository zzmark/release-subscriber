---
title: Metabase 63.16 更新总结
description: Metabase 开源版和商业版 63.16 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="63.16"
  date="2026-09-01"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.63.16"
/>

## 概览

本版调整应用数据库加密方式，加强 JWT、OIDC、嵌入认证和通知安全，并优化元数据加载。 [官网 Changelog](https://www.metabase.com/changelog/63#metabase-6316)

## Breaking Change

- Metabase 停止在启动时自动加密已有的应用数据库。需要加密时应显式运行 enable-encryption。

## Performance

- 在服务端筛选具有确切名称的数据库模式，并减少加载数据所需的往返请求。

## Bugfix / Security

- 加密订阅与提醒的收件人信息并在发送时检查邮件允许列表。修复 JWT 分组声明处理和 OIDC 邮箱验证问题。
- 校验 SAML 弹窗来源，限制公开和嵌入查询暴露的参数字段，并修复仪表板邮件标题卡片中的不安全内容。
