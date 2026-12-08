---
title: Paseo 0.19.3 更新总结
description: Paseo 0.19.3 的中文更新总结、原始 Changelog 与简体中文翻译。
---

<ReleaseCard
  software="Paseo"
  version="0.19.3"
  date="2026-12-06"
  repository-url="https://github.com/getpaseo/paseo"
  docs-url="https://paseo.sh/"
  release-url="https://github.com/getpaseo/paseo/releases/tag/v0.19.3"
/>

## 概览

Paseo 0.19.3 修复了 Agent 在互相等待时反复被完成通知唤醒的问题。

## Bugfix / Security

- 当两个 Agent 都等待对方完成时，完成通知不会再触发双方反复唤醒。
