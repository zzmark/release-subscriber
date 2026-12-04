# Metabase 61.7

[官方更新日志](https://www.metabase.com/changelog/61#metabase-617)

## 升级 | 61.7

### Metabase 开源版 | 61.7

- Docker 镜像： [`metabase/metabase:v0.61.7.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.61.7.x/metabase.jar)

### Metabase 商业版 | 61.7

- Docker 镜像： [`metabase/metabase-enterprise:v1.61.7.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.61.7.x/metabase.jar)

## 改进 | 61.7

**AI**

- 提高 Metabot 处理大型数据库时的性能 ([#76944](https://github.com/metabase/metabase/issues/76944), [#76588](https://github.com/metabase/metabase/issues/76588))
- 给 MCP 服务器的 `create_question` 和 `create_dashboard` 工具显式传入 null 集合时，现在可保存至根集合；此前会被默默保存至个人集合 ([#75727](https://github.com/metabase/metabase/issues/75727))

**其他**

- 更新随附依赖以纳入上游安全修复，涉及 Apache HTTP 客户端库、c3p0、Jackson、Netty、OpenTelemetry 及前端库 dompurify、js-yaml 和 markdown-it ([#77204](https://github.com/metabase/metabase/issues/77204), [#77000](https://github.com/metabase/metabase/issues/77000), [#76980](https://github.com/metabase/metabase/issues/76980), [#76899](https://github.com/metabase/metabase/issues/76899), [#76533](https://github.com/metabase/metabase/issues/76533), [#76531](https://github.com/metabase/metabase/issues/76531), [#76530](https://github.com/metabase/metabase/issues/76530), [#76529](https://github.com/metabase/metabase/issues/76529))

## 错误修复 | 61.7

**管理**

- 修复升级后使用情况分析可能失效的问题 ([#76421](https://github.com/metabase/metabase/issues/76421))

**内容组织**

- 修复提及另一张图表时无法向文档添加评论的问题 ([#70536](https://github.com/metabase/metabase/issues/70536))
