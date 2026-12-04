---
title: Metabase 65.2 更新总结
description: Metabase 开源版和商业版 65.2 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="65.2"
  date="2026-10-30"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.65.2"
/>

## 概览

Metabase 65.2 是官方推荐下载的 v65 正式版（开源版 `v0.65.2.x`、Pro/Enterprise 商业版 `v1.65.2.x`）。由于发布时间表配置有误，65.2 紧随 65.1 发布，两者内容完全一致并在官网共用同一份变更说明。v65 推出研究模式（Research mode）、数据应用（Data apps，Beta）、Monitor 新增三项管理页面、全新嵌入中心（Embedding hub）、Library 独立仪表板与无模型数据操作（Action），并显著加快启动与首屏加载速度、补齐多项权限与证书安全修复。[官网 Changelog](https://www.metabase.com/changelog/65#metabase-651-652)

**升级注意事项**：升级前请核对 Remote Sync 仅默认同步 Library（Pro/Enterprise）、数据操作（Action）创建与运行权限收紧、Metabot 默认读取查询结果（Pro/Enterprise）、`MB_LLM_MAX_TOKENS` 及两个旧 API 端点移除、转换表冲突状态码由 `403` 改为 `409`，以及序列化格式与 Postgres CTE 编译变化。

## Breaking Change

- **Remote Sync 默认仅同步 Library（Pro/Enterprise）**：移除选择 Library 之外集合的配置界面；既有外部集合配置暂可继续运行但后续将弃用，请尽快将需同步内容移入 Library (#84889、#84802)。
- **数据操作（Action）权限收紧（OSS & Pro/Enterprise）**：仅管理员可*创建*数据操作（Action） (此前具备模型 Curate 管理权限与 SQL 权限的用户也可创建，#85285)；配置了行级或列级安全策略（RLS/CLS，Pro/Enterprise）的用户无法再*运行*数据操作（Action）。
- **Metabot 查询结果读取、Token 上限与 MCP 认证变更（Pro/Enterprise）**：Metabot 默认可读取并处理查询结果（数据会发送给所选 AI 提供商，可在**管理 > AI > Metabot 设置 > 允许 Metabot 读取查询结果**关闭）；移除 `MB_LLM_MAX_TOKENS` 环境变量，改为各提供商统一 32,000 Token 输出上限 (#82436)；移除使用会话或 API 密钥认证 MCP 端点的方式 (#84538)。
- **移除未使用的 API 端点与状态码调整（OSS & Pro/Enterprise）**：移除 `POST /api/llm/generate-sql` (#82380)与 `POST /api/product-feedback` (#83931)，直接调用将返回 `404`；创建或重定位转换至已存在表时由 `403 Forbidden` 改为返回 `409 Conflict` (#83799)。
- **序列化输出与 Postgres SQL 编译变化**：序列化 YAML 文件仅在 `serdes/meta` 中保留模型 (兼容导入旧格式，升级后首次导出将改变多数文件，#83723，Pro/Enterprise)；Postgres 多阶段问题改编译为 CTE（`WITH` 子句）替代嵌套子查询 (#81914)。

## New Feature

- **研究模式、MCP 分组权限与数据应用（Pro/Enterprise）**：新增**研究模式（Research mode）**，由 AI Agent 或手动组合指标、维度与事件时间线批量生成并排序图表、归档研究摘要；支持按权限组控制 MCP 工具访问 (#82718)；推出**数据应用（Data apps，Beta）**，支持在语义层上构建自定义 React 应用并通过 Remote Sync 与权限组管理；新增 Ollama、xAI（Grok）、Google Cloud Model Garden、AWS Bedrock 推理配置文件及 Claude Opus 5.5 / Sonnet 5.5 / Fable 5.1 / GPT-6 Astra 模型，提供更明确的 BYOK 错误与提前终止原因。
- **Monitor 新增三个管理页面（Pro/Enterprise）**：新增**内容诊断** (每晚扫描过时、重复、分布不均与缓慢内容，#76328)、**API 密钥使用情况** (按密钥记录活动与事件表，#83726)和**会话管理** (实时会话筛选、排序、分页与批量撤销，#82285)。
- **嵌入中心与 Embedding SDK 增强（Pro/Enterprise & OSS）**：新增顶层**嵌入中心（Embedding hub）**整合全部嵌入配置，并为模块化嵌入、React SDK 与独立 Metabase 提供独立开关 (#83772)；Embedding SDK 在宿主 React 版本不受支持时给出明确错误而非崩溃 (#82435)，`useMetabot` 暴露步骤上限续跑能力 (#80310)；公开与嵌入式仪表板支持只读展示时间线事件 (#80119)。
- **Library、转换测试与分析体验（OSS & Pro/Enterprise）**：支持通过 Metabase CLI 编写并在 Data Studio 运行**转换测试**（Pro/Enterprise）；Library（语义层）新增仪表板区域 (#83793)并支持不依赖模型的独立数据操作 (Action，#83662)；仪表板时间序列图支持显示时间线事件，订阅邮件支持自定义主题 (#63305)；支持拆分 Y 轴独立标签 (#3897)、表格换行保留换行符 (#6178)、10 列以上列选择器搜索 (#83345)；数据库连接表单新增“测试连接”按钮 (#83100)，自托管单节点 ClickHouse 支持 CSV 上传 (#57124)；JAR 运行不再强制 `--add-opens` 标志 (#85226)。

## Performance

- **首屏加载与静态资源缓存加速（OSS & Pro/Enterprise）**：并行请求当前用户与设置以加快登录后应用渲染 (#82721)；图片、`embed.js`、语言文件等未变更静态资源重新验证时返回 `304` 避免重复传输 (#81937)；标签页空闲时后台预取主页面确保跨部署不断连 (#82628)；仪表板加载展示即时布局骨架替代旋转加载图标 (#83288)。
- **启动与同步效率提升（OSS & Pro/Enterprise）**：新安装 Postgres 应用数据库跳过冗余的第二次审计库同步以加快启动 (#83681)；新数据库首次同步跳过无用的 FieldValues 扫描缩短耗时 (#82963)；Metabot 与字段值查询不再对沙箱、身份模拟或路由用户的无值字段触发数据仓库查询 (#83482，Pro/Enterprise)。
- **透视表生成提速（OSS & Pro/Enterprise）**：同步优化前后端透视表生成性能 (需开启 `MB_USE_NATIVE_PIVOT_TABLES` 试用，#82811)。

## Bugfix / Security

- **安全与审计合规修复（OSS & Pro/Enterprise）**：
  - 补齐 Metabot 权限校验漏洞，防止泄露用户无权查看的查询、转换或列详情 (#80083，Pro/Enterprise)；
  - 修复审计日志未记录行级安全（RLS）限制的合规缺口 (#71604，Pro/Enterprise)；
  - Docker 镜像不再信任 `emSign ECC Root CA - G3` 根证书 (#85066)；
  - 按作用域分离 MCP 与 REST OAuth 令牌 (#84811)，将被拒绝的 OAuth 令牌请求计入限流 (#84920)，支持签名 JWT 换取 MCP 令牌 (#84320)，并改进请求头校验 (#82509)。
- **管理、数据库与远程同步修复（OSS & Pro/Enterprise）**：修复向已授权指定 Schema 上传 CSV 后丢失后续上传权限 (#70292)、失败订阅仍标记为“成功” (#76853)、共享 Postgres 数据库不同 Schema 实例停止创建 `query_execution` 分区 (#83842)；修复 Remote Sync（Pro/Enterprise）缺失数据库导致导入失败、归档父集合未清理嵌套对象、CLI 导入报缺键错误及中断后任务卡死等问题。
- **AI、嵌入与可视化修复（Pro/Enterprise & OSS）**：修复 Metabot 超过 10 分钟无回复 (#83767)、Mistral/Azure Claude 400 报错 (#83786)、日期筛选问题崩溃 (#81947)、MCP 授权返回 431 (#76305)与内嵌图表忽略白标 (#82818)；修复指标浏览器隐式外键连接报错 (#72558)、SQL 必填变量保存丢失列元数据 (#83734)、隐藏列后破坏列顺序 (#82476)、回收站本地化名称 Schema 校验导致侧栏无法加载 (#82581)，以及瀑布图、饼图、SmartScalar 跨时区比较与表格横向滚动误触浏览器导航等问题。
