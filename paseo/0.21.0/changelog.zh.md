## 0.21.0 - 2026-12-11

- **重设计的移动端侧栏：** 移动端侧栏现在作为单个列表统一滚动，底部配备更大的浮动胶囊控件，用于搜索、设置、更多操作以及长按 `+` 打开最近项目。更简洁的顶部栏将 Paseo 标志与一键切换“显示”和“主机”控件并排放置，原生手机端还获得了全屏命令中心和更流畅的“设置”页面转场。 ([#12668](https://github.com/getpaseo/paseo/pull/12668), [#12855](https://github.com/getpaseo/paseo/pull/12855), [#12870](https://github.com/getpaseo/paseo/pull/12870), [#12872](https://github.com/getpaseo/paseo/pull/12872), [#12897](https://github.com/getpaseo/paseo/pull/12897), [#12959](https://github.com/getpaseo/paseo/pull/12959), [#12772](https://github.com/getpaseo/paseo/pull/12772))
- **更安静的桌面端侧栏与布局：** Paseo 核心操作归入简洁的顶部栏（搜索与新建工作区）以及底部的“定时任务”，为工作区和插件释放更多纵向空间。所有内置主题采用更柔和的三阶边框，窗口调整大小、折叠区块与资源管理器切换均可在单帧内完成。 ([#12832](https://github.com/getpaseo/paseo/pull/12832), [#12852](https://github.com/getpaseo/paseo/pull/12852), [#12885](https://github.com/getpaseo/paseo/pull/12885), [#12670](https://github.com/getpaseo/paseo/pull/12670))
- **等待状态与心跳监测：** 等待后台任务、子 Agent 或 PR 监视的 Agent 现会在侧栏、标签页与子 Agent 胶囊中显示“等待中”状态及数量。工作区行显示简洁的心跳计数，聊天内的“心跳”胶囊也会显示下次检查时间。 ([#12252](https://github.com/getpaseo/paseo/pull/12252), [#12654](https://github.com/getpaseo/paseo/pull/12654), [#12611](https://github.com/getpaseo/paseo/pull/12611)，由 @mb-dev 贡献)
- **跨工作区子 Agent 状态：** 在其他工作区或主机上运行的子 Agent 行现可就地显示所属工作区、主机、PR、CI 检查以及差异统计，无需反复跳转即可跟踪多 worktree 工作。 ([#12705](https://github.com/getpaseo/paseo/pull/12705))
- **已归档的工作区与 Agent：** 可直接从侧栏底部的停靠“已归档”栏恢复已归档的工作区，并从各个工作区菜单或命令中心重新打开已归档的 Agent，取代已退役的“历史记录”页面。 ([#12569](https://github.com/getpaseo/paseo/pull/12569), [#12572](https://github.com/getpaseo/paseo/pull/12572), [#12583](https://github.com/getpaseo/paseo/pull/12583))
- **可折叠与扁平侧栏视图：** 支持折叠“已置顶”、“工作区”和“已归档”分组，或将分组设为“无”以按“状态”或“状态变更时间”排序显示扁平工作区列表。 ([#12255](https://github.com/getpaseo/paseo/pull/12255), [#12560](https://github.com/getpaseo/paseo/pull/12560))
- **直达“新建工作区”启动页：** 打开 Paseo 或尚未有活跃工作区的主机时，现直接进入“新建工作区”，取代已退役的四卡片首页。 ([#12873](https://github.com/getpaseo/paseo/pull/12873))
- **全提供方工具策略：** 可在包括 Pi、Antigravity 与插件提供方在内的所有 Agent 提供方上预先批准 MCP 或提供方工具，并可选择拒绝未匹配的提示。 ([#12531](https://github.com/getpaseo/paseo/pull/12531))
- **必需守护进程插件：** 可将关键插件标记为必需插件；若其中任一插件加载失败或退出，守护进程会拒绝启动或安全停止运行。 ([#12701](https://github.com/getpaseo/paseo/pull/12701)，由 @clkao 贡献)
- **插件 SDK 新增能力：** 插件现可切换自身的侧栏视图、读取主机字体缩放比例、渲染项目图标、从 Agent 工具发送通知，以及从订阅中返回清理函数。 ([#12882](https://github.com/getpaseo/paseo/pull/12882), [#12883](https://github.com/getpaseo/paseo/pull/12883), [#12587](https://github.com/getpaseo/paseo/pull/12587), [#12585](https://github.com/getpaseo/paseo/pull/12585))
- **Nikus 深色主题：** 基于 @nikuscs 在 Discord `#showcase` 频道分享的柔和主题打包为内置深色主题，采用暖木炭色表面、米白文字与柔和金色点缀。 ([#12813](https://github.com/getpaseo/paseo/pull/12813)，由 @nikuscs 贡献)

<details>
<summary>全部变更</summary>

### 安全

- 将本地凭证认证限制为仅限直连回环地址和本地 IPC 连接，在中继、Hub 及非回环连接上拒绝本地凭证 ([#12823](https://github.com/getpaseo/paseo/pull/12823)，由 @muyeyy 贡献)
- 改用每个 Agent 独立的能力令牌（capability token）而非共享守护进程令牌和查询参数来认证 Agent 的 MCP 请求 ([#12599](https://github.com/getpaseo/paseo/pull/12599))
- 在连接或更新 Hub 关联权限时强制执行调用方权限上限并串行化更新 ([#12826](https://github.com/getpaseo/paseo/pull/12826)，由 @Brandon168、@DXlaboratory 贡献)
- 在 Hub 注册配对期间改为发送 SHA-256 密钥指纹，而非原始守护进程配对公钥 ([#12825](https://github.com/getpaseo/paseo/pull/12825)，由 @denis-spirin、@DogukanK 贡献)
- 对自动和按需项目图标查询应用守护进程状态路径防护 ([#12818](https://github.com/getpaseo/paseo/pull/12818)，由 @muyeyy 贡献)
- 在保留的派生仓库 PR 分支上保留不受信任来源标识，使检出这些分支或基于它们新建分支时仍保持初始化审批门控开启 ([#12819](https://github.com/getpaseo/paseo/pull/12819)，由 @freedom2132 贡献)
- 在 Windows 上严格从 `PATH` 解析裸命令名，并将 `cmd.exe` 回退限制为仅限内置 Shell 命令 ([#12820](https://github.com/getpaseo/paseo/pull/12820)，由 @freedom2132、@Brandon168 贡献)
- 拒绝无效的上传帧序列，并在确认上传成功前核验磁盘上最终上传文件的大小及常规文件类型 ([#12711](https://github.com/getpaseo/paseo/pull/12711)，由 @jasonhnd 贡献)

### 新增

- 在项目设置中新增**移除项目**操作 ([#12897](https://github.com/getpaseo/paseo/pull/12897))

### 改进

- 减少守护进程中冗余的 Git、提供方和用量查询子进程调用，并为长期驻留的服务端缓存设置容量上限 ([#12835](https://github.com/getpaseo/paseo/pull/12835))
- 通过原生解码二进制 WebSocket 载荷、对缓存预览去重以及在 UI 线程读取图片尺寸而不进行完整位图解码，加快 Android 上包含大量图片的聊天打开速度 ([#12714](https://github.com/getpaseo/paseo/pull/12714))
- 通过隔离浮层订阅、懒挂载已关闭的底部面板以及在抽屉关闭时跳过侧栏工作，减少应用外壳和侧栏的后台 UI 更新 ([#12869](https://github.com/getpaseo/paseo/pull/12869), [#12867](https://github.com/getpaseo/paseo/pull/12867), [#12863](https://github.com/getpaseo/paseo/pull/12863))
- 将带边框的侧栏空状态卡片替换为与工作区行对齐的无边框操作行 ([#12853](https://github.com/getpaseo/paseo/pull/12853))
- 连接期间使用骨架占位符，使桌面端侧栏“用量”行从首帧起即保持最终高度，并在页脚中提供一次“用量”入口 ([#12598](https://github.com/getpaseo/paseo/pull/12598))
- 将侧栏分组标题字重与侧栏导航项对齐 ([#12651](https://github.com/getpaseo/paseo/pull/12651))
- 均匀排布工作区行徽章间距，移除分隔圆点 ([#12577](https://github.com/getpaseo/paseo/pull/12577))

### 变更

- 移除全局**历史记录**页面，改用侧栏**已归档**分组和工作区级别的**已归档 Agent**，并将旧的 `/sessions` 链接重定向到主机或工作区视图 ([#12583](https://github.com/getpaseo/paseo/pull/12583))

### 插件

- 当用户已在查看对应 Agent 时，`server.notifications.send` 返回 `{ status: "suppressed", reason: "focused" }` 且不消耗去重键 ([#12586](https://github.com/getpaseo/paseo/pull/12586))
- 为 `paseo plugin init` 脚手架新增 `@types/node`，并新增用于仅守护进程插件的 `--server-only` 标志 ([#12566](https://github.com/getpaseo/paseo/pull/12566))
- 使插件 schema 与客户端贡献项校验具备向前兼容性，遇到未识别的未来字段或贡献项时发出警告并仅跳过受影响条目 ([#12874](https://github.com/getpaseo/paseo/pull/12874))
- 在插件注册表列表中保留 `requirements.app` 与 Git `artifact.tag`，在应用内插件库显示 `requirements.app` 并动态解析注册表分类 ([#12881](https://github.com/getpaseo/paseo/pull/12881))
- 将客户端插件生命周期、查询和活跃订阅锚定到主机 ID，使插件在连接故障切换和主备切换期间保持挂载 ([#12827](https://github.com/getpaseo/paseo/pull/12827))
- 修复在应用启动和断开连接加载插件目录期间，所选插件主题回退到“跟随系统”主题的问题 ([#6524](https://github.com/getpaseo/paseo/pull/6524)，由 @truelecter 贡献)
- 修复插件 ACP 提供方在 Agent 将工具调用标记为 `completed` 或 `failed` 后仍让权限请求处于待处理状态的问题 ([#12720](https://github.com/getpaseo/paseo/pull/12720)，由 @KYN4 贡献)
- 修复在插件页面中未先点击内部区域时，按 `Cmd+L` 无法聚焦嵌入式 `<AgentChat>` 消息输入框的问题 ([#12709](https://github.com/getpaseo/paseo/pull/12709)，由 @omercnet 贡献)

### 修复

- 修复通过 Paseo 切换模型后，在 Claude Code 会话上执行**重新加载 Agent** 时报告历史分歧并跳过外部轮次的问题 ([#12896](https://github.com/getpaseo/paseo/pull/12896))
- 修复父记录缺少完成通知时，以 `SubagentHandback` 结束的 Claude Code 后台子 Agent 在会话重放后仍被标记为**运行中**的问题 ([#12802](https://github.com/getpaseo/paseo/pull/12802))
- 修复在 Claude Desktop 中分叉的 Claude Code 会话在**导入会话**中被隐藏，或打开时显示父会话轮次而非自身轮次的问题 ([#12773](https://github.com/getpaseo/paseo/pull/12773))
- 修复重新导入已归档的前台会话时，跳过磁盘上外部新增的较新轮次的问题 ([#12774](https://github.com/getpaseo/paseo/pull/12774))
- 修复 OpenCode v2 会话包含多个活跃或历史子 Agent 时出现的 `AbortSignal` 监听器泄漏、冗余子 Agent HTTP 轮询以及守护进程工作线程内存溢出崩溃的问题 ([#12828](https://github.com/getpaseo/paseo/pull/12828))
- 修复空闲运行时清理未能回收已进入 `error` 状态的 Agent，从而阻塞其空闲父会话清理的问题 ([#12842](https://github.com/getpaseo/paseo/pull/12842)，由 @sheng143998 贡献)
- 修复存在活跃 PR 或 MR 监视的空闲 Agent 显示为已完成而非**等待中**状态的问题 ([#12652](https://github.com/getpaseo/paseo/pull/12652))
- 修复排队消息触发提升时导致聊天布局跳动、状态闪现空闲，以及将第一条排队消息的图片附加到同批次后续纯文本消息上的问题 ([#12571](https://github.com/getpaseo/paseo/pull/12571))
- 修复点击指向已归档 Agent 的 `paseo://` 链接时未能保持其标签页打开的问题 ([#12661](https://github.com/getpaseo/paseo/pull/12661))
- 修复在 Windows 上删除受监视的工作区或项目目录后，`daemon-worker` 持续占用约 100% 单核 CPU 的问题 ([#12786](https://github.com/getpaseo/paseo/pull/12786)，由 @matchy233 贡献)
- 修复在 Windows 和 macOS 上超过 250,000 个条目的大型工作树永久回退到 Git 轮询并反复全量重扫的问题 ([#11399](https://github.com/getpaseo/paseo/pull/11399)，由 @alchemyyy、@jamescordrey-ops 贡献)
- 修复在 Windows 上当工作区路径仅字母大小写不同时，仓库会创建重复 `.git` 元数据监视器的问题 ([#12286](https://github.com/getpaseo/paseo/pull/12286)，由 @stv1024 贡献)
- 修复在 Windows 上执行 `paseo daemon start` 和工作进程重启时弹出可见控制台窗口的问题 ([#12418](https://github.com/getpaseo/paseo/pull/12418)，由 @ArcticLampyrid、@vrckstr 贡献)
- 修复目录中某一项返回 `EACCES` 或 `EPERM` 时，**文件**面板隐藏其他可读同级条目的问题 ([#12388](https://github.com/getpaseo/paseo/pull/12388))
- 修复带文件夹路径启动 Paseo 桌面端时，在主机启动和连接完成前丢弃或误路由该文件夹的问题 ([#12663](https://github.com/getpaseo/paseo/pull/12663)，由 @matchy233 贡献)
- 修复点击 Agent 回复中指向包含空格的文件或文件夹路径的 Markdown 链接时无响应的问题 ([#12784](https://github.com/getpaseo/paseo/pull/12784)，由 @sj58320 贡献)
- 修复在 Web 端和桌面端点击 Markdown 表格表头或单元格内的图片时无法打开图片查看器的问题 ([#12808](https://github.com/getpaseo/paseo/pull/12808))
- 修复在触控 Web 端轻点差异行时，刚打开的审阅评论面板立即被关闭的问题 ([#12910](https://github.com/getpaseo/paseo/pull/12910))
- 修复在 Android 和 iOS 上向左滑动关闭移动端侧栏时，同一次触摸同时滚动侧栏列表的问题 ([#12958](https://github.com/getpaseo/paseo/pull/12958))
- 修复工具调用面板的错误输出被遮挡在 Android 导航栏后方的问题 ([#12936](https://github.com/getpaseo/paseo/pull/12936))
- 修复当两个问题共用相同标题时，问题表单互相覆盖答案的问题 ([#12907](https://github.com/getpaseo/paseo/pull/12907)，由 @puchkoff 贡献)
- 修复在较窄的移动端与桌面端分栏宽度下，设置行挤压标签文字或过早换行控件的问题 ([#12830](https://github.com/getpaseo/paseo/pull/12830))
- 修复在紧凑布局下于**设置**界面上方打开侧栏抽屉时，自动导航回底层工作区的问题 ([#12858](https://github.com/getpaseo/paseo/pull/12858))
- 修复在 Android 上侧栏归档“撤销”提示条与多选操作栏在淡出首帧向下跳动的问题 ([#12812](https://github.com/getpaseo/paseo/pull/12812))
- 修复内置 `paseo` skill 将 `list_profiles` 配置文件字段中的 `options` 误写为 `featureValues` 并遗漏 `systemPrompt` 的问题 ([#12076](https://github.com/getpaseo/paseo/pull/12076)，由 @puchkoff 贡献)

</details>
