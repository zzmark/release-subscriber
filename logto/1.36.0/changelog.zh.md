![logto-changelog-2025-01](https://github.com/user-attachments/assets/97d81f2e-6369-40e8-9a3d-ea4cf5a9cb84)

## 更新亮点

- **通配符回调 URI**：在回调 URI 中支持通配符模式（`*`），适配预览部署等动态环境，让开发工作流更加顺畅。（感谢 [@Arochka](https://github.com/Arochka)！）
- **应用级令牌交换控制**：按应用粒度精细控制令牌交换授权类型，机器对机器（M2M）应用现已支持此功能。
- **SSO 信任未验证邮箱**：即使 `email_verified` 缺失或为 false，OIDC 社交连接器和企业 SSO 连接器现在也可以同步邮箱地址。

## 新功能与增强

### 回调 URI 中的通配符模式

在回调 URI 中新增对通配符模式（`*`）的支持，更好地适配预览部署等动态环境。感谢 [@Arochka](https://github.com/Arochka) 的贡献 ([#8094](https://github.com/logto-io/logto/pull/8094))。

规则（仅限 Web）：

- 允许在 http/https 回调 URI 的主机名（hostname）和/或路径名（pathname）中使用通配符
- 拒绝在协议方案（scheme）、端口、查询参数和哈希片段中使用通配符
- 主机名通配符模式必须至少包含一个点号，以避免匹配范围过于宽泛

### 应用级控制的令牌交换授权类型

- 在 `customClientMetadata` 中新增 `allowTokenExchange` 字段，用于控制应用是否可以发起令牌交换请求
- 机器对机器（M2M）应用现已支持令牌交换
- 所有新建应用默认禁用令牌交换；可在应用设置中按需启用
- 为保持向后兼容，现有的第一方传统 Web、原生和 SPA 应用将默认启用此项
- 不允许第三方应用使用令牌交换
- 在控制台中新增界面开关，并为公共客户端（SPA / 原生应用）提供风险提示

### OIDC 连接器信任未验证邮箱

- 在 OIDC 社交连接器配置中新增 `trustUnverifiedEmail`（默认为 `false`），允许在 `email_verified` 缺失或为 false 时同步邮箱
- 将该设置应用于核心 OIDC / Azure OIDC SSO 连接器，并在管理控制台中提供配置项

### 社交登录跳过必填标识符

为社交登录和注册流程新增 `skipRequiredIdentifiers` 选项。启用后，用户在社交登录和注册过程中可跳过必填标识符收集步骤。

此选项对 iOS 应用尤其有用——Apple App Store 审核指南要求“通过 Apple 登录”等社交登录方式不得强制收集社交身份提供方所提供信息之外的额外信息。

在 Logto 控制台中，该选项在“社交登录”区域显示为复选框“要求用户提供缺失的注册标识符”。

### 用户角色 API 改进

- POST `/users/:userId/roles` 现在返回 `{ roleIds: string[]; addedRoleIds: string[] }`，其中 `roleIds` 回显请求的 ID，`addedRoleIds` 仅包含本次新添加的 ID
- PUT `/users/:userId/roles` 现在返回 `{ roleIds: string[] }`，以确认最终分配的角色

### @logto/api SDK 增强

新增用于自定义令牌认证的 `createApiClient` 函数。通过该函数，你可以使用自定义的令牌获取逻辑创建类型安全的 API 客户端，适用于自定义认证流程等场景。

## 错误修复与稳定性

### Postgres 语句超时配置

支持禁用 Postgres `statement_timeout`，以兼容 PgBouncer / RDS Proxy：

- 设置 `DATABASE_STATEMENT_TIMEOUT=DISABLE_TIMEOUT` 以省略该启动参数

### 企业 SSO 错误码修复

修复企业 SSO 账户不存在时的错误码，改为使用专用错误码，而不再返回通用的社交账户错误。

### JIT 邮箱域名分页修复

移除 `GET /organizations/:id/jit/email-domains` 的默认分页，确保控制台的组织详情页能够返回全部 JIT 邮箱域名。

### 直接登录稳定性

避免在直接登录页面重复触发自动登录请求，防止某些场景下出现异常行为。

### 控制台审计日志修复

- 从控制台审计日志筛选菜单中移除已废弃的交互日志事件
- 修复下拉筛选事件键拼写错误，解决多个事件筛选结果为空的问题
