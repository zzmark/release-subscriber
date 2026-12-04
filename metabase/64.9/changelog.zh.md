# Metabase 64.9

[官方更新日志](https://www.metabase.com/changelog/64#metabase-649)

## 升级 | 64.9

### Metabase 开源版 | 64.9

- Docker 镜像：[`metabase/metabase:v0.64.9.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.64.9.x/metabase.jar)

### Metabase 商业版 | 64.9

- Docker 镜像：[`metabase/metabase-enterprise:v1.64.9.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.64.9.x/metabase.jar)

## 功能增强 | 64.9

### 嵌入

- 匹配允许的 iframe 主机时强制检查域名边界。 [#87466](https://github.com/metabase/metabase/pull/87466)

## 错误修复 | 64.9

### 管理

- 从 63.19 和 64.1 开始，自定义地图无法从内部主机加载 GeoJSON。 [#87819](https://github.com/metabase/metabase/issues/87819)
- 对从未加密的数据库运行 enable-encryption 会失败。 [#82786](https://github.com/metabase/metabase/issues/82786)
- 自 v58 以来未使用密码登录的 SSO 用户即使设置了密码，也无法重置密码。 [#87226](https://github.com/metabase/metabase/issues/87226)

### 数据库

- sync_schema 请求未合并，会在共享同一应用数据库的实例或 Pod 上并发执行。 [#87018](https://github.com/metabase/metabase/issues/87018)
