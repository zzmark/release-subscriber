# Metabase 63.2

[官方更新日志](https://www.metabase.com/changelog/63#metabase-632)

## 升级 | 63.2

### Metabase 开源版 | 63.2

- Docker 镜像：[`metabase/metabase:v0.63.2.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.63.2.x/metabase.jar)

### Metabase 商业版 | 63.2

- Docker 镜像：[`metabase/metabase-enterprise:v1.63.2.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.63.2.x/metabase.jar)

## 错误修复 | 63.2

**嵌入**

- 模块化嵌入：修复 CollectionBrowser 显示仪表板问题的情况 ([#77905](https://github.com/metabase/metabase/issues/77905))

**其他**

- 修复使用自定义最小值和最大值时，色阶条件格式不再对超出范围的值使用端点颜色的问题 ([#77957](https://github.com/metabase/metabase/issues/77957))
- 修复升级促销提示显示不当的问题 ([#77822](https://github.com/metabase/metabase/issues/77822))
