---
title: Metabase 65.3 更新总结
description: Metabase 开源版和商业版 65.3 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="65.3"
  date="2026-11-06"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.65.3"
/>

## 概览

Metabase 65.3（开源版 `v0.65.3.x` 与 Pro/Enterprise 商业版 `v1.65.3.x`）重点强化数据库连接与密码安全校验、收紧身份模拟与 Metabot 权限边界，并修复身份模拟查询变慢和 ClickHouse 只读连接回归等问题。[官网 Changelog](https://www.metabase.com/changelog/65#metabase-653)

## New Feature

- **SQL 解析超时与查询体验（OSS & Pro/Enterprise）**：新增 `MB_SQL_PARSING_TIMEOUT_MS` 环境变量配置 SQL 解析超时 (默认 30,000 毫秒，#86085)；存在多个数据库时原生编辑器不再自动选中首个数据库，改为由用户自行选择 (#86171)；仪表板卡片推出新版卡片级筛选界面与日期筛选弹窗 (#85576)。
- **API 与 MCP 增强（OSS & Pro/Enterprise）**：批量表更新 API 支持集合与字段顺序并修正状态码 (#85311)；MCP 搜索 `fields` 支持 `source_card_id`、`source_card_name` 与 `source_unavailable` (#85509，Pro/Enterprise)；重命名 AI 管理中的 Metabot 查询执行开关 (#85594，Pro/Enterprise)。

## Performance

- **消除身份模拟查询校验高延迟（Pro/Enterprise）**：修复身份模拟查询校验导致每次查询额外增加 10–40 秒延迟的严重性能问题 (#85833)。

## Bugfix / Security

- **连接、认证与 AI 安全加固（OSS & Pro/Enterprise）**：
  - 严格校验构建 JDBC URL 的数据库连接参数（host、port、db、catalog、account），拒绝 `? & ; #` 特殊字符 (#85741)；
  - Metabase Cloud 禁用无令牌的 Snowflake 工作负载身份联合（WIF），防止跨实例访问数据 (#85631)；
  - 重置密码时拒绝复用当前密码 (#86023)；严格校验 `MB_PGVECTOR_DB_URL` 且不在报错中回显被拒值 (#85900)；自定义可视化模板 `vite` 升级至 8.1.6 修复安全警报 (#85837，Pro/Enterprise)；
  - 统一校验身份模拟原生查询（含连接来源阶段）并拒绝超过 2,000 项的字面值列表 (#84202，Pro/Enterprise)；Metabot 只读 SQL 检查拒绝 Snowflake `IDENTIFIER(...)` 函数调用 (#85605)，且不再向无原生查询权限的用户（含残留授权的沙箱用户）提供 SQL 工具 (#85609，Pro/Enterprise)；数据应用生成端点对无效查询/Action 定义返回 400 (#86020，Pro/Enterprise)。
- **核心功能修复（OSS & Pro/Enterprise）**：修复 ClickHouse 只读连接因 `max_execution_time` 失败 (#85850)、`MB_TRACING_ENABLED` 失效 (#85691)；修复新 SSO 用户通知管理员邮件未发送 (#85094，Pro/Enterprise)、无 AI 权限用户可见 AI 探索入口 (#85780，Pro/Enterprise)、Metabot 分组连接列引用返回空白 (#83294，Pro/Enterprise)以及 Remote Sync 未将已有 Library 标记为已同步 (#85723，Pro/Enterprise)。
