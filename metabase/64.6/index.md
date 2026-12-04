---
title: Metabase 64.6 更新总结
description: Metabase 开源版和商业版 64.6 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="64.6"
  date="2026-11-13"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.64.6"
/>

## 概览

64.6 调整租户权限和密码重置规则，并修复元数据同步、序列化和仪表板展示问题。 [官网 Changelog](https://www.metabase.com/changelog/64#metabase-646)

## New Feature

- 新数据库按最小权限授权给全体租户用户组。密码重置要求新密码不同于当前密码。
- 安全中心支持补丁版本公告；批量更新表时保留集合和字段顺序。

## Bugfix / Security

- 修复邮件链接扫描导致意外退订、部分用户无法重置密码，以及同名字段导致沙箱表连接失败的问题。
- 修复同步还原自定义列顺序、Oracle 多主机故障转移配置被拒绝，以及仪表板文档链接导致序列化导入失败的问题。
- 修复关联筛选器选错外键，以及超过三列的透视表卡片被渲染为普通表格的问题。
