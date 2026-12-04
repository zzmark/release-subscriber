---
title: Metabase 62.19 更新总结
description: Metabase 开源版和商业版 62.19 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="62.19"
  date="2026-09-01"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.62.19"
/>

## 概览

本版更新敏感设置和收件人信息的加密方式，并收紧转换数据源、身份验证和公开端点的权限检查。 [官网 Changelog](https://www.metabase.com/changelog/62#metabase-6219)

## New Feature

- 提供 enable-encryption 命令供已有数据的应用数据库使用，性能分析包加入完整日志。

## Performance

- 降低获取集合列表时标记个人集合的计算开销，去除加载数据时冗余的服务器往返请求。

## Bugfix / Security

- 通用 OIDC 提供程序检查 email_verified 声明，恢复修订时检查目标表权限，并在发送订阅与提醒前核对收件人允许名单。
