---
title: Gitea 28.0.0 更新总结
description: Gitea 28.0.0 的中文更新总结、原始 Changelog、简体中文翻译与官方发布博客译文。
---

<ReleaseCard
  software="Gitea"
  version="28.0.0"
  date="2026-09-29"
  repository-url="https://github.com/go-gitea/gitea"
  docs-url="https://docs.gitea.com/"
  release-url="https://github.com/go-gitea/gitea/releases/tag/v28.0.0"
  release-blog-url="https://blog.gitea.com/release-of-28.0.0/"
  release-blog-zh-url="./blog.zh"
/>

## 概览

Gitea 自本版移除版本号中的历史 `1.` 前缀，在 1.27.x 之后直接进入 **28.0.0**。本版带来审计日志、专用机器人账户、仓库级 HTTPS 部署令牌、管理员用户模拟、CODEOWNERS 审批保护和多项 Actions 能力，同时包含内部 Git 网络代理、Actions 运行自动过期、最低 Git 2.25 要求等破坏性变更，并修复 20 个安全漏洞。升级前请仔细核对出站规则、运行保留天数与反向代理 WebSocket 配置；完整漏洞详情与致谢见本版官方发布博客的中文译文。

## Breaking Change

- **Git 网络内部代理与出站策略重构**：迁移、镜像等 Git 网络操作统一经内部代理在连接时校验出站策略；移除 `external` 预设，严格模式下未指定端口仅允许 80/443；默认 `lax` 模式下 `[security] ALLOWED_HOST_LIST` 不再限制公开主机；`[migrations] ALLOWED_DOMAINS`/`BLOCKED_DOMAINS`/`ALLOW_LOCALNETWORKS` 弃用，改用 `ALLOWED_HOST_LIST`/`BLOCKED_HOST_LIST`（无效阻止列表将阻止启动）。
- **Actions 运行历史默认过期**：已完成的 Actions 运行及其作业、日志与制品默认在 400 天后由 `cleanup_action_runs` 自动删除；如需永久保留，须在升级前设置 `[actions] RUN_RETENTION_DAYS = 0`。
- **最低依赖与构建包调整**：最低 Git 版本提升至 **2.25.0**；停止发布 32 位 x86、`gogit` 二进制与 armhf Snap，且下载文件名去除操作系统版本后缀。
- **注册与域名配置变更**：自助注册默认关闭（需显式设置 `[service] DISABLE_REGISTRATION = false` 才开启）；不再读取 `[server] DOMAIN`，实例域名统一取自 `ROOT_URL`。
- **实时通知改用 WebSocket**：通知计数、秒表与登出事件由 SSE 切换至 `/-/ws` WebSocket，反向代理须转发升级请求头，多进程部署须配置 `[websocket] PUBSUB_TYPE = redis`；移除 `[ui.notification] EVENT_SOURCE_UPDATE_TIME`。
- **Actions 求值与权限收紧**：作业级 `if:` 改为在矩阵展开前求值且仅可访问 `github`/`gitea`/`needs`/`vars`/`inputs`；启用矩阵 `fail-fast`；公开仓库工作流禁止调用私有仓库可复用工作流，嵌套工作流不再突破调用方令牌权限。

## New Feature

- **管理与审计**：新增审计日志（默认关闭，可按数据库输出并导出 JSONL）、专用机器人账户（支持 UI/API/CLI 创建与转换）、管理员用户模拟会话横幅以及共享 `[redis]` 连接配置。
- **代码与协作**：新增仓库级 HTTPS 部署令牌（支持原位重新生成，个人访问令牌同样支持）、CODEOWNERS 待审阻止合并分支保护、PR 差异搜索与扩展名筛选、仓库页头快速切换器、细分仓库关注选项、模板 `.gitea/template` `[exclude]` 排除规则、通过关闭引用关闭 PR、同时启用内外 Issue 跟踪器以及 REUSE 许可证检测。
- **Actions 与 API/软件包**：新增构建队列视图、运行列表自适应自动刷新、浏览器内制品预览、动态矩阵、`strategy.max-parallel`、`self:` 与 `$/` 引用语法；新增项目看板 API、工作流运行与强制取消 API；npm 注册表支持 `npm deprecate` 与单版本 API，支持 Helm 来源证明文件上传与管理员全量软件包列表 API。

## Performance

- 引用解析改为仅扫描引用前的关键词窗口，消除平方级扫描开销（同时修复 CVE-2026-95112）。
- 前端启用 Vite 模块预加载；行内差异高亮使用缓存加速；`FindEmojiSubmatchIndex` 改用基于切片的 Trie 优化，表情符号数据改为延迟加载。

## Bugfix / Security

- **出站代理与 SSRF 防护**：通过内部代理在连接时强制检查目标地址，修复仓库迁移 DNS 重绑定（CVE-2026-70357）、`ALLOWED_DOMAINS` 跳过 IP 校验（CVE-2026-101027）、多答案 DNS 绕过（CVE-2026-101029）、推送镜像连接绕过（CVE-2026-89430）、`ALLOWED_DOMAINS` 放行本地/保留地址（CVE-2026-96400）及 Git HTTP 重定向绕过（CVE-2026-104636）。
- **认证、SSH、安装程序与 XSS 修复**：内置 SSH 服务器改按公钥指纹查询，修复 SQL `LIKE` 大小写变体冒充其他账户（CVE-2026-103059）；容器注册表 blob 统一以 `application/octet-stream` 提供并限制清单类型，修复存储型 XSS（CVE-2026-103667）；推送时拒绝重复条目 Git tree 以防向评审隐藏恶意代码（CVE-2026-95106）；修复对现有数据库重跑安装程序时免密签发管理员会话（CVE-2026-96404）。
- **派生仓库 PR 工作流审批与 DoS 防护**：修复取消重跑（CVE-2026-104632）、批准恢复已取消作业（CVE-2026-104626）、未批准运行取消共享 `concurrency` 组（CVE-2026-103670）以及仅检查触发者未检查 PR 作者（CVE-2026-94205）等审批门禁漏洞；展开前拒绝超过 256 组组合的静态 `strategy.matrix` 以防内存耗尽（CVE-2026-96580）。
- **权限边界与稳定性修复**：为部署凭据引入独立身份，修复部署密钥推送以仓库所有者身份运行钩子绕过受保护标签（CVE-2026-79960）；修复 API 降低团队权限后保留单元权限（CVE-2026-103504）以及拒绝/取消仓库转移后未收回临时读权限（CVE-2026-96589）；修复交替捕获组外部跟踪器模式导致崩溃（CVE-2026-96399）与引用解析平方级 DoS（CVE-2026-95112）；强制校验团队访问、删除与软件包解绑的仓库级授权。
- **依赖安全更新与常规修复**：更新 `golang.org/x/crypto`（修复 SSH 拒绝服务）、`golang.org/x/image` v0.45.0、`golang.org/x/mod` v0.40.0、`mermaid` v11.16.1、`kin-openapi` v0.144.0、`js-yaml` v5.2.2 与 `google.golang.org/grpc` v1.82.1；同步修复 Bleve 索引路径与偏移、HTTP `ReadHeaderTimeout`、bundle 临时文件占用及多项 Git/Actions/UI 问题。
