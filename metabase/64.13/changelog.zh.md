# Metabase 64.13

[官方更新日志](https://www.metabase.com/changelog/64#metabase-6413)

## 升级 | 64.13

### Metabase 开源版 | 64.13

- Docker 镜像：[`metabase/metabase:v0.64.13.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.64.13.x/metabase.jar)

### Metabase 商业版 | 64.13

- Docker 镜像：[`metabase/metabase-enterprise:v1.64.13.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.64.13.x/metabase.jar)

## 改进 | 64.13

### 管理

- 仅当主机、端口、安全模式和用户名均未更改时，才复用已保存的 SMTP 密码。 [#90659](https://github.com/metabase/metabase/pull/90659)
- 安全中心现已向试用订阅开放。 [#90322](https://github.com/metabase/metabase/pull/90322)
- 新增 `admin-write-public-read` 设置可见性级别，并在登录流程更早阶段拒绝已禁用的密码登录。 [#89661](https://github.com/metabase/metabase/pull/89661)

## 错误修复 | 64.13

### 管理

- 修复包含字母数字混合片段的环境变量被错误转换，导致显示为未设置或读取错误值的问题。 [#83713](https://github.com/metabase/metabase/issues/83713)

### 性能优化

- 修复查询执行日志导出将整月数据加载至内存导致 Pod 发生 OOM 被终止的问题。 [#90006](https://github.com/metabase/metabase/pull/90006)

### 查询

- 修复在默认 `MB_DB_QUERY_TIMEOUT_MINUTES` 为 20 分钟的情况下，特定问题仍持续占用 Metabase CPU 达 10 小时的问题。 [#80261](https://github.com/metabase/metabase/issues/80261)
