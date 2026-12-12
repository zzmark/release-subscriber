## 0.20.3 - 2026-12-09

### 新增

- 新增用量余额置顶功能，支持置顶 Claude 额外用量、Codex 额度和 OpenRouter 消费等余额项；当侧栏用量摘要单行显示不下时会自动换行到第二行 ([#12518](https://github.com/getpaseo/paseo/pull/12518))
- 在 Claude、Codex、OpenCode、Pi、OMP 以及 Antigravity 等 ACP 提供方的 MCP 工具调用与审批卡片中新增显示 MCP 服务器和工具名称 ([#12492](https://github.com/getpaseo/paseo/pull/12492))

### 改进

- 改用语音识别模式而非语音通话模式录音，提升 Android 听写转写效果 ([#12660](https://github.com/getpaseo/paseo/pull/12660))
- 加快打开和重新加载包含大量工具调用的长 Claude 会话的速度 ([#12467](https://github.com/getpaseo/paseo/pull/12467)，由 @SirisZheng 贡献)
- 在“导入会话”中跳过其他工作区的会话文件，加快 Pi 和 OMP 会话列表加载速度 ([#12507](https://github.com/getpaseo/paseo/pull/12507)，由 @royenheart 贡献)
- 用量数据源短暂限流时在界面保留最近一次用量读数而非显示报错，并降低 Claude 用量轮询频率 ([#12346](https://github.com/getpaseo/paseo/pull/12346))

### 变更

- 停靠侧栏改为在按下鼠标按键时打开工作区，而非释放按键时打开 ([#12323](https://github.com/getpaseo/paseo/pull/12323))
- 调整 `list_agents` 和 `list_workspaces` MCP 工具，改为从整个主机返回精简、可搜索的结果列表；完整的工作区详情改由新增的 `inspect_workspace` 工具提供 ([#12224](https://github.com/getpaseo/paseo/pull/12224))

### 插件

- 新增 `client.addChatFooterItem`，允许插件在 Agent 聊天底部渲染自定义条目 ([#12336](https://github.com/getpaseo/paseo/pull/12336)，由 @RRD-dev、@luoph 贡献)
- 修复插件已应答子 Agent 的权限请求后，父 Agent 仍被唤醒的问题 ([#12625](https://github.com/getpaseo/paseo/pull/12625)，由 @revitteth 贡献)
- 修复某个 Agent 的插件通知对另一个 Agent 的通知错误执行去重或限流的问题 ([#12565](https://github.com/getpaseo/paseo/pull/12565))
- 修复在 Web 端使用浏览器“后退”或“前进”导航后插件重启的问题 ([#11916](https://github.com/getpaseo/paseo/pull/11916)，由 @tomgrin10 贡献)

### 修复

- 修复 Codex 未能完成“停止”操作后 Codex Agent 拒绝新提示词的问题，并在第二次执行“停止”时结束卡住的 Codex 进程 ([#12505](https://github.com/getpaseo/paseo/pull/12505)，由 @michaelmwu、@thomasvan 贡献)
- 修复 Web 端和桌面端切回“跟随系统”主题后，应用忽略操作系统浅色与深色模式切换的问题 ([#12563](https://github.com/getpaseo/paseo/pull/12563))
- 修复 Web 端和桌面端从“历史记录”或“新建工作区”打开工作区时跳回上一个工作区的问题 ([#12521](https://github.com/getpaseo/paseo/pull/12521))
- 修复块级数学公式中某一行仅包含 `=` 或以 `+` 开头时，公式被拆分为标题和列表并显示为原始 TeX 的问题 ([#12556](https://github.com/getpaseo/paseo/pull/12556)，由 @sj58320 贡献)
- 修复切换标签页后“上下文窗口”悬停卡片仍停留在屏幕上的问题 ([#11264](https://github.com/getpaseo/paseo/pull/11264)，由 @Kel077 贡献)
- 修复“变更”中的长提交列表溢出面板而非内部滚动的问题 ([#11176](https://github.com/getpaseo/paseo/pull/11176)，由 @HuyNong 贡献)
- 修复变更差异中已固定文件头栏上显示审阅 `+` 按钮的问题 ([#12272](https://github.com/getpaseo/paseo/pull/12272)，由 @ykakade 贡献)
- 修复在桌面端将标签页拖到浏览器页面上方时拖拽状态丢失的问题；现在放到该位置会自动分栏 ([#12378](https://github.com/getpaseo/paseo/pull/12378))
- 修复文件资源管理器将符号链接文件夹（例如 macOS 上的 `/tmp`）显示为文件的问题 ([#12503](https://github.com/getpaseo/paseo/pull/12503)，由 @2214962083 贡献)
- 修复“添加项目”搜索遇到读取永不返回的文件夹（如失效的网络挂载点）时，一直无结果直到超时的问题 ([#11690](https://github.com/getpaseo/paseo/pull/11690))
- 修复在适用 `ask` 权限规则时，OpenCode v2 Agent 未经询问直接运行 Paseo 工具的问题 ([#12447](https://github.com/getpaseo/paseo/pull/12447))
- 修复以非零退出码退出的 Codex 命令显示 `Tool call failed` 而未显示实际退出码的问题 ([#8537](https://github.com/getpaseo/paseo/pull/8537)，由 @3ae3ae 贡献)
- 修复被拒绝的 Codex 命令或补丁在聊天中显示两条失败记录的问题 ([#12374](https://github.com/getpaseo/paseo/pull/12374)，由 @ragokan 贡献)
- 修复 Codex 提供所选模型不支持的推理强度选项的问题 ([#12406](https://github.com/getpaseo/paseo/pull/12406)，由 @pumpkinzomb 贡献)
- 修复在发送首条提示词前重新加载 Codex Agent 会失败的问题 ([#12401](https://github.com/getpaseo/paseo/pull/12401)，由 @Ben-Daming 贡献)
- 修复读取历史记录后，已归档的 Codex Agent 显示思考级别 `auto` 而非其已保存级别的问题 ([#12459](https://github.com/getpaseo/paseo/pull/12459)，由 @camerontaylor 贡献)
- 修复“思考”面板在流式输出下一段之前多出一个空行的问题 ([#12385](https://github.com/getpaseo/paseo/pull/12385)，由 @squizzi 贡献)
- 修复兼容 OpenAI 的 TTS 服务器返回非 24 kHz 采样率的 PCM 音频时，语音播放语速变慢、音调变低的问题 ([#12627](https://github.com/getpaseo/paseo/pull/12627)，由 @attacco 贡献)
- 修复自托管 GitLab 实例返回的 MR URL 不包含 `/-/` 时，“创建 MR”报错失败的问题 ([#12597](https://github.com/getpaseo/paseo/pull/12597))
- 修复输出量极大的 worktree 初始化命令失败时向守护进程日志写入超长行的问题 ([#12525](https://github.com/getpaseo/paseo/pull/12525))
- 修复归档 worktree 遇到 Git 错误后留下空文件夹的问题 ([#12476](https://github.com/getpaseo/paseo/pull/12476))
- 修复距离下一个闰日超过一年时，2 月 29 日定时任务无法保存的问题 ([#12420](https://github.com/getpaseo/paseo/pull/12420)，由 @Mar-garet 贡献)
- 修复已归档的后台和内部 Agent 出现在“导入会话”中的问题 ([#12352](https://github.com/getpaseo/paseo/pull/12352)，由 @xluos 贡献)
- 修复更改搜索词或文件夹后，“导入会话”仍按上一页的分页大小请求数据的问题 ([#12416](https://github.com/getpaseo/paseo/pull/12416)，由 @royenheart 贡献)
- 修复已退役的 `paseo-loop` skill 副本持续残留的问题，现可在保存“选择 skills”时提示并移除它们 ([#12475](https://github.com/getpaseo/paseo/pull/12475)，由 @ragokan 贡献)
- 修复韩语界面中启动选项、守护进程停止警告与设置文本未翻译的问题 ([#12371](https://github.com/getpaseo/paseo/pull/12371)，由 @abruption 贡献)
- 修复创建 Agent 失败时仅报告 `unknown` 错误码而未返回具体错误码的问题 ([#12485](https://github.com/getpaseo/paseo/pull/12485))
