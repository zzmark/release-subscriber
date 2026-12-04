---
title: Metabase 61.21 更新总结
description: Metabase 开源版和商业版 61.21 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="61.21"
  date="2026-09-01"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.61.21"
/>

## 概览

本版更新应用数据加密、订阅收件人校验和数据库健康检查，还修复 SSO 用户组同步和多种查询问题。 [官网 Changelog](https://www.metabase.com/changelog/61#metabase-6121)

## New Feature

- 已有数据的应用数据库支持使用 enable-encryption 命令执行加密，密码和重置令牌改存至 auth_identity。

## Performance

- 加载数据时省去多余的服务器往返请求，目标模式名称明确时在服务端筛选。

## Bugfix / Security

- 发送订阅与提醒前检查收件人允许名单；渲染通知邮件时转义参数及标题文本，恢复修订时检查其目标表权限。
