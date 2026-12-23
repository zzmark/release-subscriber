---
title: Metabase 65.12 更新总结
description: Metabase 开源版和商业版 65.12 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="65.12"
  date="2026-12-22"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.65.12"
/>

## 概览

Metabase 65.12（开源版 `v0.65.12.x` 与 Pro/Enterprise 商业版 `v1.65.12.x`）是一个轻量维护补丁版本，修复了商业版安全中心对未受影响实例误报安全公告的问题，并改进了无法处理的旧版查询的错误处理方式。[官网 Changelog](https://www.metabase.com/changelog/65#metabase-6512)

## New Feature

- **旧版查询错误处理改进（OSS & Pro/Enterprise）**：改进无法处理的旧版查询的错误处理方式 (#90547)。

## Bugfix / Security

- **安全中心版本范围判定修复（Pro/Enterprise）**：修复当前版本不在安全公告受影响范围内时，安全中心仍将该公告标记为影响当前实例的问题 (#88719)。
