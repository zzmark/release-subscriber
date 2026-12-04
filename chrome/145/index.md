---
title: Chrome 145 更新总结
description: Chrome 145 的中文更新总结、原始 Release Notes 与简体中文翻译。
---

<ReleaseCard
  software="Chrome"
  version="145"
  version-prefix=""
  date="2026-02-10"
  repository-url="https://www.google.com/chrome/"
  docs-url="https://developer.chrome.com/docs/"
  release-url="https://developer.chrome.com/release-notes/145?hl=en"
/>

## 概览

Chrome 145 带来可自定义 `<select>` 列表框、多列换行、ECMAScript `Map`/`WeakMap` Upsert 方法、内存上下文的 IndexedDB SQLite 后端，以及 Device Bound Session Credentials（DBSC）和 `Origin` API 等重要安全能力。升级时需重点评估移除 `UserAgentReduction` 企业策略、移除 macOS 过时虚拟摄像头与 BMP 嵌入扩展、本地网络访问权限拆分，以及 `LayoutShift` 单位和 `clipboardchange` 触发条件收紧带来的影响。

## Breaking Change

- **移除 `UserAgentReduction` 企业策略**：策略不再生效，Chrome 默认发送精简版 User-Agent 字符串；依赖旧版完整 User-Agent 的系统需迁移至 User-Agent Client Hints（UA-CH）。
- **移除 macOS 过时虚拟摄像头与 BMP 嵌入扩展**：停止对所有受支持 macOS 版本上过时虚拟摄像头的支持，并移除在 BMP 中嵌入 JPEG 或 PNG 的扩展。
- **`LayoutShift` 归因单位与 `clipboardchange` 权限变更**：`LayoutShift` 的 `prevRect` 和 `currentRect` 改为以 CSS 像素（而非物理像素）报告；`clipboardchange` 事件改为要求具备持久用户激活或 `clipboard-read` 权限才触发；在 `contenteditable` 非折叠选区使用删除快捷键时，`beforeinput`/`input` 的 `inputType` 更正为 `deleteContentBackward`/`deleteContentForward`。
- **本地网络访问权限拆分与 `Trusted Types` 规范对齐**：将单一的 `local-network-access` 拆分为 `local-network` 和 `loopback-network`（旧名称继续作为别名保留用于 `permissions.query` 与 `Permissions Policy`）；`Trusted Types` 随 HTML/DOM/CSP 规范整合更新实现，部分边界修复可能被开发者察觉。

## New Feature

- **CSS、排版与界面控件**：支持 `text-justify`、`letter-spacing`/`word-spacing` 百分比值、`column-wrap`/`column-height` 多列换行、列表框模式下的可自定义 `<select>`（`appearance: base-select`，多选弹出框尚不支持）、`focus({ focusVisible })` 选项、非根滚动容器弹性过度滚动效果、强制颜色模式单色 Emoji、改进大 `border-radius`（含 `corner-shape`）阴影与裁剪轮廓计算，以及 `GlobalEventHandlers.onanimationcancel`。
- **JavaScript 与 Web API**：新增 `Map`/`WeakMap` 的 `getOrInsert` 与 `getOrInsertComputed`、崩溃报告键值 API `window.crashReport`、`NavigationTransition.to`、Cookie Store API `maxAge`、WebRTC `VideoFrame.metadata()`（暴露 `rtpTimestamp`）、安全支付确认（SPC）浏览器绑定密钥与 Android 对话框界面更新，以及 Android 端通过 `window.screenX`/`screenY`/`outerWidth`/`outerHeight` 报告真实窗口坐标。
- **图形与隔离 Web 应用**：WebGPU 新增 `subgroup_uniformity` 一致性作用域分析；隔离 Web 应用的 `Controlled Frame` 新增 `WebRequest.SecurityInfo`，可获取经浏览器验证的服务器证书指纹以校验原始 TCP/UDP 连接。
- **源试用（非稳定功能）**：Blink 基于纯 Rust `jxl-rs` 的 JPEG XL（`image/jxl`）解码（受构建与功能标志控制）及 WebAudio 可配置音频渲染块（`renderSizeHint`）处于源试用阶段，尚未全面稳定发布。

## Performance

- **IndexedDB SQLite 后端（内存上下文）**：无痕模式等内存上下文的 IndexedDB 重写为基于 SQLite 后端（替代 LevelDB + 普通文件），提高可靠性并在一定程度上改善性能，Web API 不变；磁盘持久化数据暂不迁移。
- **性能与渲染计时扩展**：`PerformanceNavigationTiming` 新增 `confidence` 字段帮助识别双峰导航计时；Element Timing、LCP、Long Animation Frames 和 Paint Timing 新增 `paintTime` 与 `presentationTime`（不含 Event Timing）。

## Bugfix / Security

- **Device Bound Session Credentials（DBSC）**：支持网站将用户会话绑定到特定设备，降低被盗会话 Cookie 在其他设备上被复用的风险。
- **原生 `Origin` API**：提供封装来源概念的 `Origin` 对象及比较、解析、序列化方法，减少手工处理序列化来源字符串导致的安全漏洞。
- **LNA 拆分、`Trusted Types` 对齐与剪贴板/支付加固**：本地网络访问权限细分为 `local-network` 与 `loopback-network`；按最新 HTML/DOM/CSP 规范对齐 `Trusted Types`；限制 `clipboardchange` 需持久用户激活或 `clipboard-read` 权限以防未授权监视剪贴板；安全支付确认增加不可跨设备同步的浏览器绑定密钥。
- **跨平台行为修复**：修复 Android 平板自由窗口模式下窗口坐标恒为 `(0, 0)` 且外部尺寸误等于视口尺寸的问题，并修正 `contenteditable` 选区删除命令的 `inputType`。
