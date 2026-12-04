---
title: Chrome 142 更新总结
description: Chrome 142 的中文更新总结、原始 Release Notes 与简体中文翻译。
---

<ReleaseCard
  software="Chrome"
  version="142"
  version-prefix=""
  date="2025-10-28"
  repository-url="https://www.google.com/chrome/"
  docs-url="https://developer.chrome.com/docs/"
  release-url="https://developer.chrome.com/release-notes/142?hl=en"
/>

## 概览

Chrome 142 扩展 CSS 视图过渡、样式容器查询范围语法、Interest Invokers（`interestfor`）与 WebGPU 纹理格式能力，并统一移动与桌面端的 `<select>` 渲染行为。安全与兼容性方面，本版正式落地本地网络访问（LNA）权限限制，将 `pointerrawupdate` 限定于安全上下文，并收紧 JSON 模块的 `*+json` MIME 验证，涉及本地设备通信或表单自定义样式的应用需重点验证。

## Breaking Change

- **本地网络访问（LNA）权限门控与安全上下文要求**：公共网站向本地 IP 或环回地址发起请求、以及内网等本地网站向环回地址发起请求，现在必须在安全上下文中通过权限提示授权；授予权限后会放宽对本地网络请求的混合内容拦截。
- **移动端与桌面端 `<select>` 渲染模式统一**：`size > 1` 或仅设置 `multiple` 统一渲染为页面内列表框（此前移动端会忽略或使用弹出框）；同时设置 `multiple` 与 `size=1` 统一渲染为弹出框（此前桌面端为页面内列表框）。
- **`pointerrawupdate` 仅在安全上下文暴露**：按照 Pointer Events 规范，在不安全上下文中隐藏该事件的触发与全局监听器。
- **JSON 模块严格校验 `*+json` MIME 令牌**：MIME 类型或子类型包含空格等非 HTTP 令牌码点时将被拒绝加载（Interop 2025 规范对齐）。
- **`::view-transition` 定位值变更**：根伪元素 `::view-transition` 从 `position: fixed` 改为 `position: absolute`；视觉包含块保持不变，但通过 `getComputedStyle` 读取的结果会变化。

## New Feature

- **CSS、视图过渡与界面交互**：新增 `document.activeViewTransition` 供 SPA 与 MPA 直接访问当前过渡对象；新增 `:target-before` 和 `:target-after` 滚动标记伪类；样式容器查询与 `if()` 支持数值比较范围语法（`>`、`<` 等）；`<button>` 和 `<a>` 新增 `interestfor` 属性与 `InterestEvent`；`SVGAElement` 新增 `download` 属性支持。
- **WebGPU 图形扩展**：新增可选 WGSL 片元着色器内建值 `primitive_index`，并扩展一级和二级 GPU 纹理格式能力（渲染附件、混合、多重采样、解析和 `storage_binding`）。
- **Web API 与导航体验**：Web Speech API 支持通过短语列表提供上下文偏好以提升特定领域识别准确度；Media Session 的 `enterpictureinpicture` 详情新增 `enterPictureInPictureReason` 区分用户主动触发与自动触发；同源且由渲染器发起的导航保留持久用户激活状态（不涵盖重新加载、历史导航与地址栏导航）。
- **源试用（非稳定功能）**：Device Bound Session Credentials（DBSC）开启第二轮源试用，支持服务器将会话绑定至单一设备的私钥并定期验证续期，尚未全面稳定发布。

## Bugfix / Security

- **本地网络设备安全与防指纹识别**：通过本地网络访问（LNA）权限提示限制跨本地网络与环回地址请求，降低针对路由器等内网设备的 CSRF 风险，并减少本地网络指纹识别面。
- **FedCM 第三方 iframe 来源透明化**：当嵌入的 iframe 属于第三方时，FedCM 界面可展示该第三方 iframe 来源而非仅显示顶层网站，让用户清晰确认凭据共享对象。
- **安全上下文与 MIME 规范合规**：限制 `pointerrawupdate` 仅在安全上下文中可用，并按 MIME Sniffing 规范收紧 `*+json` 模块校验。
