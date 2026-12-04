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

- 修复沙箱配置校验不足的问题。 [#84315](https://github.com/metabase/metabase/pull/84315)
- 修复 API 中 ex-info 异常数据的跟踪与处理问题。 [#83774](https://github.com/metabase/metabase/pull/83774)
- 修复 load-from-h2 和 dump-to-h2 复制会话的问题，现不再复制会话。 [#83914](https://github.com/metabase/metabase/pull/83914)
- 修复 SQLite 序列化数据校验不足的问题。 [#83791](https://github.com/metabase/metabase/pull/83791)
- 修复 result_metadata 处理不当的问题。 [#84195](https://github.com/metabase/metabase/pull/84195)
- 修复相关功能状态不可用时未报告沙箱和身份模拟策略的问题，现无论功能是否可用均予以报告。 [#83788](https://github.com/metabase/metabase/pull/83788)
- 修复在获授权的特定 Schema 中上传 CSV 后丢失后续上传权限的问题。 [#70292](https://github.com/metabase/metabase/issues/70292)

### 数据库

- 修复已索引实体搜索结果未排除数据库路由用户的问题。 [#82702](https://github.com/metabase/metabase/pull/82702)

### 查询

- 修复从列传递给聚合的元数据未做筛选的问题。 [#83416](https://github.com/metabase/metabase/issues/83416)
- 修复查询错误响应与日志处理不当的问题。 [#84585](https://github.com/metabase/metabase/pull/84585)
- 修复查询已有汇总时，returned-columns 未忽略 :fields 的问题。 [#83820](https://github.com/metabase/metabase/issues/83820)
- 修复查询中间件未跟踪敏感列的问题。 [#83593](https://github.com/metabase/metabase/pull/83593)
- 修复不需要 native_form 时查询响应仍保留该字段的问题。 [#83807](https://github.com/metabase/metabase/pull/83807)
- 修复数据透视表分组字段组合数未受限制的问题。 [#83882](https://github.com/metabase/metabase/pull/83882)

### 可视化

- Gdgt-3328：修复导入集合后现有自定义可视化失效的问题。 [#83808](https://github.com/metabase/metabase/issues/83808)
