---
title: Metabase 63.1 更新总结
description: Metabase 开源版和商业版 63.1 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="63.1"
  date="2026-07-21"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.63.1"
/>

## 概览

本版引入矩形树图、仪表板 PDF 订阅和身份验证器双因素认证，扩展 AI 提供商、MCP 和 React 嵌入 SDK。升级前请核对示例数据库及查询日志解析。 [官网 Changelog](https://www.metabase.com/changelog/63#metabase-631)

## Breaking Change

- 示例数据库从 H2 改为 SQLite，基于旧示例数据创建的问题会被删除。
- BigQuery 与 Starburst（Trino）的用户 ID 和查询哈希注释移至 SQL 末尾，依赖首行的日志解析需要调整。

## New Feature

- Pro/Enterprise 支持验证器应用双因素认证；仪表板邮件和 Slack 订阅可附带 PDF，并新增矩形树图及 Snowflake CSV 上传。
- AI 支持 AWS Bedrock、Microsoft Azure 和 OpenAI；MCP 新增内联图表、指标创建等能力。React SDK 支持为嵌入内容开启指定自定义可视化。

## Performance

- 延迟加载 ECharts 等前端模块，改进 Athena 字段值同步，并避免反复执行已永久失败的指纹计算。

## Bugfix / Security

- 修复含操作的示例数据库从 v62 升级失败、远程同步无法导入部分嵌套问题，以及 ClickHouse 仪表板筛选可能耗尽内存的问题。
