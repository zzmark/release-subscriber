<img width="2120" height="1192" alt="logto-changelog-2026-05" src="https://github.com/user-attachments/assets/417b6b55-1ddf-455d-a800-d6a1a4fe0489" />

## 更新亮点

- **审计日志时间范围选择器**：将审计日志限定在有界时间窗口内（支持预设窗口和自定义范围），并配合服务端计数上限，使高日志量租户保持流畅响应。
- **组织成员变更 Webhook 增量明细**：`Organization.Membership.Updated` 现会准确报告新增或移除的用户和应用。
- **大规模组织性能提升**：新增辅助索引并重写查询，加速大型租户上的成员列表与按用户查询角色操作。
- **离线环境与自托管更友好**：新增 `--dapc` 安装/初始化参数，并支持直接从数据库读取管理员签名密钥，消除自托管部署对外网与 DNS 的额外依赖。
- **新连接器**：新增 MailJunky 邮件、SMSBao 短信及阿里云短信认证服务连接器，支持配置阿里云邮件推送区域，并丰富企业微信用户资料。

## 新功能与增强

### 审计日志时间范围选择器

- 控制台审计日志页面现已内置时间范围选择器，默认时间窗口为最近 7 天。预设选项涵盖 `Last 1 hour` / `Last 24 hours` / `Last 7 days` / `Last 30 days`，并支持自定义日期范围。
- `GET /api/logs` 和 `GET /api/hooks/{id}/recent-logs` 新增 `start_time` 和 `end_time` 查询参数（开区间边界，Unix 毫秒时间戳）。在 `GET /api/hooks/{id}/recent-logs` 上，传入任一边界都会替换默认的 24 小时下界。
- `GET /api/logs` 和 `GET /api/hooks/{id}/recent-logs` 新增 `enableCap=true` 查询参数，在约 10,000 行处短路计数查询，降低海量日志场景下的 `statement_timeout` 风险。触发上限的响应会返回 `Total-Number-Is-Capped: true` 响应头，控制台在该情况下切换为“上一页/下一页”分页布局。不传该参数时的默认行为保持不变。

### 组织成员变更 Webhook 增量明细

- `Organization.Membership.Updated` Webhook 载荷现已补充明确的增量字段：在用户和应用成员管理端点中提供 `addedUserIds` / `removedUserIds` 与 `addedApplicationIds` / `removedApplicationIds`，在邀请接受和即时预配（邮箱域 JIT 与企业 SSO JIT）中提供 `addedUserIds`。
- 空的增量字段会被省略；每个增量数组上限为 5000 条（批量变更可通过 `GET /organizations/:id/users` 或 `.../applications` 对账同步）。这是一项向后兼容的增量变更，详见 [Webhook 参考文档](https://docs.logto.io/developers/webhooks/webhooks-request#organizationmembershipupdated-payload)。

### 账户 API：会话 `isCurrent`

- `GET /api/my-account/sessions` 现会在每条会话记录中返回 `isCurrent: boolean`，方便会话管理界面标注“当前设备”并避免误撤销调用方自身会话。管理端的用户会话端点保持不变。

### 大型组织性能优化

- 重写 `GET /organizations/:id/users`，通过 `LATERAL` 子查询聚合角色，使 `LIMIT` 在角色查找前先裁剪用户集合，不再在每一页物化完整的 `members × roles` 连接。
- 新增辅助索引以加速反向查询：`organization_user_relations (tenant_id, user_id)`（每次登录与成员校验中间件均会命中）以及 `organization_role_user_relations (tenant_id, organization_id, user_id)`（供 `getUserScopes` 与按用户关联角色查询命中）。
- `PUT /organizations/:id/users` 现改用基于增量的 `replaceWithDelta()` 查询，仅写入实际发生变更的行，同时保留更新后仍留在组织内的成员的角色分配。

### OpenAPI：准确的任意对象类型

- OpenAPI 文档中的任意 JSON 对象 Schema 现已声明 `additionalProperties: true`，使生成的 TypeScript 客户端（如 `@logto/api`）将 `customData` 等字段正确推断为 `{ [key: string]: unknown }`，而不再是 `Record<string, never>`。

## 错误修复与稳定性

### 登录体验

- **登录转注册时的条款同意**：当条款同意策略为 `ManualRegistrationOnly` 时，使用未注册邮箱或手机号登录并确认“创建新账户”后，现在会在创建账户前提示同意条款，与专用注册及社交/SSO 流程保持一致。

### 账户中心

- **初始密码设置**：没有密码、主邮箱和主手机号的用户，现可通过账户 API 免验证记录直接设置初始密码。
- **静默重新认证**：当获取用户信息出错（例如同一浏览器切换用户后访问令牌过期）时，账户中心现优先使用 `prompt=none` 重新认证，不再强制弹出登录页，仅在不存在有效会话时回退至 `prompt=login`。
- **过期会话处理**：过期的账户中心会话现会平滑重定向，不再闪烁显示手动登录错误提示。
- **社交关联回调**：社交关联回调改为通过 React Router 渲染，从而正确读取 `connectorId`，修复误报“社交登录方式未启用”的问题。
- **两步验证标签**：优化了账户中心两步验证开关的文字标签，使含义更清晰。

### 国际化

- 修正了 MFA 登录体验文案中“Passkey”的中文翻译。

## 自托管与 OSS 说明

- **离线环境管理员初始化（`--dapc`）**：`install` 和 `db seed` 命令新增 `--dapc` 标志（别名 `--disable-admin-pwned-password-check`）。启用后初始化管理员密码策略时将关闭 Have I Been Pwned 泄露密码检查，避免无法访问 `api.pwnedpasswords.com` 时首个管理员注册卡住。
- **从数据库读取管理员签名密钥**：OSS 部署现直接从数据库读取管理租户签名密钥，不再需要额外配置主机/DNS 映射来让容器通过外部端点拉取自身管理租户的 OIDC 配置。
- **需要数据库迁移**：本版本包含数据库结构变更（新增的组织关系索引及额外内部列）。升级后、启动新版本之前，请运行数据库变更命令（在 `@logto/cli`/core 镜像中执行 `npm run alteration deploy`，或执行 `logto db alteration deploy`）。参见[升级指南](https://docs.logto.io/logto-oss/upgrading-oss-version)。

## 连接器

- **新增 — MailJunky 邮件连接器**：通过 MailJunky 发送 API 发送事务性认证邮件。
- **新增 — SMSBao 短信连接器**：通过短信宝（SMSBao）支持国内短信验证码流程。
- **新增 — 阿里云短信认证服务连接器**：新增阿里云号码认证服务（MAS）短信认证连接器。
- **阿里云邮件推送区域**：阿里云邮件推送（Direct Mail）连接器现支持配置发送区域。
- **企业微信（WeCom）**：通过额外 API 调用获取更丰富的用户资料详情。
- **SMTP**：`auth` 配置现允许省略 `user` 和 `pass`，使基于来源授权（如 IP/VLAN）的中继服务器无需伪造凭据即可配置。
- **Connector Kit**：收紧邮件品牌 URL 检测规则，避免将带点号的缩写误判为 URL。

## 贡献者

衷心感谢以下社区成员，他们的工作已随本版本发布：

- [@devadarshh](https://github.com/devadarshh) — MailJunky 邮件连接器 ([#8638](https://github.com/logto-io/logto/pull/8638))
- [@wintbiit](https://github.com/wintbiit) — SMSBao 短信连接器 ([#8871](https://github.com/logto-io/logto/pull/8871))
- [@CertStone](https://github.com/CertStone) — 阿里云短信认证服务连接器 ([#8385](https://github.com/logto-io/logto/pull/8385))
- [@liyujun-dev](https://github.com/liyujun-dev) — 企业微信用户资料丰富 ([#8191](https://github.com/logto-io/logto/pull/8191))
- [@aayushbaluni](https://github.com/aayushbaluni) — 邮件 URL 检测修复 ([#8747](https://github.com/logto-io/logto/pull/8747))
- [@rotempasharel1](https://github.com/rotempasharel1) — Passkey 中文翻译修复 ([#8870](https://github.com/logto-io/logto/pull/8870))
- [@taka-guevara](https://github.com/taka-guevara) — 账户中心静默重新认证 ([#8785](https://github.com/logto-io/logto/pull/8785))
- [@darcyYe](https://github.com/darcyYe) — 离线环境管理员初始化 `--dapc` 标志 ([#8859](https://github.com/logto-io/logto/pull/8859))
- [@chiche84](https://github.com/chiche84) — 组织成员变更 Webhook 增量初始提案 ([#8752](https://github.com/logto-io/logto/pull/8752))

完整的变更列表请参见[完整 Changelog](https://github.com/logto-io/logto/blob/master/packages/core/CHANGELOG.md)。
