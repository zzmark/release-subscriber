---
title: Metabase 61.3 更新总结
description: Metabase 开源版和商业版 61.3 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="61.3"
  date="2026-06-03"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.61.3"
/>

## 概览

Metabase 61.3 扩展了 AI 使用情况分析与 MCP 客户端能力，支持管理员自助购买 Metabot AI，同时修复从 v59 直接升级到 v61 时的数据库迁移失败以及嵌入、通知与筛选器问题。 [官网 Changelog](https://www.metabase.com/changelog/61#metabase-613)

## New Feature

- **AI 管理与使用情况分析（Pro/Enterprise）**：允许管理员自助购买 Metabot AI (#74602) 并在自托管实例中收集 Metabot 反馈 (#74555)；AI 使用情况分析新增按资料、用户名和 IP 排序 (#74380)，支持按 `MB_AI_USAGE_MAX_RETENTION_DAYS` 自动裁剪历史表数据 (#74035) 并使日期筛选器遵循保留期 (#74441)。
- **MCP 协议增强（OSS / Pro / Enterprise）**：为 ChatGPT 应用做好 MCP 适配准备 (#74435)，并支持向 MCP 客户端通知工具列表变更 (#74679)。
- **转换与序列化改进（Pro/Enterprise）**：转换内部查询改用转换专属超时设置 (#72522) 并补充无可用可写数据库的提示状态 (#72880)；序列化输出精简多余的卡片字段 (#72055)。

## Bugfix / Security

- **升级、查询与通知修复（OSS / Pro / Enterprise）**：修复从 v59 直接升级到 v61 时迁移失败 (#74443)、UUID 列配置值-标签映射时搜索框筛选器返回 500 错误 (#74766)，以及 `render-minibar` 抛出 `NullPointerException` 导致 Slack 和邮件通知失败的问题 (#74007)。
- **管理、AI 与嵌入修复（Pro/Enterprise）**：修复安全中心测试通知发往无效地址 (#73693)、AI 设置自动重载时闪烁并丢失焦点 (#73489)、前端错误上报至无效端点 (#74599)、从 `InteractiveDashboard` 跳转至其他仪表板后样式错乱 (#74312)，以及嵌入向导 SSO 步进内边距与 `Metabase-Browser` 保存选项不一致的问题 (#74342、#72917)。
