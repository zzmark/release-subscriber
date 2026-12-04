---
title: Metabase 63.18 更新总结
description: Metabase 开源版和商业版 63.18 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="63.18"
  date="2026-09-16"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.63.18"
/>

## 概览

本版修复行列级安全策略可能意外放行数据的问题，并调整远程同步与 MCP 查询。 [官网 Changelog](https://www.metabase.com/changelog/63#metabase-6318)

## New Feature

- 嵌入 SDK 允许向 EditableDashboard 传入 dataPicker。

## Bugfix / Security

- 修复简单行列级安全策略无法比较列值与用户属性时错误返回所有行的问题。
- 修复 Windows 上远程同步推送失败、H2 迁移遗漏转换表，以及取消选择部分列后数据透视表无法运行的问题。
- 修复 MCP 在子路径部署时的 OAuth 表单地址、搜索响应模式和 SQL Server 查询生成。
