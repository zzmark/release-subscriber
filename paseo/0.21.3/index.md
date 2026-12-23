---
title: Paseo 0.21.3 更新总结
description: Paseo 0.21.3 的中文更新总结、原始 Changelog 与简体中文翻译。
---

<ReleaseCard
  software="Paseo"
  version="0.21.3"
  date="2026-12-13"
  repository-url="https://github.com/getpaseo/paseo"
  docs-url="https://paseo.sh/"
  release-url="https://github.com/getpaseo/paseo/releases/tag/v0.21.3"
/>

## 概览

Paseo 0.21.3 新增了重新打开已关闭标签页、命令中心全标签页取消归档入口以及未指定听写语言时的自动语言检测，将 Android 安装包体积缩减约 37 MB，并修复了命令中心交互、语音模式 60 秒截断、Codex 大图栈溢出以及 SSH 终端按键发送等十余项问题。

## New Feature

- 新增 `Cmd/Ctrl+Shift+T` 恢复最近关闭的标签页及关闭 Agent 标签页时的“撤销”提示条；“新建终端”快捷键对应调整为 `` Ctrl+Shift+` `` 。
- 命令中心在“全部”和“工作区”下直接展示最近归档的工作区并提供**取消归档**按钮，支持按 `Cmd/Ctrl+Y` 直达“已归档”；运行中的轮次在结束前以扁平列表行展示，结束后折叠入摘要；未设置听写语言时交由语音提供方自动检测语言。

## Performance

- Android 安装包下载体积缩减约 37 MB。
- 命令中心加载已归档工作区与 Agent 时不再等待各主机逐一响应，新建 worktree 复用本地已缓存的提供方与模型目录而不再重复下载。

## Bugfix / Security

- 修复插件 Hooks `useComposer()` 与 `useComposers({ agentId })` 对同一消息输入框返回不同对象实例的问题。
- 修复命令中心输入搜索词时已归档结果错位与高亮闪烁、子 Agent 浮层短暂显示原始模型 ID、运行期向上滚动后已完成轮次未折叠，以及“新建工作区”重复触发创建的问题。
- 修复桌面端附件图片缺失导致发送失败、主 Agent 等待子 Agent 时提前触发完成提醒、Claude Code 与 Pi 语音回复超过 60 秒被截断、Codex 大图触发 `Maximum call stack size exceeded`、Grok 后台提醒等隐藏 ACP 提示词被当作用户消息显示，以及 `ssh://` 主机下 `paseo terminal send-keys` 假阳性报告成功的问题。
