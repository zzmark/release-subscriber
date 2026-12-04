---
title: Paseo 0.19.1 更新总结
description: Paseo 0.19.1 的中文更新总结、原始 Changelog 与简体中文翻译。
---

<ReleaseCard
  software="Paseo"
  version="0.19.1"
  date="2026-12-03"
  repository-url="https://github.com/getpaseo/paseo"
  docs-url="https://paseo.sh/"
  release-url="https://github.com/getpaseo/paseo/releases/tag/v0.19.1"
/>

## 概览

Paseo 0.19.1 将 Agent 消息和子 Agent 完成通知的默认模式改为 `steer`。提供方不支持在轮次中途引导时，系统改用 `queue`，当前轮次可以继续运行。

## Bugfix / Security

- 修复直接发送引导或中断提示词时清除队列中已有消息和完成通知的问题。
- 修复遇到暂时的派发错误或运行启动超时后丢弃整批排队消息的问题。
- 修复 Claude 将排队的引导消息作为单独轮次执行时，父 Agent 未收到后续完成通知的问题。
