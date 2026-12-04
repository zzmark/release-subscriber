## 0.6.1 - 2026-08-25

### 改进

- 命令中心现已支持按任意顺序匹配多词局部查询，并按相关性对可见结果排序 ([#2971](https://github.com/getpaseo/paseo/pull/2971)，由 @cleiter 贡献)

### 修复

- 修复升级后将已持久化的侧面板标签页放进资源管理器而非普通侧边窗格的问题 ([#3861](https://github.com/getpaseo/paseo/pull/3861))
- 修复在桌面端和 Web 端按 `Escape` 键无法关闭设置页面的问题 ([#2828](https://github.com/getpaseo/paseo/pull/2828)，由 @mcowger 贡献)
- 修复切换分支时隐藏当前 PR，或因已合并的 PR 误触发自动归档的问题 ([#3799](https://github.com/getpaseo/paseo/pull/3799))
