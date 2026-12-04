# Metabase 62.4

[官方更新日志](https://www.metabase.com/changelog/62#metabase-624)

## 升级 | 62.4

### Metabase 开源版 | 62.4

- Docker 镜像： [`metabase/metabase:v0.62.4.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.62.4.x/metabase.jar)

### Metabase 商业版 | 62.4

- Docker 镜像： [`metabase/metabase-enterprise:v1.62.4.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.62.4.x/metabase.jar)

## 改进 | 62.4

**AI**

- 在 AI 使用情况分析中显示缓存的 Token ([#76847](https://github.com/metabase/metabase/issues/76847))
- Metabot 不再在 Markdown 回复中渲染图片 ([#76280](https://github.com/metabase/metabase/issues/76280))
- 改进 `read_resource` 工具说明，使 AI Agent 能更可靠地使用该工具 ([#76609](https://github.com/metabase/metabase/issues/76609))

**其他**

- 使用 OAuth 对 Metabase CLI 进行身份验证 ([#75451](https://github.com/metabase/metabase/issues/75451))

## 错误修复 | 62.4

**数据库**

- 修复 v0.62.3.x 在 MySQL 上执行迁移 `task_run_notification_id` 失败并提示“Truncated incorrect INTEGER value: ‘null’”的问题 ([#76465](https://github.com/metabase/metabase/issues/76465))
- 修复 v0.62.3（以及 v0.62.2）无法在 MySQL 8.4 上成功迁移的问题（二次修复） ([#76510](https://github.com/metabase/metabase/issues/76510))

**嵌入**

- SDK：修复受控的 `parameters` 属性泄漏至下钻目标仪表板、导致点击行为设置的筛选值丢失的问题 ([#76511](https://github.com/metabase/metabase/issues/76511))
- 修复编辑 React 模块化 Embedding SDK 渲染的原生 SQL 问题列标题时发生致命错误的问题 ([#76455](https://github.com/metabase/metabase/issues/76455))

**AI**

- 修复 Metabot 生成无效笔记本查询的问题 ([#73676](https://github.com/metabase/metabase/issues/73676))
