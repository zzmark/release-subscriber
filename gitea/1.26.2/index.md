---
title: Gitea 1.26.2 更新总结
description: Gitea 1.26.2 的中文更新总结、原始 Changelog、简体中文翻译与官方发布博客译文。
---

<ReleaseCard
  software="Gitea"
  version="1.26.2"
  date="2026-05-20"
  repository-url="https://github.com/go-gitea/gitea"
  docs-url="https://docs.gitea.com/"
  release-url="https://github.com/go-gitea/gitea/releases/tag/v1.26.2"
  release-blog-url="https://blog.gitea.com/release-of-1.26.2/"
  release-blog-zh-url="./blog.zh"
/>

## 概览

Gitea 1.26.2 集中修复 7 个 CVE 及多项认证、令牌作用域与私有资源访问安全漏洞，并修复 Actions 并发死锁、软件包唯一性冲突、分支保护和 PR 合并检测等问题。官方强烈建议尽快升级；完整安全条目与致谢见本版官方发布博客的中文译文。

## Bugfix / Security

- **权限校验与令牌作用域安全修复**：修复读取权限漏洞（CVE-2026-27783）；统一 API 查询和仓库访问检查中的仅公开令牌筛选（CVE-2026-25714）并补充缺失的令牌权限范围检查（CVE-2026-20706）；修复 Git Smart HTTP 请求权限范围问题（CVE-2026-28744）、基本认证漏洞（CVE-2026-28699）以及允许维护者编辑的权限检查漏洞（CVE-2026-26231）；为私有和内部软件包增加标记并修复 Composer 软件包源权限检查（CVE-2026-27771）。
- **OAuth、下载、凭据与依赖安全加固**：将 OAuth 令牌交换绑定到原始客户端请求，加强 PKCE 校验和刷新令牌重放保护；在原始文件、媒体、附件下载及 Wiki Git 写入/LFS 令牌访问时强制校验令牌作用域；消除制品签名载荷歧义，加密 API 中的 AWS 凭据，修复附件 CSP 与无协议凭据 URL 清理；更新 `mermaid` 至 v11.15.0、`go-git` 至 v5.19.0 以及 Go 至 v1.26.3。
- **Actions、软件包与常规问题修复**：修复 `PrepareRunAndInsert` 与 `UpdateTaskByState` 并发死锁、运行 ID 与作业 ID 错误假设、空作业与定时 Action 空载荷 panic、`::endgroup::` 空行与 `TransferLogs`；新增 `DEFAULT_TITLE_SOURCE` 设置默认 PR 标题来源；修复软件包唯一性冲突、分支保护更新顺序、多 PR 同时推送的合并自动检测、模板 `/generate` 分支同步以及迁移至 Vite 后的 mCaptcha 问题。
