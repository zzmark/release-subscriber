---
title: Metabase 64.8 更新总结
description: Metabase 开源版和商业版 64.8 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="64.8"
  date="2026-11-18"
  release-label="LTS"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.64.8"
/>

## 概览

Metabase 64.8 是面向开源版（`v0.64.8.x`）与商业版（`v1.64.8.x`）的安全与驱动兼容性补丁版本，包含 `CVE-2026-114938` 缓解措施以及支持 MongoDB 9.0 的驱动升级，无破坏性变更。 [官网 Changelog](https://www.metabase.com/changelog/64#metabase-648)

## New Feature

- **MongoDB 9.0 兼容支持（OSS & Pro/Enterprise）**：将 MongoDB Java 驱动升级至 5.12 或更高版本，以完整兼容 MongoDB 9.0 (#87472)。

## Bugfix / Security

- **安全漏洞缓解（OSS & Pro/Enterprise）**：加入针对 `CVE-2026-114938` 的缓解措施 (#87462)。
