---
title: Metabase 61.5 更新总结
description: Metabase 开源版和商业版 61.5 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="61.5"
  date="2026-06-17"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.61.5"
/>

## 概览

Metabase 61.5 带来两项 CPU 性能优化，移植了反向代理场景下的 MCP 规范 URL 与 OAuth 发现支持并完善保存位置提示，同时修复仅配置 OIDC 时无法禁用密码登录及原生 SQL 编辑器搜索范围偏差问题。 [官网 Changelog](https://www.metabase.com/changelog/61#metabase-615)

## New Feature

- **MCP 服务发现与保存位置提示（OSS / Pro / Enterprise）**：将 MCP 规范 URL 与 OAuth 代理发现支持移植至 v61 (#75494)，并明确报告 MCP 保存问题的目标集合（默认保存至个人集合，#75491）。
- **指标权限状态提示（OSS / Pro / Enterprise）**：在用户无权访问的指标页面中展示更清晰的权限状态提示 (#75068)。

## Performance

- **CPU 性能优化（OSS / Pro / Enterprise）**：合入两项 CPU 性能改进，降低服务端计算开销 (#75553、#75533)。

## Bugfix / Security

- **OIDC 登录策略修复（Pro/Enterprise）**：修复仅将 OIDC 用作 SSO 提供程序时无法禁用密码登录的问题 (#75252)。
- **原生 SQL 编辑器搜索修复（OSS / Pro / Enterprise）**：修复原生 SQL 编辑器执行搜索时忽略当前所选数据库的问题 (#75757)。
