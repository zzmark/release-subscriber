---
title: Metabase 66.3 更新总结
description: Metabase 开源版和商业版 66.3 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="66.3"
  date="2026-12-22"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.66.3"
/>

## 概览

Metabase 66.3（开源版 `v0.66.3.x` 与 Pro/Enterprise 商业版 `v1.66.3.x`，常规版本支持至 `2027-03-01`）是聚焦 Metabot AI 执行效率与数据操作/查询稳定性的补丁版本：针对商业版（Pro/Enterprise）Metabot 减少冗余步骤、工具提示与字段示例读取以降低 LLM 调用次数与 Token 成本，同时修复数据测试页面切换残留、基础模型数据操作（Action）破坏集合序列化导出与 Git 同步，以及已连接表展开 JSON 列选择失效的问题。[官网 Changelog](https://www.metabase.com/changelog/66#metabase-663)

## Performance

- **Metabot LLM 调用次数与 Token 消耗优化（Pro/Enterprise）**：在 SQL 编辑器之外不再单独花费一步加载 `read-resource` 技能，并将读取提示合并至 `read_resource` 说明 (#89623)；工具返回结果不再在每次调用时重复相同说明，减少长对话 Token 消耗 (#90264)；执行普通分组（group-by）前不再读取字段示例值（筛选前仍读取），节省一次 LLM 调用 (#89630)；每次 LLM 调用发送更精简的工具定义，降低 Token 用量与成本 (#89486)。

## Bugfix / Security

- **数据测试加载与模型序列化/Git 同步修复（Pro/Enterprise）**：修复数据测试页面在加载下一项时仍残留显示上一项转换或测试内容的问题 (#90317)；修复编辑基础（隐式）模型数据操作（Action）会破坏其所在集合的序列化导出与 Git 同步的问题 (#90778)。
- **已连接表展开 JSON 列修复（OSS & Pro/Enterprise）**：修复在已连接表上取消选择或选择展开的 JSON 列不生效的问题 (#90629)。
