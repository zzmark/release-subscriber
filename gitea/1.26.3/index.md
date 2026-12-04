---
title: Gitea 1.26.3 更新总结
description: Gitea 1.26.3 的中文更新总结、原始 Changelog、简体中文翻译与官方发布博客译文。
---

<ReleaseCard
  software="Gitea"
  version="1.26.3"
  date="2026-06-20"
  repository-url="https://github.com/go-gitea/gitea"
  docs-url="https://docs.gitea.com/"
  release-url="https://github.com/go-gitea/gitea/releases/tag/v1.26.3"
  release-blog-url="https://blog.gitea.com/release-of-1.26.3-and-1.26.4/"
  release-blog-zh-url="./blog.zh"
/>

## 概览

Gitea 1.26.3 集中修复 8 个 CVE 及多项高危安全问题，并收紧派生仓库 PR 工作流审批门禁。**官方要求直接升级到 1.26.4**：本版存在回归问题，打开任意仓库代码页面时可能出现 `context deadline exceeded` 错误，见 [#38177](https://github.com/go-gitea/gitea/issues/38177)。完整漏洞细节与致谢见 1.26.3/1.26.4 共用官方发布博客的中文译文。

## Breaking Change

- 派生仓库的 PR 必须已合并才能绕过工作流审批门禁 (#38041)，避免永久绕过审批保护；升级前需检查依赖旧行为的审批配置。

## New Feature

- `ListForks` API 增加 `Link` 分页响应头。

## Bugfix / Security

- **认证、提权与 TOTP 重放修复**：移除 Docker 镜像默认 `REVERSE_PROXY_TRUSTED_PROXIES = *`，修复任意来源 IP 借 `X-WEBAUTH-USER` 模拟任意用户的漏洞（CVE-2026-20896）；`pre-receive` 钩子改为对推送中每个引用重新校验分支写权限，防止分支级维护者编辑授权升级为整库写权限（CVE-2026-27775）；在网页登录、密码重置与 `X-Gitea-OTP` 基本认证强制执行 TOTP 单次使用以关闭 TOCTOU 与重放窗口（CVE-2026-20779）；拒绝未知 SSH LFS 子命令防止未授权读取私有库 (#38015)，并忽略指向组织的过期 OIDC 外部登录关联。
- **SSRF、跨仓库与信息泄露修复**：收紧 Webhook 与迁移主机匹配器的私有及保留 IP 拦截（CVE-2026-22874），并在仓库迁移克隆期间阻止 HTTP 重定向 (#38147)；父仓库转为私有后阻止派生仓库通过 `merge-upstream` 继续同步提交（CVE-2026-24451）；跨仓库复用 LFS 对象要求代码单元访问权限（CVE-2026-28740）；RSS/Atom 动态端点强制检查仓库令牌权限范围（CVE-2026-27761）；组织标签端点强制检查组织可见性（CVE-2026-25038）；撤销仓库权限后隐藏通知主题防止泄露私有 Issue/PR 元数据。
- **拒绝服务防护与依赖更新**：限制 CODEOWNERS 正则匹配时间防止未认证 ReDoS (#38025)，将 Debian `ParseControlFile` 限制为单个 control 段 (#38055)，并将 `golang.org/x/net` 更新至 v0.55.0。
- **常规问题修复**：修复 SSH 远程 LFS 端点解析失败与无效用户跟踪时间筛选引发的 panic，修复 `workflow_dispatch` 字面量 `false`、`workflow_call` 触发检测、缺失作业日志返回 404、待定评审清理、`HEAD` 引用解析及初始标签发布说明生成。
