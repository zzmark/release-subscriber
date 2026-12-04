---
title: Gitea 1.27.0 更新总结
description: Gitea 1.27.0 的中文更新总结、原始 Changelog、简体中文翻译与官方发布博客译文。
---

<ReleaseCard
  software="Gitea"
  version="1.27.0"
  date="2026-07-13"
  repository-url="https://github.com/go-gitea/gitea"
  docs-url="https://docs.gitea.com/"
  release-url="https://github.com/go-gitea/gitea/releases/tag/v1.27.0"
  release-blog-url="https://blog.gitea.com/release-of-1.27.0/"
  release-blog-zh-url="./blog.zh"
/>

## 概览

Gitea 1.27.0 扩展 Actions、项目协作、API、搜索后端和文档渲染能力，包含可复用工作流架构调整、CSP 脚本 nonce、最低 Git 2.13 要求等破坏性变更，并集中修复 **45 个安全漏洞**（涵盖 SSRF、LFI、令牌权限提升、分支保护绕过、跨仓库信息泄露与多类 DoS）。搭配 **Gitea Runner 2.0.0** 可启用作业摘要、`Cancelling` 过渡状态和 `continue-on-error` 聚合。官方强烈建议尽快升级；完整漏洞细节与致谢见本版官方发布博客的中文译文。

## Breaking Change

- **可复用工作流改为服务端解析**：通过 `uses:` 调用的可复用工作流由 Gitea 端展开为独立作业与任务，不再内联到“Set up job”；不再支持通过 URL 引用的外部可复用工作流（`uses: https://...`），需克隆到本地实例引用。
- **CSP 脚本 nonce 与安全响应头**：Content-Security-Policy 启用逐请求脚本 nonce，自定义模板、主题或嵌入中的行内 `<script>` 须携带 nonce；所有响应默认附带 `X-Content-Type-Options: nosniff`（可通过 `[security] X_CONTENT_TYPE_OPTIONS = unset` 调整）。
- **最低依赖提升**：最低 Git 版本要求提高至 **2.13**；此外官方博客标注了发布制品签名迁移说明，同周期内又通过 #38251 恢复 GPG 签名，验证流水线升级前请核对发行校验方式。

## New Feature

- **Gitea Actions**：新增所有者级和全局范围工作流、作业摘要（`GITHUB_STEP_SUMMARY`）、作业级 `jobs.<job_id>.continue-on-error`、取消运行时的 post/cleanup 步骤与 `Cancelling` 状态、工作流状态徽章弹窗、浏览器标签页图标运行状态、已从默认分支移除的历史工作流列表，以及管理界面批量管理 Runner。
- **代码、协作与组织**：新增 Jupyter Notebook（`.ipynb`）渲染、MathML 核心元素支持、单个 Issue/PR 归属多个项目及侧边栏列选择器、堆叠头像、文件提交历史“跟随重命名”、团队可见性、组织成员搜索框、用户与组织独立的仓库创建数量限制，以及分支保护绕过允许名单。
- **API、搜索与集成**：新增 `/openapi.v1.json` OpenAPI 3.0 规范、令牌自省与自删除端点、受理人 API、指定工作流运行列表 API、分支服务端 `q` 筛选、原始 diff/patch 比较端点与引用后缀支持；以 REST 客户端替代 `olivere/elastic` 并新增 **OpenSearch** 支持；支持 OAuth2 自定义 URI 方案、AWS Cognito 提供程序、自动生成额外 SSH 主机密钥及 Telegram Bot API 10.1 富消息 Webhook。

## Performance

- 对 Runner 心跳写入去抖并限制任务领取频率，在 Actions 运行、作业和任务 API 端点批量加载关联数据。
- 尽可能按仓库范围索引排序 `action_run` 查询，为 Action `c_u` 索引增加 `created_unix` 以加快仪表盘动态，并修复多项性能回归。

## Bugfix / Security

- **SSRF、本地文件包含与迁移安全**：修复迁移资源下载绕过主机匹配器读取内网与云元数据（CVE-2026-59765）、迁移恢复 `file://` 本地文件包含（CVE-2026-58420）、拉取镜像同步禁用 HTTP 重定向（CVE-2026-57894）、仓库迁移/镜像多处 SSRF 与 DNS 重绑定/多答案 DNS 绕过（CVE-2026-58314、CVE-2026-58441、CVE-2026-58442、CVE-2026-58508）、OAuth2 头像同步 OIDC `picture` 盲 SSRF（CVE-2026-23603）以及内部 API 客户端不再跳过 TLS 证书校验（CVE-2026-54481）。
- **提权、认证与分支保护绕过**：修复 API 访问令牌权限范围升级（CVE-2026-56654）、LFS 部署密钥提权（CVE-2026-58435）、不签发刷新令牌的 OAuth2 源重新激活被停用账户（CVE-2026-55987）、“记住我”令牌未正确失效导致会话复用（CVE-2026-56750）、更改 PR 目标分支后保留过期 `official` 批准绕过分支保护（CVE-2026-58439）、Git 推送选项篡改仓库可见性（CVE-2026-58437）、团队与仓库关联绕过 `RepoAdminChangeTeamAccess`（CVE-2026-58433）、移除 Issue 依赖跨仓库 IDOR（CVE-2026-58438）、邮箱管理 API 绕过凭据限制（CVE-2026-55986）以及协作者权限撤销后 Webhook 仍触发（CVE-2026-58440）。
- **令牌作用域与跨仓库信息泄露**：修复仅公开令牌修改私有 PR 头分支（CVE-2026-58443）及绕过组织、团队、仓库首页、RSS/Atom、OIDC userinfo 与有限可见性所有者限制（CVE-2026-58429、CVE-2026-58431、CVE-2026-58444、CVE-2026-50105、CVE-2026-55982、CVE-2026-56443）；修复 OAuth 令牌自省泄露其他客户端元数据（CVE-2026-58425）、派生仓库 PR Actions 通过协作所有者读取第三方私有库（CVE-2026-58416）、`/members` 与 `public_members` 泄露私有组织成员（CVE-2026-58427、CVE-2026-58417）、撤销访问权限或仓库转私后残留元数据与关注关系（CVE-2026-58434、CVE-2026-58510）、草稿发布附件访问/跨仓库附件重关联/网页发布附件白名单绕过（CVE-2026-58432、CVE-2026-57886、CVE-2026-58428）、组织 Actions API 跨仓库泄露（CVE-2026-57897）、`go-get` 探测私有仓库（CVE-2026-58507）、删除 Issue 标签跨仓库枚举（CVE-2026-58445）以及 API 明文返回 Webhook 授权请求头（CVE-2026-58511）。
- **拒绝服务（DoS）与额外安全加固**：修复 `Accept-Language` 平方级解析（CVE-2026-58436）、npm 软件包标签无上限请求体读取（CVE-2026-42931）、SSH 密钥解析器 DoS（CVE-2026-56657）、Debian 软件包上传平方级拼接（CVE-2026-56755）、Arch 软件包元数据资源放大（CVE-2026-59763）与 `AddTime` 空指针解引用（CVE-2026-55984）；加密 API 保存的 AWS 凭据、修复 Composer 软件包源权限与 `starred`/`times` 泄露，并更新 `go-git` v5.19.1、`golang.org/x/crypto` v0.52.0、`golang.org/x/image` v0.43.0、`esbuild` v0.28.1 与 `mermaid` v11.15.0 等安全依赖。
- **常规修复**：修复 Actions 并发任务状态、大型工作流调度、MSSQL 旧列迁移、CodeMirror 回归、Turnstile 代理验证、Go HTML 模板 URL 转义以及多项界面与数据库问题。
