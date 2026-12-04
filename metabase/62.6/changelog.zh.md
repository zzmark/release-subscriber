# Metabase 62.6

[官方更新日志](https://www.metabase.com/changelog/62#metabase-626)

## 升级 | 62.6

### Metabase 开源版 | 62.6

- Docker 镜像： [`metabase/metabase:v0.62.6.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.62.6.x/metabase.jar)

### Metabase 商业版 | 62.6

- Docker 镜像： [`metabase/metabase-enterprise:v1.62.6.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.62.6.x/metabase.jar)

## 改进 | 62.6

**嵌入**

- 从 SDK v62 发布工作流中移除 `latest` 标签 ([#77976](https://github.com/metabase/metabase/issues/77976))
- 简化 SDK 发布流程和检查清单的维护 ([#77537](https://github.com/metabase/metabase/issues/77537))

**其他**

- 将目标数据库错误提示改进移植到本分支 ([#77892](https://github.com/metabase/metabase/issues/77892))
- 将 enablePutGet 设为 Snowflake 连接属性 ([#77731](https://github.com/metabase/metabase/issues/77731))
- [BOT-1840] 移除可视化编辑器专用的搜索索引列 ([#77684](https://github.com/metabase/metabase/issues/77684))
- 在 BigQuery 描述字段的 SQL 中截断 data_type，避免同步时内存耗尽 ([#78069](https://github.com/metabase/metabase/issues/78069))
- 将无法解密的行重置为空值，使其余行可继续解密 ([#78383](https://github.com/metabase/metabase/issues/78383))

## 错误修复 | 62.6

**其他**

- 修复移除字符串筛选器默认值后订阅无法发送的问题 ([#76854](https://github.com/metabase/metabase/issues/76854))
