---
title: Paseo 0.21.0 更新总结
description: Paseo 0.21.0 的中文更新总结、原始 Changelog 与简体中文翻译。
---

<ReleaseCard
  software="Paseo"
  version="0.21.0"
  date="2026-12-11"
  repository-url="https://github.com/getpaseo/paseo"
  docs-url="https://paseo.sh/"
  release-url="https://github.com/getpaseo/paseo/releases/tag/v0.21.0"
/>

## 概览

Paseo 0.21.0 全面重设计了移动端与桌面端侧栏及布局，新增“等待中”状态与心跳监测、跨工作区子 Agent 就地状态、全提供方工具审批策略、必需守护进程插件及 Nikus 深色主题，并围绕本地凭证、Agent MCP 令牌、Hub 权限和路径执行实施了八项安全加固（如使用非回环 `daemon.listen` 主地址，建议直接升级至包含连接回退修复的 `0.21.1`）。

## Breaking Change

- 移除全局**历史记录**页面与四卡片主屏，改为通过侧栏**已归档**分组、工作区菜单及命令中心恢复工作区与**已归档 Agent**；旧 `/sessions` 链接自动重定向至主机或工作区视图，空状态启动直达“新建工作区”。
- 本地凭证（`local-credential`）认证限制为仅限直连回环地址和本地 IPC 连接，在中继、Hub 及非回环连接上将被拒绝；Agent MCP 请求改用每 Agent 独立能力令牌，不再接受共享守护进程令牌及查询参数。

## New Feature

- 重设计移动端与桌面端侧栏：移动端统一列表滚动配底部浮动胶囊控件，原生手机新增全屏命令中心；桌面端将搜索与新建工作区归入顶部栏、定时任务置底，支持可折叠与扁平排序侧栏视图，新增内置 Nikus 深色主题，并在项目设置中添加**移除项目**。
- 新增 Agent **等待中**状态与心跳计数，支持在子 Agent 行就地查看跨工作区或跨主机的所属位置、PR、CI 检查和差异统计。
- 在所有提供方（含 Pi、Antigravity 与插件提供方）上支持工具预批准及未匹配拒绝策略；支持标记必需守护进程插件，在加载失败或退出时拒绝启动或安全停止守护进程。
- 插件 SDK 新增侧栏视图切换、主机字体缩放读取、项目图标渲染、工具发送通知和订阅清理函数；`paseo plugin init` 新增 `@types/node` 与 `--server-only` 脚手架，校验支持向前兼容且生命周期锚定主机 ID。

## Performance

- 减少守护进程中冗余的 Git、提供方和用量查询子进程调用，并为长期驻留的服务端缓存设置上限；修复超过 250,000 个条目的大型工作树在 Windows 和 macOS 上永久回退到全量 Git 轮询的问题。
- Android 端通过原生解码二进制 WebSocket 载荷、预览缓存去重及避免在 UI 线程进行完整位图解码，大幅加快富图聊天打开速度。
- 隔离浮层订阅、懒挂载已关闭的底部面板并在抽屉关闭时跳过侧栏工作，桌面端窗口缩放、折叠与资源管理器切换可在单帧内完成。

## Bugfix / Security

- **安全加固**：在连接或更新 Hub 关联权限时强制执行调用方上限并串行化更新；Hub 注册改为发送 SHA-256 密钥指纹；为项目图标查询应用守护进程状态路径防护；在保留的派生仓库 PR 分支保留不受信任来源标识以维持初始化审批门控；Windows 裸命令严格从 `PATH` 解析并限制 `cmd.exe` 回退；服务端核验上传帧序列、最终文件大小与常规文件类型。
- 修复 OpenCode v2 多子 Agent 场景下的 `AbortSignal` 泄漏与守护进程工作线程 OOM 崩溃、错误状态 Agent 阻塞空闲父会话回收、Claude Code 切换模型后重载报历史分歧，以及 Claude Desktop 分叉会话导入异常的问题。
- 修复 Windows 删除目录后 `daemon-worker` 占用 100% 单核 CPU、`paseo daemon start` 弹出控制台窗口、大小写路径重复监视 `.git`、含空格文件链接无响应、问题表单同标题覆盖答案以及移动端和触控 Web 的多项交互错位问题。
