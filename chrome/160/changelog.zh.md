# Chrome 160 版本说明

预览

计划稳定版发布日期：2027 年 1 月 5 日（当前处于 Beta 渠道）

## CSS

### [CSS corner 简写属性](https://chromestatus.com/feature/5152215540039680)

实现 CSS `corner` 简写及各个角的子简写（`corner-top-left`、`corner-top-right`、`corner-bottom-left`、`corner-bottom-right`），以及物理边（`corner-top`、`corner-bottom`）和逻辑边（`corner-block-start`、`corner-block-end` 等）简写。这些属性允许在一条声明中同时为单个角设置 `border-radius` 和 `corner-shape`。此外，保留 `corners` 作为 `corner` 简写的兼容别名。

示例：[https://static.januschka.com/i-425897047/](https://static.januschka.com/i-425897047/)

CL：[https://chromium-review.googlesource.com/c/chromium/src/+/7747994](https://chromium-review.googlesource.com/c/chromium/src/+/7747994)

[跟踪问题 #425897047](https://issues.chromium.org/issues/425897047) | [ChromeStatus.com 条目](https://chromestatus.com/feature/5152215540039680) | [规范](https://drafts.csswg.org/css-borders-4/#corner-shaping) | [说明文档](https://static.januschka.com/i-425897047)

## JavaScript

### [CSSPseudoElement.selectorText](https://chromestatus.com/feature/5071155760332800)

`CSSPseudoElement` 是一个 JavaScript API，允许通过脚本与伪元素进行有限交互。此功能新增了一项小幅改进，即 `selectorText` 属性，用于返回可在 CSS 中选中该伪元素的字符串。

[跟踪问题 #567978984](https://issues.chromium.org/567978984) | [ChromeStatus.com 条目](https://chromestatus.com/feature/5071155760332800) | [规范](https://drafts.csswg.org/css-pseudo-4/#dom-csspseudoelement-selectortext) | [说明文档](https://github.com/vmpstr/htmldemos/blob/master/csspseudo/README.md)

### [正则表达式缓冲区边界](https://chromestatus.com/feature/5187917373898752)

这项 TC39 提案为 Unicode 模式正则表达式引入 `\A`、`\z` 和 `\Z` 字符转义序列，分别等价于 `(?-m:^)`、`(?-m:$)` 和 `(?=(?:\r\n|\n|\r|\u2028|\u2029)?(?-m:$))`。

[跟踪问题 #517575874](https://issues.chromium.org/issues/517575874) | [ChromeStatus.com 条目](https://chromestatus.com/feature/5187917373898752) | [规范](https://tc39.es/proposal-regexp-buffer-boundaries) | [说明文档](https://github.com/tc39/proposal-regexp-buffer-boundaries)

## 图形

### [Canvas2D 色调映射](https://chromestatus.com/feature/5077164932333568)

为 `CanvasRenderingContext2DSettings` 添加 `toneMapping` 选项，使 2D canvas 上下文在显示 HDR 内容时能够指定 `'standard'` 或 `'extended'` 色调映射行为，从而在 2D canvas 与 WebGPU 之间统一色调映射 API。

[跟踪问题 #448552449](https://issues.chromium.org/issues/448552449) | [ChromeStatus.com 条目](https://chromestatus.com/feature/5077164932333568) | [规范](https://github.com/whatwg/html/pull/11734) | [说明文档](https://github.com/w3c/ColorWeb-CG/blob/main/canvas-tone-map.md) | [说明文档](https://github.com/w3c/ColorWeb-CG/blob/main/hdr-big-picture.md)

### [增强的 Canvas TextMetrics](https://chromestatus.com/feature/5075532483657728)

扩展 Canvas 2D 文本 API，以支持文本整形检查、选区矩形、边界框查询以及字形运行（glyph run）/字素簇渲染。

这项新功能支持构建复杂的文本编辑应用，实现精准的选区、光标定位和命中测试。此外，基于字素簇的渲染也有助于实现精细的文本效果，例如独立字符动画与样式设置。

[跟踪问题 #341213359](https://issues.chromium.org/issues/341213359) | [ChromeStatus.com 条目](https://chromestatus.com/feature/5075532483657728) | [规范](https://github.com/whatwg/html/pull/11000) | [说明文档](https://github.com/fserb/canvas2D/blob/master/spec/enhanced-textmetrics.md) | [说明文档](https://github.com/Igalia/explainers/blob/main/canvas-formatted-text/text-metrics-additions.md) | [说明文档](https://github.com/whatwg/html/issues/10677)

## DOM

### [Capability Elements 纯图标模式](https://chromestatus.com/feature/5107682460696576)

引入新属性，通过 `displayhint` 属性将 Capability Elements（`<camera>`、`<microphone>` 和 `<geolocation>`）渲染为不含文本的紧凑图标按钮。这为开发者在地图控件、视频浮动托盘等空间布局中灵活调整界面密度提供了能力，同时保留原生安全保障和完整的屏幕阅读器无障碍支持。

这是对最近推出的 Capability Elements（[https://chromestatus.com/feature/5153829504024576](https://chromestatus.com/feature/5153829504024576)）的扩展。

[跟踪问题 #583741580](https://g-issues.chromium.org/issues/583741580) | [ChromeStatus.com 条目](https://chromestatus.com/feature/5107682460696576) | [规范](https://github.com/w3c/mediacapture-extensions/pull/184) | [说明文档](https://github.com/w3c/mediacapture-extensions/blob/main/media-capture-elements-explainer.md)

### [怪异模式下区分大小写的锚点名称匹配](https://chromestatus.com/feature/5085237991309312)

片段导航时的锚点名称匹配将在怪异模式下改为区分大小写，以与标准模式的行为保持一致。此前，在怪异模式下导航到 `#Foo` 可能会匹配到 `<a name="foo">`。此变更使 Chromium 的行为与不执行不区分大小写匹配的 Safari、Firefox 及 HTML 规范保持一致。

[跟踪问题 #40829784](https://issues.chromium.org/issues/40829784) | [ChromeStatus.com 条目](https://chromestatus.com/feature/5085237991309312) | [规范](https://html.spec.whatwg.org/multipage/browsing-the-web.html#find-a-potential-indicated-element)

## 其他

### [Prompt API 采样模式](https://chromestatus.com/feature/6325545693478912)

允许开发者在 Prompt API 中使用高层次的 `samplingMode` 预设来配置语言模型输出的多样性与创造性。相比直接暴露在不同模型间表现难以预测的 `topK`、`temperature` 等原始数值参数，开发者可以选择语义化预设，从用于确定性提取的 `"most-predictable"` 到用于开放式头脑风暴的 `"most-creative"`。浏览器会将这些预设映射到底层模型的最佳采样超参数，在保持跨浏览器互操作性的同时，为开发者提供可靠的响应调节能力。

enum LanguageModelSamplingMode { "most-predictable",      // 用于严格一致性/事实提取 "predictable",           // 用于高度聚焦的输出 "slightly-predictable",  // 用于中等程度聚焦且一致的输出 "balanced",              // 标准提示的默认状态 "slightly-creative",     // 用于具有适度变化与表现力的输出 "creative",              // 用于偏好多样性而非严格事实的任务 "most-creative"          // 用于最大化 token 多样性与头脑风暴 };

此功能是对 Prompt API ([https://chromestatus.com/feature/5134603979063296](https://chromestatus.com/feature/5134603979063296)) 的增强。

[跟踪问题 #573612811](https://issues.chromium.org/573612811) | [ChromeStatus.com 条目](https://chromestatus.com/feature/6325545693478912) | [规范](https://webmachinelearning.github.io/prompt-api) | [说明文档](https://github.com/webmachinelearning/prompt-api#sampling-parameters) | [演示](https://isaacahouma.github.io/prompt-api-sampling-presets)

### [SharedWorkerConnectEventEmptyStringData](https://chromestatus.com/feature/5142074717503488)

根据 HTML 规范，`SharedWorker` `connect` 事件的 `data` 属性现在初始化为空字符串，而非 `null`。

[跟踪问题 #583449815](https://crbug.com/583449815) | [ChromeStatus.com 条目](https://chromestatus.com/feature/5142074717503488) | [规范](https://html.spec.whatwg.org/multipage/workers.html#run-a-worker)

### [Android 版 Chrome 更新语音搜索界面（Google App Voice Plate）](https://chromestatus.com/feature/5149597570826240)

当 Google 为默认搜索引擎且 Google 应用可用时，Android 版 Chrome 正在更新其多功能框（Omnibox）与新标签页语音搜索体验，改用 Google 应用的 Voice Plate 界面进行语音转写，以取代旧版 Android 系统语音识别对话框。现有企业控制策略继续适用：`AudioCaptureAllowed` 策略同时管控新版与旧版语音搜索流程，因此无需新增策略。

[ChromeStatus.com 条目](https://chromestatus.com/feature/5149597570826240)

### [Android 版 Chrome 语音搜索界面（Google App Voice Plate）](https://chromestatus.com/feature/5124733904486400)

当 Google 为默认搜索引擎且 Google 应用可用时，更新 Android 版 Chrome 上多功能框（Omnibox）与新标签页的语音搜索体验，改用 Google 应用的 Voice Plate 界面进行语音转写。在该流程中取代旧版 Android 系统语音识别对话框，同时保持现有企业控制策略不变。`AudioCaptureAllowed` 策略继续管控语音搜索，无需新增策略。

[ChromeStatus.com 条目](https://chromestatus.com/feature/5124733904486400)

### [Web Bluetooth：BluetoothRemoteGATTServer.maxWriteWithoutResponseSize](https://chromestatus.com/feature/5177569273053184)

新增 `BluetoothRemoteGATTServer.maxWriteWithoutResponseSize`，用于报告 `writeValueWithoutResponse()` 在单个 ATT 数据包中可发送的最大载荷大小。当 Chrome 检测到该值变化时，`maxwritewithoutresponsesizechanged` 事件会通知应用，使应用能够合理确定分块大小，而无需假定 20 字节上限。

它依赖于 [https://chromestatus.com/feature/5138797158334464](https://chromestatus.com/feature/5138797158334464)，并将一并发布。

实现：[https://chromium-review.googlesource.com/c/chromium/src/+/7879985](https://chromium-review.googlesource.com/c/chromium/src/+/7879985)

Bug：40265040、40686244、40163619

[跟踪问题 #40265040](https://issues.chromium.org/issues/40265040) | [ChromeStatus.com 条目](https://chromestatus.com/feature/5177569273053184) | [规范](https://pr-preview.s3.amazonaws.com/hjanuschka/web-bluetooth/pull/672.html#dom-bluetoothremotegattserver-maxwritewithoutresponsesize) | [说明文档](https://github.com/WebBluetoothCG/web-bluetooth/pull/672) | [演示](https://static.januschka.com/i-40265040)

## WebRTC

### [RTP 标头扩展加密](https://chromestatus.com/feature/5177732519559168)

允许使用 SRTP 加密覆盖 RTP 标头扩展和贡献源（CSRC）标识符。

[跟踪问题 #455813732](https://issues.chromium.org/issues/455813732) | [ChromeStatus.com 条目](https://chromestatus.com/feature/5177732519559168) | [规范](https://w3c.github.io/webrtc-extensions/#rtp-header-extension-encryption) | [说明文档](https://github.com/fippo/webrtc-explainers/blob/gh-pages/rtp-header-extension-encryption/index.md)

## 多媒体

### [AudioWorklet 的共享 MessagePort](https://chromestatus.com/feature/5079784523694080)

在 `AudioWorklet` 和 `AudioWorkletGlobalScope` 上暴露共享的 `MessagePort`。这使 Web 应用能够在主线程 `AudioWorklet` 与 `AudioWorkletGlobalScope` 之间直接通信，无需仅为了传递消息而创建一个引导性的 `AudioWorkletProcessor`。

[跟踪问题 #446920095](https://issues.chromium.org/issues/446920095) | [ChromeStatus.com 条目](https://chromestatus.com/feature/5079784523694080) | [规范](https://webaudio.github.io/web-audio-api/#dom-audioworklet-port) | [文档](https://developer.mozilla.org/docs/Web/API/AudioWorkletGlobalScope/port) | [说明文档](https://github.com/WebAudio/web-audio-api/issues/2456) | [说明文档](https://github.com/WebAudio/web-audio-api/pull/2507)

## 网络 / 连接

### [符合规范的 XML MIME 类型检测](https://chromestatus.com/feature/5092584283308032)

为了完全符合 Web 标准，Chrome 正在更新其检测 [XML MIME](https://www.rfc-editor.org/info/rfc7303/) 类型的方式。Chrome 和 Android WebView 现在会将子类型以 `+xml` 结尾的有效 MIME 类型识别为 XML，包括非 application 类型，例如 `text/example+xml` 和 `image/example+xml`。

对于这些响应，`PerformanceResourceTiming.contentType` 将返回 `application/xml`。`image/svg+xml` 的返回值保持不变。

依赖先前 `contentType` 值的企业 Web 应用可能会观察到行为变化。Chrome Actor 也使用这套共享的 XML 分类进行危险 MIME 类型导航检查，因此可能会拦截更多指向非 application `+xml` 响应的导航。管理员应检查其应用是否依赖这些 MIME 类型或先前的 `contentType` 值。

[跟踪问题 #362282752](https://issues.chromium.org/issues/362282752) | [ChromeStatus.com 条目](https://chromestatus.com/feature/5092584283308032) | [规范](https://mimesniff.spec.whatwg.org/#xml-mime-type)

### [WebTransport 连接统计信息](https://chromestatus.com/feature/5120203192139776)

`WebTransport.getStats()` 为现有连接提供异步统计信息：可用时提供往返时间（RTT）测量值、可用时提供估计发送速率，以及已过期、丢失和丢弃的数据报计数。连接关闭后，统计信息仍可访问。Chromium 目前暂不暴露连接字节总数或数据包总数。

[跟踪问题 #573538454](https://issues.chromium.org/issues/573538454) | [ChromeStatus.com 条目](https://chromestatus.com/feature/5120203192139776) | [规范](https://w3c.github.io/webtransport/#dictdef-webtransportconnectionstats) | [文档](https://developer.mozilla.org/en-US/docs/Web/API/WebTransport/getStats) | [文档](https://w3c.github.io/webtransport/#web-transport-connection-stats) | [说明文档](https://github.com/w3c/webtransport/blob/main/explainer.md#stats) | [演示](https://github.com/MicrosoftEdge/Demos/tree/main/webtransport-getstats) | [演示](https://microsoftedge.github.io/Demos/webtransport-getstats)

### [WebTransportError API 对齐和序列化](https://chromestatus.com/feature/5158277221580800)

将 Chromium 的 `WebTransportError` 更新为符合当前 WebTransport 规范。新增标准的 `(message, options)` 构造函数，同时保留已发布的字典构造函数以维持兼容性；全流程传递完整的 unsigned-long 流错误代码；并使 `WebTransportError` 支持结构化克隆，同时保留其消息、来源和可空错误代码。序列化默认启用，并受写入端运行时应急开关控制；已持久化值的解码始终保持启用。

[跟踪问题 #577073049](https://issues.chromium.org/issues/577073049) | [ChromeStatus.com 条目](https://chromestatus.com/feature/5158277221580800) | [规范](https://www.w3.org/TR/webtransport/#web-transport-error-interface) | [文档](https://developer.mozilla.org/en-US/docs/Web/API/WebTransportError) | [文档](https://developer.chrome.com/docs/capabilities/web-apis/webtransport) | [说明文档](https://github.com/w3c/webtransport/blob/main/explainer.md)

## 能力（Fugu）

### [WebAppLaunch：focus-existing 启动交付时的用户激活](https://chromestatus.com/feature/5191118118584320)

当通过 `launch_handler` 的 `"focus-existing"` 客户端模式将启动交付到已安装 Web 应用的现有窗口时，为其授予瞬时用户激活。目前，即使用户确实点击了触发启动的链接、快捷方式、文件或分享，`launchQueue` 消费者运行时尚不具有用户激活，因此页面无法响应性地调用诸如 `window.open()` 或 `requestFullscreen()` 等受用户激活门控的 API。通过在交付时授予激活，使用 `focus-existing` 以避免重复窗口的应用在启动 URL 属于不同文档或工作区时仍可打开单独窗口，方式与点击页面创建的 `Notification` 时激活该页面一致。

[跟踪问题 #583976233](https://crbug.com/583976233) | [ChromeStatus.com 条目](https://chromestatus.com/feature/5191118118584320) | [规范](https://wicg.github.io/web-app-launch/#dfn-prepare-an-application-context) | [说明文档](https://github.com/WICG/web-app-launch/blob/main/launch_handler.md)

## 新的 Origin Trial（源试用）

### [在分屏标签页中打开链接](https://chromestatus.com/feature/5136319775899648)

分屏场景正变得越来越常见。除双屏设备（即物理分屏）外，许多浏览器还提供了分屏标签页（即虚拟分屏）功能，可将两个标签页并排平铺在单个浏览器窗口中。使用分屏标签页时，用户经常希望打开链接并与源页面并排查看。

目前，Web 作者尚无法请求将导航打开到分屏标签页中。现有的导航目标（`_blank`、`_self`、`_parent`、`_top`）无法表达这一语义，而 `windowFeatures` 也仅提供 `popup`（这会打开一个独立的分离浏览器窗口）。若不使用 `popup`，`window.open()` 会在当前窗口中将内容打开为新的全尺寸标签页，这也是目前唯一的其他选择。

此功能为 Web 作者提供了（命令式和声明式）方法，用于请求在当前页面旁边的分屏标签页中打开链接。

[Origin Trial（源试用）](https://developer.chrome.com/origintrials#/view_trial/2924525008023715841) | [跟踪问题 #570412924](https://crbug.com/570412924) | [ChromeStatus.com 条目](https://chromestatus.com/feature/5136319775899648) | [规范](https://github.com/whatwg/html/pull/13245) | [说明文档](https://github.com/mfreed7/split-tabs) | [演示](https://mfreed7.github.io/split-tabs/test/demo.html)

## 弃用与移除

### [弃用并移除 WebRTC 对等连接方法](https://chromestatus.com/feature/5160724576993280)

Chrome 160 不再在 Windows、macOS、Linux、ChromeOS 和 Android 上支持 `RTCPeerConnection.createDTMFSender()` 方法。

这是一个已过时的非标准旧方法，不再符合官方的 *Web 实时通信*（[WebRTC](https://webrtc.org/)）标准。移除该方法有助于提升不同 Web 浏览器之间的兼容性与安全性。

**在部署 Chrome 160 之前**，管理员应测试所有依赖 WebRTC 的内部或第三方 Web 通信应用。有关发布日期的更多详情，请参阅 [Chromium 发布计划](https://chromiumdash.appspot.com/schedule)。

[跟踪问题 #553274713](http://crbug.com/553274713) | [ChromeStatus.com 条目](https://chromestatus.com/feature/5160724576993280) | [规范](https://w3c.github.io/webrtc-pc/#dom-rtcpeerconnection)

---

来源：[ChromeStatus Chrome 160 版本说明](https://chromestatus.com/release-notes/160)。本页为根据英文正文制作的非官方简体中文译文。页面源码含 Copyright 2016 Google Inc. All Rights Reserved 及 [Apache License 2.0](https://www.apache.org/licenses/LICENSE-2.0) 声明。

发布核验：[ChromiumDash Windows Stable 记录](https://chromiumdash.appspot.com/fetch_releases?channel=Stable&platform=Windows&milestone=160&num=1000)与[官方 Early Stable 公告](https://chromereleases.googleblog.com/2026/12/early-stable-update-for-desktop_01645175185.html)确认 2026-12-09（UTC）已向少量 Windows 和 Mac 用户推送 160.0.8195.19/.20 Early Stable 版本。Windows Stable 首条匹配记录为 160.0.8195.19，时间为 19:56:17.242 UTC。上方保留 ChromeStatus 正文的 Preview 标记和 2027 年 1 月 5 日计划日期。
