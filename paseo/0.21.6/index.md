---
title: Paseo 0.21.6 更新总结
description: Paseo 0.21.6 的中文更新总结、原始 Changelog 与简体中文翻译。
---

<ReleaseCard
  software="Paseo"
  version="0.21.6"
  date="2026-12-17"
  repository-url="https://github.com/getpaseo/paseo"
  docs-url="https://paseo.sh/"
  release-url="https://github.com/getpaseo/paseo/releases/tag/v0.21.6"
/>

## 概览

Paseo 0.21.6 是一个集中修复版本，解决了 iOS 侧栏遮罩卡死、非法工作区标签颜色阻断启动、Android 块级数学公式空白与表格不可复制、终端调色板响应泄漏、多款 Agent 提供方时间线/状态异常以及桌面端内存滞留等 24 项问题。

## Bugfix / Security

- **移动端与桌面端交互修复**：修复 iOS 沿底部指示条手势切换应用或拖拽中断导致侧栏遮罩冻结、Android 正式版块级数学公式（`$$ ... $$`）渲染空白、Markdown 表格无法复制及内联消息输入框增减行跳动闪烁；修复 Web/桌面端文件编辑器 `Cmd+/`（`Ctrl+/`）注释切换失效、宽屏开关资源管理器时斜杠命令选择器错位、终端调色板颜色查询响应泄漏给 Pi 等 CLI，以及语音模式丢弃并行或空转写后语音回复的问题。
- **启动、工作区与提供方修复**：修复不支持的工作区标签颜色导致启动失败（回退默认紫罗兰色）、已驱逐工作区悬停后仍滞留内存及超 10 个工作区触发 `MaxListenersExceededWarning`；修复 Claude Code 终端等待权限/问题对话框仍显示运行中及后台任务通知覆盖**导入会话**预览、Codex 网页搜索结果缺失标题链接及引导追问重复、OMP 轮次无事件或遇不支持扩展弹窗卡死、OpenCode 丢失步骤上下文 Token 更新、Pi 大系统提示词无标题、Linux Flatpak 版 Zed 缺失、`paseo run --output-schema` 在 Muse 等无原生结构化输出插件提供方失败，以及 GitLab/Gitea MR 刷新报错不明确和插件时间线溢出/区域语言回退问题。
