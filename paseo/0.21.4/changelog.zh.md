## 0.21.4 - 2026-12-14

### 改进

- 启用 MCP 的 Pi 会话现通过单次启动完成，不再启动一次性的预探测进程 ([#13301](https://github.com/getpaseo/paseo/pull/13301)，由 @VladimirGVP 贡献)
- 不再在每次调度器周期都重新读取未发生变化的定时任务文件 ([#13287](https://github.com/getpaseo/paseo/pull/13287))

### 插件

- 修复提供方目录加载完成后，插件 `<AgentChat>` 视图中的模型选择器仍停留在**加载中...**的问题 ([#13198](https://github.com/getpaseo/paseo/pull/13198)，由 @NightWatcher314 贡献)
- 修复守护进程重启后，插件向尚未加载的 Agent 追加时间线条目时报错 `Unknown agent` 失败的问题 ([#13273](https://github.com/getpaseo/paseo/pull/13273)，由 @zwmmm 贡献)
- 修复插件更新检查未保留已安装的较新版本，反而推送较旧注册表锁定版本或较旧 Git 默认分支版本的问题 ([#13342](https://github.com/getpaseo/paseo/pull/13342)，由 @sobamemil 贡献)
- 修复在 Windows 上安装或更新插件并将暂存插件文件夹移动到目标位置时因文件锁定报错而失败的问题 ([#13182](https://github.com/getpaseo/paseo/pull/13182))

### 修复

- 修复 Android 与 iOS 上**模型**及其他设置行摘要过早截断的问题 ([#13226](https://github.com/getpaseo/paseo/pull/13226))
- 修复已清除或过期的已保存提供方选项阻碍在现有聊天中切换提供方的问题 ([#13199](https://github.com/getpaseo/paseo/pull/13199))
- 修复对于继承自内置提供方的自定义提供方，执行**复制恢复命令**失败的问题 ([#13181](https://github.com/getpaseo/paseo/pull/13181)，由 @liho00 贡献)
- 修复消息历史更新后，切回此前隐藏的标签页时 Web 端和桌面端聊天视图向上跳动的问题 ([#13212](https://github.com/getpaseo/paseo/pull/13212)，由 @chanhopk 贡献)
- 修复在 Web 端和桌面端流式输出回复期间，多段引用块丢失段落间距的问题 ([#13280](https://github.com/getpaseo/paseo/pull/13280))
- 修复分栏窗格中仍有其他标签页时，关闭当前标签页后焦点却跳转到另一窗格的问题 ([#13274](https://github.com/getpaseo/paseo/pull/13274))
- 修复新打开的 Paseo Desktop 浏览器标签页在已保存标签页加载完成后被覆盖的问题 ([#13192](https://github.com/getpaseo/paseo/pull/13192))
- 修复 Windows 安装程序在更新期间未能检测并关闭单个运行中 Paseo 进程的问题 ([#13299](https://github.com/getpaseo/paseo/pull/13299))
- 修复当套接字拒绝连接时，守护进程停止与更新后仍残留活跃终端工作进程的问题 ([#13300](https://github.com/getpaseo/paseo/pull/13300))
- 修复向具有较长历史记录的 Agent 发送提示词时出现数秒卡顿的问题 ([#13341](https://github.com/getpaseo/paseo/pull/13341)，由 @sobamemil 贡献)
- 修复在追加提示词未变化时，恢复的 Claude Code 会话错误弃用 Claude Code 已记录系统提示词的问题 ([#13170](https://github.com/getpaseo/paseo/pull/13170)，由 @sj58320 贡献)
- 修复 Codex 在列出可用模型时遗漏第一页之后返回模型的问题 ([#13204](https://github.com/getpaseo/paseo/pull/13204)，由 @chanhopk 贡献)
- 修复共用同一 Codex 主目录的多个 Codex 配置会重复导入同一会话，或在另一配置仍在使用时将其归档的问题 ([#13225](https://github.com/getpaseo/paseo/pull/13225)，由 @chanhopk 贡献)
- 修复压缩结束时若有 Pi 扩展添加消息，在执行 `/compact` 期间发送的提示词会被 Pi 丢弃的问题 ([#13265](https://github.com/getpaseo/paseo/pull/13265)，由 @itssimon 贡献)
- 修复 Antigravity 提供方在版本检查失败后一直保持不可用状态直至重启守护进程的问题 ([#13197](https://github.com/getpaseo/paseo/pull/13197))
- 修复使用 CLI 1.5.15 及以上版本恢复 Antigravity 会话时，紧随恢复后到达的实时更新被丢弃或合并的问题 ([#10868](https://github.com/getpaseo/paseo/pull/10868)，由 @luoph、@RRD-dev 贡献)
- 修复当早先已被替代的运行被取消时，GitHub PR 监视始终不报告检查通过的问题 ([#13321](https://github.com/getpaseo/paseo/pull/13321)，由 @itssimon 贡献)
- 修复 PR 被移出合并队列时，GitHub PR 监视未能通知 Agent 的问题 ([#13322](https://github.com/getpaseo/paseo/pull/13322)，由 @itssimon 贡献)
- 修复排队的 `send_agent_prompt` 调用方在接收方于消息投递前被归档或删除时始终收不到关闭通知的问题 ([#13284](https://github.com/getpaseo/paseo/pull/13284))
- 修复当守护进程重启在保存 Agent 后中断无提示词的幂等创建流程时，重试创建会失败的问题 ([#13262](https://github.com/getpaseo/paseo/pull/13262))
- 修复已删除的工作区标签在重新着色或仅更改字母大小写重命名后，仍在客户端追赶同步中残留的问题 ([#13368](https://github.com/getpaseo/paseo/pull/13368)，由 @Tong-bit-art 贡献)
