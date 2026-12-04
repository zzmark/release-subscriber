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

Metabase 63.15 是面向开源版（`v0.63.15.x`）与商业版（`v1.63.15.x`）的安全加固与维护版本，新增服务端会话密钥签名设置、改进嵌入式 SAML 弹窗与多后备字体能力，并收紧原生查询数据操作（Action）、通知、测试订阅、身份模拟与序列化跨版本导入的安全校验。 [官网 Changelog](https://www.metabase.com/changelog/63#metabase-6315)

## New Feature

- **会话安全设置（OSS & Pro/Enterprise）**：新增使用服务端密钥签署会话密钥的设置 (#80046)。
- **嵌入式分析改进（Pro/Enterprise）**：允许将 Embedding SDK 指定为 SAML 弹窗目标 (#80479)，并支持为嵌入内容配置多个后备字体 (#80442)。

## Bugfix / Security

- **权限边界与身份模拟加固（OSS & Pro/Enterprise；身份模拟与多租户/Metabot 为 Pro/Enterprise）**：通过 API 编写原生查询数据操作（Action）须具备原生查询权限 (#80612)；测试订阅端点新增权限校验 (#80136)；发送通知或使用内联渠道要求写权限 (#80069)；拒绝将身份模拟角色设为驱动默认角色保留值 (#80616)；修复从“所有租户用户”切换为按组授权后 Metabot 访问权限未清除的问题 (#80394)。
- **数据库与运维修复（OSS & Pro/Enterprise；序列化为 Pro/Enterprise）**：修复移除默认行数限制后 Mongo 原生查询预览侧栏异常 (#80395)、保存查询执行信息时误将字符串值当作标识符加引号 (#74468)，以及向较旧版本导入序列化数据时无警告损坏内容的问题 (#78849)。
