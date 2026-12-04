---
title: Logto 1.43.0 更新总结
description: Logto 1.43.0 的中文更新总结、原始 Changelog 与简体中文翻译。
---

<ReleaseCard
  software="Logto"
  version="1.43.0"
  date="2026-08-31"
  repository-url="https://github.com/logto-io/logto"
  docs-url="https://docs.logto.io/"
  release-url="https://github.com/logto-io/logto/releases/tag/v1.43.0"
/>

## 概览

Logto 1.43.0 以全方位安全加固为核心，统一加强 Webhook 与企业 SSO 的 SSRF 防护、令牌交换校验、第三方账户 API 写操作限制、已暂停用户令牌拦截、第三方作用域复核、归一化标识符锁定及重定向校验，同时新增墨西哥西班牙语（`es-MX`）、Azure AD `disableEmailSync` 选项与 Webhook 5xx 重试。自托管部署如访问私有网络服务，须在升级前配置 `SSRF_ALLOWED_ADDRESSES`，并在启动新版本前执行数据库迁移。

## Breaking Change

- **出站请求 SSRF 防护与私网配置**：Webhook（含 `POST /api/hooks/:id/test`）、OIDC 企业 SSO 发现/令牌/用户信息请求、SAML IdP 元数据获取及其全部重定向跳转现拦截回环、私网、链路本地与云元数据地址（含连接时 DNS 解析校验）。需访问私网的自托管部署须在升级前通过 `SSRF_ALLOWED_ADDRESSES` 配置目标 IP/CIDR；设置 `SSRF_ALLOWED_ADDRESSES` 或 `SSRF_PROTECTION_DISABLED=true`（兼容别名 `OIDC_PROVIDER_SSRF_PROTECTION_DISABLED`）会禁用动态应用 CIMD。
- **第三方应用账户 API 限制**：第三方应用不再允许通过账户 API 或验证 API 修改账户数据，相关请求返回 `403 auth.third_party_application_forbidden`（对无法解析的客户端标识符采用默认拒绝 fail-closed，涵盖已删除应用与 CIMD 客户端）；依赖受保护验证记录的 `GET /api/my-account/grants`、`GET /api/my-account/sessions` 与 `GET /api/my-account/mfa-verifications/backup-codes` 亦不再对第三方应用可达。
- **令牌交换、已暂停用户与第三方作用域收紧**：作为 `access_token` 主体提交的 JWT 必须包含 RFC 9068 `at+jwt` 头与 `client_id` 声明，否则返回 `invalid_grant`；已暂停用户在刷新令牌、授权码、设备码、令牌交换和 userinfo 流程中均被 `invalid_grant` 拒绝；从第三方应用同意配置移除作用域立即影响既有授权（刷新剔除作用域、恢复授权报 `invalid_scope`、组织令牌报 `insufficient_scope`）。
- **脚本运行时限制与数据库迁移**：自定义 JWT 与 Actions 脚本须在 5 秒内执行完毕、内存不超过 128 MB 且返回可 JSON 序列化的值；版本包含新数据库结构变更与索引，升级后、启动新版本前请在 `@logto/cli`/core 镜像中运行 `npm run alteration deploy` 或运行 `logto db alteration deploy`。参见[升级指南](https://docs.logto.io/logto-oss/upgrading-oss-version)。

## New Feature

- **墨西哥西班牙语（`es-MX`）支持**：登录体验新增 `es-MX`，手机号输入框默认墨西哥区号（`+52`），并修复西语列表格式占位符及剩余未翻译的 MFA 文案。
- **Microsoft Azure AD `disableEmailSync`**：Microsoft Azure AD 连接器新增 `disableEmailSync` 选项（默认关闭，继续同步 Microsoft Graph `mail` 属性），开启后仅认证用户而不同步邮箱，与 Azure OIDC 企业 SSO 控制保持一致。

## Bugfix / Security

- **归一化标识符锁定与重定向安全**：Sentinel 锁定计数器改用与账户查询一致的归一化标识符（邮箱小写化、手机号规范化、仅当租户用户名策略不区分大小写时对用户名执行大小写折叠），手动解锁同步清除等价拼写；社交落地页 `redirect_to` 限用 `http`/`https`，原生回调限用自定义应用 Scheme 并在返回原生应用前复核，同时移除未使用的 Experience Springboard 路由。
- **认证授权与 Webhook 重试**：撤销用户的第三方应用授权仅失效该应用令牌，不再中断浏览器 SSO 会话；椭圆曲线签名密钥按曲线正确声明 `ES256`/`ES384`/`ES512`；修复从 Passkey 切到验证码登录时无法完成 CAPTCHA，以及 OIDC `invalid_scope`/`insufficient_scope` 暴露原始 `{{error_description}}`/`{{scope}}` 占位符的问题；Webhook POST 在 HTTP 5xx 时最多重试 3 次（接收端需幂等处理）。
- **体验、账户中心与管理 API 修复**：优化设置/重置密码页面使 Safari 等密码管理器以正确账户标识保存强密码；正确解析含空白的 `Accept-Language` 质量值（避免 `NaN`）；Gmail 规则将 `gmail.com`/`googlemail.com` 视为等价并忽略本地部分点号；保存账户中心/注册设置自动清理已删除自定义资料字段引用（权限关闭时也可在控制台移除）；管理 API 关系端点（如 `POST /applications/:applicationId/user-consent-scopes`、`POST /organizations/:id/users/:userId/roles`）接受空数组为无操作，不再报 500；日期校验完整匹配并拒绝尾部多余字符。
