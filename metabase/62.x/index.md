---
title: Metabase 62.x 更新总结
description: Metabase 62.x（已 EOL 归档）开源版与商业版全系列 10 个正式版本的中文更新总结与整合双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="62.x"
  date="2026-09-01"
  release-label="EOL"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://www.metabase.com/changelog/62"
/>

## 概览

Metabase 62.x 系列首发于 `2026-06-01`，已于 `2026-09-01` 结束官方支持（EOL）。本归档整合该主版本周期内全部 10 个正式版本（`62.1` 至 `62.7`、`62.17` 至 `62.19`，最终维护版发布于 `2026-09-01`），涵盖开源版（`v0.62.x`）与商业版（`v1.62.x`）。由于该系列已停止官方维护与安全更新，生产环境建议升级至受支持的长期支持版本 `64.x`（LTS）或更新的受支持版本线（如 `65.x`）。

在整个 62.x 生命周期中，Metabase 在 `62.1` 推出了自定义可视化、Data Studio Schema 查看器（ERD）、Library 子集合、OpenAI Codex / Claude 官方连接器、MCP 交互式图表、`@metabase/cli`、集中告警管理与图片 CSP，同时弃用旧版 Druid 驱动；后续维护版（`62.2`–`62.19`）持续扩展了 CLI OAuth 登录、OAuth 管理端点、搜索调试 API 与按需加载 Metabot 技能，并在 `62.17`–`62.19` 集中实施了 API 校验、依赖链权限、静态加密命令行化（`enable-encryption`）、OIDC `email_verified` 校验、转换数据源鉴权与收件人加密白名单等关键安全加固。参考 [官网 Changelog](https://www.metabase.com/changelog/62) 与 [版本支持周期](https://www.metabase.com/version-support)。

## Breaking Change

- **旧版 Druid 驱动弃用（`62.1`，OSS & Pro/Enterprise）**：旧版 Apache Druid 驱动已标记弃用 (#75142)，相关实例需迁移至 Druid JDBC 连接器。
- **API 参数与调用规范收紧（`62.17`，OSS & Pro/Enterprise）**：不再支持未文档化或前端非必需的 API 用法；`/api/card/{card-id}/query/{export-format}` 端点现要求 `parameters` 数组中每个参数提供非空 `id`（可从 `GET /api/card/{card-id}` 获取 UUID）。
- **问题依赖链全链路集合查看权限检查（`62.17`，OSS & Pro/Enterprise）**：用户必须对问题依赖链上的所有模型、指标及其他问题所在集合具备“查看”权限，否则卡片执行返回权限错误。
- **序列化导出移除数据库密钥（`62.17`，Pro/Enterprise）**：序列化导出不再包含数据库密钥字段，既有导入流程保持兼容。
- **停止启动时自动加密已有应用数据库（`62.19`，OSS & Pro/Enterprise）**：当应用数据库已包含数据时，Metabase 不再在启动阶段自动加密，须显式运行新增的 `enable-encryption` 命令启用静态加密 (#81237)。

## New Feature

- **自定义可视化、Schema 查看器与 Library 子集合（`62.1` / `62.2`，Pro/Enterprise）**：支持开发接入自定义可视化图表并集成下钻与工具提示 (#2318，需配合图片 CSP)；**Data Studio > Schema 查看器**可展示各 Schema 的实体关系图（ERD）及表外键关系 (#25956，并在 `62.2` 中对齐字段顺序、适配无 Schema 层级数据库与整理表菜单 #75716, #75616, #75202)；Library 支持子集合分组并优化搜索排名。
- **官方 AI 连接器、MCP 交互图表与 `@metabase/cli`（`62.1`–`62.4`，OSS & Pro/Enterprise；AI 用量与防护技能为 Pro/Enterprise）**：上架 OpenAI Codex 与 Claude 官方连接器；MCP 新增实体读取、创建集合与执行 SQL 工具并支持客户端内联可交互图表，后续补充 URL 别名与 TLS 代理 OAuth 发现 (#75025, #75110)、显式 `null` `collection_id` 保存至根集合 (#75727) 及 MCP Apps 可视化选项修正 (#75876, #75859)；发布基于 API 的 `@metabase/cli` 并在 `62.4` 新增 OAuth 登录认证 (#75451)。Pro/Enterprise 在 AI 使用情况分析中新增缓存 Token 统计 (#76847) 并默认始终启用 SQL 防护技能 (#76176)。
- **嵌入式分析增强（`62.1` / `62.6` / `62.18` / `62.19`，Pro/Enterprise）**：模块化嵌入改用 POST 传递 JWT 避免 URL 暴露与长度限制，新增 `parameters` 属性支持编程控制已显示筛选器 (#68086)，并在配置 SSO 时默认选中认证嵌入；后续新增多备用字体配置 (#80442) 与 Embedding SDK 作为 SAML 弹窗目标 (#80479)，同时清理 SDK v62 发布工作流中的 `latest` 标签 (#77976)。
- **告警管理、OAuth 运维与静态加密体系（`62.1`–`62.3` / `62.6` / `62.17` / `62.19`，OSS & Pro/Enterprise）**：新增**管理 > 工具 > 告警管理**集中排查与管理告警（`62.2` 计入 Webhook 渠道 #75379）与图片 CSP；新增 OAuth 客户端/令牌管理端点 (#74933)、搜索调试 API (#76233)、Snowflake `enablePutGet` 连接属性 (#77731)、`warehouse-allowed-hosts` 数据库网络白名单 (#79181)、`enable-encryption` 命令、仅加密含机密或高完整性要求的设置项 (#81506)、启动时加密静态加密列中残留明文 (#81498)、密码与重置令牌迁移至 `auth_identity` (#80718) 以及性能分析包纳入完整日志输出 (#80848)。

## Performance

- **前端资源、写入与任务调度优化（`62.1` / `62.2` / `62.5`，OSS & Pro/Enterprise；转换并行与 Metabot 按需加载为 Pro/Enterprise）**：支持编译时资源压缩与 Brotli 压缩 (#72221)；避免无变更字段反复更新 `metabase_table.updated_at` (#44946)；消除命令面板静态操作搜索的 500 毫秒首显延迟 (#73856)；合入多项 CPU 性能与静态生成改进 (#75554, #75534, #77225)。Pro/Enterprise 支持同次作业中转换任务并行调度 (#73098)，并改为按需加载 Metabot 技能 (#75249)，消除首次交互即消耗约 10 万个 Token 的开销 (#75069)。
- **大规模部署内存溢出（OOM）与同步瓶颈修复（`62.2` / `62.5`–`62.7` / `62.17` / `62.19`，OSS & Pro/Enterprise）**：修复依赖检查 OOM (#75748)、大权限图新建数据库连接 OOM (#76644)、BigQuery 同步大结构表未截断 `data_type` 导致 OOM (#78069)，以及依赖回填任务导致大型实例每小时 OOM 崩溃 (#79362)；降低权限请求内存开销并减少每库健康检查次数 (#78723, #78811, #78813)；修复多目录 Databricks 每个 Schema 字段同步耗时约 3.5 分钟的瓶颈 (#79504)；修复 `GET /api/collection` 填充 `:is_personal` 的平方级复杂度退化 (#79073)，减少数据加载往返 (#80958) 并支持服务端精确 Schema 筛选 (#81250)。

## Bugfix / Security

- **认证、SSO 与权限安全加固（`62.1` / `62.18` / `62.19`，OSS & Pro/Enterprise；OIDC/SAML/SSO、转换、身份模拟与沙箱为 Pro/Enterprise）**：修复 MongoDB 忽略 X.509 认证回退至 SCRAM-SHA-1 (#73748)、登录请求日志未记录登录者身份 (#74017)，并新增 `strong-enough` 密码类型 (#75104)；补齐原生查询数据操作（Action）API、测试订阅、通知发送与内联渠道、修订还原、元数据端点按表查询及 Slack 问题报告的权限与归属校验 (#80612, #80136, #80069, #80553, #81397, #80467)；加密订阅和提醒收件人并在发送时强制校验允许名单 (#81227)；限制公开和嵌入端点中的 `:param_fields` 范围 (#81383)，转义用户搜索 `LIKE` 元字符 (#81161) 并限制通知 Markdown 链接协议 (#80597)。Pro/Enterprise 侧在通用 OIDC 提供程序中校验 `email_verified` 声明 (#80269)、按字符串精确匹配 SSO 组名 (#80615)、校验嵌入式 SAML 弹窗来源 (#80494)、拒绝驱动默认角色哨兵值的模拟角色 (#80616)，并对转换数据源执行授权检查 (#80328)。
- **关键升级、迁移与数据完整性修复（`62.1`–`62.4` / `62.6` / `62.18` / `62.19`，OSS & Pro/Enterprise；序列化为 Pro/Enterprise）**：修复 MariaDB 无法升级或新装运行 62.x (#75458)、升级至 1.62 后 MySQL/PlanetScale 所有表被标记为非活动状态 (#75929)、MySQL 8.4 及 `task_run_notification_id` 迁移失败 (#76465, #76510)、MySQL 移除单表创建查询权限误删整库权限 (#74956)、单行数据无法解密中断整体流程改为重置空值 (#78383)，以及初始连接探测占用应用数据库连接池 (#81232)；Pro/Enterprise 修复将序列化数据导入旧版 Metabase 时无警告损坏内容的问题 (#78849)。
- **数据库驱动、缓存、MCP 与可视化修复（`62.1` / `62.2` / `62.5` / `62.17` / `62.19`，OSS & Pro/Enterprise）**：修复 ClickHouse 报表时区与日期分桶 (#79671, #79648)、BigQuery 字段筛选器失效与 `BigInteger` 映射 `INT64` (#75570, #78844)、Postgres 筛选时区 (#80155)、SQL Server `datetimeoffset` “今天”筛选 (#78612)、Mongo/MariaDB 等无 Schema 层级数据库浏览卡死 (#73928)、CSV 上传列名标准化冲突 (#72421)、更新卡片后查询缓存失效 (#78689)、可视化编辑器卡片设置未持久化保存 (#76819)，以及 Claude Web / Claude Code 使用 MCP 失败与 MCP Apps 凭据过期未刷新 (#75084, #80853)。
- **商业版嵌入、多租户、行列安全与 Metabot 修复（`62.1` / `62.3` / `62.4` / `62.7` / `62.17`–`62.19`，Pro/Enterprise）**：修复租户集合无法永久删除 (#74461)、租户子集合创建与浏览故障 (#75968) 及仪表板选择器显示未知 (#80726)；修复 Customer RCLS 权限组用户无法使用指标 (#76044)；修复 Embedding SDK 调列宽触发循环更新崩溃 (#78557)、受控 `parameters` 泄漏至下钻目标仪表板 (#76511)、原生 SQL 列标题编辑致命错误 (#76455) 及嵌入应用无法复制至剪贴板 (#80067)；修复 Metabot 同比增长查询聚合报错 (#78494)、生成无效笔记本查询 (#73676) 及切换组级权限未清除“所有租户用户” Metabot 权限 (#80394)。
