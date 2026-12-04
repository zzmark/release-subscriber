---
title: Metabase 60.x 更新总结
description: Metabase 60.x（已 EOL 归档）开源版与商业版全系列 18 个公开正式版本（含 60.16–60.24 私有安全修复区间）的中文更新总结与整合双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="60.x"
  date="2026-09-01"
  release-label="EOL"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://www.metabase.com/changelog/60"
/>

## 概览

Metabase 60.x 系列首发于 `2026-03-26`，已于 `2026-09-01` 结束官方支持（EOL）。本归档整合该主版本周期内全部 18 个公开正式版本（`60.1` 至 `60.15`、`60.25` 至 `60.27`，最终维护版 `60.27` 发布于 `2026-09-01`）以及合并入 `60.25` 的私有安全修复区间（`60.16`–`60.24`），涵盖开源版（`v0.60.x`）与商业版（`v1.60.x`）。由于该系列已停止官方维护与安全更新，生产环境建议升级至受支持的长期支持版本 `64.x`（LTS）或更新的受支持版本线（如 `65.x`）。

在整个 60.x 生命周期中，Metabase 在 `60.1` 面向开源版与自托管用户全面开放了 Metabot、Agent API（支持 BYOK 自带 Anthropic API 密钥）以及官方 MCP 服务器、Slack 中使用 Metabot 与基于 YAML 文件的 AI 开发工作流，同时推出指标浏览器、表格行列冻结、分面多面板图表、OpenID 认证、非 GitHub 远程同步、转换检查器与一键以转换替换模型，并将最低支持的应用数据库版本提升至 Postgres 14 / MySQL 8.4 / MariaDB 10.6；后续维护版（`60.2`–`60.27`）持续推进多轮 CPU/内存与连接池优化，并在 `60.16`–`60.27` 集中完成了 API 校验、依赖链集合权限、OIDC `email_verified` 校验、JWT SSO 分组同步 SQL 注入、通知邮件 HTML 注入防护与显式静态加密命令（`enable-encryption`）等关键安全加固。参考 [官网 Changelog](https://www.metabase.com/changelog/60) 与 [版本支持周期](https://www.metabase.com/version-support)。

## Breaking Change

- **最低支持的应用数据库版本提升（`60.1`，OSS & Pro/Enterprise）**：应用数据库最低版本要求提升至 Postgres 14、MySQL 8.4 与 MariaDB 10.6 (#70446)，并在启动检测到不受支持版本时快速失败 (#36848)；升级前须先确认应用数据库版本达标。
- **多语句查询与 GeoJSON 类路径限制（`60.1`，OSS & Pro/Enterprise）**：默认拒绝多语句 SQL 查询 (#71573)，并禁止新增将 classpath 资源作为 GeoJSON 路径 (#70745)。
- **全新 YAML 序列化格式（`60.1`，Pro/Enterprise）**：序列化 YAML 移除冗余字段并改用更易读的文件目录结构；既有导入/导出仍兼容，但升级后首次导出会产生较大差异变更。
- **移除 `/metabot` Slack 命令（`60.5`，OSS & Pro/Enterprise）**：移除 `/metabot` 斜杠命令，统一改用 `@Metabot` 提及交互 (#74009)。
- **API 校验、依赖链权限与序列化密钥移除（`60.25`，OSS & Pro/Enterprise；序列化为 Pro/Enterprise）**：不再支持未文档化或前端非必需的 API 用法，`/api/card/{card-id}/query/{export-format}` 要求 `parameters` 数组中每个参数提供非空 `id`（可从 `GET /api/card/{card-id}` 获取 UUID）；用户须对问题整条依赖链上的模型、指标及其他问题所在集合具备“查看”权限；序列化导出不再包含数据库密钥（导入保持兼容）。
- **停止启动时自动加密已有应用数据库（`60.27`，OSS & Pro/Enterprise）**：应用数据库已包含数据时不再在启动阶段自动加密，须显式运行新增的 `enable-encryption` 命令启用静态加密 (#81237)。

## New Feature

- **全版本开放 AI、MCP 服务器与文件化开发（`60.1` / `60.2` / `60.5` / `60.10` / `60.12`，OSS & Pro/Enterprise）**：Metabot 与 Agent API 面向所有版本（含开源版与自托管）开放，支持自带 Anthropic API 密钥（BYOK）与通过环境变量配置 LLM 密钥及模型 (#73881)，并在 `60.12` 支持 Claude Sonnet 5 (#76756)；推出官方 Metabase MCP 服务器对接 Claude、Cursor 等客户端，后续补齐管理面板展示 MCP URL (#72737)、规范 URL 与反向代理 OAuth 发现 (#75495, #75025, #75110) 以及跨工具统一的 `query_handle` (#75403)；支持在 Slack 中通过 `@Metabot` 提问、基于 YAML 文件的 AI 协作开发、Agent API 元数据端点 (#71852) 以及 AI Markdown 表格渲染 (#73125)。
- **指标浏览器、表格冻结与分面图表（`60.1` / `60.2`，OSS & Pro/Enterprise；数据源替换与转换工具为 Pro/Enterprise 或插件）**：推出全新指标首页与指标浏览器（支持多维度对比、筛选与拆解）；新增分面/网格多面板柱状图/折线图/面积图/散点图、表格可视化行列冻结以及瀑布图目标线 (#70429)。Pro/Enterprise 在 Data Studio 中推出跨依赖一键替换数据源、一键用转换替换持久化模型以及数据复杂度评分 (#72681)；高级转换插件新增转换检查器诊断列统计、联接未匹配行与值分布。
- **嵌入式分析、OpenID 认证与多 Git 提供商远程同步（`60.1` / `60.4` / `60.5` / `60.26` / `60.27`，OSS & Pro/Enterprise；远程同步、序列化与 Embedding SDK 扩展为 Pro/Enterprise）**：新增 OpenID 身份验证 (#3101) 与 SSH 隧道 known hosts 配置 (#71194)；开源版新增嵌入入门指南、嵌入 CORS 设置及命令面板“新建嵌入”入口。Pro/Enterprise 远程同步扩展至 GitHub 以外的 Git 提供商 (#65880)，新增 `POST /api/ee/serialization/metadata/export` 元数据导出端点 (#73612) 与身份模拟下的集合运算及自定义数据操作（Action）写入支持 (#73873, #73396)；Embedding SDK 新增分阶段数据选择器、`targetCollection`、多备用字体 (#80442) 及 SAML 弹窗自定义目标 (#80479)。
- **连接池治理、缓存机制与安全运维配置（`60.2` / `60.8` / `60.11` / `60.12` / `60.25`–`60.27`，OSS & Pro/Enterprise）**：新增批量元数据流式接口 `GET /api/database/metadata` (#72683)、多进程 `stale-while-revalidate` 查询缓存与空查询结果缓存 (#75949, #75946)、数据仓库 JDBC 连接池借用超时与最大排队上限设置 (`jdbc-data-warehouse-connection-pool-checkout-timeout-ms` #76941, `jdbc-data-warehouse-connection-pool-max-pending-checkouts` #77004)、`warehouse-allowed-hosts` 网络白名单 (#79181)、服务端会话密钥签名选项 (#80046)、`mail.debug` SMTP 调试日志 (#67519) 以及包含完整应用日志的性能分析包 (#80848)。

## Performance

- **查询、同步与前端加载性能提升（`60.1` / `60.2` / `60.4` / `60.12` / `60.14` / `60.25` / `60.27`，OSS & Pro/Enterprise；SDK 与转换优化为 Pro/Enterprise）**：Embedding SDK 并行执行认证与资源包加载并按块拆分打包产物；语义搜索加速 (#70317)、SQLite 表同步加速 (#71950)、实体更新依赖图异步计算 (#71037)、Oracle 与 SQL Server 实现 `current-user-table-privileges` 消除 N+1 查询 (#72656)、SQL 解析内存优化 (#73314)、PDF 导出提速 (#60460)、静态可视化导入优化 (#77658)；`60.25`–`60.27` 修复多目录大规模 Databricks 每 Schema 字段同步耗时约 3.5 分钟的瓶颈 (#79504)、修复 `GET /api/collection` 个人集合低效查询 (#79073)、减少数据加载往返 (#80958) 并支持服务端精确 Schema 筛选 (#81250)。
- **多轮 CPU、内存与 OOM 稳定性优化（`60.4` / `60.10`–`60.12` / `60.25`，OSS & Pro/Enterprise）**：在 `60.10`–`60.12` 连续合入多批 CPU、内存、权限、同步、订阅、图表渲染、Python 转换及 BigQuery `information_schema` 内存优化 (#75552, #75532, #75547, #76276, #76459, #76441, #77180)；修复搜索端点打满应用数据库 CPU 100% (#73389)、宽表指纹识别 OOM (#74427)、应用数据库连接耗尽导致实例重启 (#75752) 以及依赖回填任务引发大型实例每小时 OOM 崩溃 (#79362)。

## Bugfix / Security

- **高危安全漏洞与身份权限加固（`60.1` / `60.3` / `60.9` / `60.10` / `60.25`–`60.27`，OSS & Pro/Enterprise；OIDC/JWT SSO、RCLS、身份模拟与远程同步为 Pro/Enterprise）**：修复 OIDC 发现文档 URL 未校验引发的 SSRF 漏洞 (#72534)、通用 OIDC 未校验 `email_verified` 导致的账户接管风险 (#80269)、JWT SSO 分组同步构造组名触发的任意 SQL 执行漏洞 (#80615)、仪表板标题卡片与通知邮件中的原始 HTML 及不安全链接协议注入 (#80055, #80597)，以及 `MB_SESSION_TIMEOUT` 未在服务端强制执行 (#71796)；升级固定 `follow-redirects` 安全版本 (#73033)，为 Slack 密钥增加轮换失效机制 (#72559)，并加密订阅/提醒收件人且强制校验允许域名名单 (#81227)、启动时加密敏感列残留明文 (#81498)；补齐原生查询数据操作（Action）API (#80612)、测试订阅 (#80136)、通知发送与内联渠道 (#80069)、评论与提及 (#80142)、修订还原表定义 (#80553)、公开/嵌入 `:param_fields` (#81383)、表级元数据接口 (#81397)、远程同步 current-task 超级用户 (#75276)、驱动默认角色哨兵模拟拒绝 (#80616)、指标查看器行级安全 (#71576) 与停用用户不再接收提醒 (#70686) 等全链路权限校验。
- **数据库驱动、缓存、搜索索引与运维修复（`60.1` / `60.2` / `60.4`–`60.6` / `60.8`–`60.12` / `60.25`–`60.27`，OSS & Pro/Enterprise）**：修复 ClickHouse 报表时区与日期分桶回归 (#76585, #79671, #79648)、Postgres “当前时间”筛选时区与 `TIME` 列分时分组报错 (#80155, #75193)、SQL Server `datetimeoffset` “今天”筛选 (#78612)、BigQuery 分页/嵌套字段同步/截断静默返回 (#76396, #76389, #76709, #73736) 与 GoogleSQL 管道运算符格式化破坏 (#70447)、Databricks JDBC 自动重试 (#81231) 以及 Microsoft Entra ID OIDC 连接测试失败 (#75302)；修复 `SearchIndexReindex` 挂起与重复 upsert 及 `re-init` 报错 (#74954, #72427, #73351)、缓存 `stale-while-revalidate` 返回过期数据与中断刷新错误续期 (#78339, #76856)、通知 PUT 缺 `:id` 误删 (#79821)、启动连接应用数据库失败未显示底层错误 (#81232)、支持覆盖 c3p0 应用库连接池与 AWS RDS IAM 动态凭据 (#72705)，以及从 60 升级至 61 测试版失败 (#74124)。
- **商业版嵌入、多租户、行列安全、转换与远程同步修复（`60.1`–`60.9` / `60.15` / `60.25` / `60.27`，Pro/Enterprise；OSS 转换崩溃修复为 OSS）**：修复 Embedding SDK 调列宽触发 `ResizeObserver` 死循环崩溃 (#78557)、嵌入式应用剪贴板复制 (#80067)、跨域 SAML 弹窗无法关闭 (#73853)、`en` 区域与多行 Markdown 卡片内容翻译失效 (#73540, #73305) 及同仪表板标签页跳转 (#73882)；修复 Customer RCLS 无法使用指标 (#76044)、CLS 表生成无效 SQL (#73339)、租户集合面包屑显示“未知” (#80726)、租户数据选择器不显示有权限的表 (#71251)、Snowflake 带连字符角色与 GraalVM Python 身份模拟故障 (#73788, #73541) 及身份模拟破坏模型持久化 (#74289)；修复开源版转换加载商业版模型崩溃 (#72764)、远程同步虚假 YAML 差异与环境变量失效 (#72270, #68307) 以及序列化原生查询结果元数据缺失与导入变脏问题 (#75230, #77516)。
