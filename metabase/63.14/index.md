---
title: Metabase 63.14 更新总结
description: Metabase 开源版和商业版 63.14 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="63.14"
  date="2026-08-20"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.63.14"
/>

## 概览

Metabase 63.14 面向开源版（`v0.63.14.x`）与商业版（`v1.63.14.x`），聚焦安全性加固并汇总此前仅以 JAR/Docker 小版本发布的变更。升级前须重点评估三项破坏性变更：导出 API 要求非空参数 ID、整条依赖链强制校验集合“查看”权限，以及序列化导出剥离数据库密钥。 [官网 Changelog](https://www.metabase.com/changelog/63#metabase-6314)

## Breaking Change

- **API 参数与调用方式收紧（OSS & Pro/Enterprise）**：不再支持未公开或前端非必需的 API 用法；`/api/card/{card-id}/query/{export-format}` 端点要求 `parameters` 数组中每个参数提供非空 `id`（可从 `GET /api/card/{card-id}` 返回的参数数组获取 UUID）。
- **依赖链集合查看权限校验（OSS & Pro/Enterprise）**：用户须对问题整条依赖链上的模型、指标与其他问题所在集合均具备“查看”权限，否则返回权限错误。
- **序列化导出移除密钥（Pro/Enterprise）**：序列化导出不再包含数据库密钥，但仍支持导入。

## New Feature

- **网络安全控制与工作流改进（OSS & Pro/Enterprise；嵌入复制为 Pro/Enterprise）**：新增 `warehouse-allowed-hosts` 设置限制 Metabase 可连接的仓库网络 (#79181)；安全公告清晰标注受影响版本范围 (#78649)；BigQuery 在客户端拦截过大查询 (#79019)；允许嵌入应用复制到剪贴板 (#80067)；仪表板新建问题时的查询构建器更充分利用屏幕空间 (#77270)。
- **AI 提供商与模型扩展（Pro/Enterprise）**：Metabot 新增 Mistral (#78521)与 Z.AI (#78253)提供商，并通过 OpenRouter 支持 Kimi K3、DeepSeek V4 Flash 0731、DeepSeek V4 Pro、Mistral Medium 3.5 及 GLM-5.2。

## Performance

- **元数据、集合与字段同步优化（OSS & Pro/Enterprise）**：优化无 Schema 层级的数据库元数据端点响应载荷 (#73928)，提升 `GET /api/collection` (#79073)和字段值处理性能 (#79132)，并修复多目录大型 Databricks 实例因 `IN` 元组比较导致每个 Schema 字段同步耗时约 3.5 分钟的问题 (#79504)。

## Bugfix / Security

- **权限、数据脱敏与公告修复（OSS & Pro/Enterprise；RCLS 为 Pro/Enterprise）**：过滤卡片 API 返回的创建者字段 (#79065)；修复 RCLS 行列级安全权限组用户无法使用指标 (#76044)，以及 v1.58 误报 `SC-2026-015` 通知 (#79404)。
- **Embedding SDK 与多租户修复（Pro/Enterprise）**：修复仪表板调列宽触发 `ResizeObserver` 循环致卡片崩溃 (#78557)、`targetCollection="tenant"` 静默回退至默认根集合“Our Analytics”致租户用户无法保存 (#77709)，以及嵌入式 `editableDashboard` 编辑问题后丢失返回导航 (#76796)。
- **数据库与查询修复（OSS & Pro/Enterprise）**：修复 Snowflake 下划线 Schema 名称同步日志刷屏 (#78541)、SQL Server 在非 UTC 报表时区下 `datetimeoffset` 列“今天”筛选返回错误行 (#78612)、查询超时报不透明断言错误 (#66655)，以及大型 `IN`/`ARRAY` 字面量列表在 SQL 解析中被错误改写 (#74284)。
