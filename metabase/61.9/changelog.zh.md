# Metabase 61.9

[官方更新日志](https://www.metabase.com/changelog/61#metabase-619)

## 升级 | 61.9

### Metabase 开源版 | 61.9

- Docker 镜像： [`metabase/metabase:v0.61.9.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.61.9.x/metabase.jar)

### Metabase 商业版 | 61.9

- Docker 镜像： [`metabase/metabase-enterprise:v1.61.9.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.61.9.x/metabase.jar)

## 改进 | 61.9

- 将目标数据库错误提示改进移植到本分支 ([#77893](https://github.com/metabase/metabase/issues/77893))
- 添加用户属性时，自动聚焦新的键字段 ([#77715](https://github.com/metabase/metabase/issues/77715))
- 支持从行和列安全设置直接浏览已保存的问题 ([#77614](https://github.com/metabase/metabase/issues/77614))

## 错误修复 | 61.9

**查询**

- 修复高级行级安全（RLS）规则使用仅选择部分字段的问题时重新映射失效的问题 ([#78187](https://github.com/metabase/metabase/issues/78187))
