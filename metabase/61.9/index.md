---
title: Metabase 61.9 更新总结
description: Metabase 开源版和商业版 61.9 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="61.9"
  date="2026-07-28"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.61.9"
/>

## 概览

Metabase 61.9 优化了行和列安全设置导航、用户属性录入与目标数据库错误提示，并修复高级行级安全（RLS）规则场景下的字段重映射故障。 [官网 Changelog](https://www.metabase.com/changelog/61#metabase-619)

## New Feature

- **行列安全与用户属性交互改进（Pro/Enterprise）**：支持从行和列安全设置直接浏览对应的已保存问题 (#77614)，并在添加用户属性时自动聚焦新的键输入框 (#77715)。
- **目标数据库错误提示改进（OSS / Pro / Enterprise）**：将更清晰的目标数据库错误信息移植至 61 分支 (#77893)。

## Bugfix / Security

- **高级行级安全重映射修复（Pro/Enterprise）**：修复高级行级安全（RLS）规则引用仅选择部分字段的问题时，字段重映射失效的问题 (#78187)。
