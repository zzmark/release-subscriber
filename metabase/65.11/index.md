---
title: Metabase 65.11 更新总结
description: Metabase 开源版和商业版 65.11 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="65.11"
  date="2026-12-22"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.65.11"
/>

## 概览

Metabase 65.11（开源版 `v0.65.11.x` 与 Pro/Enterprise 商业版 `v1.65.11.x`）重点强化安全性、内存稳定性与数据应用（Data apps）兼容性：将 Snowflake JDBC 驱动升级至 4.4.1 以修复安全漏洞并依据网络策略校验工作负载身份主机，收紧 SMTP 密码复用条件与禁用密码登录校验，增强 Metabot 抗提示词注入防护，向试用订阅开放安全中心（Pro/Enterprise），并修复查询执行日志导出整月加载导致 Pod OOM、字母数字环境变量解析错误以及数据应用使用 CommonJS/`shadcn/ui` 崩溃等问题。[官网 Changelog](https://www.metabase.com/changelog/65#metabase-6511)

## New Feature

- **安全中心试用开放（Pro/Enterprise）**：安全中心现已支持试用订阅 (#90322)。
- **设置可见性精细化（OSS & Pro/Enterprise）**：新增 `admin-write-public-read` 设置可见性级别 (#89661)。

## Performance

- **查询执行日志流式导出防 OOM（Pro/Enterprise）**：修复查询执行日志导出将整月数据加载至内存导致 Pod 发生 OOM 被终止的问题 (#90006)。

## Bugfix / Security

- **驱动安全升级、认证与 AI 防护（OSS & Pro/Enterprise；Metabot 为 Pro/Enterprise）**：将 Snowflake JDBC 驱动升级至 4.4.1 以修复安全漏洞，并依据网络策略校验工作负载身份主机 (#90112)；仅当主机、端口、安全模式与用户名均未变更时才复用已保存的 SMTP 密码 (#90658)；在更早阶段拒绝已禁用的密码登录 (#89661)；Metabot 将已保存元数据、示例值及 SQL 与用户指令分离，降低通过数据实施提示词注入的风险 (#90075，Pro/Enterprise)。
- **数据应用兼容性与环境变量修复**：修复 Base UI、SWR、`react-redux`、`recharts` 等 CommonJS 依赖引入 React 时数据应用加载崩溃 (#90254，Pro/Enterprise)，以及使用 `shadcn/ui` 等依赖键盘处理的 UI 库（选择框、菜单、对话框、组合框）时数据应用崩溃 (#90198，Pro/Enterprise)；修复包含字母数字混合片段的环境变量被错误转换导致显示为未设置或读错值的问题 (#83713，OSS & Pro/Enterprise)。
