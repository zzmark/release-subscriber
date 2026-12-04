---
title: Metabase 61.2 更新总结
description: Metabase 开源版和商业版 61.2 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="61.2"
  date="2026-05-19"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.61.2"
/>

## 概览

Metabase 61.2 聚焦于 Metabot 交互体验与管理界面细节优化，并修复了 SQL 问题配置沙箱、Cursor MCP 安装引导及嵌入式笔记本编辑器的界面故障。 [官网 Changelog](https://www.metabase.com/changelog/61#metabase-612)

## New Feature

- **Metabot 体验优化（Pro/Enterprise）**：未配置 Metabot 时也展示聊天入口并引导配置 (#72298)，在 Metabot 聊天的数据源控件中正确显示模型路径 (#74185)，并保持 AI 聊天概览页查询区按钮的原有尺寸 (#74159)。
- **Cloud 与使用情况分析入口调整（Pro/Enterprise / Cloud）**：在 Cloud Starter 中隐藏空的使用情况跟踪区域 (#74262)，并优化问题与仪表板侧边面板中的使用情况分析升级提示 (#73933)。

## Bugfix / Security

- **沙箱配置修复（Pro/Enterprise）**：修复无法通过界面使用 SQL 问题配置沙箱的问题 (#74290)。
- **MCP 与嵌入式界面修复**：修复管理界面中点击“Install in Cursor”仅切换开关而未启动安装的问题 (#74258，OSS / Pro / Enterprise)，以及嵌入场景下笔记本编辑器保存按钮错误左对齐的问题 (#73835，Pro/Enterprise)。
