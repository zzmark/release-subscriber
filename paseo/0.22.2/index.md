---
title: Paseo 0.22.2 更新总结
description: Paseo 0.22.2 的中文更新总结、原始 Changelog 与简体中文翻译。
---

<ReleaseCard
  software="Paseo"
  version="0.22.2"
  date="2026-12-21"
  repository-url="https://github.com/getpaseo/paseo"
  docs-url="https://paseo.sh/"
  release-url="https://github.com/getpaseo/paseo/releases/tag/v0.22.2"
/>

## 概览

Paseo 0.22.2 新增基于 `vibe-acp` 的内置 Mistral Vibe 提供方与用量追踪、插件侧栏页脚图标 API 以及 `workflow_v2` Hub 触发器格式支持，通过缓存时间线匹配与批量化子 Agent 和 GitHub Enterprise PR 轮询提升响应速度，并包含覆盖界面交互、语音听写、多提供方行为、Git 与持久化安全的 55 项修复。

## New Feature

- **内置 Mistral Vibe 提供方与用量**：基于 `vibe-acp` 集成 Mistral Vibe，支持审批模式、按模型划分的思考级别以及配置与登录诊断，并在“用量”弹窗中加入 Mistral Vibe 套餐用量与额外用量追踪。
- **插件与 Hub 扩展**：新增 `client.addSidebarFooterIcon` 和 `SidebarFooterIcon`，允许插件向侧栏页脚添加带徽标的紧凑型图标按钮；`paseo hub export` 与 `paseo hub run` 支持 `workflow_v2` 及后续 Hub 触发器格式。
- **本地化补充**：将剩余“设置”板块、主机导航、Git 提示与工作区标签译为简体中文，并补齐工作区标签移除确认与引导页项目选择按钮的俄语、阿拉伯语复数形式。

## Performance

- 缓存时间线行匹配结果，显著加快打开包含长轮次的聊天会话的速度。
- 扫描运行中的提供方子 Agent 时跳过空闲父 Agent 并批量读取活跃父 Agent；针对同一主机上已认证的 GitHub Enterprise 仓库批量执行 PR 发现与检查轮询。

## Bugfix / Security

- **路径优先级、校验与持久化保护**：Windows 可执行文件查找不再优先于靠前 `PATH` 目录搜索工作进程当前工作目录；无法读取或损坏的 `projects.json` 不再加载为空并在下次写入时覆盖；`paseo archive`、`paseo agent detach` 与 `paseo agent reload` 拒绝歧义 ID 前缀；守护进程严格按客户端 `Accept-Encoding` 提供压缩网页资源；CLI 整数选项拒绝小数或带后缀的值而非静默截断；修正 `list_profiles` MCP 工具对 `create_agent` 参数层级的说明。
- **界面、窗口与语音听写修复**：修复打开空闲或重启后聊天隐藏模式选择器与**回退**菜单、回退丢弃附件、剪贴板图文混合粘贴丢弃文本、`Cmd/Ctrl+1`–`9` 切回终端未聚焦、命令中心按 `Ctrl+W` 误关 Linux/Windows 窗口、网页与桌面端 Mermaid 甘特图固定 240 px 宽度、高密度单行 JSON 卡死 Android，以及听写停止时丢音/重复与内置英文指令偏置非英语识别的问题。
- **提供方、Git 与订阅可靠性修复**：修复 Claude Code 自动压缩后首个工具调用卡住、Codex 引导复用轮次阻塞**立即发送**及 `UserPromptSubmit` 钩子拒绝静默、Pi 与 OMP 搜索详情、工作流子 Agent、重启恢复意图与 MCP 工具重复通知、ACP 模型切换思考级别同步、Antigravity 与 Goose 异常，以及文件资源管理器空格文件名裁切、`diff.suppressBlankEmpty=true` 行号偏移、`log.showRoot=false`、带过滤条件的目录同步墓碑误标、跨主机持久化订阅断线补发与定时任务重启丢失下次运行时间等问题。
