## 0.18.2 - 2026-11-30

- **重新设计的模型选择器：** 桌面端采用双栏布局，支持跨提供方搜索。手机端通过就地打开的抽屉选择模型，并用滑块调整思考级别。设置页按提供方显示模型列表。 ([#11186](https://github.com/getpaseo/paseo/pull/11186), [#11280](https://github.com/getpaseo/paseo/pull/11280), [#11295](https://github.com/getpaseo/paseo/pull/11295), [#11371](https://github.com/getpaseo/paseo/pull/11371), [#11313](https://github.com/getpaseo/paseo/pull/11313))
- **文件操作与筛选：** 文件树支持按名称筛选。从聊天中的文件链接、文件标签页和侧栏文件树，可以定位文件、用默认应用打开文件、下载文件或复制路径。 ([#11073](https://github.com/getpaseo/paseo/pull/11073), [#11299](https://github.com/getpaseo/paseo/pull/11299), [#11320](https://github.com/getpaseo/paseo/pull/11320)，由 @YASICJUNWOO、@apple-ouyang、@iqshen、@Ctrl-Creeper、@softyoda 贡献)
- **全新蝴蝶图标：** 桌面端和移动端统一使用更新后的蝴蝶图标，并适配 macOS 程序坞的尺寸与系统光照效果。 ([#11091](https://github.com/getpaseo/paseo/pull/11091))
- **实时更新用量：** Claude 和 Codex 的用量摘要现在会在轮次结束时更新，无需等待每五分钟一次的轮询。 ([#11170](https://github.com/getpaseo/paseo/pull/11170)，由 @Zayooo00 贡献)
- **更快的 CLI 启动：** Paseo CLI 现在只加载所请求的命令，命令启动速度提升至原来的 7 到 22 倍。 ([#11155](https://github.com/getpaseo/paseo/pull/11155), [#11193](https://github.com/getpaseo/paseo/pull/11193), [#11363](https://github.com/getpaseo/paseo/pull/11363))
- **原生 ACP 问题卡片：** Antigravity 等通过插件接入的 ACP 提供方遇到交互式表单问题时，现在会暂停并显示 Paseo 的问题卡片，以取代编号列表。 ([#11135](https://github.com/getpaseo/paseo/pull/11135)，由 @djbclark、@krazyjakee 贡献)
- **OMP 后台任务：** OMP Agent 现在会在消息输入框上方列出正在运行的后台任务，并允许在不中断 Agent 的情况下停止这些任务。 ([#11270](https://github.com/getpaseo/paseo/pull/11270)，由 @mcowger 贡献)
- **插件 HTTP 隧道：** 插件现在可通过隧道提供方将本地 HTTP 服务公开到 HTTPS 地址，内置对 `cloudflared` 和 Tailscale Funnel 的支持。 ([#11036](https://github.com/getpaseo/paseo/pull/11036))

<details>
<summary>全部变更</summary>

### 新增

- 新增 `--all` 选项至 `paseo schedule ls`，用于列出以现有 Agent 为目标的定时任务；表格输出会标记隐藏的定时任务 ([#11243](https://github.com/getpaseo/paseo/pull/11243)，由 @suniceman 贡献)
- 支持非 Agent 发送方使用 `activeTurnBehavior: "queue"`，让插件和界面操作可以将提示词排到当前运行轮次之后 ([#11169](https://github.com/getpaseo/paseo/pull/11169))

### 改进

- 移除缓存会话记录在内存中的重复副本，降低应用内存占用 ([#11322](https://github.com/getpaseo/paseo/pull/11322))
- 原生启动画面会保留到恢复的工作区显示为止，避免移动端冷启动时闪过空白画面或加载指示器 ([#11348](https://github.com/getpaseo/paseo/pull/11348))
- 为消息输入框新增中性色的焦点边框 ([#11097](https://github.com/getpaseo/paseo/pull/11097), [#11272](https://github.com/getpaseo/paseo/pull/11272)，由 @Zayooo00 贡献)
- 协议解析现在会忽略较新版本中未知的字段，并跳过无法识别的列表项，以保留消息的其余内容 ([#11284](https://github.com/getpaseo/paseo/pull/11284))
- 在加载工作区配置前先筛选工作区，加快在工作区较多的主机上的查找速度 ([#11266](https://github.com/getpaseo/paseo/pull/11266))

### 变更

- Hub 中无人值守运行的 Agent 及其子 Agent 现会自动拒绝意外出现的权限请求，避免一直等待到超时 ([#11179](https://github.com/getpaseo/paseo/pull/11179))
- 受委派 Agent 结束轮次时，若仍有待处理工作，其通知改为显示在紧凑的工具调用行中，以取代同级 Agent 的消息气泡 ([#11175](https://github.com/getpaseo/paseo/pull/11175))

### 修复

- 修复 iOS 软件键盘开启时消息输入框按钮不响应点按，以及设备展开到宽屏时模型选择器出现在键盘后方的问题 ([#11276](https://github.com/getpaseo/paseo/pull/11276))
- 修复在移动端消息输入框点按“全屏”或“退出全屏”后键盘关闭且短暂出现画面错位的问题 ([#11326](https://github.com/getpaseo/paseo/pull/11326))
- 通过分块上传图片文件和缩小 HEIC 照片，修复手机照片或 Android 大批量图片发送失败的问题 ([#11137](https://github.com/getpaseo/paseo/pull/11137), [#9328](https://github.com/getpaseo/paseo/pull/9328), [#11281](https://github.com/getpaseo/paseo/pull/11281)，由 @Brandon168 贡献)
- 修复 Android 系统的粗体文本设置导致应用内文字末尾和标签被截断的问题 ([#11162](https://github.com/getpaseo/paseo/pull/11162)，由 @JustinJoshi 贡献)
- 修复 Android 提供方设置中自动发现的模型列表无法滚动的问题 ([#11350](https://github.com/getpaseo/paseo/pull/11350)，由 @ilteoood 贡献)
- 通过将原生界面中的触摸和键入计为用户活动，修复移动端为当前正在查看的聊天发送推送通知的问题 ([#8070](https://github.com/getpaseo/paseo/pull/8070)，由 @truelecter 贡献)
- 修复 iOS 和 Android 打开 SVG 文件时预览为空白的问题 ([#9094](https://github.com/getpaseo/paseo/pull/9094))
- 修复重连拥有大量工作区的主机时，移动端卡死且请求在 60 秒后超时的问题 ([#11145](https://github.com/getpaseo/paseo/pull/11145)，由 @TheUnlimited64 贡献)
- 修复桌面端由 Agent 控制的浏览器标签页抢走消息输入框键盘焦点的问题 ([#11158](https://github.com/getpaseo/paseo/pull/11158)，由 @puchkoff 贡献)
- 修复切换会话后，Web 端和桌面端的图片放大预览仍停留在屏幕上的问题 ([#11358](https://github.com/getpaseo/paseo/pull/11358)，由 @matchy233 贡献)
- 修复桌面端和 Web 端的长聊天在滚动时重新测量布局，触发 React 错误 #185 并崩溃的问题 ([#11138](https://github.com/getpaseo/paseo/pull/11138)，由 @kogekiplay 贡献)
- 修复时间线插件在多条消息之间复用输出 ID 时，滚动查看较早记录会导致桌面端崩溃的问题 ([#8498](https://github.com/getpaseo/paseo/pull/8498)，由 @kevinle128、@ykurilov 贡献)
- 修复打开含有自动折行长文本的变更面板时桌面端卡死的问题 ([#11113](https://github.com/getpaseo/paseo/pull/11113))
- 修复流式生成代码块时，随着结束围栏逐步到达，代码块高度反复增减一行的问题 ([#7006](https://github.com/getpaseo/paseo/pull/7006)，由 @luoph、@RRD-dev 贡献)
- 修复 Agent 流式输出时发送引导消息会把回复拆成两段的问题 ([#5267](https://github.com/getpaseo/paseo/pull/5267))
- 修复另一个已保存的主机离线或仍在连接时，定时任务页面一直显示加载指示器的问题 ([#11361](https://github.com/getpaseo/paseo/pull/11361)，由 @agenore 贡献)
- 修复在另一台主机上启动新会话时仍提交上次记住但当前不可用的模型，未选择可用模型的问题 ([#9052](https://github.com/getpaseo/paseo/pull/9052)，由 @mcowger 贡献)
- 修复 Agent 当前的思考级别不在其模型选项列表中时，消息输入框显示错误级别的问题 ([#10937](https://github.com/getpaseo/paseo/pull/10937)，由 @ortschun 贡献)
- 修复 Windows 上含未展开环境变量的路径（如 `%TEMP%\file.md`）在聊天中被渲染为失效链接的问题 ([#11228](https://github.com/getpaseo/paseo/pull/11228)，由 @suniceman 贡献)
- 修复 macOS 上“在 Antigravity 中打开”启动 `agy` CLI 而没有打开 Antigravity IDE 的问题 ([#10893](https://github.com/getpaseo/paseo/pull/10893)，由 @wangfh5 贡献)
- 修复打开内置插件的设置页时提示“未安装或未列出”的问题 ([#11308](https://github.com/getpaseo/paseo/pull/11308))
- 修复插件 Markdown 内容中位于本地主机的图片无法内嵌显示的问题 ([#11171](https://github.com/getpaseo/paseo/pull/11171))
- 修复应用重新加载后 Agent 元数据从插件视图中消失的问题 ([#11265](https://github.com/getpaseo/paseo/pull/11265))
- 修复 Android 终端输入重复字符、丢失退格、韩语或拼音输入及 Gboard 联想异常，以及实体键盘 Enter 键处理错误的问题 ([#11146](https://github.com/getpaseo/paseo/pull/11146), [#11318](https://github.com/getpaseo/paseo/pull/11318)，由 @apple-ouyang、@lennartschoch、@jasonmarkperez 贡献)
- 修复浅色模式下的终端向终端应用报告深色配色的问题，并新增实时浅色与深色主题切换通知 ([#11163](https://github.com/getpaseo/paseo/pull/11163), [#11312](https://github.com/getpaseo/paseo/pull/11312)，由 @gstamp 贡献)
- 修复 Web 和桌面端终端通过 DOM 渲染器显示时使用界面字体、未应用配置的代码字体的问题 ([#11099](https://github.com/getpaseo/paseo/pull/11099)，由 @sh0nuff 贡献)
- 修复 Windows 主机繁忙、ConPTY 启动超过五秒时终端立即退出的问题 ([#11238](https://github.com/getpaseo/paseo/pull/11238))
- 修复 Windows 上关闭终端或停止守护进程后，终端内的程序仍在运行的问题 ([#11147](https://github.com/getpaseo/paseo/pull/11147))
- 修复从 macOS 钥匙串、桌面端加密存储及 Windows 读取凭据时，Cursor 用量查询返回 HTTP 401 或用量卡片缺失的问题 ([#11148](https://github.com/getpaseo/paseo/pull/11148)，由 @jasonhnd、@KronixDev、@kiawin、@ChicorSun、@kbitz 贡献)
- 修复 OpenCode v2 Agent 的聊天用量计量器不显示套餐统计窗口，以及 Codex 用量读取过期 OpenCode v1 登录信息的问题 ([#11153](https://github.com/getpaseo/paseo/pull/11153)，由 @Wu-Jiayang 贡献)
- 修复使用独立凭据目录的自定义 Claude 和 Codex 提供方未出现在用量页的问题 ([#11149](https://github.com/getpaseo/paseo/pull/11149)，由 @QichangZheng 贡献)
- 修复 Claude 和 Codex 使用包装命令或环境变量中的令牌时，用量页显示不匹配的本地账号的问题 ([#11154](https://github.com/getpaseo/paseo/pull/11154))
- 修复 Claude 的进度更新隐藏在折叠的“思考”行中，以及多块消息重复显示最后一块内容的问题 ([#11160](https://github.com/getpaseo/paseo/pull/11160)，由 @ThePharmer 贡献)
- 修复并发恢复会话或提前取消时遗留孤立 Claude CLI 子进程的问题，并为无界面元数据生成设定限制 ([#11143](https://github.com/getpaseo/paseo/pull/11143)，由 @desmond-rai、@nickmaglowsch 贡献)
- 修复空闲 Claude Agent 的进程以状态码 0 正常退出时被标记为失败的问题 ([#11273](https://github.com/getpaseo/paseo/pull/11273)，由 @lucamzanon 贡献)
- 修复重建聊天历史时 Claude Advisor 的工具调用一直显示为未完成的问题 ([#11202](https://github.com/getpaseo/paseo/pull/11202)，由 @LucasValeQueiroz、@SirisZheng 贡献)
- 修复恢复 Claude 会话时未收到更新后的插件系统提示词指令的问题 ([#10917](https://github.com/getpaseo/paseo/pull/10917)，由 @Tomblarom 贡献)
- 修复 Paseo 注入 MCP 服务器后，Codex 别名中的 `-c mcp_servers.*` 覆盖项丢失的问题 ([#11142](https://github.com/getpaseo/paseo/pull/11142))
- 修复 OpenCode v2 模型缺少“默认”思考级别选项，导致无法恢复模型默认行为的问题 ([#11184](https://github.com/getpaseo/paseo/pull/11184)，由 @3ae3ae 贡献)
- 修复 Pi 和 OMP 实时输出时，思考块和答案块被拆分且顺序错乱的问题 ([#11159](https://github.com/getpaseo/paseo/pull/11159))
- 修复会话记录中包含未关联的标题或模型变更元数据时，打开 Pi 聊天历史显示为空的问题 ([#11379](https://github.com/getpaseo/paseo/pull/11379))
- 修复在 Pi 轮次进行中发送扩展斜杠命令会中止当前回复的问题 ([#11341](https://github.com/getpaseo/paseo/pull/11341)，由 @tridao 贡献)
- 修复 Pi 的历史记录或回退扩展提示被拒绝后导致守护进程工作线程崩溃的问题 ([#11329](https://github.com/getpaseo/paseo/pull/11329)，由 @thomasvan 贡献)
- 修复已完成的 Pi Tintinweb 后台子 Agent 仍显示为“运行中”的问题 ([#11168](https://github.com/getpaseo/paseo/pull/11168)，由 @amcfague 贡献)
- 修复 OMP 在后台刷新模型目录时，启动阶段的模型请求被取消的问题 ([#11129](https://github.com/getpaseo/paseo/pull/11129)，由 @mcowger 贡献)
- 修复 OMP 轮次在仍在流式输出或等待问题卡片答复时，运行十分钟后即超时的问题 ([#11079](https://github.com/getpaseo/paseo/pull/11079)，由 @LiebeLee 贡献)
- 修复 Antigravity 延后完成的轮次在发出中间回复后，最后一个后台工具完成时提前结束的问题 ([#10924](https://github.com/getpaseo/paseo/pull/10924)，由 @Juns-g 贡献)
- 修复停止无响应的 ACP Agent 后，后续提示词仍卡在运行中的前台轮次之后的问题 ([#11152](https://github.com/getpaseo/paseo/pull/11152))
- 修复恢复 Muse 会话时丢失守护进程和插件系统指令的问题 ([#10915](https://github.com/getpaseo/paseo/pull/10915)，由 @Tomblarom 贡献)
- 修复通过 Unix 套接字、命名管道、非回环地址或 HTTP 代理连接的守护进程丢失注入的 Paseo MCP 工具和终端活动上报的问题 ([#11144](https://github.com/getpaseo/paseo/pull/11144))
- 修复反复重启守护进程时在临时目录中重复生成提供方图片附件的问题 ([#7895](https://github.com/getpaseo/paseo/pull/7895)，由 @cleiter 贡献)
- 修复并发重新加载同一 Agent 时报错“未知 Agent”（Unknown agent）的问题 ([#8369](https://github.com/getpaseo/paseo/pull/8369)，由 @tieo 贡献)
- 修复聊天历史很长时 `paseo agent logs --tail` 超时的问题 ([#10723](https://github.com/getpaseo/paseo/pull/10723)，由 @minamorl 贡献)
- 修复守护进程请求超时后，`paseo agent logs` 一直挂起而没有退出的问题 ([#11360](https://github.com/getpaseo/paseo/pull/11360))
- 修复 `paseo permit ls` 未列出后台 Agent 和第 200 个之后的 Agent 所发出的待处理权限请求的问题 ([#10655](https://github.com/getpaseo/paseo/pull/10655)，由 @NightMachinery 贡献)
- 修复 `paseo --host host:port` 收到 HTTP 400 时只给出通用凭据建议的问题；对于 TLS 端点，现在会提示使用 `wss://` ([#11383](https://github.com/getpaseo/paseo/pull/11383))

### 插件

- 新增 `update_workspace` 和工作区 `metadata` 支持，适用于 Paseo MCP 和 `PluginWorkspaceSnapshot` ([#11166](https://github.com/getpaseo/paseo/pull/11166))
- 修复依赖的类型声明导入 Node 全局类型时，服务端插件编译失败的问题 ([#8618](https://github.com/getpaseo/paseo/pull/8618)，由 @nkwib 贡献)

</details>
