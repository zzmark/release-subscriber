---
title: Gitea 28.2.0 更新总结
description: Gitea 28.2.0 的中文更新总结、原始 Changelog、简体中文翻译与官方发布博客译文。
---

<ReleaseCard
  software="Gitea"
  version="28.2.0"
  date="2026-10-18"
  repository-url="https://github.com/go-gitea/gitea"
  docs-url="https://docs.gitea.com/"
  release-url="https://github.com/go-gitea/gitea/releases/tag/v28.2.0"
  release-blog-url="https://blog.gitea.com/release-of-28.2.0/"
  release-blog-zh-url="./blog.zh"
/>

## 概览

Gitea 28.2.0 是 28 系列的第二个维护版本，修复 13 个安全漏洞（含 SSH 证书认证绕过 CVE-2026-109553、OpenID 关联账户接管 CVE-2026-104627、草稿 Release 跨仓库附件泄露 CVE-2026-110311、仓库话题 CSRF CVE-2026-107618 与 `golang.org/x/net` HTTP/2 拒绝服务 CVE-2026-78659），同时预注册 `gitea-vscode` OAuth2 应用、改进自定义订阅并修复 Actions、PR、Git、认证与软件包问题。官方强烈建议尽快升级；完整漏洞细节与致谢见本版官方发布博客的中文译文。

## New Feature

- 为 `gitea-vscode` 预注册内置 OAuth2 应用。
- 允许自定义仓库订阅绕过“仅在被提及时发送邮件”的限制。

## Performance

- 获取远程提交时跳过 `commit-graph` 写入。

## Bugfix / Security

- **认证与跨源安全修复**：限制 SSH 证书主体名称（principal）仅在主体名称密钥中查找，修复受信任 CA 接受任意主体名称时冒充其他用户登录的漏洞（CVE-2026-109553）；OpenID 关联回调改为校验与用户绑定的短期 `state`，防止攻击者控制的 OpenID 提供方接管受害者账户（CVE-2026-104627）；为仓库话题端点补充跨源保护，修复 CSRF 篡改仓库话题漏洞（CVE-2026-107618）。
- **跨仓库信息泄露与权限越界修复**：修复创建草稿 Release 时返回全实例 Issue/评论附件的漏洞（CVE-2026-110311）；阻止将已关联到 Issue 或评论的附件附加到 Release，避免暴露元数据或越权修改删除（CVE-2026-110494）；删除标签时区分仓库 ID 与组织 ID，防止跨删除同数值 ID 组织的标签（CVE-2026-97204）；统一网页端与 API 对已锁定 Issue、评论附件及表情回应的权限检查（CVE-2026-107686）。
- **拒绝服务与依赖安全修复**：将 Actions artifact v4 API 请求体大小限制为 1 MiB，防止持有 Runner 令牌的用户耗尽内存（CVE-2026-105964）；对个人用户访问 `/{username}/-/repositories` 返回 404，修复匿名空指针 panic（CVE-2026-105661）；将 `golang.org/x/net` 更新至 v0.60.0，修复 HTTP/2 服务器尾部标头导致的内存耗尽问题（CVE-2026-78659）；构建 LFS 对象路径前校验 OID。
- **随本版披露的早期已修复漏洞**：个人资料页 `POST` 请求泄露私有/有限可见性用户信息（CVE-2026-110324，28.1.0 已修复）；失去私有仓库访问权限后 `GET /api/v1/user/subscriptions` 仍返回元数据（CVE-2026-109844，28.0.0 与 1.27.0 已修复）；`/api/v1/users/{username}` 下 7 条 API 路由缺少可见性检查（CVE-2026-97859，28.0.0 与 1.27.3 已修复）。
- **认证、Actions、PR 与常规修复**：防止“记住我”令牌轮换并发竞争，修正 OIDC 发现文档 `id_token` 声明，拒绝无法登录用户的入站邮件令牌，兼容 WebKit WebAuthn 扩展；修复可复用工作流卡在“取消中”、定时任务清理与默认分支切换、折叠块标量序列化及日志游标/筛选处理；恢复原有 npm tarball URL 并修复 Debian 安装参数复制、PR 评审上下文、空 PR 误判合并、缺失合并提交的 PR 恢复、MathML 间距、代码复制、Telegram 换行及通知 panic 崩溃。
