---
title: Metabase 64.4 更新总结
description: Metabase 开源版和商业版 64.4 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="64.4"
  date="2026-10-30"
  release-label="LTS"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.64.4"
/>

## 概览

Metabase 64.4 面向开源版（`v0.64.4.x`）与商业版（`v1.64.4.x`），取消 Docker 镜像对已受损根证书的信任，修复 RCLS 策略意外反转、代码片段指数嵌套耗尽内存、审计记录丢失及多项数据库驱动兼容性问题，同时显著提升 Athena 同步和仪表板筛选值查询性能。 [官网 Changelog](https://www.metabase.com/changelog/64#metabase-644)

## New Feature

- **启动与数据模型体验改进（OSS & Pro/Enterprise；远程同步只读表与 Embedding SDK 提醒为 Pro/Enterprise）**：支持直接使用 `java -jar metabase.jar` 启动并运行 Snowflake 驱动，无需额外 `--add-opens` 参数 (#85226)；只读表及经远程同步的只读表在数据模型页禁用编辑控件 (#85093, #84934)；当宿主应用使用 React 18 搭配 Embedding SDK 时向管理员展示提示卡片 (#84752)。

## Performance

- **同步与筛选查询加速（OSS & Pro/Enterprise；锁定嵌入参数为 Pro/Enterprise）**：名称含下划线的 Athena 数据库同步时避免重复扫描目录 (#84583)；联动筛选器或带锁定嵌入参数的仪表板筛选值查询避免一对多连接导致行数倍增，减少执行耗时与临时存储占用 (#83955)。

## Bugfix / Security

- **安全、权限与审计修复（OSS & Pro/Enterprise；RCLS、许可证缓存、Library 与审计为 Pro/Enterprise）**：Docker 镜像取消信任 `emSign ECC Root CA - G3` 并阻断其泄露中间证书 (#85066)；修复为另一张表添加 RCLS 导致已有表 RCLS 配置被反转的严重权限缺陷 (#85440)；改进代码片段引用检查防止循环或指数嵌套耗尽服务器内存 (#83685)；未认证请求携带高级功能 Cookie 不再清除共享许可证缓存 (#82514)；修复过大请求头导致查询执行审计记录丢失 (#82509)、特定 Schema 下打开 Library 表报权限错误 (#84910)，以及 Postgres 多 Schema 共享库场景下 `query_execution` 停止建分区 (#83842)。
- **数据库驱动修复（OSS & Pro/Enterprise）**：修复 ClickHouse 驱动不兼容 ClickHouse 26.9 (#82869)、Azure Databricks Cloud Fetch 下载大结果报 403 (#79840)、Snowflake 无法从用户名密码切换为 RSA 密钥认证 (#84817)，以及凭据错误导致连接池每 75 秒无退避重试 (#84206)。
- **查询、透视表与 AI/MCP 修复（OSS & Pro/Enterprise；Metabot 与 SDK 为 Pro/Enterprise）**：修复原生透视表（`MB_USE_NATIVE_PIVOT_TABLES`）超 10,000 行不渲染且设限后总计为空 (#83885)、无默认值必填变量 SQL 问题保存丢列元数据 (#83734)、MCP 客户端授权返回 431 (#76305)，以及 SDK `MetabotQuestion` 仅生成 SQL 草稿 (#78149)与 Metabot 问题链接静默丢弃日期筛选条件 (#83113)。
