---
title: Paseo 0.22.0 更新总结
description: Paseo 0.22.0 的中文更新总结、原始 Changelog 与简体中文翻译。
---

<ReleaseCard
  software="Paseo"
  version="0.22.0"
  date="2026-12-19"
  repository-url="https://github.com/getpaseo/paseo"
  docs-url="https://paseo.sh/"
  release-url="https://github.com/getpaseo/paseo/releases/tag/v0.22.0"
/>

## 概览

Paseo 0.22.0 新增无项目独立工作区、支持按应用令牌与设备批准 OAuth 登录的外部 MCP 服务器、基于私有 Unix 套接字或 Windows 命名管道的本地守护进程 IPC、每日 Nightly 发布渠道，以及 Antigravity 子 Agent 可导航子会话与待办事项集成，同时显著优化守护进程启动、Git 子进程开销与桌面端加载性能，并合入 100 余项插件与各端改进修复。升级或调用自动化工具前，需留意 `create_agent` / `send_agent_prompt` 订阅接口的破坏性变更及 localhost TCP 的守护进程密码要求。

## Breaking Change

- **Agent 订阅接口变更**：移除 `create_agent` 和 `send_agent_prompt` 上的 `notifyOnFinish` 参数，替换为持久化的 Agent 订阅机制（`subscribe_agent`、`unsubscribe_agent`、`list_agent_subscriptions`），并在 `create_agent` 中新增显式 `detached` 与 `subscribe` 选项。
- **本地 IPC 与 localhost TCP 鉴权收紧**：本地 CLI 和桌面端改用私有 Unix 套接字或 Windows 命名管道进行通信，弃用可重放的令牌文件；连接受密码保护守护进程的 localhost TCP 请求现须提供守护进程密码。
- **时间线与 Git 行为调整**：聊天时间线在每条用户提示词处开启新的视觉轮次，不再预测提供方引导行为；使用 `--separate-git-dir` 创建的仓库视作本地检出目录，不再作为关联 worktree 处理；针对非引导型 Agent 的 MCP 通知说明也已同步调整。

## New Feature

- **无项目工作区与外部 MCP 服务器**：无需选择 Git 仓库即可发起任务，并在侧栏**无项目**下查找、置顶、归档或恢复独立工作区；外部 MCP 客户端和云端应用可通过按应用分配的令牌或由已连接设备批准的 OAuth 登录接入 Paseo 工具。
- **Nightly 发布渠道与 Antigravity 集成**：支持在桌面端、npm、Android APK、iOS TestFlight 以及实验性原生 GPUI 桌面构建中订阅每日 Nightly 构建；Antigravity 子 Agent 现显示为带实时时间线的可导航子会话，任务更新渲染为 Paseo 待办事项。
- **工作流与交互新增**：消息输入框与已发送消息附件改为单行紧凑展示；Codex Computer Use 新增会话级和持久化批准选项，聊天支持打开 Codex `sandbox:/` 链接；`browser_upload` 支持向隐藏文件输入控件附加工作区文件；Pi Agent 原生注册 Paseo 工具并支持延迟发现；`paseo attach --json` 新增按行分隔的 JSON 流输出；支持在被监视 GitHub PR 评论编辑时唤醒 Agent，并在 OpenCode 1.x 时间线预览行内浏览器截图。
- **体验与本地化完善**：在“文件”或本地文件管理器中打开桌面终端文件夹路径；Android/iOS 终端支持鼠标感知全屏应用纵向滑动滚动；ACP 模型展示按模型划分的思考级别，Claude 用量卡片显示 Ultra 等套餐名称；补全所有受支持语言的定时任务本地化，并补齐法语、俄语与韩语界面翻译。

## Performance

- **启动与 Git 进程优化**：通过缓存 Git 元数据并将实时文件监视器限定于活跃工作区，大幅削减守护进程启动和工作区刷新时的 Git 子进程衍生数量；桌面端借助 V8 代码缓存和更小的初始打包体积加快冷启动。
- **内存回收与按需加载**：释放已归档工作区、已关闭 Agent 及超大差异缓存占用的守护进程内存；桌面端渲染进程停止为未打开的提供方子 Agent 累积记录；打开空闲聊天时不再为加载斜杠命令而重启提供方进程。
- **调度与渲染加速**：异步匹配已保存工作区路径以防阻塞守护进程；每次请求仅预处理一次“历史记录”搜索匹配条件；增量更新旧版工作区投影、复用已排序侧栏项目列表、跳过未变更面板路径的冗余保存，并仅在文件标签页挂载桌面文件操作订阅。

## Bugfix / Security

- **安全与归档保护**：归档工作区或移除项目前检查未提交更改、运行中的 Agent 与插件警告，并清理 Paseo 托管文件夹；本地 IPC 停用可重放令牌文件并要求 localhost TCP 携带守护进程密码；连接断开发送提示词时以“投递状态未知”提示替代原始操作系统套接字错误；修复纯 HTTP 下网页插件包完整性校验失败导致的重复下载。
- **插件系统修复**：为已拒绝的插件标签页标注“已阻止”并提供**在此设备上允许**操作；放宽消息输入框插件状态胶囊至 240 px；修复**折叠轮次**合并异常、`PluginAgentSnapshot.backgroundWork.count` 误计空闲心跳、插件 ACP 收到原始 JSON 附件、删除工作区目录将命令型 ACP 插件全局标错，以及读取历史时已关闭 Agent 短暂闪烁工作中状态的问题。
- **多端 UI 与交互修复**：修复快速切换标签页与移动端侧栏抽屉闪烁、高亮丢失及跨工作区子 Agent 标签页重载恢复显示的问题；修复 Markdown 单个波浪号误判删除线、纯数字行内 LaTeX 渲染为文本、表格编码换行、HTML `localStorage` 预览按钮失效、插入 `@` 后撤销/重做失效，以及 Android 选大文件 `OutOfMemoryError`、200% 字号页眉裁剪与 Linux 桌面端 `daemon start --home` 未进入 CLI 模式的问题。
- **提供方、Git 与运维修复**：修复 Claude Code `CLAUDECODE` 继承、`package.json` 残留与结构化错误码丢失、Codex 自定义 `CODEX_HOME` 更新与 GitHub 未认证限流、Pi `steered` 状态与扩展挂起、OMP `persistent` 思考级别、OpenCode 子 worktree 删除失效与 V2 错误码、Muse 子 Agent 读取错误、Git `GIT_LITERAL_PATHSPECS=1` 空补丁与非 ASCII 仓库克隆、派生仓库 PR 检出、路由主机/SSH 断线永离线，以及 `--quiet` 静默输出字段名而非 ID 的问题。
