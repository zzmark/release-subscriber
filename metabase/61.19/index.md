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

本版加强集合访问检查、导出参数验证和数据库密钥保护。升级时应核对调用导出端点的客户端，以及问题依赖项所在集合的访问权限。 [官网 Changelog](https://www.metabase.com/changelog/61#metabase-6119)

## Breaking Change

- 问题所依赖的模型、指标及其他问题所在的集合均需具备查看权限；卡片导出请求中的每个参数都必须有非空 id。
- 序列化导出移除数据库密钥，既有导入流程仍可使用。

## Performance

- 提高获取集合列表的性能，修复多目录 Databricks 字段同步过慢的问题。

## Bugfix / Security

- 修复移除 MySQL 单表创建查询权限时误删整个数据库权限，以及缓存刷新期间返回过期结果的问题。
