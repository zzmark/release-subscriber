---
title: Gitea Runner 6.1.0 更新总结
description: Gitea Runner 6.1.0 的中文更新总结、原始 Changelog 与简体中文翻译。
---

<ReleaseCard
  software="Gitea Runner"
  version="6.1.0"
  date="2026-11-27"
  repository-url="https://gitea.com/gitea/runner"
  docs-url="https://docs.gitea.com/runner/"
  release-url="https://gitea.com/gitea/runner/releases/tag/v6.1.0"
/>

## 概览

Gitea Runner 6.1.0 默认使用固定版本的 Node.js 24 执行 JavaScript Action 和 `hashFiles()`，新增 Action 引用重写与 Linux 宿主机固定工作目录配置，改进 `timeout-minutes` 处理、步骤摘要上传时机与 systemd 优雅停机，并修复复合 Action 敏感值遮蔽、被调用作业 `continue-on-error`、容器 `systempaths=unconfined` 及 Docker Swarm 制品上传超时等问题。

## New Feature

- **内置 Node.js 24 运行时与配置**：默认自动下载固定版本 Node.js 24（支持 `NODEJS_ORG_MIRROR`），新增 `runner.node_version` 指定版本，以及 `runner.node_download: false` 改用 `PATH` 中已有的 `node`。
- **Action 引用重写与宿主机固定路径**：新增 `runner.action_replacements` 重写步骤 `uses` 引用（例如兼容 `builtin:checkout` 或重定向到内部镜像）；新增 `host.stable_workdir` 为 Linux 宿主机作业按仓库分配固定工作目录（类似 `_work/<repo>/<repo>`）。
- **作业网络、超时与运维体验改进**：Docker Action 加入作业网络以访问作业服务；步骤摘要改为在每个步骤结束时即时上传；按 GitHub 语义和提示消息处理 `timeout-minutes`；systemd 示例在停止服务时优雅等待运行中作业完成。

## Bugfix / Security

- **安全与敏感信息保护**：验证固定到提交 SHA 的 Action 引用；修复带有 `pre` 步骤的复合 Action 意外明文显示前序步骤已遮蔽值的问题。
- **工作流与容器修复**：修复被调用作业配置 `continue-on-error` 后仍导致调用方工作流失败的问题；修复容器选项中的 `systempaths=unconfined` 被忽略的问题；修复 Docker Swarm 模式下上传制品超时、远程可复用工作流相对 `./` 路径失效、Git 进程被终止导致 Action 缓存锁死以及误复用其他平台缓存镜像的问题。
- **依赖更新**：dind 镜像中的 Docker 更新至 29.10.0。
