## 更新内容
* 修复：在 Action 开始运行前关闭其标题日志分组，见 [#1345](https://gitea.com/gitea/runner/pulls/1345)
* 修复：确保空跑（dry run）不访问 Docker 守护进程，并加快测试，见 [#1349](https://gitea.com/gitea/runner/pulls/1349)
* 修复：保持共享 Action 缓存的解压内容不变，重新获取已损坏的目录树，见 [#1352](https://gitea.com/gitea/runner/pulls/1352)
* 依赖维护：更新依赖，见 [#1351](https://gitea.com/gitea/runner/pulls/1351)
* CI：接入 Gitea 的 cache-seeder，见 [#1350](https://gitea.com/gitea/runner/pulls/1350)
* 修复：对齐 Runner 的行为，见 [#1338](https://gitea.com/gitea/runner/pulls/1338)

## 贡献者
* @bircni
* @silverwind
* @Zettat123
* @renovate-bot

**完整变更日志**：[v5.2.2...v5.2.3](https://gitea.com/gitea/runner/compare/v5.2.2...v5.2.3)
