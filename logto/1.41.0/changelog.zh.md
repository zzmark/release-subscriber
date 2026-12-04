<img width="2120" height="1192" alt="image" src="https://github.com/user-attachments/assets/ef142cde-0547-4a62-b85e-894ea6b48b8e" />

## 更新亮点

- **应用级访问控制**：支持按用户、用户角色、组织或组织角色限制应用访问。
- **密码过期策略**：支持按租户强制密码轮换，并允许管理员手动使指定用户的密码过期。
- **账户中心升级**：现已提供会话管理、个人资料、头像上传和独立的 Passkey 管理控制。

## 新功能与增强

### 应用级访问控制

管理员现可限制哪些主体可以访问某个应用。访问规则支持按以下维度配置：

- 用户 ID
- 用户角色
- 组织
- 组织角色

当用户不符合已配置的规则时，Logto 会拦截登录或应用访问流程并展示拒绝访问页面。

文档：<https://docs.logto.io/integrate-logto/app-level-access-control>

### 密码过期策略

控制台现已在“安全 -> 密码策略”下支持按租户配置密码过期策略。

管理员可以：

- 启用密码过期策略。
- 配置密码的有效天数。
- 在用户详情页手动使特定用户的密码过期。

密码过期后，用户必须先通过已配置的恢复方式重置密码，才能继续使用密码登录。SSO 和 Passkey 登录不受影响。

没有记录过密码修改时间的存量用户，将以启用策略的时间作为起始基准，因此会获得完整有效期，而不会立即过期。

### 账户中心

账户中心现已包含以下能力：

- 会话管理，可查看活跃会话及已连接的第三方应用。
- 个人资料管理与头像上传。
- 注册时收集资料流程中的头像上传支持。
- 独立于 MFA 的 Passkey 控制。
- 用户可自主配置 Passkey 登录提示偏好。

账户中心个人资料页、注册时的自定义资料字段及头像上传端点均已作为开箱即用资料体验的一部分提供。

### 用户名策略

运维管理员可在“控制台 -> 登录体验 -> 注册与登录 -> 高级选项”中配置租户级用户名规则。

该策略涵盖大小写敏感性、长度范围和允许的字符类型，并在注册、资料补全、账户中心及账户 API 的最终用户用户名写入路径中强制执行。

切换为不区分大小写的用户名时具备冲突保护：Logto 会检测仅大小写不同的现有用户名，并在冲突解决前阻止切换。

当 `profile.preferredUsername` 未设置时，OIDC `preferred_username` 声明现会回退为用户的 `username`。

### 验证码与消息发送控制

管理员可在控制台安全设置中配置验证码过期时间和最大重试次数。

Logto 同时为邮件/短信验证码和邀请发送链路新增了系统级按收件人限流机制，覆盖登录体验、MFA、账户 API、管理 API、组织邀请及旧版交互 API。

发送被限流时，Logto 会发出 `Message.RateLimited` Webhook 事件（现可在控制台 Webhook 设置中订阅）。禁用注册时，系统会抑制向未知收件人发送验证码，以降低账户枚举风险。

### JWT Customizer 组织上下文

针对组织 API 资源令牌，访问令牌的 JWT Customizer 现可接收 `context.organization`，包含目标组织的 `id`、`name`、`description` 和 `customData`。

这让脚本能够按组织附加声明，无需把所有组织映射都塞入每张令牌中。

### API 改进

`POST /api/applications/:applicationId/roles` 现已改为幂等操作：已关联至该应用的角色 ID 会被忽略，不再返回 `422 application.role_exists`。

该端点现返回 `201` 与 `{ roleIds, addedRoleIds }`，与用户角色分配 API 的响应结构保持一致。

带初始作用域创建组织角色现以事务执行，因此传入无效作用域 ID 时不会留下只创建了一半的残缺角色。

## 错误修复与稳定性

### 安全与协议加固

- SAML IdP 自动提交表单现会转义 HTML 属性值，并拒绝非 HTTP(S) 的 action URL。
- `samlify` 升级至 `^2.13.0`，改进了所生成 SAML 断言中的 XML 转义处理。
- TOTP MFA 验证现会拒绝来自相同或更早时间步长计数器的重放验证码。
- 包含空字节（null byte）的 OIDC 请求体现返回 `400 invalid_request`，审计日志载荷在入库前会剥离空字节。
- 邮箱子地址阻止列表检查不再基于用户可控输入构造正则表达式。
- Logto Tunnel 阻止静态文件请求越界读取已配置体验目录之外的文件。

### 登录体验与账户中心

- 在水合（hydration）前应用租户主题、平台和品牌色，减少登录体验与账户中心的主题闪烁。
- 将托管登录体验的自定义 CSS 内联至服务端渲染的 HTML 中，避免内置样式闪烁。
- 账户中心的进阶验证限定为仅接受用户权限验证记录。
- 当用户没有传统安全验证方式时，无需密码、邮箱或手机验证即可在账户中心关联社交身份。
- 控制台编辑用户名现重定向至账户中心，以完成所需的验证流程。

### 兼容性与存储

- 旧版 Safari 与 iOS 15 不再因不支持正则表达式后行断言语法而在启动时崩溃。
- OIDC 企业连接器现可从拒绝纯 JSON 响应协商的提供方获取发现配置。
- 自定义 UI 资源的 Azure Blob 传输故障现映射为可重试的存储下载错误，并改进了上传超时处理。

## 连接器

- **新增 — SMTP2GO 邮件连接器**：通过 SMTP2GO 发送 API 发送事务性认证邮件。
- **QQ 连接器**：支持使用已存储回调 URI 的社交身份验证。
- **SAML 连接器**：升级 `samlify` 并适配其更严格的返回类型。
- **Connector Kit**：导出共享的 SMTP 邮箱解析与格式化工具，MailJunky 现也已复用。

## 自托管与 OSS 说明

- **废弃 `CASE_SENSITIVE_USERNAME`**：该环境变量目前仍作为运行时覆盖项有效，但用户名大小写敏感性现应通过用户名策略按租户配置。该环境变量已废弃，计划在下一个主版本中移除。

## 贡献者

衷心感谢以下社区成员，他们的工作已随本版本发布：

- [@tevass](https://github.com/tevass) - 密码过期策略 ([#8643](https://github.com/logto-io/logto/pull/8643))
- [@mrprofessor](https://github.com/mrprofessor) - 幂等的应用角色分配 API ([#8901](https://github.com/logto-io/logto/pull/8901))
- [@darcyYe](https://github.com/darcyYe) - 托管登录体验自定义 CSS 首屏渲染修复 ([#9017](https://github.com/logto-io/logto/pull/9017))

完整的变更列表请参见[完整 Changelog](https://github.com/logto-io/logto/blob/master/packages/core/CHANGELOG.md)。
