---
title: Chrome 151 更新总结
description: Chrome 151 的中文更新总结、原始 Release Notes 与简体中文翻译。
---

<ReleaseCard
  software="Chrome"
  version="151"
  version-prefix=""
  date="2026-07-28"
  repository-url="https://www.google.com/chrome/"
  docs-url="https://developer.chrome.com/docs/"
  release-url="https://developer.chrome.com/release-notes/151?hl=en"
/>

## 概览

Chrome 151 新增单页应用软导航与交互内容绘制性能条目、`Request`/`Response`/`Blob` 的 `textStream()`、声明式 `<usermedia>` 能力元素与 `shadowrootslotassignment` 属性，并在非 XSLT 场景扩大部署内存安全的 Rust XML 解析器。本版同时停止支持 macOS 12，将隔离 Web 应用的 `direct-sockets-private` 权限策略拆分并入 `local-network` 与 `loopback-network`，并调整了 `position-anchor` 初始值与 `LanguageDetector` 中文语言代码。

## Breaking Change

- **不再支持 macOS 12**：Chrome 151 起要求 macOS 13 或更高版本；macOS 12 上的旧版 Chrome 虽可继续运行并显示警告栏，但不再获得安全或功能更新。
- **IWA Direct Sockets 权限策略变更**：`direct-sockets-private` 被更细粒度的 `local-network` 和 `loopback-network` 权限策略取代；隔离 Web 应用清单需更新对应声明才能连接本地或环回地址。
- **CSS、动画、语言代码与 IDL 行为变更**：`position-anchor` 初始值由 `none` 改为 `normal`；`AnimationTrigger` 对已结束动画触发 `play`/`play-forwards`/`play-backwards` 不再自动倒回重播；`LanguageDetector` 对中文改为返回更具体的 `zh-Hant` 或 `zh-Hans` 而非 `zh`；`FontFaceSet` 移除 `[LegacyNoInterfaceObject]` 并暴露于 `window`，调用 `new FontFaceSet()` 将按规范抛出 `TypeError: Illegal constructor`。

## New Feature

- **CSS、DOM 与无障碍**：`AnimationEvent` 和 `TransitionEvent` 新增只读 `animation` 属性；支持 CSS `ruby-overhang`；声明式 Shadow DOM `<template>` 新增 `shadowrootslotassignment`（`named`/`manual`）；推出声明式 `<usermedia>` 媒体能力元素；新增 `aria-actions` 向辅助技术暴露复合组件次要操作。
- **网络、传感器与 AI/语音**：`Request`、`Response` 和 `Blob` 新增 `textStream()` 简化文本流解码；推测规则 `prerender` 正式支持 `form_submission` 字段；新增 `DeviceOrientationEvent.requestPermission()` 与 `DeviceMotionEvent.requestPermission()`；滚轮事件新增 `momentum` 布尔属性识别平台惯性滚动；Web Speech API 新增 `unspokenPunctuation` 自动推断标点；`LanguageDetector` 细化区分繁体中文（`zh-Hant`）与简体中文（`zh-Hans`）。
- **源试用（非稳定功能）**：WebCrypto 后量子与现代算法更新（ML-KEM、ML-DSA、ChaCha20-Poly1305、X-Wing）、声明式 Performance Observer、`on-prefetch-activation` 预取激活信标，以及 WebRTC 数据通道 SCTP 协商加速协议处于源试用阶段，尚未全面稳定发布。

## Performance

- **SPA 软导航与跨源重定向性能度量**：性能时间线新增 `soft-navigation`（`PerformanceSoftNavigation`）和 `interaction-contentful-paint`（`InteractionContentfulPaint`），将单页应用交互加载指标准确归因到当前路由；支持服务器选择加入以允许目标来源测量跨源重定向延迟。
- **重复导航去重与表单预渲染**：连续发起相同目标的重复导航时不再取消正在进行的导航，减少意外双击造成的重复请求浪费；推测规则 `form_submission` 允许对搜索等 GET 表单提交启用预渲染。

## Bugfix / Security

- **非 XSLT 场景改用内存安全 Rust XML 解析器**：在 `DOMParser`、`XMLHttpRequest.responseXML`、独立 SVG 文档及外部 SVG 图像资源中启用内存安全的 Rust XML 解析引擎，消除潜在内存破坏漏洞。
- **收紧 Direct Sockets 网络访问边界**：用 `local-network` 和 `loopback-network` 替代单一的 `direct-sockets-private` 权限策略，使隔离 Web 应用的网络权限声明更清晰可控。
