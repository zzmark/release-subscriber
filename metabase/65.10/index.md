---
title: Metabase 65.10 更新总结
description: Metabase 开源版和商业版 65.10 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="65.10"
  date="2026-12-15"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.65.10"
/>

## 概览

Metabase 65.10（开源版 `v0.65.10.x` 与 Pro/Enterprise 商业版 `v1.65.10.x`）聚焦性能优化、嵌入式安全加固与连接参数控制：新增 `MB_ALLOW_CONNECTION_PARAMETERS` 环境变量或系统属性允许按需放行受限数据库连接参数，优化引用其他问题的原生问题编译与身份模拟查询效率并引入 Prometheus 指标，为 Metabot 启用 Amazon Bedrock 对话历史缓存，同时修复设置指南覆盖其他组沙箱、隐式连接编译错误及 MySQL 应用数据库下数据转换作业时间类型转换失败等问题。[官网 Changelog](https://www.metabase.com/changelog/65#metabase-6510)

## New Feature

- **连接参数白名单与卡片显示优化（OSS & Pro/Enterprise）**：管理员可通过环境变量 `MB_ALLOW_CONNECTION_PARAMETERS` 或系统属性重新允许受限的数据库连接参数，例如 Athena 的 `ConnectionProvider` (#89449)；数字卡片和趋势卡片标题可利用更多卡片宽度，较长数字标题支持在较宽卡片上换行显示为两行，并在标题悬停提示中展示描述 (#88399)。
- **Metabot 缓存与 Embedding SDK 版本提醒（Pro/Enterprise）**：Metabot 现会在 Amazon Bedrock 上缓存对话历史记录，显著减少长对话未缓存输入 Token 的用量 (#89399)；Embedding SDK 针对使用 React 19.2 以下版本的宿主应用发出警告 (#89506)。

## Performance

- **引用问题编译缓存、身份模拟优化与 Prometheus 指标（OSS & Pro/Enterprise；身份模拟状态查找优化适用 Pro/Enterprise）**：原生问题引用其他问题时，每次查询运行仅对每张被引用卡片编译一次并仅查询一次身份模拟状态，减少重复应用数据库访问；同时新增应用数据库语句与结果缓存活动的 Prometheus 监控指标 (#89026)。

## Bugfix / Security

- **嵌入安全加固与沙箱保护（OSS & Pro/Enterprise；数据沙箱与登录属性校验为 Pro/Enterprise）**：加固嵌入参数处理、沙箱用户查询错误响应、重映射元数据、登录属性校验及静态可视化 SVG 渲染 (#89420)；防止设置指南覆盖其他组的数据沙箱 (#87999，Pro/Enterprise)。
- **查询编译与数据转换修复（OSS & Pro/Enterprise）**：修复早期阶段使用同外键显式连接时隐式连接列的检测问题 (#89771)；修复后续阶段引用被先前汇总阶段隐藏的隐式连接时生成无效查询的问题 (#89432)；修复应用数据库为 MySQL 且数据转换作业拉取上游转换时因 `Could not convert [#t ”…”] to class java.time.Instant!` 失败的问题 (#89483)。
