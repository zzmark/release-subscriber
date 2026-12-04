## 0.6.0 - 2026-08-25

### 变更

- 默认恢复包含“文件”和“变更”视图的专用资源管理器侧边栏，取代 0.5.0 引入的空白自定义侧面板 ([#3826](https://github.com/getpaseo/paseo/pull/3826))
- 在侧边打开的内容改用可关闭的普通工作区窗格，不再占用资源管理器侧边栏 ([#3826](https://github.com/getpaseo/paseo/pull/3826))
- 在平板设备上恢复可调整大小的组合资源管理器停靠栏 ([#3826](https://github.com/getpaseo/paseo/pull/3826))

### 新增

- 为文件、变更、子 Agent 和 PR 新增按操作粒度的打开位置设置，可选择在主面板或侧边打开 ([#3826](https://github.com/getpaseo/paseo/pull/3826))
- 在资源管理器中为兼容的文件、差异视图、Agent、终端、PR 和插件面板新增“新建标签页”与拖拽支持 ([#3826](https://github.com/getpaseo/paseo/pull/3826))
- 新增独立的差异标签页，同时在变更面板中保留可持久化的行内差异模式选项 ([#3826](https://github.com/getpaseo/paseo/pull/3826))
- 新增自定义的 Windows 和 Linux 窗口控制按钮 ([#3826](https://github.com/getpaseo/paseo/pull/3826))

### 修复

- 修复首次事件流连接在启动期间停滞导致 OpenCode 轮次失败的问题 ([#3814](https://github.com/getpaseo/paseo/pull/3814))
- 修复在提供方尚未报告连接就绪时即开始执行 OpenCode 提示词的问题 ([#3821](https://github.com/getpaseo/paseo/pull/3821))
