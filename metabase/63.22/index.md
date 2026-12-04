---
title: Metabase 63.22 更新总结
description: Metabase 开源版和商业版 63.22 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="63.22"
  date="2026-10-27"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.63.22"
/>

## 概览

Metabase 63.22 面向开源版（`v0.63.22.x`）与商业版（`v1.63.22.x`），集中修复根证书信任、沙箱响应泄露、RLCS 边界条件、HTTP 请求头与 OAuth Referer 等安全问题，同时升级 ClickHouse 兼容版本并修复连接池泄漏与链式筛选逻辑。 [官网 Changelog](https://www.metabase.com/changelog/63#metabase-6322)

## Bugfix / Security

- **安全与权限加固（OSS & Pro/Enterprise；沙箱、RLCS 与高级功能 Cookie 为 Pro/Enterprise）**：Docker 镜像取消信任 `emSign ECC Root CA - G3` 根证书 (#85066)；从沙箱响应中移除列指纹 (#83366)并修复数据仓库与 RLCS 配合的边界情况 (#85440)；加强请求头校验 (#82509)与代码片段引用检查 (#83685)；`POST /oauth/authorize/decision` 省略 `Referer` 请求头 (#76305)；改进 `metabase.PREMIUM_FEATURES_LAST_UPDATED` Cookie 处理 (#82514)。
- **数据库驱动与运行环境修复（OSS & Pro/Enterprise）**：更新 ClickHouse 兼容版本至 26.9 / 0.11.0 (#82869)；在 JAR 清单中补充 `Add-Opens` (#85226)；连接失败后及时关闭空连接池 (#84206)；允许 Databricks 驱动按配置使用 Thrift 客户端 (#79840)。
- **仪表板筛选与 AI 修复（OSS & Pro/Enterprise；Metabot 为 Pro/Enterprise）**：一对多联接后的链式筛选约束改为以半连接方式应用 (#83955)；将 Metabot 结构化查询统一以 MBQL 5 格式发送至前端 (#83113)。
