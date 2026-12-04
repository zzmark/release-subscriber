---
title: Logto 1.41.0 更新总结
description: Logto 1.41.0 的中文更新总结、原始 Changelog 与简体中文翻译。
---

<ReleaseCard
  software="Logto"
  version="1.41.0"
  date="2026-06-30"
  repository-url="https://github.com/logto-io/logto"
  docs-url="https://docs.logto.io/"
  release-url="https://github.com/logto-io/logto/releases/tag/v1.41.0"
/>

## 概览

Logto 1.41.0 引入应用级访问控制、租户级密码过期策略和用户名策略，全面升级账户中心（会话、资料、头像上传与独立 Passkey 控制），并新增消息发送限流、JWT Customizer 组织上下文及多项安全协议加固。自托管环境变量 `CASE_SENSITIVE_USERNAME` 已废弃（仍可临时覆盖，计划在下一主版本移除），建议改用租户级用户名策略配置。

## New Feature

- **应用级访问控制**：管理员可按用户 ID、用户角色、组织或组织角色限制应用访问，不满足规则的用户将被拒绝访问页拦截。
- **密码过期策略**：在控制台“安全 -> 密码策略”按租户启用密码过期与有效天数，支持在用户详情页手动使特定用户密码过期；过期后需重置密码才可继续密码登录（SSO 与 Passkey 不受影响），无历史改密记录的存量用户以策略启用时间为起点。
- **账户中心全面升级**：新增活跃会话与已连接第三方应用管理、个人资料与头像上传（含注册收集资料流程）、独立于 MFA 的 Passkey 控制，以及用户自主管理的 Passkey 登录提示偏好。
- **用户名策略与消息发送控制**：控制台支持按租户配置用户名大小写敏感性、长度与允许字符集（切换不区分大小写前校验冲突；`preferred_username` 在 `profile.preferredUsername` 缺省时回退到 `username`）；支持配置验证码有效期与最大重试次数，并对全链路邮件/短信验证码与邀请实施按收件人限流与 `Message.RateLimited` Webhook，禁用注册时抑制向未知收件人发送验证码。
- **JWT 组织上下文、API 与连接器**：组织 API 资源令牌的 JWT Customizer 可访问 `context.organization`（`id`、`name`、`description`、`customData`）；`POST /api/applications/:applicationId/roles` 改为幂等并返回 `201` 与 `{ roleIds, addedRoleIds }`，组织角色连带初始作用域创建改为事务执行；新增 SMTP2GO 邮件连接器，QQ 连接器支持带存储回调 URI 的社交验证，Connector Kit 导出共享 SMTP 邮箱解析工具。

## Bugfix / Security

- **安全与协议加固**：SAML IdP 自动提交表单转义 HTML 属性并拒绝非 HTTP(S) action URL，`samlify` 升级至 `^2.13.0` 强化断言 XML 转义；TOTP MFA 拒绝相同或更早时间步长的重放码；含空字节的 OIDC 请求体返回 `400 invalid_request` 且审计日志入库前剥离空字节；邮箱子地址拦截不再基于用户输入构造正则；Logto Tunnel 阻止静态文件请求越界读取体验目录外文件。
- **登录体验与账户中心修复**：水合前应用租户主题/品牌色并内联托管登录页自定义 CSS 以消除样式闪烁；账户中心进阶验证限定为用户权限验证记录；无传统安全验证方式的用户可直接关联社交身份；控制台用户名编辑跳转至账户中心完成验证。
- **兼容性与存储修复**：修复旧版 Safari 与 iOS 15 因不支持正则后行断言导致的启动崩溃；OIDC 企业连接器兼容拒绝纯 JSON 响应协商的提供方；自定义 UI 资源的 Azure Blob 传输故障映射为可重试错误并改进上传超时处理。
