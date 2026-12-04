---
title: Metabase 61.5 更新总结
description: Metabase 开源版和商业版 61.5 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="61.5"
  date="2026-06-17"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.61.5"
/>

## 概览

本版更新 MCP 服务发现及保存位置提示，修复仅启用 OIDC 时无法禁用密码登录的问题。 [官网 Changelog](https://www.metabase.com/changelog/61#metabase-615)

## New Feature

- MCP 会显示问题保存到哪个集合，默认保存到个人集合；在代理后部署时支持 OAuth 发现。

## Bugfix / Security

- 修复原生 SQL 编辑器搜索时忽略所选数据库的问题。
