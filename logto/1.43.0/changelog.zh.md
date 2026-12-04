<img width="2120" height="1192" alt="logto-changelog-2026" src="https://github.com/user-attachments/assets/8c173344-814c-4220-99ce-250e6b537db6" />

登录体验现已支持 `es-MX`（墨西哥西班牙语）。

对于语言为墨西哥西班牙语的用户，手机号输入框默认选中墨西哥国家/地区区号（`+52`）。本版本同时修复了西班牙语区域设置中的列表格式化占位符以及剩余未翻译的 MFA 文案。

## 安全加固

### Webhook 与企业 SSO 的 SSRF 防护

通过管理 API 配置的出站请求在解析到回环地址、私有网络地址、链路本地地址、云元数据地址或其他特殊用途地址时，现均会被拦截。

防护范围现涵盖：

- Webhook 投递，包括 `POST /api/hooks/:id/test`。
- OIDC 企业 SSO 的发现文档、令牌和用户信息请求。
- SAML 身份提供方元数据获取。
- 上述请求产生的每一次重定向跳转。

DNS 主机名会在建立连接时接受校验，因此解析到受保护地址的域名会与字面 IP 地址一样被拒绝。

### 令牌交换验证

除要求主体令牌来自第一方应用外，Logto 现还会验证作为 `access_token` 主体提交的 JWT 是否确实是一张访问令牌。

该 JWT 必须包含：

- RFC 9068 `at+jwt` 类型头。
- `client_id` 声明。

租户签发的 OIDC ID 令牌和其他 JWT 不能再冒充访问令牌使用。无效的主体令牌将以 `invalid_grant` 被拒绝。

### 第三方应用的账户 API 限制

第三方应用不能再通过账户 API 或验证 API 修改账户数据。此类请求现返回：

```text
403 auth.third_party_application_forbidden
```

第一方应用（包括账户中心和控制台）不受影响。

对于无法解析的客户端标识符，该检查采用默认拒绝（fail-closed）策略，包括访问令牌仍处于有效期的已删除应用，以及标识符为元数据 URL 的 CIMD 客户端。

没有任何读取路由新增直接守卫；不过，以下读取端点依赖通过受保护路由创建的验证记录，因此第三方应用也无法再访问：

- `GET /api/my-account/grants`
- `GET /api/my-account/sessions`
- `GET /api/my-account/mfa-verifications/backup-codes`

### 已暂停用户无法获取新令牌

令牌签发与用户信息端点现会以 `invalid_grant` 拒绝已暂停用户，与已删除用户的既有行为保持一致。

此限制覆盖刷新令牌、授权码、设备码及令牌交换全流程，即便此前的令牌或会话撤销未能完全成功也会生效。

### 重新校验第三方应用作用域

从第三方应用的授权同意配置中移除某个用户作用域后，现会同时影响既有授权与新的授权请求。

- 刷新令牌交换会剔除不再配置的作用域。
- 复用既有授权的授权请求会在适用时以 `invalid_scope` 失败。
- 移除组织作用域后，组织令牌请求会以 `insufficient_scope` 失败。
- 在授权同意页面打开期间被移除的作用域，提交同意时不会再被授予。

### 标识符锁定使用归一化标识符

Sentinel 锁定计数器现使用与账户查询相同的归一化标识符形式：

- 邮箱地址转换为小写。
- 手机号执行规范化处理。
- 仅当租户的用户名策略不区分大小写时，才会对用户名执行大小写折叠。

这可防止同一标识符的不同拼写形式各自占用独立的尝试计数桶，从而削弱 `maxAttempts` 限制。

手动解锁也会同步清除指向同一账户的等价拼写锁定记录。升级后，先前以非规范拼写记录的既有锁定可能提前解除，但不会导致任何用户面临比此前更严格的锁定。

### 重定向校验

- 社交落地页的 `redirect_to` 值必须使用 `http` 或 `https` 协议。
- 原生回调链接必须使用自定义应用 Scheme。
- 在浏览器将控制权交还原生应用前，会再次校验已存储的回调链接。
- 移除未使用的 Experience Springboard 路由，消除不受信任的重定向攻击面。

## 错误修复与稳定性

### 认证与授权

- 撤销用户的第三方应用授权现仅使该应用的令牌失效，用户的浏览器 SSO 会话保持活跃。
- 椭圆曲线签名密钥现会按其曲线正确声明对应算法：P-256 使用 `ES256`，P-384 使用 `ES384`，P-521 使用 `ES512`。
- 从 Passkey 登录切换至验证码登录时，不再阻止用户完成 CAPTCHA 验证。
- OIDC `invalid_scope` 和 `insufficient_scope` 错误消息现会显示被拒绝的具体作用域，不再显示原始的 `{{error_description}}` 或 `{{scope}}` 占位符。

### 登录体验与本地化

- Safari 及其他密码管理器现可在设置密码和重置密码页面使用正确的账户标识符建议并保存强密码。
- 现可正确解析包含空白字符的 `Accept-Language` 质量值（例如 `en; q=0.7`）；无效质量值会安全回退，不再产生 `NaN`。
- Gmail 自定义允许列表与阻止列表匹配现将 `gmail.com` 与 `googlemail.com` 视为等价，并忽略本地部分中的点号。
- 控制台现为自定义邮箱规则提供更清晰的示例、说明和更简洁的占位提示。

### 账户中心与管理 API

- 保存账户中心或注册设置时，现会自动移除对已删除自定义资料字段的引用，不再返回 `custom_profile_fields.entity_not_exists_with_names`。
- 即使权限控制设为关闭，已删除字段在控制台中仍可移除。
- 管理 API 的关系端点现接受空的作用域或角色数组作为无操作（no-op），不再返回 500 错误，涵盖如下端点：
  - `POST /applications/:applicationId/user-consent-scopes`
  - `POST /organizations/:id/users/:userId/roles`
- 日期校验现对完整输入进行匹配，拒绝有效日期后附带多余尾随字符的输入。

### Webhook 投递

当目标端点返回 HTTP 5xx 响应时，Webhook POST 请求现最多重试三次，与文档约定的投递契约保持一致。

由于重试可能导致同一事件被投递多次，Webhook 接收端应以幂等方式处理事件。

## 连接器

### Microsoft Azure AD

Microsoft Azure AD 连接器现支持 `disableEmailSync` 选项。

默认情况下，连接器仍会将 Microsoft Graph 的 `mail` 属性同步到 Logto 用户资料。启用该选项后，连接器仅认证用户而不同步该邮箱地址，与 Azure OIDC 企业 SSO 已有的控制项保持一致。

## 自托管与 OSS 说明

- **需要操作 — 出站请求防护**：如果 Webhook 或企业 SSO 连接器确实需要访问私有网络中的服务，请在升级前将所需 IP 地址或 CIDR 网段加入 `SSRF_ALLOWED_ADDRESSES`：

  ```text
  SSRF_ALLOWED_ADDRESSES=10.0.0.0/8,127.0.0.1
  ```

  仅对必要目标设置允许列表比全局关闭防护更安全。

- **动态应用兼容性**：配置 `SSRF_ALLOWED_ADDRESSES` 会禁用 CIMD，防止未经认证的动态客户端借助允许列表访问私网服务。设置 `SSRF_PROTECTION_DISABLED=true` 同样会禁用 CIMD。

- **配置兼容性**：`OIDC_PROVIDER_SSRF_PROTECTION_DISABLED` 仍作为 `SSRF_PROTECTION_DISABLED` 的别名保留支持。这些变量仅适用于自托管部署。

- **脚本运行时限制**：自定义 JWT 与 Actions 脚本必须在 5 秒内完成执行，保持在 128 MB 工作线程内存预算内，并返回可 JSON 序列化的值。

- **需要数据库迁移**：本版本包含新的数据库结构变更和索引。升级后、启动新版本之前，请运行数据库变更命令（在 `@logto/cli`/core 镜像中执行 `npm run alteration deploy`，或执行 `logto db alteration deploy`）。参见[升级指南](https://docs.logto.io/logto-oss/upgrading-oss-version)。

## 贡献者

衷心感谢以下社区成员，他们的工作已随本版本发布：

- [@arpitjain099](https://github.com/arpitjain099) - 完整字符串日期校验 ([#9266](https://github.com/logto-io/logto/pull/9266))
- [@shuvamk](https://github.com/shuvamk) - 符合 RFC 规范的 `Accept-Language` 质量值解析 ([#9338](https://github.com/logto-io/logto/pull/9338))
- [@darcyYe](https://github.com/darcyYe) - HTTP 5xx 响应的 Webhook 重试机制 ([#9410](https://github.com/logto-io/logto/pull/9410))

完整的变更列表请参见[完整 Changelog](https://github.com/logto-io/logto/blob/master/packages/core/CHANGELOG.md)。
