---
title: Metabase 62.1 更新总结
description: Metabase 开源版和商业版 62.1 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="62.1"
  date="2026-06-08"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.62.1"
/>

## 概览

Metabase 62.1 面向 Pro/Enterprise 推出自定义可视化、Data Studio Schema 查看器与 Library 子集合，全版本发布 Metabase CLI、集中告警管理、图片 CSP 以及 Codex/Claude 官方 AI 连接器与 MCP 交互式图表，同时弃用旧版 Druid 驱动并修复 70 余项认证、升级、MCP 与可视化问题。 [官网 Changelog](https://www.metabase.com/changelog/62#metabase-621)

## Breaking Change

- **旧版 Druid 驱动已弃用（OSS / Pro / Enterprise）**：旧版 Druid 驱动已标记弃用 (#75142)，需迁移至 Druid JDBC 连接器。

## New Feature

- **自定义可视化与 Schema 查看器（Pro/Enterprise）**：支持开发接入自定义可视化图表并集成下钻与工具提示 (#2318，需配置图片 CSP)；**Data Studio > Schema 查看器**可展示数据库各 Schema 的实体关系图（ERD）及表外键关系 (#25956)；Library 新增子集合分组并提升搜索排名。
- **官方 AI 连接器、MCP 交互图表与 CLI（OSS / Pro / Enterprise）**：上架 OpenAI Codex 与 Claude 官方连接器；MCP 新增实体读取、创建集合与执行 SQL 工具，支持在 AI 客户端直接渲染可交互 Metabase 图表；发布基于 API 的 `@metabase/cli`。
- **嵌入式分析升级（Pro/Enterprise）**：模块化嵌入改用 POST 传递 JWT 避免 URL 暴露与长度限制；新增 `parameters` 属性支持编程控制已显示筛选器 (#68086)；嵌入向导在配置 SSO 时默认选中认证嵌入。
- **告警管理、图片 CSP 与体验改进（OSS / Pro / Enterprise）**：新增**管理 > 工具 > 告警管理**集中排查与批量管理告警，新增图片内容安全策略（CSP）；合并自定义主页与着陆页设置，新增 ID 筛选器搜索、移除带活跃订阅筛选器警告、搜索页文档筛选与仅需读取权限运行转换。

## Performance

- **前端资源压缩与同步优化（OSS / Pro / Enterprise）**：支持编译时资源压缩与 Brotli 压缩 (#72221)；修复无变更字段反复更新 `metabase_table.updated_at` 的冗余写入 (#44946)；消除命令面板静态操作搜索的 500 毫秒首显延迟 (#73856)。
- **转换作业并行调度（Pro/Enterprise）**：同一次作业运行中的转换任务支持并行调度 (#73098)。

## Bugfix / Security

- **认证、升级与日志安全（OSS / Pro / Enterprise）**：修复 MongoDB 忽略 X.509 身份验证并始终回退至 SCRAM-SHA-1 (#73748)、登录请求日志未记录登录者身份 (#74017) 及 60→61 测试版升级再次失败 (#74124)；新增 `strong-enough` 密码类型 (#75104)。
- **MCP 与 AI 修复**：修复 Claude Web / Claude Code 无法使用 MCP (#75084，OSS / Pro / Enterprise)、MCP 为 `create_dashboard` 编造链接 (#74385，OSS / Pro / Enterprise)、Cursor MCP Apps 图片加载失败 (#74493，OSS / Pro / Enterprise) 及切换数据库清空内联 SQL 提示词 (#72372，Pro/Enterprise)。
- **商业版管理、同步与嵌入修复（Pro/Enterprise）**：修复无法永久删除租户集合 (#74461)、配置文件启用 SCIM 未生成令牌时的界面错误 (#72236)、远程同步 PAT 无法单独测试/轮换 (#71149)、推送误报无可用内容 (#73880) 及 SDK 开发模式 `setState` 警告 (#73943)。
- **数据库、查询与可视化修复（OSS / Pro / Enterprise）**：修复 MySQL 慢视图指纹无超时 (#65912) 及可编辑表兼容性 (#73276、#70647)、Athena 复杂正则 (#33878)、Hive `ORDER BY` (#10973)、Oracle 多“包含”筛选 SQL 错误 (#74086)、透视表下钻日期区间错误 (#71147)、柱状图忽略更新仪表板筛选器 (#73448) 及回收站还原文档无效 (#74243)。
