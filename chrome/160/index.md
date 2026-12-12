---
title: Chrome 160 更新总结
description: Chrome 160 的中文更新总结、英文原文与简体中文翻译。
---

<ReleaseCard
  software="Chrome"
  version="160"
  date="2026-12-09"
  repository-url="https://www.google.com/chrome/"
  docs-url="https://developer.chrome.com/docs/"
  release-url="https://chromestatus.com/release-notes/160"
/>

## 概览

Chrome 160 带来了 CSS `corner` 简写、`CSSPseudoElement.selectorText`、RegExp 缓冲区边界转义、Canvas2D 色调映射与增强文本度量、Prompt API `samplingMode` 预设、WebRTC RTP 标头扩展加密以及 `WebTransport.getStats()` 等能力，并移除了非标准的 `RTCPeerConnection.createDTMFSender()`。其中，“在分屏标签页中打开链接”仅通过 Origin Trial（源试用）提供，尚未进入 Stable 全量发布；Google App Voice Plate 语音搜索界面更新仅适用于 Android 版 Chrome（不涉及桌面 Stable 平台）。

[ChromiumDash 的 Windows Stable 首条记录](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&milestone=160&num=1000)为 `160.0.8195.19`，时间为 **2026-12-09 19:56:17.242 UTC**。[官方 Early Stable 公告](https://chromereleases.googleblog.com/2026/12/early-stable-update-for-desktop_01645175185.html)确认本轮已向少量 Windows 和 Mac 用户推送 `160.0.8195.19/.20`。原文保留 ChromeStatus 的 Preview 标记、Beta 渠道标注及 2027 年 1 月 5 日计划稳定版发布日期。

## Breaking Change

- **移除 `RTCPeerConnection.createDTMFSender()`**：Chrome 160 在 Windows、macOS、Linux、ChromeOS 和 Android 上移除这一过时且非标准的 WebRTC 方法，以提升跨浏览器兼容性与安全性。管理员应在部署 Chrome 160 之前测试依赖 WebRTC 的内部及第三方通信应用。
- **怪异模式下锚点名称改为区分大小写**：片段导航在 quirks mode（怪异模式）下的锚点名称匹配改为区分大小写，不再将 `#Foo` 匹配到 `<a name="foo">`，从而与标准模式、HTML 规范以及 Safari 和 Firefox 保持一致。
- **符合规范的 XML MIME 类型检测**：Chrome 与 Android WebView 将子类型以 `+xml` 结尾的有效 MIME 类型（含 `text/example+xml`、`image/example+xml` 等非 application 类型）识别为 XML。`PerformanceResourceTiming.contentType` 对这类响应返回 `application/xml`（`image/svg+xml` 不变），依赖旧 `contentType` 值的企业 Web 应用可能出现行为变化；同时 Chrome Actor 会使用该共享分类执行危险 MIME 类型导航检查，可能拦截更多指向非 application `+xml` 响应的导航。
- **SharedWorker `connect` 事件的 `data` 初始化变更**：`SharedWorkerConnectEventEmptyStringData` 使 Shared Worker `connect` 事件的 `data` 属性遵循 HTML 规范初始化为空字符串（`""`），不再初始化为 `null`。依赖 `null` 判定的代码需检查兼容性。

## New Feature

- **CSS 与 DOM**：新增 CSS `corner` 简写、四角子简写（`corner-top-left` 等）、物理与逻辑边简写（`corner-top`、`corner-block-start` 等）及兼容别名 `corners`，可在单条声明中同时设置 `border-radius` 与 `corner-shape`。新增 `CSSPseudoElement.selectorText` 返回可在 CSS 中选中对应伪元素的字符串；Capability Elements（`<camera>`、`<microphone>`、`<geolocation>`）新增 `displayhint` 属性支持纯图标紧凑按钮模式，保留原生安全保障与完整屏幕阅读器无障碍支持。
- **JavaScript 与图形**：Unicode 模式正则表达式新增 `\A`、`\z` 和 `\Z` 缓冲区边界转义序列（分别对应 `(?-m:^)`、`(?-m:$)` 和 `(?=(?:\r\n|\n|\r|\u2028|\u2029)?(?-m:$))`）。Canvas2D 在 `CanvasRenderingContext2DSettings` 中新增 `toneMapping` 选项（支持 `'standard'` 或 `'extended'`），统一 2D canvas 与 WebGPU 的 HDR 色调映射 API；并扩展 `TextMetrics` API 以支持文本整形检查、选区矩形、边界框查询以及字形运行/字素簇渲染。
- **AI、连接与实时媒体**：Prompt API 新增高层次 `samplingMode` 预设（从 `"most-predictable"` 到 `"most-creative"` 共 7 档），由浏览器映射到底层采样超参数。Web Bluetooth 新增 `BluetoothRemoteGATTServer.maxWriteWithoutResponseSize` 与 `maxwritewithoutresponsesizechanged` 事件以报告单个 ATT 数据包的最大载荷大小。WebRTC 允许通过 SRTP 加密覆盖 RTP 标头扩展与贡献源（CSRC）标识符；AudioWorklet 在 `AudioWorklet` 与 `AudioWorkletGlobalScope` 上暴露共享 `MessagePort`。`WebTransport.getStats()` 异步提供 RTT、估计发送速率及数据报过期/丢失/丢弃计数（不含字节或数据包总数），`WebTransportError` 新增标准 `(message, options)` 构造函数、全流程传递 unsigned-long 流错误码并默认启用结构化克隆序列化。
- **Web 应用启动、Android 特性与 Origin Trial（源试用）**：`WebAppLaunch` 在 `launch_handler` 的 `"focus-existing"` 模式下交付启动时，向已安装 Web 应用的现有窗口授予瞬时用户激活，使其可在 `launchQueue` 消费者中调用 `window.open()` 或 `requestFullscreen()`。**仅限 Android 版 Chrome**：当 Google 为默认搜索引擎且 Google 应用可用时，多功能框与新标签页语音搜索改用 Google App Voice Plate 界面（继续受 `AudioCaptureAllowed` 企业策略管控）。**Origin Trial（源试用）**：开放“在分屏标签页中打开链接”的命令式与声明式方法供试验，尚未进入 Stable 全量发布。

## Bugfix / Security

- **危险 `+xml` MIME 类型导航检查**：Chrome Actor 在执行危险 MIME 类型导航检查时复用更新后的规范化 XML 分类逻辑，可能会拦截更多指向非 application 类型 `+xml` 响应（如 `text/example+xml`、`image/example+xml`）的导航，降低相关 MIME 分类混淆带来的安全风险。
- **WebRTC 安全增强**：通过 SRTP 加密保护 RTP 标头扩展与贡献源（CSRC）标识符，并移除过时且非标准的 `RTCPeerConnection.createDTMFSender()` 方法以提升跨浏览器安全性。
