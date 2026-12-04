---
title: Metabase 65.4 更新总结
description: Metabase 开源版和商业版 65.4 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="65.4"
  date="2026-11-13"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.65.4"
/>

## 概览

Metabase 65.4（开源版 `v0.65.4.x` 与 Pro/Enterprise 商业版 `v1.65.4.x`）收紧根集合写入权限并从 Library 中移除仪表板，显著加快 Metabot 回复呈现速度，同时修复 Oracle 故障转移主机配置、邮件安全扫描误退订、SQL 沙箱连接与白标配色等关键回归。[官网 Changelog](https://www.metabase.com/changelog/65#metabase-654)

## Breaking Change

- **根集合写入权限校验（OSS & Pro/Enterprise）**：在根集合中移动或创建卡片、文档或集合现要求用户对根集合拥有写入权限 (#86225)。
- **从 Library 移除仪表板（Pro/Enterprise）**：移除了 Library 中的仪表板区域 (#86523)。

## New Feature

- **远程同步与多租户权限改进（Pro/Enterprise）**：改进管理员 Remote Sync 配置流程与 Data Studio 同步弹窗 (#86397)，新增数据应用创建指引与仓库链接 (#86082)；对新添加的数据库，默认为“所有租户用户”组授予最低访问权限 (#86277)。
- **查询与安全中心改进（OSS & Pro/Enterprise）**：安全中心支持在安全公告中指定补丁版本 (#86349)；仅当只有一个已启用数据库时自动选中 (#86171)；按 `r` 快捷键可取消运行中的查询 (#86703)。

## Performance

- **Metabot 回复及时展示（Pro/Enterprise）**：修复 Metabot 回答需等待数分钟才显示的问题，现在会及时呈现回复 (#86703)。

## Bugfix / Security

- **安全、审计与认证修复（OSS & Pro/Enterprise）**：修复 `security-advisory-match` 审计事件缺失信息 (#86303，Pro/Enterprise)、带 URL 扫描的邮件安全服务误取消用户邮件订阅/提醒 (#83690)、先用邮箱密码登录后再用模块化嵌入或 SSO 的用户无法重置密码 (#86197，Pro/Enterprise)，以及启用已验证内容限制后 Metabot 仍可使用原始表 (#75242，Pro/Enterprise)。
- **数据库、查询与同步修复（OSS & Pro/Enterprise）**：修复 Oracle 驱动拒绝逗号分隔故障转移主机 `host1,host2` (#86190)、自定义列顺序在下次同步被重置 (#86100)、原生 SQL 卡片数据源自动补全导致前端崩溃 (#86298)、多外键同表联动筛选器出错 (#85225)；修复 SQL 沙箱连接同名字段表失败 (#74173，Pro/Enterprise)、跨语言导入 Library 集合报错 (#86276，Pro/Enterprise)及仪表板链接到文档破坏 Remote Sync/序列化导入 (#86232，Pro/Enterprise)。
- **可视化与白标修复（OSS & Pro/Enterprise）**：修复启用“透视表”且超过三列的表格卡片被渲染为平面表格 (#84401)、仪表板字符串可视化被截断 (#85061)及 v65 白标配色与 v64 不一致 (#84368，Pro/Enterprise)。
