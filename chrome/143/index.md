---
title: Chrome 143 更新总结
description: Chrome 143 的中文更新总结、原始 Release Notes 与简体中文翻译。
---

<ReleaseCard
  software="Chrome"
  version="143"
  version-prefix=""
  date="2025-12-02"
  repository-url="https://www.google.com/chrome/"
  docs-url="https://developer.chrome.com/docs/"
  release-url="https://developer.chrome.com/release-notes/143?hl=en"
/>

## 概览

Chrome 143 新增 CSS 锚定回退容器查询、WebTransport 应用协议协商、WebGPU 纹理分量重排、FedCM 结构化 JSON 响应，以及仅限隔离 Web 应用（IWA）的 Web Smart Card API，并将 ICU 升级至 77（支持 Unicode 16）。升级时需重点关注 ICU 77 对意大利语数字和部分英语日期格式的影响、EditContext `TextFormat` 枚举值更正，以及 XSLT、`Intl.Locale` getter 和多项 FedCM 字段进入弃用或控制台警告阶段。

## Breaking Change

- **ICU 77（Unicode 16）区域格式变更**：意大利语四位数默认不再添加千位分隔符（如 `1234` 而非 `1.234`，可通过 `Intl.NumberFormat` 的 `useGrouping` 参数恢复）；`en-AU`、`en-GB`、`en-IN` 的完整星期名称后新增逗号（如 `Saturday, 30 April 2011`）。依赖 `Intl` 精确输出字符串的应用需检查解析逻辑与测试。
- **EditContext `TextFormat` 属性值更正**：`underlineStyle` 和 `underlineThickness` 改为符合规范的小写值（`none`/`solid`/`dotted`/`dashed`/`wavy` 与 `none`/`thin`/`thick`），替代此前错误的 PascalCase 值与 `Squiggle`。
- **弃用 XSLT 与 `Intl.Locale` getter**：Chromium 宣布计划弃用并移除客户端 XSLT；同时按 TC39 第 3 阶段变更弃用 `Intl.Locale` 信息提案中的若干 getter（改为函数）。
- **FedCM 配置与字段迁移警告**：使用 `client_metadata_endpoint` 的 IdP 须在 `.well-known/web-identity` 中显式定义 `accounts_endpoint` 和 `login_url`；`navigator.credentials.get()` 的顶层 `nonce` 迁至 `params` 字段，`IdentityCredentialError.code` 更名为 `error`。以上变更在 Chrome 143 均处于控制台警告阶段。

## New Feature

- **CSS 与排版**：新增 `@container anchored(fallback)` 锚定回退容器查询、`background-position-x/y` 独立属性（及 `-webkit-mask-position`）边缘相对语法，以及用于覆盖 OpenType 字形替换语言的 `font-language-override` 属性。
- **Web 应用、DOM 与输入**：Web App Manifest 引入规范化的更新资格算法；`WindowEventHandlers` 新增 `ongamepadconnected` 和 `ongamepaddisconnected` 属性；`contenteditable` 的 `insertFromPaste`、`insertFromDrop` 和 `insertReplacementText` 输入事件填充 `dataTransfer` 属性；JavaScript DOM API 放宽元素与属性名称的合法字符范围以匹配 HTML 解析器。
- **网络、图形与媒体**：WebTransport 支持握手期间协商应用协议；WebGPU 的 `GPUTextureView` 支持纹理颜色分量重排（swizzle）；FedCM 允许 IdP 通过 `id_assertion_endpoint` 返回结构化 JSON 对象；WebRTC 后续 Offer/Answer 不再未经请求重排已协商的 RTP 头扩展。
- **隔离 Web 应用（IWA）**：新增仅限 IWA 的 Web Smart Card API，支持访问操作系统 PC/SC 智能卡读卡器，并可通过 `DefaultSmartCardConnectSetting`、`SmartCardConnectAllowedForUrls` 和 `SmartCardConnectBlockedForUrls` 策略管控。
- **源试用（非稳定功能）**：Digital Credentials API 签发支持与 Web Install API 处于源试用阶段，尚未全面稳定发布。

## Performance

- **移动端推测规则 `"eager"` 优化**：在移动端，`eager` 推测规则的预取与预渲染改为在 HTML 锚点元素短暂进入视口后触发，提升移动页面导航响应速度并控制预加载开销。

## Bugfix / Security

- **XSLT 安全弃用与 FedCM 隐私约束**：因 `libxslt` 维护不足与内存安全漏洞风险，正式启动客户端 XSLT 弃用与移除计划；FedCM 引入 `client_metadata` 直接端点约束（当前为警告阶段）以防跨站关联用户身份。
- **规范一致性修复**：修复 EditContext `TextFormat` 枚举值偏离规范的问题，并统一 DOM API 字符校验及 WebRTC RTP 头扩展协商顺序。
