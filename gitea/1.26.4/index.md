---
title: Gitea 1.26.4 更新总结
description: Gitea 1.26.4 的中文更新总结、原始 Changelog、简体中文翻译与官方发布博客译文。
---

<ReleaseCard
  software="Gitea"
  version="1.26.4"
  date="2026-06-21"
  repository-url="https://github.com/go-gitea/gitea"
  docs-url="https://docs.gitea.com/"
  release-url="https://github.com/go-gitea/gitea/releases/tag/v1.26.4"
  release-blog-url="https://blog.gitea.com/release-of-1.26.3-and-1.26.4/"
  release-blog-zh-url="./blog.zh"
/>

## 概览

Gitea 1.26.4 是针对 1.26.3 仓库代码页面回归的紧急热修复版本，并补充封堵了 OAuth2 回调重新激活已禁用账户的安全问题。官方明确要求跳过 1.26.3 直接升级至本版；本版同时包含 1.26.3 的全部安全修复（含 8 个 CVE），两版共用一篇官方发布博客。

## Bugfix / Security

- **1.26.4 专属修复**：修复 `WalkGitLog` 遍历 Git 日志时的 EOF 与上下文错误处理，解决 1.26.3 打开任意仓库代码页面出现 `context deadline exceeded` 的回归 (#38177)；修复 OAuth2 登录回调自动重新激活已禁用用户的安全问题 (#38183)。
- **包含的 1.26.3 安全修复**：随直接升级一并纳入 1.26.3 发布的全部安全修复，包括 Docker 反向代理信任头认证绕过（CVE-2026-20896）、Webhook/迁移 SSRF 主机匹配器收紧（CVE-2026-22874）、`pre-receive` 钩子逐引用权限校验（CVE-2026-27775）、私有父仓库派生同步拦截（CVE-2026-24451）、TOTP 单次使用强制校验（CVE-2026-20779）、跨仓库 LFS 代码单元权限校验（CVE-2026-28740）、RSS/Atom 令牌作用域校验（CVE-2026-27761）、私有组织标签可见性保护（CVE-2026-25038）以及 SSH LFS 认证绕过、派生仓库 PR 审批门禁、迁移重定向 SSRF 与 CODEOWNERS ReDoS 防护。
