---
title: Paseo 0.20.2 更新总结
description: Paseo 0.20.2 的中文更新总结、原始 Changelog 与简体中文翻译。
---

<ReleaseCard
  software="Paseo"
  version="0.20.2"
  date="2026-12-08"
  repository-url="https://github.com/getpaseo/paseo"
  docs-url="https://paseo.sh/"
  release-url="https://github.com/getpaseo/paseo/releases/tag/v0.20.2"
/>

## 概览

Paseo 0.20.2 恢复了受监督模式下通过 MCP 工具创建 Pi Agent 和跨提供方 Agent 的能力。调用方的 Agent 运行环境仍负责审批。

## Bugfix / Security

- Claude 的 `auto`、`default` 和 `acceptEdits` 等受监督模式恢复了上述创建流程。Agent 自行提升权限仍受阻止。
