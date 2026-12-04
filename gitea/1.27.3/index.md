---
title: Gitea 1.27.3 更新总结
description: Gitea 1.27.3 的中文更新总结、原始 Changelog、简体中文翻译与官方发布博客译文。
---

<ReleaseCard
  software="Gitea"
  version="1.27.3"
  date="2026-08-29"
  repository-url="https://github.com/go-gitea/gitea"
  docs-url="https://docs.gitea.com/"
  release-url="https://github.com/go-gitea/gitea/releases/tag/v1.27.3"
  release-blog-url="https://blog.gitea.com/release-of-1.27.3/"
  release-blog-zh-url="./blog.zh"
/>

## 概览

Gitea 1.27.3 是 1.27 系列的第三个补丁版本，集中修复 26 个覆盖 Gitea Actions、权限可见性、令牌作用域、服务端钩子、软件包注册表与仓库迁移的安全漏洞，并新增 PR 评审永久链接、修复 YAML 锚点别名、矩阵分组与 Bleve 索引器等问题。官方强烈建议尽快升级；完整漏洞条件与致谢见本版官方发布博客的中文译文。

## New Feature

- 为 PR 评审增加永久链接；为官方 Gitea 移动应用预注册内置 OAuth2 应用。

## Bugfix / Security

- **Actions 派生仓库 PR 审批门禁与信任边界**：修复共享 `concurrency` 组解除待批准派生仓库作业阻塞导致未经审批执行代码（CVE-2026-66877）、`pull_request_review_comment` 及评审事件跳过派生仓库 PR 审批门禁（CVE-2026-71184）、`CanReadWorkflowCrossRepo` 泄露跨仓库私有工作流（CVE-2026-63792）、借 `branches:`/`paths:` 伪造 `skipped` 状态绕过必需检查（CVE-2026-66874）以及原始制品下载存在性探测（CVE-2026-73504）。
- **权限边界与可见性隔离**：修复受限账户越权读取有限可见性用户的 Issue（CVE-2026-68957）、SSH/GPG 密钥（CVE-2026-68964）、活动动态与热力图（CVE-2026-67577）、软件包注册表（CVE-2026-66849）和组织列表（CVE-2026-66853）；修复暴露不可见所有者仓库（CVE-2026-73135）、2026 年 1 月 16 日前遗留附件跨仓库越权下载（CVE-2026-78433）、仅具 Wiki 权限成员借 markup 端点泄露同仓库 PR 标题（CVE-2026-71301）以及非所有者仓库管理员绕过 `RepoAdminChangeTeamAccess=false` 关联组织团队（CVE-2026-60010）。
- **令牌作用域与本地提权防护**：修复 `public-only` 令牌借比较端点读取私有源仓库提交与差异（CVE-2026-70406）、`GET /api/v1/orgs` 缺少 `read:organization` 检查（CVE-2026-70407）、工作流徽章端点绕过令牌作用域（CVE-2026-73126）以及仓库迁移/组织建库端点令牌作用域绕过（CVE-2026-70400、CVE-2026-70396）；收紧服务端 Git 钩子目录与脚本权限，修复宽松 umask 下本地提权（CVE-2026-70402）。
- **资源耗尽（DoS）防护**：限制 Swift 软件包清单条目与总大小（CVE-2026-63021）、为 Alpine `.apk` 解析引入限长读取器（CVE-2026-62925）、为 Maven 校验和上传增加读取与配额上限（CVE-2026-73273）、取消无超时的 GitLab 版本探测（CVE-2026-60021）、限制 OneDev 版本响应读取大小（CVE-2026-60018）以及限制 `gitignores` 模板选择数量（CVE-2026-73130）；Issue 搜索不再将全部公开仓库枚举至索引器筛选条件。
- **Actions、软件包与常规修复**：恢复步骤级 `continue-on-error` 表达式支持，统一解析跨作业 YAML 锚点和别名，按真实作业标识分组矩阵并修复末步跳过时的完成日志；保留 Swift SemVer 预发布标识，不再误用 SSH 实例密钥验证 OpenPGP 签名，修正 Bleve 索引器词元过滤器、PR 合并状态同步、有限可见性组织单元读权限、`login_name` 可选参数及仪表盘分页。
