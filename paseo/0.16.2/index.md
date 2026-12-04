---
title: Paseo 0.16.2 更新总结
description: Paseo 0.16.2 的中文更新总结、原始 Changelog 与简体中文翻译。
---

<ReleaseCard
  software="Paseo"
  version="0.16.2"
  date="2026-11-18"
  repository-url="https://github.com/getpaseo/paseo"
  docs-url="https://paseo.sh/"
  release-url="https://github.com/getpaseo/paseo/releases/tag/v0.16.2"
/>

## 概览

Paseo 0.16.2 修复归档工作区时丢失提交、桌面端更新后旧守护进程继续运行，以及变更执行权限后 Hub 断开连接的问题。

## Performance

- Git 文件监视器超时后停止反复扫描大型仓库；创建 worktree 时避免扫描未在 `.worktreeinclude` 中列出的大型忽略目录。

## Bugfix / Security

- 修复归档工作区时丢失分离 HEAD 状态下的 worktree 提交，以及 `paseo workspace create --path .` 使用本地守护进程目录而非调用者当前目录的问题。
- 修复桌面端更新后旧守护进程仍在运行、渲染进程意外退出后窗口保持空白，以及单条主机记录读取失败导致已保存主机消失的问题。
- 修复 Claude 后台任务通知触发的回复折叠异常、Steer 取消上下文压缩，以及 MCP 遗漏空闲 Agent 后台任务信息的问题。
- 修复 AFS 等文件系统拒绝创建 Unix 套接字时无法打开终端，以及文件下载失败和导入会话滚动位置丢失等界面问题。
