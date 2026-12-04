---
title: Chrome 140 更新总结
description: Chrome 140 的中文更新总结、原始 Release Notes 与简体中文翻译。
---

<ReleaseCard
  software="Chrome"
  version="140"
  version-prefix=""
  date="2025-09-02"
  repository-url="https://www.google.com/chrome/"
  docs-url="https://developer.chrome.com/docs/"
  release-url="https://developer.chrome.com/release-notes/140?hl=en"
/>

## 概览

Chrome 140 在 CSS、视图过渡、JavaScript 二进制编码、Service Worker 诊断与 Cookie 安全方面带来多项更新，包含类型化算术、嵌套视图过渡组、`Uint8Array` 的 Base64/十六进制互转，以及仅限隔离 Web 应用（IWA）的 Controlled Frame API。服务端如仍依赖预取/预渲染的旧版 `Purpose: prefetch` 请求头，或页面依赖 `<body>` 传播视口 `overscroll-behavior` 与嵌套 `<h1>` 默认降级字号，需要在本版本重点核对迁移。

## Breaking Change

- **停止发送 `Purpose: prefetch` 请求头**：推测规则的 `prefetch`/`prerender`、`<link rel=prefetch>` 及非标准 `<link rel=prerender>` 开始移除旧版 `Purpose: prefetch` 请求头；服务端应统一检查 `Sec-Purpose`。
- **弃用嵌套 `<h1>` 特殊字号规则**：弃用 `<article>`、`<aside>`、`<nav>`、`<section>` 内 `<h1>` 自动缩小字号的特殊渲染规则，以消除视觉层级与无障碍树语义不一致的问题。
- **视口 `overscroll-behavior` 改为从 `<html>` 传播**：不再从 `<body>` 传播到视口，与其他浏览器和规范保持一致；依赖在 `<body>` 上设置视口滚动链行为的页面需调整至根元素。
- **Blob URL 的 `SharedWorker` 继承 Service Worker controller**：修正此前仅 `Dedicated Worker` 继承 controller 的偏差，并可通过 `SharedWorkerBlobURLFixEnabled` 企业策略控制；依赖旧行为绕过 Service Worker 拦截的场景需留意。

## New Feature

- **CSS 布局、排版与交互**：支持 CSS 类型化算术（如 `calc(10em / 1px)`）、`caret-animation`（`auto`/`manual`）、`highlightsFromPoint` 自定义高亮命中检测、`scrollIntoView({ container: 'nearest' })`、`scroll-target-group` 与 `:target-current` 滚动标记、`content` 替代文本中的 `counter()`/`counters()`，以及在 `@font-face` 中支持 `font-variation-settings` 描述符。
- **视图过渡增强**：新增嵌套视图过渡组（保留原始层级以支持裁剪、3D 变换、不透明度、遮罩与滤镜），伪元素树新增继承 `animation-timing-function`、`animation-iteration-count`、`animation-direction`、`animation-play-state` 和 `animation-delay`。
- **JavaScript 与 Web API**：`Uint8Array` 新增原生 Base64 与十六进制互转方法；`ReadableStreamBYOBReader.read(view)` 新增 `min` 选项以要求最少写入元素数；`ToggleEvent` 新增 `source` 属性指向触发元素；`navigator.getInstalledRelatedApps()` 扩展至桌面端 Web 应用。
- **隔离 Web 应用（IWA）**：新增仅限 IWA 的 Controlled Frame API，允许嵌入常规 `<iframe>` 无法承载的第三方内容，并通过方法和事件控制嵌入内容。
- **源试用（非稳定功能）**：已安装 PWA 来电通知、崩溃报告键值 API（暂命名 `window.crashReport`）、`clipboardchange` 事件，以及 Android 版 Chrome 的 `SharedWorker` 支持处于源试用阶段，尚未全面稳定发布。

## Performance

- **Service Worker 静态路由计时信息**：新增 `ServiceWorkerStaticRouterTimingInfo`，通过 Navigation Timing 和 Resource Timing 暴露 `RouterEvaluationStart`、`CacheLookupStart` 以及匹配路由来源和最终路由来源，便于定位静态路由与缓存查找耗时。

## Bugfix / Security

- **HTTP Cookie 前缀（`__Http` / `__HostHttp`）**：新增 `__Http` 和 `__HostHttp` Cookie 前缀，防止客户端脚本（包括 XSS、恶意扩展或误提交代码）伪造或覆写应由服务端设置的 Cookie。
- **视图过渡完成时机与 Worker 规范修复**：将视图过渡 `finished` Promise 的清理步骤移至渲染生命周期结束后异步执行，解决动画结束切换样式时的画面闪烁问题；同步修复 Blob URL `SharedWorker` 未按规范继承 Service Worker controller 的行为。
