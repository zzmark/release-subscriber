---
title: Metabase 61.4 更新总结
description: Metabase 开源版和商业版 61.4 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="61.4"
  date="2026-06-08"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.61.4"
/>

## 概览

本版收紧会话属性与 MCP 查询工具的权限，修复日期筛选边界、多表查询和订阅附件中的报表问题。 [官网 Changelog](https://www.metabase.com/changelog/61#metabase-614)

## Bugfix / Security

- 会话属性端点移除 setup-token，MCP 的 create_query 工具新增权限检查，数据参考遵循沙箱限制。
- 修复时间戳列的 between 表达式漏掉范围上界，以及订阅邮件的 XLSX 附件中货币符号丢失的问题。
