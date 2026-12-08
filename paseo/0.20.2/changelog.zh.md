## 0.20.2 - 2026-12-08

### 修复

- 修复受监督模式下的 Agent（例如 Claude 的 `auto`、`default` 或 `acceptEdits` 模式）无法通过 MCP 工具创建 Pi Agent 或跨提供方 Agent 的问题。跨 Agent 审批仍由调用方的 Agent 运行环境负责，Agent 仍无法自行提升权限 ([#12446](https://github.com/getpaseo/paseo/pull/12446))
