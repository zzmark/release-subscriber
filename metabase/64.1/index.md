---
title: Metabase 64.1 更新总结
description: Metabase 开源版和商业版 64.1 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="64.1"
  date="2026-10-07"
  release-label="LTS"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.64.1"
/>

## 概览

Metabase 64.1 是聚焦安全加固、可观测性与分析工作流升级的大版本（开源版 `v0.64.1.x` 与 Pro/Enterprise 商业版 `v1.64.1.x` 同步发布）。核心亮点包括全面重构的 MCP v2 服务器、全新顶层 **Monitor** 监控中心、强制双因素认证（2FA）治理、指标精选维度、Data Studio 数据转换与语义层重塑，以及可选启用的全新原生透视表后端与多项高危安全修复。[官网 Changelog](https://www.metabase.com/changelog/64#metabase-641)

**升级注意事项**：升级前请核对自定义可视化 SDK v2.0 兼容性（Pro/Enterprise）、已移除的 Metabot 环境变量（Pro/Enterprise）、模块化 Embedding SDK 的 `switch-off` 颜色令牌移除（Pro/Enterprise）以及 MCP v1 连接器重连要求；开源版与商业版均受数据操作（Action）表单预填改用 POST 请求体及 Postgres `query_execution` 表分区调整影响。

## Breaking Change

- **自定义可视化 SDK v2.0（Pro/Enterprise）**：`column` 成为保留设置名（使用 `column` 或 `column_settings` 的自定义可视化须在升级前重命名），禁止插件 `id` 含 `:`，`colorScheme` 迁移至 `renderingContext.colorScheme`，调整 `ClickObject.settings` 与 `onChangeSettings` 行为。SDK v1.x 仅保证支持 v62–v63，SDK v2.x 适用于 v64 及以上版本。
- **Metabot 环境变量与能力变更（Pro/Enterprise）**：移除 `MB_METABOT_CHAT_SYSTEM_PROMPT`、`MB_METABOT_NLQ_SYSTEM_PROMPT`、`MB_METABOT_SQL_SYSTEM_PROMPT`、`MB_METABOT_ADVANCED_PERMISSIONS`、`MB_METABOT_LIMIT_UNIT`、`MB_METABOT_LIMIT_RESET_RATE` 和 `MB_METABOT_QUOTA_REACHED_MESSAGE` 7 个环境变量（对应配置改由管理界面或配置文件维护）；Metabot 不再生成数据转换。
- **模块化 Embedding SDK 主题与 React 版本提醒（Pro/Enterprise）**：从 `MetabaseColorKey` / `MetabaseEmbeddingColorKeyV2` 移除 `switch-off` 颜色令牌，需重命名为 `switch-unchecked`；同时对仍使用 React 18 的宿主应用发出警告 (后续版本将要求 React 19，#82432)。
- **API 与 MCP 升级要求（OSS & Pro/Enterprise）**：获取数据操作（Action）表单预填值的端点改为通过 POST 请求体传递参数 (#77939)；API 端点要求显式声明 Schema (#79521)，后端强制执行 50 MB CSV 上传限制 (#77363)，瓦片端点拒绝隐式连接字段引用 (#80480)；已连接旧版 MCP v1 的 Agent 需移除并重新通过 `/api/metabase-mcp` 添加连接器。

## New Feature

- **MCP v2 与 Metabot 体验升级（Pro/Enterprise）**：重构后的 MCP v2 支持读写问题、仪表板、指标、文档、筛选器、提醒等几乎全部实体，引入最小权限与按需追加授权 (#82452)、OAuth 范围逐项勾选 (#82527)及业务词汇表工具 (#82696)；新增 Google AI、Mistral、Z.AI、DeepSeek、Moonshot、OpenRouter 新模型与自托管 vLLM 并支持同时连接多个提供商；Metabot 支持自动保存与恢复对话历史、分支对话、推理过程展示、创建矩形树图与箱线图，以及上下文窗口和最大 Token 上限提醒。
- **Monitor 可观测中心与界面重组（OSS & Pro/Enterprise）**：新增顶层 **Monitor** 区域，统一收纳依赖诊断、出错问题、提醒管理、后台任务、计划作业、应用日志与模型持久化日志，并在 Pro/Enterprise 中整合 AI 用量审计、对话记录与新增的 MCP/CLI 分析；Data Studio 内“表”更名为“已连接的数据”、v59–63 的“Library”更名为“语义层（Semantic layer）”、“转换”更名为“数据转换”。
- **数据转换与指标维度（Pro/Enterprise）**：Data Studio 数据转换新增索引管理器、一键重跑上下游依赖 DAG (#76974)及增量转换回溯窗口；支持为指标配置精选分组维度与默认维度；Remote Sync 支持同步 Library 词汇表条目 (#82390)。
- **双因素认证治理与数据库增强（OSS & Pro/Enterprise）**：管理员可强制全员立即或在截止日期前注册 2FA 并查看已注册/未注册名单；自托管实例运行存在严重漏洞的版本时显示“立即升级”横幅 (#82214)；数据库驱动新增 Snowflake 口令保护私钥 (#43576)、ClickHouse `Offset()` (#79177)、BigQuery Universe Domain (#68607)以及 SQL Server / Azure SQL 的 Microsoft Entra ID 认证 (内置 MSAL4J 库，#37493)。
- **嵌入式分析与可视化增强（Pro/Enterprise & OSS）**：基于 Web Components 的模块化嵌入支持自定义可视化 (#78133)、集合浏览器支持显示“全部”集合 (#80881)，嵌入会话自动隐去 Metabot 推理链；图表新增“复制值”与“复制到剪贴板”、堆叠条形图百分比显示 (#67702)，集合支持页内筛选搜索与 Shift 批量选取。

## Performance

- **原生透视表后端与分组集编译（OSS & Pro/Enterprise）**：新增基于分组集的 SQL 透视表编译路径 (#76560)与全新透视表后端实现，可通过设置 `MB_USE_NATIVE_PIVOT_TABLES=true` 手动开启以大幅提升透视表性能。
- **大实例元数据与同步加速（OSS & Pro/Enterprise）**：修复表较多的实例中非管理员调用集合项目/元数据端点耗时数分钟的严重慢查询 (#83443)；修复首次启动应用数据库时未释放 JDBC 保存点拖慢审计数据库同步的问题 (#77562，Pro/Enterprise)；修复大规模 Databricks 多目录字段同步缓慢 (#79504)与大 Schema 下 SQL 编辑器按键输入变慢 (#77377)。
- **存储分区、文档读写与加载优化（OSS & Pro/Enterprise）**：Postgres 应用数据库对 `query_execution` 表按时间分区 (#78497，保留升级前全部历史记录 2 年，#82740)；提升文档读写性能 (#76018)；Remote Sync 仅导出用户编辑过的字段元数据以减少文件数与同步耗时 (#76843，Pro/Enterprise)；优化登录/退订大尺寸自定义图片不再拖慢未展示该图的嵌入页面加载 (#82605，Pro/Enterprise)。

## Bugfix / Security

- **高危安全修复（OSS & Pro/Enterprise）**：
  - 修复 Druid 驱动校验漏洞，防止通过主机/端口值注入额外 JDBC 连接属性引发 SSRF 与凭据外泄 (#83286)；
  - 新增 `MB_READABLE_PATHS` 与 `MB_WRITABLE_PATHS` 限制配置文件读写路径，缓解任意文件读取安全风险 (#81794)；
  - 修复具设置访问权限的非管理员篡改 OIDC 提供商配置并以任意用户（含管理员）身份登录的漏洞 (#83461，Pro/Enterprise)；
  - 修复嵌套参数值来源卡片泄露无权查看卡片数据 (#82600)、pgvector 数据库凭据明文写入日志与报错 (#82930)及 OAuth 拒绝未注册/空权限范围与无范围令牌的权限提升问题 (#82498)；
  - 嵌入式与公开仪表板不再返回已归档或回收站卡片数据 (#82529)；限制 Slackbot 仅从 Slack 主机下载文件 (#82320)，对 LLM 提供商基础 URL 强制网络策略并要求凭据 (#81301、#81450)，通用 OIDC 校验 `email_verified` (#80269，Pro/Enterprise)，Excel 导出转义公式前缀字符 (#81258)。
- **数据库与运维稳定性（OSS & Pro/Enterprise）**：修复 Snowflake HTTP 连接池泄漏导致查询阻塞 (#83093)、ClickHouse 索引验证改用 `SHOW CREATE TABLE` (#82573)、常规同步误包含已隐藏表 (#83494)、应用数据库 c3p0 启动静默超时 30 秒 (#81440)、自适应缓存忽略最短查询时长 (#78340)与刷新失败未释放租约 (#78075)。
- **嵌入式分析、AI 与可视化修复（Pro/Enterprise & OSS）**：修复升级至 v0.64 后 MCP 客户端断连 (#82950)、Metabot 截断列值缓存导致错误筛选条件 (#82961)及升级后旧指标丢失默认维度 (#82596)；修复序列化导出/导入、Remote Sync（Pro/Enterprise）、Embedding SDK 嵌入配置向导与 `useMetabot()`（Pro/Enterprise）、PDF 订阅与图表渲染等多项问题。
