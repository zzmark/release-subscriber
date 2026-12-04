# Metabase 62.7

[官方更新日志](https://www.metabase.com/changelog/62#metabase-627)

## 升级 | 62.7

### Metabase 开源版 | 62.7

- Docker 镜像： [`metabase/metabase:v0.62.7.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.62.7.x/metabase.jar)

### Metabase 商业版 | 62.7

- Docker 镜像： [`metabase/metabase-enterprise:v1.62.7.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.62.7.x/metabase.jar)

## 改进 | 62.7

- 降低权限请求的内存开销 ([#78723](https://github.com/metabase/metabase/issues/78723))
- 改进权限处理 ([#78811](https://github.com/metabase/metabase/issues/78811))
- 减少每个数据库执行健康检查的总次数 ([#78813](https://github.com/metabase/metabase/issues/78813))

## 错误修复 | 62.7

- 修复 Metabot 同比增长查询失败并提示聚合需要数值的问题 ([#78494](https://github.com/metabase/metabase/issues/78494))
