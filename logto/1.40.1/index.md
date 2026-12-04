---
title: Logto 1.40.1 更新总结
description: Logto 1.40.1 的中文更新总结、原始 Changelog 与简体中文翻译。
---

<ReleaseCard
  software="Logto"
  version="1.40.1"
  date="2026-05-29"
  repository-url="https://github.com/logto-io/logto"
  docs-url="https://docs.logto.io/"
  release-url="https://github.com/logto-io/logto/releases/tag/v1.40.1"
/>

## 概览

Logto 1.40.1 是一个包发布一致性补丁，补发在 v1.40.0 中因遗漏 changeset 而滞留在 `2.9.0` 的 `@logto/core-kit@2.10.0`，补齐自定义 UI CSP 工具方法及受保护应用额外作用域导出。

## Bugfix / Security

- 发布 `@logto/core-kit@2.10.0`，补齐自定义 CSP 工具方法与受保护应用额外作用域导出，修复下游包因引用缺失导出导致的版本不同步问题。
