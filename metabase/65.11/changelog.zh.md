# Metabase 65.11

[官方更新日志](https://www.metabase.com/changelog/65#metabase-6511)

## 升级 | 65.11

### Metabase 开源版 | 65.11

- Docker 镜像：[`metabase/metabase:v0.65.11.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.65.11.x/metabase.jar)

### Metabase 商业版 | 65.11

- Docker 镜像：[`metabase/metabase-enterprise:v1.65.11.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.65.11.x/metabase.jar)

## 改进 | 65.11

### 管理

- 仅当主机、端口、安全模式和用户名均未更改时，才复用已保存的 SMTP 密码。 [#90658](https://github.com/metabase/metabase/pull/90658)
- 安全中心现已向试用订阅开放。 [#90322](https://github.com/metabase/metabase/pull/90322)
- 新增 `admin-write-public-read` 设置可见性级别，并在登录流程更早阶段拒绝已禁用的密码登录。 [#89661](https://github.com/metabase/metabase/pull/89661)

### 数据库

- 将 Snowflake JDBC 驱动升级至 4.4.1 以修复安全漏洞，并依据网络策略校验工作负载身份（workload identity）主机。 [#90112](https://github.com/metabase/metabase/pull/90112)

### 嵌入

- 当 Base UI、SWR、`react-redux` 或 `recharts` 等 CommonJS 依赖通过 `require` 引入 React 时，数据应用在加载时不再崩溃。 [#90254](https://github.com/metabase/metabase/pull/90254)
- 数据应用在使用依赖键盘事件处理的 UI 库（如 `shadcn/ui` 的下拉选择框、菜单、对话框和组合框）时不再崩溃。 [#90198](https://github.com/metabase/metabase/pull/90198)

### AI

- Metabot 现将已保存的元数据、示例值及 SQL 与用户指令隔离区分，从而降低通过数据实施提示词注入（prompt injection）的风险。 [#90075](https://github.com/metabase/metabase/pull/90075)

## 错误修复 | 65.11

### 管理

- 修复包含字母数字混合片段的环境变量被错误转换，导致显示为未设置或读取错误值的问题。 [#83713](https://github.com/metabase/metabase/issues/83713)

### 性能优化

- 修复查询执行日志导出将整月数据加载至内存导致 Pod 发生 OOM 被终止的问题。 [#90006](https://github.com/metabase/metabase/pull/90006)
