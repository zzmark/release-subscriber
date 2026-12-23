---
title: Metabase 66.2 更新总结
description: Metabase 开源版和商业版 66.2 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="66.2"
  date="2026-12-22"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.66.2"
/>

## 概览

Metabase 66.2（开源版 `v0.66.2.x` 与 Pro/Enterprise 商业版 `v1.66.2.x`，常规版本支持至 `2027-03-01`）涵盖驱动安全更新与多项稳定性、序列化及数据应用（Data apps）改进：将 Snowflake JDBC thin 驱动升级至 4.4.1 以修复 **CVE-2026-114456**，修复查询执行日志导出整月加载内存导致 Pod OOM 崩溃的问题 (#90006)，并针对商业版序列化导入、远程同步与 Data Studio 测试夹具补充了校验和权限控制。[官网 Changelog](https://www.metabase.com/changelog/66#metabase-662)

**升级注意事项**：商业版（Pro/Enterprise）序列化导入现拒绝非有效 NanoID 的实体 ID (#90122)、不再覆写已有记录的创建者 (#90386)，且始终同步命名空间的根集合保持只读 (#89867)；开源版与商业版均更早拦截已禁用的密码登录 (#89661)。

## Breaking Change

- **序列化导入 ID 校验与默认行为收紧（Pro/Enterprise）**：序列化导入现拒绝非有效 NanoID 的实体 ID (#90122)；未指定创建者的序列化实体默认归属导入用户，且导入不再更改已有记录创建者 (#90386)；导出包含 `curated_dimensions` 而导入忽略 `card_schema` (#90417)。
- **始终同步命名空间只读与登录校验**：始终同步命名空间（always-synced namespaces）的根集合保持只读状态 (#89867，Pro/Enterprise)；在启用禁用密码登录设置后更早拒绝登录请求 (#89661，OSS & Pro/Enterprise)。

## New Feature

- **管理、序列化与数据应用接口**：新增仅限管理员使用的查询外部（序列化）形式双向转换 API 端点，供数据应用使用 (#90136，Pro/Enterprise)；新增无需加载即可检查导出归档的校验（lint）API (#90122，Pro/Enterprise)；新增 `admin-write-public-read` 设置可见性级别 (#89661，OSS & Pro/Enterprise)；转换界面改用后端权限标志控制标签页、新建菜单、作业、标签、Python 库及表元数据链接 (#89710，Pro/Enterprise)。
- **Data Studio 测试夹具与查询/文档体验**：在 Data Studio 中展示测试夹具（test fixtures）(#89558，Pro/Enterprise) 并将其与数据测试纳入依赖关系图 (#89579，Pro/Enterprise)；仅按 v65 原有范围继续同步 Library 与转换 (#90453，Pro/Enterprise)；指标维度列表改在读取时计算且仅在用户编辑后存入单列 (#90417，OSS & Pro/Enterprise)；自动命名的公式在所引用的自定义列或公式被重命名或编辑时同步重命名 (#89619，OSS & Pro/Enterprise)；文档在保存后继续保留撤销历史 (#90563，OSS & Pro/Enterprise)。

## Performance

- **查询执行日志导出内存优化（OSS & Pro/Enterprise）**：修复导出整月查询执行日志时将全量数据加载进内存导致 Pod 发生 OOM 被终止的问题 (#90006)。

## Bugfix / Security

- **安全依赖升级与安全中心误报修复（OSS & Pro/Enterprise）**：将 Snowflake JDBC thin 驱动升级至 4.4.1 以修复 **CVE-2026-114456** (#90112)；修复当前版本不在受影响范围内时，安全中心仍将安全公告标记为影响当前实例的问题 (#88719)。
- **数据应用、远程同步与环境变量修复**：修复 CommonJS 依赖引入 React 时数据应用加载崩溃 (#90254，Pro/Enterprise) 以及使用 shadcn/ui 等支持键盘无障碍的 UI 库（选择框、菜单、对话框）时数据应用崩溃 (#90198，Pro/Enterprise)；修复远程同步首次拉取创建的字段缺少 `has_field_values` 导致筛选器卡死在搜索框模式（且已发布表在只读实例上无法修复）的问题 (#89711，Pro/Enterprise)；修复含字母数字片段的环境变量被错误转换而显示为未设置或读取错误值的问题 (#83713，OSS & Pro/Enterprise)。
