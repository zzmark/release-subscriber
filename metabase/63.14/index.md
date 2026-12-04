---
title: Metabase 63.14 更新总结
description: Metabase 开源版和商业版 63.14 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="63.14"
  date="2026-08-20"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.63.14"
/>

## 概览

本版集中加强 Metabase 安全性。依赖未公开 API、跨集合问题或序列化密钥的部署需要核对升级行为。 [官网 Changelog](https://www.metabase.com/changelog/63#metabase-6314)

## Breaking Change

- 卡片导出 API 要求每个参数包含非空 id；用户必须对问题整条依赖链上的集合具有查看权限。
- 序列化导出不再包含数据库密钥，导入仍受支持。

## New Feature

- 新增 warehouse-allowed-hosts 设置以限制可连接的网络，同时扩展 Metabot 的 AI 提供商与可用模型。

## Performance

- 优化集合 API 与字段值处理，修复多目录 Databricks 实例中字段同步过慢的问题。

## Bugfix / Security

- 修复行列级安全组用户无权使用指标、SQL Server 相对日期筛选结果偏差，以及嵌入仪表板调列宽可能造成的崩溃。
