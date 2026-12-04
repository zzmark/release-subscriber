---
title: Metabase 64.3 更新总结
description: Metabase 开源版和商业版 64.3 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="64.3"
  date="2026-10-27"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.64.3"
/>

## 概览

64.3 增加停止支持提示，限制 MCP 权限和透视表规模，并修复数据沙箱与行级权限问题。 [官网 Changelog](https://www.metabase.com/changelog/64#metabase-643)

## New Feature

- 更新设置和安全中心会提示当前版本已经或即将停止支持。Metabot 和 MCP 搜索提高了资料库内容的优先级。
- 透视表的分组组合上限为 4,096，以控制高维查询的内存消耗。

## Bugfix / Security

- 限制 MCP OAuth 令牌的访问范围，并校验 SQLite 路径和托管实例的序列化导入。
- 收紧数据沙箱下的原生 SQL 权限，阻止查询敏感列，减少错误响应与查询结果中的内部信息泄露。
- 修复部分透视表聚合、趋势卡片、订阅立即发送和自定义可视化导入问题。
