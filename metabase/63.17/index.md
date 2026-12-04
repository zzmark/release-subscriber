---
title: Metabase 63.17 更新总结
description: Metabase 开源版和商业版 63.17 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="63.17"
  date="2026-09-10"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.63.17"
/>

## 概览

Metabase 63.17 面向开源版（`v0.63.17.x`）与商业版（`v1.63.17.x`），新增旧版明文启动加密保护开关，全面加强加密上下文、LDAP 证书、身份模拟单语句限制、Metabot 权限与 `site-url` 推导安全，并修复 BigQuery、MongoDB、SQL Server、Postgres 与 Redshift 多项驱动和查询问题。 [官网 Changelog](https://www.metabase.com/changelog/63#metabase-6317)

## New Feature

- **加密启动控制与运维改进（OSS & Pro/Enterprise；转换校验为 Pro/Enterprise）**：新增 `MB_DISABLE_LEGACY_STARTUP_ENCRYPTION` 环境变量，在检测到旧版明文时拒绝启动而非自动加密 (#82097)；自动加密旧版明文时输出告警并确保迁移不留明文 (#81898)；各设置项改用设置名称作为加密上下文存储 (#81751)；HTTP 500 响应正文错误展示给用户 (#74693)；阻止将转换的目标表设为源表之一 (#81676)。

## Performance

- **SQL 参数与 BigQuery 导出优化（OSS & Pro/Enterprise）**：优化 `fix-sql-params` 正则表达式 (#81893)，无需设置参数时不再访问数据仓库 (#81727)，并修复 BigQuery 宽结果集 CSV 导出较 `v0.53.9.5` 变慢约 2.3 倍的性能回归 (#79273)。

## Bugfix / Security

- **认证、权限与 Metabot 安全加固（OSS & Pro/Enterprise；LDAP 同步、身份模拟、转换、嵌入、Metabot 与沙箱为 Pro/Enterprise）**：校验 LDAP 服务器证书并规范化同步属性 (#81039)；在所有 `sql-jdbc` 驱动上对身份模拟查询强制执行单语句限制 (#81653)；仅从已认证超级用户请求推导 `site-url` (#81130)；转义搜索字符串中的 `LIKE` 元字符 (#81161)；在 `GET /api/transform/run/:run-id` 中增加转换读取权限检查 (#81761)；Metabot 元数据遵守沙箱、身份模拟与路由规则 (#81769)，并修复无原生问题权限的用户可通过 Metabot 打开 SQL 编辑器 (#80290)；修复过期会话 Cookie 覆盖有效嵌入会话头 (#81132)及 JWT 分组同步映射过多导致管理页崩溃 (#81838)。
- **数据库驱动、启动与查询修复（OSS & Pro/Enterprise；沙箱表连接为 Pro/Enterprise）**：修复 SQL Server 驱动始终发送 `instanceName` 导致无法连接 Microsoft Fabric / Synapse 无服务器实例 (#81270)；修复 MongoDB 连接集合嵌套字段投影 (#81546)、转原生查询未预选表 (#80725)及外键字段无法联动筛选 (#80557)；修复 Postgres `::` 类型转换 SQLGlot 解析失败 (#81373)、Redshift `'true'` 与 `character varying` 比较报错 (#80004)、连接两张同名列沙箱表异常 (#70233)、JAR 路径含空格无法初始化 (#81733)及模型自定义列名未保存 (#65532)。
