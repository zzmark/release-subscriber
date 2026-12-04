## 0.7.2 - 2026-09-02

### 新增

- 为 Pi Agent 新增运行中轮次引导（active-turn steering），让新消息直接送达正在运行的轮次而无需中断当前执行 ([#3752](https://github.com/getpaseo/paseo/pull/3752)，由 @mcowger 贡献)
- 为 Git 托管插件新增声明式构建命令和 monorepo 源码路径支持 ([#4158](https://github.com/getpaseo/paseo/pull/4158))

### 改进

- 减少移动端查看流式输出 Agent 时的 JavaScript 卡顿 ([#4190](https://github.com/getpaseo/paseo/pull/4190))

### 修复

- 修复大型及多文件差异在打开和滚动时卡顿或崩溃的问题 ([#4174](https://github.com/getpaseo/paseo/pull/4174))
- 修复动画期间发生 JavaScript 卡顿时，移动端侧边栏和资源管理器面板丢失最终停靠位置的问题 ([#4190](https://github.com/getpaseo/paseo/pull/4190))
- 修复单条超大助手消息导致时间线崩溃的问题：将渲染内容上限设为 32,000 个字符 ([#4166](https://github.com/getpaseo/paseo/pull/4166))
- 修复 Codex 0.151 及更高版本中分页线程执行回退失败的问题 ([#4119](https://github.com/getpaseo/paseo/pull/4119))
- 修复按 `Escape` 键关闭图片预览时同时中断正在运行的 Agent 的问题 ([#4161](https://github.com/getpaseo/paseo/pull/4161))
- 修复 Windows 端停止和重启守护进程时跳过优雅关闭并留下孤立 Agent 进程的问题 ([#4168](https://github.com/getpaseo/paseo/pull/4168))
- 修复 OMP 启动忽略已配置的 RPC 超时时间、固定在 10 秒后超时的问题 ([#4143](https://github.com/getpaseo/paseo/pull/4143)，由 @Juns-g 贡献)
- 修复不含可见提示词的已完成轮次未显示完成时间的问题 ([#4170](https://github.com/getpaseo/paseo/pull/4170))
- 修复文件标识元数据不可用时，在资源管理器中重命名文件会覆盖已有文件的问题 ([#4171](https://github.com/getpaseo/paseo/pull/4171))
