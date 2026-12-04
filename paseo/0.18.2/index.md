---
title: Paseo 0.18.2 更新总结
description: Paseo 0.18.2 的中文更新总结、原始 Changelog 与简体中文翻译。
---

<ReleaseCard
  software="Paseo"
  version="0.18.2"
  date="2026-11-30"
  repository-url="https://github.com/getpaseo/paseo"
  docs-url="https://paseo.sh/"
  release-url="https://github.com/getpaseo/paseo/releases/tag/v0.18.2"
/>

## 概览

Paseo 0.18.2 重新设计了桌面端和手机端的模型选择器，新增文件树筛选与文件操作。CLI 启动时只加载所请求的命令，Claude 和 Codex 用量会在轮次完成时刷新。无人值守的 Hub Agent 及其子 Agent 现会自动拒绝意外的权限请求，避免等待到超时。

## New Feature

- 桌面端模型选择器采用双栏布局并支持跨提供方搜索；手机端可在选择器中调整思考级别，设置页可查看各提供方的模型列表。
- 支持按名称筛选文件树，并从聊天文件链接、文件标签页和侧栏定位、打开、下载文件或复制路径。
- ACP 插件提供方可使用 Paseo 的问题卡片；OMP Agent 可单独停止后台任务；插件支持通过 HTTP 隧道发布服务。

## Performance

- 按需加载 CLI 命令，启动速度提升至原来的 7 到 22 倍。
- 移除缓存会话记录在内存中的重复副本，并在加载配置前筛选工作区，降低内存占用并加快工作区查找。
- Claude 和 Codex 用量摘要会在轮次结束时更新，取代等待五分钟轮询的方式。

## Bugfix / Security

- 修复移动端键盘和终端输入异常、照片上传失败、SVG 预览空白，以及重连大型工作区主机时卡死的问题。
- 修复桌面端与 Web 端长聊天滚动崩溃、变更面板卡死、Windows 终端过早退出或关闭后残留进程的问题。
- 修复提供方用量卡片缺失、会话历史恢复异常、权限请求漏列，以及插件元数据和 Paseo MCP 工具在部分场景中丢失的问题。
