---
title: Chrome 141 更新总结
description: Chrome 141 的中文更新总结、原始 Release Notes 与简体中文翻译。
---

<ReleaseCard
  software="Chrome"
  version="141"
  version-prefix=""
  date="2025-09-30"
  repository-url="https://www.google.com/chrome/"
  docs-url="https://developer.chrome.com/docs/"
  release-url="https://developer.chrome.com/release-notes/141?hl=en"
/>

## 概览

Chrome 141 重点强化数字凭据展示、导航预提交控制、HTTP 磁盘缓存与 IndexedDB 批量读取性能，并推出基于 Ed25519 签名的子资源完整性验证与 ARIA Notify API。升级时需重点关注 Storage Access API 收紧为严格同源语义、本地网络访问（LNA）引入权限提示限制，以及预取/预渲染继续移除旧版 `Purpose: prefetch` 请求头。

## Breaking Change

- **Storage Access API 严格同源策略**：在 iframe 中调用 `document.requestStorageAccess()` 后，默认仅为发往 iframe 同源（而非同站点）的请求附加 Cookie；如需放开跨站 Cookie，需使用 `CookiesAllowedForUrls` 策略或 Storage Access Headers。
- **本地网络访问（LNA）权限限制**：Chrome 141 起通过权限提示限制向用户本地网络发起的请求；针对尚未迁移至安全上下文的站点，官方同步提供过渡期源试用。
- **移除预取与预渲染中的 `Purpose: prefetch` 请求头**：推测规则的预取/预渲染、`<link rel=prefetch>` 及非标准 `<link rel=prerender>` 将通过开关逐步停止发送旧版 `Purpose: prefetch` 请求头，服务端需改用 `Sec-Purpose`。

## New Feature

- **数字凭据与身份**：Digital Credentials API 正式支持展示流程（Android 端基于 `IdentityCredential` CredMan，支持 ISO mDoc、W3C 可验证凭据及多钱包应用）；FedCM 账户选择器支持使用电话号码和用户名作为全名/邮箱之外的替代标识字段。
- **导航与 DOM 无障碍**：Navigation API 的 `navigateEvent.intercept()` 新增 `precommitHandler`，可将导航提交推迟至异步处理完成，并在提交前修改目标 URL、状态及历史记录行为；新增 ARIA Notify API（`ariaNotify` 及 `"aria-notify"` 权限策略）支持不依赖 DOM 更新的屏幕阅读器播报；嵌套 `<svg>` 支持通过属性和 CSS 设置 `width`/`height`。
- **媒体捕获与 WebRTC**：屏幕捕获新增 `restrictOwnAudio` 约束与 `getDisplayMedia()` 的 `windowAudio`（`exclude`/`system`/`window`）选项；WebRTC 推出符合 Interop 2025 的 Encoded Transform V2（不含仍在讨论的 `generateKeyFrame` 方法），`getUserMedia()` 的 `echoCancellation` 扩展支持 `"all"` 和 `"remote-only"`，同时将 RTP 统计对象创建时机与规范对齐。
- **受管 ChromeOS 专属**：Device Attributes API 新增权限策略及 `DeviceAttributesBlockedForOrigins`、`DefaultDeviceAttributesSetting` 策略，仅面向受管 ChromeOS 上由策略安装的 Kiosk Web 应用和隔离 Web 应用。
- **源试用（非稳定功能）**：本地网络访问非安全上下文过渡试用、AI 驱动的 Proofreader API、扩展 CSP `script-src`（`script-src-v2` URL 与 `eval()` 哈希允许名单）以及 WebAssembly 自定义描述符处于源试用阶段，尚未全面稳定发布。

## Performance

- **HTTP 磁盘缓存支持 `No-Vary-Search`**：所有使用 HTTP 磁盘缓存的场景均可利用 `No-Vary-Search` 响应头，让仅查询参数（如转化跟踪 ID）不同的 URL 共享缓存条目，减少重复回源请求。
- **IndexedDB 批量读取提速**：`IDBObjectStore` 和 `IDBIndex` 新增 `getAllRecords()`，并为 `getAll()`、`getAllKeys()` 增加方向参数；相比传统游标遍历显著加快读取速度，Microsoft 实测工作负载耗时减少 350 毫秒。
- **推测规则桌面端 `"eager"` 优化**：桌面端 `"eager"` 推测规则改为在短于 `"moderate"` 的链接悬停时间后触发预取/预渲染，不再与 `"immediate"` 等同，在响应速度与预加载开销之间取得更好平衡。

## Bugfix / Security

- **基于签名的完整性（Signature-based Integrity）**：支持服务器用 Ed25519 密钥对为响应签名、开发者要求浏览器使用指定公钥验证资源来源，在基于 URL 的 CSP 与基于内容哈希的 SRI 之外补充来源完整性防护。
- **跨站 Cookie 与本地网络边界收紧**：通过 Storage Access API 严格同源策略与本地网络访问权限提示降低跨站和本地网络滥用风险。
- **CSSOM 与 HTML 显示算法修复**：修复 `window.getComputedStyle(element)` 枚举时漏掉自定义属性且未计入 `length()` 的问题（与 Firefox/Safari 保持一致）；更新 `hidden=until-found` 与 `<details>` 祖先显示算法以防止浏览器进入无限循环。
