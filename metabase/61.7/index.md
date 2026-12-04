---
title: Metabase 61.7 更新总结
description: Metabase 开源版和商业版 61.7 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="61.7"
  date="2026-07-09"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.61.7"
/>

## 概览

Metabase 61.7 集中升级多项前后端依赖以纳入上游安全修复，优化 Metabot 处理大型数据库的性能，并改进 MCP 根集合保存行为及升级后使用情况分析的稳定性。 [官网 Changelog](https://www.metabase.com/changelog/61#metabase-617)

## New Feature

- **MCP 根集合保存支持（OSS / Pro / Enterprise）**：MCP 服务器的 `create_question` 与 `create_dashboard` 工具在显式传入 `null` 集合参数时，支持保存至根集合，不再默认静默保存至个人集合 (#75727)。

## Performance

- **Metabot 大库性能优化（Pro/Enterprise）**：提升 Metabot 在处理大型数据库时的响应与执行性能 (#76944、#76588)。

## Bugfix / Security

- **依赖安全升级（OSS / Pro / Enterprise）**：更新随附依赖以纳入上游安全修复，涉及 Apache HTTP 客户端库、c3p0、Jackson、Netty、OpenTelemetry 以及前端库 dompurify、js-yaml 与 markdown-it (#77204、#77000、#76980、#76899、#76533、#76531、#76530、#76529)。
- **使用情况分析与文档评论修复**：修复升级后使用情况分析可能失效的问题 (#76421，Pro/Enterprise)，以及在文档中提及另一张图表时无法添加评论的问题 (#70536，OSS / Pro / Enterprise)。
