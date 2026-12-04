---
title: Metabase 55.x 更新总结
description: Metabase 55.x（已 EOL 归档）开源版与商业版全系列 26 个正式版本的中文更新总结与整合双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="55.x"
  date="2026-05-07"
  release-label="EOL"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://www.metabase.com/changelog/55"
/>

## 概览

Metabase 55.x 系列首发于 `2025-06-02`，已于 `2026-05-31` 结束官方支持（EOL）。本归档整合该主版本周期内全部 26 个正式版本（`55.1` 至 `55.8`、`55.8.3`、`55.8.4`、`55.9` 至 `55.24`，最终维护版 `v0.55.24` / `v1.55.24` 发布于 `2026-05-07`），涵盖开源版（`v0.55.x`）与商业版（`v1.55.x`）。`55.20` 曾修复一项严重安全漏洞（[GHSA-vcj8-rcm8-gfj9](https://github.com/metabase/metabase/security/advisories/GHSA-vcj8-rcm8-gfj9)，详见[官方安全更新公告](https://www.metabase.com/blog/security-vulnerability)），运行更早补丁版的实例存在高危风险；鉴于 55.x 全系列现已停止官方维护与安全更新，生产环境建议升级至受支持的长期支持版本 `64.x`（LTS）或更新的受支持版本线（如 `65.x`）。

在整个 55.x 生命周期中，Metabase 在 `55.1` 推出了全新仪表板卡片可视化编辑器、数据库路由、MongoDB 基础数据沙箱、MySQL/SQL Server 连接身份模拟、Databricks 多目录连接、开发实例、可自定义日志级别、表元数据多类型强制转换、布尔筛选器、`splitPart()`/`datetime()`/`float()` 自定义表达式、Embedding SDK SAML 认证与上下文键盘快捷键，并在 `55.2` 将新版搜索引擎设为默认；后续维护版（`55.2`–`55.24`）持续完善新版 iframe 嵌入与 SSO、BigQuery 数据库路由、仅附件仪表板订阅及私有测试版 Metabot 流式交互，并在后期集中落地了 `GHSA-vcj8-rcm8-gfj9` 安全修复、公开分享 Ring 中间件、序列化导入数据库连接详情清理以及 uberjar 驱动扁平化打包等安全与运维改进。参考 [官网 Changelog](https://www.metabase.com/changelog/55) 与 [版本支持周期](https://www.metabase.com/version-support)。

## Breaking Change

- **透视表 XLSX 导出改用普通表格格式（`55.1`，OSS & Pro/Enterprise）**：透视表的 XLSX 导出不再生成 Excel 原生 PivotTable，而是将透视结果导出为普通 XLSX 文件 (#56622, #58313)，以解决 Excel PivotTable 不支持 Metabase 全部聚合函数引发的数据准确性问题；若需使用 Excel 原生透视表，请改为导出未聚合数据并在 Excel 中透视。
- **Embedding SDK 的 JWT SSO 认证流程变更（`55.1` / `55.2`，Pro/Enterprise）**：搭配 Embedding SDK 使用 JWT 认证的实例须按 [SDK 54 及更早版本 JWT SSO 配置升级指南](https://www.metabase.com/docs/latest/embedding/authentication#upgrade-guide-for-jwt-sso-setups-on-sdk-version-54-or-below) 调整令牌处理方式；此外 `55.2` 将 SDK 的 `authMethod` 重命名为 `preferredAuthMethod` (#59099)。
- **移除静态嵌入已弃用的 `hide_download_button` 参数（`55.1`，OSS & Pro/Enterprise）**：自 v51 起弃用的 `hide_download_button` 哈希参数现已移除 (#58401)，须改用 `downloads` 参数（支持 `true`、`false`、`results` 与 `pdf`）。
- **语言项与 API 路径清理（`55.1` / `55.2`，OSS & Pro/Enterprise；Google Sheets 端点为 Pro/Enterprise）**：`55.1` 从受支持翻译中移除泛用的 `zh`，须使用具体 `zh-*` 区域设置 (#57672)，并将 `/api/ee/gsheets/folder` 重命名为 `/api/ee/gsheets/connection` (#57239)；`55.2` 移除 `data-editing` API (#58955)。

## New Feature

- **企业级数据权限与多目录连接（`55.1` / `55.10`，Databricks 多目录为 OSS & Pro/Enterprise，其余为 Pro/Enterprise）**：新增 Databricks 多目录（multi-catalog）连接支持 (#55732, #57148, #57484)；Pro/Enterprise 推出[数据库路由](https://www.metabase.com/docs/v0.55/permissions/database-routing)（依据用户属性将模板数据库查询动态路由至目标数据库，#54648 等，并于 `55.10` 扩展支持 BigQuery #60025）、MongoDB [基础数据沙箱](https://www.metabase.com/docs/v0.55/permissions/data-sandboxes#basic-data-sandboxes-filter-by-a-column-in-the-table)行级安全控制 (#49303) 以及 MySQL 与 SQL Server 的[连接身份模拟](https://www.metabase.com/docs/v0.55/permissions/impersonation) (#57622)。
- **全新仪表板可视化编辑器与报表能力（`55.1` / `55.3` / `55.4` / `55.13`，OSS & Pro/Enterprise）**：上线全新仪表板卡片编辑界面，支持复用同一查询切换可视化方式、免改原始查询增删分组、拖拽组合度量与维度系列及按组件构建漏斗图 (#48280 等，并在 `55.6`–`55.8` 持续优化图标、数据源重置按钮与缺失列错误态)；新增柱状图/折线图网格线数量调节 (#56910)、上下文键盘快捷键（按 `?` 查看，#57212 等）、布尔型仪表板与 SQL 字段筛选器 (#57435)、字符串列默认“包含”筛选运算符 (#56921)、联动筛选器无效关联告警 (#14595)、禁用记住上次仪表板参数值选项 (#48055) 以及 `55.13` 仅发送附件的仪表板订阅 (#61784)。
- **表元数据强制转换与自定义表达式体系扩展（`55.1`，OSS & Pro/Enterprise）**：表元数据新增 `String → Integer`、`String → Float`、`Float → Integer` 与 `Datetime → Date` 类型强制转换，并优化语义类型筛选与列排序界面 (#57518 等)；自定义表达式方面，`date()`、`text()`、`integer()` 扩展至绝大多数 SQL 数据库及 MongoDB (#55774 等)，新增 `splitPart()` (#55935 等)、`datetime()` (#58048)、`float()` (#56814) 与独立常量表达式 (#56534 等)，且无参数函数统一使用括号写法（如 `Count()`，#56835）。
- **嵌入式分析、开发实例与运维管理增强（`55.1` / `55.2` / `55.5` / `55.13` / `55.21` / `55.24`，Embedding SDK/iframe SSO/开发实例/Metabot 为 Pro/Enterprise，其余为 OSS & Pro/Enterprise）**：静态与公开嵌入支持按单个实体分别禁用 PDF 与结果下载 (`downloads=results|pdf`，#56131)；管理端新增可自定义日志级别与常见排障日志预设 (#57524 等)、支持排序/筛选/分页与日志下载的管理任务页 (#56791 等)、Google Sheets 手动立即同步 (#54940)、集合删除 API (#61684)、公开分享 Ring 中间件 (#70153) 与 uberjar 驱动扁平化打包 (#73602)，并在 `55.2` 默认启用新版搜索引擎 (#58718)。Pro/Enterprise 新增 Embedding SDK SAML 认证 (#56869)、新版 iframe 嵌入 SSO 与复用现有会话选项 (#58567, #59701)、固定费用开发实例 (#56579 等)，以及私有测试版 Metabot 的默认流式响应、Markdown 链接渲染与用户反馈 (#60311, #61732, #62048)。

## Performance

- **内存溢出（OOM）与数据库同步性能治理（`55.8` / `55.8.4` / `55.9` / `55.17`，OSS & Pro/Enterprise）**：修复按并集而非子集批量处理字段字典引发的 OOM 错误激增 (#61196)、修复循环嵌套问题无论分配多少内存均触发 OOM 崩溃 (#60719)、降低 BigQuery 同步内存压力 (#59683)，以及修复 ClickHouse Schema 同步对每张表重复执行相同查询的问题 (#63644)。
- **API、前端渲染、导出与序列化索引优化（`55.1` / `55.5`–`55.7` / `55.13` / `55.20`，OSS & Pro/Enterprise；序列化为 Pro/Enterprise）**：修复 `POST /api/cards/dashboards` 的 N+1 查询 (#59906) 与对象详情可视化冗余 API 请求 (#56830)；优化透视表性能 (#60461)、修复仪表板卡片过多系列导致浏览器卡死 (#60385) 及拖拽卡片至顶部耗时过长 (#59645)；为 CSV 下载缓冲输出流 (#58238) 并优化版本信息获取 (#58000)；Pro/Enterprise 修复序列化加载执行阻塞式搜索重建索引 (#62308)，并在 `55.20` 提供导入时跳过搜索重建索引的开关标志 (#65537)。

## Bugfix / Security

- **严重安全漏洞与权限加固（`55.1` / `55.2` / `55.11` / `55.12` / `55.18` / `55.20` / `55.22` / `55.23`，OSS & Pro/Enterprise；序列化/SDK/Metabot/Google Sheets 商业端点为 Pro/Enterprise）**：`55.20` 修复严重安全漏洞 [GHSA-vcj8-rcm8-gfj9](https://github.com/metabase/metabase/security/advisories/GHSA-vcj8-rcm8-gfj9)（详见[安全更新公告](https://www.metabase.com/blog/security-vulnerability)）；`55.22`–`55.23` 在序列化导入期间清理并校验数据库连接详情 (#71311, #71326)；`55.11` 升级 Snowflake 驱动中的 `commons-lang3` 以消除安全漏洞 (#61656)；`55.1` 禁止非管理员调用仅限管理员的 Google Sheets 端点 (#57186)、修正数据集路由 401/403 状态码区分 (#57871) 并修复 SSO 未遵循 `MAX_SESSION_AGE` 与 `MB_SESSION_COOKIES` (#51889)；`55.2` 在 Embedding SDK 错误信息中隐藏 JWT 令牌响应 (#59108)；`55.12` 对结果元数据列校验数据权限 (#61740)；`55.18` 在保存 LDAP 服务器配置前校验管理员邮箱 (#62616)。
- **数据库驱动、同步与升级迁移稳定性修复（`55.1`–`55.3` / `55.5` / `55.8` / `55.10` / `55.11` / `55.13` / `55.14` / `55.16` / `55.17` / `55.20`，OSS & Pro/Enterprise）**：修复 `search_index__` 索引竞态条件与云端实例启动中断 (#64783, #64872, #65166)、升级至 v56 的迁移与启动故障 (#62104, #63830) 以及从 v55 降级回 v54 报错 (#59566)；修复删除超 65,535 字段数据库失败 (#58491)、仅大小写不同的同名表/Schema 中断同步 (#56949)、Oracle 无权限表导致同步失败 (#58304)、Snowflake 同步超过约 2,500 张表失败与私钥更新仍沿用旧密钥 (#60240, #60441)、Redshift 同步 DDL 竞态 (#65546)、Postgres 枚举字段筛选器与含 DDL 函数下载失败 (#63537, #61892)、Starburst/Trino 查询取消异常 (#63731)、SparkSQL 数组列查询损坏 (#61588)、MS SQL Server 登录名与数据库用户名不一致连接失败 (#60665) 及 MySQL 8.0.28 使用情况分析报错 (#61331)。
- **查询、可视化、报表导出与管理修复（`55.1`–`55.12` / `55.17` / `55.19` / `55.20`，OSS & Pro/Enterprise；SCIM 与序列化为 Pro/Enterprise）**：修复 XLSX 导出中小计/总计将最小/最大/平均/去重计数误按求和聚合 (#54497) 及 UUID 两侧出现引号 (#57719)、SQL 下载缺失新增列 (#61337)、CSV 格式化导出货币符号错误 (#59545)、透视表 PDF 导出灰色遮挡块 (#57799) 及多列条件格式在订阅中丢失 (#58234)；修复仪表板日期筛选器时间部分与 `include-current` 标签失效 (#59778, #60605)、自定义列与多系列卡片下钻错误 (#59005, #60572)、可视化编辑器丢失系列格式与卡片编辑崩溃 (#59580, #61112, #59830) 及修订历史损坏 (#61555)；Pro/Enterprise 修复 Okta SCIM 2.0 PATCH 停用用户报错 (#64038)、序列化导入模型未出现在搜索或模型板块 (#60437)、长名称实体序列化报错 (#59233) 以及反序列化无法读取 `NativeQuerySnippet` (#51901)。
- **静态/公开嵌入与 Embedding SDK 修复（`55.4` / `55.6`–`55.8` / `55.12`–`55.14` / `55.17` / `55.18`，静态/公开嵌入为 OSS & Pro/Enterprise，Embedding SDK 为 Pro/Enterprise）**：修复静态嵌入与公开分享仪表板误调 `/api/database` 与 `/api/query_metadata` (#63310)、静态嵌入图钉地图瓦片未授权 (#63687)、公开嵌入未遵循 `background=false` (#62391)、传入 `?locale` 无法下载结果 (#53037)、深色模式下静态嵌入透视表样式异常 (#61741) 及嵌入字段筛选器区分大小写 (#29371)；Pro/Enterprise 修复 Embedding SDK 中 SQL 问题无法下钻 (#64083)、地图瓦片 URL 错误 (#63638)、交互式问题缺少 `save` 按钮 (#62396)、卡片未加载完成即导航离开致 Safari 标签页卡死 (#62302)、可视化编辑器取色器被弹窗遮挡 (#60116) 及 JWT SSO URI 字段未设为必填 (#59307)。
