<img width="2120" height="1192" alt="logto-changelog-2026-december" src="https://github.com/user-attachments/assets/6a75dd0a-f041-4b7e-916e-6974cbdfb71a" />

## 亮点

- **显式登记电子邮件和短信 MFA。** 用户可分别登记这两类因子，并在账户中心管理。
- **注册前 Action。** 在 Logto 创建账户前运行自定义检查，包括用户首次通过社交登录或企业 SSO 注册时。
- **可靠的 Webhook 投递。** Logto 重启后会保留待投递的请求，重试最长持续 24 小时。可手动重投永久失败的请求。
- **Friendly Captcha v2。** 通过工作量证明防御机器人，无需用户解答视觉谜题。符合条件的 Friendly Captcha 套餐可选用欧盟端点。
- **Passkey 和 MFA 迁移。** 可导出 WebAuthn 凭据以完成同域迁移，并在用户登录时迁移现有 MFA 因子。
- **审计日志管理。** 通过管理 API 使用游标分页读取日志，并分批清除旧日志。

> [!IMPORTANT]
> 启动新版本前，先使用 v1.47.0 CLI 执行数据库变更。大型数据库的数据回填需要预留更多时间。[OSS 升级指南](https://docs.logto.io/logto-oss/upgrading-oss-version)
>
> 如果使用企业 SSO、SAML 应用，或在第三方应用中使用组织权限，请在升级前查看[集成变更](#integration-changes)。

## 新功能与改进

### 电子邮件和短信 MFA 登记

- 将 `mfa.verificationCodeEnrollment` 设置为 `Explicit`（或在 **控制台 > 多因素认证**的**电子邮件／短信两步验证**下选择**仅已设置的用户**），用户登记后，相应电子邮件地址或电话号码才会计为 MFA 因子。新租户默认使用 `Explicit`。现有租户维持 `Implicit` 登记（**所有已验证电子邮件地址或电话号码的用户**），直到切换设置。
- 租户允许用户在账户中心编辑 MFA 时，用户可以添加或移除电子邮件和短信 MFA。登记前须在登录体验中启用相应因子。管理员可以在控制台查看和移除已登记因子，也可通过管理 API 添加或移除这些因子。API 因子列表和自定义 JWT `user.mfaVerificationFactors` 会包含已登记的电子邮件和电话号码因子。
- 关闭 **控制台 > 多因素认证 > 策略**中的**建议添加另一种 MFA 因子**，或将 `mfa.skipAdditionalBindingSuggestion` 设置为 `true`，即可在用户唯一的因子同时用作登录方式时隐藏可选提示。

### 注册前 Action

- 在控制台的 **Actions** 页面配置 `action.preRegister`，或使用 `/api/configs/actions/action.preRegister` 配置。该 Action 在通过体验 API 注册时运行，包括首次通过社交登录或 SSO 注册，以及使用一次性令牌注册。拒绝注册时返回 `action.registration_denied`（422），并可向用户显示消息。脚本报错或超时时，默认的 `block` 策略会阻止注册，`allow` 策略则允许继续。

### Webhook 投递与重投

- Logto 重启后仍会保留待投递的 Webhook 请求。对网络故障以及 HTTP `408`、`429` 和 `5xx` 响应等暂时性故障，重试最长持续 24 小时。此策略取代原先控制事件投递的 `config.retries`。
- 在控制台中打开 Webhook 的**最近请求（48 小时）**标签页，对永久失败的投递选择**重新投递**。也可调用 `POST /api/hooks/{id}/recent-logs/{logId}/redeliver`。使用负载中的 `deliveryId` 对重试和重投请求去重。手动重投会根据已保存的日志重建负载，并保留已有的脱敏处理。

### Friendly Captcha v2

- 在 **控制台 > 安全 > CAPTCHA** 中选择 **Friendly Captcha**，或通过 `PUT /api/captcha-provider` 设置 `type: "FriendlyCaptcha"`。Advanced 和 Enterprise 套餐可通过 `apiEndpoint: "eu"` 为组件及验证选用欧盟端点。

### Passkey 和 MFA 迁移

- 首个因子验证后的 Action 可返回 `mfaVerifications`，以迁移 TOTP、备用码和 WebAuthn。Logto 可在同一次登录中验证迁移后的因子。系统会跳过相同的因子，并在发生冲突时停止迁移。
- 调用 `GET /api/users/{userId}/mfa-verifications?includeWebAuthnCredentials=true`，可导出已保存的凭据 ID、公钥、签名计数器、传输方式和 RP ID，用于同域 Passkey 迁移。带有 `logto-read-only-access: true` 请求头时也可导出。

### 审计日志管理

- 使用 `GET /api/logs?pagination=cursor` 并传入不晚于当前时间的 `end_time` 读取审计日志。将 `Next-Cursor` 响应头的值作为下一次请求的 `cursor` 参数继续读取。每页默认 500 条，最多 1,000 条。按用户、应用或日志键筛选时，使用页码分页。
- `DELETE /api/logs` 可清除日志，包括 Webhook 投递日志。必填的 `end_time` 不得晚于当前时间，可选的 `start_time` 使用 Unix 毫秒时间戳。两个边界均含端点。响应返回 `hasMore`，供客户端分批继续清除。每批默认 1,000 条，最多 10,000 条。

### 动态应用与 OIDC

- 启用动态应用的租户可为客户端 ID 元数据文档（CIMD）客户端设置 1 至 180 天的刷新令牌有效期。设置适用于新发放的刷新令牌，轮换时保留原到期时间。若客户端此前会在轮换时延长有效期，其用户须在有效期结束后重新登录。自托管实例须具备出站 SSRF 防护才能启用动态应用。[动态应用配置](https://docs.logto.io/integrate-logto/third-party-applications/dynamic-apps)
- OIDC 错误无法返回给应用时，浏览器会收到本地化的登录错误页面。开发者可展开**错误详情**，API 客户端仍收到 JSON。CIMD 客户端也可留空可选的展示 URL。

### 管理 API 和控制台

- 一次性令牌上下文支持按组织分配角色。创建令牌时，Logto 会拒绝不存在的组织 ID。`GET /api/organizations/{id}/users` 除 `organizationRoleId` 和 `q` 外，还接受用于筛选租户级用户角色的 `roleId`。[#9981](https://github.com/logto-io/logto/pull/9981)
- `GET /api/resources` 支持按资源 ID、名称、标识符或作用域名称搜索。用 `hasScopes` 和 `excludeRoleId` 进一步缩小结果范围。控制台的角色权限选择器现在由服务器执行搜索和分页。
- 创建邀请时可能返回 `organization.expires_at_in_future` 或 `organization.invitee_already_member`。更新邀请状态时可能返回 `organization.invitation_status_not_changeable`、`organization.accepted_user_id_required` 或 `organization.accepted_user_email_mismatch`。如果集成代码在这些场景匹配 `request.invalid_input`，请更新判断条件。HTTP 状态码不变。[#9353](https://github.com/logto-io/logto/pull/9353)
- 配置好文件存储后，可在用户管理中拖放上传头像。SAML 连接器设置现在会显示上传相关的保存错误，并允许管理员移除已上传的元数据和证书。

### 连接器

- 新增 **kwtSMS** 连接器，可在科威特和海湾合作委员会（GCC）地区发送短信验证码。[#10042](https://github.com/logto-io/logto/pull/10042)
- Amazon、钉钉网页端、Facebook、飞书网页端、Naver、企业微信及 SAML 社交连接器新增可选的 `disableEmailSync` 设置。
- SAML 和 Microsoft Entra ID (SAML) 企业 SSO 连接器也提供**禁用电子邮件同步**。启用后，首次登录时 Logto 不会保存断言中的电子邮件地址，也不会按该地址关联账户。启用前请确认 IdP 会发送持久化 NameID，或其他映射到 `id` 的稳定标识符。[#10144](https://github.com/logto-io/logto/pull/10144)
- 阿里云邮件推送和 MailJunky 的本地化邮件模板现在会应用 `replyTo`，AWS SES 和 SendGrid 则会应用 `sendFrom` 和 `replyTo`。[#10041](https://github.com/logto-io/logto/pull/10041)、[#10120](https://github.com/logto-io/logto/pull/10120)、[#9975](https://github.com/logto-io/logto/pull/9975)、[#9942](https://github.com/logto-io/logto/pull/9942)
- SMTP 连接器现在只使用已声明的选项。请检查依赖额外 Nodemailer 选项的自定义配置。[SMTP 连接器 Changelog](https://github.com/logto-io/logto/blob/v1.47.0/packages/connectors/connector-smtp/CHANGELOG.md#157)

## 安全加固

### 集成变更 {#integration-changes}

- **企业 SSO 账户关联。** 检查每个连接器的**企业电子邮件域名**是否包含其服务的全部域名。首次登录时，只有使用所列域名的电子邮件地址才能关联现有账户。已与某连接器关联的 SAML 身份必须通过该连接器登录。
- **SAML 断言。** 数组类型的 Claim 现在为每个元素生成一个 `AttributeValue`。请更新预期收到单个 JSON 数组字符串的服务提供方。对象元素分别进行 JSON 编码，空数组生成不含值的属性。
- **第三方应用与动态应用权限。** 请求带有组织权限的 API 访问令牌时传入 `organization_id`。请求个人权限时省略该参数。按组织授权时使用该组织的角色。对已注册的第三方应用，组织令牌仅授予用户在该组织拥有、应用当前启用且用户已同意的作用域。

### 其他安全修复

- **强制 MFA。** 在账户中心关闭两步验证时，无法再覆盖管理员或组织的 MFA 要求。现有登录豁免仍然有效。要求 MFA 的组织所发放的组织令牌现在会认定符合条件的电子邮件和短信因子，并要求至少使用登录体验中已启用的因子。账户 API 通过 `GET /api/my-account/mfa-settings` 提供 `required`。已弃用的 `UserControlled` 策略会归一为 `PromptAtSignInAndSignUp`。
- **账户关联和撤销。** 通过某个已关联社交提供方的其他账户登录时，若电子邮件地址或电话号码匹配现有用户，可能返回 `user.social_provider_already_linked`。请使用已关联账户登录，或先解除关联再更换。撤销第一方会话现在也会撤销账户中心和预览客户端的授权及令牌。删除账户会撤销授权，解除停用会清除先前的会话。
- **令牌作用域和预览应用。** 交换授权码和设备码时，仅发放 API 资源仍保留的作用域。内置设备预览客户端仅可使用基础 OIDC 作用域，并要求用户同意授权。管理租户限制使用内置演示客户端。
- **验证与请求校验。** 每次尝试输入验证码均计入上限，正确验证码最多接受一次。Google One Tap 的 CSRF 令牌验证现在使用恒定时间比较。Logto 对 SAML 认证请求、OIDC JWKS 响应和 sector identifier 响应实施大小限制。管理 API 遇到格式错误的电子邮件地址、含 NUL 的输入或不是有效 URI 的新 API 资源标识符时返回 HTTP 400。旧版交互 API 将用户资料中的电子邮件地址限制为 128 个字符。
- **旧版凭据。** 已存储的密码摘要超出新的计算成本上限时，用户须重置密码。旧版 SHA-crypt 密码验证最多接受 1,024 个 UTF-8 字节。既有主电子邮件地址未通过新校验时，请先替换或移除，再用其登录或在控制台保存该用户。[Core Changelog](https://github.com/logto-io/logto/blob/v1.47.0/packages/core/CHANGELOG.md#1470)
- **审计日志和控制台。** 审计日志会对 SAML 回调断言和 MFA 备用码脱敏。日志 API 响应中先前记录的备用码也会脱敏。登录日志记录 `mfaVerificationReason`。Action 日志记录被拒绝的结果，但不记录敏感值。控制台现在默认遮蔽更多内置连接器的凭据字段，并使用 `Cross-Origin-Opener-Policy: same-origin-allow-popups`。

## 错误修复与稳定性

- 修复 CAPTCHA 加载器使用旧版浏览器不支持的语法而导致登录失败的问题。屏幕阅读器会朗读图标按钮和输入框标签，密码可见性开关和国家区号选择器支持键盘操作。[#10063](https://github.com/logto-io/logto/pull/10063)
- 修复退出登录确认框重叠、删除账户后使用过期 Cookie 登录，以及连接器身份目标包含特殊字符时出现的问题。
- 修复控制台保存时未保留百分号编码的重定向 URI、退出后的重定向 URI 和 CORS 来源的问题。加快这些 URI、CORS 来源以及电子邮件允许名单和阻止名单的通配符匹配。[#9717](https://github.com/logto-io/logto/pull/9717)
- 使用索引加快电子邮件和用户名登录、会话与授权操作以及日志查询。升级时的数据回填会更新受影响用户记录的 `updated_at`。
- 修复 Redis 中断后的连接恢复，Logto 会持续重试，在缓存重新可达时恢复连接。对于禁用 ACL 的 S3 存储桶，请在文件存储提供方配置中设置 `isPublic: false`。
- `@logto/core-kit` 现在可识别带方括号的 IPv6 环回 URL，并在密码超出配置的最大长度时提前终止密码策略检查。`@logto/connector-kit` 现在将 `ky` 作为运行时依赖提供。[#10114](https://github.com/logto-io/logto/pull/10114)
- 官方 Docker 镜像现在会清理开发依赖和工作区内嵌套的 `node_modules`，将镜像体积从约 2.0 GB 缩小到 0.8 GB。

## 自托管和 OSS 说明

- 已授权的部署现在会在本地评估使用量，超出套餐限制时在控制台显示提示。刷新许可证默认会提交汇总的使用量计数。如需退出报告，请在每个 Core 实例设置 `SELF_HOSTED_LICENSE_USAGE_REPORTING_DISABLED=1`。

## 新贡献者

- [@aliamanatali](https://github.com/aliamanatali) 在 [#10020](https://github.com/logto-io/logto/pull/10020) 中添加了控制台的跨源窗口打开者策略。
- [@AryaKesharwani](https://github.com/AryaKesharwani) 在 [#9970](https://github.com/logto-io/logto/pull/9970) 和 [#9989](https://github.com/logto-io/logto/pull/9989) 中收紧了管理 API 的输入校验。
- [@boxlinknet](https://github.com/boxlinknet) 在 [#10042](https://github.com/logto-io/logto/pull/10042) 中添加了 kwtSMS 连接器。
- [@NikolajZilcov](https://github.com/NikolajZilcov) 在 [#10009](https://github.com/logto-io/logto/pull/10009) 中更新了贡献指南的前置要求。
- [@officialasishkumar](https://github.com/officialasishkumar) 在 [#9981](https://github.com/logto-io/logto/pull/9981) 中为一次性令牌加入按组织分配角色的支持。
- [@ofri-peretz](https://github.com/ofri-peretz) 在 [#10113](https://github.com/logto-io/logto/pull/10113) 和 [#10130](https://github.com/logto-io/logto/pull/10130) 中加固了 Google One Tap 的 CSRF 令牌比较，并添加了 Node 安全 lint 检查。
- [@pcbeingused33](https://github.com/pcbeingused33) 修复了本地化邮件模板的处理逻辑，并在 [#9942](https://github.com/logto-io/logto/pull/9942) 中率先修复 SendGrid。
- [@pvarshh](https://github.com/pvarshh) 在 [#9717](https://github.com/logto-io/logto/pull/9717) 中修复了重定向 URI 的保留问题。
- [@rhyumiranda](https://github.com/rhyumiranda) 在 [#10063](https://github.com/logto-io/logto/pull/10063) 中改进了登录无障碍支持。
- [@Vivek1898](https://github.com/Vivek1898) 在 [#9960](https://github.com/logto-io/logto/pull/9960) 中修复了多值 SAML 属性映射。

[完整 Changelog](https://github.com/logto-io/logto/compare/v1.46.0...v1.47.0)
