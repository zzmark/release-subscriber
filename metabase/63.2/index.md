---
title: Metabase 63.2 更新总结
description: Metabase 开源版和商业版 63.2 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="63.2"
  date="2026-07-29"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.63.2"
/>

## 概览

Metabase 63.2 是 63.x 系列的维护补丁版本，涵盖开源版（`v0.63.2.x`）与商业版（`v1.63.2.x`），修复模块化嵌入集合浏览组件、色阶条件格式与升级提示问题，无破坏性变更。 [官网 Changelog](https://www.metabase.com/changelog/63#metabase-632)

## Bugfix / Security

- **嵌入式分析（Pro/Enterprise）**：修复模块化嵌入中 `CollectionBrowser` 错误显示仪表板问题的情况 (#77905)。
- **可视化与界面（OSS & Pro/Enterprise）**：修复配置自定义最小值与最大值时，色阶条件格式未对超范围值采用端点颜色的问题 (#77957)，并修复升级促销提示显示不当的问题 (#77822)。
