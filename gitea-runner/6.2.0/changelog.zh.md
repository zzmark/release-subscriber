## 改进

- 在 `runner.node_version` 中增加 `latest`，跟进固定主版本下最新发布的 Node.js (https://gitea.com/gitea/runner/pulls/1429)
- 防止 Action 和可复用工作流通过路径、链接或步骤 ID 访问 Runner 文件 (https://gitea.com/gitea/runner/pulls/1434)
- 使用运维人员在 `container.options` 中设置的上限约束工作流容器选项，并保留运维人员指定的 `--user` 和 `--read-only` (https://gitea.com/gitea/runner/pulls/1434)
- 防止 `uses` URL 中的密码进入 Git 参数和缓存中的克隆副本，并在复用缓存中固定版本的 Action 前检查读取权限 (https://gitea.com/gitea/runner/pulls/1434)
- 缓存服务器只允许预留条目的作业上传该条目，且不允许覆盖已保存的条目 (https://gitea.com/gitea/runner/pulls/1434)
- 限制作业日志行、输出和摘要占用的 Runner 内存 (https://gitea.com/gitea/runner/pulls/1434)
- 未配置 `host.stable_workdir` 时，从宿主机步骤的环境能力集中移除 `CAP_SYS_ADMIN` (https://gitea.com/gitea/runner/pulls/1434)
- 拒绝重复的步骤 ID (https://gitea.com/gitea/runner/pulls/1434)

## 问题修复

- 修复作业的 `runs-on` 标签与 Runner 标签仅大小写不同时选用回退镜像的问题 (https://gitea.com/gitea/runner/pulls/1434)
- 修复传给可复用工作流的密钥在调用方日志中未被遮蔽的问题 (https://gitea.com/gitea/runner/pulls/1434)
- 修复 Docker Action 取消后残留容器的问题 (https://gitea.com/gitea/runner/pulls/1434)
- 修复单个作业发生 panic 导致整个 Runner 停止的问题 (https://gitea.com/gitea/runner/pulls/1434)
- 修复组合 Action 的所有步骤都未定义时仍产生空 `Post` 步骤的问题 (https://gitea.com/gitea/runner/pulls/1433)

## 依赖更新

- 将 dind 镜像中的 Docker 更新至 29.10.1 (https://gitea.com/gitea/runner/pulls/1428)

**完整变更日志** (https://gitea.com/gitea/runner/compare/v6.1.0...v6.2.0)
