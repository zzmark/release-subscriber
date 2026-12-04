# Metabase 63.22

[官方更新日志](https://www.metabase.com/changelog/63#metabase-6322)

## 升级 | 63.22

### Metabase 开源版 | 63.22

- Docker 镜像：[`metabase/metabase:v0.63.22.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.63.22.x/metabase.jar)

### Metabase 商业版 | 63.22

- Docker 镜像：[`metabase/metabase-enterprise:v1.63.22.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.63.22.x/metabase.jar)

## 错误修复 | 63.22

### 管理

- 从沙箱响应中移除列指纹。 [#83366](https://github.com/metabase/metabase/pull/83366)
- 处理数据仓库与 RLCS 配合使用的边界情况。 [#85440](https://github.com/metabase/metabase/issues/85440)
- Docker 镜像不再信任 emSign ECC Root CA - G3。 [#85066](https://github.com/metabase/metabase/pull/85066)
- 加强请求头校验。 [#82509](https://github.com/metabase/metabase/pull/82509)
- 改进对 metabase.PREMIUM_FEATURES_LAST_UPDATED Cookie 的处理。 [#82514](https://github.com/metabase/metabase/pull/82514)

### 数据库

- 将 ClickHouse 相关版本更新至 26.9 / 0.11.0。 [#82869](https://github.com/metabase/metabase/issues/82869)
- 在 JAR 清单中加入 Add-Opens。 [#85226](https://github.com/metabase/metabase/pull/85226)
- 连接失败后关闭空连接池。 [#84206](https://github.com/metabase/metabase/issues/84206)
- Databricks 驱动支持按配置使用 Thrift 客户端。 [#79840](https://github.com/metabase/metabase/issues/79840)

### 查询

- 加强对代码片段引用的检查。 [#83685](https://github.com/metabase/metabase/pull/83685)

### 仪表板

- 使用半连接应用一对多连接后的链式筛选约束。 [#83955](https://github.com/metabase/metabase/pull/83955)

### 内容组织

- 发送 POST /oauth/authorize/decision 请求时省略 Referer 请求头。 [#76305](https://github.com/metabase/metabase/issues/76305)

### 其他

- 将 Metabot 的结构化查询以 MBQL 5 格式发送给前端。 [#83113](https://github.com/metabase/metabase/issues/83113)
