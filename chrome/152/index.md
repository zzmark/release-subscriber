---
title: Chrome 152 更新总结
description: Chrome 152 的中文更新总结、原始 Release Notes 与简体中文翻译。
---

<ReleaseCard
  software="Chrome"
  version="152"
  version-prefix=""
  date="2026-08-25"
  repository-url="https://www.google.com/chrome/"
  docs-url="https://developer.chrome.com/docs/"
  release-url="https://developer.chrome.com/release-notes/152?hl=en"
/>

## 概览

Chrome 152 扩展 `CSSPseudoElement`、推出跨 Shadow DOM 的 Reference Target 与 `OpaqueRange`，并正式上线连接允许名单（Connection Allowlists）、CPU Performance API，以及面向隔离 Web 应用（IWA）的子应用和无边框显示模式。安全与兼容性方面，本版正式移除 Private Aggregation API、开启客户端 XSLT 弃用试用、为安全浏览增强保护新增可疑网站警告，并调整了 macOS 上 PWA 通知与徽章行为。

## Breaking Change

- **移除 Private Aggregation API**：随 Chrome 维持当前第三方 Cookie 方案，Private Aggregation API 正式移除。
- **客户端 XSLT 启动弃用试用**：客户端 XSLT 已弃用并计划移除；从 Chrome 152 开始提供弃用试用，为尚未完成迁移的网站争取额外过渡时间。
- **macOS 上 PWA 通知归属与 Badging API 变化**：已安装 PWA 的通知原生归属于应用本身而非 Google Chrome；Chrome 不再支持 macOS 通知的 `requireInteraction` 字段，且通过 Badging API 显示应用徽章现在需要通知权限。

## New Feature

- **CSS 与 DOM/HTML**：`CSSPseudoElement` 扩展支持 `::backdrop`、`::scroll-marker` 和 `::view-transition`；新增 CSS Color 5 `alpha()` 相对透明度函数与标准化的 `window-drag`（`move`/`none`，替代 `app-region`）；全局暴露 HTML `autocorrect` 属性；正式推出表单文本区间接口 `OpaqueRange` 及跨根 ARIA 的 Reference Target（`shadowrootreferencetarget` / `ShadowRoot.prototype.referenceTarget`）。
- **隔离 Web 应用（IWA）**：新增 IWA 子应用（单一 IWA 安装项下创建多个独立外观与操作系统集成的子应用）与无边框显示模式（移除标准窗口边框与标题栏），均支持企业策略管理。
- **网络、媒体与 WebGPU**：正式推出连接允许名单（通过 HTTP 响应头限制文档与 Worker 可访问的外部端点）与 CPU Performance API（支持 Chrome 设置与企业策略覆盖档位）；`navigator.mediaCapabilities.decodingInfo()` 新增 `encryptionScheme`（如 `'cenc'`/`'cbcs'`）查询；`getDisplayMedia()` 新增音频偏好采集提示；WebGPU 新增 `"subgroup-size-control"` 可选功能。
- **源试用（非稳定功能）**：客户端 XSLT 弃用试用、推测规则视口启发式实验性控制项以及 User Agent Image Replacement API 处于源试用阶段，尚未全面稳定发布。

## Performance

- **CPU 性能分级与 WebGPU 子组调优**：CPU Performance API 让应用结合设备性能档位与 Compute Pressure API 动态调整体验负载；WebGPU `"subgroup-size-control"` 允许计算着色器针对目标硬件（尤其是 AI 推理等工作负载）显式设定子组大小以优化计算性能。

## Bugfix / Security

- **可疑网站警告（安全浏览增强保护）**：在已确认恶意网站整页警告之外，为启用安全浏览增强保护的用户新增针对潜在恶意信号网站的可跳过警告弹窗，并可通过安全浏览策略配置。
- **连接允许名单（Connection Allowlists）出站防护**：通过服务端 HTTP 响应头下发获准外部端点名单，由浏览器在发起 Fetch 等网络请求前核对并拦截未授权连接，收敛外联风险面。
