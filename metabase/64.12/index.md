---
title: Metabase 64.12 更新总结
description: Metabase 开源版和商业版 64.12 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="64.12"
  date="2026-12-15"
  release-label="LTS"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.64.12"
/>

## 概览

Metabase 64.12（LTS 长期支持版）面向开源版（`v0.64.12.x`）与 Pro/Enterprise 商业版（`v1.64.12.x`）发布，涵盖多项查询与 AI 性能优化、安全加固及生态兼容改进：为受限数据库连接参数提供 `MB_ALLOW_CONNECTION_PARAMETERS` 放行机制，优化引用其他问题的原生问题编译缓存及身份模拟查找性能并新增 Prometheus 指标，Metabot 支持 Claude Opus 5.5 / Sonnet 5.5 与 Bedrock 对话历史缓存，同时修复配置文件数据库不可达阻断启动、云迁移取消后调度器停摆、MCP 工具说明残留及 MySQL 应用数据库下数据转换作业失败等问题。[官网 Changelog](https://www.metabase.com/changelog/64#metabase-6412)

## New Feature

- **连接参数白名单与 Embedding SDK 提示**：管理员可通过 `MB_ALLOW_CONNECTION_PARAMETERS` 环境变量或系统属性重新允许受限的数据库连接参数，如 Athena 的 `ConnectionProvider` (#89449，OSS & Pro/Enterprise)；Embedding SDK 针对运行 React 19.2 以下版本的宿主应用，在 SDK 横幅、控制台警告、管理员通知和嵌入设置提示中发出警告 (#89512，Pro/Enterprise)。
- **Metabot 新模型与 MCP 兼容升级**：Metabot 在 Anthropic、Bedrock、Azure 和 Google Cloud 平台新增支持 Claude Opus 5.5 与 Sonnet 5.5 及 JSON 文本回复结构化输出 (#89519，Pro/Enterprise)；Copilot Studio 新版 Agent 现接收标准 MCP Schema，使 `execute_query` 支持原生查询对象与可选参数 (#89382，OSS & Pro/Enterprise)。

## Performance

- **引用问题编译缓存、Bedrock 对话缓存与 Prometheus 指标**：编译引用其他问题的原生问题时，每次查询运行仅编译一次被引用卡片并仅查询一次身份模拟状态，同时新增应用数据库语句与结果缓存活动的 Prometheus 指标 (#89026，OSS & Pro/Enterprise；身份模拟状态查找优化适用 Pro/Enterprise)；修复 Metabot 在 Bedrock 上未缓存对话历史导致长对话消耗过多 Token 的问题 (#89399，Pro/Enterprise)。

## Bugfix / Security

- **嵌入安全加固与管理启动修复**：加固嵌入参数处理、沙箱用户查询错误响应、重映射元数据、登录属性校验及静态可视化 SVG 渲染 (#89420，OSS & Pro/Enterprise；沙箱与登录属性校验为 Pro/Enterprise)；修复配置文件中定义的数据库不可达时阻断 Metabase 启动的问题，确保继续完成启动 (#89636，OSS & Pro/Enterprise)；修复取消云迁移后调度器停止且不再重启的问题 (#84138，Pro/Enterprise)。
- **MCP、查询、可视化与数据转换修复（OSS & Pro/Enterprise）**：修复 MCP `tools/list` 工具说明仍引用已被移除工具的问题 (#82383)、多数据库下原生编辑器选择器自动选中首个数据库并关闭 (#86171)、早期阶段使用同外键显式连接时隐式连接列检测问题 (#89771)、数字卡片与趋势卡片标题可用宽度及换行与悬停描述展示 (#88399)，以及应用数据库为 MySQL 且数据转换作业拉取上游转换时因 `Could not convert [#t ”…”] to class java.time.Instant!` 失败的问题 (#89483)。
