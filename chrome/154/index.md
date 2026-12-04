---
title: Chrome 154 更新总结
description: Chrome 154 的中文更新总结、原始 Release Notes 与简体中文翻译。
---

<ReleaseCard
  software="Chrome"
  version="154"
  version-prefix=""
  date="2026-09-22"
  repository-url="https://www.google.com/chrome/"
  docs-url="https://developer.chrome.com/docs/"
  release-url="https://developer.chrome.com/release-notes/154?hl=en"
/>

## 概览

Chrome 154 新增 `scroll-marker-group` 无障碍模式、`text-decoration-inset`、自适应尺寸 `<iframe>`、`Iterator.prototype.includes()`，以及支持 `WebSocketInit` 字典和 `targetAddressSpace` 的 `WebSocket` 构造函数，并面向 ChromeOS 列入允许名单的隔离 Web 应用推出 Window Shape API。安全与兼容性方面，本版默认在访问不安全 HTTP 网站前提示用户，对 Background Fetch 强制实施 CORS 与本地网络访问（LNA）限制，收紧安全支付确认（SPC）区域设置校验，并调整了弹出框与对话框的轻触关闭事件机制。

## Breaking Change

- **Background Fetch 强制执行 CORS 与本地网络访问（LNA）限制**：Background Fetch 请求须与普通 `fetch()` 遵循相同的 CORS 与 LNA 权限检查，无法再借此绕过安全限制；企业可通过现有 LNA 企业策略（如 `LocalNetworkAccessRestrictionsTemporaryOptOut`、`LocalNetworkAccessAllowedForUrls`、`LoopbackNetworkAllowedForUrls` 等）管理过渡。
- **默认在访问不安全 HTTP 网站前提示**：用户连接 `http` 网站时 Chrome 默认弹出提示；管理员可通过 `HttpsOnlyMode` 企业策略控制该默认行为。
- **安全支付确认（SPC）区域设置验证**：当 `locale` 字段非空且所有语言标记均与 SPC 对话框语言不匹配时，将返回 `NotSupportedError` `DOMException`。
- **弹出框与对话框轻触关闭机制调整**：轻触关闭改由 `click` 事件触发（替代原有的 `pointerdown` + `pointerup` 组合），以防止触摸滚动或右键误关；依赖旧事件时序的页面逻辑需留意。

## New Feature

- **CSS、排版与无障碍**：`scroll-marker-group` 新增 `links`（默认）和 `tabs` 两种 WAI-ARIA 模式以优化键盘焦点和无障碍树语义；新增 `text-decoration-inset` 控制装饰线缩进与延伸；向 `Worker` 上下文开放 CSS Typed OM 的 `CSSStyleValue` 层级；`FontFace` 新增 `width` 属性并在 `@font-face` 中暴露 `font-width` 描述符（作为 `stretch`/`font-stretch` 别名）；支持自适应尺寸 `<iframe>` 根据嵌入内容自动调整大小。
- **JavaScript 与网络 API**：新增 `Iterator.prototype.includes()`；`WebSocket` 构造函数第二个参数支持 `WebSocketInit` 选项对象，并支持 `targetAddressSpace`（`"local"`/`"loopback"`）以便在获得本地网络权限后连接解析到本地 IP 的非 HTTPS 公共主机名服务器；Fetch API 将 `AbortController` 的中止原因一致传播至 `Response` 及其 `ReadableStream` 方法。
- **隔离 Web 应用（仅 ChromeOS）**：Window Shape API（`window.setShape()`）允许 ChromeOS 上列入允许名单的隔离 Web 应用在 `unframed` 模式且获授 `window-management` 权限时定义非矩形或不连续窗口形状，并受 `DefaultWindowManagementSetting`、`WindowManagementAllowedForUrls` 和 `WindowManagementBlockedForUrls` 企业策略管控。
- **源试用（非稳定功能）**：Private Verification Tokens（PVT，在常规浏览与隐私浏览之间低熵传递信任以减少验证码）处于源试用阶段，尚未全面稳定发布。

## Bugfix / Security

- **默认 HTTP 访问询问与 Background Fetch 安全加固**：默认对不安全 `http` 连接显示警告提示（可通过 `HttpsOnlyMode` 企业策略配置），并为 Background Fetch 强制执行 CORS 与 LNA 检查，封堵绕过普通 `fetch()` 安全策略的路径。
- **SPC 区域一致性与交互/规范修复**：校验安全支付确认 `locale` 以避免展示与对话框语言不符的数据；将弹出框与对话框轻触关闭改用 `click` 事件，修复触摸屏滚动手势或右键误关问题；按 Fetch 标准将 `AbortController` 中止原因传播至 `Response` 与流对象。
