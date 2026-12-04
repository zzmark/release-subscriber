---
title: Chrome 148 更新总结
description: Chrome 148 的中文更新总结、原始 Release Notes 与简体中文翻译。
---

<ReleaseCard
  software="Chrome"
  version="148"
  version-prefix=""
  date="2026-05-05"
  repository-url="https://www.google.com/chrome/"
  docs-url="https://developer.chrome.com/docs/"
  release-url="https://developer.chrome.com/release-notes/148?hl=en"
/>

## 概览

Chrome 148 正式发布设备端多模态 Prompt API、Web App Manifest 本地化、仅按名称的 CSS 容器查询与 `@supports at-rule()`、`<video>`/`<audio>` 延迟加载，以及 Android 平台的 Web Serial API 与 `SharedWorker` 重新启用。开发者需关注 URL 解析启用 `IDNA2008` `ContextJ` 规则、拖放事件 `dropEffect` 与拖动开始指针事件序列的规范变更，以及相同 `src` 重赋值不再重新请求 `no-store` 图像的行为调整。

## Breaking Change

- **启用 IDNA `ContextJ` 规则**：URL 解析器启用 `IDNA2008` `ContextJ`（`CheckJoiners`），禁止域名多数位置中出现 `ZWNJ`（`U+200C`）和 `ZWJ`（`U+200D`）字符。
- **拖放 `dropEffect` 与指针事件序列规范化**：`dragEnter`/`dragOver` 的 `dropEffect` 改为按 `effectAllowed` 设置、`dragLeave` 固定为 `none`；非 Android 平台在拖动开始后也向拖动源派发 `pointercancel`、`pointerout` 和 `pointerleave`，终止当前指针事件流。
- **同一 `src` 重新赋值复用 `no-store` 图像**：对 `<img>` 重新赋予相同 `src` 时优先复用文档内已解码图像而不再因 `Cache-Control: no-store` 强制回源（与 Gecko、WebKit 一致）；依赖重复赋值强制刷新图像的逻辑需改用其他缓存失效方式。

## New Feature

- **CSS、排版与媒体**：支持仅按 `container-name` 进行容器查询（无需再设 `container-type`）、`@supports` 中使用 `at-rule()` 检测 at-rule、`revert-rule` 层叠关键字、`text-decoration-skip-ink: all`、Open Font Format `avar2` 可变字体插值与渲染，以及 `<video>`/`<audio>` 的 `loading="lazy"` 延迟加载。
- **Web API、身份与设备端 AI**：推出设备端多模态 Prompt API（支持文本、图像、音频输入及正则与 JSON Schema 输出约束）；新增 WebAuthn（Web Authentication）Immediate UI 模式（存在 Passkey 或密码时直达登录界面，否则立即返回 `NotAllowedError`）；`SharedWorker` 新增 `extendedLifetime: true` 以在客户端卸载后继续完成异步任务；Payment Request 新增查询安全支付确认能力的静态方法；WebGPU 计算着色器新增 `linear_indexing`；WebRTC 新增 `alwaysNegotiateDataChannels`。
- **Web 应用与 Android 平台**：Web App Manifest 支持按用户语言地区本地化名称、说明、图标与快捷方式；Android 版 Chrome 新增 Web Serial API 并重新启用 `SharedWorker`。
- **源试用（非稳定功能）**：声明式 CSS 模块脚本、Container Timing API、Web 应用 HTML 安装元素、Long Animation Frames 样式时长（`styleDuration`/`forcedStyleDuration`）、HTML-in-canvas、连接允许名单、Prompt API 采样参数（`temperature`/`topK`）、HTML 处理指令解析以及 `OpaqueRange` 均处于源试用阶段，尚未全面稳定发布。

## Performance

- **媒体延迟加载、图像复用与字体体积优化**：`<video>` 与 `<audio>` 支持 `loading="lazy"` 延后视口外媒体加载，改善首屏性能与流量消耗；同 `src` 重赋值复用已解码 `no-store` 图像减少重复请求；Open Font Format `avar2` 通过高效轴关系编码缩小可变字体体积。
- **Resource Timing 诊断增强**：`PerformanceResourceTiming` 新增 `contentType` 字段记录所获取资源的 `Content-Type` HTTP 响应头，便于精细化分析资源加载性能。

## Bugfix / Security

- **IDNA `ContextJ` 域名校验加固**：通过 ICU 启用 `UIDNA_CHECK_CONTEXTJ` 限制国际化域名中的零宽连接符与非连接符，降低域名欺骗和混淆风险。
- **拖放与指针事件互操作修复**：修正 `dragEnter`/`dragOver`/`dragLeave` 的 `dropEffect` 初始值，并补齐桌面平台拖动启动后的 `pointercancel`/`pointerout`/`pointerleave` 抑制事件。
