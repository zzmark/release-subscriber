---
title: Gitea Runner 6.0.1 更新总结
description: Gitea Runner 6.0.1 的中文更新总结、原始 Changelog 与简体中文翻译。
---

<ReleaseCard
  software="Gitea Runner"
  version="6.0.1"
  date="2026-11-20"
  repository-url="https://gitea.com/gitea/runner"
  docs-url="https://docs.gitea.com/runner/"
  release-url="https://gitea.com/gitea/runner/releases/tag/v6.0.1"
/>

## 概览

Gitea Runner 6.0.1 升级 Go 至 1.27.4 以纳入安全修复（CVE-2026-97054），修复宿主机模式误删无关目录、作业超时跳过清理步骤以及 `ImageOS` 来源与 Dockerfile Action 构建日志问题，同时在工作流与作业层面新增 `cache-mode` 支持（需配合 Gitea 29.0.0 或更高版本）。

## New Feature

- 工作流和作业支持 `cache-mode` 配置（需要 Gitea 29.0.0 或更高版本）。
- 支持将 `ACTIONS_STEP_DEBUG` 设为仓库变量以开启步骤调试日志。

## Bugfix / Security

- **安全依赖更新**：将 Go 工具链更新至 **1.27.4**，纳入 **CVE-2026-97054** 修复（解决请求超出 `MaxBytesReader` 限制时 `net/http` HTTP/1 服务器崩溃的问题）。
- **缓存隔离与宿主机模式修复**：仅允许 `push`、`schedule` 和 `workflow_dispatch` 触发的运行在默认分支保存缓存；修复宿主机模式作业误删 `container.workdir_parent` 下无关目录的问题；取消宿主机模式步骤时改为先发送 `SIGINT`，让 `trap` 处理程序正常执行。
- **作业执行与容器修复**：改为从作业镜像而非 `runs-on` 标签读取 `ImageOS`；作业超时后仍执行 `always()` 和 `cancelled()` 步骤；在作业日志中输出 Dockerfile Action 的构建日志并遵循 `.dockerignore`；修复 `github.env`/`github.path` 为空、仅含 `run` 步骤的远程复合 Action 读取前序输入失败、作业容器 `ports` 未发布、`fetch_interval_max: 0` 无法禁用退避以及 FreeBSD 磁盘空间误判问题。
