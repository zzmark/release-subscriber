---
title: Metabase 61.21 更新总结
description: Metabase 开源版和商业版 61.21 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="61.21"
  date="2026-09-01"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.61.21"
/>

## 概览

Metabase 61.21 重点加强了应用数据库静态加密、订阅收件人白名单校验、SAML 嵌入安全与多项端点权限检查，同时减少数据加载往返并修复 ClickHouse、BigQuery、Postgres 及多租户选择器相关问题。 [官网 Changelog](https://www.metabase.com/changelog/61#metabase-6121)

## New Feature

- **应用数据库静态加密与健康检查（OSS / Pro / Enterprise）**：新增 `enable-encryption` 命令，已有数据的应用数据库不再在启动时自动加密 (#81237)，启动时对静态加密列中残留明文执行加密 (#81498)；将密码和重置令牌存储迁移至 `auth_identity` (#80718)，并支持按数据库引擎执行健康检查 (#78813)。
- **Embedding SDK 与 Metabot 增强（Pro/Enterprise）**：支持将 Embedding SDK 设为 SAML 弹窗目标 (#80479)，并补充更多 Metabot 环境变量文档 (#79662)。

## Performance

- **数据加载与 Schema 筛选优化（OSS / Pro / Enterprise）**：加载数据时省去多余的服务器往返请求 (#80958)；当所有目标 Schema 均明确指定名称时改为在服务端筛选 (#81250)。

## Bugfix / Security

- **加密、收件人校验与端点安全加固（OSS / Pro / Enterprise）**：加密订阅与提醒收件人信息并在发送时强制校验允许名单 (#81227)；限制公开和嵌入端点中的 `:param_fields` 范围 (#81383)；渲染通知邮件时转义参数和标题文本 (#80055)；限制通知 Markdown 链接协议并按邮箱比较订阅收件人差异 (#80597)；修复修订还原表权限检查 (#80553)、元数据端点按表查询权限 (#81397)、Slack 问题报告权限与归属控制 (#80467) 及通知 API HTTP PUT 规范 (#79821)。
- **SSO、嵌入与多租户修复（Pro/Enterprise）**：修复同步成员关系时未按字符串精确匹配 SSO 组名 (#80615)、未校验嵌入式 SAML 弹窗来源 (#80494)，以及租户集合在仪表板问题选择器中显示为未知的问题 (#80726)。
- **数据库与查询修复（OSS / Pro / Enterprise）**：修复初始连接探测占用应用数据库连接池 (#81232)、ClickHouse 日期分桶 (#79648)、BigQuery `BigInteger` 映射为 `INT64` (#78844)、Postgres 筛选条件按转换时区编译当前时间 (#80155)、无 Schema 层级数据库浏览表未跳过字段 (#79101) 及导出目标 ID 不存在时的错误提示 (#80809)。
