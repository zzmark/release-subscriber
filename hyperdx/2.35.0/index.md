---
title: HyperDX 2.35.0 更新总结
description: HyperDX 2.35.0 的中文更新总结、原始 Changelog 与简体中文翻译。
---

<ReleaseCard
  software="HyperDX"
  version="2.35.0"
  date="2026-08-14"
  repository-url="https://github.com/hyperdxio/hyperdx"
  docs-url="https://www.hyperdx.io/docs/"
  release-url="https://github.com/hyperdxio/hyperdx/releases/tag/%40hyperdx/app%402.35.0"
/>

## 概览

HyperDX 2.35.0 聚合 `@hyperdx/app@2.35.0`、`@hyperdx/otel-collector@2.35.0`、`@hyperdx/common-utils@0.26.0` 与 `@hyperdx/api@2.35.0` 的同周期变更，带来告警详情页与错误评估历史模型、仪表盘发布标记、筛选器广播与原始 SQL 变量替换、采集器独立模式 OIDC 认证、多系列指标单查询优化及批量磁贴验证 MCP 工具。

## Breaking Change

- 移除失效的 `GET /ext/silence-alert/:token` 端点及其死代码路径。
- Terraform 导出改用团队作用域导入 ID（`<team_id>/<resource_id>`）并为资源增加强制重建属性 `team`，同时将 ClickHouse Provider 最低版本要求提高至 `>= 3.25.0`。

## New Feature

- **告警详情页与评估错误持久化**：新增 `/alerts/:id` 详情页（由 `NEXT_PUBLIC_ENABLE_ALERT_DETAILS` 控制，默认关闭）与 `GET /alerts/:id/evaluations` 端点，支持查询曲线与阈值叠加展示、分组告警逐组明细、评估耗时分析及按窗口 upsert 的 `ERROR` 评估历史（单独区分 `QUERY_TIMEOUT` 并在恢复后自动清除过期错误行）。
- **发布标记与服务版本配置**：在仪表盘磁贴图表上叠加按服务着色的发布标记，悬停聚合簇可列出全部发布的服务、版本与时间；日志和 Trace 数据源新增可选 `serviceVersionExpression`（默认 `service.version`）。
- **仪表盘筛选器广播与 SQL 变量**：仪表盘筛选器新增广播与变量设置，原始 SQL 磁贴支持替换仪表盘变量，SQL 编辑器增强变量校验与自动补全。
- **采集器独立模式 OIDC 认证**：`@hyperdx/otel-collector` 在独立模式下支持配置 `OIDC_ISSUER_URL` 与 `OIDC_AUDIENCE`，基于 OIDC 提供方 JWKS 校验 OTLP Bearer 令牌，替代单一静态 `OTLP_AUTH_TOKEN`。
- **MCP 增强与指标公式基础设施**：新增 `clickstack_query_tiles` 批量验证多个仪表盘磁贴；为所有 MCP 工具添加 `readOnlyHint`/`destructiveHint` 注解并通过 MCP 开放摘要指标；`@hyperdx/common-utils` 引入指标公式表达式模型与 AST 解析校验器（`core/formula.ts`）。

## Performance

- **多系列指标单查询执行**：多系列指标图表（含比率图及两种 `ratioMode`）由按系列多次查询改为在 ClickHouse 内通过 `UNION ALL` 合并并按分组与时间桶透视的单次查询，减少网络往返，“View SQL”同步展示完整 SQL。

## Bugfix / Security

- **权限与认证安全修复**：拒绝引用格式错误、缺失或跨团队连接的数据源写入；修复已删除团队成员残留会话 Cookie 导致包括公共路由在内的全部请求返回 `500 Something went wrong :(` 的问题，改为清理失效会话并按未认证处理；“加入团队”页面引入与后端 `passwordSchema` 共享的实时密码策略校验（含 72 字符上限与精确特殊字符集），并展示具体失败原因。
- **采集器与查询修复**：OpAMP 监管进程改用原生 `passthrough_logs` 转发采集器日志，解决与后台 `tail` 竞写 stdout 造成的日志截断交错；修复数值与 `Bool` 字段搜索对 Map 下标重复转义反引号的问题；恢复 Lucene 自动补全；保留旧版 JSON URL 参数中的字面百分号；删除仪表盘详情页前增加二次确认。
- **MCP Agent 引导与校验**：引导 Agent 优先使用构建器查询工具（HDX-4892）与按系列 `where` 筛选，拒绝构建器磁贴上不可见的磁贴级 `where`/`whereLanguage`。
