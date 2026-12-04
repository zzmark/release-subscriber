---
title: Gitea 1.26.0 更新总结
description: Gitea 1.26.0 的中文更新总结、原始 Changelog、简体中文翻译与官方发布博客译文。
---

<ReleaseCard
  software="Gitea"
  version="1.26.0"
  date="2026-04-18"
  repository-url="https://github.com/go-gitea/gitea"
  docs-url="https://docs.gitea.com/"
  release-url="https://github.com/go-gitea/gitea/releases/tag/v1.26.0"
  release-blog-url="https://blog.gitea.com/release-of-1.26.0/"
  release-blog-zh-url="./blog.zh"
/>

## 概览

Gitea 1.26.0 完成前端构建从 Webpack 向 Vite、网页代码编辑器从 Monaco 向 CodeMirror 的迁移，增强 Actions 并发控制、工作流可视化与私有仓库引用能力，新增 Terraform 状态注册表、实例级维护模式、OpenAPI 渲染和自动发布说明，并修复 3 个安全漏洞。升级前请核对已移除的独立 `environment-to-ini` 工具与 `GET registration-token` API、Actions 并发行为、`CrossOriginProtection` 以及 `PUBLIC_URL_DETECTION` 默认值变化；完整安全公告与升级说明见本版官方发布博客的中文译文。

## Breaking Change

- **移除 `environment-to-ini` 工具**：独立 `environment-to-ini` 二进制已移除，改由 `gitea config edit-ini` 子命令维护 INI 配置（可用 `--config-keep-keys` 配合模板按需保留键）。
- **API 与安全机制调整**：移除 `GET registration-token` API，修正枚举、状态码和通知状态的 Swagger 注解（依赖 Swagger 生成客户端的工具须重新生成）；以 `CrossOriginProtection` 替代旧 CSRF Cookie（自定义反向代理、CORS 或 Cookie 配置须核对）。
- **Actions 并发控制生效**：支持 GitHub 风格 `concurrency` 语法，现有工作流中的并发组将开始排队或取消重叠运行。
- **默认配置与运行环境变更**：`PUBLIC_URL_DETECTION` 默认值改为 `auto`（反向代理与多主机名场景须核对 `[server]` URL 配置）；语言文件从 INI 迁移为 JSON，最低 Go 版本提升至 1.26.2，最低 Node.js 版本提升至 22.18.0。

## New Feature

- **前端工具链与编辑器重构**：前端构建从 **Webpack 迁移至 Vite**，浏览器内代码编辑器由 **Monaco 替换为 CodeMirror**。
- **Actions 增强**：支持私有仓库中的 Action 和可复用工作流、可配置的自动令牌权限、工作流依赖关系可视化与图表改版、失败作业重跑按钮、运行视图摘要、逐个禁用/暂停 Runner 以及非 ZIP 格式制品。
- **仓库、管理与注册表**：新增 Terraform 状态注册表、实例级全局信息横幅与维护模式、浏览器内 OpenAPI 规范渲染、用户徽章、`git archive --remote`（`archive-upload` RPC）与子路径归档下载、自动生成发布说明、文件和代码搜索快捷键，以及文件列表页“转到文件/删除目录”。

## Performance

- 为 SVG 图标增加渲染缓存，异步加载 `mentionValues` 与热力图数据，延迟加载部分 Vue 组件以减少全站首屏开销；个人资料活动页改用上一页/下一页分页。
- 重构 Git `cat-file` 批处理以支持 `--batch-command`，在可行时通过 `merge-tree` 加速合并冲突检测，`WorkflowDispatch` API 支持可选返回 `runid`。

## Bugfix / Security

- **安全漏洞修复**：修复 3D 文件查看器 glTF `extensionsRequired` 字段的存储型 XSS，引入 3D/OpenAPI iframe 沙箱渲染框架（CVE-2026-28737）；修复 API 派生流程缺少 `CanCreateOrgRepo` 检查导致的组织密钥外泄（CVE-2026-22555）；修复 `pre-receive` 钩子 `bufio.Scanner` 静默截断造成的分支保护绕过（CVE-2026-27780）；限制 `ListUnadoptedRepositories` 的 `PageSize` 防止无上限 API 响应。
- **常规问题修复**：修复 CODEOWNERS 绝对路径匹配与评审归属、`goccy` JSON 损坏、Matrix Webhook 编码、Swift 元数据解析、RPM 名称含 `package` 404 及容器注册表 Apple Container 认证；修复 Actions 并发检查、结构无效工作流报错、作业日志隐藏 matcher 与令牌删标签问题，以及强制推送提交显示、rebase 合并 GPG 签名、blame 单提交 panic 等仓库与界面缺陷。
