---
title: Paseo 0.21.5 更新总结
description: Paseo 0.21.5 的中文更新总结、原始 Changelog 与简体中文翻译。
---

<ReleaseCard
  software="Paseo"
  version="0.21.5"
  date="2026-12-15"
  repository-url="https://github.com/getpaseo/paseo"
  docs-url="https://paseo.sh/"
  release-url="https://github.com/getpaseo/paseo/releases/tag/v0.21.5"
/>

## 概览

Paseo 0.21.5 聚焦修复 Claude Code 旧版二进制启动兼容性、OMP 长流式回复与共享守护进程生命周期问题，以及问题卡片滚动、流式消息拆分、纯 HTTP Web 端复制与插件本地化搜索问题，并移除了已下线的 Agoragentic 提供方条目。

## Bugfix / Security

- 修复在较旧或组织托管的 Claude Code 二进制文件（`< 2.1.326`）上启动会话失败的问题，改为在进程内运行 Paseo 内置工具并在跳过已配置的外部 MCP 服务器时发出警告（升级或依赖外部 MCP 服务的环境需留意版本要求）。
- 修复 OMP Agent 在长流式回复轮次中途退出（改为增量消息更新）以及关闭空闲 OMP 会话误停共享 OMP 守护进程导致其他会话无法持久化转录记录的问题。
- 修复较高的 Agent 问题卡片内容滚出视野（改为内部滚动并固定**忽略**与**提交**按钮）、流式回复途中插入通知或插件条目导致消息被拆分、纯 HTTP Web 端无 Clipboard API 时插件复制按钮失效，以及**已安装**插件标签页未展示及检索本地化描述的问题，并从**添加提供方**中移除已下线的 Agoragentic。
