---
title: Metabase 64.3 更新总结
description: Metabase 开源版和商业版 64.3 的中文更新总结及双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="64.3"
  date="2026-10-27"
  release-label="LTS"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://github.com/metabase/metabase/releases/tag/v0.64.3"
/>

## 概览

Metabase 64.3 是面向开源版（`v0.64.3.x`）与商业版（`v1.64.3.x`）的重点安全加固与稳定性补丁版本。本版修复了数据沙箱行级安全策略越权、隐藏敏感列读取、内部异常与编译 SQL 泄露等多项关键安全隐患，并新增版本停止支持（EOL）横幅、透视表 4,096 分组上限以及 Library 搜索权重提升。若实例依赖 MCP OAuth 令牌访问 REST 接口、在托管环境通过序列化导入 SQLite，或存在超 4,096 组合的透视表查询，升级前需评估相应限制收紧的影响。 [官网 Changelog](https://www.metabase.com/changelog/64#metabase-643)

## Breaking Change

- **透视表分组上限与 AI 模型调整（OSS & Pro/Enterprise）**：透视表分组组合数上限固定为 4,096 (#83882)，超限的高维透视查询将被限制；Anthropic 与 OpenRouter 模型选择器不再提供 Claude Opus 4.1 (#83949)。
- **权限边界与导入校验收紧（OSS & Pro/Enterprise；序列化、沙箱为 Pro/Enterprise）**：MCP OAuth 令牌不再能访问 REST 端点（含 Agent `read-resource` 端点），MCP 字段目录改用内容读取权限范围 (#84248)；权限 API 拒绝给同一数据库上配置了沙箱的组授予原生查询权限，沙箱用户无法再运行原生 SQL (#84315)；序列化导入不再信任归档中的示例数据库标记，并拒绝在托管实例上导入 SQLite (#83791)；添加或测试 SQLite 数据库时强制按可读路径配置校验文件路径 (#83497)。

## New Feature

- **生命周期提醒与表视图改进（OSS & Pro/Enterprise）**：“更新”设置页与安全中心新增停止支持（EOL）提示横幅，当前版本已过或即将结束支持时主动告警 (#83276)；表视图保留数据库值中的换行符 (#6178)。
- **AI 搜索权重优化（Pro/Enterprise）**：Metabot 与 MCP 搜索提升 Library 内容权重，将指标、度量、分群和最终层表排在模型之前，并新增返回度量和分群 (#82337)。

## Performance

- **透视表内存保护与聚合修复（OSS & Pro/Enterprise）**：限制透视表分组组合数不超过 4,096，防止高维分组查询引发过度内存占用或 OOM (#83882)；同时修复聚合使用带字面量 `else` 值的 `if()`/`case()` 时透视表抛出 `ISeq` 异常的问题 (#84452)。

## Bugfix / Security

- **沙箱、行级安全与信息泄露防护（Pro/Enterprise；敏感列与错误脱敏同时涵盖 OSS & Pro/Enterprise）**：修复编辑数据沙箱背后的已保存问题会重写行级安全策略、导致非管理员（含沙箱用户）可移除自身行过滤条件的高危问题 (#84195)；修复高级功能令牌检查失败时无法识别沙箱与身份模拟用户的问题 (#83788)；修复数据库路由用户在搜索中看到路由库已索引实体值的问题 (#82702)；拒绝引用“不包含”（Do not include）敏感列的查询，阻断查询构建器用户通过手写 MBQL 读取隐藏列 (#83593)；移除拒绝请求时的 API 内部数据泄露 (#83774)、查询错误响应中的已编译 SQL (#84585)，以及对无原生查询权限用户的 `native_form` 返回 (#83807)。
- **认证、迁移、序列化与 CSV（OSS & Pro/Enterprise；OIDC、云迁移、序列化为 Pro/Enterprise）**：修复 Entra ID OIDC 配置报 `AADSTS1002012` 失败 (#82685)、孤立 `login_history.session_id` 外键导致云迁移失败 (#83914)、序列化导入集合破坏自定义可视化 (#83808)，以及向已授权特定 Schema 上传 CSV 后丢失后续上传权限的问题 (#70292)。
- **AI/MCP、查询与仪表板（OSS & Pro/Enterprise；Metabot 为 Pro/Enterprise）**：修复 Metabot 在 `construct_notebook_query` 拒绝分组连接列引用后返回空白响应 (#83294)，按 SafetyCard 审查将写入和邮件工具标记为破坏性外部工具 (#84324)，并使 MCP v2 首次同意授权时提供全部可选范围 (#83210)；修复仪表板筛选器搭配自定义列生成无效 SQL (#83820)、汇总列自动重命名产生空单元格 (#83416)，以及 v64 小数字卡片标题隐藏、多趋势卡片仅显单条、旧版订阅无法“立即发送”和指标卡片误显为单行表格等问题。
