# Metabase 65.7

来源：[官网 Changelog](https://www.metabase.com/changelog/65#metabase-657)

## 升级 | 65.7

### Metabase 开源版 | 65.7

- Docker 镜像： [`metabase/metabase:v0.65.7.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.65.7.x/metabase.jar)

### Metabase 商业版 | 65.7

- Docker 镜像： [`metabase/metabase-enterprise:v1.65.7.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.65.7.x/metabase.jar)

## 改进 | 65.7

### 嵌入

- 匹配允许嵌入 iframe 的主机时严格检查域名边界 [#87466](https://github.com/metabase/metabase/pull/87466)

## 错误修复 | 65.7

### 管理

- 自 63.19 和 64.1 起，自定义地图无法从内部主机加载 GeoJSON [#87819](https://github.com/metabase/metabase/issues/87819)
- 对从未加密的数据库执行 enable-encryption 会失败 [#82786](https://github.com/metabase/metabase/issues/82786)
- 设置了密码的 SSO 用户，如果自 v58 起从未用该密码登录，仍会被阻止重置密码 [#87226](https://github.com/metabase/metabase/issues/87226)

### 数据库

- 共享同一应用数据库的多个实例或 Pod 会并行执行 sync_schema 请求，没有合并重复请求 [#87018](https://github.com/metabase/metabase/issues/87018)
- 将 MongoDB Java 驱动升级至 5.12 或更高版本，以完整兼容 MongoDB 9.0 [#87472](https://github.com/metabase/metabase/issues/87472)

### 人工智能

- MCP 的 `tools/list` 将可选参数声明为 `required`，类型为 `oneOf: [T, null]`，导致会省略假值的客户端无法执行 `execute_sql` [#87066](https://github.com/metabase/metabase/issues/87066)
- 像授权流程一样限制 OAuth 刷新请求的作用域，拒绝时返回 invalid_scope [#84704](https://github.com/metabase/metabase/pull/84704)

### 查询

- 模型连接了多阶段已保存问题时，基于该模型构建的问题在 v1.65 中执行耗时增至原来的 1,000 倍以上 [#87571](https://github.com/metabase/metabase/issues/87571)

### 其他

- 刷新请求未指定作用域时绑定 MCP 资源 [#87719](https://github.com/metabase/metabase/pull/87719)
