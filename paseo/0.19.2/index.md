---
title: Paseo 0.19.2 更新总结
description: Paseo 0.19.2 的中文更新总结、原始 Changelog 与简体中文翻译。
---

<ReleaseCard
  software="Paseo"
  version="0.19.2"
  date="2026-12-05"
  repository-url="https://github.com/getpaseo/paseo"
  docs-url="https://paseo.sh/"
  release-url="https://github.com/getpaseo/paseo/releases/tag/v0.19.2"
/>

## 概览

Paseo 0.19.2 修复了技能加载和桌面端图片附件丢失的问题。

## Bugfix / Security

- OpenCode v2 和 Codex 可以在轮次运行期间、消息中内联选择或与附件一起选择时加载技能。OpenCode v2 不再把 `/skill` 当作普通文本发送。
- 跨窗口操作、切换标签页及发送排队的后续消息时，桌面端会保留图片附件。
