---
title: Gitea 28.4.0 更新总结
description: Gitea 28.4.0 的中文更新总结、原始 Changelog、简体中文翻译与官方发布博客译文。
---

<ReleaseCard
  software="Gitea"
  version="28.4.0"
  date="2026-11-15"
  repository-url="https://github.com/go-gitea/gitea"
  docs-url="https://docs.gitea.com/"
  release-url="https://github.com/go-gitea/gitea/releases/tag/v28.4.0"
  release-blog-url="https://blog.gitea.com/release-of-28.4.0/"
  release-blog-zh-url="./blog.zh"
/>

## 概览

Gitea 28.4.0 是 28 系列的第四个维护版本，集中修复 21 个安全漏洞，涵盖自动初始化仓库时的远程代码执行（CVE-2026-125423）、仓库搜索泄露密码哈希与邮箱（CVE-2026-123006）、Issue 悬停弹窗存储型 XSS（CVE-2026-120729）以及 Go 1.27.4 HTTP/1 服务器崩溃（CVE-2026-97054）。本版同时改进 WebSocket 客户端同步，并修复 Actions、Issue、PR、仓库、软件包与审计日志问题。官方强烈建议尽快升级；完整漏洞条件与致谢见本版官方发布博客的中文译文。

## Bugfix / Security

- **自动初始化远程代码执行与密码哈希泄露**：新仓库自动初始化改为在全新目录构建初始提交，初始化完成前不再接受推送，阻断通过符号链接覆盖服务器端 Git 钩子执行命令的漏洞（CVE-2026-125423）；收窄 `GET /repo/search` 返回的提交状态对象，仅返回状态值与目标 URL，修复自 28.0.0 起泄露仓库所有者密码哈希、盐值与邮箱的问题（CVE-2026-123006）。
- **XSS、附件越权删除与分支保护绕过**：根据解析后的链接构造 Issue 悬停弹窗请求，防止攻击者诱导悬停触发存储型 XSS（CVE-2026-120729）；编辑 Release 删除附件时校验归属，防止按已知 UUID 删除其他仓库附件（CVE-2026-123065）；使用 NUL 分隔输出受影响文件列表，修复含特殊字符的文件名绕过分支保护“受保护文件模式”（包括工作流目录）的问题（CVE-2026-123638）。
- **工作流劫持与认证暴力破解防护**：仓库转移时清除所有者级限定作用域工作流来源注册，防止新所有者借用原所有者的 Actions 密钥和令牌（CVE-2026-118535）；按账户限制 TOTP 失败次数（连续失败 5 次后拒绝验证 15 分钟），覆盖登录、重置密码与 `X-Gitea-OTP` Basic 认证（CVE-2026-123002）。
- **信息泄露与越权读取修复**：校验评审评论回复中的评审 ID 归属，防止跨 PR 泄露私有仓库差异上下文（CVE-2026-126338）；网页编辑器从原仓库向派生仓库复制分支前重新校验读取权限（CVE-2026-123009）；在仓库 Issue 搜索与里程碑页面校验 Issue/PR 单元权限（CVE-2026-129525）；对非组织成员隐藏组织角色与权限（CVE-2026-125617）；API 创建的草稿 PR 评审不再提前进入时间线、通知与订阅源（CVE-2026-127958）；启用 `REQUIRE_SIGNIN_VIEW = true` 时禁止未认证客户端下载 Git LFS 对象（CVE-2026-120725）。
- **权限绕过、拒绝服务与供应链修复**：修复移除团队评审请求时负 ID 误匹配内置 Actions 用户导致批准数绕过（CVE-2026-128365）；禁止迁移、派生或模板生成仓库尚未就绪前通过 HTTP 推送（CVE-2026-129337）；阻止已失写权限的上传者删除 Release 资产（CVE-2026-129341）；容器 blob 因超出配额被拒绝时不再误删其他软件包共用的存储 blob（CVE-2026-120991）；AGit 推送 `refs/for/...` 校验 PR 权限（CVE-2026-123642）；OAuth2/OIDC 令牌端点校验被停用或禁登账户状态（CVE-2026-128359）；并随本版披露已在 28.3.0 修复的 RubyGems 紧凑索引换行注入（CVE-2026-118389）。
- **Go 运行时与依赖安全更新**：发布二进制升级至 Go 1.27.4，修复请求超出 `MaxBytesReader` 限制时的 `net/http` HTTP/1 服务器崩溃问题（CVE-2026-97054）；将 `github.com/andybalholm/brotli` 更新至 v1.2.7，并升级 Docker 镜像中的 Alpine 基础软件包。
- **Actions、仓库与常规问题修复**：改进 WebSocket 客户端同步并修复下拉菜单 ARIA 补丁的内存泄漏；Actions API 支持仓库管理员权限，作业 `if:` 条件纳入同轮已完成的依赖作业；消除语言统计与 Issue 通知并发死锁，防止 `post-receive` 钩子乱序执行回退分支，`git push` 返回前标记仓库为非空，更换拉取镜像主机时不再复用原凭据；按登录用户身份锁定/解锁 Issue、禁止重命名 Owners 团队、接受 OCI 1.1 容器镜像名、补记缺失审计事件，并升级 `levelqueue` 至 v0.5.1、`clippie` 至 4.3.1。
