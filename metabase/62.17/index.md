---
title: Metabase 62.17 更新总结
description: Metabase 开源版和商业版 62.17 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="62.17"
  date="2026-08-19"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.62.17"
/>

## 概览

Metabase 62.17 是安全加固版本，收紧了 API 调用规范、问题依赖链集合查看权限及序列化导出密钥处理，新增数据库连接网络白名单控制，并修复多目录 Databricks 同步缓慢、依赖回填内存耗尽、缓存失效及 Embedding SDK 崩溃等问题。部分安全变更已先通过 JAR 和 Docker 镜像发布。 [官网 Changelog](https://www.metabase.com/changelog/62#metabase-6217)

## Breaking Change

- **API 调用规范与导出参数校验（OSS / Pro / Enterprise）**：不再支持未文档化或前端非必需的 API 用法；`/api/card/{card-id}/query/{export-format}` 端点现要求 `parameters` 数组中每个参数包含非空 `id`（可从 `GET /api/card/{card-id}` 获取）。
- **全链路集合查看权限检查（OSS / Pro / Enterprise）**：用户须对问题依赖链上的全部模型、指标及其他问题所在集合具备“查看”权限，否则卡片将报权限错误。
- **序列化导出移除数据库密钥（Pro/Enterprise）**：序列化导出不再包含数据库密钥，既有导入流程保持兼容。

## New Feature

- **数据库连接网络白名单（OSS / Pro / Enterprise）**：新增 `warehouse-allowed-hosts` 设置，用于控制 Metabase 允许连接的网络范围 (#79181)。

## Performance

- **Databricks 同步与内存稳定性优化（OSS / Pro / Enterprise）**：修复大规模多目录 Databricks 部署因 `IN` 元组比较导致每个 Schema 字段同步耗时约 3.5 分钟的瓶颈 (#79504)，以及依赖回填任务导致大型实例每小时内存耗尽崩溃的问题 (#79362)。

## Bugfix / Security

- **数据库、查询与缓存修复（OSS / Pro / Enterprise）**：修复 SQL Server 报表时区非 UTC 时 `datetimeoffset` “今天”筛选返回错误行 (#78612)、更新卡片后查询缓存停止返回缓存结果 (#78689)、Mongo/MariaDB 等无 Schema 层级数据库访问 `/browse/databases/:id` 页面卡死 (#73928)、BigQuery 超 1 MB 查询暴露底层技术错误 (#79019)、查询超时断言报错 (#66655) 及 SC-2026-015 误报通知 (#79404)。
- **商业版权限与嵌入修复（Pro/Enterprise）**：修复 Customer RCLS 权限组用户无法使用指标 (#76044)、嵌入式应用无法复制内容至剪贴板 (#80067)，以及 Embedding SDK 调整仪表板表格列宽触发循环更新崩溃的问题 (#78557)。
