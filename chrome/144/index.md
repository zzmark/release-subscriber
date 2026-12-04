---
title: Chrome 144 更新总结
description: Chrome 144 的中文更新总结、原始 Release Notes 与简体中文翻译。
---

<ReleaseCard
  software="Chrome"
  version="144"
  version-prefix=""
  date="2026-01-13"
  repository-url="https://www.google.com/chrome/"
  docs-url="https://developer.chrome.com/docs/"
  release-url="https://developer.chrome.com/release-notes/144?hl=en"
/>

## 概览

Chrome 144 正式带来 ECMA262 `Temporal` 现代日期时间 API、声明式 `<geolocation>` 权限元素、CSS `@scroll-state` 的 `scrolled` 查询与 `caret-shape`、WebGPU Uniform Buffer 标准布局，以及 Event Timing 的 `performance.interactionCount`。本版同时宣布弃用非 XSLT XML 文档的外部实体加载以及 Private Aggregation、Shared Storage、Protected Audience 等 Privacy Sandbox API，并调整 SVG2 `<use>` 层叠与 DOM 节点移除后的指针边界事件行为。

## Breaking Change

- **弃用 XML 外部实体与外部 DTD 加载**：Chrome 计划弃用并移除不使用 XSLT 的 XML 文档同步加载外部实体或 `DOCTYPE ... SYSTEM` 外部 DTD 的行为；依赖外部实体解析的应用需提前迁移。
- **弃用并移除多项 Privacy Sandbox API**：由于 Chrome 维持当前第三方 Cookie 方案，Private Aggregation API、Shared Storage API 和 Protected Audience API 均进入弃用与移除计划。
- **SVG2 `<use>` 层叠与指针边界事件行为变更**：`<use>` 实例子树中的 CSS 选择器改为匹配实例化元素，不再匹配克隆子树外的祖先和兄弟元素（同时 `:hover` 等状态选择器开始在实例中生效）；当命中节点从 DOM 移除后，指针/鼠标边界事件（`over`/`out`/`enter`/`leave`）的逻辑目标改为仍附着在 DOM 中的最近祖先。
- **`overscroll-behavior` 与 `@container` 作用范围调整**：`overscroll-behavior` 现已对不可滚动（无溢出）的滚动容器及键盘滚动生效；`@container` 的 `container-name` 匹配不再受 Shadow Tree 作用域限制，可能影响跨 Shadow DOM 同名容器的匹配结果。

## New Feature

- **CSS、动画与视觉**：新增页面内查找结果高亮伪元素、`caret-shape`（`auto`/`bar`/`block`/`underscore`）、`@scroll-state` 的 `scrolled` 滚动方向查询、`background-position-x/y` 独立属性（及 `-webkit-mask-position`）边缘相对语法，以及 `ViewTransition.waitUntil()` 延迟销毁伪元素树（适配滚动驱动动画）；`anchor()` 与 `anchor-size()` 支持按变换后锚点边界框解析。
- **JavaScript、DOM 与排版**：正式支持 ECMA262 `Temporal` 顶层日期时间命名空间；新增由用户点击激活的声明式 `<geolocation>` 元素（由原 `<permission>` 源试用演进而来）；新增 `clipboardchange` 系统剪贴板变更事件；`SVGAElement` 新增 `ping`、`hreflang`、`type`、`referrerPolicy` 属性；MathML RTL 运算符支持字符级及 `rtlm` 字形级镜像。
- **图形、设备与媒体**：WebGPU 新增 WGSL Uniform Buffer 标准布局（解除数组与嵌套结构 16 字节对齐限制）和 `subgroup_id`/`num_subgroups` 内建值；WebXR 新增 `XRVisibilityMaskChange` 事件和 `XRView` 唯一标识；Android 支持指针锁定（Pointer Lock）；WebRTC `RTCDegradationPreference` 新增 `maintain-framerate-and-resolution`。
- **隔离 Web 应用（IWA）**：Direct Sockets API 新增 UDP 组播订阅、接收与发送参数支持（仅限 IWA）。
- **源试用（非稳定功能）**：增强版 Canvas `TextMetrics`（选区矩形、边界框查询与字形簇操作）以及感知上下文的媒体元素处于源试用阶段，尚未全面稳定发布。

## Performance

- **`performance.interactionCount` 指标**：Event Timing API 正式暴露页面总交互数 `performance.interactionCount`（Interop 2025），可用于准确计算交互次数超过 50 次页面的 p98 INP 指标。
- **WebXR 可见区域裁剪**：`XRVisibilityMaskChange` 以网格顶点和索引描述用户视口可见区域，使 WebXR 应用仅绘制可见部分以优化渲染性能。
- **事件驱动的剪贴板同步**：`clipboardchange` 事件替代定时轮询，降低远程桌面等 Web 应用同步系统剪贴板的开销。

## Bugfix / Security

- **高熵客户端提示权限策略**：新增 `ch-ua-high-entropy-values` 权限策略，让顶层网站限制子文档通过 `navigator.userAgentData.getHighEntropyValues()` 采集高熵 User-Agent 客户端提示。
- **收敛 XML 外部实体解析攻击面**：计划弃用非 XSLT XML 解析中的同步外部实体/DTD 获取，消除非验证解析器的外部实体加载风险。
