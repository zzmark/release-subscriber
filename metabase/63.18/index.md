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

Metabase 63.18 面向开源版（`v0.63.18.x`）与商业版（`v1.63.18.x`），紧急修复商业版简单行列级安全策略（RCLS）在类型不可比较时默认放行并暴露全部行数据的高危安全漏洞，同时改进 Embedding SDK 并修复远程同步、H2 迁移、MCP 与数据透视表问题。 [官网 Changelog](https://www.metabase.com/changelog/63#metabase-6318)

## New Feature

- **嵌入式分析增强（Pro/Enterprise）**：Embedding SDK 支持向 `EditableDashboard` 组件传入 `dataPicker` (#82259)。

## Bugfix / Security

- **行列级安全与远程同步修复（Pro/Enterprise）**：修复简单行列级安全策略（RCLS）在无法比较列值与用户属性时默认放行（fail open）并暴露所有行数据的严重漏洞 (#81821)；修复 Windows 主机上所有 Git 提供商的远程同步推送均失败的问题 (#74095)。
- **迁移、MCP 与查询修复（OSS & Pro/Enterprise）**：修复 `load-from-h2` 因复制列表遗漏 `transform` 表违反外键 `fk_metabase_table_transform_id` 而失败 (#78704)；修复取消选择问题中的部分列后数据透视表无法运行 (#81203)；修复 MCP 搜索响应 Schema 校验 (#82202)、子路径部署下 MCP OAuth 授权表单提交路径错误 (#77723)，以及 MCP 在 SQL Server（MSSQL）上生成缺少 `ORDER BY` 却包含 `OFFSET` 的无效查询 (#81988)。
