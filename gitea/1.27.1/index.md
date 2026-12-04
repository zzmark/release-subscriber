---
title: Gitea 1.27.1 更新总结
description: Gitea 1.27.1 的中文更新总结、原始 Changelog、简体中文翻译与官方发布博客译文。
---

<ReleaseCard
  software="Gitea"
  version="1.27.1"
  date="2026-07-27"
  repository-url="https://github.com/go-gitea/gitea"
  docs-url="https://docs.gitea.com/"
  release-url="https://github.com/go-gitea/gitea/releases/tag/v1.27.1"
  release-blog-url="https://blog.gitea.com/release-of-1.27.1/"
  release-blog-zh-url="./blog.zh"
/>

## 概览

Gitea 1.27.1 是 1.27 系列的首个补丁版本，修复两个高危安全漏洞（Org-mode `#+INCLUDE` 未认证任意文件读取 CVE-2026-59774 与 `diffpatch` API 安装 Git 钩子远程代码执行 CVE-2026-60004），并在 OAuth2 授权端点强制执行双因素认证；同时集中修复大量 Gitea Actions、仓库、认证和界面问题。官方强烈建议尽快升级；完整漏洞细节与致谢见本版官方发布博客的中文译文。

## Bugfix / Security

- **高危安全修复**：修复 Org-mode 渲染 `#+INCLUDE` 指令导致的未认证任意文件读取漏洞（CVE-2026-59774）；重构 Git 补丁应用逻辑，阻断通过 `diffpatch` API 安装 Git 钩子触发的远程代码执行漏洞（CVE-2026-60004）；在 OAuth2 authorize 和 grant 端点强制执行双因素认证策略。
- **Actions 调度、上下文与表达式修复**：`pull_request_target` 改用基础分支引用构建上下文，Runner 停止报告时立即取消任务以避免重启后卡在 `cancelling`，多行 `run:` 块支持完整往返序列化；修复可复用工作流作业数上限、`rerun-failed`、`matrix` 与 `cancelled()` 表达式、`workflow_dispatch` 布尔输入、定时运行 `github.event` 及多行日志消息解析。
- **仓库、认证与界面修复**：恢复 Git 克隆 HTTP 重定向行为，OAuth2 账户经密码登录退出时跳过 OIDC end-session，启动时 ACME 证书续期失败继续提供有效证书；删除仓库和用户时清理多张表中的孤立数据；修复合并更新分支签名、差异对比度与 `diff.orderFile` 排序、Alpine `noarch` 索引、用户可见性 500 错误及 Runner 批量操作越界影响。
