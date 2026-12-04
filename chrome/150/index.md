---
title: Chrome 150 更新总结
description: Chrome 150 的中文更新总结、原始 Release Notes 与简体中文翻译。
---

<ReleaseCard
  software="Chrome"
  version="150"
  version-prefix=""
  date="2026-06-30"
  repository-url="https://www.google.com/chrome/"
  docs-url="https://developer.chrome.com/docs/"
  release-url="https://developer.chrome.com/release-notes/150?hl=en"
/>

## 概览

Chrome 150 集中扩展 CSS 排版与布局（`text-fit`、`flex-wrap: balance`、`url()` 请求修饰符等）、DOM 声明式焦点导航 `Focusgroup` 与乱序流式更新、WebGPU Immediates，以及同站点 PWA 来源迁移能力。升级时需重点检查 `data:` URL 创建的 Dedicated Worker 与 Shared Worker 改为分配不透明来源、禁止对插件及跨源/受限 iframe 应用 SVG 滤镜，以及 `popover=hint` 和 `beforetoggle` 状态校验收紧带来的影响。

## Breaking Change

- **`data:` URL 创建的 Dedicated Worker 与 Shared Worker 使用不透明来源**：不再自动继承创建者的同源安全来源，无法再经由 `BroadcastChannel` 或同源存储访问创建者敏感数据（但仍保留在相同存储分区内）。
- **禁止对插件和跨源/受限 iframe 应用 SVG 滤镜**：SVG 滤镜不再应用于 PDF 等嵌入式插件以及跨源或沙盒 iframe，浏览器将改用不含 SVG 滤镜的最高层祖先效果。
- **`popover=hint` 堆叠模型与 `beforetoggle` 约束收紧**：修订 `popover=hint` 与 `popover=auto` 交互模型（在 `popover=hint` 内嵌套 `popover=auto` 时按提示弹出框降级运行）；在 `beforetoggle` 事件内部打开或关闭弹出框的所有场景现在更可靠地抛出 `InvalidStateError`。

## New Feature

- **CSS 布局、颜色与请求控制**：新增 `text-fit`、`flex-wrap: balance`、`background-clip: border-area`、`image(<color>)`、`light-dark()` 图像值支持、`polygon()` 顶点圆角参数、可动画化 `zoom`、CSS `url()` 请求修饰符（`cross-origin()`、`integrity()`、`referrer-policy()`）、逗号分隔 `@container` 查询、`@supports` 的 `named-feature()`、`overscroll-behavior: chain`、`@page` 的 `page-margin-safety`、映射 SVG `pathLength` 的 `path-length`，以及供初始配置文件中已安装 Web 应用使用的 `AccentColor` 和 `AccentColorText` 系统颜色。
- **DOM 与 HTML**：正式推出声明式焦点导航 `Focusgroup`、结合 `<template for>` 与处理指令范围（`<?marker>`/`<?start>`/`<?end>`）的乱序流式更新、HTML 处理指令解析（`<?target data>`）、`Element`/`Window` 程序化平滑滚动返回完成状态 `Promise`，以及同步更新同一 `<select>` 内所有后代 `selectedcontent` 元素。
- **图形、语音与 Web 应用**：WebGPU 新增 WGSL `immediate` 地址空间与 `setImmediateData()`；Web Speech API 的 `SpeechRecognitionOptions` 新增设备端识别质量档位 `quality`（`command`/`dictation`/`conversation`）；新增同站点 PWA 来源迁移机制（受 `WebAppInstallForceList` 企业策略强制安装的应用不会向用户提供迁移）。
- **源试用（非稳定功能）**：电子邮件验证协议（EVP）、`performance.getSpeculations()` 推测加载测量以及 `WebRTC` 诊断日志 API（由 `WebRtcDiagnosticLogCollectionAllowedForOrigins` 企业策略启用）处于源试用阶段，尚未全面稳定发布。

## Performance

- **WebGPU Immediates 降低小数据提交开销**：通过 `setImmediateData()` 直接向渲染/计算通道着色器传递少量频繁更新的数据，无需创建或更新 GPU 缓冲对象与绑定组。

## Bugfix / Security

- **Worker 来源隔离与嵌入式滤镜防护**：为 `data:` URL 创建的 Dedicated Worker 和 Shared Worker 分配独立不透明来源以防越权读取同源存储；禁止向插件与跨源/沙盒 iframe 应用 SVG 滤镜；CSS `url()` 支持 `cross-origin()`、`integrity()` 和 `referrer-policy()` 请求安全修饰符。
- **`selectedcontent` 安全性与 `beforetoggle` 重入修复**：将插入、移除或移动节点步骤期间的 `selectedcontent` 更新推迟至后插入步骤或微任务以修复安全问题；重构 `beforetoggle` 弹出框状态检测以消除循环重入错误。
