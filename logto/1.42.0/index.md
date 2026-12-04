---
title: Logto 1.42.0 更新总结
description: Logto 1.42.0 的中文更新总结、原始 Changelog 与简体中文翻译。
---

<ReleaseCard
  software="Logto"
  version="1.42.0"
  date="2026-07-30"
  repository-url="https://github.com/logto-io/logto"
  docs-url="https://docs.logto.io/"
  release-url="https://github.com/logto-io/logto/releases/tag/v1.42.0"
/>

## 概览

Logto 1.42.0 新增自定义域名验证文件、含允许列表与通配符的邮箱访问规则、密码重置一次性令牌 Magic Link 以及 `Grant.LimitExceeded` Webhook 事件，并将核心 OIDC 提供方和 HTTP 框架分别升级至 `node-oidc-provider` v9 与 Koa 3。自托管部署在升级前需确认是否需要放行私网 OIDC SSRF 防护、检查自定义 ID 令牌验证逻辑，并在启动新版本前执行数据库迁移。

## Breaking Change

- **OIDC 提供方 SSRF 防护默认启用**：需要访问私有网络中受信任依赖方端点的自托管部署，必须在启动前设置 `OIDC_PROVIDER_SSRF_PROTECTION_DISABLED=true`；否则保持未设置。
- **需要数据库迁移**：本版本包含自定义域名验证文件及内部索引与表的数据库结构变更。升级后、启动新版本前，请在 `@logto/cli`/core 镜像中运行 `npm run alteration deploy`，或运行 `logto db alteration deploy`。参见[升级指南](https://docs.logto.io/logto-oss/upgrading-oss-version)。
- **`node-oidc-provider` v9 令牌与撤销行为变更**：令牌端点签发的 ID 令牌不再包含 `at_hash` 声明和可选的 `typ: "JWT"` 请求头（官方 SDK 不受影响，自定义 ID 令牌校验需允许二者缺省）；撤销端点对 JWT 访问令牌改为返回 `unsupported_token_type` 而非静默成功；撤销不透明访问令牌现会同步撤销同一授权下的刷新令牌等全部令牌。

## New Feature

- **自定义域名验证文件**：在控制台“租户设置 -> 域名”中为生效的自定义域名添加最多 10 个 `text/plain` 或 `application/json` 验证文件（根路径带扩展名或 `/.well-known/` 下，单个不超过 16 KB），Logto 精确响应 `GET`/`HEAD` 且既有路由始终优先。
- **邮箱访问规则**：在控制台“安全 -> 邮箱阻止列表”中新增自定义允许列表，允许列表与阻止列表均支持地址及域名通配符（如 `foo*@example.com`、`*@example.com`、`@*.example.com`）并在规则冲突或全量拦截时提示警告，校验逻辑共享至 `@logto/core-kit`。
- **密码重置 Magic Link 与 `Grant.LimitExceeded` Webhook**：密码重置落地页支持直接验证一次性令牌 Magic Link；应用超出并发授权上限并驱逐授权时异步触发 `Grant.LimitExceeded` Webhook（携带 `userId`、`applicationId`、`revokedGrantIds`、`maxAllowedGrants`、`preRevocationActiveGrantCount`，失败记录于 `TriggerHook.Grant.LimitExceeded` 审计日志）。
- **核心框架与连接器升级**：升级至 `node-oidc-provider` v9（新增 RFC 8414 元数据端点 `/oidc/.well-known/oauth-authorization-server`）与 Koa 3；Apple、Google、OAuth、OIDC 连接器升级至 `jose` v6，GitLab 移除未使用的 `jose` 依赖，阿里云短信将香港号码按海外号码处理，阿里云短信认证（MAS）签名改为自由文本输入。

## Bugfix / Security

- **安全与 API 加固**：撤销不透明访问令牌现会一并撤销同一授权下包括刷新令牌在内的全部令牌；管理 API 不再暴露内部应用密钥；公开登录体验响应不再返回邮箱阻止列表策略；通过账户 API 读取已存储第三方访问令牌需具备 `identities` 用户作用域；账户 API 不再向被阻止邮箱发送验证码；邮箱与域名验证改为完整匹配并强化域名标签校验。
- **登录体验、账户中心与存储可靠性**：社交/SSO 注册被邮箱访问规则拒绝后，确认错误返回 Logto 登录页而非跳回外部身份提供方；通过账户 API 绑定验证因素后自动启用 MFA；新建邮件/短信连接器与清理旧连接器合并至单数据库事务；修复 Redis 集群凭据 URL 百分号解码及 `rediss` 协议 TLS 启用问题。
