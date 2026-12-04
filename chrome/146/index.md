---
title: Chrome 146 更新总结
description: Chrome 146 的中文更新总结、原始 Release Notes 与简体中文翻译。
---

<ReleaseCard
  software="Chrome"
  version="146"
  version-prefix=""
  date="2026-03-10"
  repository-url="https://www.google.com/chrome/"
  docs-url="https://developer.chrome.com/docs/"
  release-url="https://developer.chrome.com/release-notes/146?hl=en"
/>

## 概览

Chrome 146 推出声明式滚动触发动画、作用域自定义元素注册表、WebGPU 兼容模式与瞬时附件，以及面向无 XSS 开发的原生 Sanitizer API。开发者需留意针对广告脚本的选择性权限干预、PWA 页面刷新时不再重放 `LaunchParams`、LCP 候选条目生成逻辑变化，以及 `dragover` 到 `drop` 保留 `dropEffect` 和 Data URL MIME 参数保留等行为调整。

## Breaking Change

- **选择性权限干预阻止广告脚本复用页面权限**：当页面拥有 `Bluetooth`、`Camera`、`Clipboard`、`DisplayCapture`、`Geolocation`、`Microphone`、`Serial` 或 `USB` 等敏感权限时，主 frame 或同源 iframe 中的广告脚本将被阻止使用这些权限。
- **PWA 重新加载不再将 `LaunchParams` 重新入队**：用户刷新页面时不再向 `launchQueue` 重发上次启动参数（含文件句柄）；应用若依赖刷新重放初始文件启动事件，需调整状态持久化逻辑。
- **LCP 候选条目与 WebAudio/拖放/Data URL 规范变更**：LCP 改为按每帧已绘制的最大图像或文本（而非等待加载的最大图像）发送候选条目，时间线可能出现更多中间条目；`AudioContext.playoutStats` 更名为 `playbackStats`（旧名暂作已弃用别名保留）；`drop` 事件保留最后一次 `dragover` 设置的 `dropEffect`；Data URL 的 `Content-Type` 保留 `charset`、`boundary` 等 MIME 参数。

## New Feature

- **CSS、动画与组件隔离**：新增声明式滚动触发动画（支持 CSS 与 Web Animations API）、`trigger-scope` 作用域限定、尊重系统与浏览器文本缩放的 `<meta name="text-scale">`，以及作用域自定义元素注册表（允许不同树作用域内定义同名自定义元素）。
- **WebGPU 图形扩展**：新增 WebGPU 兼容模式（`requestAdapter` 指定 `compatibility` `featureLevel` 可在 OpenGL、Direct3D 11 等较旧图形 API 上运行 WebGPU Core 子集）、`TRANSIENT_ATTACHMENT` 瞬时附件，以及 WGSL 的 `texture_and_sampler_let`。
- **JavaScript、DOM 与 WebAudio**：新增 `Iterator.concat(...items)` 迭代器串接；Navigation API 允许在 `precommitHandler` 中注册提交后处理程序；PWA 文件处理启动至现有窗口时正确填充 `LaunchParams.targetURL`；新增 `AudioContext.playbackStats` 监控音频播放延迟与欠载统计。
- **源试用（非稳定功能）**：WebNN、CPU Performance API、推测规则 `prerender` 的 `form_submission` 字段以及键盘方向键焦点导航 Focusgroup 处于源试用阶段，尚未全面稳定发布。

## Performance

- **WebGPU 瞬时附件减少显存带宽**：`TRANSIENT_ATTACHMENT` 使渲染通道操作保留在 Tile Memory 中，降低显存流量并可能省去纹理显存分配。
- **滚动触发动画卸载至 Worker 线程**：使用 CSS 声明式滚动触发动画后，浏览器可将滚动位置交互工作移出主线程。
- **LCP 中间候选条目更及时**：不再因仍在加载的大型图像阻断中间 LCP 候选条目发送，提升加载过程可观测性（Interop 2025 规范一致）。

## Bugfix / Security

- **Sanitizer API 正式落地**：内置 HTML 清理能力，可从用户提供的 HTML 中移除可能执行脚本的内容，帮助开发者防范 XSS 攻击。
- **广告脚本权限隔离**：通过选择性权限干预阻止页面内广告脚本滥用宿主已获授权的硬件与敏感 API。
- **规范与互操作修复**：修复 PWA 文件启动导向现有窗口时 `LaunchParams.targetURL` 为 `null` 的问题；按 HTML5 与 Fetch 规范修复 `dropEffect` 在 `drop` 前被覆盖以及 Data URL 丢失 MIME 参数的问题。
