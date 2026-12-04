---
title: Metabase 61.4 更新总结
description: Metabase 开源版和商业版 61.4 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="61.4"
  date="2026-06-08"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.61.4"
/>

## 概览

Metabase 61.4 重点加强了会话属性、Databricks 连接、MCP 查询工具及数据参考沙箱相关的权限与安全防护，同时纳入多项性能优化并修复日期筛选边界、BigQuery 排序、透视表升级与订阅导出问题。 [官网 Changelog](https://www.metabase.com/changelog/61#metabase-614)

## Performance

- **整体性能优化（OSS / Pro / Enterprise）**：纳入 4 项性能优化变更，提升系统运行效率 (#74326、#74406、#74706、#74325)。

## Bugfix / Security

- **安全与权限加固**：从 `/api/session/properties` 响应中移除 `setup-token` (#72908，OSS / Pro / Enterprise)；连接 Databricks 时检查 `VolumeOperationAllowedLocalPaths` (#74375，OSS / Pro / Enterprise)；为 MCP 的 `create_query` 工具增加权限校验 (#74869，OSS / Pro / Enterprise)；使数据参考严格遵循沙箱限制 (#74902，Pro/Enterprise)。
- **查询、可视化与订阅修复（OSS / Pro / Enterprise）**：修复时间戳列 `between` 自定义表达式遗漏上界 (#74860)、BigQuery 图形界面问题按含日文名称的自定义表达式排序报错 (#75117)、pMBQL 模板标签维度导致 `POST /api/card` 返回 HTTP 500 (#74615)、从 55 升级到 57 后透视表设置异常 (#74950)、MCP 处理含联接问题异常 (#73781)，以及邮件仪表板订阅 `.xlsx` 附件中货币列丢失 `$` 符号的问题 (#73610)。
