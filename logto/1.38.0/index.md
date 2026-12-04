---
title: Logto 1.38.0 更新总结
description: Logto 1.38.0 的中文更新总结、原始 Changelog 与简体中文翻译。
---

<ReleaseCard
  software="Logto"
  version="1.38.0"
  date="2026-03-31"
  repository-url="https://github.com/logto-io/logto"
  docs-url="https://docs.logto.io/"
  release-url="https://github.com/logto-io/logto/releases/tag/v1.38.0"
/>

## 概览

Logto 1.38.0 大幅扩展了身份认证与会话治理能力，正式引入 OAuth 2.0 设备授权流程、Passkey 优先登录、自适应 MFA、可选 MFA 引导、用户会话与授权管理、应用级并发授权上限，以及可配置的 OIDC 会话 TTL。升级前请留意 `@logto/connector-kit` 废弃导出移除和 Mock 连接器文件路径变更；在 OSS 环境中修改 OIDC 会话 TTL 后需重启服务（或启用中心 Redis 缓存以自动生效）。

## Breaking Change

- **`@logto/connector-kit` 移除废弃导出**：移除长期废弃的 `mockSmsVerificationCodeFileName` 导出；若自定义连接器或测试代码仍引用该符号，升级前需完成迁移。
- **Mock 连接器消息文件路径变更**：Mock 邮件与短信记录文件路径分别从 `/tmp/logto_mock_email_record.txt` 和 `/tmp/logto_mock_sms_record.txt` 迁至 `/tmp/logto/mock_email_record.txt` 和 `/tmp/logto/mock_sms_record.txt`，使用该路径的自动化脚本或 Docker 挂载需同步更新。
- **控制台签名密钥页面迁移**：原独立**签名密钥（Signing keys）**页面已废弃并移除，相关配置整合至**租户 -> 设置 -> OIDC 设置**。

## New Feature

- **OAuth 2.0 设备授权（Device Flow）**：核心服务、Schema、登录体验与控制台全面支持输入受限设备（智能电视、CLI、物联网、游戏主机等），可在原生应用框架、无框架应用及第三方原生应用中直接创建设备流程应用。
- **Passkey 登录**：推出基于 Face ID、Touch ID、Windows Hello 等平台认证器的无密码登录，支持按钮直达、标识符优先与自动填充三种体验，并支持注册/后续登录引导绑定及复用已有 WebAuthn MFA 凭据。
- **自适应 MFA 与可选 MFA 引导**：根据登录上下文（持久化至 `context.interaction.signInContext`）按需触发 MFA 并发出 `PostSignInAdaptiveMfaTriggered` Webhook；新增可选 MFA 引导页，避免强绑定与 Passkey 登录冲突。
- **用户会话与授权管理**：账户 API（`GET/DELETE /my-account/sessions`、`GET/DELETE /my-account/grants`）与管理 API（`GET/DELETE /users/:userId/sessions`、`GET/DELETE /users/:userId/grants`）全面支持会话和授权查询/撤销（含 `revokeGrantsTarget`、`appType`、`urn:logto:scope:sessions` 与 `session.lastSubmission` 上下文），控制台用户详情页新增活跃会话与已授权第三方应用管理。
- **应用并发授权上限与 OIDC 会话 TTL**：应用 `customClientMetadata.maxAllowedGrants` 及控制台并发设备上限支持超限时自动撤销最旧授权；新增 `oidc.session.ttl`（秒，默认 `14 days`）及 `GET/PATCH /api/configs/oidc/session`，控制台新增**租户 -> 设置 -> OIDC 设置**按天配置。
- **账户中心、服务间令牌交换、密码哈希导出与本地化**：账户中心新增 `/authenticator-app/replace` 路由、幂等 TOTP PUT 端点以及 `identifier`/`ui_locales` 参数；支持使用 `urn:ietf:params:oauth:token-type:access_token` 交换不透明与 JWT 访问令牌，并新增 `urn:logto:token-type:impersonation_token`；`GET /users` 和 `GET /users/:userId` 新增 `includePasswordHash=true` 导出 `passwordDigest`/`passwordAlgorithm`；登录体验新增捷克语支持。

## Performance

- **OIDC 适配器查询优化**：`findByUid` 与 `findByUserCode` 改用字面量 JSONB 键，使预编译通用执行计划可命中表达式索引。
- **令牌交换性能优化**：查询层缓存最小化 OIDC 资源查找，并在令牌签发阶段预生成授权 ID，省去额外的授权创建写入。

## Bugfix / Security

- **MFA 验证 Sentinel 防护**：TOTP、WebAuthn 与备用码验证接入独立 Sentinel 动作，与主登录失败池隔离，更可靠地阻断 MFA 暴力尝试并避免跨阶段误锁定。
- **启动容错、旧密码兼容与体验修复**：Postgres 连接池初始化遇临时连接错误自动重试；旧版密码验证支持 `hex:` 前缀 PBKDF2 盐值；优化账户中心密码表单自动填充兼容性；修复 Twilio SMS 的 `To` 号码格式，为非 E.164 号码补齐前导 `+`。
