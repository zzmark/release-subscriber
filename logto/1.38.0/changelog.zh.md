<img width="4240" height="2384" alt="logto-changelog-202603" src="https://github.com/user-attachments/assets/48042885-4747-4412-8dbe-ef23761fb1ab" />

## 更新亮点

- **设备授权流程支持**：Logto 现已支持 OAuth 2.0 设备授权（Device Authorization Grant），适用于智能电视、CLI 工具、物联网设备及其他输入受限应用。
- **Passkey 登录**：全面推出 Passkey 优先的认证体验，支持按钮触发、标识符优先和自动填充辅助流程。
- **自适应 MFA 与可选 MFA 引导**：现可根据登录上下文触发 MFA，并可在用户登录后引导其启用 MFA。
- **会话与授权管理**：本版本在 API 和控制台中新增用户会话管理、已授权应用管理以及应用级并发授权上限。
- **更多自托管运维控制**：OIDC 会话 TTL 现已支持配置，控制台现已开放租户级 OIDC 设置。

## 新功能与增强

### OAuth 2.0 设备授权

Logto 现已支持 OAuth 2.0 设备授权（Device Authorization Grant），允许用户在智能电视、CLI 工具、物联网设备和游戏主机等输入受限设备上登录，并在另一台设备上完成身份验证。

本版本包含以下内容：

- 核心服务与 Schema 中的完整协议支持。
- 登录体验中的设备授权流程支持。
- 控制台中的设备授权流程支持。
- 设备授权流程专用文案及内置示例支持。
- 应用设置页面中的设备授权流程专属指南。

控制台现支持通过以下方式创建设备授权流程应用：

- 在原生应用框架列表中选择**输入受限应用 / CLI（Input-limited app / CLI）**。
- 创建无框架应用并选择**设备流程（Device flow）**作为授权流程。
- 创建第三方原生应用并选择**设备流程（Device flow）**作为授权流程。

### Passkey 登录

本版本将 Passkey 登录引入为一级认证方式。

包含以下能力：

- 使用 Face ID、Touch ID 和 Windows Hello 等平台认证器的无密码登录体验。
- 在注册期间提示新用户绑定 Passkey。
- 在后续登录流程中引导现有用户绑定 Passkey。
- 直接复用现有的 WebAuthn MFA 凭据进行 Passkey 登录，无需额外注册步骤。

支持的用户路径：

1. **Passkey 登录按钮**：用户可点击**使用 Passkey 继续**，立即触发浏览器的 Passkey 选择器。
2. **标识符优先流程**：用户先输入标识符，随后被提示**通过 Passkey 验证**，否则回退到密码或验证码方式。
3. **允许自动填充**：受支持的浏览器可直接从标识符输入框中推荐已保存的 Passkey。

文档：<https://docs.logto.io/end-user-flows/sign-up-and-sign-in/passkey-sign-in>

### 自适应 MFA

Logto 现已支持自适应 MFA。

包含以下变更：

- 控制台在 MFA 设置页面始终显示自适应 MFA 选项。
- `adaptiveMfa` 存储在登录体验配置载荷中。
- 登录流程会根据当前登录上下文评估自适应 MFA 规则。
- 触发自适应规则时要求进行 MFA 验证。
- 登录上下文会一致地持久化到交互数据中，自定义声明脚本可通过 `context.interaction.signInContext` 读取。
- 当自适应 MFA 在登录时强制触发 MFA 验证，会发出新的 `PostSignInAdaptiveMfaTriggered` Webhook 事件。

### 可选 MFA 引导

为非强制要求设置 MFA 的用户新增了 MFA 引导页面。

- 在凭据验证完成后，可明确询问用户是否愿意启用可选 MFA 以提升账户安全性。
- 当启用了 Passkey 登录时该功能尤为实用——因为 Passkey 既可用于登录也可用于 MFA 验证，部分用户可能不希望同时将其启用为 MFA 因素。

### 用户会话管理

本版本在 API 和控制台中新增用户会话管理能力。

账户 API：

- `GET /my-account/sessions`
- `DELETE /my-account/sessions/:sessionId`

管理 API：

- `GET /users/:userId/sessions`
- `GET /users/:userId/sessions/:sessionId`
- `DELETE /users/:userId/sessions/:sessionId`

会话撤销详情：

- `revokeGrantsTarget=all` 撤销所有应用的授权。
- `revokeGrantsTarget=firstParty` 仅撤销第一方应用的授权。
- 撤销授权后，此前为这些授权签发的不透明访问令牌和刷新令牌均会失效。

权限与作用域更新：

- 新增账户中心权限设置 `session`，可选值为 `off`、`readOnly` 和 `edit`。
- 新增用户作用域 `urn:logto:scope:sessions`，用于控制会话相关账户 API 的访问权限。

会话上下文：

- 现可在交互提交数据中记录用户 IP、User-Agent 和地理位置（GEO），并通过 `session.lastSubmission` 返回。

控制台支持：

- 用户详情页新增**活跃会话（Active sessions）**区域。
- 支持跳转至独立的会话详情页。
- 可在会话详情页中撤销会话。
- 撤销会话将移除登录会话并撤销关联的第一方应用授权，强制后续请求重新认证。

### 用户应用授权管理

本版本在账户 API 和管理 API 中新增应用授权管理端点。

账户 API：

- `GET /my-account/grants`：列出当前用户的活跃应用授权。
- `DELETE /my-account/grants/:grantId`：撤销当前用户的指定授权。

管理 API：

- `GET /users/:userId/grants`：列出指定用户的活跃应用授权。
- `DELETE /users/:userId/grants/:grantId`：撤销指定用户的指定授权。

授权列表接口支持可选的 `appType` 查询参数：

- `appType=firstParty`
- `appType=thirdParty`
- 省略 `appType` 时返回所有活跃授权

### 控制台中的已授权第三方应用

控制台的用户详情页现已新增**已授权第三方应用（Authorized third-party apps）**区域。

- 列出用户当前有效的第三方应用授权。
- 展示应用名称、应用 ID 及授权创建时间。
- 提供带确认弹窗的撤销操作。
- 撤销某个应用将移除该用户与该应用关联的所有活跃第三方授权。

### 应用级并发授权上限

本版本新增应用级并发授权上限控制。

核心服务与 Schema：

- 应用的 `customClientMetadata` 现支持可选的 `maxAllowedGrants` 字段。
- 新增 OIDC `authorization.success` 事件监听器，用于校验当前授权客户端和用户的并发授权数。
- 当活跃授权数超过配置上限时，自动撤销最早的授权。

控制台：

- 应用详情页新增**并发设备上限（Concurrent device limit）**区域。
- 开发者可为当前应用配置每名用户的最大并发活跃授权数量。

### 可配置的 OIDC 会话 TTL

本版本新增可配置的 OIDC 会话 TTL 支持。

核心服务：

- OIDC 提供方初始化时现会遵循 `logto-config` 中的 `oidc.session.ttl`。
- 当提供 `oidc.session.ttl` 时，将覆盖默认的会话 TTL。
- 新增管理 API：
  - `GET /api/configs/oidc/session`
  - `PATCH /api/configs/oidc/session`

Schema：

- `logto-config` 新增可选的 `oidc.session.ttl` 字段。
- 该值以秒为单位进行配置。
- 若未提供，默认值仍为 `14 days`。

自托管（OSS）部署说明：

- 修改配置后需重启服务实例，以便服务器加载更新后的 OIDC 配置。
- 如需在不重启的情况下自动应用 OIDC 配置更新，请启用中心 Redis 缓存。

### 控制台租户设置页与 OIDC 设置

控制台现已在 OSS 中开放租户级 OIDC 设置。

- 新增**租户 -> 设置**页面。
- 原有的**签名密钥（Signing keys）**页面已废弃并移除。
- 在**租户 -> 设置**下新增 **OIDC 设置**选项卡。
- 签名密钥配置已迁移至**设置 -> OIDC 设置**。
- 新增**会话最长存活时间（Session maximum time to live）**字段，以天为单位配置租户级会话 TTL。
- 控制台字段以天为单位输入和展示，底层 OIDC 会话 TTL 配置与 API 仍以秒为单位。

### 账户中心改进

本版本包含多项开箱即用账户中心的改进。

- 新增专用的 `/authenticator-app/replace` 路由，支持更换身份验证器应用。
- 在账户 API 中新增 PUT 端点，实现幂等的 TOTP 替换。
- 支持通过 `identifier` URL 参数预填标识符输入框。
- 支持通过 `ui_locales` URL 参数覆盖开箱即用账户中心的界面语言。

### 用于服务间委派的访问令牌交换

Logto 现已支持用于服务间委派场景的访问令牌交换。

- 标准 `subject_token_type` 值 `urn:ietf:params:oauth:token-type:access_token` 现已支持访问令牌交换。
- Logto 签发的不透明访问令牌和 JWT 访问令牌均可交换为面向不同受众的新访问令牌。
- 从而支持服务间委派场景。

令牌验证顺序：

1. 若令牌以 `sub_` 开头，则视作旧版模拟（impersonation）令牌。
2. 尝试通过 `oidc-provider` 将其作为不透明访问令牌查找。
3. 回退至使用签发方的 JWK 集进行 JWT 验证。

补充说明：

- 访问令牌不进行消耗追踪，因此同一令牌可多次用于交换。
- 新增 `urn:logto:token-type:impersonation_token` 类型，用于显式处理模拟令牌。

### 面向迁移的密码哈希导出

以下端点现已支持 `includePasswordHash` 查询参数：

- `GET /users`
- `GET /users/:userId`

当设为 `true` 时，响应将包含：

- `passwordDigest`
- `passwordAlgorithm`

该功能面向需要导出原始密码哈希的用户迁移场景。

### 本地化

- 登录体验新增捷克语支持。（感谢 @ppotaczek @leoshusar）

## 错误修复与稳定性

### MFA 验证的 Sentinel 防护

TOTP、WebAuthn 和备用码的 MFA 验证现均向 Sentinel 上报验证活动。

- 能够在 MFA 阶段更稳定地检测并拦截重复的 MFA 验证失败。
- 专用 MFA Sentinel 动作使 MFA 尝试与共享的主登录失败池相互隔离。
- 避免锁定状态在不同验证阶段或不同因素之间互相波及。

### OIDC 适配器查询优化

优化了 OIDC 适配器的 `findByUid` 和 `findByUserCode` 查询。

- 现使用字面量 JSONB 键，使预编译通用执行计划能够命中表达式索引。

### Postgres 启动容错

提升了 Postgres 部署环境下的启动稳定性。

- 遇到临时连接错误时，Logto 现会重试 Postgres 连接池初始化。

### 旧版密码导入兼容性

改进了旧版用户导入的兼容性。

- 旧版密码验证现支持带 `hex:` 前缀的 PBKDF2 盐值。

### 令牌交换性能

提升了令牌交换性能。

- 在查询层缓存最小化 OIDC 资源查找结果。
- 签发令牌时预先生成授权 ID，避免仅为创建授权而执行一次额外写入。

### 账户中心密码自动填充

优化了账户中心密码表单，提升了浏览器自动填充与密码管理器的兼容性。

### Twilio SMS 号码格式修复

修复 Twilio SMS 的 `To` 号码格式问题，将非 E.164 格式的号码规范化为带前导 `+`。

## 破坏性变更

### Connector Kit 清理

- 从 `@logto/connector-kit` 中移除了长期废弃的 `mockSmsVerificationCodeFileName` 导出。

### Mock 连接器文件路径变更

更新了 Mock 连接器用于存储已发送消息的文件路径：

- `/tmp/logto_mock_email_record.txt` -> `/tmp/logto/mock_email_record.txt`
- `/tmp/logto_mock_sms_record.txt` -> `/tmp/logto/mock_sms_record.txt`

这使 Mock 连接器文件的目录结构更加一致有序，也更便于在 Docker 环境中管理与挂载。

## 新贡献者

- @taka-guevara 首次贡献 (#8555)
- @synchrone 首次贡献 (#8504)
- @ppotaczek 和 @leoshusar 首次贡献 (#8526)

**完整 Changelog**：https://github.com/logto-io/logto/compare/v1.37.0...v1.38.0
