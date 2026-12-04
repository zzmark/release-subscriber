---
title: Metabase 64.5 更新总结
description: Metabase 开源版和商业版 64.5 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="64.5"
  date="2026-11-13"
  release-label="LTS"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.64.5"
/>

## 概览

Metabase 64.5 面向开源版（`v0.64.5.x`）与商业版（`v1.64.5.x`），新增 SQL 解析超时环境变量、改版仪表板卡片级筛选器界面，全面加固身份模拟原生查询、JDBC URL、`pgvector` URL 与 Cloud 端 Snowflake WIF 安全校验，并修复身份模拟查询高延迟及 0.64.4 引入的 ClickHouse 只读连接回归。 [官网 Changelog](https://www.metabase.com/changelog/64#metabase-645)

## New Feature

- **配置与界面更新（OSS & Pro/Enterprise；已发布数据应用为 Pro/Enterprise）**：新增 `MB_SQL_PARSING_TIMEOUT_MS` 环境变量配置 SQL 解析超时（默认 30 秒） (#86085)；重新设计仪表板卡片级筛选器界面 (#85577)；截断超出卡片的数字和趋势数值并移除仪表板卡片悬停阴影 (#84599)；已发布数据应用隐藏 React 18 警告 (#85679)；自托管与开源版默认遵循匿名跟踪设置向 Metabase Track 发送匿名分析 (#84252)。

## Performance

- **身份模拟查询延迟修复（Pro/Enterprise）**：修复身份模拟查询校验导致每次查询额外增加 10–40 秒延迟的性能回归 (#85833)。

## Bugfix / Security

- **查询、连接与 Cloud 隔离安全加固（OSS & Pro/Enterprise；身份模拟、Metabot/沙箱与 Cloud Snowflake WIF 为 Pro/Enterprise & Cloud）**：身份模拟原生查询按原始文本逐阶段（含连接数据源）校验，拒绝超长列表中的隐藏额外语句 (#84202)；构造 JDBC URL 的主机/端口/库/目录/账户字段拒绝 `? & ; #` 字符 (#85741)；严格校验 `MB_PGVECTOR_DB_URL` 且错误信息不再回显被拒值 (#85900)；Metabot 不再向无原生查询权限的用户（含残留 SQL 授权的沙箱用户）提供 SQL 工具 (#85609)；Metabase Cloud 禁用无令牌的 Snowflake 工作负载身份联合（WIF）以防跨实例访问 (#85631)。
- **驱动、远程同步与 AI 修复（OSS & Pro/Enterprise；远程同步与 Metabot 为 Pro/Enterprise）**：修复安装 0.64.4 补丁后 ClickHouse 只读连接报 `Cannot modify 'max_execution_time' setting in readonly mode` 失败 (#85850)；修复 `MB_TRACING_ENABLED` 不生效 (#85691)；修复远程同步将冲突任务记为上次同步 (#83684)，以及 Metabot 引用分组连接列返回空白响应 (#83294)。
