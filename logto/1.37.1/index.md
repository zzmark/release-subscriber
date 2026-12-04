---
title: Logto 1.37.1 更新总结
description: Logto 1.37.1 的中文更新总结、原始 Changelog 与简体中文翻译。
---

<ReleaseCard
  software="Logto"
  version="1.37.1"
  date="2026-02-28"
  repository-url="https://github.com/logto-io/logto"
  docs-url="https://docs.logto.io/"
  release-url="https://github.com/logto-io/logto/releases/tag/v1.37.1"
/>

## 概览

Logto 1.37.1 是一个包发布一致性补丁，补发此前在 v1.37.0 中因遗漏 changeset 而未升级版本的 `@logto/core-kit@2.7.1`，修复下游包 `@logto/schemas` 与 `@logto/console` 引用缺失导出的问题。

## Bugfix / Security

- 发布 `@logto/core-kit@2.7.1`，补齐 v1.37.0 (#8317) 新增的扩展 ID 令牌声明导出（`extendedIdTokenClaims`、`ExtendedIdTokenClaim`、`extendedIdTokenClaimsByScope`），恢复与下游包的版本依赖同步。
