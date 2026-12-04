# Metabase 61.6

[官方更新日志](https://www.metabase.com/changelog/61#metabase-616)

## 升级 | 61.6

### Metabase 开源版 | 61.6

- Docker 镜像： [`metabase/metabase:v0.61.6.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.61.6.x/metabase.jar)

### Metabase 商业版 | 61.6

- Docker 镜像： [`metabase/metabase-enterprise:v1.61.6.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.61.6.x/metabase.jar)

## 错误修复 | 61.6

**管理**

- 修复数据库同步时因 `set-default-table-permissions!` 加载该数据库整张 `data_permissions` 表而导致内存耗尽的问题 ([#76077](https://github.com/metabase/metabase/issues/76077))

**数据库**

- 修复保存基于 SQLite 数据库的问题后未保留自定义列类型的问题 ([#75604](https://github.com/metabase/metabase/issues/75604))
