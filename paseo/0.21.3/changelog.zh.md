## 0.21.3 - 2026-12-13

- **重新打开已关闭标签页：** 按 Cmd/Ctrl+Shift+T 可重新打开上一个关闭的标签页，关闭 Agent 标签页时会显示“撤销”提示条。新建终端快捷键调整为 `` Ctrl+Shift+` `` 。 ([#13152](https://github.com/getpaseo/paseo/pull/13152))
- **从任意标签页取消归档：** 命令中心现会在“全部”和“工作区”下显示最近归档的工作区，每个已归档行均配有“取消归档”按钮，且按 Cmd/Ctrl+Y 可直接打开“已归档”。 ([#13176](https://github.com/getpaseo/paseo/pull/13176))
- **更小的 Android 应用体积：** Android 应用安装包下载体积缩减约 37 MB。 ([#13167](https://github.com/getpaseo/paseo/pull/13167)，由 @luoph、@RRD-dev 贡献)

<details>
<summary>全部变更</summary>

### 改进

- 将运行中的轮次展示为扁平列表行，仅在轮次结束时才折叠进摘要 ([#13166](https://github.com/getpaseo/paseo/pull/13166))
- 在命令中心显示已归档的工作区和 Agent 时，无需等待每个主机逐一响应 ([#13165](https://github.com/getpaseo/paseo/pull/13165))
- 当新建 worktree 使用的提供方与模型目录已缓存在应用中时，不再重复下载该目录 ([#13159](https://github.com/getpaseo/paseo/pull/13159))

### 变更

- 调整听写行为：未设置听写语言时，交由语音提供方自动检测语言 ([#13122](https://github.com/getpaseo/paseo/pull/13122)，由 @fidelix 贡献)

### 插件

- 修复 `useComposer()` 与 `useComposers({ agentId })` 对同一个消息输入框返回不同对象的问题 ([#13168](https://github.com/getpaseo/paseo/pull/13168))

### 修复

- 修复在 Agent 运行期间向上滚动聊天后，已完成的轮次仍保持展开状态的问题 ([#13150](https://github.com/getpaseo/paseo/pull/13150))
- 修复输入搜索词期间，命令中心内的已归档结果在光标下方发生位置移动的问题 ([#13151](https://github.com/getpaseo/paseo/pull/13151))
- 修复每次按键输入时命令中心选中高亮闪烁消失的问题 ([#13145](https://github.com/getpaseo/paseo/pull/13145))
- 修复子 Agent 弹出浮层在打开瞬间短暂显示原始模型 ID 的问题 ([#13155](https://github.com/getpaseo/paseo/pull/13155))
- 修复桌面端消息中某张附加图片文件缺失时导致整条消息发送失败的问题 ([#13115](https://github.com/getpaseo/paseo/pull/13115))
- 修复首个“新建工作区”操作仍在进行时重新打开该界面会重复创建第二个工作区和 Agent 的问题 ([#13077](https://github.com/getpaseo/paseo/pull/13077)，由 @jasonhnd 贡献)
- 修复主 Agent 仍在等待子 Agent 时就错误触发“Agent 已完成”提醒的问题 ([#13128](https://github.com/getpaseo/paseo/pull/13128)，由 @TheUnlimited64 贡献)
- 修复在 Claude Code 与 Pi 上语音模式会截断超过 60 秒语音回复的问题 ([#13137](https://github.com/getpaseo/paseo/pull/13137))
- 修复生成较大图片时 Codex 轮次与聊天历史记录因“Maximum call stack size exceeded”而失败的问题 ([#13136](https://github.com/getpaseo/paseo/pull/13136)，由 @m8928 贡献)
- 修复 Grok 后台任务提醒及其他隐藏的 ACP 提示词被错误显示为用户消息的问题 ([#9456](https://github.com/getpaseo/paseo/pull/9456)，由 @luoph、@RRD-dev 贡献)
- 修复通过 `ssh://` 主机执行 `paseo terminal send-keys` 时，终端实际未收到按键却报告已发送的问题 ([#13148](https://github.com/getpaseo/paseo/pull/13148))

</details>
