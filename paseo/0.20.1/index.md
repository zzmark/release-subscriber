---
title: Paseo 0.20.1 更新总结
description: Paseo 0.20.1 的中文更新总结、原始 Changelog 与简体中文翻译。
---

<ReleaseCard
  software="Paseo"
  version="0.20.1"
  date="2026-12-07"
  repository-url="https://github.com/getpaseo/paseo"
  docs-url="https://paseo.sh/"
  release-url="https://github.com/getpaseo/paseo/releases/tag/v0.20.1"
/>

## 概览

Paseo 0.20.1 修复了 Docker 部署中 Paseo MCP 工具列表无法加载的问题。

## Bugfix / Security

- 解决已发布软件包之间的 `zod` 版本不一致问题，恢复 Docker 部署中的 MCP 工具列表。
