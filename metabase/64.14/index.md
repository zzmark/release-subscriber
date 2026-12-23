---
title: Metabase 64.14 更新总结
description: Metabase 开源版和商业版 64.14 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="64.14"
  date="2026-12-22"
  release-label="LTS"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.64.14"
/>

## 概览

Metabase 64.14（LTS 长期支持版）同时发布了开源版（`v0.64.14.x`）与 Pro/Enterprise 商业版（`v1.64.14.x`）镜像与构建产物，聚焦商业版 Metabot 的安全性增强：将已保存的元数据、示例值与 SQL 严格作为参考数据与指令上下文隔离，防范通过数据内容实施的提示词注入攻击。[官网 Changelog](https://www.metabase.com/changelog/64#metabase-6414)

## Bugfix / Security

- **Metabot 提示词注入安全加固（Pro/Enterprise）**：Metabot 现将已保存的元数据、示例值和 SQL 视为参考数据而非执行指令，增强对提示词注入（prompt injection）的防护能力 (#90076)。
