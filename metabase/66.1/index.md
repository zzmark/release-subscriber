---
title: Metabase 66.1 更新总结
description: Metabase 开源版和商业版 66.1 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="66.1"
  date="2026-12-16"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.66.1"
/>

## 概览

Metabase 66.1（开源版 `v0.66.1.x` 与 Pro/Enterprise 商业版 `v1.66.1.x`）是 66 常规主线（EOL `2027-03-01`）的首个正式版本，推出 Motherduck 驱动、嵌入式数据应用、Git 集成 Worktrees、全新“汇总”侧栏与电子表格风格透视表构建器、实例健康检查（Pro/Enterprise）以及图例位置与趋势线样式等可视化配置，同时全面焕新应用界面并将“远程同步”更名为“Git 集成”。[官网 Changelog](https://www.metabase.com/changelog/66#metabase-661)

**升级注意事项**：升级前请确认 Embedding SDK 宿主已升级至 **React 19.2+**（React 18 需继续使用 LTS 64）；Agent API 默认禁用并将在 v67 移除（Pro/Enterprise）；序列化与 Git 同步导出移除 `created_at` 等字段并将 `visibility_type` 替换为 `data_layer`，升级后首次导出会产生一次性差异（Pro/Enterprise）；并核对 API 参数 `collection_preview` 移除、`GET /api/card/:id` 不再支持 `legacy-mbql=true` (#87751) 及 `/api/transform*` 字段 `can_execute` 更名为 `can_run` (#89540)。另外在 66.1 后官方已紧接着发布修复 CVE 与 OOM 的 `66.2` 及性能优化 `66.3`，生产升级建议直接评估最新 `66.3`。

## Breaking Change

- **Embedding SDK 停止支持 React 18（OSS & Pro/Enterprise）**：自 v66 起要求宿主应用升级至 React 19.2+，仍需使用 React 18 的用户应保留在 Metabase LTS 64。
- **Agent API 禁用与弃用（Pro/Enterprise / AI）**：v66 默认禁用 Agent API 并将于 v67 移除；v66 内管理员可在**管理 > AI** 临时重新启用，官方建议迁移至 [Metabase 官方 MCP 服务器](https://www.metabase.com/docs/latest/ai/mcp)。
- **序列化与 Git 同步格式变更（Pro/Enterprise）**：移除 `created_at` 等实例级时间戳，`serdes/meta` 仅保留模型条目，`visibility_type` 替换为 `data_layer`，使用序列化或 Git 同步的工作流升级后会产生一次结构性差异。
- **API 与字段移除或变更（OSS & Pro/Enterprise）**：
  - 移除 `collection_preview` 参数：`POST /api/card/:id/query` 不再根据 `collection_preview: true` 剥离指标分组，卡片、集合条目与仪表板条目 API 及序列化导出均不再返回该字段。
  - `GET /api/card/:id` 即使传入 `legacy-mbql=true` 也始终以 MBQL 5 返回 `dataset_query` (#87751)。
  - `/api/transform` 与 `/api/transform-job` 响应字段 `can_execute` 更名为 `can_run` (#89540)。

## New Feature

- **Motherduck 驱动与数据库连接认证（OSS & Pro/Enterprise；数据库路由为 Pro/Enterprise）**：新增原生 **Motherduck** 驱动，支持 CSV 上传与转换（暂不支持数据操作（Action）、数据编辑及模型持久化）；新增 BigQuery ADC、AWS Redshift IAM (#66466)、Databricks HTTP WIF、通用 OIDC 文件令牌 WIF、AWS/Azure 文件式 WIF、Snowflake External OAuth 以及 Oracle 数据库路由（Pro/Enterprise）；新增 ClickHouse JSON 列展开、精确同步 `ORDER BY (id)` 主键 (#87848) 及更严格的 UUID 筛选检验 (#86493)；支持 MongoDB 原生透视表（需 `MB_USE_NATIVE_PIVOT_TABLES=true`，#15008）及 Starburst/Trino `number` 类型。
- **Metabot 与 AI 工具体系扩展（Metabot 与托管 AI 主要面向 Pro/Enterprise；MCP 与协议改进同步包含）**：
  - **Metabot 创建与编辑仪表板 (#68960)**：可直接增删改移图表、标题与链接，操作筛选器与标签页并即时保存；提示词缓存改为直接从缓存读取对话历史（减少一半以上写入 Token、单次运行成本降约 15%，并启用 Bedrock 对话缓存）；每轮上限增至 20 步 (#86898)、查询超时调至 90 秒 (#87828) 并支持自动换路重试。
  - 新增通用 **OpenAI 兼容提供商**及 Claude Haiku 5.5（推理版）、Gemini 3.8 Flash、GLM-5.3-Flash；支持复用 SQL 编辑器片段 (#86016)、跨两库查询 (#86652)、模型 SQL 修改建议 (#86120)、对话 JSON 下载 (#87490) 与按表/问题读取数据开关 (#76601)；MCP 屏蔽原始 SQL 堆栈与库错提示 (#85087, #84904) 并兼容 Copilot Studio (#89381)。
- **嵌入式分析升级（多数组件限 Pro/Enterprise；SDK 基础跳转与容器改进包含 OSS & Pro/Enterprise）**：
  - 推出**嵌入式数据应用（Embedded data apps，Pro/Enterprise）**，支持通过模块化嵌入与 SSO 嵌入 v65 数据应用（`DataApp` / `metabase-data-app`、`initialPath`/`onPathChange`）；模块化嵌入数据选择器支持语义层与 `entityTypes={["semantic-layer"]}`（Pro/Enterprise）。
  - 支持主路由数据库“允许匿名访问” (#73899, #76242)、`navigatedEntityParameters` 受控参数 (#78556)、SDK 按实体 ID 跳转至仪表板标签页和卡片 (#84851)、渲染 `metabase-browser` 前等待登录 (#84866) 及自定义可视化 donor iframe URL 配置 (#79703)。
- **可视化、分析与 Git 集成 Worktree（OSS & Pro/Enterprise；Git 集成与健康检查为 Pro/Enterprise）**：
  - 图表视图推出**全新“汇总”侧栏**（支持 `=` 编写或 AI 生成公式，以及电子表格风格行/列/值透视表构建器）；支持引用问题列作为仪表图与数值图**动态目标值/范围** (#6514)；新增图例位置 (#8437)、表格隔行底纹 (#13385)、折叠仪表板筛选器 (#50157)、横向条形图“其他”分组 (#57035)、趋势线自定义样式、数字卡长标题两行换行与说明提示 (#88399) 及列货币标签前置/后置 (#8903)；基于应用数据库的搜索支持 MySQL 并默认启用 (#87270)。
  - 推出 **Git 集成 Worktrees**（原“远程同步”更名为“Git 集成”，设置前缀迁移至 `git-sync-*` 并兼容旧配置，Pro/Enterprise），支持分支隔离开与从服务器目录直接同步，Git 内容默认标记为官方集合（Curated）；推出**实例健康检查**（**管理 > 安全中心 > 健康检查**，Pro/Enterprise）；**可写连接**向 Pro 与 Enterprise 全版本开放 (#88848)；支持设置管理员页白名单 (#83775)、非管理员安全中心权限 (#88163) 及数据库连接参数运维允许列表 (#89449)。

## Performance

- **加载、缓存与 SQL 编译器优化（OSS & Pro/Enterprise；身份模拟优化为 Pro/Enterprise）**：将内置字体按拉丁与非拉丁拆块按需下载 (#82875)；透视表延迟至点击时再计算下钻元数据降低浏览器内存 (#83055)，并修复 TTL 缓存策略透视表未命中缓存 (#84718)；批量删除卡片不再写搜索冗余快照 (#82640)。
- 引用其他问题的原生 SQL 每次查询仅编译各引用卡片与身份模拟检查一次，并新增 AppDB 语句与结果缓存 Prometheus 指标 (#89026)；恢复 `metabase_sql_parsing_context_disposals_expired_total` 计数 (#87247)；停止刷新已移除卡片的缓存 (#82575)、修复查询超时后持续占用 CPU 长达 10 小时 (#80261) 与自动刷新导致的仪表板内存泄漏 (#82660)；语义搜索 (#86985) 与探索摘要 (#85167) 权限校验减少加载开销（Pro/Enterprise）。

## Bugfix / Security

- **安全边界、认证与信息泄露修复（OSS & Pro/Enterprise；部分为 Pro/Enterprise）**：
  - 加固嵌入参数处理、数据沙箱查询错误响应、重映射元数据、登录属性校验与 `static-viz` SVG 安全 (#89420)；修复 `HighlightExpression` 未转义 HTML 安全隐患 (#74389) 及导出数据包含“仅在详情视图中显示”列的数据泄露 (#70909)。
  - 加固 OIDC 重定向校验与 state Cookie 解码 (#81129)；禁止已停用用户打开密码重置表单 (#77560) 与管理员重置 SSO 用户密码 (#84940)；校验 IdP 重定向 URI 协议头 (#76232) 并修正 PKCS12 `cacerts` 信任库支持 (#84819)。
  - 修复 MCP 读取仪表板暴露无权查看的系列卡片名称与字段 ID (#86866)、阻止无原生查询权限用户经 Metabot 打开 SQL 编辑器 (#80290) 及启用白标后 Metabot 泄露文档链接 (#84005)。
  - 修复无权访问父集合的子集合暴露给祖先集合问题 (#50598)、只读用户误见集合权限弹窗 (#15354)、个人集合树移入共享集合后深层权限丢失 (#79136，Pro/Enterprise)、GUI 问题取消字段破坏 RLS 查询 (#66617，Pro/Enterprise)、使用分析暴露加密原始列 (#86520，Pro/Enterprise) 及安全中心通知包含停用用户 (#87176，Pro/Enterprise)。
- **查询、可视化、同步与订阅修复（OSS & Pro/Enterprise；Git 同步/序列化为 Pro/Enterprise）**：
  - 修复跨阶段隐式连接 SQL 无效 (#89432)、外键混用列检测 (#89771)、ClickHouse 时区筛选器偏移 (#87823)、超 32,767 字符 XLSX 导出 (#80572) 及时间序列图 X 轴忽略 `convertTimezone` (#86946)。
  - 修复环境变量字母数字段解析错误 (#83713)、取消云迁移永久停摆调度器 (#84138)、BigQuery `STRUCT` 同步 OOM (#74413)、ClickHouse 重试日志刷屏 (#85504)、序列化流未关导致归档损坏 (#80085, #75165) 及多渠道订阅部分失败仍显成功 (#84656)。
