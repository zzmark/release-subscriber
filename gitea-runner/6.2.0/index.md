---
title: Gitea Runner 6.2.0 更新总结
description: Gitea Runner 6.2.0 的中文更新总结、原始 Changelog 与简体中文翻译。
---

<ReleaseCard
  software="Gitea Runner"
  version="6.2.0"
  date="2026-12-05"
  repository-url="https://gitea.com/gitea/runner"
  docs-url="https://docs.gitea.com/runner/"
  release-url="https://gitea.com/gitea/runner/releases/tag/v6.2.0"
/>

## 概览

Gitea Runner 6.2.0 收紧了工作流访问 Runner 文件、容器参数与缓存条目的权限，修复了可复用工作流的密钥遮蔽。dind 镜像升级至 Docker 29.10.1。

## Breaking Change

- Runner 按 `container.options` 中运维人员设置的上限约束工作流容器参数，并保留运维人员指定的 `--user` 与 `--read-only`。工作流中的重复步骤 ID 会被拒绝。
- 未配置 `host.stable_workdir` 时，宿主机步骤会失去环境能力集中的 `CAP_SYS_ADMIN`。升级前请核对依赖该能力的步骤。

## New Feature

- `runner.node_version` 支持 `latest`，跟进固定主版本下最新发布的 Node.js。

## Bugfix / Security

- 限制 Action 和可复用工作流通过路径、链接或步骤 ID 访问 Runner 文件。复用缓存中固定版本的 Action 前检查读取权限，并防止 URL 密码进入 Git 参数和缓存副本。
- 缓存服务器只允许预留条目的作业上传，并拒绝覆盖已保存的条目。作业日志、输出和摘要受内存上限约束。
- 修复调用方日志未遮蔽可复用工作流密钥、取消 Docker Action 后残留容器、单个作业 panic 导致 Runner 停止及组合 Action 产生空 `Post` 步骤的问题。
- 修复 `runs-on` 标签仅大小写不同就选用回退镜像的问题。
