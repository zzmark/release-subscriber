## 0.21.5 - 2026-12-15

### 修复

- 修复较高的 Agent 问题卡片会将问题正文滚动出视野的问题，现改为卡片内部滚动并将**忽略**和**提交**按钮固定在底部 ([#13461](https://github.com/getpaseo/paseo/pull/13461))
- 修复流式输出过程中途到达的通知或插件条目会将正在流式输出的助手回复拆分为多条消息的问题 ([#13453](https://github.com/getpaseo/paseo/pull/13453)，由 @Tong-bit-art 贡献)
- 修复在较旧版本或组织托管的 Claude Code 二进制文件（`< 2.1.326`）上启动 Claude Code 会话失败的问题：改为在进程内运行 Paseo 内置工具，并在跳过已配置的外部 MCP 服务器时给出警告 ([#13361](https://github.com/getpaseo/paseo/pull/13361), [#13427](https://github.com/getpaseo/paseo/pull/13427))
- 修复 OMP Agent 在长流式回复轮次中途退出的问题，改为仅请求增量消息更新 ([#13400](https://github.com/getpaseo/paseo/pull/13400)，由 @LiebeLee 贡献)
- 修复关闭空闲 OMP 会话会停止共享 OMP 守护进程并破坏其他 OMP 会话转录记录持久化的问题 ([#13404](https://github.com/getpaseo/paseo/pull/13404)，由 @LiebeLee 贡献)
- 修复在未提供 Clipboard API 的纯 HTTP 协议下访问 Web UI 时，插件复制按钮失效的问题 ([#13440](https://github.com/getpaseo/paseo/pull/13440)，由 @superlikex 贡献)
- 修复**已安装**插件标签页显示英文清单描述而非本地化描述，且搜索时忽略本地化文本的问题 ([#13344](https://github.com/getpaseo/paseo/pull/13344)，由 @sobamemil 贡献)
- 从**添加提供方**中移除已下线的 Agoragentic 条目 ([#13429](https://github.com/getpaseo/paseo/pull/13429))
