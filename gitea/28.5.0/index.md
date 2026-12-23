---
title: Gitea 28.5.0 更新总结
description: Gitea 28.5.0 的中文更新总结、原始 Changelog、简体中文翻译与官方发布博客译文。
---

<ReleaseCard
  software="Gitea"
  version="28.5.0"
  date="2026-12-17"
  repository-url="https://github.com/go-gitea/gitea"
  docs-url="https://docs.gitea.com/"
  release-url="https://github.com/go-gitea/gitea/releases/tag/v28.5.0"
  release-blog-url="https://blog.gitea.com/release-of-28.5.0/"
  release-blog-zh-url="./blog.zh"
/>

## 概览

Gitea 28.5.0 是 28 系列的第五个维护版本，集中修复 22 项 Gitea 安全漏洞与 6 项 Go 1.27.5 运行时漏洞，涵盖无主机名迁移或镜像地址引发的任意 Git 钩子覆盖命令执行（CVE-2026-72504）与私有仓库窃取（CVE-2026-21390）、Terraform 状态凭据未授权下载（CVE-2026-78035）、被屏蔽用户协作者权限残留（CVE-2026-154985）以及多项资源耗尽型拒绝服务（DoS）与权限校验绕过问题。本版同时优化了提交状态摘要查询性能，并修复 PR、Issue、软件包、API 与 Webhook 问题。官方强烈建议尽快升级；完整漏洞条件与致谢见本版官方发布博客的中文译文。

## Performance

- 避免提交状态摘要查询触发全表扫描，降低相关页面与接口的数据库开销。

## Bugfix / Security

- **无主机名地址远程代码执行与本地路径探测**：拒绝缺少主机名的迁移和镜像地址（如 `http:/path`）并忽略相对本地路径的 LFS 端点，防止普通用户通过迁移复制他人私有仓库（CVE-2026-21390），并阻断推送镜像 LFS 同步沿符号链接覆盖 Git 钩子以 Gitea 系统用户身份执行命令（CVE-2026-72504）；迁移与拉取镜像设置改为先校验本地导入权限再解析或探测 LFS 路径存在性，防止探测私有仓库路径（CVE-2026-154986）。
- **Terraform 状态、软件包与被屏蔽用户权限修复**：Terraform 状态后端不再仅凭所有者可见性放行读取，改为要求实际软件包访问权限并排除 `public-only` 令牌，防止未登录下载公开用户和组织的含凭据状态（CVE-2026-78035）；屏蔽用户时移除全部协作者关系及私有仓库的标星与关注，修复隔页跳过导致协作超过 25 个仓库时权限残留的问题（CVE-2026-154985）；`/api/v1/packages/{owner}/{type}/{name}` 先鉴权再查询包存在性，消除 403/404 枚举差异（CVE-2026-155485）；系统用户（含保留名 `gitea-actions`）不再拥有软件包，阻止 Actions 作业令牌存放不可删除的软件包及跨作业替换读取（CVE-2026-154316）。
- **资源耗尽与拒绝服务（DoS）防护**：Actions 运行列表局部刷新每次最多处理一页不重复运行记录（CVE-2026-154311），作业视图单次请求每步日志最多提供一次（CVE-2026-152618）；拒绝超过 16 个 `dist-tags` 的 npm 发布（CVE-2026-154288），将 npm 软件包页面 README 上限设为 1 MiB 并忽略过长 `repository.directory`（CVE-2026-151447）；拒绝在内存中重复拼接目标框架字符串的恶意 NuGet 包并限制已存包依赖字符串长度（CVE-2026-150502）；将 Markdown 脚注解析改为线性时间复杂度（CVE-2026-120728）；单篇 Markdown 文档最多展开 20 个永久链接代码预览并限制源码与输出大小（CVE-2026-142019）；限制文件列表中的提交标题、正文与附注显示大小（CVE-2026-154208）；文件渲染端点对常规文件及 LFS 文件均强制执行 `MAX_DISPLAY_FILE_SIZE`（CVE-2026-149192）；使用仅读取首个 `control.tar` 成员的仓库内置读取器替换 `blakesmith/ar` 解析 Debian 软件包（CVE-2026-152179）。
- **认证、分支保护与提交签名安全**：TOTP 一次性检查与校验前均去除首尾空白字符，防止在已知密码时加空格重放已用验证码登录（CVE-2026-155477）；`PATCH /api/v1/user/settings` 遵循 `USER_DISABLED_FEATURES` 与 `EXTERNAL_USER_DISABLE_FEATURES` 中的 `change_full_name` 限制，受限时返回 403（CVE-2026-154261）；软件包注册表校验账户停用与禁登状态并拒绝已停用账户返回 401（CVE-2026-154282）；启用“驳回/忽略过期批准”时，只要推送改变 PR 实际应用到目标分支的内容（含回退目标分支变更或删减文件）或比对出错即令旧批准失效（CVE-2026-154305）；在 `Collaborator` 与 `Collaborator+Committer` 信任模型下对 SSH 签名提交执行协作者校验（CVE-2026-154332）。
- **Go 1.27.5 运行时安全更新**：发布二进制文件升级至 Go 1.27.5，修复 `net/http` 主机名、媒体类型与 trailer 处理以及 `mime/multipart`、`encoding/json` 中的过高 CPU 与内存消耗，并修复经由 HTTPS 代理发送的 HTTPS 请求未加密到达该代理的漏洞（CVE-2026-97044、CVE-2026-97047、CVE-2026-97048、CVE-2026-97049、CVE-2026-97050、CVE-2026-97053）。
- **PR、Issue、API 与 Webhook 修复**：PR 同步完成前不标记为可合并，`git merge-tree` 使用所有合并基检查冲突，不再不必要地重复请求代码所有者；修复向要求签名提交的分支推送未签名提交或向受保护文件模式空仓首次推送时返回 500 错误；禁止 Issue 依赖自身，修复评论列表加载旧里程碑、活动订阅源记录已驳回 PR 评审及重建分支/标签后的提交计数；API 编辑 PR 标签发送通知、PR 列表补全 `merged_by` 与 `requested_reviewers_teams`、管理员建组织保留邮箱与团队访问设置；聊天 Webhook 描述已删除 Issue/PR，MS Teams 消息展示 Issue 编号。
- **软件包、镜像与常规修复**：Maven 超出布局下载与删除不存在容器 blob 返回 404，Arch 文件索引包含链接与目录；迁移等待 GitHub 速率限制恢复并容错处理补丁下载失败，删除引用时同步推送镜像；Glob 将转义字符及字符类前导 `^` 视为字面量，`FormStrings` 正确解析表单，拒绝溢出 `int64` 的时间预估；应用补丁重定向至分支，修复子目录大 CSV“查看原始文件” 404 并在渲染端点解析 LFS 文件；推送标签查询分块以遵守数据库参数限制，抓取 URL 不再跟随重定向；创建/更新认证源保存“跳过本地 2FA”选项，支持验证 OpenPGP v6 提交签名，防止标记后处理 panic 致服务崩溃，并移除 `GetFuncInfo` 中的非同步写入。
