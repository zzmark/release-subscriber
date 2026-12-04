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

Metabase 62.18 加强了原生查询数据操作（Action）、订阅测试、通知发送与连接模拟相关的权限检查，支持嵌入配置多个备用字体，并修复跨版本序列化导入损坏内容、租户 Metabot 权限清理及 Mongo 预览侧栏异常问题。 [官网 Changelog](https://www.metabase.com/changelog/62#metabase-6218)

## New Feature

- **嵌入式多备用字体（Pro/Enterprise）**：嵌入配置支持指定多个备用字体，不再限于单一字体 (#80442)。

## Bugfix / Security

- **API、通知与模拟权限加固**：通过 API 创建原生查询数据操作（Action）须具备原生查询权限 (#80612，OSS / Pro / Enterprise)；为测试订阅端点增加权限检查 (#80136，OSS / Pro / Enterprise)；发送通知和使用内联渠道要求写入权限 (#80069，OSS / Pro / Enterprise)；拒绝与驱动默认角色哨兵值相同的模拟角色 (#80616，Pro/Enterprise)。
- **序列化、权限清理与查询修复**：修复将序列化数据导入旧版 Metabase 时可能无警告损坏内容 (#78849，Pro/Enterprise)、切换到组级权限时未清除“所有租户用户”的 Metabot 访问权限 (#80394，Pro/Enterprise)、保存查询执行信息时将字符串误作标识符引用 (#74468，OSS / Pro / Enterprise)，以及移除默认行数限制后 Mongo 原生查询预览侧栏异常的问题 (#80395，OSS / Pro / Enterprise)。
