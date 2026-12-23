---
title: Gitea Runner 6.2.1 更新总结
description: Gitea Runner 6.2.1 的中文更新总结、原始 Changelog 与简体中文翻译。
---

<ReleaseCard
  software="Gitea Runner"
  version="6.2.1"
  date="2026-12-16"
  repository-url="https://gitea.com/gitea/runner"
  docs-url="https://docs.gitea.com/runner/"
  release-url="https://gitea.com/gitea/runner/releases/tag/v6.2.1"
/>

## 概览

Gitea Runner 6.2.1 是一个维护与补丁更新版本，支持为 Linux `s390x` 架构下载 Node.js，修复宿主机步骤结束时通过 SSH 建立的 Docker 连接保活问题，并更新项目依赖与 Renovate 配置。

## New Feature

- 支持为 Linux `s390x` 架构下载 Node.js ([#1435](https://gitea.com/gitea/runner/pulls/1435))。

## Bugfix / Security

- 修复宿主机步骤结束时通过 SSH 建立的 Docker 连接保活问题 ([#1437](https://gitea.com/gitea/runner/pulls/1437))。
- 更新项目依赖，并在 Renovate 配置中将固定版本的 Node.js 构建命名为 `nodejs` ([#1441](https://gitea.com/gitea/runner/pulls/1441), [#1438](https://gitea.com/gitea/runner/pulls/1438), [#1436](https://gitea.com/gitea/runner/pulls/1436))。
