---
title: Metabase 62.17 更新总结
description: Metabase 开源版和商业版 62.17 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="62.17"
  date="2026-08-19"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.62.17"
/>

## 概览

本版集中加强安全控制，涉及 API 调用、依赖项访问权限和序列化导出。部分修复已先通过 JAR 和 Docker 镜像发布。 [官网 Changelog](https://www.metabase.com/changelog/62#metabase-6217)

## Breaking Change

- 卡片导出端点要求 parameters 中每个参数都有非空 id。用户还必须对问题整条依赖链上的集合具备查看权限。
- 序列化导出移除数据库密钥，仍支持导入。

## Performance

- 修复多目录 Databricks 的字段同步延迟，以及大型实例中依赖回填任务反复耗尽内存的问题。

## Bugfix / Security

- 修复 SQL Server 报表时区不是 UTC 时“今天”筛选结果有误，以及更新卡片后缓存结果不可用的问题。
