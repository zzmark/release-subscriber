---
title: Metabase 64.13 更新总结
description: Metabase 开源版和商业版 64.13 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="64.13"
  date="2026-12-22"
  release-label="LTS"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.64.13"
/>

## 概览

Metabase 64.13（LTS 长期支持版）面向开源版（`v0.64.13.x`）与 Pro/Enterprise 商业版（`v1.64.13.x`）发布，进一步收紧 SMTP 凭据复用与认证安全策略、向试用订阅开放安全中心（Pro/Enterprise），并修复查询执行日志整月导出导致 Pod OOM、问题触发长达 10 小时 CPU 满载以及字母数字环境变量转换异常等关键稳定性问题。[官网 Changelog](https://www.metabase.com/changelog/64#metabase-6413)

## New Feature

- **安全中心试用开放（Pro/Enterprise）**：安全中心现已向试用订阅开放 (#90322)。
- **设置可见性精细化（OSS & Pro/Enterprise）**：新增 `admin-write-public-read` 设置可见性级别 (#89661)。

## Performance

- **查询执行日志流式导出防 OOM（Pro/Enterprise）**：修复查询执行日志导出将整月数据加载进内存导致 Pod 发生 OOM 被终止的问题 (#90006)。

## Bugfix / Security

- **认证与 SMTP 凭据安全加固（OSS & Pro/Enterprise）**：仅当主机、端口、安全模式与用户名均未更改时才复用已保存的 SMTP 密码 (#90659)；在登录流程更早阶段拒绝已禁用的密码登录 (#89661)。
- **配置环境变量与查询 CPU 超时修复（OSS & Pro/Enterprise）**：修复包含字母数字混合片段的环境变量被错误转换而显示为未设置或读取错误值的问题 (#83713)；修复默认 `MB_DB_QUERY_TIMEOUT_MINUTES`（20 分钟）生效时，特定问题仍占用 Metabase CPU 长达 10 小时的问题 (#80261)。
