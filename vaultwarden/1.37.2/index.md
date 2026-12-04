---
title: Vaultwarden 1.37.2 更新总结
description: Vaultwarden 1.37.2 的中文更新总结、原始 Changelog 与简体中文翻译。
---

<ReleaseCard
  software="Vaultwarden"
  version="1.37.2"
  date="2026-08-22"
  repository-url="https://github.com/dani-garcia/vaultwarden"
  docs-url="https://github.com/dani-garcia/vaultwarden/wiki"
  release-url="https://github.com/dani-garcia/vaultwarden/releases/tag/1.37.2"
/>

## 概览

Vaultwarden 1.37.2 是客户端兼容性与部署可靠性更新，也是支持 Bitwarden 2026.8.0 及更高版本客户端的必要升级。升级后若仍遇到客户端问题，请进一步查阅上游关联讨论 #7615。

本版本修复了 Debian 环境下 `xx-cargo` 的交叉链接、`sendmail` 可执行权限检查与 Playwright 测试，并通过补充占位用 `revisionDate` 适配新版客户端协议；同时在登录成功日志中加入用户邮箱，便于审计与故障排查（部署方可据此核对日志访问控制与留存策略）。

## New Feature

- 登录成功日志新增用户邮箱记录，提升审计与问题排查能力 (#7496)。

## Bugfix / Security

- 修复 Debian 环境中 `xx-cargo` 的交叉链接问题 (#7524)。
- 修复 `sendmail` 可执行权限检查 (#7483)。
- 添加占位用 `revisionDate`，兼容 2026.8.0+ 客户端响应格式 (#7608)。
- 修复 Playwright 测试并包含其他维护性修复与更新 (#7548, #7558)。
