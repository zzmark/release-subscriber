---
title: Paseo 0.15.0 更新总结
description: Paseo 0.15.0 的中文更新总结、原始 Changelog 与简体中文翻译。
---

<ReleaseCard
  software="Paseo"
  version="0.15.0"
  date="2026-11-03"
  repository-url="https://github.com/getpaseo/paseo"
  docs-url="https://paseo.sh/"
  release-url="https://github.com/getpaseo/paseo/releases/tag/v0.15.0"
/>

## 概览

Paseo 0.15.0 让终端程序能够跨守护进程重启、崩溃及受支持的更新继续运行，并提供默认关闭的 Agent 恢复选项，使中断的 Agent 在原有对话中继续工作。移动端终端改用原生渲染，新增文本选择手柄，重新连接时可恢复最多 10,000 行终端历史。

首次从 0.14.0 升级仍会关闭终端；终端保留功能在新守护进程安装后生效，Windows 桌面应用升级也仍会关闭终端。Agent 恢复需在主机设置 → Agent 中启用 **重启后恢复 Agent（Resume agents after restart）**，恢复时发送 `Resume working.` 或自定义提示词。

## Breaking Change

- 降级至 0.14.0 前，必须恢复备份的 `config.json`，或移除已保存的 Agent 恢复和用量检查设置。

## New Feature

- 新增终端进程保留与可选的 Agent 重启恢复；可将回复中已识别的 Agent 命令插入消息输入框草稿；主机暂时断开连接时保留插件界面和本地状态。
- 移动端终端替换文本渲染方式以对齐中日韩字符、emoji、样式文本和光标列，iOS 与 Android 新增可拖动的文本选择手柄，重连时恢复最多 10,000 行终端回滚历史；手机和平板支持跟随系统方向旋转。
- 通过 `.worktreeinclude` 选择要复制到新 worktree 的忽略文件，在初始化设置和 Agent 启动前完成复制。插件可用 `worktree.create.before` 指定 worktree 位置和创建选项；新增 `server.addHook`，并在工作区初始化设置和 Agent 启动前等待 `worktree.create.after` 执行完毕。
- 守护进程统一支持 `HTTP_PROXY`、`HTTPS_PROXY` 和 `NO_PROXY`，直连的“主机”字段支持输入 `host:port` 或粘贴 URL。子 Agent 活动在独立面板中展示，用量显示精确重置时间与倒计时并支持按主机完全禁用。

## Performance

- 复用正在运行的 OpenCode v2 服务，导入或重新打开会话时分页加载 Codex 历史记录，并在重新打开已缓存聊天时不再重复读取和保留未使用的 Codex 历史副本。
- 仅在显示用量时获取用量数据；插件通过缩小客户端包及跨重连、应用启动复用缓存减少下载量，流式快照用完即释放。
- 向应用发送前截断过大的聊天条目（含大型工具结果和嵌入数据），并将大型守护进程响应拆分到多个中继帧中以避免超限断连。

## Bugfix / Security

- 修复 Claude 对话回退、重新打开后恢复子 Agent 时的重复行和回复缺失，以及 Claude 设置文件被 Paseo 启动设置覆盖丢弃的问题；修复引导消息在轮次启动期间替换原始提示词的问题。
- 修复无提示词创建的 Codex Agent 在运行时重新打开后失败、保留名称的自定义 Codex 提供方异常，以及 ACP 启动错误延迟报告和分批命令导致技能缺失的问题。
- 修复 Pi 工具结果图片缺失、已完成的 Pi 与 Claude 子 Agent 状态错误、复用插件子 Agent 显示旧状态、新 Agent 立即显示为已完成，以及回退插件对话后已丢弃消息重现的问题。
- 修复 Android 后台折叠/展开及旋转后的布局尺寸、移动端聊天状态被页眉遮挡、侧栏订阅释放后的标题与状态更新、折叠分组中当前工作区不可见、相对聊天链接指向错误文件、跨窗口删除 Agent 后标签页无法关闭及窗口隐藏期间切换主题后文本颜色未更新的问题。
- 修复非 Mac 键盘通过普通 HTTP 访问时的终端 Ctrl+V 粘贴、网页菜单尺寸回跳、分栏分隔线拖动偏移、历史加载失败后反复打开提供方运行时（改为提供“重试”操作）、MiniMax Code 目录命令选择可执行文件、原生文件系统监视器启动延迟漏报 Git 更新，以及向 Codex 和 Pi 传递内置技能参数错误的问题。
