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

本版改进行列安全设置导航和用户属性录入，修复高级行级安全规则下的字段重映射问题。 [官网 Changelog](https://www.metabase.com/changelog/61#metabase-619)

## New Feature

- 可从行和列安全设置直接打开对应的已保存问题。

## Bugfix / Security

- 修复高级行级安全规则引用仅选择部分字段的问题时，字段重映射失效的情况。
