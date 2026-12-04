---
title: Gitea 28.1.0 更新总结
description: Gitea 28.1.0 的中文更新总结、原始 Changelog、简体中文翻译与官方发布博客译文。
---

<ReleaseCard
  software="Gitea"
  version="28.1.0"
  date="2026-10-06"
  repository-url="https://github.com/go-gitea/gitea"
  docs-url="https://docs.gitea.com/"
  release-url="https://github.com/go-gitea/gitea/releases/tag/v28.1.0"
  release-blog-url="https://blog.gitea.com/release-of-28.1.0/"
  release-blog-zh-url="./blog.zh"
/>

## 概览

Gitea 28.1.0 是 28 系列的首个维护版本，修复 9 个安全漏洞（含仓库媒体 API 存储型 XSS CVE-2026-96594、推送镜像本地路径越权 CVE-2026-86684、OAuth2 刷新令牌类型绕过 CVE-2026-101023 等），同时修复 28.0.0 发布后报告的 Actions 受保护分支推送、npm 注册表及数据库事务等回归问题。官方强烈建议尽快升级；完整漏洞细节与致谢见本版官方发布博客的中文译文。

## Bugfix / Security

- **存储型 XSS 与推送镜像权限修复**：为仓库媒体 API 提供的小型非 LFS 文件补齐用户内容响应头，防止 HTML 文件在 Gitea 源站直接渲染形成存储型 XSS（CVE-2026-96594）；推送镜像 API 改为校验调用者（而非仓库所有者）的本地路径导入权限，阻止在启用 `IMPORT_LOCAL_PATHS` 时向服务端本地 Git 仓库越权推送（CVE-2026-86684），并强制检查 `[mirror] DISABLE_NEW_PUSH`（CVE-2026-97208）。
- **OAuth2、仓库可见性与权限边界修复**：OAuth2 刷新令牌授权校验令牌类型，防止未过期访问令牌反复换取新令牌以无限延长有效期（CVE-2026-101023）；使用 `-o repo.private=false` 推送建库时遵循 `[repository] FORCE_PRIVATE`（CVE-2026-89182）；阻止带 RSS/Atom `Accept` 请求头访问资料页绕过可见性检查与 `ENABLE_FEED` 开关泄露私有活动（CVE-2026-97626）。
- **附件、标签删除与迁移拒绝服务修复**：Issue 附件 API 拒绝操作属于评论的附件，防止 Issue 作者越权修改或删除他人评论附件（CVE-2026-105268）；仅需代码写权限的标签删除路由不再连带删除关联的 Release 及附件（CVE-2026-105267）；从其他 Gitea 实例迁移时限制分页大小，修复页大小为 `0` 导致下载器无限循环耗尽内存的问题（CVE-2026-104633）。
- **Actions、数据库与 Git 存储修复**：恢复 Actions 工作流向受保护分支推送，修复可复用工作流跳过子作业后的调用方状态与自动刷新排序；MySQL/MariaDB 改用 `READ COMMITTED` 事务，MSSQL 启用 `READ_COMMITTED_SNAPSHOT`，提交状态查询分块执行以规避 SQLite 表达式深度上限；增强 go-git 并发 repack 容错与特殊字符分支名处理，PR 头引用改为获取而非推送，并刷新 AGit PR 落后提交数。
- **账户、出站访问与软件包界面修复**：恢复待改密码机器人账户的 API 访问，允许用户批准既有 OAuth2 授权的作用域变更；修复 npm 注册表路由并提升客户端兼容性；将私有、链路本地、CGNAT 和文档地址段归类为受限而非保留地址，使其在 `lax` 模式下显式允许后可连接；修复图片验证码 CSP 兼容、用户资料页组织标签页及多项 MathML 渲染问题。
