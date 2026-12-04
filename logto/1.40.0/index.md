---
title: Logto 1.40.0 更新总结
description: Logto 1.40.0 的中文更新总结、原始 Changelog 与简体中文翻译。
---

<ReleaseCard
  software="Logto"
  version="1.40.0"
  date="2026-05-29"
  repository-url="https://github.com/logto-io/logto"
  docs-url="https://docs.logto.io/"
  release-url="https://github.com/logto-io/logto/releases/tag/v1.40.0"
/>

## 概览

Logto 1.40.0 重点提升审计日志查询、组织成员变更可观测性与大规模组织查询性能，同时显著改善离线与自托管部署体验，并新增多款邮件/短信连接器。自托管部署在升级后、启动新版本之前必须执行数据库结构变更迁移。

## Breaking Change

- **需要数据库迁移**：本版本包含数据库结构变更（新增组织关系辅助索引与内部列）。自托管部署升级后、启动新版本前，请在 `@logto/cli`/core 镜像中执行 `npm run alteration deploy`，或执行 `logto db alteration deploy`。参见[升级指南](https://docs.logto.io/logto-oss/upgrading-oss-version)。

## New Feature

- **审计日志时间范围与查询上限**：控制台审计日志新增时间范围选择器（默认近 7 天，提供 `Last 1 hour`、`Last 24 hours`、`Last 7 days`、`Last 30 days` 及自定义区间）；`GET /api/logs` 与 `GET /api/hooks/{id}/recent-logs` 新增 `start_time`、`end_time`（毫秒时间戳，开区间）及 `enableCap=true`（触发上限时返回 `Total-Number-Is-Capped: true`）。
- **组织成员变更 Webhook 增量明细**：`Organization.Membership.Updated` 载荷补充 `addedUserIds`/`removedUserIds`、`addedApplicationIds`/`removedApplicationIds`（覆盖成员/应用端点、邀请接受及邮箱域/企业 SSO JIT，单数组上限 5000 条、空数组省略，保持向后兼容）。
- **账户 API 会话标识与 OpenAPI 类型修复**：`GET /api/my-account/sessions` 为每条记录返回 `isCurrent: boolean` 以标记当前设备；OpenAPI 任意 JSON 对象 Schema 声明 `additionalProperties: true`，使生成客户端将 `customData` 等字段正确推导为 `{ [key: string]: unknown }` 而非 `Record<string, never>`。
- **离线自托管与新连接器**：`install` 和 `db seed` 新增 `--dapc`（`--disable-admin-pwned-password-check`）在无外网环境关闭 HIBP 检查；OSS 直接从数据库读取管理租户签名密钥以省去额外 DNS/主机映射；新增 MailJunky、SMSBao、阿里云短信认证（MAS）连接器，阿里云邮件推送支持区域配置，企业微信补全更丰富资料，SMTP `auth` 允许省略 `user`/`pass`。

## Performance

- **大型组织成员与角色查询优化**：`GET /organizations/:id/users` 改用 `LATERAL` 子查询在 `LIMIT` 裁剪后再聚合角色，避免全量物化 `members × roles` 连接；新增 `organization_user_relations (tenant_id, user_id)` 和 `organization_role_user_relations (tenant_id, organization_id, user_id)` 索引加速反向查询；`PUT /organizations/:id/users` 采用增量 `replaceWithDelta()` 仅写入变更行并保留存续成员角色。
- **审计日志计数短路**：`enableCap=true` 在约 10,000 行处短路计数查询，降低海量日志场景下的 `statement_timeout` 风险。

## Bugfix / Security

- **登录体验与账户中心修复**：修复 `ManualRegistrationOnly` 策略下登录转创建新账户时漏弹条款同意的问题；无密码/主邮箱/主手机号用户可通过账户 API 免验证记录设置初始密码；账户中心用户信息出错时优先 `prompt=none` 静默重认证（无有效会话才回退 `prompt=login`），会话过期跳转不再闪烁错误；修复社交关联回调读取 `connectorId` 失败及两步验证标签表述问题。
- **国际化与连接器修复**：修正 MFA 体验文案中 Passkey 的中文翻译；Connector Kit 收紧邮件品牌 URL 检测，避免带点号缩写触发误判。
