---
title: Paseo 0.22.1 更新总结
description: Paseo 0.22.1 的中文更新总结、原始 Changelog 与简体中文翻译。
---

<ReleaseCard
  software="Paseo"
  version="0.22.1"
  date="2026-12-19"
  repository-url="https://github.com/getpaseo/paseo"
  docs-url="https://paseo.sh/"
  release-url="https://github.com/getpaseo/paseo/releases/tag/v0.22.1"
/>

## 概览

Paseo 0.22.1 是针对 `0.22.0` 的稳定补丁版本，主要修复了 Antigravity 嵌套子 Agent 会话导致提供方连接意外关闭、iOS 与 Android 聊天渲染闪烁及跳页，以及插件类型检查缺少 `zod-aot` 模块的问题。

## Bugfix / Security

- 修复在恢复含嵌套子 Agent 的会话，或子 Agent 的下级子 Agent 尚未发现完成即被关闭时，Antigravity 提供方连接关闭并中断全部 Antigravity Agent 的问题。
- 修复 iOS 和 Android 上消息首次出现时 Markdown 短暂渲染为空白，以及切换至落后超过一页的缓存聊天时视口闪烁空白或先跳回旧轮次的问题。
- 修复对基于 `@getpaseo/plugin` 或 `@getpaseo/protocol` 0.22.0 的插件执行类型检查时出现 `Cannot find module 'zod-aot'` 类型错误的问题。
