# Metabase 62.5

[官方更新日志](https://www.metabase.com/changelog/62#metabase-625)

## 升级 | 62.5

### Metabase 开源版 | 62.5

- Docker 镜像： [`metabase/metabase:v0.62.5.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.62.5.x/metabase.jar)

### Metabase 商业版 | 62.5

- Docker 镜像： [`metabase/metabase-enterprise:v1.62.5.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.62.5.x/metabase.jar)

## 改进 | 62.5

- 改进静态生成 ([#77225](https://github.com/metabase/metabase/issues/77225))

## 错误修复 | 62.5

**管理**

- 权限图较大时，创建数据库连接可能耗尽内存 ([#76644](https://github.com/metabase/metabase/issues/76644))

**报表**

- 可视化编辑器：仪表板卡片的可视化设置无法保存，重新加载后会还原 ([#76819](https://github.com/metabase/metabase/issues/76819))
