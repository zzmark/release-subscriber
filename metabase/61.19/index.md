---
title: Metabase 61.19 更新总结
description: Metabase 开源版和商业版 61.19 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="61.19"
  date="2026-08-20"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.61.19"
/>

## 概览

Metabase 61.19 是安全加固版本，汇总了多项安全修复与破坏性权限/API 调整，包括收紧问题依赖链的集合查看权限、校验导出参数 ID、在序列化导出中移除数据库密钥以及新增数据库连接白名单设置。升级前请核对调用导出端点的客户端，并确认问题依赖链各集合的查看权限配置。 [官网 Changelog](https://www.metabase.com/changelog/61#metabase-6119)

## Breaking Change

- **API 调用与导出参数校验收紧（OSS / Pro / Enterprise）**：不再支持未文档化或前端非必需的 API 调用方式；`/api/card/{card-id}/query/{export-format}` 端点现要求 `parameters` 数组中每个参数均包含非空 `id`（可从 `GET /api/card/{card-id}` 获取）。
- **全链路集合查看权限检查（OSS / Pro / Enterprise）**：用户须对问题依赖链上的所有模型、指标及其他问题所在集合具备“查看”权限，否则卡片将报权限错误。
- **序列化不再导出数据库密钥（Pro/Enterprise）**：序列化导出已移除数据库密钥字段，既有导入流程不受影响。

## New Feature

- **数据库网络白名单与安全公告优化（OSS / Pro / Enterprise）**：新增 `warehouse-allowed-hosts` 设置以限制 Metabase 允许连接的网络 (#79181)，并在安全公告中更清晰地展示受影响的版本范围 (#78649)。

## Performance

- **集合接口、Databricks 同步与内存稳定性优化（OSS / Pro / Enterprise）**：提升 `GET /api/collection` 性能 (#79073)；修复多目录大规模 Databricks 部署因 `IN` 元组比较导致每个 Schema 字段同步耗时约 3.5 分钟的瓶颈 (#79504)；修复依赖回填任务导致大型实例每小时内存耗尽崩溃的问题 (#79362)。

## Bugfix / Security

- **权限、缓存与查询修复（OSS / Pro / Enterprise）**：修复 MySQL 移除单表创建查询权限误删整库权限 (#74956)、`stale-while-revalidate` 缓存刷新期间可能返回过期结果 (#78339)、SQL Server 非 UTC 报表时区下 `datetimeoffset` “今天”筛选返回错误行 (#78612)、BigQuery 超 1 MB 查询暴露底层技术错误 (#79019)、查询超时报断言异常 (#66655)、URI 路径分隔符歧义 (#59984) 以及 SC-2026-015 误报通知 (#79404)。
- **商业版权限、预配与嵌入修复（Pro/Enterprise）**：修复 Customer RCLS 权限组用户无法使用指标 (#76044)、添加组映射后用户预配控件变为“已禁用” (#75352)、嵌入式应用无法复制内容至剪贴板 (#80067)，以及 Embedding SDK 调整仪表板表格列宽触发循环更新崩溃的问题 (#78557)。
