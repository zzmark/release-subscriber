---
title: Metabase 63.16 更新总结
description: Metabase 开源版和商业版 63.16 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="63.16"
  date="2026-09-01"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.63.16"
/>

## 概览

Metabase 63.16 面向开源版（`v0.63.16.x`）与商业版（`v1.63.16.x`），重点修复 JWT SSO SQL 注入、OIDC 账户接管、邮件 HTML/脚本注入与 SAML 弹窗来源校验等高危安全漏洞，同时调整应用数据库加密行为并优化 Schema 筛选与数据加载性能。 [官网 Changelog](https://www.metabase.com/changelog/63#metabase-6316)

## Breaking Change

- **停止启动时自动加密应用数据库（OSS & Pro/Enterprise）**：Metabase 不再在启动阶段自动加密已有应用数据库；如需启用加密，必须显式运行新命令 `enable-encryption` (#81237)。

## Performance

- **元数据与查询往返优化（OSS & Pro/Enterprise）**：所有目标 Schema 提供确切名称时改为服务端筛选数据库 Schema (#81250)，并减少加载数据时不必要的服务端往返请求 (#80958)。

## Bugfix / Security

- **认证与 SSO 高危漏洞修复（Pro/Enterprise）**：修复 JWT SSO 分组同步处理构造分组声明可能触发 SQL 注入 (#80615)、通用 OIDC 登录未校验 `email_verified` 声明导致账户接管 (#80269)，以及嵌入认证 SAML 弹窗未校验来源的安全问题 (#80494)；修复并发访客嵌入共享 JWT/访客令牌故障 (#81021)与租户集合面包屑显示“Unknown” (#80726)。
- **通知、权限与 API 安全加固（OSS & Pro/Enterprise；序列化、Metabot/多租户为 Pro/Enterprise）**：加密订阅和提醒收件人信息并在发送时强制检查邮件允许列表 (#81227)；修复仪表板标题卡片在邮件中注入不安全 HTML/脚本并限制 Markdown 链接仅允许安全协议 (#80597)；修复 Slack 错误报告 API 忽略功能开关并信任调用方身份 (#80467)；公开及嵌入查询仅暴露公开字段列且已启用的参数字段 (#81383)；要求原生查询权限才能通过 API 编写原生查询数据操作（Action） (#80612)，并修复修订回滚权限校验 (#80553)、表级权限访问元数据接口失败 (#81397)与 Metabot 租户权限未清除 (#80394)。
- **ClickHouse、运维与界面修复（OSS & Pro/Enterprise）**：修复 ClickHouse 驱动未发送 `session_timezone` 导致日期筛选未遵循报表时区 (#79671)及嵌套源查询按时间分桶报 `Illegal type` (#79648)；性能分析包纳入完整日志 (#80848)，启动连库失败展示底层连接错误 (#81232)；修复 MCP Apps 凭据过期刷新 (#80853)、更新通知缺 ID 误删 (#79821)及仪表板查询构建器预览空白 (#79893)。
