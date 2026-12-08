---
title: Paseo 0.20.0 更新总结
description: Paseo 0.20.0 的中文更新总结、原始 Changelog 与简体中文翻译。
---

<ReleaseCard
  software="Paseo"
  version="0.20.0"
  date="2026-12-07"
  repository-url="https://github.com/getpaseo/paseo"
  docs-url="https://paseo.sh/"
  release-url="https://github.com/getpaseo/paseo/releases/tag/v0.20.0"
/>

## 概览

Paseo 0.20.0 增加 LaTeX 数学公式渲染、快速切换工作区、即时修改守护进程密码和插件快捷键，并缩减网页入口包及远程同步流量。使用 MCP 服务器的 Claude Code 会话升级前须将 Claude Code 更新到至少 2.1.326。

## Breaking Change

- 配有 MCP 服务器的 Claude Code 会话要求 Claude Code 2.1.326 或更新版本。Paseo 通过标准输入传递 MCP 凭据，并拒绝旧版本。
- 新建 worktree 时，若未指定基准分支，将使用仓库远程跟踪的默认分支作为起点和对比基准。

## New Feature

- 桌面端、网页端和移动端在聊天、计划、文件预览及 PR 中默认渲染 LaTeX。快捷键可切回上一工作区，长按可从最近工作区中选取。
- 在设备页或 CLI 中可即时更新守护进程密码，无需重启。命令中心能分别浏览模型、配置档案、文件和主题，插件也可以注册快捷键。
- 插件可用 `<AgentChat>` 嵌入实时会话，用 `<HtmlFrame>` 渲染沙箱中的交互式 HTML，并在打包后的 macOS 桌面端通过 Plugin Helper 加载原生扩展。
- Oh My Pi 新增独立配额来源。工作区和 Agent 的插件面板可通过插件定义的参数 Schema 与标识键管理标签页。

## Performance

- 大型 WebSocket 帧自动压缩，受保护的中继流量采用二进制帧，同步与差异带宽用量最多减少 80%。
- 冷启动只执行首屏代码。网页端语言资源、图标、Mermaid 图表、终端与文件面板按需加载，网页入口包缩小超过 8 MiB。启动守护进程后，优先加载侧栏可见、置顶和最近使用工作区的 Git 状态及 PR 标记。

## Bugfix / Security

- Agent MCP 工具强制核查调用关系、跨提供方的权限上限及 `paseo.*` 保留标签，阻止 Agent 自行批准权限或提升权限。桌面浏览器自动化的标签页、文件上传、宿主机路由和浏览器配置仅限当前宿主机与工作区。
- 统一应用内链接路由，自定义应用协议逐项确认，并阻止 `javascript:`、`data:` 和 `file:` 协议。下载的本地语音模型解包前会核验 SHA-256 和文件大小。
- 修复中继断开后回复长期停留在流式状态、守护进程重启后丢失缓冲的 PR 与 MR 更新，以及 Windows 中 ACP 取消进程可能死锁的问题。
- 修复重开 Codex 会话时覆盖模型和推理设置、OpenCode v2 压缩上下文未命中缓存、以及 Oh My Pi 启动失败阻塞提供方探测等问题。
