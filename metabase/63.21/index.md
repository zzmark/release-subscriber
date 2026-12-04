---
title: Metabase 63.21 更新总结
description: Metabase 开源版和商业版 63.21 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="63.21"
  date="2026-10-27"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.63.21"
/>

## 概览

本版增加停止支持提示和文件路径配置，并调整沙箱、查询和可视化的处理。 [官网 Changelog](https://www.metabase.com/changelog/63#metabase-6321)

## New Feature

- 更新设置和安全中心会提示版本终止支持；管理员可以配置可读和可写路径，限制也适用于 SQLite 数据库文件。
- 重新设计 SAML 与 OIDC 设置页面。

## Bugfix / Security

- 加强沙箱配置和 SQLite 序列化数据校验，避免 H2 迁移工具复制会话。
- 修复按模式授权后上传 CSV 导致后续上传权限丢失，以及导入集合导致已有自定义可视化失效的问题。
