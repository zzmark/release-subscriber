## 0.21.2 - 2026-12-13

- **命令中心“已归档”标签页：** 已归档的工作区和 Agent 现共用命令中心中的同一个标签页，可通过侧栏底部的“已归档”按钮打开。 ([#13053](https://github.com/getpaseo/paseo/pull/13053), [#13117](https://github.com/getpaseo/paseo/pull/13117))
- **悬停显示链接目标：** 在桌面端与 Web 端，鼠标悬停或使用 Tab 键聚焦聊天中的链接时可显示其跳转目标地址。 ([#13047](https://github.com/getpaseo/paseo/pull/13047))
- **长对话大纲导航：** 在桌面端与 Web 端，包含超过 24 条提示词的对话会显示紧凑型大纲导轨，提供可滚动的提示词列表。 ([#12895](https://github.com/getpaseo/paseo/pull/12895))

<details>
<summary>全部变更</summary>

### 安全

- 将 Paseo Desktop 升级至 Electron 44.12.2，引入上游安全修复与最新时区数据，同时修正 America/Vancouver 时区时间显示提前一小时的问题 ([#12622](https://github.com/getpaseo/paseo/pull/12622))
- 将 `ws` 升级至 8.23.2、`undici` 升级至 7.30.5、`body-parser` 升级至 1.20.9，并将 Docker 镜像的基础运行环境切换至 Node 22.24.0 ([#12976](https://github.com/getpaseo/paseo/pull/12976))
- 将 `@modelcontextprotocol/sdk` 升级至 1.32.2，使 HTTP 与 SSE MCP 重定向仅允许在同源范围内跟随 ([#12976](https://github.com/getpaseo/paseo/pull/12976))
- 构建 Docker 镜像时改为基于仓库 lockfile 安装守护进程依赖，不再在构建期间从 npm 仓库动态解析版本 ([#13084](https://github.com/getpaseo/paseo/pull/13084))
- 将已发布的 `@getpaseo/*` 包的依赖版本锁定为精确版本号 ([#12967](https://github.com/getpaseo/paseo/pull/12967))
- 检出 PR 或 MR 前强制要求获取来自 GitHub、GitLab 与 Gitea 的派生仓库详情，并修复在子路径下部署的 Gitea 实例上无法正确查询 PR 的问题 ([#13068](https://github.com/getpaseo/paseo/pull/13068))
- 当请求的设置与运行中的 OpenCode 服务器存在差异时，不再将 OpenCode 运行时设置值（含提供方环境变量值）写入守护进程日志 ([#13067](https://github.com/getpaseo/paseo/pull/13067))
- 当 `PASEO_RELAY_USE_TLS` 或 `PASEO_RELAY_PUBLIC_USE_TLS` 包含无法识别的值，或 `PASEO_PASSWORD` 仅包含空白字符时，阻止守护进程启动 ([#13069](https://github.com/getpaseo/paseo/pull/13069))
- 移除守护进程中未使用的 `/public` 静态文件路由 ([#13070](https://github.com/getpaseo/paseo/pull/13070))

### 新增

- 在移动端侧栏中新增用量摘要显示 ([#13045](https://github.com/getpaseo/paseo/pull/13045))
- 为来自顶层 MCP 客户端的 `send_agent_prompt` 调用新增 `queue` 选项 ([#12431](https://github.com/getpaseo/paseo/pull/12431)，由 @djbclark 贡献)

### 改进

- 在提示词下方以展开的摘要形式展示运行中轮次的工作过程，使工具调用行在 Agent 运行期间不再反复重新分组 ([#12983](https://github.com/getpaseo/paseo/pull/12983))
- 切换标签页、重新加载应用或重新打开聊天与文件预览时，不再重复下载未发生变化的图片 ([#13005](https://github.com/getpaseo/paseo/pull/13005))

### 插件

- 将 `@getpaseo/plugin` 的精确 `zod` 对等依赖从 4.4.3 调整为 4.6.7（与 npm 安装版 Paseo 实际运行的版本一致） ([#9260](https://github.com/getpaseo/paseo/pull/9260)，由 @Brandon168 贡献)
- 修复手机端插件侧栏视图延伸到浮动“搜索”、“设置”、“更多”和 `+` 控件下方的问题 ([#13046](https://github.com/getpaseo/paseo/pull/13046))
- 修复桌面端和 Web 端在 Paseo 面板、菜单或命令中心处于打开状态时弹出插件模态框导致应用卡死的问题 ([#13076](https://github.com/getpaseo/paseo/pull/13076)，由 @cat0825 贡献)

### 修复

- 修复**移除项目**和**归档工作区**在停止运行中的 Agent 时缺少相应确认提示的问题 ([#13043](https://github.com/getpaseo/paseo/pull/13043))
- 修复在较窄的桌面端和 Web 端窗口中按 Enter 键无法发送消息的问题 ([#12055](https://github.com/getpaseo/paseo/pull/12055)，由 @palagm 贡献)
- 修复命令中心搜索在已归档工作区仍在加载期间闪烁结果或显示**无匹配项**的问题 ([#12973](https://github.com/getpaseo/paseo/pull/12973))
- 修复在运行中的轮次期间发送后续追问并开启新轮次时聊天视图发生跳动的问题 ([#13058](https://github.com/getpaseo/paseo/pull/13058))
- 修复 iPad 及桌面分栏中的窄版消息输入框点击模型按钮后，打开的模型选择器被裁剪且缺少“思考”或“模式”控件的问题 ([#13113](https://github.com/getpaseo/paseo/pull/13113))
- 修复操作系统崩溃或断电后 Agent 记录文件残留全零填充导致对应 Agent 从列表中消失的问题 ([#13042](https://github.com/getpaseo/paseo/pull/13042))
- 修复从仓库子目录或符号链接打开的工作区中，“变更”文件操作与代码托管平台链接使用错误路径的问题 ([#8574](https://github.com/getpaseo/paseo/pull/8574)，由 @3ae3ae 贡献)
- 修复 Codex 休眠步骤在聊天时间线中缺失的问题 ([#13088](https://github.com/getpaseo/paseo/pull/13088))
- 修复提供方会话已关闭期间关闭语音模式后，Agent 仍保留语音模式提示词与工具策略的问题 ([#13006](https://github.com/getpaseo/paseo/pull/13006)，由 @hellozhangran 贡献)
- 修复语音模式下的 Pi Agent 无法调用 `speak` 工具的问题 ([#13037](https://github.com/getpaseo/paseo/pull/13037))
- 修复当 GitButler 等 worktree 管理器已提前复制 `.worktreeinclude` 中列出的符号链接时，创建 worktree 失败的问题 ([#13024](https://github.com/getpaseo/paseo/pull/13024)，由 @Abulkosim 贡献)
- 修复 Android 应用在屏幕刷新时随机崩溃的问题 ([#13116](https://github.com/getpaseo/paseo/pull/13116))
- 修复 Android 应用在折叠、展开、旋转设备或切换主题时崩溃的问题 ([#12348](https://github.com/getpaseo/paseo/pull/12348)，由 @Frostbyrne 贡献)
- 修复 Android 应用在关闭仍在加载的终端或文件标签页后切换主题导致崩溃的问题 ([#13090](https://github.com/getpaseo/paseo/pull/13090))
- 修复 Android 应用在打开大型工作区时切入后台导致崩溃的问题 ([#13092](https://github.com/getpaseo/paseo/pull/13092))
- 修复 Android 应用在滚动聊天时遇到异常多点触控事件导致崩溃的问题 ([#13089](https://github.com/getpaseo/paseo/pull/13089))
- 修复当项目、站点或提供方图标包含无效 SVG 长度或路径时 Android 应用闪退的问题 ([#12644](https://github.com/getpaseo/paseo/pull/12644))
- 修复 iOS 与 iPadOS 直连带方括号的 IPv6 守护进程地址时返回 HTTP 403 失败的问题 ([#12995](https://github.com/getpaseo/paseo/pull/12995)，由 @Kh05ifr4nD 贡献)
- 修复在 macOS 上当 `PATH` 中有其他 `lsof` 排在 `/usr/sbin/lsof` 之前时，所有远程工作区浏览器标签页均失败的问题 ([#12993](https://github.com/getpaseo/paseo/pull/12993)，由 @Abulkosim 贡献)
- 修复部分网站因桌面端浏览器标签页的 User-Agent 中包含 Paseo 和 Electron 标识而将其拦截的问题 ([#12914](https://github.com/getpaseo/paseo/pull/12914)，由 @drzfan 贡献)

</details>
