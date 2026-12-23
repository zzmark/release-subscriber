# Metabase 64.14

[官方更新日志](https://www.metabase.com/changelog/64#metabase-6414)

## 升级 | 64.14

### Metabase 开源版 | 64.14

- Docker 镜像：[`metabase/metabase:v0.64.14.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.64.14.x/metabase.jar)

### Metabase 商业版 | 64.14

- Docker 镜像：[`metabase/metabase-enterprise:v1.64.14.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.64.14.x/metabase.jar)

## 改进 | 64.14

### AI

- Metabot 现将已保存的元数据、示例值和 SQL 视为参考数据而非执行指令，从而增强针对提示词注入（prompt injection）的防护能力。 [#90076](https://github.com/metabase/metabase/pull/90076)
