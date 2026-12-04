---
title: Metabase 64.6 更新总结
description: Metabase 开源版和商业版 64.6 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="64.6"
  date="2026-11-13"
  release-label="LTS"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.64.6"
/>

## 概览

Metabase 64.6 面向开源版（`v0.64.6.x`）与商业版（`v1.64.6.x`），收紧密码重置与新库默认租户权限策略，扩展安全中心补丁版本公告支持，并修复邮件安全扫描误退订、Oracle 多主机故障转移、Metabot 越权访问原始表以及多项序列化与仪表板展示问题。 [官网 Changelog](https://www.metabase.com/changelog/64#metabase-646)

## New Feature

- **安全策略与元数据增强（OSS & Pro/Enterprise；多租户与 Library 导入为 Pro/Enterprise）**：重置密码要求新密码不同于当前密码 (#86023)；安全中心公告支持补丁版本 (#86349)；向“所有租户用户”组授予新添加数据库的最低访问权限 (#86277)；批量更新表时遵循集合与字段顺序设置并修正 API 4xx 状态码 (#85311)；支持导入跨语言导出的 Library 集合 (#86276)。

## Bugfix / Security

- **安全、审计与商业版功能修复（OSS & Pro/Enterprise；SSO/模块化嵌入、SQL 沙箱、Metabot、远程同步与序列化为 Pro/Enterprise）**：修复 `security-advisory-match` 审计事件为空 (#86303)、邮件 URL 扫描服务意外取消用户订阅/提醒/通知 (#83690)、先邮箱密码登录再使用模块化嵌入或 SSO 后无法重置密码 (#86197)、SQL 沙箱表同名字段联接失败 (#74173)、限定已验证内容时 Metabot 仍可使用原始表 (#75242)，以及仪表板链接文档导致远程同步和序列化导入失败 (#86232)。
- **数据库、查询与仪表板修复（OSS & Pro/Enterprise）**：修复 Oracle v64 拒绝逗号分隔多主机列表导致故障转移失效 (#86190)、表元数据自定义列顺序同步后被还原 (#86100)、原生 SQL 自动补全搜索数据源卡片致前端崩溃 (#86298)、双外键指向同表时联动筛选器选错外键 (#85225)、指标维度选择器遗漏模型计算布尔字段基础类型报 HTTP 400 (#85634)、仪表板字符串可视化被截断 (#85061)，以及结果超三列的透视表卡片误显示为普通平面表 (#84401)。
