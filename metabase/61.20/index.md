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

Metabase 61.20 进一步收紧了原生查询数据操作（Action）、订阅测试、通知发送与连接模拟相关的权限校验，新增服务端会话密钥签名选项与多备用字体嵌入支持，并修复租户 Metabot 权限清理及查询日志和 Mongo 预览问题。 [官网 Changelog](https://www.metabase.com/changelog/61#metabase-6120)

## New Feature

- **服务端会话密钥签名（OSS / Pro / Enterprise）**：新增使用服务端密钥签署会话密钥的安全配置项 (#80046)。
- **嵌入式多备用字体（Pro/Enterprise）**：嵌入配置支持指定多个备用字体，不再限于单一字体 (#80442)。

## Bugfix / Security

- **API、通知与模拟权限加固**：通过 API 创建原生查询数据操作（Action）须具备原生查询权限 (#80612，OSS / Pro / Enterprise)；为测试订阅端点增加权限校验 (#80136，OSS / Pro / Enterprise)；发送通知和使用内联渠道要求写入权限 (#80069，OSS / Pro / Enterprise)；拒绝与驱动默认角色哨兵值相同的模拟角色 (#80616，Pro/Enterprise)。
- **权限清理与数据库查询修复**：修复切换到组级权限时未清除“所有租户用户” Metabot 访问权限的问题 (#80394，Pro/Enterprise)；修复保存查询执行信息时将字符串值误作标识符引用的问题 (#74468，OSS / Pro / Enterprise)，以及移除默认行数限制后 Mongo 原生查询预览侧栏异常的问题 (#80395，OSS / Pro / Enterprise)。
