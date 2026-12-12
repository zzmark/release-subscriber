---
title: Paseo 0.20.3 更新总结
description: Paseo 0.20.3 的中文更新总结、原始 Changelog 与简体中文翻译。
---

<ReleaseCard
  software="Paseo"
  version="0.20.3"
  date="2026-12-09"
  repository-url="https://github.com/getpaseo/paseo"
  docs-url="https://paseo.sh/"
  release-url="https://github.com/getpaseo/paseo/releases/tag/v0.20.3"
/>

## 概览

Paseo 0.20.3 新增用量余额置顶与 MCP 工具调用详情展示，精简主机级 `list_agents` 与 `list_workspaces` 输出并拆分出 `inspect_workspace`，同时加快长 Claude 会话及 Pi、OMP 会话列表加载，并修复 Codex 停止卡死与多项 UI、Git 问题。

## New Feature

- 支持置顶 Claude 额外用量、Codex 额度与 OpenRouter 消费等余额项，侧栏用量摘要单行显示不下时自动换行。
- 为 Claude、Codex、OpenCode、Pi、OMP 及 ACP 提供方的 MCP 工具调用与审批卡片显示 MCP 服务器和工具名称。
- `list_agents` 与 `list_workspaces` 改为返回跨主机的精简可搜索结果，完整工作区详情改由新增的 `inspect_workspace` 工具提供；停靠侧栏改为鼠标按下即打开工作区；插件新增 `client.addChatFooterItem` 在聊天底部渲染条目。

## Performance

- 加快打开和重新加载包含大量工具调用的长 Claude 会话的速度。
- 在“导入会话”中跳过其他工作区的会话文件，加快 Pi 和 OMP 会话列表加载。
- 降低 Claude 用量轮询频率，并在用量数据源短暂限流时保留最近一次读数。

## Bugfix / Security

- 改用语音识别模式改进 Android 听写转写效果，修复兼容 OpenAI 的 TTS 返回非 24 kHz PCM 音频时语音播报变慢、音调变低的问题。
- 修复 Codex 未完成停止后拒绝新提示词的问题并支持二次停止终止卡住进程，修复非零退出码未展示、拒批显示重复失败行及推理强度选项不匹配的问题，以及 OpenCode v2 忽视 `ask` 规则直接执行 Paseo 工具的问题。
- 修复浏览器后退/前进导航重启插件、Web 与桌面端切回系统主题后不跟随系统切换、数学公式含 `=`/`+` 行渲染异常、macOS 符号链接文件夹误判为文件、无 `/-/` 路径的自托管 GitLab 创建 MR 失败，以及 2 月 29 日定时任务无法保存的问题。
