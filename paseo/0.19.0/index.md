---
title: Paseo 0.19.0 更新总结
description: Paseo 0.19.0 的中文更新总结、原始 Changelog 与简体中文翻译。
---

<ReleaseCard
  software="Paseo"
  version="0.19.0"
  date="2026-12-03"
  repository-url="https://github.com/getpaseo/paseo"
  docs-url="https://paseo.sh/"
  release-url="https://github.com/getpaseo/paseo/releases/tag/v0.19.0"
/>

## 概览

Paseo 0.19.0 将聊天记录和排队消息保存在主机上，支持在保留对话的同时切换提供方。升级前请核对 Node.js 版本、中继客户端版本和工作区服务地址。

## Breaking Change

- Paseo CLI 和守护进程要求 Node.js 22.16.0 或更高版本。
- 中继连接默认要求[受保护的端到端加密](https://paseo.sh/docs/security)，低于 0.13.0 的应用无法通过中继连接。
- 工作区服务改用 `localhost:<port>`，移除了 `*.localhost` 服务地址。

## New Feature

- 可在聊天中途切换提供方；主机持久保存排队消息，重新加载应用、切换设备或重启守护进程后仍能保留。
- Agent 工具由统一开关管理，默认开启；设备设置显示已连接客户端、主机和各自的访问范围。
- 桌面浏览器标签页支持独立配置文件；可从“脚本”菜单通过隧道分享工作区服务，并保留开发服务器的实时重载连接。
- 插件页面新增评分卡和更新历史；运行插件代码前，应用会在每台主机上询问一次。

## Performance

- 简化状态、加载和工具调用动画，降低 Agent 运行期间的 CPU、GPU 和电池用量。
- 流式回复按最终格式逐步显示，长回复渲染不会随内容增长而放慢；移动端冷启动后也能更快显示上次打开的工作区。

## Bugfix / Security

- 修复聊天重连延迟、终端重连后停止输出、部分提供方的会话与用量异常，以及 Windows 关闭终端后进程残留。
- 桌面浏览器默认拒绝网页使用摄像头、麦克风和位置等权限；守护进程限制对自身状态文件的访问，并在已保存主机的守护进程密钥变化时发出警告。
- 加强 PR 内容、派生仓库 worktree 及定时任务路径的访问限制。
