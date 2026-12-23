## 0.22.4 - 2026-12-22

### 新增

- 在支持推送通知的 iOS 和非 F-Droid Android 构建版本的**设置 → 通知**中新增可选开关**隐藏通知预览**，使通过 Expo、APNs 和 FCM 发送的通知载荷省略消息文本、命令、路径和插件详情 ([#13799](https://github.com/getpaseo/paseo/pull/13799))

### 变更

- 将 Docker 基础镜像从 Debian 12（`node:22-bookworm-slim`）更换为 Debian 13（`node:22-trixie-slim`），使通过 `apt-get` 安装软件包的子镜像获取 Debian 13 软件包（如 Git 2.47.3） ([#14272](https://github.com/getpaseo/paseo/pull/14272)，由 @ShockaKhan 贡献)

### 修复

- 修复 iPad 和桌面端较宽的原生对话框从底部滑入滑出，而非随背景遮罩淡入淡出的问题 ([#13995](https://github.com/getpaseo/paseo/pull/13995))
- 修复在“设置”中调大界面字号时，侧栏工作区行、分组标题栏和分区标题栏仍维持固定高度的问题 ([#12957](https://github.com/getpaseo/paseo/pull/12957)，由 @jasonhnd 贡献)
- 修复将标签页拖到 HTML 预览上方时拖拽卡死、未能分栏的问题 ([#14187](https://github.com/getpaseo/paseo/pull/14187)，由 @haehoonseo 贡献)
- 修复由中日韩标点分隔的行内代码片段无法自动换行、导致桌面端和网页端聊天窗格溢出的问题 ([#14489](https://github.com/getpaseo/paseo/pull/14489))
- 修复桌面端浏览器地址栏在触发同 URL 导航时按下 Enter 会丢失或覆盖已输入 URL 的问题 ([#14204](https://github.com/getpaseo/paseo/pull/14204))
- 修复“文件”面板中的**复制路径**和**复制相对路径**裁掉文件名首尾空格的问题 ([#14399](https://github.com/getpaseo/paseo/pull/14399)，由 @vh53 贡献)
- 修复正在停止语音模式期间收到延迟转写结果或轮次时，语音思考提示音持续循环播放的问题 ([#13975](https://github.com/getpaseo/paseo/pull/13975))
- 修复语音模式中 TTS 语句之间出现可察觉停顿的问题，改为提前发送最多两段未确认音频片段 ([#14374](https://github.com/getpaseo/paseo/pull/14374)，由 @bg172 贡献)
- 修复带有网关前缀的 Claude 模型 ID（如 `gateway/claude-opus-5-5[1m]`）在底层模型支持时缺少 `xhigh` 级别的问题 ([#12941](https://github.com/getpaseo/paseo/pull/12941)，由 @puchkoff 贡献)
- 修复 OpenCode 步骤用量报告从较新的会话刷新中读取 Token 总数和模型限制的问题 ([#13726](https://github.com/getpaseo/paseo/pull/13726)，由 @chanhopk 贡献)
- 修复通过 OpenCode v2 命令切换模式后，消息输入框仍显示上一个模式的问题 ([#14396](https://github.com/getpaseo/paseo/pull/14396)，由 @axsuul 贡献)
- 修复返回文本包含原始 U+2028 或 U+2029 Unicode 行分隔符时 Muse 轮次因 `Invalid MSP frame` 而失败的问题 ([#8626](https://github.com/getpaseo/paseo/pull/8626)，由 @kbitz、@pernakor 贡献)
- 修复对话回退停止轮次后，后台子 Agent 仍停留在运行中状态的问题 ([#14312](https://github.com/getpaseo/paseo/pull/14312))
- 修复回退对话时，将合并作为同一条提示词送达的排队消息与其回复一同隐藏的问题 ([#14461](https://github.com/getpaseo/paseo/pull/14461)，由 @NightMachinery 贡献)
- 修复本地 Agent 之间排队的后续消息显示发送方最初创建时的标题而非重命名后标题的问题 ([#14363](https://github.com/getpaseo/paseo/pull/14363))
- 修复 Copilot Free 用量报告遗漏聊天额度和行内补全用量，同时将已禁用的高级配额项显示为已耗尽的问题 ([#14094](https://github.com/getpaseo/paseo/pull/14094))
- 修复 `servicePorts.portScript` 绕过插件 `command.run.before` 钩子的问题；现在该钩子会携带 `purpose: "port"` 运行，使插件能够包装或拒绝端口脚本 ([#14382](https://github.com/getpaseo/paseo/pull/14382)，由 @mygrexit 贡献)
- 修复当变更请求的 head 无法验证为基准仓库活跃分支（例如 Gitea、Forgejo 或 Codeberg 上的 pull-ref head）时，自动执行工作区初始化、脚本和清理操作的问题 ([#14503](https://github.com/getpaseo/paseo/pull/14503))
- 修复未提交、基准对比和提交差异会运行仓库 `textconv` 驱动、桌面端开发 worktree Git 检查遗漏 `core.fsmonitor=false` 和 `safe.bareRepository=explicit`，以及被包装的 Claude 会话在启动包装之外执行 `--version` 的问题 ([#14450](https://github.com/getpaseo/paseo/pull/14450))
- 修复在 `references` 为 `null` 的旧版 GitLab 响应上解析 MR 状态时因 `GitLab CLI command failed` 而失败的问题 ([#6501](https://github.com/getpaseo/paseo/pull/6501))
- 修复将当前检出分支合并到基准分支时，静默合并了同名标签而非分支的问题 ([#13989](https://github.com/getpaseo/paseo/pull/13989)，由 @KiritoXDone 贡献)
- 修复本地标签与分支同名时，推送或创建 PR 因 `src refspec ... matches more than one` 而失败的问题 ([#13983](https://github.com/getpaseo/paseo/pull/13983)，由 @KiritoXDone 贡献)
- 修复分支更新和提交历史将短分支名解析为同名标签的问题 ([#14098](https://github.com/getpaseo/paseo/pull/14098)，由 @KiritoXDone 贡献)
- 修复在嵌套工作区中配置了 `diff.relative=true` 时，提交历史返回截断或不匹配文件路径的问题 ([#13981](https://github.com/getpaseo/paseo/pull/13981)，由 @KiritoXDone 贡献)
- 修复分支切换器拒绝有效 Git 分支名（例如 `fix/#123-login` 或非 ASCII 名称）的问题 ([#14413](https://github.com/getpaseo/paseo/pull/14413)，由 @puchkoff 贡献)
- 修复带有 UTF-8 字节顺序标记（BOM）保存的 `paseo.json` 被判定为无效 JSON 而拒绝的问题 ([#14412](https://github.com/getpaseo/paseo/pull/14412)，由 @puchkoff 贡献)
- 修复在工作区目录尚不存在时即启动监听导致 `paseo.json` 实时更新永久处于禁用状态的问题 ([#14047](https://github.com/getpaseo/paseo/pull/14047))
- 修复跨越 2 秒竞争写入边界时出现误报的 Git 元数据缓存失效及多余 Git 子进程启动的问题 ([#14440](https://github.com/getpaseo/paseo/pull/14440))
- 修复后台提供方刷新每隔 30 分钟为没有缓存就绪目录的未安装提供方记录一条警告日志的问题 ([#14059](https://github.com/getpaseo/paseo/pull/14059))
- 修复原生 Windows 主机在**自动**图标设置下始终报告为服务器图标，而非根据 SMBIOS 机箱类型检测笔记本电脑、台式机或迷你主机的问题 ([#14305](https://github.com/getpaseo/paseo/pull/14305)，由 @matchy233 贡献)
- 修复远程连接在返回响应前断开时，跨主机 MCP `create_agent` 和 `create_workspace` 调用无限期挂起的问题 ([#14332](https://github.com/getpaseo/paseo/pull/14332))
- 修复 MCP `create_schedule` 和 `update_schedule` 从守护进程目录而非调用方 Agent 目录解析相对 `cwd` 路径，并在更新时跳过 `~` 展开的问题 ([#14411](https://github.com/getpaseo/paseo/pull/14411)，由 @puchkoff 贡献)
- 修复客户端追赶重放（catch-up replay）丢弃纪元不匹配的暂存帧或并发执行重叠追赶，以及中继刷新失败导致缓冲帧丢失或乱序的问题 ([#13895](https://github.com/getpaseo/paseo/pull/13895)，由 @feltrindavide 贡献)
- 修复中继安全通道在预打开排队帧超过 200 条发送后静默逐出最早帧、而非拒绝超额发送的问题 ([#14065](https://github.com/getpaseo/paseo/pull/14065)，由 @feltrindavide 贡献)
- 修复 POSIX Agent `--cwd` 过滤器将反斜杠当作路径分隔符并错误匹配 `team\archive` 等同级目录的问题 ([#13985](https://github.com/getpaseo/paseo/pull/13985)，由 @KiritoXDone 贡献)
- 修复 `paseo stop` 和 `paseo delete` 接受 ID、`--cwd` 和 `--all` 的冲突组合，而非返回 `INVALID_OPTIONS` 失败的问题 ([#14102](https://github.com/getpaseo/paseo/pull/14102)，由 @KiritoXDone 贡献)
- 修复本地 `paseo schedule create` 和 `update` 直接存储相对 `--cwd` 路径而未基于调用方工作目录解析的问题 ([#13987](https://github.com/getpaseo/paseo/pull/13987)，由 @KiritoXDone 贡献)
- 修复本地 `paseo terminal create` 和 `ls` 拒绝相对 `--cwd` 路径、而非基于调用方工作目录解析的问题 ([#14096](https://github.com/getpaseo/paseo/pull/14096)，由 @KiritoXDone 贡献)
