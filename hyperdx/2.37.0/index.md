---
title: HyperDX 2.37.0 更新总结
description: HyperDX 2.37.0 的中文更新总结、原始 Changelog 与简体中文翻译。
---

<ReleaseCard
  software="HyperDX"
  version="2.37.0"
  date="2026-08-28"
  repository-url="https://github.com/hyperdxio/hyperdx"
  docs-url="https://www.hyperdx.io/docs/"
  release-url="https://github.com/hyperdxio/hyperdx/releases/tag/%40hyperdx/app%402.37.0"
/>

## 概览

HyperDX 2.37.0 聚合 `@hyperdx/app@2.37.0`、`@hyperdx/common-utils@0.28.0` 与 `@hyperdx/api@2.37.0` 的同周期变更，在图表编辑器引入树形指标浏览器（Metrics Explorer），向全量用户开放仪表盘变量并打通 PromQL 与 MCP 变量支持，后端新增 `inline` 告警来源并细化按目标统计的通知投递耗时，同时修复超大 Session Replay 事件重组失败和 Gemini MCP 客户端 Schema 拒绝问题。

## Breaking Change

- 移除告警通知的辅助函数 `getDefaultExternalActions`，已配置通道改由直接队列构建，不再通过 `@webhook-<id>` 提及字符串编码往返。

## New Feature

- **指标浏览器（Metrics Explorer）**：图表编辑器新增按命名空间前缀分层（按单个指标自动区分 OTel `.` 与 Prometheus `_` 分隔符）的指标浏览模态框，支持全量名称/描述搜索、UCUM 单位与上报服务查看、标签值下钻及暂存筛选/分组，并按指标类型自动匹配默认聚合（Gauge 均值、Counter 求和、Histogram P95）。
- **仪表盘变量全面开放与 PromQL/MCP 支持**：移除功能开关向所有用户启用仪表盘变量，支持变量键筛选状态持久化、PromQL 变量替换/补全/预览/无效警告、精确匹配 Lucene 变量分发，以及 MCP 服务器的仪表盘变量支持。
- **告警体系增强与 `inline` 告警后端**：后端新增 `inline` 告警来源，直接将日志/Trace/指标构建器或原始 SQL 图表配置存储在告警上；告警评估按每个通知目标聚合投递耗时与失败次数（受 `ALERT_NOTIFICATION_TARGETS_LIMIT` 上限约束）并支持在历史表中展开；告警列表与详情页完整展示全部配置通道、支持列表行直接编辑与按来源筛选并统一溢出菜单。
- **反向 Span Links 与新版“What's new”**：Span Overview 面板展示反向 Span Links 及解析详情；重构“帮助”菜单中的“What's new”，改为构建时由根 `CHANGELOG.md` 生成 `public/whats-new.json`，提供内联卡片、“View all releases”抽屉与未读微光提醒。
- **密钥遮蔽**：API 密钥和 MCP 安装代码片段默认遮蔽密钥，提供共享的“显示/复制”控件。

## Performance

- **告警列表虚拟化**：对告警页面列表启用虚拟化渲染，改善大规模告警列表的滚动与渲染性能。

## Bugfix / Security

- **Session Replay 超大分块确定性重组**：修复录制事件超过约 950KB 分块上限时因仅按时间戳排序导致分块错序丢弃（表现为回放空白、丢失样式或中途卡死）的问题；现以 `rr-web.offset` 与 `rr-web.chunk` 确定性排序并按分块索引重组，丢失事件时展示播放器警告，被替换的回放流立即取消，并迁移至 `@rrweb/replay`。
- **告警通知投递可靠性修复**：已配置通道改由直接构建并优先入队，修复消息正文中的 `@webhook` 提及占满 `MAX_NOTIFICATIONS_PER_EVENT` 配额导致告警自身配置通道静默无法送达的问题。
- **MCP 与 Gemini 客户端兼容修复**：将 `clickstack_timeseries`、`clickstack_table`、`clickstack_save_dashboard` 和 `clickstack_patch_dashboard` 中的分位数 `level` 字段声明为字符串枚举（同时兼容数值输入），修复 Gemini 客户端因非字符串 `enum` 整表拒绝 MCP 工具列表的问题；改进 MCP 指标发现能力。
- **交互与边界修复**：关闭仪表盘筛选器编辑器前对未保存更改弹出确认；下钻跳转搜索页前先展开仪表盘变量；发布标记底层查询失败时显示明确的“couldn't load release markers”提示；修复 `@hyperdx/common-utils` 本地类型声明泄漏 `@/*` 别名的问题。
