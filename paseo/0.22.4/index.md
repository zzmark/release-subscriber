---
title: Paseo 0.22.4 更新总结
description: Paseo 0.22.4 的中文更新总结、原始 Changelog 与简体中文翻译。
---

<ReleaseCard
  software="Paseo"
  version="0.22.4"
  date="2026-12-23"
  repository-url="https://github.com/getpaseo/paseo"
  docs-url="https://paseo.sh/"
  release-url="https://github.com/getpaseo/paseo/releases/tag/v0.22.4"
/>

## 概览

Paseo 0.22.4 在支持推送的 iOS 与非 F-Droid Android 端加入可选**隐藏通知预览**隐私开关，将官方 Docker 基础镜像从 Debian 12（`node:22-bookworm-slim`）升级至 Debian 13（`node:22-trixie-slim`），并围绕未验证 PR 分支脚本隔离、`textconv` 禁用、插件端口脚本钩子约束以及 Git 分支/标签解析、中继帧重放与 CLI 相对路径处理落地了 38 项修复。若基于官方镜像构建使用 `apt-get` 的子镜像，请留意底包已切换至 Debian 13（含 Git 2.47.3）。

## New Feature

- **隐藏通知预览**：在支持推送的 iOS 和非 F-Droid Android 构建版本的**设置 → 通知**中新增可选开关，开启后通过 Expo、APNs 和 FCM 推送的通知载荷不再包含消息文本、命令、路径及插件详情。
- **Docker 基础镜像升级**：基础镜像由 `node:22-bookworm-slim`（Debian 12）切换为 `node:22-trixie-slim`（Debian 13），下游子镜像通过 `apt-get` 可直接安装 Debian 13 软件包（如 Git 2.47.3）。

## Bugfix / Security

- **执行边界与信任隔离**：阻止无法验证为基准仓库活跃分支的变更请求（如 Gitea、Forgejo 或 Codeberg 的 pull-ref head）自动执行工作区初始化、脚本和清理；禁用未提交、基准与提交差异中的仓库 `textconv` 驱动，桌面端开发 worktree 检查补齐 `core.fsmonitor=false` 与 `safe.bareRepository=explicit`，被包装 Claude 会话在包装内执行 `--version`；`servicePorts.portScript` 改经插件 `command.run.before` 钩子（携带 `purpose: "port"`）以支持插件拦截或拒绝。
- **Git 与工作区配置修复**：消除分支与同名标签在合并、推送、PR 创建、分支更新及提交历史中的歧义冲突；修复 `diff.relative=true` 路径截断、带 `#` 或非 ASCII 分支名被拒、带 UTF-8 BOM 的 `paseo.json` 解析失败、`paseo.json` 延迟创建时监听失效、2 秒竞争写入窗口的缓存误失效，以及旧版 GitLab `references: null` 报错。
- **界面、语音与提供方修复**：修复宽原生弹窗动效、侧栏随界面字号自适应高度、标签拖入 HTML 预览卡死、中日韩标点分隔的行内代码换行溢出、语音停顿与停止循环音，以及 Claude 网关前缀模型缺少 `xhigh`、OpenCode 步骤用量与模式同步、Muse Unicode 行分隔符（U+2028/U+2029）报错、Copilot Free 用量统计、对话回退后子 Agent 与排队消息状态异常。
- **中继、MCP 与 CLI 修复**：修复客户端追赶重放（catch-up replay）与中继帧刷新丢帧乱序、中继预打开队列超 200 条静默丢帧改为拒绝发送、跨主机 MCP 创建调用断线挂起、MCP 与本地 CLI（`schedule`、`terminal`）相对 `--cwd` 路径及 `~` 解析偏差、POSIX `--cwd` 反斜杠误匹配同级目录，以及 `paseo stop`/`delete` 冲突参数校验与原生 Windows 主机图标机箱识别。
