## 0.22.3 - 2026-12-22

### 新增

- 在 Claude Code 2.1.354 及更高版本上为内置 Claude 模型目录新增 Claude Opus 5.6（默认模型，支持快速模式）和 Claude Sonnet 5.6，并将 Opus 5.5 与 Sonnet 5.5 标记为上一代发布版本 ([#14389](https://github.com/getpaseo/paseo/pull/14389))

### 变更

- 将 `@anthropic-ai/claude-agent-sdk` 从 `0.3.326` 升级至 `0.3.354`

### 修复

- 修复带有未识别次版本号的自定义 Claude 模型（例如 `claude-opus-5-6`）在完成一轮对话后在消息输入框选择器中回退为匹配的主模型标签的问题 ([#14380](https://github.com/getpaseo/paseo/pull/14380))
- 修复在 macOS、Linux 和 Windows 上使用 `VIBE_TOKEN_STORE=file` 时，通过 OIDC 登录的 Mistral Vibe 3.2.7 账号在“用量”中缺失的问题 ([#14349](https://github.com/getpaseo/paseo/pull/14349))
