---
title: Metabase 64.1 更新总结
description: Metabase 开源版和商业版 64.1 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="64.1"
  date="2026-10-07"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.64.1"
/>

## 概览

64.1 集中改进安全、管理界面和分析工作流。升级前需要检查自定义可视化、模块化嵌入和 Metabot 配置。 [官网 Changelog](https://www.metabase.com/changelog/64#metabase-641)

## Breaking Change

- 自定义可视化 SDK v2 调整了设置名称、保留名和部分属性。使用旧 SDK 的可视化需要核对迁移要求。
- 多个 Metabot 环境变量被移除，相关设置改用管理界面或配置文件维护。嵌入主题的 `switch-off` 颜色令牌改为 `switch-unchecked`。

## New Feature

- MCP v2 更新了读写工具与授权流程。Metabot 支持保存和恢复对话、连接多个 AI 提供商，并可创建树状图和箱线图。
- 转换支持索引管理、重新运行依赖图，以及为增量转换配置回看窗口。管理员可要求用户启用双因素认证，并查看注册情况。
- 新增 Monitor 界面，集中查看诊断、任务、作业、日志和 AI 使用情况。指标支持配置维度。

## Bugfix / Security

- 修复 OAuth 权限范围校验、OIDC 配置授权、日志中的凭据泄露，以及嵌入仪表板访问已归档卡片等问题。
- 修复数据库连接与同步、序列化、缓存刷新、软件嵌入和图表导出等问题。
