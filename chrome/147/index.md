---
title: Chrome 147 更新总结
description: Chrome 147 的中文更新总结、原始 Release Notes 与简体中文翻译。
---

<ReleaseCard
  software="Chrome"
  version="147"
  version-prefix=""
  date="2026-04-07"
  repository-url="https://www.google.com/chrome/"
  docs-url="https://developer.chrome.com/docs/"
  release-url="https://developer.chrome.com/release-notes/147?hl=en"
/>

## 概览

Chrome 147 推出元素范围视图过渡、`contrast-color()`、`border-shape`、`CSSPseudoElement` 与事件 `.pseudoTarget`、WebXR Plane Detection 与 Layers、`Math.sumPrecise`，以及仅限隔离 Web 应用（IWA）的 Web Printing API，并在非 XSLT 场景引入内存安全的 Rust XML 解析器。本版同时将本地网络访问（LNA）限制扩展至 WebSocket、WebTransport 和 Service Worker 子 frame 导航，解耦 `*-width` 与 `*-style` 计算值，并更新 Device Memory API 档位。

## Breaking Change

- **LNA 限制扩展至 WebSocket、WebTransport 与 `WindowClient.navigate()`**：在安全上下文中通过 WebSocket 或 WebTransport 访问本地或环回地址将触发权限提示（现有 LNA 企业策略继续适用）；Service Worker 对子 frame 调用 `WindowClient.navigate()` 同样受 LNA 限制（暂不影响主 frame）。
- **解耦 `*-width` 与 `*-style` 计算值**：当 `border-style`、`outline-style` 或 `column-rule-style` 为 `none`/`hidden` 时，对应 `*-width` 不再强制计算为 `0px`，`getComputedStyle()` 对 `outline-width` 和 `column-rule-width` 也会返回作者指定值（与 Firefox/WebKit 一致）。
- **Device Memory API 档位变更**：返回值更新为 Android `1/2/4/8`、其他平台 `2/4/8/16/32`，取代过时的 `0.25/0.5/1/2/4/8`；依赖旧档位阈值的代码需相应调整。
- **分阶段移除用于生成 SVG 的行内 XSLT 与 `<textPath>` 优先级变化**：用于将 XML 转为 SVG 的特殊行内 XSLT 用法随 Rust XML 解析器实验分阶段弃用并移除（不会在 147 中立即覆盖所有用户）；SVG `<textPath>` 同时指定 `path` 与 `href` 时按 SVG 2 规范改为 `path` 优先。

## New Feature

- **CSS、SVG 与 DOM**：新增元素范围视图过渡 `element.startViewTransition()`（支持多元素并行过渡）、无障碍配色函数 `contrast-color()`、视图时间线具名范围 `scroll`、非矩形边框 `border-shape`、`CSSPseudoElement`（`Element.pseudo(type)`）与事件 `.pseudoTarget`（`UIEvent`/`AnimationEvent`/`TransitionEvent`）、SVG `<textPath>` 行内 `path` 属性，以及 `<link rel="modulepreload">` 预加载 JSON 与 CSS 模块（`as="json"`/`as="style"`）。
- **WebXR、JavaScript 与 Fetch**：新增 WebXR Plane Detection API（含语义标签）与 WebXR Layers；JavaScript 新增高精度求和 `Math.sumPrecise`；Fetch `Request` 新增只读布尔属性 `isReloadNavigation`（主要用于 Service Worker 的 `FetchEvent`）。
- **隔离 Web 应用（IWA）**：新增仅限 IWA 的 Web Printing API，基于互联网打印协议（IPP）语义支持查询本地打印机、提交打印任务并管理任务状态。
- **源试用（非稳定功能）**：基于 `Supports-Loading-Mode: prerender-cross-origin-frames` 的跨源 iframe 预渲染、`autofill` 表单自动填充事件，以及 WebNN 处于源试用阶段，尚未全面稳定发布。

## Performance

- **WebXR Layers 与模块预加载提效**：WebXR Layers 通过系统合成器管理图层并支持原生纹理与纹理数组，提升沉浸式绘制性能；`<link rel="modulepreload">` 支持 JSON 和 CSS 模块预加载，消除资源加载盲区。
- **Device Memory 档位升级**：新档位覆盖至 32 GB，帮助应用针对高端设备更准确地调整资源策略。

## Bugfix / Security

- **非 XSLT 场景切换至 Rust XML 解析器**：在无需 XSLT 处理的 XML 解析路径中用内存安全的 Rust 解析器取代 C 语言 `libxml2`，消除 XML 解析中的内存破坏类安全风险。
- **本地网络访问防护面补齐与防指纹识别**：将 LNA 权限控制覆盖到 WebSocket、WebTransport 及 Service Worker 子 frame 的 `WindowClient.navigate()`，同时更新 Device Memory 取值范围以降低低端设备的指纹识别风险。
