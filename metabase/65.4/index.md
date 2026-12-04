---
title: Metabase 65.4 更新总结
description: Metabase 开源版和商业版 65.4 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="65.4"
  date="2026-11-13"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.65.4"
/>

## 概览

65.4 改进远程同步配置，修复跨语言导入 Library 的错误，并缩短 Metabot 回复的显示等待时间。 [官网 Changelog](https://www.metabase.com/changelog/65#metabase-654)

## New Feature

- 管理员配置远程同步时可使用更新后的流程。安全中心可在公告中指定补丁版本。
- 仅在恰好有一个已启用数据库时自动选择数据库；为新添加的数据库给“所有租户用户”组授予最低访问权限。

## Bugfix / Security

- 修复导入用其他语言导出的 Library 集合时失败的问题。
- 修复 Metabot 回复长时间未显示的问题。现在可按 `r` 取消执行中的查询。
