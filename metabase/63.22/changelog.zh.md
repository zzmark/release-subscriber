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

- 修复沙箱响应包含列指纹的问题，现予以移除。 [#83366](https://github.com/metabase/metabase/pull/83366)
- 修复数据仓库与 RLCS 配合使用时的边界情况问题。 [#85440](https://github.com/metabase/metabase/issues/85440)
- 修复 Docker 镜像信任 emSign ECC Root CA - G3 根证书的安全问题，现不再信任该证书。 [#85066](https://github.com/metabase/metabase/pull/85066)
- 修复 HTTP 请求头校验不足的问题。 [#82509](https://github.com/metabase/metabase/pull/82509)
- 修复 metabase.PREMIUM_FEATURES_LAST_UPDATED Cookie 处理不当的问题。 [#82514](https://github.com/metabase/metabase/pull/82514)

### 数据库

- 修复 ClickHouse 兼容性问题，将相关版本更新至 26.9 / 0.11.0。 [#82869](https://github.com/metabase/metabase/issues/82869)
- 修复 JAR 清单缺少 Add-Opens 项的问题。 [#85226](https://github.com/metabase/metabase/pull/85226)
- 修复数据库连接失败后未关闭空连接池的问题。 [#84206](https://github.com/metabase/metabase/issues/84206)
- 修复 Databricks 驱动无法按配置使用 Thrift 客户端的问题。 [#79840](https://github.com/metabase/metabase/issues/79840)

### 查询

- 修复代码片段引用检查不足的问题。 [#83685](https://github.com/metabase/metabase/pull/83685)

### 仪表板

- 修复一对多连接后链式筛选约束处理异常的问题，改为使用半连接应用约束。 [#83955](https://github.com/metabase/metabase/pull/83955)

### 内容组织

- 修复发送 POST /oauth/authorize/decision 请求时携带 Referer 请求头的问题，现予以省略。 [#76305](https://github.com/metabase/metabase/issues/76305)

### 其他

- 修复 Metabot 结构化查询传递给前端的格式问题，改为以 MBQL 5 格式发送。 [#83113](https://github.com/metabase/metabase/issues/83113)
