---
title: Paseo 0.21.4 更新总结
description: Paseo 0.21.4 的中文更新总结、原始 Changelog 与简体中文翻译。
---

<ReleaseCard
  software="Paseo"
  version="0.21.4"
  date="2026-12-15"
  repository-url="https://github.com/getpaseo/paseo"
  docs-url="https://paseo.sh/"
  release-url="https://github.com/getpaseo/paseo/releases/tag/v0.21.4"
/>

## 概览

Paseo 0.21.4 是一个性能改进与缺陷修复版本，优化了启用 MCP 的 Pi 会话启动流程、调度器定时任务读取以及长历史 Agent 发送提示词的延迟，并集中修复了插件系统、Windows 更新/文件锁、Claude Code、Codex、Antigravity 及 GitHub PR 监视的 25 项问题。

## Performance

- 启用 MCP 的 Pi 会话改为单次启动，省去一次性的预探测进程开销。
- 调度器不再在每个调度周期重复读取未变更的定时任务文件；修复向长历史记录 Agent 发送提示词时出现数秒卡顿的问题。

## Bugfix / Security

- **插件与多端修复**：修复插件 `<AgentChat>` 模型选择器长期显示加载中、守护进程重启后追加时间线报 `Unknown agent`、插件更新推荐回退旧版本及 Windows 移动暂存插件遇文件锁失败的问题；修复 Windows 安装程序未关闭单实例进程、守护进程停止或更新时残留终端工作进程、桌面端新开浏览器标签页被覆盖、分栏关闭标签页焦点乱跳及隐藏标签页回切跳动问题。
- **Agent 提供方与协调修复**：修复恢复 Claude Code 会话丢失系统提示词、Codex 模型分页截断与共享主目录重复导入/误归档、Pi `/compact` 期间丢失提示词、Antigravity 版本检查失败后持续不可用及 CLI 1.5.15+ 恢复后丢失实时更新、GitHub PR 监视在替代运行取消后不报通过与移出合并队列无通知，以及 `send_agent_prompt` 排队接收方被归档后不通知调用方等问题。
