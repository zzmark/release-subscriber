---
title: Paseo 0.7.2 更新总结
description: Paseo 0.7.2 的中文更新总结、原始 Changelog 与简体中文翻译。
---

<ReleaseCard
  software="Paseo"
  version="0.7.2"
  date="2026-09-02"
  repository-url="https://github.com/getpaseo/paseo"
  docs-url="https://paseo.sh/"
  release-url="https://github.com/getpaseo/paseo/releases/tag/v0.7.2"
/>

## 概览

Paseo 0.7.2 为 Pi Agent 新增不中断当前执行的运行中轮次引导能力，并为 Git 托管插件补充声明式构建命令与 monorepo 源码路径支持；同时降低了移动端观看流式输出时的 JS 卡顿，并重点修复了大型差异视图、超长消息时间线崩溃、Codex 0.151+ 分页线程回退以及 Windows 守护进程优雅关闭等稳定性问题。

## New Feature

- 为 Pi Agent 新增运行中轮次引导（active-turn steering），允许在不中断当前轮次的情况下将新消息送达正在执行的轮次 ([#3752](https://github.com/getpaseo/paseo/pull/3752))。
- 为 Git 托管插件新增声明式构建命令和 monorepo 源码路径配置支持 ([#4158](https://github.com/getpaseo/paseo/pull/4158))。

## Performance

- 减少移动端查看流式输出 Agent 时的 JavaScript 卡顿 ([#4190](https://github.com/getpaseo/paseo/pull/4190))。
- 修复大型及多文件差异视图在打开和滚动时的卡顿与崩溃，并将单条超大助手消息的渲染上限设为 32,000 个字符以防时间线崩溃 ([#4174](https://github.com/getpaseo/paseo/pull/4174), [#4166](https://github.com/getpaseo/paseo/pull/4166))。

## Bugfix / Security

- 修复动画期间发生 JS 卡顿导致移动端侧边栏与资源管理器面板丢失停靠位置的问题 ([#4190](https://github.com/getpaseo/paseo/pull/4190))。
- 修复 Codex 0.151+ 分页线程回退失败 ([#4119](https://github.com/getpaseo/paseo/pull/4119))、按 `Escape` 关闭图片预览误中断运行中 Agent ([#4161](https://github.com/getpaseo/paseo/pull/4161)) 及无可见提示词的已完成轮次缺少完成时间 ([#4170](https://github.com/getpaseo/paseo/pull/4170))。
- 修复 Windows 守护进程停止/重启跳过优雅关闭并产生孤立 Agent 进程 ([#4168](https://github.com/getpaseo/paseo/pull/4168))、OMP 启动无视 RPC 超时配置在 10 秒超时 ([#4143](https://github.com/getpaseo/paseo/pull/4143)) 以及文件标识元数据不可用时重命名覆盖已有文件的问题 ([#4171](https://github.com/getpaseo/paseo/pull/4171))。
