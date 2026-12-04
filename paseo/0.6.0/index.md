---
title: Paseo 0.6.0 更新总结
description: Paseo 0.6.0 的中文更新总结、原始 Changelog 与简体中文翻译。
---

<ReleaseCard
  software="Paseo"
  version="0.6.0"
  date="2026-08-25"
  repository-url="https://github.com/getpaseo/paseo"
  docs-url="https://paseo.sh/"
  release-url="https://github.com/getpaseo/paseo/releases/tag/v0.6.0"
/>

## 概览

Paseo 0.6.0 重新梳理了工作区与资源管理器布局：默认恢复包含“文件”和“变更”视图的专用资源管理器侧边栏，将侧边打开的内容独立为可关闭的普通工作区窗格，并在平板端恢复可调宽度的组合资源管理器停靠栏。同时新增独立差异标签页、按操作粒度定制面板打开位置、资源管理器拖拽建标签页以及 Windows/Linux 自定义窗口控件，并修复了 OpenCode 启动阶段的事件流连接与就绪时序问题。

## New Feature

- 默认恢复包含“文件”与“变更”视图的专用资源管理器侧边栏，并将侧边打开的内容改为可关闭的普通工作区窗格；平板端恢复可调整大小的组合资源管理器停靠栏 ([#3826](https://github.com/getpaseo/paseo/pull/3826))。
- 新增按操作粒度的打开位置设置，支持分别配置文件、变更、子 Agent 和 PR 在主面板或侧边打开 ([#3826](https://github.com/getpaseo/paseo/pull/3826))。
- 在资源管理器中支持为兼容的文件、差异视图、Agent、终端、PR 和插件面板新建标签页与拖拽打开 ([#3826](https://github.com/getpaseo/paseo/pull/3826))。
- 新增独立差异标签页，并在变更面板中保留可持久化的行内差异模式选项；新增 Windows 和 Linux 自定义窗口控制按钮 ([#3826](https://github.com/getpaseo/paseo/pull/3826))。

## Bugfix / Security

- 修复首次事件流连接在启动期间停滞导致 OpenCode 轮次失败的问题 ([#3814](https://github.com/getpaseo/paseo/pull/3814))。
- 修复在提供方报告连接就绪前就开始执行 OpenCode 提示词的问题 ([#3821](https://github.com/getpaseo/paseo/pull/3821))。
