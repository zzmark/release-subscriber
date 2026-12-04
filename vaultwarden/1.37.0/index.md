---
title: Vaultwarden 1.37.0 更新总结
description: Vaultwarden 1.37.0 的中文更新总结、原始 Changelog 与简体中文翻译。
---

<ReleaseCard
  software="Vaultwarden"
  version="1.37.0"
  date="2026-07-24"
  repository-url="https://github.com/dani-garcia/vaultwarden"
  docs-url="https://github.com/dani-garcia/vaultwarden/wiki"
  release-url="https://github.com/dani-garcia/vaultwarden/releases/tag/1.37.0"
/>

## 概览

Vaultwarden 1.37.0 是一次以安全修复和新版 Bitwarden 客户端兼容为核心的重要更新。该版本是支持 Bitwarden 2026.7.0 及更高版本客户端的必要升级，并集中修复了 10 项中危安全公告（涵盖 8 类安全问题），涉及 SSRF、跨组织密码库条目访问、策略绕过、授权校验和未认证 WebSocket 洪泛等风险；官方强烈建议尽快更新。

功能层面新增 OpenDAL S3 参数、Apple App Site Association 文件、SSO 授权请求体配置、Linux 生物识别功能标志、可信代理和未认证请求限流支持，同时更新了注册、策略及 Send API 以适配新版客户端，并切换至 Rust Edition 2024 与 `xx-cargo` 构建工具链、清理旧版兼容代码与未使用字段。

升级时需重点关注数据库配置校验变更：无法识别的 `DATABASE_URL` 将直接拒绝启动，不再静默回退到 SQLite；此外，管理员密码恢复端点和 `PutPolicy` 请求格式也有所调整，依赖相关接口的自定义集成应在升级前核对兼容性。

## Breaking Change

- 无法识别的 `DATABASE_URL` 现在会直接拒绝启动，不再静默回退到 SQLite；若此前配置存在拼写或格式错误，升级前必须修正。
- 管理员密码恢复端点已调整，调用该端点的自定义脚本或管理工具需核对兼容性。
- `PutPolicy` 改用 vNext 格式，相关 API 集成需适配新的请求结构。

## New Feature

- 新增 OpenDAL S3 参数支持，扩展对象存储配置能力。
- 提供 Apple App Site Association 文件，支持 Apple 平台关联域配置。
- 新增 `SSO_AUTHORIZE_BODY` 配置项，并改进 `sso_auth`。
- 新增 `pm-26340-linux-biometrics-v2` 功能标志。
- 新增可信代理支持与未认证请求限流。
- 更新注册请求、`PutPolicy` 和 Send 接口以支持 2026.5.0—2026.7.0 客户端协议。

## Bugfix / Security

- 修复图标端点 SSRF（`GHSA-hw4g-2v3f-74x5`、`GHSA-vh5m-fc9v-m84g`，中危，5.8 / 6.3）。
- 修复跨组织访问密码库条目（`GHSA-xwf8-pjh7-h589`，中危，5.9）与跨组织共享机密（`GHSA-455c-vgg9-jxw8`，中危，4.3）。
- 修复目录导入绕过组织策略（`GHSA-88qc-6ch9-mc3j`，中危，5.5）、组织导入授权问题（`GHSA-f3qw-qg77-hmm4`、`GHSA-jq2g-h4xr-4mcr`，中危，4.3）及 Manager 角色枚举组织数据（`GHSA-rqf8-2568-r7mc`，中危，4.3）。
- 修复 Send 访问次数限制绕过（`GHSA-rxhg-2pw9-vf25`，中危，5.3）及未认证 WebSocket 洪泛拒绝服务（`GHSA-96f7-78q5-j345`，中危，5.3）。
- 修复 SSO Cookie 路径、Bitwarden CLI 邮件双重验证以及封禁规则强制检查（enforce blocked）问题。
- 修复 Send 同步响应中的 `hideEmail` 空值问题（确保输出非空布尔值），并在删除组织成员关系时一并移除邀请。
- 修复新版 `rust-musl` 编译问题与新对话框结构下的自定义角色 CSS，并清理旧版兼容代码及未使用字段。
