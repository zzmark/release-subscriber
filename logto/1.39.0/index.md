---
title: Logto 1.39.0 更新总结
description: Logto 1.39.0 的中文更新总结、原始 Changelog 与简体中文翻译。
---

<ReleaseCard
  software="Logto"
  version="1.39.0"
  date="2026-04-30"
  repository-url="https://github.com/logto-io/logto"
  docs-url="https://docs.logto.io/"
  release-url="https://github.com/logto-io/logto/releases/tag/v1.39.0"
/>

## 概览

Logto 1.39.0 聚焦密钥轮换平滑性、自定义 JWT 脚本故障策略与账户中心安全管理，并推出基于 Meta Cloud API 的 WhatsApp 连接器。同时强化忘记密码防账户枚举保护，改善应用内浏览器中社交登录与 SSO 回调的稳定性，并修复验证码连接器缺失请求 IP 的问题。

## New Feature

- **私钥轮换宽限期**：通过 `PRIVATE_KEY_ROTATION_GRACE_PERIOD` 环境变量或 `--gracePeriod` CLI 选项设置轮换宽限期；新密钥在宽限期内标记为 **Next** 供客户端刷新 JWKS，期满后自动切换为 **Current**、旧密钥转为 **Previous**，降低密钥轮换导致的验证中断风险。
- **自定义 JWT 脚本错误处理**：支持在访问令牌和客户端凭据流程中配置脚本执行失败时阻断签发（新建脚本默认启用 `blockIssuanceOnError`，存量未配置脚本保留原禁用行为）；`api.denyAccess()` 继续返回 `access_denied`，其余阻断失败返回本地化 `invalid_request`，控制台新增**错误处理**选项卡。
- **账户中心安全页面**：内置账户中心新增 `/account/security`，支持最终用户自助管理社交账户关联/解绑、MFA 两步验证和账户删除；控制台登录体验的账户中心设置新增删除账户 URL 字段。
- **WhatsApp 连接器与 API/主题增强**：新增基于 Meta Cloud API 的 WhatsApp 短信/验证码连接器；`POST /organizations/:id/users` 与 `POST /organizations/:id/users/:userId/roles` 分别返回 `{ userIds: string[] }` 和去重后的 `{ organizationRoleIds: string[] }`；控制台明暗主题补齐 `--color-overlay-primary-subtle`。

## Bugfix / Security

- **忘记密码防账户枚举**：忘记密码验证统一返回 `verification_code.code_mismatch`，避免通过差异化错误响应暴露邮箱或手机号是否存在。
- **应用内浏览器社交与 SSO 重定向兜底**：针对 Instagram、Facebook、LINE 等在独立 WebView 中丢失 `sessionStorage` 的问题，新增 `localStorage` 回退上下文（读取后即消费、10 分钟后自动清理，两处均空时给出错误提示）。
- **验证码连接器请求 IP 修复**：修复发送验证码时未向连接器传递请求 IP 的问题，补齐连接器请求上下文。
