---
title: Paseo 0.22.3 更新总结
description: Paseo 0.22.3 的中文更新总结、原始 Changelog 与简体中文翻译。
---

<ReleaseCard
  software="Paseo"
  version="0.22.3"
  date="2026-12-22"
  repository-url="https://github.com/getpaseo/paseo"
  docs-url="https://paseo.sh/"
  release-url="https://github.com/getpaseo/paseo/releases/tag/v0.22.3"
/>

## 概览

Paseo 0.22.3 将内置 `@anthropic-ai/claude-agent-sdk` 升级至 `0.3.354`，在 Claude Code 2.1.354 及更高版本上为内置目录加入 Claude Opus 5.6 与 Sonnet 5.6，并修复自定义 Claude 次版本模型标签回退及 Mistral Vibe OIDC 账号用量统计缺失的问题。

## New Feature

- 在 Claude Code 2.1.354 及更高版本的内置 Claude 目录中新增 Claude Opus 5.6（默认模型，支持快速模式）和 Claude Sonnet 5.6，同时将 Opus 5.5 与 Sonnet 5.5 标记为上一代发布版本，并将 `@anthropic-ai/claude-agent-sdk` 从 `0.3.326` 更新至 `0.3.354`。

## Bugfix / Security

- 修复未识别次版本号的自定义 Claude 模型（如 `claude-opus-5-6`）在对话完成一轮后于消息输入框选择器中回退为主模型标签的问题。
- 修复在 macOS、Linux 和 Windows 上使用 `VIBE_TOKEN_STORE=file` 时，通过 OIDC 登录的 Mistral Vibe 3.2.7 账号在“用量”中缺失的问题。
