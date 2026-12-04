---
title: Metabase 61.x 更新总结
description: Metabase 61.x（已 EOL 归档）开源版与商业版全系列 12 个正式版本的中文更新总结与整合双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="61.x"
  date="2026-09-01"
  release-label="EOL"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://www.metabase.com/changelog/61"
/>

## 概览

Metabase 61.x 系列首发于 `2026-04-30`，已于 `2026-09-01` 结束官方支持（EOL）。本归档整合该主版本周期内全部 12 个正式版本（`61.1` 至 `61.9`、`61.19` 至 `61.21`，最终维护版发布于 `2026-09-01`），涵盖开源版（`v0.61.x`）与商业版（`v1.61.x`）。由于该系列已停止安全更新与维护，生产环境建议升级至受支持的长期支持版本 `64.x`（LTS）或更新的受支持版本线（如 `65.x`）。

整个 61.x 周期以嵌入式分析、AI 治理与指标探索为首发主线，并在后续维护版（尤其是 `61.19`–`61.21`）密集完成了多轮安全架构加固：Pro/Enterprise 版推出嵌入使用情况分析、模块化嵌入主题、按用户组的 AI 权限与用量限额以及 Metabot 定制能力；全版本带来跨数据源指标算术运算、MCP 新工具与反向代理 OAuth 发现、`warehouse-allowed-hosts` 网络白名单、会话密钥服务端签名与 `enable-encryption` 显式静态加密命令，同时收紧了导出 API 参数校验、问题依赖链集合查看权限及订阅收件人加密校验。参考 [官网 Changelog](https://www.metabase.com/changelog/61) 与 [版本支持周期](https://www.metabase.com/version-support)。

## Breaking Change

- **导出 API 参数与调用方式收紧（`61.19`，OSS & Pro/Enterprise）**：不再支持未文档化或前端非必需的 Metabase API 调用方式；`/api/card/{card-id}/query/{export-format}` 端点现要求 `parameters` 数组中每个参数均包含非空 `id`（可从 `GET /api/card/{card-id}` 返回的参数数组中获取 UUID）。
- **问题依赖链全链路集合查看权限校验（`61.19`，OSS & Pro/Enterprise）**：用户必须对问题整条依赖链上的所有模型、指标与其他问题所在集合均具备“查看”权限，否则卡片执行将返回权限错误。
- **序列化导出移除数据库密钥（`61.19`，Pro/Enterprise）**：序列化导出不再包含数据库密钥字段，既有导入流程保持兼容。
- **停止启动时自动加密已有应用数据库（`61.21`，OSS & Pro/Enterprise）**：当应用数据库已包含数据时，Metabase 不再在启动阶段自动执行加密，须显式运行新增的 `enable-encryption` 命令启用静态加密 (#81237)。
- **指标浏览器交互变更（`61.1`，OSS & Pro/Enterprise）**：查看指标时改为单击鼠标左键打开分组菜单（原为右键）；在顶部栏添加多个指标时须输入逗号、添加下一个指标后按 Enter。

## New Feature

- **嵌入式分析与主题定制（`61.1` / `61.20` / `61.21`，Pro/Enterprise；JWT 访客嵌入续期与正文传参为 OSS & Pro/Enterprise）**：在“使用情况分析”集合中新增嵌入仪表板（支持按嵌入项、认证类型、租户及可选 PII 维度分析，查询日志新增数据库路由与身份模拟列）；支持在**管理 > 嵌入 > 主题**创建并一键应用外观主题 (#73535)；改进移动端触控交互，新增 `useMetabot` 钩子、多备用字体配置 (#80442) 及 Embedding SDK 作为 SAML 弹窗目标 (#80479)。全版本支持通过 `guestEmbedProviderUri` 自动续期访客 JWT (#69010) 并在 JWT 正文中传递参数 (#47486)。
- **AI 治理、Metabot 扩展与自助购买（`61.1`–`61.3` / `61.21`，Pro/Enterprise）**：新增按用户组的 AI 工具权限与 Token/消息上限（**管理 > AI > 使用权限**）、AI 使用情况分析（支持按资料/用户名/IP 排序 #74380 及按 `MB_AI_USAGE_MAX_RETENTION_DAYS` 自动裁剪历史数据 #74035, #74441）、Metabot 名称与图标定制以及分工具系统提示词；Metabot 查询构建能力扩展至自定义表达式、自定义列、联接与多步骤查询，并新增管理员自助购买 (#74602)、自托管反馈收集 (#74555)、未配置引导入口 (#72298) 及更多环境变量文档 (#79662)。
- **指标浏览器算术运算与 MCP 生态（`61.1` / `61.3` / `61.5` / `61.7`，OSS & Pro/Enterprise）**：指标浏览器支持跨表、跨数据库对指标执行算术运算，新增“总计”选项卡、分群筛选与更清晰的无权限状态提示 (#75068)；MCP 与 Agent API 迁至独立设置页 (#73838)，新增 `create_question` 与 `create_dashboard` 工具 (#72742，在 `61.7` 中支持显式传入 `null` 保存至根集合 #75727，在 `61.5` 中明确报告保存目标集合 #75491)、Cursor 一键安装直达按钮 (#72890)、ChatGPT 应用适配与工具列表变更通知 (#74435, #74679)，以及反向代理场景下的 MCP 规范 URL 与 OAuth 发现 (#75494)。
- **加密、安全配置与运维增强（`61.9` / `61.19`–`61.21`，OSS & Pro/Enterprise；行列安全导航与属性聚焦为 Pro/Enterprise）**：新增 `warehouse-allowed-hosts` 限制可连接的数据库网络 (#79181)、服务端密钥签署会话密钥选项 (#80046)、`enable-encryption` 命令与启动时清理静态加密列残留明文 (#81237, #81498)、密码与重置令牌迁移至 `auth_identity` (#80718)、按数据库引擎执行健康检查 (#78813)，以及更清晰的安全公告受影响版本范围 (#78649) 与目标数据库错误提示 (#77893)；Pro/Enterprise 支持从行列安全设置直接浏览关联问题 (#77614) 并在添加用户属性时自动聚焦 (#77715)。
- **转换与远程同步（`61.1` / `61.3`，Pro/Enterprise / Cloud）**：转换改为按次计费（前 1,000 次免费）并支持停用而不删除作业，内部查询改用转换专属超时 (#72522)；序列化与远程同步改用可读文件名、跳过默认值、精简冗余卡片字段并在 Git 同步时清理过期 YAML (#71583, #71544, #71739, #72055)。

## Performance

- **查询与元数据访问优化（`61.1` / `61.19` / `61.21`，OSS & Pro/Enterprise）**：为 Oracle 和 SQL Server 实现 `current-user-table-privileges` 消除表权限 N+1 查询瓶颈 (#72043)；修复多目录大规模 Databricks 部署因 `IN` 元组比较导致每个 Schema 字段同步耗时约 3.5 分钟的问题 (#79504)；提升 `GET /api/collection` 性能 (#79073)；省去加载数据时冗余的服务端往返请求 (#80958)，并在所有目标 Schema 明确指定名称时改为服务端筛选 (#81250)。
- **CPU 开销与内存稳定性优化（`61.4`–`61.6` / `61.19`，OSS & Pro/Enterprise）**：合入多项核心与 CPU 性能优化 (#74326, #74406, #74706, #74325, #75553, #75533)；修复数据库同步期间 `set-default-table-permissions!` 全表加载 `data_permissions` 引发 OOM (#76077)，以及依赖回填任务导致大型实例每小时内存耗尽崩溃的问题 (#79362)。
- **AI 与大模型开销优化（`61.1` / `61.7`，Pro/Enterprise）**：为 Anthropic 模型启用提示词缓存以降低延迟与重复上下文消耗 (#72851)，并优化 Metabot 在大型数据库上的响应与执行性能 (#76944, #76588)。

## Bugfix / Security

- **认证、加密与端点安全加固（`61.4` / `61.5` / `61.20` / `61.21`，OSS & Pro/Enterprise；SSO、SAML 弹窗与数据参考沙箱为 Pro/Enterprise）**：从 `/api/session/properties` 移除 `setup-token` (#72908)；连接 Databricks 时校验 `VolumeOperationAllowedLocalPaths` (#74375)；为 MCP `create_query`、原生查询数据操作（Action）API、测试订阅与通知内联渠道补齐权限校验 (#74869, #80612, #80136, #80069)；加密订阅与提醒收件人并在发送时强制检查允许名单 (#81227)；限制公开和嵌入端点中的 `:param_fields` 范围 (#81383)；转义通知邮件参数与标题并限制 Markdown 链接协议 (#80055, #80597)；修复修订还原表权限检查 (#80553)、元数据端点按表查询权限 (#81397) 及 Slack 问题报告权限与身份归属控制 (#80467)。Pro/Enterprise 侧强制数据参考遵循沙箱限制 (#74902)、拒绝与驱动默认角色哨兵值相同的模拟角色 (#80616)、按字符串精确匹配 SSO 组名 (#80615)、校验嵌入式 SAML 弹窗来源 (#80494)，并修复仅配置 OIDC 时无法禁用密码登录的问题 (#75252)。
- **前后端依赖安全升级（`61.7`，OSS & Pro/Enterprise）**：集中更新 Apache HTTP 客户端库、c3p0、Jackson、Netty、OpenTelemetry 以及前端库 `dompurify`、`js-yaml` 与 `markdown-it` 以纳入上游安全修复 (#77204, #77000, #76980, #76899, #76533, #76531, #76530, #76529)。
- **升级迁移、数据库驱动与缓存修复（`61.1` / `61.3` / `61.4` / `61.6` / `61.19`–`61.21`，OSS & Pro/Enterprise）**：修复从 v60 升 61 beta 及从 v59 直升 v61 的迁移失败 (#74047, #74443)；修复 MySQL 移除单表创建查询权限误删整库权限 (#74956)、`stale-while-revalidate` 缓存刷新期间返回过期结果 (#78339) 与初始连接探测占用应用数据库连接池 (#81232)；修复 Snowflake UUID 列同步 (#71595)、SQLite 外键同步与自定义列类型持久化 (#45788, #75604)、MongoDB/MariaDB 等无 Schema 层级数据库浏览卡死与字段跳过 (#73928, #79101)、ClickHouse 日期分桶 (#79648)、BigQuery `BigInteger` 映射 `INT64` 与超 1 MB 报错 (#78844, #79019)、Postgres 筛选时区 (#80155)、SQL Server `datetimeoffset` “今天”筛选 (#78612) 及 Slack 频道改名后订阅失效 (#19496)。
- **商业版嵌入、行列安全、多租户与 AI 修复（`61.1`–`61.3` / `61.7` / `61.9` / `61.19`–`61.21`，Pro/Enterprise）**：修复 Embedding SDK 样式泄漏 (#72956)、认证状态钩子初始恒为 `null` (#73608)、调整表格列宽触发 `ResizeObserver` 崩溃 (#78557)、嵌入式应用无法复制至剪贴板 (#80067) 与翻译端点竞态 (#73927, #71279)；修复 SQL 问题沙箱配置 (#74290)、高级 RLS 字段重映射 (#78187)、Customer RCLS 无法使用指标 (#76044)、组映射禁用用户预配 (#75352)、租户集合选择器显示“未知” (#80726)、切换组级权限未清理“所有租户用户” Metabot 权限 (#80394) 及升级后使用情况分析失效 (#76421)。
