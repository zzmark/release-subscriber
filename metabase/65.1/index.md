---
title: Metabase 65.1 更新总结
description: Metabase 开源版和商业版 65.1 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="65.1"
  date="2026-10-30"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.65.1"
/>

## 概览

官网说明，发布时间表配置有误，65.1 发布后随即发布了内容相同的 65.2。官方建议下载 65.2；下文对应两个版本共用的变更说明。 [官网 Changelog](https://www.metabase.com/changelog/65#metabase-651-652)

## Breaking Change

- 远程同步现在默认只同步 Library。已配置的外部集合暂时仍可同步，官方建议将需要同步的内容移入 Library。
- 仅管理员可以创建操作。受行级或列级安全策略限制的用户无法运行操作。
- Metabot 默认可读取查询结果，并将结果发送给所选 AI 提供商。管理员可在 Metabot 设置中关闭此功能。
- 删除 `MB_LLM_MAX_TOKENS` 设置。转换的目标表已存在时，API 现在返回 `409 Conflict`。

## New Feature

- 新增研究模式，可组合指标和事件生成图表，并将选定结果加入研究摘要。
- Pro 和 Enterprise 支持按用户组控制 MCP 工具访问权限，并可试用基于语义层构建的 React 数据应用。
- 新增 Monitor 管理工具和嵌入中心。
