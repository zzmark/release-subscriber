---
title: Chrome 149 更新总结
description: Chrome 149 的中文更新总结、原始 Release Notes 与简体中文翻译。
---

<ReleaseCard
  software="Chrome"
  version="149"
  version-prefix=""
  date="2026-06-02"
  repository-url="https://www.google.com/chrome/"
  docs-url="https://developer.chrome.com/docs/"
  release-url="https://developer.chrome.com/release-notes/149?hl=en"
/>

## 概览

Chrome 149 正式推出网格与弹性盒的 CSS 间隙装饰、扩展 `shape-outside` 形状函数与 SVG `path-length` CSS 属性，并改进异步剪贴板读取效率与包含活跃 WebSocket 页面的 bfcache 缓存能力。升级时需注意页面进入 bfcache 时会主动关闭活跃 WebSocket 连接、系统强调色访问范围收紧，以及移除 `<table>` 默认灰色边框和调整顶层元素的用户操作伪类匹配边界。

## Breaking Change

- **进入 bfcache 时关闭活跃 WebSocket**：活跃 WebSocket 连接不再阻塞页面进入 bfcache，但浏览器会在页面进入 bfcache 时断开连接；应用需监听页面恢复事件并重新建立 WebSocket 连接。
- **系统强调色访问限于 Web 应用与初始配置文件**：`AccentColor`、`AccentColorText` 及 `accent-color: auto` 不再对普通网页暴露用户系统强调色。
- **移除 `<table>` UA 样式表中的 `border-color: gray`**：遵循 HTML 规范，未显式声明边框颜色的表格边框改为默认使用 `currentColor`（与 Firefox、WebKit 一致）。
- **用户操作伪类止步于顶层边界**：`:hover`、`:active` 和 `:focus-within` 向上匹配父级链时最多匹配到第一个顶层元素，悬停或激活顶层元素不再触发其外部祖先样式变化。

## New Feature

- **CSS 布局、形状与排版**：正式推出 CSS 间隙装饰（支持网格与弹性盒的 `column-rule-inset`、`row-rule-inset`、`column-rule-visibility-items`、`row-rule-visibility-items` 及分隔线动画）；`shape-outside` 新增 `path()`、`shape()`、`rect()` 和 `xywh()`；新增 `image-rendering: crisp-edges` 及映射 SVG `pathLength` 的 CSS `path-length` 属性；与 `text-overflow: ellipsis` 文本交互时临时切换为裁剪显示，便于编辑和插入符导航。
- **Web API 与平台集成**：新增 `Intl.Locale.prototype.variants` 及构造选项；Payment Request 支付处理程序可区分用户取消（`AbortError`）与支付应用内部错误（`OperationError`）；Windows 触摸键盘 TSF 尊重可编辑元素上的 `autocorrect="off"`。
- **源试用（非稳定功能）**：事件驱动的低延迟 Gamepad 输入（`rawgamepadinputchange`）、`focus-without-user-activation` 权限策略以及 WebAssembly 自定义描述符处于源试用阶段，尚未全面稳定发布。

## Performance

- **选择性读取剪贴板格式**：异步剪贴板 `read()` 不再在调用时急切拉取全部操作系统剪贴板格式，而是推迟至应用调用 `getType()` 时按需获取，降低 CPU 占用并提高响应速度。
- **活跃 WebSocket 页面支持 bfcache**：不再因活跃 WebSocket 阻止文档进入往返缓存（bfcache），提升历史前进/后退导航恢复速度。

## Bugfix / Security

- **限制系统强调色以降低指纹识别风险**：将系统强调色访问限定于 Web 应用和初始配置文件上下文，避免跨站利用系统颜色进行用户指纹识别。
- **标准一致与平台交互修复**：移除 `<table>` 非标准 `border-color: gray` 规则、修复顶层元素向父级泄露 `:hover`/`:active`/`:focus-within` 状态的问题，并修复 Windows 触摸键盘忽略 `autocorrect="off"` 的行为。
