---
title: Metabase 65.6 更新总结
description: Metabase 开源版和商业版 65.6 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="65.6"
  date="2026-11-18"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.65.6"
/>

## 概览

Metabase 65.6（同时覆盖开源版 `v0.65.6.x` 与 Pro/Enterprise 商业版 `v1.65.6.x`）是一个聚焦安全缓解与驱动兼容性的维护版本，引入 CVE-2026-114938 缓解措施并将 MongoDB Java 驱动升级至 5.12+ 以完整兼容 MongoDB 9.0。[官网 Changelog](https://www.metabase.com/changelog/65#metabase-656)

## New Feature

- **MongoDB 9.0 兼容支持（OSS & Pro/Enterprise）**：将 MongoDB Java 驱动升级至 5.12 或更高版本，提供完整的 MongoDB 9.0 兼容性 (#87472)。

## Bugfix / Security

- **安全漏洞缓解（OSS & Pro/Enterprise）**：加入 **CVE-2026-114938** 缓解措施 (#87462)。
