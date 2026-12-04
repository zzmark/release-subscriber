---
title: Metabase 64.10 更新总结
description: Metabase 开源版和商业版 64.10 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="64.10"
  date="2026-12-04"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.64.10"
/>

## 概览

64.10 修复序列化导入、SQL 问题编辑和 MCP 工具调用中的兼容性问题。 [官网 Changelog](https://www.metabase.com/changelog/64#metabase-6410)

## Bugfix / Security

- 修复取消隐藏表后序列化导入失败，以及安全中心未能获取公告却仍更新最后检查时间的问题。
- 修复 MCP 将可选工具参数声明为必填，导致部分客户端无法运行 `execute_sql` 的问题。
- 修复旧问题修订无法保存或读取，以及 Data Studio 查找和替换遗留旧表名的问题。
