---
title: Paseo 0.7.0 更新总结
description: Paseo 0.7.0 的中文更新总结、原始 Changelog 与简体中文翻译。
---

<ReleaseCard
  software="Paseo"
  version="0.7.0"
  date="2026-08-31"
  repository-url="https://github.com/getpaseo/paseo"
  docs-url="https://paseo.sh/"
  release-url="https://github.com/getpaseo/paseo/releases/tag/v0.7.0"
/>

## 概览

Paseo 0.7.0 将项目许可证切换为 **Apache-2.0** ([#3944](https://github.com/getpaseo/paseo/pull/3944))，并带来涵盖远程 SSH 守护进程连接、Git 仓库插件生态、插件宿主 UI/SDK、命令中心增强以及流式渲染与启动性能的大规模更新，同时修复了 33 项覆盖桌面、Web、Android、iOS 与多提供方的稳定性缺陷。

## New Feature

- **许可证与界面行为调整**：项目许可证改为 Apache-2.0 ([#3944](https://github.com/getpaseo/paseo/pull/3944))；`Cmd/Ctrl+E` 改为仅切换资源管理器显示/隐藏 ([#3896](https://github.com/getpaseo/paseo/pull/3896))；移动端默认正文文字大小由 15px 调整为 16px ([#4111](https://github.com/getpaseo/paseo/pull/4111))。
- **SSH 远程守护进程**：桌面端与 CLI 支持通过 SSH 连接已有远程守护进程 ([#3989](https://github.com/getpaseo/paseo/pull/3989))。
- **Git 插件与扩展平台**：支持直接从 Git 仓库安装和更新插件 ([#3920](https://github.com/getpaseo/paseo/pull/3920))，新增插件时间线转换渲染 ([#3940](https://github.com/getpaseo/paseo/pull/3940))、消息输入框胶囊组件（composer-pill）扩展 ([#3956](https://github.com/getpaseo/paseo/pull/3956))、宿主 UI 基础组件与图标 ([#3967](https://github.com/getpaseo/paseo/pull/3967), [#3903](https://github.com/getpaseo/paseo/pull/3903))、插件至 Agent/工作区导航 ([#3901](https://github.com/getpaseo/paseo/pull/3901))、主题语义色 ([#3898](https://github.com/getpaseo/paseo/pull/3898))、公开 SDK 项目列表 ([#3899](https://github.com/getpaseo/paseo/pull/3899)) 与 Agent SDK 会话命令 ([#3719](https://github.com/getpaseo/paseo/pull/3719))。
- **工作流与阅读体验**：命令中心新增工作区管理/布局操作与按 PR/MR 编号搜索 ([#3013](https://github.com/getpaseo/paseo/pull/3013), [#3008](https://github.com/getpaseo/paseo/pull/3008))；工具调用展示更易读 ([#4066](https://github.com/getpaseo/paseo/pull/4066))；工作区与时间线图片支持缩放与平移 ([#4032](https://github.com/getpaseo/paseo/pull/4032))；支持在桌面编辑器直接打开子文件夹 ([#3615](https://github.com/getpaseo/paseo/pull/3615))；新增 Astro 语法高亮 ([#3997](https://github.com/getpaseo/paseo/pull/3997))、F-Droid 发布元数据 ([#2501](https://github.com/getpaseo/paseo/pull/2501)) 以及 GitLab/Gitea 检查的手动/需操作/警告状态 ([#2337](https://github.com/getpaseo/paseo/pull/2337))。

## Performance

- 助手文本按稳定视觉速率流式渲染，减少成块跳动 ([#3612](https://github.com/getpaseo/paseo/pull/3612))；优先绘制已缓存对话，避免被无关缓存恢复和网络请求阻塞 ([#3907](https://github.com/getpaseo/paseo/pull/3907))。
- 普通 Agent 会话间复用单个 OpenCode 辅助进程 ([#4009](https://github.com/getpaseo/paseo/pull/4009))，并在冷启动和常规轮询阶段统一采用配额内批量查询 GitHub PR 状态 ([#3825](https://github.com/getpaseo/paseo/pull/3825), [#4025](https://github.com/getpaseo/paseo/pull/4025))。

## Bugfix / Security

- **崩溃与守护进程稳定性**：修复 Claude/OMP JSONL 进程写入中关闭导致的守护进程崩溃 ([#4048](https://github.com/getpaseo/paseo/pull/4048))、Android 首条消息键盘重启崩溃 ([#4044](https://github.com/getpaseo/paseo/pull/4044))、iPad 桌面布局模型选择器崩溃 ([#3992](https://github.com/getpaseo/paseo/pull/3992))、Git 排队阻塞重连 ([#3945](https://github.com/getpaseo/paseo/pull/3945)) 及 Pi/OMP 启动 30 秒超时 ([#4008](https://github.com/getpaseo/paseo/pull/4008))。
- **消息输入框与听写**：修复移动端长草稿控件遮挡、Web/Electron 提交失焦、返回后高度闪烁、Android 蓝牙音频通话路由残留、放弃部分转写后重试超时及即时提交漏字问题 ([#4051](https://github.com/getpaseo/paseo/pull/4051), [#4067](https://github.com/getpaseo/paseo/pull/4067), [#4069](https://github.com/getpaseo/paseo/pull/4069), [#4065](https://github.com/getpaseo/paseo/pull/4065), [#3968](https://github.com/getpaseo/paseo/pull/3968))。
- **提供方、工作区与 Git**：修复 OpenCode 子会话提示词缺失、ACP Agent 终端能力误报、已取消 Claude 权限卡片残留、Grok 统一计费周用量显示、归档 Agent/工作区状态错乱、Git 提交与 squash merge 绕过签名 ([#3976](https://github.com/getpaseo/paseo/pull/3976))、长对话回退重放、iOS 原生插件回调、旧版构建误删新版设置以及差异滚动顺序与变更树不一致等问题。
