---
title: Metabase 52.x 更新总结
description: Metabase 52.x（已 EOL 归档）开源版与商业版全系列 17 个正式版本的中文更新总结与整合双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="52.x"
  date="2025-03-31"
  release-label="EOL"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://www.metabase.com/changelog/52"
/>

## 概览

Metabase 52.x 系列首发于 `2024-12-05`，现已结束官方支持（已 EOL；官方[版本支持周期](https://www.metabase.com/version-support)页面已不再列出该系列的具体 EOL 日期）。本归档整合该主版本周期内全部 17 个正式版本（`52.1` 至 `52.17`，最终维护版 `v0.52.17` / `v1.52.17` 发布于 `2025-03-31`），涵盖开源版（`v0.52.x`）与商业版（`v1.52.x`）。需要说明的是，Metabase [官网更新日志](https://www.metabase.com/changelog/52)仅收录至 `52.14`（`2025-03-04`），后续 3 个正式维护版（`52.15`、`52.16`、`52.17`）由 [GitHub Releases](https://github.com/metabase/metabase/releases) 发布并附带完整内联更新日志，本归档已将两个官方上游来源统一合并。由于该系列已停止官方维护与安全更新，生产环境建议升级至受支持的长期支持版本 `64.x`（LTS）或更新的受支持版本线（如 `65.x`）。

在整个 52.x 生命周期中，Metabase 在 `52.1` 推出了桑基图（用户流向可视化）、跨任意查询阶段的仪表板筛选器、静态嵌入 `#locale=xx` 本地化、Scalar OpenAPI 文档、已验证仪表板以及基于应用数据库的增强搜索；后续维护版（`52.2`–`52.17`）默认启用了实时搜索索引，新增了 Databricks OAuth M2M 与 Druid JDBC Basic Auth 认证，推动 Embedding SDK for React 正式结束测试期并引入 Next.js 兼容层与实验性 React 19 支持，同时针对数据库驱动、沙箱与连接身份模拟安全、应用数据库死锁、查询缓存及序列化稳定性实施了密集修复。

## Breaking Change

- **API 端点移除与旧版告警/订阅接口弃用（`52.1` / `52.2`，OSS & Pro/Enterprise）**：`52.1` 移除了 `POST /api/user/:id/send_invite` 端点 (#48976)；`52.2` 正式弃用旧版告警与订阅（Alert / Pulse）API (#50453)，外部自动化脚本需迁移至新版接口。
- **Snowflake 默认认证方式变更与模型自动持久化关闭（`52.6` / `52.8`，OSS & Pro/Enterprise；模型持久化为 Pro/Enterprise）**：`52.6` 将密钥对（key-pair）设为 Snowflake 的默认身份验证方式 (#51248)；`52.8` 在 Pro/Enterprise 版中不再默认自动持久化或缓存模型 (#52209)，需按需显式管理持久化策略。
- **Embedding SDK 组件弃用与属性重命名（`52.1` / `52.14` / `52.16`，Pro/Enterprise）**：`52.1` 将问题组件实体 ID 类型由 NanoID 改为普通字符串 (#50563) 并重命名参数值属性 (#50492)；`52.14` 弃用 `CreateQuestion` 组件（改用 `questionId={new}`） (#54212, #54323) 并将 `saveToCollectionId` 重命名为 `saveToCollection` (#54225)；`52.16` 新增 `targetCollection` 并进一步弃用 `saveToCollection` (#54971)，同时将 `cardId` 统一转换为 `questionId` (#55013)。
- **禁止在旧版 Metabase 上执行数据库向下迁移（`52.16`，OSS & Pro/Enterprise）**：运行旧版 Metabase 时禁止执行数据库向下迁移（migrate down） (#54984)，升级前必须严格备份应用数据库。

## New Feature

- **桑基图、仪表板全阶段筛选与已验证仪表板（`52.1` / `52.4` / `52.8`，OSS & Pro/Enterprise；已验证仪表板为 Pro/Enterprise）**：`52.1` 推出[桑基图](https://www.metabase.com/docs/v0.52/questions/sharing/visualizations/sankey) / 用户流向可视化 (#11888, #29671, #50550, #50611，并于 `52.4` 在工具提示补充百分比 #51193) 与图表灰色系配色 (#49130)；支持将仪表板筛选器连接至任意查询阶段的列 (#46519)，并为不可编辑的问题显示“仅查看（view-only）”徽章 (#48791)；`52.8` 支持在聚合表达式内部使用聚合函数 (#52611)。Pro/Enterprise 在 `52.1` 新增已验证仪表板（Verified dashboards） (#48954, #49398)。
- **静态嵌入本地化与 Embedding SDK for React 正式化及 React 19 支持（`52.1` / `52.3` / `52.7` / `52.9`–`52.17`，静态嵌入 `#locale=xx` 适用 OSS & Pro/Enterprise；Embedding SDK 为 Pro/Enterprise）**：`52.1` 支持通过 `#locale=xx` 哈希参数配置静态嵌入语言本地化 (#8490, #49770, #50313, #50199；`52.3` 补齐加载器翻译 #50841)。Pro/Enterprise 侧 Embedding SDK 持续完善：`52.3` 引入 Next.js 兼容层 (#50439) 并支持向 `InteractiveQuestion` 传参 (#50493)；`52.7` 合并图表类型与设置按钮并新增图表设置下拉组件 (#52076, #50976)；`52.9` 支持移除仪表板页脚 (#52555) 并对 SDK 登录禁用新设备提醒邮件 (#52196)；`52.13` 正式移除 SDK 测试版（beta）标识 (#53596) 并向后移植嵌入 CLI 的 Next.js 兼容性 (#53692, #50096)；`52.14` 新增 SDK 调试信息组件 (#54201)；`52.15`–`52.17` 升级 `react-virtualized` 与 `react-grid-layout`、替换 `findDOMNode`、将 `react-dom` / `react-dom/client` 标记为外部依赖以提供实验性 React 19 支持 (#54901, #54645, #54644, #54650, #54919, #54904, #55071)，同时新增 `DownloadWidget` / `DownloadWidgetDropdown` (#54546) 及全组件稳定实体 ID (#54975, #54985, #55010, #55024)。
- **数据库认证扩展、默认实时搜索与运维可观测性（`52.1` / `52.3`–`52.8` / `52.12` / `52.17`，OSS & Pro/Enterprise；JWT 选项与 Starburst 日志为 Pro/Enterprise）**：`52.4` 为 Druid JDBC 添加 Basic Auth (#45728)；`52.6`–`52.7` 支持 Databricks 服务主体 OAuth M2M 认证 (#51900, #51276)；`52.1` 推出 `MB_SEARCH_ENGINE=appdb` 增强搜索 (#40964, #50684, #50778)，`52.4` 实现多实例索引协调轮换 (#51279)，`52.6` 默认启用实时搜索索引并在每个实例运行索引工作进程 (#52018, #52108)；`52.1` 在 `/api/docs` 改用 Scalar 渲染 OpenAPI 文档 (#48199) 并不再在 Docker 基础镜像中硬编码 `Linux/x64` (#49979)；`52.3`–`52.13` 补充搜索与 CSV 上传 Prometheus 指标 (#51095, #51357, #52219, #52737)、启动连通性检查与健康检查日志 (#52934, #53781)。Pro/Enterprise 在 `52.5` 将 JWT 身份提供程序 URI 设为可选 (#51826)，在 `52.17` 为 `starburst-legacy-impersonation` 添加 Snowplow 日志 (#55569)。

## Performance

- **数据库同步、索引利用与导出加速（`52.3` / `52.6` / `52.7` / `52.15`，OSS & Pro/Enterprise）**：`52.3` 通过 `describe-indexes` 加快数据库同步 (#49981)；`52.7` 提升 Snowflake 同步速度 (#49624)；`52.6` 优化透视表 CSV 导出性能 (#51985)；`52.15` 修复 Oracle 将日期字段强制转换为 `datetime` 导致无法命中索引的问题 (#53371)。
- **查询热点、批量读取与内存控制（`52.4` / `52.6` / `52.7` / `52.9` / `52.10` / `52.12` / `52.13`，OSS & Pro/Enterprise；SDK 构建加速为 Pro/Enterprise）**：`52.4` 为 `url?` 和 `email?` 谓词添加快速路径 (#51522) 并使用小型线程池异步发送订阅 (#51380)；`52.6` 重构集合列表查询 (#51929) 并降低通知模块内存占用 (#51708)；`52.7` 优化 `metabase.formatter/strip-trailing-zeroes` (#51774)；`52.9` 限制界面日志环形缓冲区容量 (#52537)；`52.10` 抑制任务历史（Task History）表行数据膨胀 (#52748)；`52.12` 一次性批量获取所有数据库权限 (#53491) 并加快 Embedding SDK 构建速度 (#53537)；`52.13` 支持批量获取个人集合名称 (#53572)。

## Bugfix / Security

- **沙箱隔离、身份模拟缓存与权限/通知安全修复（`52.4` / `52.6` / `52.7` / `52.9`–`52.11` / `52.15`，OSS & Pro/Enterprise；沙箱、连接身份模拟、序列化与 Pro 权限接口为 Pro/Enterprise）**：`52.4` 修复无权限用户在命令面板中仍可看到管理操作的问题 (#49729)；`52.9` 兼容双重 Base64 编码的旧版密钥 (#52836) 并修复升级 52.8 后旧权限弃用提醒邮件反复触发 (#53054)；`52.15` 修复新用户通知误发至 API 密钥关联邮箱的问题 (#54347)。Pro/Enterprise 侧在 `52.6` 修复通过序列化加载实体时误将目标实例用户激活的问题 (#51801)；`52.7` 在新增表时自动检测现有沙箱并默认设为表级阻止（table-level block） (#52052)；`52.10` 修复 Metabase Pro 中 `/api/user` 设置 `user_group_memberships` 始终失败的问题 (#46671)；`52.11` 不再为启用连接身份模拟的用户缓存查询结果，避免跨用户权限缓存串用 (#53533)。
- **应用数据库稳定性、序列化与配置启动修复（`52.3` / `52.4` / `52.8` / `52.15` / `52.16`，OSS & Pro/Enterprise；序列化为 Pro/Enterprise）**：`52.3` 修复 `config.yml` 密码含 `{{` 或 `[[` 时无法启动实例 (#31562) 及重复传递 `?limit=` 返回 500 错误 (#45345)；`52.4` 修复 52 系列应用数据库死锁 (#51316) 及清理查询执行日志超时 (#51432)；`52.15`–`52.16` 修复仅浏览卡片、仪表板和订阅便更新 `updated_at` 与 `updated_by` 的问题 (#53687, #54613)；Pro/Enterprise 在 `52.8` 修复重复导入含空实体 ID 的同一 YAML 导致后续导出失败的问题 (#50106)。
- **数据库驱动、缓存与下钻查询修复（`52.1`–`52.4` / `52.6`–`52.10` / `52.14` / `52.15`，OSS & Pro/Enterprise）**：修复视图与物化视图同步 (#50223)、Postgres 枚举字段筛选 (#48022, #40396) 与 XML 列可视化 (#50065)、SQL Server / Azure Synapse UUID 筛选 (#51189)、MongoDB 多阶段查询筛选 (#50832) 及 MongoDB/Athena CSV 日期附带时间 (#46856, #46849)、Presto JDBC / Redshift `yyyymmddhhmmss` 时间戳转换 (#46848, #46850)、ClickHouse 文件上传与 Unicode 表名编码 (#52181, #52116)、Snowflake 连接更新 (#53141, #53645) 及 BigQuery 字段值更新 `NoClassDefFoundError` (#54511)；修复聚合查询缓存失效 (#51672)、筛选值顺序不同致缓存未命中 (#48887) 及 v51 缺失缓存响应头 (#50373)；修复原生重命名列模型下钻 (#53556)、升级 52 后汇总下钻丢失底层字段 (#52627)、多阶段透视表与分布下钻 (#51950, #51247)、趋势图按日期下钻 (#46168)、空值下钻崩溃 (#51751) 以及含变量模板标签原生查询未禁用下钻 (#49051)。
- **仪表板、导出订阅、可视化与 Embedding SDK 修复（`52.1`–`52.10` / `52.13`–`52.17`，OSS & Pro/Enterprise；Embedding SDK 为 Pro/Enterprise）**：修复自动升级至 52.6 后邮件订阅大量图表显示“无结果” (#52467)、仪表板 PDF 导出截断 (#50584, #51491)、XLSX 导出超 32767 字符报错 (#42115)、透视表 XLSX 字段名为“Sum” (#51342) 及缩放导出四舍五入 (#49439, #50518)；修复联动与字段筛选器断连 (#49556, #51957)、全屏深色模式表格不可见 (#51524)、饼图负值异常 (#50692)、悬停后折线消失 (#51383)、柱条重叠 (#51521)、双轴图删减指标报错 (#54755)、透视表未调整视口不渲染 (#51926)、同比 2025 年出现两个“第 1 周” (#51777) 及条件格式 PK/PK 列比较异常 (#17448)；Pro/Enterprise 侧修复 Embedding SDK 宿主 CSS 污染 (#50279)、首屏下方工具提示不显示 (#51904)、Safari 弹出框失效 (#55012)、`InteractiveDashboard` 中 `mapQuestionClickActions` 不生效 (#54208)、切换可视化类型后透视表数值消失 (#53901) 及图表下钻后误入查询构建器 (#55114)。
