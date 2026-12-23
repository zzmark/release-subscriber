---
title: Paseo 0.21.2 更新总结
description: Paseo 0.21.2 的中文更新总结、原始 Changelog 与简体中文翻译。
---

<ReleaseCard
  software="Paseo"
  version="0.21.2"
  date="2026-12-13"
  repository-url="https://github.com/getpaseo/paseo"
  docs-url="https://paseo.sh/"
  release-url="https://github.com/getpaseo/paseo/releases/tag/v0.21.2"
/>

## 概览

Paseo 0.21.2 在命令中心合并了已归档工作区与 Agent 标签页，为桌面端和 Web 端带来链接悬停目标预览与长对话大纲导轨，并在移动端侧栏加入用量摘要；同时围绕 Electron 44.12.2、Node 22.24.0、`@modelcontextprotocol/sdk` 1.32.2、环境变量校验、日志脱敏及 Android 稳定性实施了多项安全与质量修复。

## Breaking Change

- 当 `PASEO_RELAY_USE_TLS` 或 `PASEO_RELAY_PUBLIC_USE_TLS` 配置为无法识别的值，或 `PASEO_PASSWORD` 仅包含空白字符时，守护进程现会直接拒绝启动；同时移除了守护进程中未使用的 `/public` 静态文件路由。
- `@getpaseo/plugin` 的精确 `zod` 对等依赖版本从 `4.4.3` 调整为 `4.6.7`，已发布的 `@getpaseo/*` 包依赖均锁定为精确版本。

## New Feature

- 命令中心新增统一**已归档**标签页（通过侧栏底部“已归档”按钮打开），同时展示已归档工作区与 Agent；桌面端与 Web 端支持悬停或 Tab 聚焦查看聊天链接目标地址，并为超过 24 条提示词的长对话提供可滚动大纲导轨。
- 移动端侧栏新增用量摘要；顶层 MCP 客户端调用 `send_agent_prompt` 新增 `queue` 选项；运行中的轮次在提示词下方以展开摘要展示工作过程，工具调用行不再反复重组。

## Performance

- 切换标签页、重新加载应用或重新打开聊天与文件预览时，不再重复下载未发生变化的图片资源。

## Bugfix / Security

- **安全与供应链加固**：Paseo Desktop 升级至 Electron 44.12.2（包含上游安全修复、最新时区数据及 `America/Vancouver` 时区显示修正）；更新 `ws`（8.23.2）、`undici`（7.30.5）、`body-parser`（1.20.9）及 Docker 基础镜像至 Node 22.24.0，并基于仓库 lockfile 安装守护进程依赖；`@modelcontextprotocol/sdk` 升至 1.32.2 限制 HTTP/SSE MCP 仅同源重定向；检出 PR/MR 前强制校验 GitHub/GitLab/Gitea 派生仓库信息并支持子路径 Gitea 实例；停止向守护进程日志写入 OpenCode 运行时及提供方环境变量值。
- **稳定性与多端修复**：修复六项 Android 崩溃场景（屏幕刷新、折叠/旋转/切换主题、关闭加载中标签页后切主题、大工作区切后台、异常多点触控及无效 SVG 图标）；修复 OS 崩溃后 Agent 记录零填充消失、iOS/iPadOS 直连方括号 IPv6 返回 403、macOS `PATH` 中存在其他 `lsof` 导致远程浏览器标签页失败、桌面浏览器 `User-Agent` 触发网站拦截、GitButler `.worktreeinclude` 重复符号链接、窄窗口回车发送与模型选择器裁剪，以及插件模态框死锁与手机端插件视图遮挡问题。
