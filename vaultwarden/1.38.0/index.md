---
title: Vaultwarden 1.38.0 更新总结
description: Vaultwarden 1.38.0 的中文更新总结、原始 Changelog 与简体中文翻译。
---

<ReleaseCard
  software="Vaultwarden"
  version="1.38.0"
  date="2026-12-20"
  repository-url="https://github.com/dani-garcia/vaultwarden"
  docs-url="https://github.com/dani-garcia/vaultwarden/wiki"
  release-url="https://github.com/dani-garcia/vaultwarden/releases/tag/1.38.0"
/>

## 概览

Vaultwarden 1.38.0 修复了管理面板角色变更与账户恢复纳入相关的 2 项中危安全漏洞，随附 web-vault 更新至 v2026.11.5，并正式引入 V2 账户加密、Passkey 登录与解锁、My Items、Send 邮箱验证与控制策略、SSO 受信任设备加密及实验性自定义角色等重要功能。上游强烈建议尽快更新；升级时需留意客户端最低版本要求及账户恢复默认策略变化。

## Breaking Change

- 客户端与加密兼容性：2026.12.0 及更新版本的客户端需要此服务端更新；使用 1.38.0 新建的账户以及已升级至 V2 加密的账户无法在早于 2026.10.1 的客户端上使用。
- `ENFORCE_SINGLE_ORG_WITH_RESET_PW_POLICY` 现默认设为 `true` 以与 Bitwarden 对齐；如需保留旧行为，请显式设为 `false`。
- 随附 web-vault 升级至 v2026.11.5；此前已启用 `Enforce organization data ownership` 策略的组织须先关闭再重新启用该策略，才会为成员创建 My Items 集合。
- 实验性自定义角色（`EXPERIMENTAL_CUSTOM_ROLES=true`）下，调整现有 Manager 权限时会将其迁移至 Custom 角色，未来版本将移除 Manager 角色并自动迁移剩余人员；TLS 加密库从 `ring` 切换至 `aws-lc-rs` (#8038)，且 OpenDAL 不再自动创建缺失的配置目录 (#7935)。

## New Feature

- **V2 账户加密**：支持 Bitwarden 新版账户加密，涵盖更新的算法与签名密钥、V2 注册、Blob 加密密码库条目与 V2 密钥轮换，新账户默认启用 V2 加密 (#7764, #7765, #7766, #7963, #8014)。
- **Passkey 登录与解锁**：用户可在 web-vault 中添加 Passkey 替代邮箱与主密码登录，支持 PRF 加密的 Passkey 可同时解锁密码库，适用于 web-vault 及 Chrome、Edge、Opera 扩展 (#7968, #8096)。
- **My Items（我的项目）**：启用 `Enforce organization data ownership` 后为成员自动创建个人 My Items 集合并提示迁移个人项目，同步新增密码库条目 API 共享文件夹路由 (#7776, #8025)。
- **Send 控制与邮箱验证**：支持限制 Send 仅特定人员访问并通过 SMTP 发送邮箱验证码，新增 Send 控制策略（策略 21）与允许域名限制，并补充 Send 事件日志 (#7363, #7519, #8005, #8043)。
- **SSO 受信任设备加密**：配置 `SSO_TRUSTED_DEVICE_ENCRYPTION=true` 后，SSO 用户在受信任设备上登录即可免主密码直接解锁密码库 (#7769)。
- **实验性自定义角色与客户端能力**：支持通过 `EXPERIMENTAL_CUSTOM_ROLES=true` 配置 10 项细粒度组织权限 (#7847, #7938, #7951, #7960, #7962, #7964, #7965)；新增 Autotype GA 策略（策略 23）(#7994)、2026.11.0+ 同步锁定/解锁 IPC 支持 (#7986, #8000)、设备 `lastActivityDate` 字段 (#8030)，以及 Fill Assist、macOS 原生凭据同步和 `ssh-ecdsa` 功能标志 (#7928, #7942, #8053, #8068)。

## Performance

- 提升管理面板用户概览的加载速度 (#8007)。
- 不再因发送新设备登录通知邮件而阻塞登录响应 (#7381)。
- 为组织密码库跳过用户的集合查询以减少不必要开销 (#8108)。

## Bugfix / Security

- 修复管理面板角色变更相关的 [GHSA-mjm7-vhfm-hjp7](https://github.com/dani-garcia/vaultwarden/security/advisories/GHSA-mjm7-vhfm-hjp7)（中危，6.8）与账户恢复纳入相关的 [GHSA-9f85-5g8x-mrr8](https://github.com/dani-garcia/vaultwarden/security/advisories/GHSA-9f85-5g8x-mrr8)（中危，5.7）；两项公告目前尚未公开，正在等待分配 CVE 编号。
- 强化认证与日志安全：SSO 校验 `userinfo` 与 `id_token` 的 `subject` 一致性 (#7463)，SSO 提供方不可达时不再误返回 `invalid_grant` (#7785)；清理请求日志查询值 (#7929)，丢弃不可信客户端 IP 请求头时记录告警 (#7480)；变更 KDF 时保留现有会话 (#8046) 并增加 `kdf_upgrade` 检查 (#7855)。
- 修复数据一致性与异常边界：使成员、分组和集合更新具备原子性 (#8070)；无效附件或密码库条目输入改为返回错误而非触发 panic (#7989)；推送设备注册失败时不导致登录失败 (#7378)；将策略、集合、密码库条目权限、Send 状态码及 API 响应与 Bitwarden 对齐 (#7970, #8001, #8066, #8075)。
- 严格加载延续令牌之前的事件 (#8058)，HTTP `Expires` 头部改用两位数日期 (#8055)，去重集合成员检查 (#8059)，修复 `health` 功能标志 (#8011)，并更新依赖、web-vault 及 Playwright 测试 (#8002, #8090, #8112)。