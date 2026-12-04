---
title: Gitea 28.3.0 更新总结
description: Gitea 28.3.0 的中文更新总结、原始 Changelog、简体中文翻译与官方发布博客译文。
---

<ReleaseCard
  software="Gitea"
  version="28.3.0"
  date="2026-11-01"
  repository-url="https://github.com/go-gitea/gitea"
  docs-url="https://docs.gitea.com/"
  release-url="https://github.com/go-gitea/gitea/releases/tag/v28.3.0"
  release-blog-url="https://blog.gitea.com/release-of-28.3.0/"
  release-blog-zh-url="./blog.zh"
/>

## 概览

Gitea 28.3.0 是 28 系列的第三个维护版本，集中修复 21 个涉及令牌作用域、账户关联、Actions 工作流及私有资源访问的安全漏洞，并提升 Issue、PR 和 Actions 队列的性能。官方强烈建议尽快升级；完整漏洞条件和致谢见本版官方发布博客的中文译文。

## New Feature

- webhook 通知包含 Release 资产信息；项目里程碑可按关联 Issue 筛选。

## Performance

- 缓存成功的 Runner 令牌验证结果；移除导致 SQLite 在管理员作业队列等页面读取几乎所有作业行的不必要索引。
- 加快 Issue 与 PR 仪表盘及仓库列表，修复相关表索引；加载所有提交状态时仅加载一次仓库。

## Bugfix / Security

- 收紧 `public-only` 令牌在管理员 API（CVE-2026-117635）、组织仓库删除/创建（CVE-2026-119441、CVE-2026-118395）、组织 Runner 注册令牌（CVE-2026-116289）、OCI blob 挂载（CVE-2026-117685）、OIDC userinfo（CVE-2026-118394）、资料页/订阅源/有限可见性用户（CVE-2026-119625、CVE-2026-119627、CVE-2026-117646）及贡献热力图（CVE-2026-114199）上的权限，防止私有资源和组织 Runner 作业密钥泄露。
- 启用 `ACCOUNT_LINKING = auto` 且开放注册时，仅自动关联外部身份所指向的账户，修复通过关联表单访问其他现有账户的问题（CVE-2026-120263）。
- 评审触发的工作流在 PR head 提交上运行，防止利用评审 `commit_id` 选择攻击者提交并使用仓库密钥执行工作流（CVE-2026-118386）；禁用 Actions 的仓库不再向 Runner 分配作业。
- 阻止 Actions 系统用户令牌列举实例的私有仓库（CVE-2026-112887）或向系统账户添加邮件地址、GPG 密钥（CVE-2026-116474，影响仅限于显示的签名状态）。
- 修复 v1 制品上传头造成的存储型 XSS（CVE-2026-113429）、Issue 依赖及项目看板泄露私有 Issue/PR（CVE-2026-117649、CVE-2026-119533），以及已归档仓库仍可被修改的问题（CVE-2026-116296、CVE-2026-118504）；限制制品保留期限和 Helm chart 解压数据量（CVE-2026-117677）。
- 发布二进制使用 Go 1.27.3，停止信任一组存在安全隐患的中间证书，影响 OAuth2、webhook、镜像和迁移等对外连接的证书检查（CVE-2026-111943）；`golang.org/x/net` 更新至 v0.62.0，包含安全修复。
- 修复评审与评论同步、重命名文件差异、里程碑日期、标签和 API 权限检查，以及 GitHub/OneDev 迁移、贡献者统计、软件包元数据和多项界面问题。
