---
title: Metabase 63.x 更新总结
description: Metabase 63.x（已 EOL 归档）开源版与商业版全系列 11 个正式版本的中文更新总结与整合双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="63.x"
  date="2026-10-27"
  release-label="EOL"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://www.metabase.com/changelog/63"
/>

## 概览

Metabase 63.x 系列首发于 `2026-07-07`，已于 `2026-11-01` 结束官方支持（EOL）。本归档整合该主版本周期内全部 11 个正式版本（`63.1`、`63.2`、`63.14` 至 `63.22`，最终维护版发布于 `2026-10-27`），涵盖开源版（`v0.63.x`）与商业版（`v1.63.x`）。由于该系列已停止官方维护与安全修复，生产环境建议升级至受支持的长期支持版本 `64.x`（LTS）或更新的受支持版本线（如 `65.x`）。

整个 63.x 生命周期在首发版推出了多云 AI 提供商接入、MCP 客户端内联图表与 OAuth 动态注册、React Embedding SDK 自定义可视化与 `useAction` Hook、基于认证器应用的 2FA、矩形树图、仪表板 PDF 订阅附件与 Snowflake CSV 上传；同时将内置示例数据库由 H2 迁移至 SQLite。随后的 `63.14`–`63.22` 维护周期持续密集落地了一系列高危安全修复与运维防线，涵盖 JWT SSO SQL 注入、OIDC 账户接管、简单 RCLS 故障放行（fail open）、持久化模型缓存绕过沙箱、多款数据库 JDBC 参数注入、敏感列与查询错误脱敏、加密启动保护开关、版本 EOL 与漏洞告警横幅以及文件路径限制。参考 [官网 Changelog](https://www.metabase.com/changelog/63) 与 [版本支持周期](https://www.metabase.com/version-support)。

## Breaking Change

- **示例数据库由 H2 切换为 SQLite（`63.1`，OSS & Pro/Enterprise）**：随包附带的 Sample Database 迁移至 SQLite；升级后基于旧示例数据库创建的已有问题将被删除。
- **查询日志注释移至 SQL 末尾与移除废弃标头（`63.1`，OSS & Pro/Enterprise）**：BigQuery 与 Starburst（Trino）的“在查询中包含用户 ID 和查询哈希”注释改为附加在 SQL 末尾以对齐行号，依赖首行解析日志的脚本需改为读取末行 (#76462)；移除已废弃的 `X-XSS-Protection` 响应头 (#11444)。
- **API 校验、依赖链集合权限与序列化密钥变更（`63.14`，OSS & Pro/Enterprise；序列化为 Pro/Enterprise）**：不再支持未公开或前端非必需的 API 用法，`/api/card/{card-id}/query/{export-format}` 要求 `parameters` 数组中每个参数提供非空 `id`（UUID）；用户须对问题整条依赖链上的所有模型、指标及其他问题所在集合具备“查看”权限；序列化导出不再包含数据库密钥（仍支持导入）。
- **静态加密改为显式命令与启动保护开关（`63.16` / `63.17`，OSS & Pro/Enterprise）**：Metabase 不再在启动阶段自动加密已有应用数据库，须显式运行新命令 `enable-encryption` (#81237)；`63.17` 进一步提供 `MB_DISABLE_LEGACY_STARTUP_ENCRYPTION` 环境变量，可在检测到旧版明文时直接拒绝启动而非自动加密 (#82097)。

## New Feature

- **多提供商 AI 接入与 MCP 协议扩展（`63.1` / `63.14`，OSS & Pro/Enterprise；Metabot 与 Metabase AI 服务为 Pro/Enterprise / Cloud）**：应用内 AI 新增 AWS Bedrock、Microsoft Azure 与 OpenAI 接入，`63.14` 扩展 Mistral (#78521)、Z.AI (#78253) 及 OpenRouter 上的 Kimi K3、DeepSeek V4、Mistral Medium 3.5 与 GLM-5.2；MCP 服务器新增客户端内联图表 (#75550)、创建指标 (#76690)、将原生 SQL 保存为问题 (#76170)、搜索问题/仪表板/集合 (#76316)，并在**管理 > AI > MCP > 授权**新增 OAuth 动态客户端注册与审批审计标签页。
- **双因素认证 2FA 与认证配置改版（`63.1` / `63.21`，Pro/Enterprise）**：推出基于认证器应用的 2FA（支持邮件 2FA 后备，可在**管理设置 > 认证**启用），并在 `63.21` 重新设计 SAML 与 OIDC 配置页面 (#81833)。
- **嵌入式分析与 SDK 能力增强（`63.1` / `63.14` / `63.15` / `63.18`–`63.20`，Pro/Enterprise）**：React Embedding SDK 新增 `allowedCustomVisualizations` 属性与 `useAction` Hook，查询构建器改按创建查询权限控制 (#76862)，白标 PDF 导出移除品牌标识 (#76426)；后续补充剪贴板复制 (#80067)、SAML 弹窗目标 (#80479)、多后备字体 (#80442)、`EditableDashboard` 的 `dataPicker` 支持 (#82259)、关闭自动重跑时支持按需手动重跑 (#83595)，并面向 React 18 宿主应用发出即将要求 React 19 的升级提示 (#82432)。
- **可视化、PDF 订阅与数据接入（`63.1`，OSS & Pro/Enterprise；Data Studio 为 Pro/Enterprise）**：新增**矩形树图**；仪表板邮件与 Slack 订阅支持服务端生成并附加 PDF（OSS/Starter 带水印），PDF 与订阅完整渲染地图图例、详情视图、透视表、表情符号与 Markdown 对齐；支持向 Snowflake 上传 CSV (#35069)、从 Trino/Presto/Athena 同步表/列描述、指标浏览器侧栏维度选择器、按 ID 运行已保存问题 (#71688)、文档描述字段及 Data Studio 已发布表筛选 (#74702)。
- **生命周期告警、路径限制与安全运维（`63.14` / `63.15` / `63.17` / `63.19` / `63.21`，OSS & Pro/Enterprise；使用情况分析记录与转换校验为 Pro/Enterprise）**：新增 `warehouse-allowed-hosts` 数据库网络白名单 (#79181)、服务端会话密钥签名设置 (#80046)、按设置名隔离的加密上下文 (#81751)、自托管严重漏洞“立即升级”管理员横幅 (#82214)、版本停止支持（EOL）提示横幅 (#83276)，以及应用于 SQLite 文件校验的可读/可写路径限制 (#81794, #83497)；Pro/Enterprise 在使用情况分析中记录数据操作（Action）执行 (#82257) 并阻止将转换目标表设为源表之一 (#81676)。

## Performance

- **前端首屏、SQL 编辑器与大结果集导出优化（`63.1` / `63.17` / `63.19`，OSS & Pro/Enterprise）**：按需延迟加载 ECharts、Leaflet 与 `react-virtualized` 缩短首屏耗时；修复大型 Schema 下 SQL 编辑器输入响应显著变慢的性能回归 (#77377)；修复 BigQuery 宽结果集 CSV 导出较 `v0.53.9.5` 变慢约 2.3 倍的回归 (#79273)，并优化 `fix-sql-params` 正则及免参数查询避免访问仓库 (#81893, #81727)。
- **同步、接口往返与并发稳定性优化（`63.1` / `63.14` / `63.16` / `63.19`，OSS & Pro/Enterprise；缓存策略与序列化为 Pro/Enterprise）**：提升 Athena 字段值同步 (#45335) 并跳过永久失败的指纹重算 (#75640)；修复多目录大型 Databricks 每个 Schema 字段同步耗时约 3.5 分钟的问题 (#79504)；优化无 Schema 层级数据库元数据载荷 (#73928)、`GET /api/collection` (#79073) 与字段值处理 (#79132)，减少数据加载往返 (#80958) 并支持服务端精确 Schema 筛选 (#81250)；修复 Snowflake HTTP 连接池泄漏导致查询阻塞 (#83093)、多主节点更新 `last_viewed_at` 死锁 (#72929) 以及自适应缓存最短查询时长与预刷新热度计算偏差 (#78340, #78341)。
- **内存耗尽（OOM）防护（`63.1` / `63.21`，OSS & Pro/Enterprise；序列化为 Pro/Enterprise）**：修复 ClickHouse 仪表板筛选器绕过 `FieldValues` 缓存触发高开销 JOIN 导致 OOM (#74154) 与超大量字段实例序列化 OOM (#57737)；`63.21` 限制数据透视表分组字段组合数上限以防高维透视查询耗尽内存 (#83882)。

## Bugfix / Security

- **高危认证、权限绕过与数据隔离漏洞修复（`63.16` / `63.18`–`63.20`，OSS & Pro/Enterprise；SSO、RCLS、沙箱与嵌入为 Pro/Enterprise）**：修复 JWT SSO 分组同步构造声明触发 SQL 注入 (#80615)、通用 OIDC 未校验 `email_verified` 导致账户接管 (#80269)、简单行列级安全策略（RCLS）在类型不可比较时默认放行暴露全部行数据 (#81821)、沙箱/身份模拟/数据库路由用户借持久化模型缓存绕过沙箱隔离 (#82579)、嵌套卡片参数 `values_source_config.card_id` 权限绕过泄露私有卡片数据 (#82600)、嵌入式仪表板返回已归档卡片数据 (#82529)、应用日志明文泄露 `pgvector` 凭据 (#82930)，以及仪表板标题卡片在邮件中注入不安全 HTML/脚本 (#80597)。
- **数据库驱动、渲染、证书与响应脱敏加固（`63.17` / `63.20`–`63.22`，OSS & Pro/Enterprise；LDAP、身份模拟与沙箱为 Pro/Enterprise）**：加强 Snowflake、Databricks、Vertica、SQLite 与 Druid 的主机/端口及 JDBC 参数校验，阻断访问任意 URL/本地文件或实例化任意 Java 类 (#83126, #83156, #83285, #82785, #83286)；限制 PDF/PNG 渲染的链接与图片 URL 类型 (#82755) 以及 `_metabase_metadata` 仅设描述性属性 (#83886)；Docker 镜像取消信任 `emSign ECC Root CA - G3` 根证书 (#85066)；校验 LDAP 服务器证书 (#81039) 并对所有 `sql-jdbc` 身份模拟查询强制单语句限制 (#81653)；仅从已认证超级用户请求推导 `site-url` (#81130)；在查询中间件跟踪敏感列 (#83593)、移除沙箱响应列指纹 (#83366) 与非必要 `native_form` (#83807)、对公开透视查询错误脱敏 (#82531)、加强请求头校验与代码片段检查 (#82509, #83685)、`POST /oauth/authorize/decision` 省略 `Referer` (#76305)，并令 `load-from-h2`/`dump-to-h2` 不再复制会话 (#83914)。
- **API、通知、Metabot 与 SAML 安全收紧（`63.14`–`63.17` / `63.19` / `63.21` / `63.22`，OSS & Pro/Enterprise；Metabot、转换、SAML、嵌入与 RLCS 为 Pro/Enterprise）**：加密订阅和提醒收件人并强制检查允许列表 (#81227)；限制公开和嵌入端点的 `:param_fields` (#81383)；补齐原生查询数据操作（Action）、测试订阅、通知内联渠道、修订回滚、表级元数据端点、Slack 错误报告与 `GET /api/transform/run/:run-id` 权限校验 (#80612, #80136, #80069, #80553, #81397, #80467, #81761)；确保 Metabot 元数据遵循沙箱/身份模拟/路由并阻止无权用户打开 SQL 编辑器 (#81769, #80290)；校验嵌入 SAML 弹窗来源 (#80494)、补齐 Auth0 SLO `SessionIndex` (#77837)、修复过期会话 Cookie 覆盖嵌入会话头 (#81132) 及数据仓库与 RLCS 边界条件 (#85440)。
- **数据库驱动、升级迁移、远程同步与查询修复（`63.1` / `63.2` / `63.14`–`63.22`，OSS & Pro/Enterprise；序列化、远程同步与 Embedding SDK 为 Pro/Enterprise）**：升级 ClickHouse 兼容版本至 26.9 / 0.11.0 (#82869) 并修复其报表时区、日期分桶与 `WITH RECURSIVE` (#79671, #79648, #73161)；JAR 清单补充 `Add-Opens` (#85226)、连接失败及时关闭空连接池 (#84206) 并允许 Databricks 按配置使用 Thrift 客户端 (#79840)；修复 SQL Server Fabric/Synapse `instanceName` 连接故障 (#81270)、Postgres JSON 展开遇无权列跳过整表 (#83790) 及 `::` 类型转换解析 (#81373)、`load-from-h2` 遗漏 `transform` 表违反外键 (#78704)、Windows 主机 Git 远程同步推送失败 (#74095)、序列化跨版本导入损坏与覆盖自定义可视化 (#78849, #83808)、一对多联接链式筛选改为半连接 (#83955)，以及 Metabot 结构化查询改用 MBQL 5 格式发送至前端 (#83113)。
