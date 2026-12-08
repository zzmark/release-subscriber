---
title: Logto 1.47.0 更新总结
description: Logto 1.47.0 的中文更新总结、原始 Changelog 与简体中文翻译。
---

<ReleaseCard
  software="Logto"
  version="1.47.0"
  date="2026-12-07"
  repository-url="https://github.com/logto-io/logto"
  docs-url="https://docs.logto.io/"
  release-url="https://github.com/logto-io/logto/releases/tag/v1.47.0"
/>

## 概览

Logto 1.47.0 新增电子邮件和短信 MFA 显式登记、注册前 Action、Webhook 持久化与手动重投，以及 Passkey 和 MFA 迁移。自托管部署须先使用 v1.47.0 CLI 执行数据库变更，再启动新版本。大型数据库需为用户记录回填预留时间。[OSS 升级指南](https://docs.logto.io/logto-oss/upgrading-oss-version)

## Breaking Change

- 企业 SSO 首次登录仅允许对连接器登记的域名按电子邮件关联账户。已关联的 SAML 身份须通过原连接器登录。SAML 数组 Claim 改为逐项生成 `AttributeValue`，预期收到单个 JSON 数组字符串的服务提供方需调整解析。
- 第三方及动态应用请求组织权限时须传入 `organization_id`。组织令牌只授予用户在该组织拥有、应用启用且用户已同意的作用域。
- Webhook 事件投递改用最长 24 小时的统一重试策略，取代 `config.retries`。SMTP 连接器只使用已声明选项。组织邀请的 HTTP 状态码不变，按 `request.invalid_input` 分支处理的集成须适配新的错误码。
- 超出新计算成本上限的旧密码摘要须通过密码重置更换。须替换或移除未通过新验证的主电子邮件地址，才能使用该地址登录或在控制台保存对应用户资料。

## New Feature

- `mfa.verificationCodeEnrollment` 支持 `Explicit` 模式，新租户默认启用。现有租户保留 `Implicit`，直到手动切换。符合条件的用户可在账户中心分别登记和移除电子邮件、短信因子。
- `action.preRegister` 覆盖首次社交登录、SSO 注册和一次性令牌注册。拒绝返回 `action.registration_denied`（422），默认在脚本报错或超时时阻止注册。
- Webhook 队列在服务重启后保留。永久失败的请求可通过控制台或 `POST /api/hooks/{id}/recent-logs/{logId}/redeliver` 重投，调用方可用 `deliveryId` 去重。
- 新增 Friendly Captcha v2 和 kwtSMS 连接器。支持导出同域 WebAuthn 凭据与登录时迁移 MFA 因子。管理 API 支持用游标分页读取审计日志，并按时间范围分批清除。

## Performance

- 索引加快电子邮件和用户名登录、会话与授权操作，以及日志查询。重定向 URI、CORS 来源和电子邮件名单的通配符匹配也更快。
- 官方 Docker 镜像清理开发依赖和嵌套的 `node_modules` 后，体积从约 2.0 GB 降至 0.8 GB。

## Bugfix / Security

- 账户中心的两步验证选项无法再覆盖管理员或组织的强制 MFA。每次验证码尝试均计入上限，正确验证码最多接受一次。Google One Tap 的 CSRF 令牌改用恒定时间比较。
- 收紧应用令牌作用域与预览客户端权限，扩大第一方会话撤销覆盖范围。审计日志对 SAML 回调断言和 MFA 备用码脱敏，控制台默认遮蔽更多连接器凭据。
- 修复旧版浏览器中的 CAPTCHA 登录问题、退出确认框重叠和 Redis 故障后的连接恢复问题，并保留控制台保存时的百分号编码重定向 URI。
