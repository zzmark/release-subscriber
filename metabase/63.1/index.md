---
title: Metabase 63.1 更新总结
description: Metabase 开源版和商业版 63.1 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="63.1"
  date="2026-07-21"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.63.1"
/>

## 概览

Metabase 63.1 是 v63 大版本首发，同时面向开源版（`v0.63.1.x`）与商业版（`v1.63.1.x`）。核心亮点包括扩展应用内 AI 提供商与 MCP 能力、React Embedding SDK 自定义可视化与 `useAction` Hook、基于认证器应用的双因素认证（2FA）、矩形树图可视化、仪表板 PDF 订阅附件，以及 Snowflake CSV 上传。升级前须重点评估两项破坏性变更：内置示例数据库从 H2 迁移至 SQLite（会删除基于旧示例库创建的问题），以及 BigQuery 与 Starburst（Trino）查询日志注释位置由 SQL 开头移至末尾。 [官网 Changelog](https://www.metabase.com/changelog/63#metabase-631)

## Breaking Change

- **示例数据库由 H2 改为 SQLite（OSS & Pro/Enterprise）**：随包附带的 Sample Database 切换为 SQLite；升级后基于旧示例数据库创建的已有问题将被删除。
- **查询日志注释移至 SQL 末尾（OSS & Pro/Enterprise）**：BigQuery 与 Starburst（Trino）启用“在查询中包含用户 ID 和查询哈希”后，注释改为附加在 SQL 末尾以对齐仓库报错行号与原生 SQL 编辑器行号；依赖 SQL 首行解析仓库日志的外部脚本须改为读取最后一行 (#76462)。
- **移除已弃用的 HTTP 标头（OSS & Pro/Enterprise）**：移除已废弃的 `X-XSS-Protection` 响应头 (#11444)，依赖该标头的安全扫描规则需同步调整。

## New Feature

- **AI 与 MCP 能力扩展（OSS & Pro/Enterprise；Metabase AI 服务仅限 Cloud）**：应用内 AI 新增 AWS Bedrock、Microsoft Azure 与 OpenAI 提供商接入；MCP 服务器新增客户端内联图表 (#75550)、创建指标 (#76690)、将原生 SQL 保存为问题 (#76170)、搜索问题/仪表板/集合 (#76316)，并在**管理 > AI > MCP > 授权**新增 OAuth 动态客户端注册与审批审计标签页。
- **嵌入式分析更新（Pro/Enterprise）**：React Embedding SDK 在 `MetabaseProvider` 新增 `allowedCustomVisualizations` 属性以按需启用自定义可视化，并新增 `useAction` Hook 在宿主应用按钮点击或表单提交时触发数据操作（Action）；SDK 查询构建器改按创建查询权限控制 (#76862)，新增可选的匿名遥测 (#75785)，白标客户导出 PDF 不再包含品牌标识 (#76426)。
- **双因素认证 2FA（Pro/Enterprise）**：新增基于认证器应用的双因素认证（支持邮件 2FA 作为后备方式），管理员可在**管理设置 > 认证**启用，用户可在**账户设置**完成绑定。
- **可视化、订阅与静态导出（OSS & Pro/Enterprise）**：新增**矩形树图**用于层级与占比分析；仪表板邮件与 Slack 订阅支持服务端生成并附加 PDF（OSS/Starter 版带水印）；地图图例格式、详情视图和数据透视表均可完整渲染于 PDF 与订阅中，PDF 导出同时支持表情符号、Markdown 对齐及 Visualizer 名称覆盖。
- **数据接入与日常分析（OSS & Pro/Enterprise；Data Studio 为 Pro/Enterprise）**：支持向 Snowflake 上传 CSV (#35069)；指标浏览器新增侧栏维度选择器；支持从 Trino、Presto 和 Athena 同步表/列描述；管理员可直接从问题或仪表板邀请成员；支持按 ID 运行已保存问题 (#71688)；文档新增描述字段；Data Studio 支持筛选已发布表 (#74702)；货币列表新增太平洋法郎（XPF）。

## Performance

- **前端按需加载（OSS & Pro/Enterprise）**：延迟加载 ECharts、Leaflet 和 `react-virtualized` 等大型前端模块，缩短页面首次加载时间。
- **数据库同步提速（OSS & Pro/Enterprise）**：提升 Athena 字段值同步性能 (#45335)，对已永久失败的字段指纹计算停止在每次同步时重复重试 (#75640)。
- **内存与并发瓶颈修复（OSS & Pro/Enterprise；序列化为 Pro/Enterprise）**：修复 ClickHouse 仪表板筛选器在外键重映射时绕过 `FieldValues` 缓存触发高开销 JOIN 导致 OOM (#74154)、超大量字段实例序列化触发内存耗尽崩溃 (#57737)、云客户高 CPU 占用 (#75524)，以及多主节点部署更新仪表板 `last_viewed_at` 死锁 (#72929)。

## Bugfix / Security

- **升级、权限与安全防护（OSS & Pro/Enterprise；身份模拟、租户与使用情况分析为 Pro/Enterprise）**：修复示例数据库含数据操作（Action）时从 v62 升级失败 (#77818)；修复启用身份模拟后管理员无法运行 Redshift `SHOW` 查询 (#74538)、“All Users”设为“无”引发权限冲突 (#71300)、超过 65K 集合时权限图报错 (#70596)、MCP CORS 允许列表误区分末尾斜杠 (#75839)、组映射导致用户预配被禁用 (#75352)，并支持处理敏感数据时隐藏公开链接申请提示 (#60022)。
- **序列化、远程同步与 Data Studio（Pro/Enterprise）**：修复序列化因警告产生空输出仍报成功 (#75176)及忽略 `continue_on_error`/`full_stacktrace` (#74622)；修复自引用筛选卡片误判循环依赖 (#73133)、深层嵌套 MBQL 导入失败 (#71590)、远程分支删除卡住 (#72778)及临时目录删除后持续失败 (#71364)；修复上游统计未就绪提前执行依赖转换 (#74478)及已删除转换建表无法访问 (#72542)。
- **数据库、查询与 AI/MCP（OSS & Pro/Enterprise；Metabot 为 Pro/Enterprise）**：修复 MySQL 表缺失字段 (#76222)、Athena 缺 `glue:GetDatabases` 同步卡死 (#74092)、Databricks 忽略 `EnableArrow=0` (#76536)、ClickHouse 布尔 `SETTINGS` (#73431)与 `WITH RECURSIVE` (#73161)；修复 SQL 模型切换库、原生 SQL 模型联接选列、查询报错行号不匹配、下钻丢列及重名列缓存无效查询；修复 MCP 大数据集分页不稳定 (#74369)、Agent API/MCP 搜索遗漏模型 (#72886)与 Metabot 分析多系列横向条形图失败 (#74862)。
- **可视化、仪表板与导出（OSS & Pro/Enterprise）**：修复 PDF 订阅卡片无法渲染 (#76542)、XLSX 下载返回 JSON (#70365)、公开链接下载透视表丢格式 (#75545)、Excel 打开 CSV 英镑符号异常 (#75875)、`color-mix` 触发通知崩溃 (#77124)、透视表无数据不显“无结果”、折线图零填充跳过夏令时切换周，以及条件格式与迷你条形图冲突等数十项图表与界面问题。
