---
title: Metabase 63.21 更新总结
description: Metabase 开源版和商业版 63.21 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="63.21"
  date="2026-10-27"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.63.21"
/>

## 概览

Metabase 63.21 面向开源版（`v0.63.21.x`）与商业版（`v1.63.21.x`），新增版本停止支持（EOL）提示横幅与可读/可写文件路径限制，重新设计 SAML/OIDC 配置页，并同步合入多项沙箱、敏感列保护、查询错误脱敏与透视表分组上限等安全与稳定性修复。 [官网 Changelog](https://www.metabase.com/changelog/63#metabase-6321)

## New Feature

- **安全生命周期与路径限制（OSS & Pro/Enterprise）**：更新设置页和安全中心新增停止支持（EOL）横幅 (#83276)；支持配置可读/可写路径限制并将其应用于 SQLite 数据库文件校验 (#81794, #83497)。
- **认证设置界面改版（Pro/Enterprise）**：重新设计 SAML 与 OIDC 设置页面 (#81833)。

## Performance

- **透视表分组保护（OSS & Pro/Enterprise）**：限制数据透视表分组字段组合数上限，防范高维透视查询引发的过度内存消耗 (#83882)。

## Bugfix / Security

- **沙箱、序列化与路由隔离加固（Pro/Enterprise）**：加强沙箱配置 (#84315)与 SQLite 序列化数据校验 (#83791)；改进 `result_metadata` 处理 (#84195)；无论功能状态是否可用均报告沙箱和身份模拟策略 (#83788)；从已索引实体搜索结果中排除数据库路由用户 (#82702)；修复序列化导入集合导致已有自定义可视化失效 (#83808)。
- **敏感列、错误脱敏与迁移修复（OSS & Pro/Enterprise）**：在查询中间件中跟踪敏感列 (#83593)，在不需要时从查询响应移除 `native_form` (#83807)，改进 API `ex-info` 跟踪 (#83774)及查询错误响应与日志处理 (#84585)；`load-from-h2` 与 `dump-to-h2` 不再复制会话 (#83914)；修复按特定 Schema 授权上传 CSV 后丢失后续上传权限 (#70292)及汇总查询元数据/列返回异常 (#83416, #83820)。
