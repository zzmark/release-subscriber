---
title: Metabase 62.19 更新总结
description: Metabase 开源版和商业版 62.19 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="62.19"
  date="2026-09-01"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.62.19"
/>

## 概览

Metabase 62.19 全面强化了静态加密、订阅收件人校验、OIDC/SAML 认证、转换数据源授权及公开/嵌入端点安全，同步优化集合列表与数据加载性能，并修复 ClickHouse、BigQuery、Postgres、MCP Apps 与多租户选择器相关问题。 [官网 Changelog](https://www.metabase.com/changelog/62#metabase-6219)

## New Feature

- **应用数据库静态加密与运维日志（OSS / Pro / Enterprise）**：新增 `enable-encryption` 命令，已有数据的应用数据库不再在启动时自动加密 (#81237)；仅加密含机密信息或对完整性有严格要求的设置 (#81506)，并在启动时加密静态加密列中残留明文 (#81498)；将密码和重置令牌存储迁移至 `auth_identity` (#80718)，性能分析包纳入完整日志输出 (#80848)。
- **Embedding SDK 弹窗目标支持（Pro/Enterprise）**：允许将 Embedding SDK 设为 SAML 弹窗目标 (#80479)。

## Performance

- **集合接口、数据加载与 Schema 筛选优化（OSS / Pro / Enterprise）**：修复调用 `GET /api/collection` 填充 `:is_personal` 时计算量呈平方增长的瓶颈 (#79073)；省去加载数据时冗余的服务器往返请求 (#80958)；当所有目标 Schema 均明确指定名称时改为服务端筛选 (#81250)。

## Bugfix / Security

- **认证、加密与权限安全加固**：加密订阅和提醒收件人信息并在发送时强制检查允许名单 (#81227，OSS / Pro / Enterprise)；限制公开和嵌入端点中的 `:param_fields` 范围 (#81383，OSS / Pro / Enterprise)；转义用户搜索字符串中的 `LIKE` 元字符 (#81161，OSS / Pro / Enterprise)；限制通知 Markdown 链接协议并按邮箱比较订阅收件人差异 (#80597，OSS / Pro / Enterprise)；修复修订还原权限校验 (#80553)、元数据端点按表查询权限 (#81397)、Slack 问题报告权限控制 (#80467) 及通知 API HTTP PUT 规范 (#79821)。
- **商业版 SSO、转换与多租户修复（Pro/Enterprise）**：对转换数据源执行授权检查 (#80328)；通用 OIDC 提供程序校验 `email_verified` 声明 (#80269)；按字符串精确匹配 SSO 组名 (#80615)；校验嵌入式 SAML 弹窗来源 (#80494)；修复租户集合在仪表板问题选择器中显示为未知的问题 (#80726)。
- **数据库与 MCP Apps 修复（OSS / Pro / Enterprise）**：修复初始连接探测占用应用数据库连接池 (#81232)、导出目标 ID 不存在时的错误提示 (#80809)、MCP Apps 界面凭据未在过期前刷新 (#80853)、ClickHouse 报表时区与日期分桶 (#79671、#79648)、BigQuery `BigInteger` 映射为 `INT64` (#78844)，以及 Postgres 筛选条件按转换时区编译当前时间 (#80155)。
