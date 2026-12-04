# Metabase 63.21

[官方更新日志](https://www.metabase.com/changelog/63#metabase-6321)

## 升级 | 63.21

### Metabase 开源版 | 63.21

- Docker 镜像：[`metabase/metabase:v0.63.21.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.63.21.x/metabase.jar)

### Metabase 商业版 | 63.21

- Docker 镜像：[`metabase/metabase-enterprise:v1.63.21.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.63.21.x/metabase.jar)

## 改进 | 63.21

### 管理

- 在更新设置页和安全中心显示版本终止支持的横幅。 [#83276](https://github.com/metabase/metabase/pull/83276)
- 允许配置可读和可写路径。 [#81794](https://github.com/metabase/metabase/pull/81794)
- 重新设计 SAML 和 OIDC 设置页面。 [#81833](https://github.com/metabase/metabase/issues/81833)

### 数据库

- 将配置的路径限制应用于 SQLite 数据库文件。 [#83497](https://github.com/metabase/metabase/pull/83497)

## 错误修复 | 63.21

### 管理

- 加强沙箱配置校验。 [#84315](https://github.com/metabase/metabase/pull/84315)
- 改进 API 中 ex-info 数据的跟踪。 [#83774](https://github.com/metabase/metabase/pull/83774)
- load-from-h2 和 dump-to-h2 不再复制会话。 [#83914](https://github.com/metabase/metabase/pull/83914)
- 加强对 SQLite 序列化数据的校验。 [#83791](https://github.com/metabase/metabase/pull/83791)
- 改进 result_metadata 的处理。 [#84195](https://github.com/metabase/metabase/pull/84195)
- 无论相关功能是否可用，都报告沙箱和身份模拟策略。 [#83788](https://github.com/metabase/metabase/pull/83788)
- 修复在获授权的特定模式中上传 CSV 后丢失后续上传权限的问题。 [#70292](https://github.com/metabase/metabase/issues/70292)

### 数据库

- 从已索引实体的搜索结果中过滤掉经过路由的用户。 [#82702](https://github.com/metabase/metabase/pull/82702)

### 查询

- 筛选从列传递给聚合的元数据。 [#83416](https://github.com/metabase/metabase/issues/83416)
- 改进查询错误响应和日志。 [#84585](https://github.com/metabase/metabase/pull/84585)
- 如果查询已有汇总，returned-columns 会忽略 :fields。 [#83820](https://github.com/metabase/metabase/issues/83820)
- 在查询中间件中跟踪敏感列。 [#83593](https://github.com/metabase/metabase/pull/83593)
- 在不需要 native_form 时从查询响应中移除它。 [#83807](https://github.com/metabase/metabase/pull/83807)
- 限制数据透视表分组字段的组合数。 [#83882](https://github.com/metabase/metabase/pull/83882)

### 可视化

- Gdgt-3328：修复导入集合后现有自定义可视化失效的问题。 [#83808](https://github.com/metabase/metabase/issues/83808)
