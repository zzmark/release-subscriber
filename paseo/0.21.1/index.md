---
title: Paseo 0.21.1 更新总结
description: Paseo 0.21.1 的中文更新总结、原始 Changelog 与简体中文翻译。
---

<ReleaseCard
  software="Paseo"
  version="0.21.1"
  date="2026-12-11"
  repository-url="https://github.com/getpaseo/paseo"
  docs-url="https://paseo.sh/"
  release-url="https://github.com/getpaseo/paseo/releases/tag/v0.21.1"
/>

## 概览

Paseo 0.21.1 修复了 `0.21.0` 收紧本地凭证认证范围后，非回环监听地址下桌面端与本地 CLI 连接失败的回归问题。

## Bugfix / Security

- 修复当 `daemon.listen` 配置为非回环主地址时，`0.21.0` 桌面端和本地 CLI 拒绝守护进程密码并阻止连接无密码守护进程的问题，在 `local-credential` 被拒绝时支持回退到显式密码认证。
