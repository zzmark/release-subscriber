---
title: Metabase 63.22 更新总结
description: Metabase 开源版和商业版 63.22 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="63.22"
  date="2026-10-27"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.63.22"
/>

## 概览

本版收紧沙箱响应、HTTP 请求头和授权回调的数据处理，并更新数据库驱动。 [官网 Changelog](https://www.metabase.com/changelog/63#metabase-6322)

## Bugfix / Security

- 从沙箱响应移除列指纹，改进请求头校验；OAuth 授权决策请求省略 Referer。
- 修复失败连接遗留空连接池的问题；Databricks 驱动可按配置使用 Thrift 客户端。
- 以半连接处理一对多联接后的链式筛选约束。
