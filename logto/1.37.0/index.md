---
title: Logto 1.37.0 更新总结
description: Logto 1.37.0 的中文更新总结、原始 Changelog 与简体中文翻译。
---

<ReleaseCard
  software="Logto"
  version="1.37.0"
  date="2026-02-28"
  repository-url="https://github.com/logto-io/logto"
  docs-url="https://docs.logto.io/"
  release-url="https://github.com/logto-io/logto/releases/tag/v1.37.0"
/>

## 概览

Logto 1.37.0 正式推出开箱即用的内置账户中心（Account Center）单页应用，并为 JWT Customizer 补齐应用上下文、开放额外 ID 令牌声明配置。此外修复了自定义域名下内置应用回调 URI 校验失败、仅可选自定义资料字段未展示，以及社交账户关联上下文丢失等问题。

## New Feature

- **内置账户中心单页应用**：提供面向最终用户的自助账户管理界面，支持经验证流程修改主邮箱、手机号、用户名与密码，以及管理 TOTP、备用码（下载/重新生成）和 Passkey（WebAuthn，含重命名与删除）；敏感操作受密码/邮箱/手机验证保护并配备成功页。
- **JWT Customizer 应用上下文**：访问令牌与客户端凭据令牌的自定义脚本均可读取应用上下文（如应用名称、描述与自定义数据），实现按应用定制 JWT 声明。
- **额外 ID 令牌声明配置**：支持通过控制台或管理 API 配置将 `custom_data`、`identities`、`roles`、`organizations` 和 `organization_roles` 纳入 ID 令牌。

## Bugfix / Security

- **自定义域名内置应用回调修复**：`getTenantUrls` 支持传入运行时端点，内置账户中心与示例应用的客户端元数据纳入 `envSet.endpoint`，修复自定义域名下的 `invalid_redirect_uri` 错误。
- **注册自定义资料区显示修复**：检查逻辑纳入可选自定义资料字段及额外资料表单提交状态，修复仅配置可选字段时“介绍一下你自己”区域不显示的问题。
- **社交账户关联上下文保留**：在同时要求 `username + email` 且社交身份提供方未返回已验证邮箱的场景下，补全用户名后继续透传 `link_social` 参数，修复输入已注册邮箱时关联流程中断的问题。
