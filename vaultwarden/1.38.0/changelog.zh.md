## 安全修复
本版本包含以下安全公告对应的修复。我们强烈建议尽快更新。
- 管理面板角色变更 [[GHSA-mjm7-vhfm-hjp7]](https://github.com/dani-garcia/vaultwarden/security/advisories/GHSA-mjm7-vhfm-hjp7)（**中危**，6.8）
- 账户恢复纳入 [[GHSA-9f85-5g8x-mrr8]](https://github.com/dani-garcia/vaultwarden/security/advisories/GHSA-9f85-5g8x-mrr8)（**中危**，5.7）

这些公告目前尚未公开，正在等待分配 CVE 编号，稍后将发布。

## 升级注意事项
- **web-vault：** 随附的 web-vault 现已更新至 v2026.11.5。
- **客户端兼容性：** 2026.12.0 及更新版本的客户端需要本次更新。使用 1.38.0 创建的账户以及升级至 V2 加密的账户无法在早于 2026.10.1 的客户端中使用。
- **账户恢复：** `ENFORCE_SINGLE_ORG_WITH_RESET_PW_POLICY` 现默认设为 `true`，以与 Bitwarden 保持一致。如需保留旧行为，请将其设为 `false`。

## 新增功能
- **V2 加密：** 支持 Bitwarden 的新版账户加密，采用更新的算法与签名密钥。新账户将默认使用 V2 加密，后续客户端也会对现有账户进行升级。
- **使用 Passkey 登录：** 用户可在 web-vault 中添加 Passkey，并使用它替代电子邮件和主密码进行登录。支持加密（PRF）的 Passkey 还可同时解锁密码库。该功能适用于 web-vault 以及 Chrome、Edge 和 Opera 扩展。
- **My Items（我的项目）：** 启用 `Enforce organization data ownership` 策略后，每位成员都会在组织内获得专属的 My Items 集合，客户端应用也会提示将其个人项目移至该集合。此前已启用该策略的组织须先关闭再重新启用，才能创建这些集合。
- **Send：** 可将 Send 的访问范围限制为特定人员，并通过电子邮件发送验证码进行验证（需要配置 SMTP）。组织还可通过新增的 `Send controls` 策略限制 Send，包括允许特定人员使用的电子邮件域名。
- **面向 SSO 的受信任设备加密：** 设置 `SSO_TRUSTED_DEVICE_ENCRYPTION=true` 后，SSO 用户可以信任设备。在受信任设备上使用 SSO 登录时，无需输入主密码即可同时解锁密码库。
- **自定义角色（实验性）：** 通过 `EXPERIMENTAL_CUSTOM_ROLES=true` 启用。
  - 成员可被授予自定义角色（Custom），并可按需赋予以下任意权限：“管理用户（Manage users）”、“管理分组（Manage groups）”、“管理策略（Manage policies）”、“管理账户恢复（Manage account recovery）”、“创建新集合（Create new collections）”、“编辑任意集合（Edit any collection）”、“删除任意集合（Delete any collection）”、“访问事件日志（Access event logs）”、“访问导入/导出（Access import/export）”以及“访问报告（Access reports）”。
  - 修改现有 Manager 的权限时，会将其迁移至自定义角色。
  - 目前 Manager 角色及其对所有集合的访问权限仍可正常使用，但我们建议将其迁移至自定义角色。未来版本将移除 Manager 角色，并自动迁移其余 Manager。
  - 一项差异说明：拥有“管理所有集合（Manage all collections）”权限的自定义角色成员可在管理控制台（Admin Console）中管理所有集合，但其个人密码库仅显示分配给自己的集合，且新建集合不会自动添加至其中。

## 变更内容
* 在 .env.template 中新增 Fill Assist 功能标志，贡献者 @tom27052006：https://github.com/dani-garcia/vaultwarden/pull/7928
* 清理请求日志中的查询值，贡献者 @dani-garcia：https://github.com/dani-garcia/vaultwarden/pull/7929
* [PR 1] 新增实验性自定义角色基础支持，贡献者 @tom27052006：https://github.com/dani-garcia/vaultwarden/pull/7847
* 禁止 OpenDAL 创建缺失的配置目录，贡献者 @miquno：https://github.com/dani-garcia/vaultwarden/pull/7935
* 支持 Blob 加密的密码库条目，并与上游的密钥 ID 检查保持一致，贡献者 @dani-garcia：https://github.com/dani-garcia/vaultwarden/pull/7764
* 实现 V2 注册支持，贡献者 @dani-garcia：https://github.com/dani-garcia/vaultwarden/pull/7765
* 实现 V2 密钥轮换支持，贡献者 @dani-garcia：https://github.com/dani-garcia/vaultwarden/pull/7766
* [PR 2] 为自定义角色新增对密码库条目的管理访问权限，贡献者 @tom27052006：https://github.com/dani-garcia/vaultwarden/pull/7938
* 将密码库条目内容映射拆分至独立函数，贡献者 @dani-garcia：https://github.com/dani-garcia/vaultwarden/pull/7952
* 针对 Vaultwarden 运行 Bitwarden SDK 的实时端到端测试，贡献者 @dani-garcia：https://github.com/dani-garcia/vaultwarden/pull/7953
* [PR 3] 为自定义角色新增集合权限，贡献者 @tom27052006：https://github.com/dani-garcia/vaultwarden/pull/7951
* 将 macOS 原生凭据同步加入受支持的功能标志列表，贡献者 @StarHzj：https://github.com/dani-garcia/vaultwarden/pull/7942
* 定义威胁模型，贡献者 @dani-garcia：https://github.com/dani-garcia/vaultwarden/pull/7957
* 小幅提升工作流运行速度，贡献者 @dani-garcia：https://github.com/dani-garcia/vaultwarden/pull/7961
* [PR 4] 为自定义角色新增“管理用户”权限，贡献者 @tom27052006：https://github.com/dani-garcia/vaultwarden/pull/7960
* [PR 5] 为自定义角色新增分组与策略权限，贡献者 @tom27052006：https://github.com/dani-garcia/vaultwarden/pull/7962
* V2 加密后续改进，贡献者 @dani-garcia：https://github.com/dani-garcia/vaultwarden/pull/7963
* [PR 6] 为自定义角色新增组织数据访问权限，贡献者 @tom27052006：https://github.com/dani-garcia/vaultwarden/pull/7964
* [PR 7] 为自定义角色新增“管理账户恢复”权限，贡献者 @tom27052006：https://github.com/dani-garcia/vaultwarden/pull/7965
* 将策略强制执行与状态码与 Bitwarden 对齐，贡献者 @tom27052006：https://github.com/dani-garcia/vaultwarden/pull/7970
* 现代化 Rust 代码并进行多项修复，贡献者 @BlackDex：https://github.com/dani-garcia/vaultwarden/pull/7971
* 杂项更新，贡献者 @BlackDex：https://github.com/dani-garcia/vaultwarden/pull/7980
* 在遇到无效附件或密码库条目输入时返回错误而非触发 panic，贡献者 @dmolik：https://github.com/dani-garcia/vaultwarden/pull/7989
* 开始支持 2026.11.0 及更高版本的同步锁定与解锁，贡献者 @CRCinAU：https://github.com/dani-garcia/vaultwarden/pull/7986
* 新增 Send 控制策略（策略 21），贡献者 @tom27052006：https://github.com/dani-garcia/vaultwarden/pull/7519
* 为 kdf_upgrade 增加更多检查，贡献者 @Timshel：https://github.com/dani-garcia/vaultwarden/pull/7855
* 推送设备注册失败时不导致登录失败，贡献者 @maximilize：https://github.com/dani-garcia/vaultwarden/pull/7378
* 改进 Playwright 测试，贡献者 @Timshel：https://github.com/dani-garcia/vaultwarden/pull/7752
* [Web 2026.11.0] 新增自动输入（Autotype）正式版（GA）策略（策略 23），贡献者 @tom27052006：https://github.com/dani-garcia/vaultwarden/pull/7994
* 为 >= 2026.11.0 版本的 Web UI 同步锁定与解锁提供 IPC 支持，贡献者 @CRCinAU：https://github.com/dani-garcia/vaultwarden/pull/8000
* 针对 2026.11 对齐多项 API 响应与请求检查，贡献者 @dani-garcia：https://github.com/dani-garcia/vaultwarden/pull/8001
* 将 web-vault 更新至 v2026.11.0，并更新 Playwright 测试与依赖，贡献者 @dani-garcia：https://github.com/dani-garcia/vaultwarden/pull/8002
* 杂项更新与修复，贡献者 @BlackDex：https://github.com/dani-garcia/vaultwarden/pull/8006
* 在未启用客户端功能标志的情况下接受 v2 JIT 设置密码账户密钥，贡献者 @tom27052006：https://github.com/dani-garcia/vaultwarden/pull/8014
* 更新依赖，贡献者 @BlackDex：https://github.com/dani-garcia/vaultwarden/pull/8012
* 新增使用 Passkey 登录，贡献者 @dani-garcia：https://github.com/dani-garcia/vaultwarden/pull/7968
* 修复 Cargo.toml 中的若干小问题，贡献者 @BlackDex：https://github.com/dani-garcia/vaultwarden/pull/8016
* 提升管理面板用户概览的加载速度，贡献者 @jb2barrels：https://github.com/dani-garcia/vaultwarden/pull/8007
* 实现 Send 事件日志记录，贡献者 @tom27052006：https://github.com/dani-garcia/vaultwarden/pull/8005
* 修复健康检查（health）功能标志，贡献者 @mtylerb：https://github.com/dani-garcia/vaultwarden/pull/8011
* SSO：校验 userinfo 的 subject 与 id_token 的 subject 是否一致，贡献者 @fredrikekre：https://github.com/dani-garcia/vaultwarden/pull/7463
* 丢弃不可信的客户端 IP 请求头时记录警告日志，贡献者 @weebl2000：https://github.com/dani-garcia/vaultwarden/pull/7480
* 不再因发送新设备通知邮件而阻塞登录响应，贡献者 @maximilize：https://github.com/dani-garcia/vaultwarden/pull/7381
* 为密码库条目 API 新增共享文件夹路由，贡献者 @tom27052006：https://github.com/dani-garcia/vaultwarden/pull/8025
* 新增 My Items（默认用户集合），贡献者 @tom27052006：https://github.com/dani-garcia/vaultwarden/pull/7776
* 新增 Send 电子邮件验证支持，贡献者 @Timshel：https://github.com/dani-garcia/vaultwarden/pull/7363
* 用于生成 Docker 镜像的 Python 环境，贡献者 @Timshel：https://github.com/dani-garcia/vaultwarden/pull/8031
* 在设备响应中新增 lastActivityDate，贡献者 @tom27052006：https://github.com/dani-garcia/vaultwarden/pull/8030
* 变更 KDF 时保留现有会话，贡献者 @dani-garcia：https://github.com/dani-garcia/vaultwarden/pull/8046
* 将 ssh-ecdsa 加入受支持的客户端功能标志列表，贡献者 @TheVoidJulius：https://github.com/dani-garcia/vaultwarden/pull/8053
* 将 Send 状态码与上游对齐，贡献者 @tom27052006：https://github.com/dani-garcia/vaultwarden/pull/8066
* 在 HTTP Expires 日期中使用两位数的日期数字，贡献者 @farisbasha：https://github.com/dani-garcia/vaultwarden/pull/8055
* 当 SSO 提供方不可达时不再返回 invalid_grant，贡献者 @thejdubb02：https://github.com/dani-garcia/vaultwarden/pull/7785
* 新增组织密钥 ID、恢复升级令牌以及两个客户端标志，贡献者 @dani-garcia：https://github.com/dani-garcia/vaultwarden/pull/8068
* 对编辑与保存集合成员时的检查逻辑进行去重，贡献者 @Timshel：https://github.com/dani-garcia/vaultwarden/pull/8059
* 杂项更新与修复，贡献者 @dani-garcia：https://github.com/dani-garcia/vaultwarden/pull/8027
* 新增受信任设备验证，贡献者 @Timshel：https://github.com/dani-garcia/vaultwarden/pull/7769
* 严格加载延续令牌之前的事件，贡献者 @Manoj7ar：https://github.com/dani-garcia/vaultwarden/pull/8058
* 使成员、分组和集合的更新操作具备原子性，贡献者 @tom27052006：https://github.com/dani-garcia/vaultwarden/pull/8070
* 在 Send 控制中支持“特定人员（Specific people）”及允许的域名，贡献者 @tom27052006：https://github.com/dani-garcia/vaultwarden/pull/8043
* 修复 clippy --tests 的小问题，贡献者 @Timshel：https://github.com/dani-garcia/vaultwarden/pull/8073
* 将集合与密码库条目权限与 Bitwarden 对齐，贡献者 @tom27052006：https://github.com/dani-garcia/vaultwarden/pull/8075
* 为带标签的 Pull Request 新增发布演练（dry run），贡献者 @dani-garcia：https://github.com/dani-garcia/vaultwarden/pull/8077
* 将 web-vault 更新至 v2026.11.2，并更新依赖与修复多项问题，贡献者 @dani-garcia：https://github.com/dani-garcia/vaultwarden/pull/8090
* 根据实际使用情况细化威胁模型范围，贡献者 @dani-garcia：https://github.com/dani-garcia/vaultwarden/pull/8105
* 将 rustls 切换至 aws-lc-rs，弃用 ring，贡献者 @Timshel：https://github.com/dani-garcia/vaultwarden/pull/8038
* 为组织密码库跳过用户集合查询，贡献者 @alessandrodiviz：https://github.com/dani-garcia/vaultwarden/pull/8108
* 修复新版 Passkeys 选项卡下的 Passkey CSS 样式，贡献者 @tom27052006：https://github.com/dani-garcia/vaultwarden/pull/8096
* 将 web-vault 更新至 v2026.11.5 并加入其他小幅调整，贡献者 @dani-garcia：https://github.com/dani-garcia/vaultwarden/pull/8112

## 新贡献者
* @miquno 首次贡献：https://github.com/dani-garcia/vaultwarden/pull/7935
* @StarHzj 首次贡献：https://github.com/dani-garcia/vaultwarden/pull/7942
* @dmolik 首次贡献：https://github.com/dani-garcia/vaultwarden/pull/7989
* @CRCinAU 首次贡献：https://github.com/dani-garcia/vaultwarden/pull/7986
* @maximilize 首次贡献：https://github.com/dani-garcia/vaultwarden/pull/7378
* @jb2barrels 首次贡献：https://github.com/dani-garcia/vaultwarden/pull/8007
* @mtylerb 首次贡献：https://github.com/dani-garcia/vaultwarden/pull/8011
* @fredrikekre 首次贡献：https://github.com/dani-garcia/vaultwarden/pull/7463
* @weebl2000 首次贡献：https://github.com/dani-garcia/vaultwarden/pull/7480
* @TheVoidJulius 首次贡献：https://github.com/dani-garcia/vaultwarden/pull/8053
* @farisbasha 首次贡献：https://github.com/dani-garcia/vaultwarden/pull/8055
* @thejdubb02 首次贡献：https://github.com/dani-garcia/vaultwarden/pull/7785
* @Manoj7ar 首次贡献：https://github.com/dani-garcia/vaultwarden/pull/8058
* @alessandrodiviz 首次贡献：https://github.com/dani-garcia/vaultwarden/pull/8108

**完整变更对比**：https://github.com/dani-garcia/vaultwarden/compare/1.37.5...1.38.0