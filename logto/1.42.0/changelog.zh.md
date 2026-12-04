<img width="4240" height="2384" alt="logto-changelog-2026" src="https://github.com/user-attachments/assets/d1886510-f18d-4144-b3a2-6852eb88d84c" />

## 更新亮点

- **自定义域名验证文件**：直接通过已生效的自定义域名提供小型文本或 JSON 验证文件，需通过文件验证域名所有权的第三方服务不再需要额外托管主机。
- **邮箱访问规则**：新增邮箱允许列表以及地址和域名通配符模式，让租户能够精细控制允许注册或关联的邮箱。
- **密码重置 Magic Link**：密码重置落地页现已支持验证一次性令牌 Magic Link。
- **OIDC 提供方升级至 node-oidc-provider v9**：撤销不透明访问令牌现会同步撤销整个授权，同时新增 RFC 8414 授权服务器元数据端点。
- **出站请求加固**：OIDC 提供方 SSRF 防护现已默认启用——需要访问私有网络中依赖方的自托管部署必须显式选择关闭。

## 新功能与增强

### 自定义域名验证文件

管理员现可在“控制台 -> 租户设置 -> 域名”中为已生效的自定义域名附加小型验证文件，无需 Logto 为各服务提供方单独建模。

每个文件满足以下规范：

- 路径为根目录下带扩展名的文件名（例如 `/verify.txt`）或位于 `/.well-known/` 下的路径。
- 内容类型为 `text/plain` 或 `application/json`，保存时会校验 JSON 内容合法性。
- 文件内容大小上限为 16 KB。

每个域名最多可配置 10 个文件，且路径必须唯一。Logto 对精确匹配的 `GET` 和 `HEAD` 请求按配置的内容类型返回响应并实施响应安全加固；若同一路径存在既有 Logto 路由，Logto 路由始终优先。控制台界面已完成所有受支持语言的本地化。

### 邮箱访问规则：允许列表与通配符模式

邮箱阻止列表策略已扩展为更完整的邮箱访问规则。

- **自定义邮箱允许列表**：支持配置由邮箱地址、域名或通配符模式组成的允许列表。设置后，无论是邮箱注册还是账户邮箱更新，仅匹配允许列表的邮箱才可完成新注册或新关联。
- **通配符模式**：允许列表和阻止列表除精确地址（`bar@example.com`）与域名（`@example.com`）外，现均支持邮箱地址和域名通配符模式，例如 `foo*@example.com`、`*@example.com` 和 `@*.example.com`。
- **冲突警告**：当允许列表条目同时命中阻止规则、禁用邮箱子地址时允许列表条目包含加号，或组合规则会导致所有新邮箱都被拦截时，控制台会给出警告提示。

两项功能均在“控制台 -> 安全 -> 邮箱阻止列表”中配置。匹配与校验逻辑现已通过 `@logto/core-kit` 中的可复用工具函数共享。

### 密码重置 Magic Link

登录体验应用现除验证码外，还支持直接在密码重置落地页验证一次性令牌 Magic Link 以完成密码重置流程。

### `Grant.LimitExceeded` Webhook 事件

当应用超出最大并发授权上限并驱逐 OIDC 授权时，Logto 现会触发 `Grant.LimitExceeded` Webhook 事件，可像其他事件一样在控制台 Webhook 设置中选择订阅。

事件载荷包含 `userId`、`applicationId`、`revokedGrantIds`、`maxAllowedGrants` 和 `preRevocationActiveGrantCount`。投递采用即发即弃（fire-and-forget）方式：投递失败会记录为 `TriggerHook.Grant.LimitExceeded` 审计日志条目，绝不阻塞认证响应。

### OIDC 提供方升级至 node-oidc-provider v9

**安全性**

- 撤销不透明访问令牌现会同步撤销同一授权下的所有令牌，包括刷新令牌。在 v8 中，刷新令牌在访问令牌被撤销后仍可继续使用并请求新的访问令牌。

**更新内容**

- 令牌撤销端点现会以 `unsupported_token_type` 拒绝 JWT 访问令牌，而不再像 v8 那样在未实际撤销任何内容的情况下返回成功响应。
- 新增 RFC 8414 授权服务器元数据端点（`/oidc/.well-known/oauth-authorization-server`）。
- 移除令牌端点签发的 ID 令牌中冗余的 `at_hash` 声明。
- ID 令牌不再包含可选的 `typ: "JWT"` 请求头。OpenID Connect 规范已将 ID 令牌定义为 JWT，并不要求客户端校验该头字段。

**自定义 ID 令牌验证需要执行的操作**

如果使用官方 Logto SDK，则无需任何操作。如果你的集成自行执行了自定义 ID 令牌验证：

- 若验证逻辑要求令牌端点返回的 ID 令牌必须包含 `at_hash` 声明，请更新逻辑以允许该声明缺省。
- 若验证逻辑要求必须包含 `typ: "JWT"` 请求头，请更新逻辑以允许该头字段缺省。

### HTTP 框架升级至 Koa 3

Logto 现已运行于 Koa 3——该活跃维护版本线会优先获得 Koa 的安全修复。预期不会带来任何行为变更：所有端点、OIDC 流程和 API 响应均与此前完全一致。

## 错误修复与稳定性

### 安全与 API 加固

- 管理 API 不再暴露内部应用密钥。
- 公开的登录体验响应不再返回邮箱阻止列表策略。
- 通过账户 API 获取已存储的第三方提供方访问令牌现要求具备 `identities` 用户作用域，与其他社交和企业 SSO 身份端点保持一致。
- 账户 API 不再向被阻止的邮箱地址发送验证码。
- 邮箱和邮箱域名校验现要求完整匹配，并执行更严格的域名标签检查。

### 登录体验与账户中心

- 当社交或 SSO 注册流程被邮箱访问规则拒绝时，用户确认错误后现会返回 Logto 登录页面，而不再跳回外部身份提供方。
- 用户通过账户 API 绑定验证因素后，现会自动启用 MFA。

### 数据完整性与存储

- 创建新的邮件或短信连接器时，插入新记录与清理旧连接器现于同一数据库事务中执行，避免此前两条语句间发生崩溃导致残留重复连接器的问题。
- Redis 集群凭据现会进行 URL 百分号解码，因此用户名或密码包含 URL 保留字符时也可正常连接。
- 使用 `rediss` 协议的 Redis 集群连接现已正确启用 TLS。

## 连接器

- **jose v6**：Apple、Google、OAuth 和 OIDC 连接器现已升级使用基于 Web Crypto API（替代 Node.js crypto 模块）的 jose 6。令牌签名与 ID 令牌验证行为与此前保持一致。
- **GitLab**：移除未使用的 `jose` 依赖，安装该连接器时不再拉取从未导入的包。
- **阿里云短信**：香港手机号码现按海外号码处理。
- **阿里云短信认证服务（MAS）**：签名改为自由文本输入而非下拉菜单，避免阿里云再次调整签名时导致配置失效。

## 自托管与 OSS 说明

- **需要操作 — OIDC 提供方 SSRF 防护**：出站请求安全性已加强，SSRF 防护现已默认启用。需要访问私有网络中受信任依赖方端点的自托管部署，必须在启动 Logto 前设置 `OIDC_PROVIDER_SSRF_PROTECTION_DISABLED=true`；否则请保持该变量未设置。
- **需要数据库迁移**：本版本包含数据库结构变更（自定义域名验证文件以及内部索引和表）。升级后、启动新版本之前，请运行数据库变更命令（在 `@logto/cli`/core 镜像中执行 `npm run alteration deploy`，或执行 `logto db alteration deploy`）。参见[升级指南](https://docs.logto.io/logto-oss/upgrading-oss-version)。
- **自定义 ID 令牌验证**：关于 `at_hash` 和 `typ` 请求头的变更，请参见上方的 node-oidc-provider v9 章节。

## 贡献者

衷心感谢以下社区成员，他们的工作已随本版本发布：

- [@Kathircpe](https://github.com/Kathircpe) - `Grant.LimitExceeded` Webhook 事件 ([#9230](https://github.com/logto-io/logto/pull/9230)) 以及事务性无密码连接器替换 ([#9277](https://github.com/logto-io/logto/pull/9277))
- [@d4nyll](https://github.com/d4nyll) - Redis 集群凭据解码 ([#9145](https://github.com/logto-io/logto/pull/9145)) 以及 `rediss` TLS 修复 ([#9144](https://github.com/logto-io/logto/pull/9144))
- [@sjh9714](https://github.com/sjh9714) - 阿里云短信香港号码处理 ([#9111](https://github.com/logto-io/logto/pull/9111))
- [@CertStone](https://github.com/CertStone) - 阿里云短信认证（MAS）自由文本签名 ([#9228](https://github.com/logto-io/logto/pull/9228))

完整的变更列表请参见[完整 Changelog](https://github.com/logto-io/logto/blob/master/packages/core/CHANGELOG.md)。
