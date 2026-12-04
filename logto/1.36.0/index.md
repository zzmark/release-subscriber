---
title: Logto 1.36.0 更新总结
description: Logto 1.36.0 的中文更新总结、原始 Changelog 与简体中文翻译。
---

<ReleaseCard
  software="Logto"
  version="1.36.0"
  date="2026-01-30"
  repository-url="https://github.com/logto-io/logto"
  docs-url="https://docs.logto.io/"
  release-url="https://github.com/logto-io/logto/releases/tag/v1.36.0"
/>

## 概览

Logto 1.36.0 围绕动态部署回调、应用级令牌交换控制和 OIDC 社交/企业 SSO 邮箱同步扩展核心认证能力，同时补强用户角色 API、SDK 与连接池兼容性。所有新建应用默认关闭令牌交换（存量第一方传统 Web、原生与 SPA 应用保持启用以维持兼容，第三方应用不可使用），如需使用需在应用设置中显式开启。

## New Feature

- **通配符回调 URI**：Web 应用的 http/https 回调 URI 支持在主机名和路径名中使用 `*` 通配符（协议、端口、查询参数和哈希段禁用，主机名至少包含一个点号），简化预览部署等动态环境配置。
- **应用级令牌交换控制**：`customClientMetadata` 新增 `allowTokenExchange` 字段并扩展至 M2M 应用；新建应用默认禁用，第三方应用禁止使用，控制台新增开关并对 SPA / 原生等公共客户端展示风险提示。
- **OIDC 信任未验证邮箱与社交跳过必填标识**：OIDC 社交及核心 OIDC / Azure OIDC 企业 SSO 连接器新增 `trustUnverifiedEmail`（默认 `false`），允许在 `email_verified` 缺失或为 false 时同步邮箱；社交登录新增 `skipRequiredIdentifiers` 选项，满足 iOS App Store 对“通过 Apple 登录”不额外收集信息的审核要求。
- **角色 API 与 `@logto/api` SDK 增强**：`POST /users/:userId/roles` 返回 `{ roleIds, addedRoleIds }`、`PUT /users/:userId/roles` 返回 `{ roleIds }` 以便确认最终与新增角色；`@logto/api` 新增 `createApiClient`，支持自定义令牌获取逻辑构建类型安全的 API 客户端。

## Bugfix / Security

- **Postgres 连接池代理兼容**：支持设置 `DATABASE_STATEMENT_TIMEOUT=DISABLE_TIMEOUT` 以省略 `statement_timeout` 启动参数，兼容 PgBouncer 与 RDS Proxy。
- **SSO、JIT 分页与登录稳定性**：企业 SSO 账户不存在改为返回专用错误码而非通用社交账户错误；移除 `GET /organizations/:id/jit/email-domains` 默认分页以完整显示组织 JIT 邮箱域名；防止直接登录页重复发起自动登录请求。
- **控制台审计日志筛选**：从筛选菜单移除已废弃的交互日志事件，并修复下拉事件键拼写错误导致的筛选结果为空问题。
