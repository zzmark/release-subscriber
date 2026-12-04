<img width="4240" height="2384" alt="logto-changelog-2026-04" src="https://github.com/user-attachments/assets/0df96833-fdf4-4644-9931-11a5db796d06" />

## 更新亮点

- **私钥轮换宽限期**：Logto 现已支持在轮换私有签名密钥时设置宽限期，帮助客户端在无停机的情况下刷新缓存的 JWKS。
- **自定义 JWT 脚本错误处理**：访问令牌和客户端凭据的 JWT 自定义脚本现支持在执行失败时阻止令牌签发。
- **账户中心安全页面**：最终用户现可在账户中心管理社交账户关联、MFA 和账户删除。
- **WhatsApp 连接器**：新增基于 Meta Cloud API 的 WhatsApp 短信连接器。
- **安全与兼容性修复**：统一忘记密码验证的错误响应以降低账户枚举风险，并提升应用内浏览器中社交登录与 SSO 重定向的可靠性。

## 新功能与增强

### 私钥轮换宽限期

Logto 现已支持在私有签名密钥轮换过程中启用宽限期。

可通过以下方式进行配置：

- `PRIVATE_KEY_ROTATION_GRACE_PERIOD` 环境变量。
- `--gracePeriod` CLI 选项。

在宽限期内：

- 新生成的签名密钥标记为 **Next**。
- 现有签名密钥继续作为 **Current** 保持生效。
- 客户端有充足时间在新密钥生效前刷新缓存的 JWKS。

宽限期结束后：

- 新的私有签名密钥切换为 **Current**。
- 旧的签名密钥标记为 **Previous**。

这提供了更平滑的密钥轮换流程，有助于避免因 JWKS 缓存过期而导致的认证失败。

文档：<https://docs.logto.io/logto-oss/using-cli/rotate-signing-keys>

### 自定义 JWT 脚本错误处理

Logto 现支持为访问令牌和客户端凭据流程中的自定义 JWT 脚本配置错误处理策略。

包含以下变更：

- 自定义 JWT 脚本现可在执行失败时阻止令牌签发。
- 保留 `api.denyAccess()` 对应的 `access_denied` 响应。
- 阻断模式下的其他脚本失败将返回本地化的 `invalid_request` 响应。
- 控制台新增专门的**错误处理（Error handling）**选项卡，用于配置该行为。
- 新创建的脚本默认启用 `blockIssuanceOnError`。
- 尚未保存该配置项的现有脚本保持原有的禁用行为。
- 同步更新了相关的控制台引导说明、文案、Schema 及集成测试覆盖。

这让开发者能够根据自身安全要求，自主选择令牌自定义失败时采用默认放行（fail-open）还是默认拒绝（fail-closed）策略。

### 账户中心安全页面

本版本为开箱即用的账户中心新增了安全页面。

最终用户现可通过 `/account/security` 管理账户安全，包括：

- 社交账户关联与解绑。
- MFA 两步验证。
- 账户删除。

控制台支持：

- 登录体验的账户中心设置现已开放删除账户 URL 字段。
- 控制台新增账户中心与社交预置 UI 入口展示。

### 基于 Meta Cloud API 的 WhatsApp 连接器

新增基于 Meta Cloud API 发送消息的 WhatsApp 连接器。

该连接器支持通过官方 Meta Cloud API 集成实现基于 WhatsApp 的短信与验证码投递场景。

### 组织分配 API 响应体

组织用户和角色分配 API 现已返回响应体。

更新的端点：

- `POST /organizations/:id/users` 现返回 `{ userIds: string[] }`，回显请求中传入的用户 ID。
- `POST /organizations/:id/users/:userId/roles` 现返回 `{ organizationRoleIds: string[] }`，包含最终分配给用户的去重角色 ID（包括由角色名称解析得到的 ID）。

### 控制台主题令牌更新

控制台主题现已为浅色和深色模式补全缺失的 `--color-overlay-primary-subtle` 主题令牌。

## 错误修复与稳定性

### 忘记密码验证防枚举保护

忘记密码验证现统一返回 `verification_code.code_mismatch` 错误。

这防止该流程通过不同的错误响应暴露某个邮箱或手机号是否已注册。

### 应用内浏览器中的社交登录与 SSO 重定向

提升了 Instagram、Facebook 和 LINE 等应用内浏览器中社交登录与 SSO 重定向的可靠性。

部分应用内浏览器会在新 WebView 中打开 OAuth 身份提供方页面，可能导致重定向返回后 `sessionStorage` 丢失。

本版本新增了 `localStorage` 回退机制：

- 重定向状态仍存储在 `sessionStorage` 中。
- 同时在 `localStorage` 中保存一份回退重定向上下文包。
- 回调时，若 `sessionStorage` 缺失，Logto 会从 `localStorage` 中恢复状态。
- 回退条目在读取时即被消费，并在 10 分钟后自动清理。
- 若两处存储均为空，用户将看到错误提示弹窗（toast）。

### 验证码连接器请求 IP

修复了发送验证码时未将请求 IP 传递给连接器的问题。

这使得连接器在投递验证码时能够接收到正确的请求上下文。

## 贡献者

感谢为本版本做出贡献的所有成员：

- @konlanx (#8626)
- @makisekuris (#8616)
- @MrMardel (#8458)
