---
title: Gitea 1.27.2 更新总结
description: Gitea 1.27.2 的中文更新总结、原始 Changelog、简体中文翻译与官方发布博客译文。
---

<ReleaseCard
  software="Gitea"
  version="1.27.2"
  date="2026-08-13"
  repository-url="https://github.com/go-gitea/gitea"
  docs-url="https://docs.gitea.com/"
  release-url="https://github.com/go-gitea/gitea/releases/tag/v1.27.2"
  release-blog-url="https://blog.gitea.com/release-of-1.27.2/"
  release-blog-zh-url="./blog.zh"
/>

## 概览

Gitea 1.27.2 是 1.27 系列的第二个补丁版本，修复 7 个 CVE 漏洞及 Jupyter Notebook 渲染 XSS（涵盖外部渲染器命令注入 RCE CVE-2026-73539、HTTP Signature 绕过令牌边界 CVE-2026-73804、WebAuthn/OpenID 2FA 绕过 CVE-2026-73278 与 CVE-2026-73535、`pull_request_target` 密钥泄露 CVE-2026-73800 及仓库协作者提权 CVE-2026-73814），同时更新 Mermaid 至 v11.16.1 并修复 Actions、LFS、软件包和子路径部署问题。官方强烈建议尽快升级；完整漏洞细节与致谢见本版官方发布博客的中文译文。

## Bugfix / Security

- **远程代码执行、令牌与 2FA 绕过修复**：转义外部渲染器命令行 `Context` 参数，修复配置 `$GITEA_PREFIX_SRC`/`$GITEA_PREFIX_RAW` 时触发的远程代码执行（CVE-2026-73539）；阻止仅具 `write:user` 作用域的令牌借 SSH 密钥与 HTTP Signature 绕过 API 令牌权限边界（CVE-2026-73804）；修复 OAuth2/OIDC 登录跳过仅 WebAuthn 2FA 验证（CVE-2026-73278）以及 `POST /user/openid/connect` 跳过 2FA 并永久绑定攻击者 OpenID 标识（CVE-2026-73535）。
- **权限提权、工作流密钥泄露与 XSS 修复**：阻止 Admin 协作者提交 `mode=4` 提权为实际 Owner 并转移仓库（CVE-2026-73814）；`pull_request_target` 改为从基础分支解析本地可复用工作流，防止派生仓库代码读取仓库与组织密钥（CVE-2026-73800）；修复 Jupyter Notebook 渲染器 `javascript:` 短链接导致的存储型 XSS (#38864, #38869) 及 `language_info.name` 属性注入覆盖页面问题（CVE-2026-60008）；将 `mermaid` 更新至 v11.16.1。
- **Actions、LFS 与软件包修复**：`workflow_dispatch` 的 `github.event.inputs` 恢复保持字符串类型，选定作业重跑可读取上次尝试的制品，表达式多处 `${{ }}` 单独求值，支持取消无运行中作业的运行记录，任务报告单事务写入；修复 LFS 并发上传删除元对象、Azure Blob 导出、MinIO 未知大小分片、Swift 嵌套 `Package.swift`、Arch 含换行成员名、Alpine `HEAD` 请求，并补充缺失的 npm 元数据属性。
- **子路径部署与界面修复**：修复子路径部署下的归档下载路径转义与完整 URL 构建，修复标记文本渲染 panic 与代码双重删除线、合并框刷新残留、提交头像堆叠数量及 GitHub 多令牌迁移。
