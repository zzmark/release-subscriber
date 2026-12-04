---
title: Paseo 0.16.1 更新总结
description: Paseo 0.16.1 的中文更新总结、原始 Changelog 与简体中文翻译。
---

<ReleaseCard
  software="Paseo"
  version="0.16.1"
  date="2026-11-17"
  repository-url="https://github.com/getpaseo/paseo"
  docs-url="https://paseo.sh/"
  release-url="https://github.com/getpaseo/paseo/releases/tag/v0.16.1"
/>

## 概览

Paseo 0.16.1 修复 Claude Bypass 跳过必需权限卡片的问题，并改善 Claude 访问令牌续订期间的会话稳定性。本版也修复了 OpenCode 的问题交互、变更面板检测和守护进程重启后的完成通知。

## Bugfix / Security

- 修复 `permissions.ask` 规则或返回 `ask` 的钩子要求确认时，Claude Bypass 跳过权限卡片的问题；修复刷新模型列表导致正在续订过期访问令牌的 Claude Code 会话失败的问题。
- 修复 OpenCode 在新消息引导当前轮次后无法回答或关闭问题的情况，并修复 Pi 和 OMP 模型名称中的斜杠及前缀被截断的问题。
- 修复文件在暂存的同一秒内再次保存且大小未变时变更面板遗漏该编辑的问题；修复守护进程重启后等待结果和完成通知错误合并 Agent 自行发起回复与上一条回复的问题。
- 修复触屏笔记本的控件尺寸、网页版主机密码字段、已读状态更新失败后的提示，以及仅读取历史的 Codex 对话未从守护进程卸载的问题。
