---
title: Metabase 62.6 更新总结
description: Metabase 开源版和商业版 62.6 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="62.6"
  date="2026-07-28"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.62.6"
/>

## 概览

Metabase 62.6 修复了 BigQuery 字段同步内存耗尽、数据解密单行中断与移除筛选器默认值后订阅发送失败的问题，并调整 Snowflake 连接属性与 Embedding SDK v62 发布工作流。 [官网 Changelog](https://www.metabase.com/changelog/62#metabase-626)

## New Feature

- **Snowflake 连接属性与错误提示改进（OSS / Pro / Enterprise）**：将 `enablePutGet` 设为 Snowflake 连接属性 (#77731)，移植更清晰的目标数据库错误提示 (#77892)，并清理可视化编辑器专用搜索索引列 (#77684)。
- **SDK 发布工作流调整（Pro/Enterprise）**：从 SDK v62 发布工作流中移除 `latest` 标签 (#77976) 并简化 SDK 发布流程与检查清单维护 (#77537)。

## Performance

- **BigQuery 同步内存保护（OSS / Pro / Enterprise）**：在 BigQuery 描述字段的 SQL 中截断 `data_type`，防止同步大结构表时发生内存耗尽 (#78069)。

## Bugfix / Security

- **解密容错与订阅发送修复（OSS / Pro / Enterprise）**：将无法解密的单行数据重置为空值而非中止整个解密流程 (#78383)，并修复移除字符串筛选器默认值后仪表板订阅无法发送的问题 (#76854)。
