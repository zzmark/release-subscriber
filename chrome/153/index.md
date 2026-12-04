---
title: Chrome 153 更新总结
description: Chrome 153 的中文更新总结、原始 Release Notes 与简体中文翻译。
---

<ReleaseCard
  software="Chrome"
  version="153"
  version-prefix=""
  date="2026-09-08"
  repository-url="https://www.google.com/chrome/"
  docs-url="https://developer.chrome.com/docs/"
  release-url="https://developer.chrome.com/release-notes/153?hl=en"
/>

## 概览

Chrome 153 正式推出 `scroll-axis-lock`、声明式 `<camera>`/`<microphone>` 能力元素、`Iterator.prototype.join()` 与 `Iterator.zip()`/`zipKeyed()`、空间音频格式 IAMF 解码、WebAudio 可配置音频渲染块（`renderSizeHint`）以及 WebGPU `buffer_view`，并在非 XSLT XML 路径采用内存安全的 Rust XML 解析器。本版同时移除非标准的 `_current` 导航目标，宣布多项 Privacy Sandbox API 进入弃用与移除计划；需注意原文所列“单轴滚动容器”在本版仅限 Beta/Dev/Canary 非稳定渠道，尚未进入稳定版。

## Breaking Change

- **移除 `_current` 非标准导航目标**：不再支持以 `_current` 为目标的非标准导航行为。
- **多项 Privacy Sandbox API 进入弃用与移除计划**：Protected Audience、Related Website Sets（RWS）、Shared Storage、`document.requestStorageAccessFor`（rSAFor）和 Attribution Reporting API 均计划弃用并移除。
- **`transitionrun` 与媒体查询 `change` 派发顺序调整**：按 HTML 窗口事件循环规范，媒体查询 `change` 改为在所有待处理动画事件之前触发，`transitionrun` 在当轮事件循环触发而不再推迟到下一轮（与 Gecko、WebKit 互通）。

## New Feature

- **CSS、交互与能力元素**：新增 `scroll-axis-lock` 允许解除手势单轴锁定以支持自由对角线滚动；推出专用于单一权限的声明式 HTML 元素 `<camera>` 与 `<microphone>`（沿用 `<usermedia>` 的安全模型与权限恢复路径）。注：单轴滚动容器（如 `overflow: scroll clip`）在 Chrome 153 **仅在 Beta、Dev 和 Canary 非稳定渠道提供**，不属于本版稳定功能。
- **JavaScript 迭代器方法**：新增 `Iterator.prototype.join()` 将迭代器元素串接为字符串，以及同步推进多个迭代器的 `Iterator.zip()` 和 `Iterator.zipKeyed()`。
- **沉浸式音频、WebAudio 与 WebGPU**：支持通过媒体源扩展（MSE）解码播放免版税空间音频格式 IAMF；`AudioContext` 和 `OfflineAudioContext` 正式支持 `renderSizeHint` 自定义音频渲染块（render quantum）大小（具体帧数、`"default"` 128 帧或 `"hardware"`）；WebGPU WGSL 新增 `buffer_view` 以按多类型视图重解释 uniform、storage 或 workgroup 变量数据。
- **源试用（非稳定功能）**：JavaScript Self-Profiling API 新增样本活动类型标记（脚本、垃圾回收、样式、布局、绘制等），处于源试用阶段，尚未全面稳定发布。

## Bugfix / Security

- **非 XSLT 场景切换至内存安全 Rust XML 解析器**：在 `DOMParser`、`XMLHttpRequest.responseXML`、独立 SVG 图像文档与外部 SVG 图像等常见非 XSLT 场景启用 Rust XML 解析实现，在保持标准兼容的同时消除潜在内存破坏漏洞。
- **动画与媒体查询事件时序修复**：对齐 HTML 事件循环步骤 3.10/3.11，修复 `transitionrun` 延迟一轮触发及媒体查询 `change` 与动画事件交错的跨浏览器互操作缺陷。
