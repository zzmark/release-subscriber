---
title: Paseo 0.6.1 更新总结
description: Paseo 0.6.1 的中文更新总结、原始 Changelog 与简体中文翻译。
---

<ReleaseCard
  software="Paseo"
  version="0.6.1"
  date="2026-08-25"
  repository-url="https://github.com/getpaseo/paseo"
  docs-url="https://paseo.sh/"
  release-url="https://github.com/getpaseo/paseo/releases/tag/v0.6.1"
/>

## 概览

Paseo 0.6.1 是针对 0.6.0 的体验改进与补丁版本，提升了命令中心的多词模糊搜索排序体验，并修复了升级后侧面板标签页错位、按 `Escape` 无法关闭设置页以及切换分支时 PR 状态与自动归档异常。

## New Feature

- 改进命令中心搜索：支持按任意顺序匹配多词局部查询，并按相关性对可见结果排序 ([#2971](https://github.com/getpaseo/paseo/pull/2971))。

## Bugfix / Security

- 修复升级后已持久化的侧面板标签页落入资源管理器而非普通侧边窗格的问题 ([#3861](https://github.com/getpaseo/paseo/pull/3861))。
- 修复桌面端和 Web 端按 `Escape` 键后设置页面仍保持打开的问题 ([#2828](https://github.com/getpaseo/paseo/pull/2828))。
- 修复切换分支导致当前 PR 被隐藏，或因已合并 PR 误触发自动归档的问题 ([#3799](https://github.com/getpaseo/paseo/pull/3799))。
