## 0.22.1 - 2026-12-19

### 修复

- 修复恢复包含嵌套子 Agent 的会话时 Antigravity 提供方连接关闭、从而中断所有 Antigravity Agent 的问题 ([#14026](https://github.com/getpaseo/paseo/pull/14026))
- 修复子 Agent 在其自身的子 Agent 仍在发现过程中被关闭时 Antigravity 提供方连接关闭的问题 ([#14063](https://github.com/getpaseo/paseo/pull/14063))
- 修复 iOS 和 Android 聊天消息首次出现时 Markdown 文本短暂渲染为空白的问题 ([#13974](https://github.com/getpaseo/paseo/pull/13974))
- 修复切换到进度落后的缓存聊天时 iOS 和 Android 聊天视口闪烁空白的问题 ([#14005](https://github.com/getpaseo/paseo/pull/14005))
- 修复切换到落后超过一页的缓存聊天时，界面先跳转到旧轮次再显示最新消息的问题 ([#14005](https://github.com/getpaseo/paseo/pull/14005))
- 修复对使用 `@getpaseo/plugin` 或 `@getpaseo/protocol` 0.22.0 的插件进行类型检查时出现 `Cannot find module 'zod-aot'` 类型错误的问题 ([#14061](https://github.com/getpaseo/paseo/pull/14061))
