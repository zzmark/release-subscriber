# Metabase 61.4

[官方更新日志](https://www.metabase.com/changelog/61#metabase-614)

## 升级 | 61.4

### Metabase 开源版 | 61.4

- Docker 镜像： [`metabase/metabase:v0.61.4.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.61.4.x/metabase.jar)

### Metabase 商业版 | 61.4

- Docker 镜像： [`metabase/metabase-enterprise:v1.61.4.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.61.4.x/metabase.jar)

## 改进 | 61.4

- 从 `/api/session/properties` 响应中移除 `setup-token` ([#72908](https://github.com/metabase/metabase/issues/72908))
- 连接 Databricks 时检查 VolumeOperationAllowedLocalPaths ([#74375](https://github.com/metabase/metabase/issues/74375))
- 数据参考遵循沙箱限制 ([#74902](https://github.com/metabase/metabase/issues/74902))
- 为 MCP 服务器的 create_query 工具增加权限检查 ([#74869](https://github.com/metabase/metabase/issues/74869))
- 性能改进 ([#74326](https://github.com/metabase/metabase/issues/74326), [#74406](https://github.com/metabase/metabase/issues/74406), [#74706](https://github.com/metabase/metabase/issues/74706), [#74325](https://github.com/metabase/metabase/issues/74325))

## 错误修复 | 61.4

**查询**

- 修复对时间戳列使用自定义表达式 `between` 时未包含上界的问题 ([#74860](https://github.com/metabase/metabase/issues/74860))
- 修复图形界面问题按自定义表达式排序时部分日文名称引发错误的问题（目前仅在 BigQuery 中发现） ([#75117](https://github.com/metabase/metabase/issues/75117))
- 修复原生查询模板标签的维度使用 pMBQL 字段引用格式时 POST /api/card 失败并返回 HTTP 500 的问题 ([#74615](https://github.com/metabase/metabase/issues/74615))

**可视化**

- 修复从 55 升级到 57 后透视表设置异常的问题 ([#74950](https://github.com/metabase/metabase/issues/74950))

**其他**

- 修复 MCP 服务器处理带联接的问题时出现异常的问题 ([#73781](https://github.com/metabase/metabase/issues/73781))
- 修复通过邮件发送仪表板订阅时，.xlsx 附件中货币列缺少 $ 符号的问题 ([#73610](https://github.com/metabase/metabase/issues/73610))
