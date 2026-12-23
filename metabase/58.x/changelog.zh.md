# Metabase 58.x

- [官方更新日志](https://www.metabase.com/changelog/58)
- [版本支持周期](https://www.metabase.com/version-support)
- 首发日期：`2025-12-17`｜支持状态：长期支持版（LTS，仍在官方支持期内）｜停止支持（EOL）：`2027-02-17`
- 整合版本（共 37 个公开版本，另含 1 个私有安全修复区间 `58.23–58.30`，按版本号降序排列）：`58.47`、`58.46`、`58.45`、`58.44`、`58.43`、`58.42`、`58.41`、`58.40`、`58.39`、`58.38`、`58.37`、`58.35`、`58.34`、`58.33`、`58.32`、`58.31`、`58.23–58.30`、`58.22`、`58.21`、`58.20`、`58.19`、`58.18`、`58.17`、`58.16`、`58.15`、`58.13`、`58.12`、`58.11`、`58.10`、`58.9`、`58.8`、`58.7`、`58.6`、`58.5`、`58.4`、`58.3`、`58.2`、`58.1`

## Metabase 58.47

[官方更新日志](https://www.metabase.com/changelog/58#metabase-5847)

### 升级 | 58.47

#### Metabase 开源版 | 58.47

- Docker 镜像： [`metabase/metabase:v0.58.47.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.58.47.x/metabase.jar)

#### Metabase 商业版 | 58.47

- Docker 镜像： [`metabase/metabase-enterprise:v1.58.47.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.58.47.x/metabase.jar)

### 改进 | 58.47

#### 管理

- 仅当主机、端口、安全模式和用户名均未更改时，才会复用已保存的 SMTP 密码 [#90660](https://github.com/metabase/metabase/pull/90660)
- 新增 admin-write-public-read 设置可见性，并在更早阶段拒绝已禁用的密码登录 [#89661](https://github.com/metabase/metabase/pull/89661)
- 安全中心现已向试用订阅开放 [#90322](https://github.com/metabase/metabase/pull/90322)

### 错误修复 | 58.47

#### 管理

- 修复包含字母数字混合段的环境变量被错误转换，导致显示为未设置或读取错误值的问题 [#83713](https://github.com/metabase/metabase/issues/83713)

## Metabase 58.46

[官方更新日志](https://www.metabase.com/changelog/58#metabase-5846)

### 升级 | 58.46

#### Metabase 开源版 | 58.46

- Docker 镜像： [`metabase/metabase:v0.58.46.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.58.46.x/metabase.jar)

#### Metabase 商业版 | 58.46

- Docker 镜像： [`metabase/metabase-enterprise:v1.58.46.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.58.46.x/metabase.jar)

### 改进 | 58.46

#### 管理

- 管理员现可通过环境变量 MB_ALLOW_CONNECTION_PARAMETERS 或系统属性 mb.allow.connection.parameters 重新允许使用受限数据库连接参数（例如 Athena 的 ConnectionProvider） [#89449](https://github.com/metabase/metabase/pull/89449)

#### 查询

- 修复较早查询阶段使用与显式关联相同的外键时隐式关联列的检测问题 [#89771](https://github.com/metabase/metabase/pull/89771)

### 错误修复 | 58.46

#### 管理

- 修复取消 Cloud 迁移后调度器停止且不再重启的问题 [#84138](https://github.com/metabase/metabase/issues/84138)
- 修复在启用连接模拟的数据库上执行自定义数据操作（Action）失败并报错“Must be a single select statement”的问题 [#73396](https://github.com/metabase/metabase/pull/73396)

## Metabase 58.45

[官方更新日志](https://www.metabase.com/changelog/58#metabase-5845)

### 升级 | 58.45

#### Metabase 开源版 | 58.45

- Docker 镜像： [`metabase/metabase:v0.58.45.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.58.45.x/metabase.jar)

#### Metabase 商业版 | 58.45

- Docker 镜像： [`metabase/metabase-enterprise:v1.58.45.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.58.45.x/metabase.jar)

### 改进 | 58.45

#### 其他

- 优化订阅退订行为 [#88864](https://github.com/metabase/metabase/pull/88864)

### 错误修复 | 58.45

#### 管理

- 修复管理员升级到版本 X 后安全中心仍提示“更新至 X 或更高版本”的问题 [#85765](https://github.com/metabase/metabase/issues/85765)
- 修复取消隐藏表后导致序列化导入失败的问题 [#77628](https://github.com/metabase/metabase/issues/77628)

## Metabase 58.44

[官方更新日志](https://www.metabase.com/changelog/58#metabase-5844)

### 升级 | 58.44

#### Metabase 开源版 | 58.44

- Docker 镜像： [`metabase/metabase:v0.58.44.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.58.44.x/metabase.jar)

#### Metabase 商业版 | 58.44

- Docker 镜像： [`metabase/metabase-enterprise:v1.58.44.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.58.44.x/metabase.jar)

### 错误修复 | 58.44

#### 管理

- 修复取消隐藏表后导致序列化导入失败的问题 [#77628](https://github.com/metabase/metabase/issues/77628)
- 修复安全中心在拉取安全公告失败时忽略错误并仍更新 `last_checked_at` 的问题 [#86907](https://github.com/metabase/metabase/issues/86907)

## Metabase 58.43

[官方更新日志](https://www.metabase.com/changelog/58#metabase-5843)

### 升级 | 58.43

#### Metabase 开源版 | 58.43

- Docker 镜像： [`metabase/metabase:v0.58.43.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.58.43.x/metabase.jar)

#### Metabase 商业版 | 58.43

- Docker 镜像： [`metabase/metabase-enterprise:v1.58.43.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.58.43.x/metabase.jar)

### 改进 | 58.43

#### 管理

- 重置密码时，新密码必须与当前密码不同 [#86023](https://github.com/metabase/metabase/pull/86023)

#### 嵌入

- 在允许的 iframe 主机匹配中强制执行域名边界校验 [#87466](https://github.com/metabase/metabase/pull/87466)

### 错误修复 | 58.43

#### 管理

- 修复自 63.19 和 64.1 起自定义地图无法从内部主机加载 GeoJSON 的问题 [#87819](https://github.com/metabase/metabase/issues/87819)
- 修复对从未加密过的数据库运行 enable-encryption 失败的问题 [#82786](https://github.com/metabase/metabase/issues/82786)

#### 数据库

- 修复共享同一应用数据库的多个实例或 Pod 之间未合并 sync_schema 请求而导致并发执行的问题 [#87018](https://github.com/metabase/metabase/issues/87018)

## Metabase 58.42

[官方更新日志](https://www.metabase.com/changelog/58#metabase-5842)

### 升级 | 58.42

#### Metabase 开源版 | 58.42

- Docker 镜像： [`metabase/metabase:v0.58.42.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.58.42.x/metabase.jar)

#### Metabase 商业版 | 58.42

- Docker 镜像： [`metabase/metabase-enterprise:v1.58.42.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.58.42.x/metabase.jar)

### 改进 | 58.42

- 缓解 CVE-2026-114938 安全漏洞 [#87462](https://github.com/metabase/metabase/pull/87462)
- 将 MongoDB Java 驱动升级至 5.12+，以完整兼容 MongoDB 9.0 [#87472](https://github.com/metabase/metabase/issues/87472)

## Metabase 58.41

[官方更新日志](https://www.metabase.com/changelog/58#metabase-5841)

### 升级 | 58.41

#### Metabase 开源版 | 58.41

- Docker 镜像： [`metabase/metabase:v0.58.41.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.58.41.x/metabase.jar)

#### Metabase 商业版 | 58.41

- Docker 镜像： [`metabase/metabase-enterprise:v1.58.41.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.58.41.x/metabase.jar)

### 改进 | 58.41

- 在根集合中移动或创建卡片、文档或集合时，现要求具备根集合的写入权限 [#86225](https://github.com/metabase/metabase/pull/86225)
- 为“所有租户用户”组对新添加的数据库默认授予最小访问权限 [#86277](https://github.com/metabase/metabase/pull/86277)

### 错误修复 | 58.41

#### 管理

- 修复设置 MB_JWT_GROUP_SYNC=true 时 JWT 组同步开关仍显示关闭的问题 [#82849](https://github.com/metabase/metabase/issues/82849)
- 修复 `security-advisory-match` 审计事件不包含任何信息的问题 [#86303](https://github.com/metabase/metabase/issues/86303)
- 修复带 URL 扫描功能的邮件安全扫描服务意外将用户退订 Metabase 邮件订阅、告警和通知的问题 [#83690](https://github.com/metabase/metabase/issues/83690)

#### 嵌入

- 修复验证新设置的令牌前未清除令牌缓存的问题（回溯至 v58） [#85058](https://github.com/metabase/metabase/pull/85058)

#### 仪表板

- 修复联动筛选器可选值查询可能关联每张卡片的源表，导致行数膨胀直至超时的问题 [#87098](https://github.com/metabase/metabase/issues/87098)
- 修复存在两个指向同一张表的外键时，联动筛选器可选值使用错误外键的问题 [#85225](https://github.com/metabase/metabase/issues/85225)

## Metabase 58.40

[官方更新日志](https://www.metabase.com/changelog/58#metabase-5840)

### 升级 | 58.40

#### Metabase 开源版 | 58.40

- Docker 镜像： [`metabase/metabase:v0.58.40.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.58.40.x/metabase.jar)

#### Metabase 商业版 | 58.40

- Docker 镜像： [`metabase/metabase-enterprise:v1.58.40.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.58.40.x/metabase.jar)

### 改进 | 58.40

#### 管理

- 导入以其他语言导出的 Library 集合时，不再因“Cannot update properties on a semantic layer collection”而失败 [#86276](https://github.com/metabase/metabase/pull/86276)

#### 其他

- 安全中心：在安全公告中支持匹配补丁版本号 [#86349](https://github.com/metabase/metabase/pull/86349)

### 错误修复 | 58.40

#### 管理

- 修复带 URL 扫描功能的邮件安全扫描服务意外将用户退订 Metabase 邮件订阅、告警和通知的问题 [#83690](https://github.com/metabase/metabase/issues/83690)
- 修复关联存在同名字段的 SQL 沙箱表时失败的问题 [#74173](https://github.com/metabase/metabase/issues/74173)

#### 查询

- 修复编译 /api/dataset/native 时应用默认行数限制的问题（release-x.58.x） [#86252](https://github.com/metabase/metabase/pull/86252)

#### 仪表板

- 修复存在两个指向同一张表的外键时，联动筛选器可选值使用错误外键的问题 [#85225](https://github.com/metabase/metabase/issues/85225)

#### 文档

- 修复在仪表板中链接到文档后导致远程同步和序列化导入失败的问题 [#86232](https://github.com/metabase/metabase/issues/86232)

## Metabase 58.39

[官方更新日志](https://www.metabase.com/changelog/58#metabase-5839)

### 升级 | 58.39

#### Metabase 开源版 | 58.39

- Docker 镜像： [`metabase/metabase:v0.58.39.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.58.39.x/metabase.jar)

#### Metabase 商业版 | 58.39

- Docker 镜像： [`metabase/metabase-enterprise:v1.58.39.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.58.39.x/metabase.jar)

### 改进 | 58.39

#### 管理

- 批量更新表时现遵循 collection_id 和 field_order，同时多个 API 错误现返回正确的 HTTP 状态码而非 500 [#85311](https://github.com/metabase/metabase/pull/85311)
- 更严格地校验 MB_PGVECTOR_DB_URL，拒绝格式错误的 URL，且不再在解析错误中回显被拒绝的值 [#85900](https://github.com/metabase/metabase/pull/85900)
- 连接模拟现会校验每个原生查询阶段（包括作为关联源的原生查询），并在驱动缺少校验器时拒绝执行原生查询 [#84202](https://github.com/metabase/metabase/pull/84202)

#### 数据库

- 用于构建 JDBC URL 的数据库连接字段（host、port、db、catalog、account）现拒绝原始或百分号编码形式的 ?、&、;、# 字符 [#85741](https://github.com/metabase/metabase/pull/85741)

### 错误修复 | 58.39

#### 管理

- 修复租户属性和成员数量向非超级用户暴露，以及订阅收件人和 Slack 目录未按租户隔离的问题 [#81765](https://github.com/metabase/metabase/pull/81765)
- 修复为另一张表添加 RCLS 时导致已配置表的 RCLS 规则被反转的问题 [#85440](https://github.com/metabase/metabase/issues/85440)

#### 数据库

- 修复连接模拟查询校验导致单次查询增加 10–40 秒延迟的问题 [#85833](https://github.com/metabase/metabase/issues/85833)
- 修复 ClickHouse 驱动与 ClickHouse 26.9 不兼容的问题 [#82869](https://github.com/metabase/metabase/issues/82869)

#### AI

- 修复受行级沙箱限制的用户在每次 `/api/dataset` 响应中都会收到包含隐藏行的未过滤列指纹的问题 [#83366](https://github.com/metabase/metabase/pull/83366)

#### 查询

- 修复包含无默认值必填变量的 SQL 问题在保存时丢失列元数据的问题 [#83734](https://github.com/metabase/metabase/issues/83734)

## Metabase 58.38

[官方更新日志](https://www.metabase.com/changelog/58#metabase-5838)

### 升级 | 58.38

#### Metabase 开源版 | 58.38

- Docker 镜像： [`metabase/metabase:v0.58.38.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.58.38.x/metabase.jar)

#### Metabase 商业版 | 58.38

- Docker 镜像： [`metabase/metabase-enterprise:v1.58.38.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.58.38.x/metabase.jar)

### 改进 | 58.38

### 错误修复 | 58.38

#### 管理

- 修复数据仓库（DWH）与 RCLS 的边界情况问题 [#85440](https://github.com/metabase/metabase/issues/85440)
- 修复沙箱响应中未移除列指纹的问题 [#83366](https://github.com/metabase/metabase/pull/83366)
- 修复 Docker 镜像中仍信任 emSign ECC Root CA - G3 根证书的问题 [#85066](https://github.com/metabase/metabase/pull/85066)
- 修复请求头校验不完善的问题 [#82509](https://github.com/metabase/metabase/pull/82509)

#### 数据库

- 修复 ClickHouse 驱动兼容性问题（将 ClickHouse 版本升级至 26.9 / 0.11.0） [#82869](https://github.com/metabase/metabase/issues/82869)
- 修复 JAR 清单缺少 Add-Opens 条目的问题 [#85226](https://github.com/metabase/metabase/pull/85226)
- 修复连接失败后未关闭空连接池的问题 [#84206](https://github.com/metabase/metabase/issues/84206)
- 修复数据库名称包含下划线时 Athena 同步缓慢的问题 [#84583](https://github.com/metabase/metabase/pull/84583)

#### 查询

- 修复代码片段引用检查不完善的问题 [#83685](https://github.com/metabase/metabase/pull/83685)
- 修复列元数据过度流入聚合结果的问题 [#83416](https://github.com/metabase/metabase/issues/83416)
- 修复存在汇总时 returned-columns 未忽略 :fields 的问题 [#83820](https://github.com/metabase/metabase/issues/83820)

## Metabase 58.37

[官方更新日志](https://www.metabase.com/changelog/58#metabase-5837)

### 升级 | 58.37

#### Metabase 开源版 | 58.37

- Docker 镜像： [`metabase/metabase:v0.58.37.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.58.37.x/metabase.jar)

#### Metabase 商业版 | 58.37

- Docker 镜像： [`metabase/metabase-enterprise:v1.58.37.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.58.37.x/metabase.jar)

### 改进 | 58.37

#### 管理

- 在更新设置页和安全中心添加 EOL 横幅提示 [#83276](https://github.com/metabase/metabase/pull/83276)
- 支持配置可读/可写路径 [#81794](https://github.com/metabase/metabase/pull/81794)

#### 数据库

- 将已配置的路径限制应用于 SQLite 数据库文件 [#83497](https://github.com/metabase/metabase/pull/83497)

### 错误修复 | 58.37

#### 管理

- 修复 API 异常信息 ex-info 追踪不准确的问题 [#83774](https://github.com/metabase/metabase/pull/83774)
- 修复 load-from-h2 和 dump-to-h2 仍复制会话数据的问题 [#83914](https://github.com/metabase/metabase/pull/83914)
- 修复 SQLite 序列化校验不充分的问题 [#83791](https://github.com/metabase/metabase/pull/83791)
- 修复 result_metadata 处理异常的问题 [#84195](https://github.com/metabase/metabase/pull/84195)
- 修复在功能可用性受限时未如实上报沙箱和连接模拟策略的问题 [#83788](https://github.com/metabase/metabase/pull/83788)
- 修复非标准请求误用持久化模型缓存的问题 [#82579](https://github.com/metabase/metabase/pull/82579)

#### 数据库

- 修复同步过程展开同步用户无权读取的 JSON 列的问题 [#83790](https://github.com/metabase/metabase/issues/83790)
- 修复受路由限制的用户仍出现在索引实体搜索结果中的问题 [#82702](https://github.com/metabase/metabase/pull/82702)
- 修复 SQLite 加载处理不完善的问题 [#83285](https://github.com/metabase/metabase/pull/83285)
- 修复文件访问未受内容策略控制的问题 [#83156](https://github.com/metabase/metabase/pull/83156)
- 修复 Snowflake 和 Databricks 配置校验不足的问题 [#83126](https://github.com/metabase/metabase/pull/83126)

#### 查询

- 修复查询错误响应和日志输出不完善的问题 [#84585](https://github.com/metabase/metabase/pull/84585)
- 修复查询中间件未正确追踪敏感列的问题 [#83593](https://github.com/metabase/metabase/pull/83593)
- 修复查询响应在无需返回时仍包含 native_form 的问题 [#83807](https://github.com/metabase/metabase/pull/83807)
- 修复未限制透视表分组维度组合数的问题 [#83882](https://github.com/metabase/metabase/pull/83882)

## Metabase 58.35

[官方更新日志](https://www.metabase.com/changelog/58#metabase-5835)

### 升级 | 58.35

#### Metabase 开源版 | 58.35

- Docker 镜像： [`metabase/metabase:v0.58.35.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.58.35.x/metabase.jar)

#### Metabase 商业版 | 58.35

- Docker 镜像： [`metabase/metabase-enterprise:v1.58.35.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.58.35.x/metabase.jar)

### 改进 | 58.35

#### 管理

- 当自托管实例运行存在高危漏洞的 Metabase 版本时，向管理员显示不可关闭的“立即升级”警告横幅 [#82214](https://github.com/metabase/metabase/pull/82214)
- 在使用情况分析中记录数据操作（Action）的执行情况 [#82257](https://github.com/metabase/metabase/pull/82257)

#### 嵌入

- 当宿主应用运行 React 18 时由 SDK 发出警告，提示未来版本将要求 React 19 [#82432](https://github.com/metabase/metabase/pull/82432)

### 错误修复 | 58.35

#### 管理

- 修复一处安全问题：pgvector/语义搜索数据库凭据可能以明文形式暴露在应用日志中 [#82930](https://github.com/metabase/metabase/pull/82930)
- 修复一处权限绕过问题：嵌套私有卡片的可读卡片可能通过参数值来源配置泄漏私有卡片的数据 [#82600](https://github.com/metabase/metabase/pull/82600)
- 修复权限错误消息中被拦截表的 ID 使用千位分隔符格式化的问题 [#82772](https://github.com/metabase/metabase/pull/82772)
- 修复非管理员用户无法创建告警的问题 [#78101](https://github.com/metabase/metabase/issues/78101)
- 修复 Auth0 单点登出（SLO）失败的问题：需在 SAML 单点登出请求中包含 `SessionIndex` [#77837](https://github.com/metabase/metabase/issues/77837)

#### 数据库

- 修复 Metabase 错误解析用户自定义数据类型别名、使用别名而非底层类型的问题 [#62335](https://github.com/metabase/metabase/issues/62335)

#### 运维

- 修复自适应缓存策略忽略“最短查询时长”而缓存所有查询的问题 [#78340](https://github.com/metabase/metabase/issues/78340)

#### 嵌入

- 修复一处安全问题：嵌入仪表板仍可能返回已归档（移入回收站）卡片的数据 [#82529](https://github.com/metabase/metabase/pull/82529)

#### 查询

- 修复在大型 Schema 下 SQL 编辑器按键响应比 54 之前版本（Ace 编辑器）慢约 2 倍且显示结果时更卡顿的问题 [#77377](https://github.com/metabase/metabase/issues/77377)

#### 可视化

- 修复类别映射被重复处理两次导致订阅条形图报错“Series not found”的问题 [#82654](https://github.com/metabase/metabase/issues/82654)

#### 内容组织

- 修复尚无个人集合的新实例（例如纯 API 密钥部署）调用 GET /api/collection 返回 500 错误的问题 [#83130](https://github.com/metabase/metabase/pull/83130)

## Metabase 58.34

[官方更新日志](https://www.metabase.com/changelog/58#metabase-5834)

### 升级 | 58.34

#### Metabase 开源版 | 58.34

- Docker 镜像： [`metabase/metabase:v0.58.34.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.58.34.x/metabase.jar)

#### Metabase 商业版 | 58.34

- Docker 镜像： [`metabase/metabase-enterprise:v1.58.34.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.58.34.x/metabase.jar)

### 改进 | 58.34

#### 管理

- 新增 MB_DISABLE_LEGACY_STARTUP_ENCRYPTION 选项，在存在旧版明文数据时拒绝启动而非自动加密 [#82097](https://github.com/metabase/metabase/pull/82097)
- 加密订阅和提醒的收件人信息，并在发送时强制检查允许名单 [#81227](https://github.com/metabase/metabase/pull/81227)

#### 性能优化

- 优化 fix-sql-params 正则表达式 [#81893](https://github.com/metabase/metabase/pull/81893)

### 错误修复 | 58.34

#### 管理

- 修复列值与用户属性无法比较时简单 RCLS 失效开放（fail open）、暴露全部数据行的问题 [#81821](https://github.com/metabase/metabase/issues/81821)

#### 运维

- 修复因 dump/load 复制列表遗漏 transform 表导致 load-from-h2 违反 fk_metabase_table_transform_id 外键约束失败的问题 [#78704](https://github.com/metabase/metabase/issues/78704)
- 修复 JAR 文件位于包含空格的路径时 Metabase 初始化失败的问题 [#81733](https://github.com/metabase/metabase/issues/81733)

#### 查询

- 修复问题存在未选定列时透视表失败的问题 [#81203](https://github.com/metabase/metabase/issues/81203)
- 修复关联两张存在同名列的沙箱表时缺少 desired-alias->escaped 的问题 [#70233](https://github.com/metabase/metabase/issues/70233)

## Metabase 58.33

[官方更新日志](https://www.metabase.com/changelog/58#metabase-5833)

### 升级 | 58.33

#### Metabase 开源版 | 58.33

- Docker 镜像： [`metabase/metabase:v0.58.33.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.58.33.x/metabase.jar)

#### Metabase 商业版 | 58.33

- Docker 镜像： [`metabase/metabase-enterprise:v1.58.33.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.58.33.x/metabase.jar)

### 改进 | 58.33

#### 管理

- 新增 MB_DISABLE_LEGACY_STARTUP_ENCRYPTION 选项，在存在旧版明文数据时拒绝启动而非自动加密 [#82097](https://github.com/metabase/metabase/pull/82097)
- 加密订阅和提醒的收件人信息，并在发送时强制检查允许名单 [#81227](https://github.com/metabase/metabase/pull/81227)
- 启动阶段加密旧版明文数据时发出警告，并确保数据库迁移不再遗留明文 [#81898](https://github.com/metabase/metabase/pull/81898)
- 将设置项值按设置名加密存储 [#81751](https://github.com/metabase/metabase/pull/81751)
- 仅从已认证的超级用户请求推导 site-url [#81130](https://github.com/metabase/metabase/pull/81130)

#### 数据库

- 尝试将转换的目标表更改为其源表之一时显示错误提示 [#81676](https://github.com/metabase/metabase/pull/81676)

#### 性能优化

- 优化 fix-sql-params 正则表达式 [#81893](https://github.com/metabase/metabase/pull/81893)
- 未设置任何参数时不访问数据仓库（DWH）服务器 [#81727](https://github.com/metabase/metabase/pull/81727)

#### 运维

- 向用户显示 HTTP 500 响应正文中的错误信息 [#74693](https://github.com/metabase/metabase/pull/74693)
- 转义用户提供搜索字符串中的 LIKE 元字符 [#81161](https://github.com/metabase/metabase/pull/81161)

#### 嵌入

- 校验嵌入式 SAML 弹窗来源 [#80494](https://github.com/metabase/metabase/pull/80494)
- 清理嵌入相关设置 [#81452](https://github.com/metabase/metabase/pull/81452)

### 错误修复 | 58.33

#### 数据库

- 修复 MongoDB 中对关联（`$lookup`）集合嵌套字段的映射（`$project`）无效的问题 [#81546](https://github.com/metabase/metabase/issues/81546)
- 修复未在所有 sql-jdbc 驱动上强制限制连接模拟查询为单语句执行的问题 [#81653](https://github.com/metabase/metabase/pull/81653)
- 修复 SQL Server 驱动始终发送 instanceName 导致连接 Microsoft Fabric / Synapse Serverless 失败的问题 [#81270](https://github.com/metabase/metabase/issues/81270)

#### 嵌入

- 修复过期的会话 Cookie 覆盖有效嵌入会话请求头的问题 [#81132](https://github.com/metabase/metabase/issues/81132)

#### 查询

- 修复模型自定义列名在已保存的问题中无法持久化的问题 [#65532](https://github.com/metabase/metabase/issues/65532)
- Redshift：修复“true”被当作布尔值处理，导致与 character varying 比较失败（operator does not exist: character varying = boolean）的问题 [#80004](https://github.com/metabase/metabase/issues/80004)
- 修复当字段同时用于关联和汇总时，仪表板时间分组筛选器在问题中匹配到错误字段的问题 [#80098](https://github.com/metabase/metabase/issues/80098)
- 修复 /native API 响应未返回 MongoDB 集合名称的问题 [#80918](https://github.com/metabase/metabase/pull/80918)

## Metabase 58.32

[官方更新日志](https://www.metabase.com/changelog/58#metabase-5832)

### 升级 | 58.32

#### Metabase 开源版 | 58.32

- Docker 镜像： [`metabase/metabase:v0.58.32.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.58.32.x/metabase.jar)

#### Metabase 商业版 | 58.32

- Docker 镜像： [`metabase/metabase-enterprise:v1.58.32.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.58.32.x/metabase.jar)

### 改进 | 58.32

#### 管理

- 如果应用数据库已有数据，启动时不再自动对其进行加密；请改用新增的 `enable-encryption` 命令 [#81237](https://github.com/metabase/metabase/pull/81237)

#### 数据库

- 所有目标 Schema 均已明确指定名称时，在服务端筛选 Schema 以提升性能 [#81250](https://github.com/metabase/metabase/pull/81250)
- 优化值编译逻辑以提升 MongoDB 查询性能与可靠性 [#80509](https://github.com/metabase/metabase/pull/80509)

#### 嵌入

- 嵌入功能现支持指定多个备用字体 [#80442](https://github.com/metabase/metabase/pull/80442)

#### 运维

- 启动时自动加密静态加密列中残留的明文值 [#81498](https://github.com/metabase/metabase/pull/81498)
- 性能分析包现包含完整日志输出，便于排查问题 [#80848](https://github.com/metabase/metabase/pull/80848)

#### 查询

- 加载数据时减少不必要的服务器往返请求，以提升性能 [#80958](https://github.com/metabase/metabase/pull/80958)

### 错误修复 | 58.32

#### 管理

- 修复具有表级权限的非管理员用户调用数据库元数据端点出错的问题 [#81397](https://github.com/metabase/metabase/pull/81397)
- 修复序列化导出指定的目标集合 ID 不存在时未返回清晰可操作错误信息的问题 [#80809](https://github.com/metabase/metabase/pull/80809)
- 修复一处安全问题：即使禁用了问题报告，仍可通过 Slack 发送报告且未正确校验发送者身份 [#80467](https://github.com/metabase/metabase/pull/80467)
- 修复权限校验问题，确保还原数据模型修订版本时会校验对目标表的访问权限 [#80553](https://github.com/metabase/metabase/pull/80553)
- 修复一处安全问题：JWT SSO 组同步在登录时可能因构造的组声明而允许执行任意 SQL [#80615](https://github.com/metabase/metabase/pull/80615)
- 修复测试发送订阅时未要求订阅应用权限的问题 [#80136](https://github.com/metabase/metabase/pull/80136)
- 修复一处安全问题：将连接模拟角色设置为驱动的默认角色哨兵值可能导致连接重置为管理员级访问权限 [#80616](https://github.com/metabase/metabase/pull/80616)
- 修复一处安全问题：更新通知时可能绕过权限检查而覆盖或删除邮件模板 [#80469](https://github.com/metabase/metabase/pull/80469)
- 修复一处安全问题，防止无原生查询权限的用户创建或运行原生 SQL 查询数据操作（Action） [#80612](https://github.com/metabase/metabase/pull/80612)
- 修复一处数据泄漏问题：当所有现有表均启用行级安全/沙箱时，新同步的表可能绕过相关限制 [#78735](https://github.com/metabase/metabase/pull/78735)
- 修复多处安全问题：在内容端点强制执行权限检查与校验，防止未授权 SQL 访问和仪表板损坏 [#80277](https://github.com/metabase/metabase/pull/80277)
- 修复转换修订历史可能向未授权用户暴露过往源查询和数据库 ID 的问题 [#80088](https://github.com/metabase/metabase/pull/80088)
- 修复发送通知或使用内联渠道未校验写入权限、可能导致未授权访问卡片数据的问题 [#80069](https://github.com/metabase/metabase/pull/80069)

#### 数据库

- 修复 ClickHouse 在嵌套源查询上按周、月、季度或年分桶时报错的问题 [#79648](https://github.com/metabase/metabase/issues/79648)
- 修复 Postgres 查询中使用当前时间筛选器时未正确处理转换后时区的问题 [#80155](https://github.com/metabase/metabase/issues/80155)
- 修复 ClickHouse 日期筛选器忽略报表时区的问题，现正确发送 session_timezone 设置 [#79671](https://github.com/metabase/metabase/issues/79671)
- 修复 Databricks JDBC 驱动自动重试引发意外查询失败的问题（已禁用自动重试） [#81231](https://github.com/metabase/metabase/pull/81231)
- 修复浏览无 Schema 层级的数据库表时加载多余字段导致的性能问题 [#79101](https://github.com/metabase/metabase/pull/79101)
- 修复添加数据库时服务端处理数据库元数据存在 SSRF 相关安全隐患的问题 [#79181](https://github.com/metabase/metabase/pull/79181)
- 修复 BigQuery 查询参数未将 BigInteger 值正确映射为 INT64 的问题 [#78844](https://github.com/metabase/metabase/pull/78844)
- 修复远程数据库同步期间可能发生死锁的问题 [#80212](https://github.com/metabase/metabase/pull/80212)
- 修复 SQL Server 中 datetimeoffset 列的相对日期筛选器（如“今天”）未正确遵循报表时区的问题 [#78612](https://github.com/metabase/metabase/issues/78612)

#### 嵌入

- 修复公开和嵌入端点中 param_fields 未仅限于公开 Field 列及已启用参数的问题 [#81383](https://github.com/metabase/metabase/pull/81383)
- 修复 SAML 登录弹窗不支持 Embedding SDK 目标导致基于 SDK 的嵌入中 SSO 失效的问题 [#80479](https://github.com/metabase/metabase/pull/80479)

#### 内容组织

- 修复通过 PUT /api/notification/:id 更新通知且请求正文未携带 :id 时会删除并重建通知、进而导致 404 的问题 [#79821](https://github.com/metabase/metabase/pull/79821)
- 修复评论和 @提及可能绕过权限检查、跨访问边界暴露用户或文档信息的安全问题 [#80142](https://github.com/metabase/metabase/pull/80142)

#### 查询

- 修复标识符引号错误导致查询执行信息保存失败的问题 [#74468](https://github.com/metabase/metabase/issues/74468)
- 修复移除默认行数限制后 MongoDB 原生查询预览侧栏异常的问题 [#80395](https://github.com/metabase/metabase/pull/80395)

#### 报表

- 修复通知邮件中参数和标题文本未正确转义的问题 [#80055](https://github.com/metabase/metabase/pull/80055)
- 修复邮件通知和仪表板订阅中允许不安全链接协议及收件人范围控制不当的安全问题 [#80597](https://github.com/metabase/metabase/pull/80597)

## Metabase 58.31

[官方更新日志](https://www.metabase.com/changelog/58#metabase-5831)

### 升级 | 58.31

#### Metabase 开源版 | 58.31

- Docker 镜像： [`metabase/metabase:v0.58.31.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.58.31.x/metabase.jar)

#### Metabase 商业版 | 58.31

- Docker 镜像： [`metabase/metabase-enterprise:v1.58.31.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.58.31.x/metabase.jar)

### 发布说明 | 58.31

本版本聚焦于加固 Metabase 安全性。其中多项变更此前已包含在仅以 JAR 和 Docker 镜像形式发布的小版本中。

部分安全措施要求我们对 Metabase 引入破坏性变更。

**破坏性变更**包括：

- 我们不再支持以未文档化的方式，或以 Metabase 前端并非严格必需的方式调用 Metabase API
  - 其中一项较重要的 API 变更是，`/api/card/{card-id}/query/{export-format}` 端点现要求 `parameters` 数组中的每个参数都提供非空的 `id`。参数 ID 可从卡片的参数数组条目中获取：`GET /api/card/{card-id}` 会返回一个 parameters 数组，其中每个条目包含 id（UUID）、slug 和 target，因此你可以一次性将筛选器名称映射到对应 ID 并复用。
- 用户现必须对问题所依赖的一切对象（包括模型、指标及其他问题）整条依赖链均具备“查看”集合权限。
  - 如果该依赖链中任意依赖项位于用户缺少“查看”权限的集合中，卡片现会执行失败并返回权限错误，指出其无权访问的对象。
- 序列化导出不再包含数据库密钥。既有导入流程仍可正常工作。

### 其他改进 | 58.31

- 改进安全公告通知中版本范围的展示方式 [#78649](https://github.com/metabase/metabase/pull/78649)

### 错误修复 | 58.31

#### 管理

- 修复 v1.58 中出现 SC-2026-015 误报通知的问题 [#79404](https://github.com/metabase/metabase/issues/79404)

#### 数据库

- 修复启用多目录的大型 Databricks 实例中 IN 元组比较拖慢字段同步（每个 Schema 耗时约 3.5 分钟）的问题 [#79504](https://github.com/metabase/metabase/issues/79504)

#### 嵌入

- 修复嵌入应用中无法复制到剪贴板的问题 [#80067](https://github.com/metabase/metabase/issues/80067)
- Embedding SDK：修复在仪表板中调整表格列宽导致卡片崩溃并报错“Maximum update depth exceeded”（ResizeObserver → setState 循环）的问题 [#78557](https://github.com/metabase/metabase/issues/78557)

#### 运维

- 修复查询超时时返回晦涩错误“query_processor.middleware.cache Error processing query: Assert failed: (some? %)”的问题 [#66655](https://github.com/metabase/metabase/issues/66655)
- 修复 /api/collection 端点性能低下的问题 [#79073](https://github.com/metabase/metabase/pull/79073)

#### 查询

- 修复 Customer RCLS 权限组中的用户无法使用指标的问题 [#76044](https://github.com/metabase/metabase/issues/76044)

## Metabase 58.23 - 58.30

[官方更新日志](https://www.metabase.com/changelog/58#metabase-5823---5830)

Metabase 58.23–58.30 为聚焦安全加固的私有发布版本。58.23–58.30 中的全部变更均已合入公开版本 Metabase 58.31。

## Metabase 58.22

[官方更新日志](https://www.metabase.com/changelog/58#metabase-5822)

### 升级 | 58.22

#### Metabase 开源版 | 58.22

- Docker 镜像： [`metabase/metabase:v0.58.22.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.58.22.x/metabase.jar)

#### Metabase 商业版 | 58.22

- Docker 镜像： [`metabase/metabase-enterprise:v1.58.22.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.58.22.x/metabase.jar)

### 错误修复 | 58.22

**数据库**

- 修复出现“Ambiguous URI path separator”错误的问题 ([#77353](https://github.com/metabase/metabase/issues/77353))

**报表**

- 修复仪表板订阅勾选“仅发送附件（无图表）”时仍运行所有卡片而非仅运行附件卡片的问题 ([#77081](https://github.com/metabase/metabase/issues/77081))
- 修复仪表板订阅中仅在邮件正文显示的卡片仍按约 100 万行的附件行数上限而非交互显示上限运行的问题 ([#77082](https://github.com/metabase/metabase/issues/77082))

**其他**

- 修复 JWT SSO 配合多租户使用时，携带现有租户有效 `@tenant` 声明的 JWT 间歇性创建非租户（内部）用户的问题 ([#78413](https://github.com/metabase/metabase/issues/78413))

## Metabase 58.21

[官方更新日志](https://www.metabase.com/changelog/58#metabase-5821)

### 升级 | 58.21

#### Metabase 开源版 | 58.21

- Docker 镜像： [`metabase/metabase:v0.58.21.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.58.21.x/metabase.jar)

#### Metabase 商业版 | 58.21

- Docker 镜像： [`metabase/metabase-enterprise:v1.58.21.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.58.21.x/metabase.jar)

### 改进 | 58.21

- 改进通知 Schema 的人工可读校验提示 ([#77922](https://github.com/metabase/metabase/issues/77922))

### 错误修复 | 58.21

**内容组织**

- 修复“搜索 Metabase 文档”链接在悬停时错误显示下划线的问题 ([#77645](https://github.com/metabase/metabase/issues/77645))

**其他**

- 修复缓存刷新失败（例如结果过大）后未释放刷新租约并持续返回陈旧缓存的问题 ([#78075](https://github.com/metabase/metabase/issues/78075))
- 修复远程同步报错时错误信息缺少导入失败内容详情的问题 ([#68706](https://github.com/metabase/metabase/issues/68706))

## Metabase 58.20

[官方更新日志](https://www.metabase.com/changelog/58#metabase-5820)

### 升级 | 58.20

#### Metabase 开源版 | 58.20

- Docker 镜像： [`metabase/metabase:v0.58.20.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.58.20.x/metabase.jar)

#### Metabase 商业版 | 58.20

- Docker 镜像： [`metabase/metabase-enterprise:v1.58.20.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.58.20.x/metabase.jar)

## Metabase 58.19

[官方更新日志](https://www.metabase.com/changelog/58#metabase-5819)

### 升级 | 58.19

#### Metabase 开源版 | 58.19

- Docker 镜像： [`metabase/metabase:v0.58.19.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.58.19.x/metabase.jar)

#### Metabase 商业版 | 58.19

- Docker 镜像： [`metabase/metabase-enterprise:v1.58.19.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.58.19.x/metabase.jar)

### 改进 | 58.19

**数据库**

- 配置 SQL Server 数据库时现会校验输入的附加连接选项，以便及时暴露拼写错误，避免产生令人困惑的连接失败 ([#76293](https://github.com/metabase/metabase/issues/76293))
- 将 PostgreSQL 驱动升级至 42.7.12 ([#77181](https://github.com/metabase/metabase/issues/77181))

**其他**

- “Request canceled before finishing”日志条目现包含 HTTP 方法、路径和 IP 地址，便于定位被取消的请求 ([#76758](https://github.com/metabase/metabase/issues/76758))
- 将 Handlebars 库升级至 4.5.3 ([#77134](https://github.com/metabase/metabase/issues/77134))

### 错误修复 | 58.19

**管理**

- 修复当表包含指向第二张表的外键且用户缺少第二张表的“创建查询”权限时，查询该表失败的问题 ([#76710](https://github.com/metabase/metabase/issues/76710))
- 修复受行列级安全（RCLS）限制的权限组用户无法使用指标的问题 ([#76044](https://github.com/metabase/metabase/issues/76044))
- 修复实例在搜索索引重建任务上无限期挂起（不崩溃、健康检查正常但定时任务失灵）的问题 ([#74954](https://github.com/metabase/metabase/issues/74954))

**数据库**

- 修复 MongoDB 上包含两次关联的查询报错“invalid character for a variable name: ':'”的问题 ([#76722](https://github.com/metabase/metabase/issues/76722))

**仪表板**

- 修复远程同步集合中的仪表板筛选器不显示下拉菜单的问题 ([#76249](https://github.com/metabase/metabase/issues/76249))
- 修复通过仪表板卡片的可视化选项隐藏表格列后，点击“完成”未能持久化保存的问题 ([#76136](https://github.com/metabase/metabase/issues/76136))

**其他**

- 修复 Metabot 在表数量极多的数据库上构建上下文时发生内存溢出（OOM）的问题 ([#76493](https://github.com/metabase/metabase/issues/76493))

## Metabase 58.18

[官方更新日志](https://www.metabase.com/changelog/58#metabase-5818)

### 升级 | 58.18

#### Metabase 开源版 | 58.18

- Docker 镜像： [`metabase/metabase:v0.58.18.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.58.18.x/metabase.jar)

#### Metabase 商业版 | 58.18

- Docker 镜像： [`metabase/metabase-enterprise:v1.58.18.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.58.18.x/metabase.jar)

### 改进 | 58.18

- 修复应用数据库重建索引将写入误导至在线索引的问题 ([#76199](https://github.com/metabase/metabase/issues/76199))

### 错误修复 | 58.18

**查询**

- 修复按星期几分组的日期列使用 COALESCE 时隐藏空值的问题 ([#76107](https://github.com/metabase/metabase/issues/76107))
- 修复嵌套查询中按小于天的粒度分组 TIME 列时被强制转换为 `timestamp` 并在 Postgres 上失败的问题 ([#75193](https://github.com/metabase/metabase/issues/75193))
- 修复仪表板下钻忽略聚合后的问题筛选器（仅对表格图表生效）的问题 ([#75089](https://github.com/metabase/metabase/issues/75089))

**其他**

- 修复下载诊断信息时从未包含仪表板定义的问题 ([#75602](https://github.com/metabase/metabase/issues/75602))

## Metabase 58.17

[官方更新日志](https://www.metabase.com/changelog/58#metabase-5817)

### 升级 | 58.17

#### Metabase 开源版 | 58.17

- Docker 镜像： [`metabase/metabase:v0.58.17.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.58.17.x/metabase.jar)

#### Metabase 商业版 | 58.17

- Docker 镜像： [`metabase/metabase-enterprise:v1.58.17.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.58.17.x/metabase.jar)

### 错误修复 | 58.17

**管理**

- 修复 Athena 驱动无法同步分区表字段的问题 ([#75579](https://github.com/metabase/metabase/issues/75579))
- 修复 MongoDB 行级安全（RLS）用户无法查看 Object 类型列的问题 ([#75305](https://github.com/metabase/metabase/issues/75305))

**其他**

- 修复从仪表板下载经 Visualizer 处理的卡片时未遵循筛选器条件的问题 ([#71638](https://github.com/metabase/metabase/issues/71638))

## Metabase 58.16

[官方更新日志](https://www.metabase.com/changelog/58#metabase-5816)

### 升级 | 58.16

#### Metabase 开源版 | 58.16

- Docker 镜像： [`metabase/metabase:v0.58.16.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.58.16.x/metabase.jar)

#### Metabase 商业版 | 58.16

- Docker 镜像： [`metabase/metabase-enterprise:v1.58.16.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.58.16.x/metabase.jar)

### 改进 | 58.16

- 改进针对不支持的 H2 函数的错误提示信息 ([#75149](https://github.com/metabase/metabase/issues/75149))
- 在适用情况下合并查看权限 ([#73675](https://github.com/metabase/metabase/issues/73675))

## Metabase 58.15

[官方更新日志](https://www.metabase.com/changelog/58#metabase-5815)

### 升级 | 58.15

#### Metabase 开源版 | 58.15

- Docker 镜像： [`metabase/metabase:v0.58.15.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.58.15.x/metabase.jar)

#### Metabase 商业版 | 58.15

- Docker 镜像： [`metabase/metabase-enterprise:v1.58.15.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.58.15.x/metabase.jar)

### 改进 | 58.15

- 检查 MySQL 连接参数中是否存在不安全选项 ([#73956](https://github.com/metabase/metabase/issues/73956))

### 错误修复 | 58.15

**查询**

- 修复运行查询时出现“Encountered unexpected token:`<eof>`”错误并导致页面崩溃的问题 ([#72858](https://github.com/metabase/metabase/issues/72858))

## Metabase 58.13

[官方更新日志](https://www.metabase.com/changelog/58#metabase-5813)

### 升级 | 58.13

#### Metabase 开源版 | 58.13

- Docker 镜像： [`metabase/metabase:v0.58.13.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.58.13.x/metabase.jar)

#### Metabase 商业版 | 58.13

- Docker 镜像： [`metabase/metabase-enterprise:v1.58.13.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.58.13.x/metabase.jar)

### 改进 | 58.13

- 要求访问 eid-translation API 端点必须先通过身份认证 ([#72174](https://github.com/metabase/metabase/issues/72174))
- 修复仪表板 PUT 响应 ([#72173](https://github.com/metabase/metabase/issues/72173))
- 不再基于非默认参数触发 result-metadata 写入 ([#72007](https://github.com/metabase/metabase/issues/72007))

### 错误修复 | 58.13

**查询**

- 修复已存在转换时仍允许启用数据库路由的问题 ([#71891](https://github.com/metabase/metabase/issues/71891))

## Metabase 58.12

[官方更新日志](https://www.metabase.com/changelog/58#metabase-5812)

### 升级 | 58.12

#### Metabase 开源版 | 58.12

- Docker 镜像： [`metabase/metabase:v0.58.12.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.58.12.x/metabase.jar)

#### Metabase 商业版 | 58.12

- Docker 镜像： [`metabase/metabase-enterprise:v1.58.12.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.58.12.x/metabase.jar)

### 改进 | 58.12

- 在集群锁日志和错误消息中包含锁名称 ([#71677](https://github.com/metabase/metabase/issues/71677))

### 错误修复 | 58.12

- 修复搜索索引发生栈溢出的问题 ([#71647](https://github.com/metabase/metabase/issues/71647))
- 修复 1.59.2.6 启动时加载使用情况分析发生栈溢出导致启动失败的问题 ([#70952](https://github.com/metabase/metabase/issues/70952))

## Metabase 58.11

[官方更新日志](https://www.metabase.com/changelog/58#metabase-5811)

### 升级 | 58.11

#### Metabase 开源版 | 58.11

- Docker 镜像： [`metabase/metabase:v0.58.11.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.58.11.x/metabase.jar)

#### Metabase 商业版 | 58.11

- Docker 镜像： [`metabase/metabase-enterprise:v1.58.11.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.58.11.x/metabase.jar)

### 改进 | 58.11

- 在序列化导入期间清理数据库详情 ([#71311](https://github.com/metabase/metabase/issues/71311))
- 新增管理员为用户生成密码重置链接的选项 ([#70464](https://github.com/metabase/metabase/issues/70464))

### 错误修复 | 58.11

**其他**

- 修复回填任务抛出无效应用数据库查询的问题 ([#69193](https://github.com/metabase/metabase/issues/69193))

## Metabase 58.10

[官方更新日志](https://www.metabase.com/changelog/58#metabase-5810)

### 升级 | 58.10

#### Metabase 开源版 | 58.10

- Docker 镜像： [`metabase/metabase:v0.58.10.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.58.10.x/metabase.jar)

#### Metabase 商业版 | 58.10

- Docker 镜像： [`metabase/metabase-enterprise:v1.58.10.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.58.10.x/metabase.jar)

### 改进 | 58.10

**嵌入**

- 修复企业版携带许可证时 SDK 横幅中 Metabase 图标损坏的问题 ([#69215](https://github.com/metabase/metabase/issues/69215))

**其他**

- 在序列化导入期间清理数据库详情 ([#71311](https://github.com/metabase/metabase/issues/71311))
- 为 insert-from-source! 优先使用 SQL DML 以修复 BigQuery 元数据一致性问题 ([#69753](https://github.com/metabase/metabase/issues/69753))
- 支持通过 MB_MONITOR_PERFORMANCE 将性能监控结果以文件形式写入目录 ([#69582](https://github.com/metabase/metabase/issues/69582))

### 错误修复 | 58.10

**管理**

- 修复权限图中出现空指针异常（NPE）的问题 ([#70966](https://github.com/metabase/metabase/issues/70966))
- 修复大规模部署下加载和交互组数据权限极其缓慢的问题 ([#69987](https://github.com/metabase/metabase/issues/69987))

**嵌入**

- 修复开发实例中模块化 SDK 横幅显示异常的问题 ([#70639](https://github.com/metabase/metabase/issues/70639))
- 修复在 SDK 中修改订阅发送时间时崩溃的问题 ([#70586](https://github.com/metabase/metabase/issues/70586))

## Metabase 58.9

[官方更新日志](https://www.metabase.com/changelog/58#metabase-589)

### 升级 | 58.9

#### Metabase 开源版 | 58.9

- Docker 镜像： [`metabase/metabase:v0.58.9.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.58.9.x/metabase.jar)

#### Metabase 商业版 | 58.9

- Docker 镜像： [`metabase/metabase-enterprise:v1.58.9.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.58.9.x/metabase.jar)

### 改进 | 58.9

- 停止将旧主版本的 Embedding SDK 以 latest 标签发布至 npm ([#70353](https://github.com/metabase/metabase/issues/70353))
- 使 58 版本兼容 59 版本的 data_layer 值，避免升级中途崩溃 ([#70485](https://github.com/metabase/metabase/issues/70485))
- 支持在 Metabot 中粘贴实体引用 ([#70388](https://github.com/metabase/metabase/issues/70388))
- 为初次搜索索引和重建索引统一使用搜索集群锁 ([#70272](https://github.com/metabase/metabase/issues/70272))
- 生成 SQL 代码时默认不打开数据参考侧栏 ([#70120](https://github.com/metabase/metabase/issues/70120))
- 取消远程同步任务时关闭弹窗 ([#67613](https://github.com/metabase/metabase/issues/67613))

### 错误修复 | 58.9

**管理**

- 修复启用沙箱的模型使用经日期转换的关联字段时，升级后哈希别名无法解析的问题 ([#70231](https://github.com/metabase/metabase/issues/70231))
- 修复上传 CSV 到 Metabase Cloud Storage 生成的模型消失的问题 ([#69667](https://github.com/metabase/metabase/issues/69667))
- 修复活动日志未记录从自定义组移除成员操作的问题 ([#66905](https://github.com/metabase/metabase/issues/66905))
- 修复在缺少数据库的实例上导入远程同步内容时错误提示不清晰、令人困惑的问题 ([#68705](https://github.com/metabase/metabase/issues/68705))

**嵌入**

- 修复嵌入提示框引导查看“上方链接的许可证文本”但实际未提供链接的问题 ([#69302](https://github.com/metabase/metabase/issues/69302))

**查询**

- 修复点击行为设为下钻至仪表板另一标签页并传递参数值时，无法保存对已有问题更改的问题 ([#70452](https://github.com/metabase/metabase/issues/70452))
- 修复模型自定义列直接引用字段时表达式键为 nil 的问题 ([#70232](https://github.com/metabase/metabase/issues/70232))

**可视化**

- 修复透视表在仪表板上渲染为空白卡片的问题 ([#70019](https://github.com/metabase/metabase/issues/70019))

**其他**

- 修复开源版（OSS）LDAP 报错“Unknown setting: :ldap-group-membership-filter”的问题 ([#70262](https://github.com/metabase/metabase/issues/70262))
- 修复多 Pod 集群中告警和订阅重复触发的问题 ([#70474](https://github.com/metabase/metabase/issues/70474))

## Metabase 58.8

[官方更新日志](https://www.metabase.com/changelog/58#metabase-588)

**如果你正在运行 58.7 之前的 v58 修订版本，请立即将 Metabase 升级至最新版本。**

### 升级 | 58.8

#### Metabase 开源版 | 58.8

- Docker 镜像： [`metabase/metabase:v0.58.8.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.58.8.x/metabase.jar)

#### Metabase 商业版 | 58.8

- Docker 镜像： [`metabase/metabase-enterprise:v1.58.8.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.58.8.x/metabase.jar)

### 改进 | 58.8

- 始终在管理员上下文中执行 Metabot 触发的重新指纹计算，以与同步行为保持一致 ([#70127](https://github.com/metabase/metabase/issues/70127))
- 在全应用嵌入的 AI 探索中支持跳转至表 ([#69761](https://github.com/metabase/metabase/issues/69761))
- 在 Metabot 输入框占位提示中添加 @提及提示 ([#69374](https://github.com/metabase/metabase/issues/69374))
- 确保数值可视化类型的设置中始终显示“要选择的字段”分区 ([#69179](https://github.com/metabase/metabase/issues/69179))
- 在无参数值的日志警告中使用实际参数名称 ([#68200](https://github.com/metabase/metabase/issues/68200))
- 简化通知结果数据流 ([#70115](https://github.com/metabase/metabase/issues/70115))
- [58] 安全修复 ([#69920](https://github.com/metabase/metabase/issues/69920))

### 错误修复 | 58.8

**数据库**

- 修复 SQL Server 中 BigInt 自增（Identity）列被同步为“type/*”的问题 ([#68631](https://github.com/metabase/metabase/issues/68631))
- Snowflake：修复无法将 Snowflake Number 类型转换为 UNIX 时间戳的问题 ([#63600](https://github.com/metabase/metabase/issues/63600))

**嵌入**

- 修复访客嵌入问题无法下载结果的问题 ([#69949](https://github.com/metabase/metabase/issues/69949))

**运维**

- 修复自 58.7 起序列化未遵循仪表板筛选器顺序的问题 ([#70030](https://github.com/metabase/metabase/issues/70030))
- 修复存在租户共享集合时无法启用远程同步或将其切换为只读模式的问题 ([#69964](https://github.com/metabase/metabase/issues/69964))

**仪表板**

- 修复卡片添加到仪表板后丢失可视化设置的问题 ([#69882](https://github.com/metabase/metabase/issues/69882))
- 修复单个图表使用多个数据源时仪表板类别筛选器未能正确填充选项的问题 ([#68998](https://github.com/metabase/metabase/issues/68998))
- 修复在序数 X 轴上合并含重复维度值的问题时出现多余“(empty)”分桶的问题 ([#65304](https://github.com/metabase/metabase/issues/65304))
- 修复 Visualizer 中缺少趋势线设置选项且编辑后未保留该设置的问题 ([#61197](https://github.com/metabase/metabase/issues/61197))
- 修复在 Visualizer 中添加系列导致仪表板订阅发送错误图例的问题 ([#64453](https://github.com/metabase/metabase/issues/64453))

## Metabase 58.7

[官方更新日志](https://www.metabase.com/changelog/58#metabase-587)

**如果你正在运行 58.7 之前的 v58 修订版本，请立即将 Metabase 升级至最新版本。**

Metabase 58.7 **修复了一项[严重安全漏洞](https://github.com/metabase/metabase/security/advisories/GHSA-vcj8-rcm8-gfj9)（GHSA-vcj8-rcm8-gfj9）**。更多详情请参阅我们的[安全更新公告](https://www.metabase.com/blog/security-vulnerability)。

### 升级 | 58.7

#### Metabase 开源版 | 58.7

- Docker 镜像： [`metabase/metabase:v0.58.7.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.58.7.x/metabase.jar)

#### Metabase 商业版 | 58.7

- Docker 镜像： [`metabase/metabase-enterprise:v1.58.7.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.58.7.x/metabase.jar)

### 改进 | 58.7

- 修正 Metabot 工具中获取字段值的函数 ([#69593](https://github.com/metabase/metabase/issues/69593))

### 错误修复 | 58.7

**管理**

- 修复因元数据过大导致 BigQuery 外部表查询在 60 秒后超时的问题 ([#69221](https://github.com/metabase/metabase/issues/69221))

**运维**

- 修复遇到无效可视化设置时远程同步抛出 :malli.core/invalid-schema 的问题 ([#69626](https://github.com/metabase/metabase/issues/69626))
- 修复序列化与 Git 远程同步中对象数组顺序不稳定的问题 ([#69234](https://github.com/metabase/metabase/issues/69234))

**查询**

- 修复原生查询编辑器内容过长时原生模型的运行查询按钮被隐藏的问题 ([#69722](https://github.com/metabase/metabase/issues/69722))
- 修复自定义表达式与枚举类型之间的关联条件缺少类型转换的问题 ([#63910](https://github.com/metabase/metabase/issues/63910))

## Metabase 58.6

[官方更新日志](https://www.metabase.com/changelog/58#metabase-586)

### 升级 | 58.6

#### Metabase 开源版 | 58.6

- Docker 镜像： [`metabase/metabase:v0.58.6.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.58.6.x/metabase.jar)

#### Metabase 商业版 | 58.6

- Docker 镜像： [`metabase/metabase-enterprise:v1.58.6.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.58.6.x/metabase.jar)

### 改进 | 58.6

**嵌入**

- 模块化嵌入：支持为 jwtProviderUri 使用相对路径 ([#69119](https://github.com/metabase/metabase/issues/69119))

**管理**

- 新增 MB_MONITOR_PERFORMANCE 选项 ([#69298](https://github.com/metabase/metabase/issues/69298))

### 错误修复 | 58.6

**管理**

- 修复 Databricks JDBC 无法同步 `TIMESTAMP_NTZ` 列的问题 ([#47359](https://github.com/metabase/metabase/issues/47359))
- 修复 quartz.properties 的格式与空格问题，并在集群中添加时间间隔校验 ([#68983](https://github.com/metabase/metabase/issues/68983))

**嵌入**

- 修复嵌入式 Metabot 预览无法独立于查询结果滚动的问题 ([#67399](https://github.com/metabase/metabase/issues/67399))

**Metabot**

- 修复提示词建议未与输入框左对齐的问题 ([#69227](https://github.com/metabase/metabase/issues/69227))
- 修复加载骨架微光动画速度偏慢的问题（速度提升至 2 倍） ([#69239](https://github.com/metabase/metabase/issues/69239))

**查询**

- 修复包含嵌套 if 的自定义表达式报错的问题 ([#68388](https://github.com/metabase/metabase/issues/68388))
- 修复迷你选择器加载指示器样式异常的问题 ([#69027](https://github.com/metabase/metabase/issues/69027))

**报表**

- 修复漏斗图通过“以其他方式可视化”重新排序步骤后，仪表板卡片变得无法编辑的问题 ([#67980](https://github.com/metabase/metabase/issues/67980))
- 修复 PDF 导出中网格地图图钉位置偏移的问题 ([#64768](https://github.com/metabase/metabase/issues/64768))

**可视化**

- 修复深色主题下仪表盘图隐藏数值的问题 ([#69223](https://github.com/metabase/metabase/issues/69223))
- 修复在条件格式设置中打开下拉框导致 Metabase 卡死的问题 ([#69106](https://github.com/metabase/metabase/issues/69106))
- 修复 Visualizer 中“以表格形式查看”功能失效的问题 ([#69038](https://github.com/metabase/metabase/issues/69038))

### 底层改进 | 58.6

- 模块测试运行器 ([#69124](https://github.com/metabase/metabase/issues/69124))
- 更新 .SecondaryCTALink 的颜色 ([#68001](https://github.com/metabase/metabase/issues/68001))
- 为 Snowflake 驱动测试启用 fake-sync ([#68322](https://github.com/metabase/metabase/issues/68322))
- 升级 jspdf ([#69113](https://github.com/metabase/metabase/issues/69113))
- CI：新增 H2 开源版驱动测试以捕获仅限开源版的故障 ([#68649](https://github.com/metabase/metabase/issues/68649))
- 更新里程碑检查 GitHub Action ([#69507](https://github.com/metabase/metabase/issues/69507))

## Metabase 58.5

[官方更新日志](https://www.metabase.com/changelog/58#metabase-585)

### 升级 | 58.5

#### Metabase 开源版 | 58.5

- Docker 镜像： [`metabase/metabase:v0.58.5.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.58.5.x/metabase.jar)

#### Metabase 商业版 | 58.5

- Docker 镜像： [`metabase/metabase-enterprise:v1.58.5.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.58.5.x/metabase.jar)

### 改进 | 58.5

- 确保在可视化空间足够时始终显示 Y 轴 ([#68861](https://github.com/metabase/metabase/issues/68861))
- 修复权限页和 X-ray 中的空工具提示 ([#68925](https://github.com/metabase/metabase/issues/68925))
- 确保捕获语义搜索错误，支持故障转移并上报 Prometheus 指标 ([#68639](https://github.com/metabase/metabase/issues/68639))
- 为迷你数据选择器搜索结果添加加载状态 ([#68365](https://github.com/metabase/metabase/issues/68365))
- 加快文档中调整大小后图表的渲染速度 ([#68204](https://github.com/metabase/metabase/issues/68204))
- 当 Y 轴范围限制隐藏了全部数据时显示警告 ([#68156](https://github.com/metabase/metabase/issues/68156))
- 在开源版（OSS）的嵌入设置相关链接中移除“安全”和“外观”入口 ([#68151](https://github.com/metabase/metabase/issues/68151))
- 自动配置租户时重新启用已停用的租户 ([#67947](https://github.com/metabase/metabase/issues/67947))

### 错误修复 | 58.5

**管理**

- 修复连接 ClickHouse 时报错 `Code: 511. DB::Exception` 及 `ClientException: Invalid LZ4 magic byte: '120'` 导致连接中断的问题 ([#68674](https://github.com/metabase/metabase/issues/68674))
- 修复含自定义缓存的实体过多时，工具页的仪表板与问题缓存分区调用 /api/search 报错的问题 ([#68096](https://github.com/metabase/metabase/issues/68096))
- 修复数据库同步因唯一键约束冲突失败的问题 ([#67275](https://github.com/metabase/metabase/issues/67275))
- 修复无法重新激活旧管理员账户的问题 ([#59776](https://github.com/metabase/metabase/issues/59776))

**嵌入**

- 修复禁用访客嵌入后 `publish` 工具栏仍可见且点击 `publish` 按钮无响应的问题 ([#68835](https://github.com/metabase/metabase/issues/68835))
- 修复全应用嵌入缺少文档链接（其他嵌入类型均有链接）的问题 ([#68152](https://github.com/metabase/metabase/issues/68152))
- 修复日期范围参数控件在嵌入流程侧栏中可能溢出的问题 ([#64183](https://github.com/metabase/metabase/issues/64183))

**运维**

- 修复将内容移动至远程同步集合时错误提示含糊不清的问题 ([#66446](https://github.com/metabase/metabase/issues/66446))

**内容组织**

- 修复上传 CSV 到云存储一段时间后（疑似同步之后）失败的问题 ([#68298](https://github.com/metabase/metabase/issues/68298))
- 修复文档链接到仪表板时忽略基础路径（base path）的问题 ([#68238](https://github.com/metabase/metabase/issues/68238))
- 修复命令面板中键盘导航体验异常的问题 ([#59106](https://github.com/metabase/metabase/issues/59106))

**报表**

- 修复删除原值来源问题后无法再保存仪表板或修改筛选器值来源的问题 ([#66670](https://github.com/metabase/metabase/issues/66670))
- 修复告警通知的 Cron 语法提示存在误导的问题 ([#66422](https://github.com/metabase/metabase/issues/66422))

**可视化**

- 修复卡片包含多个同类型聚合时，升级后堆叠条形图崩溃的问题 ([#68819](https://github.com/metabase/metabase/issues/68819))
- 修复旭日图显示随机颜色而非“外观”标签页所设颜色的问题 ([#68343](https://github.com/metabase/metabase/issues/68343))
- 修复通过邮件或 Slack 发送仪表盘图时图表损坏的问题 ([#68668](https://github.com/metabase/metabase/issues/68668))

## Metabase 58.4

[官方更新日志](https://www.metabase.com/changelog/58#metabase-584)

### 升级 | 58.4

#### Metabase 开源版 | 58.4

- Docker 镜像： [`metabase/metabase:v0.58.4.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.58.4.x/metabase.jar)

#### Metabase 商业版 | 58.4

- Docker 镜像： [`metabase/metabase-enterprise:v1.58.4.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.58.4.x/metabase.jar)

### 重要变更 | 58.4

- [模块化嵌入] 正确为应用自定义主题的嵌入仪表板应用背景色 ([#68539](https://github.com/metabase/metabase/issues/68539))
  - 此变更修复了自定义主题中仪表板背景色在标题栏下方被全局背景色覆盖的问题
  - 如果你的主题此前依赖标题栏下方沿用全局背景色，可能需要调整主题设置以维持原有外观。

### 改进 | 58.4

- 在嵌入初始界面将“静态嵌入”更名为“访客嵌入” ([#68338](https://github.com/metabase/metabase/issues/68338))
- 默认允许 [::1] 和 127.0.0.1 来源发起跨域请求，并支持 IPv6 来源 ([#68697](https://github.com/metabase/metabase/issues/68697))
- 将“运行 SQL”按钮移回编辑器右侧 ([#68638](https://github.com/metabase/metabase/issues/68638))
- 未启用租户功能时拉取租户集合提供更友好的错误提示 ([#67948](https://github.com/metabase/metabase/issues/67948))

### 错误修复 | 58.4

**管理**

- 修复用户邀请邮件中无法正常加载自定义徽标的问题 ([#68452](https://github.com/metabase/metabase/issues/68452))
- 修复 ClickHouse 驱动 0.9.5 解析器无法识别部分表名并导致 SQL 报错的问题 ([#68423](https://github.com/metabase/metabase/issues/68423))
- [自定义地图] 修复当某个已有地图无法访问时无法修改或新增 GeoJSON 地图的问题 ([#44353](https://github.com/metabase/metabase/issues/44353))
- 修复企业版界面元素未一致应用自定义品牌色的问题 ([#62516](https://github.com/metabase/metabase/issues/62516))

**嵌入**

- 修复仪表板缺少背景色的问题 ([#68647](https://github.com/metabase/metabase/issues/68647))
- 修复 58 版本中 OSS/Starter 环境下仍显示 SDK/模块化嵌入 CORS 输入框的问题 ([#68559](https://github.com/metabase/metabase/issues/68559))
- 修复嵌入预览中的可视化下拉菜单超出弹窗边界的问题 ([#67209](https://github.com/metabase/metabase/issues/67209))

**查询**

- 修复 58 版本中日期字段格式化错误或失效的问题 ([#68574](https://github.com/metabase/metabase/issues/68574))
- 修复原生查询编辑器下方的分隔条可被拖出页面底部的问题 ([#59075](https://github.com/metabase/metabase/issues/59075))

**可视化**

- 修复在仪表板表格卡片中重新排序时启用自动换行的内容溢出单元格的问题 ([#61164](https://github.com/metabase/metabase/issues/61164))

## Metabase 58.3

[官方更新日志](https://www.metabase.com/changelog/58#metabase-583)

### 升级 | 58.3

#### Metabase 开源版 | 58.3

- Docker 镜像： [`metabase/metabase:v0.58.3.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.58.3.x/metabase.jar)

#### Metabase 商业版 | 58.3

- Docker 镜像： [`metabase/metabase-enterprise:v1.58.3.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.58.3.x/metabase.jar)

### 改进 | 58.3

- 禁用 SQL 问题的依赖检查 ([#68148](https://github.com/metabase/metabase/issues/68148))
- 为仪表板 PNG 和 PDF 导出显示加载指示器 ([#68385](https://github.com/metabase/metabase/issues/68385))

**租户**

- 不再将共享集合的子集合标记为官方集合 ([#67537](https://github.com/metabase/metabase/issues/67537))
- 启用租户功能时为管理员新增“外部用户的个人集合”专用文件夹 ([#67949](https://github.com/metabase/metabase/issues/67949))
- 未启用租户功能时尝试拉取租户集合提供更友好的错误提示 ([#67948](https://github.com/metabase/metabase/issues/67948))

**Metabot**

- 对 ui-bug 和其他反馈类型要求填写自由文本说明 ([#68234](https://github.com/metabase/metabase/issues/68234))
- 修复深色模式下 AI 探索的动画颜色 ([#68149](https://github.com/metabase/metabase/issues/68149))
- 改善 Metabot 输入框和消息滚动体验 ([#68117](https://github.com/metabase/metabase/issues/68117))

**其他**

- 修复公开页面页脚中的“Powered by Metabase”链接 ([#68069](https://github.com/metabase/metabase/issues/68069))
- 修复在数据库表上创建或编辑记录时下拉菜单的背景色 ([#67807](https://github.com/metabase/metabase/issues/67807))
- 修复取消归档集合时的权限校验 ([#67729](https://github.com/metabase/metabase/issues/67729))
- 避免 API 请求意外清空 remote-sync 设置 ([#67605](https://github.com/metabase/metabase/issues/67605))

### 错误修复 | 58.3

**管理**

- 修复升级至 v58 后“启用访客嵌入”看似关闭但实际处于开启状态的问题 ([#68222](https://github.com/metabase/metabase/issues/68222))
- 修复完成 Slack 配置后“连接至 Slack”引导按钮依然可见的问题 ([#67989](https://github.com/metabase/metabase/issues/67989))
- 修复从 H2 快照恢复的实例缺失 API 密钥的问题 ([#67976](https://github.com/metabase/metabase/issues/67976))
- 修复拥有表元数据权限却无法同步表 Schema 的问题 ([#67838](https://github.com/metabase/metabase/issues/67838))
- 修复连接模拟在 ClickHouse 上遇到包含两个及以上连续连字符的角色名时失效的问题 ([#57016](https://github.com/metabase/metabase/issues/57016))
- 修复沙箱配置界面不显示隐藏列的问题 ([#53378](https://github.com/metabase/metabase/issues/53378))
- 修复已同步集合中模型关联的数据操作（Action）导致远程同步失败的问题 [#68215](https://github.com/metabase/metabase/issues/68215)
- 修复复制某类实体耗时超过 5 分钟时 dump-to-h2 失败的问题 ([#67470](https://github.com/metabase/metabase/issues/67470))

**嵌入**

- 修复模块化嵌入分析在图表未修改时从未将其标记为使用默认设置的问题 ([#68285](https://github.com/metabase/metabase/issues/68285))
- 修复模块化嵌入向导在选项步骤切换至访客嵌入时重置体验类型的问题 ([#68271](https://github.com/metabase/metabase/issues/68271))
- 修复自定义 ESLint 规则 `no-literal-metabase-strings` 未忽略 `export *` 的问题 ([#68230](https://github.com/metabase/metabase/issues/68230))
- 修复 Starter 版嵌入管理界面与开源版（OSS）外观不一致的问题 ([#68224](https://github.com/metabase/metabase/issues/68224))
- 修复仪表板组件的模块化嵌入开源版页脚横幅仅在滚动后才显示的问题 ([#68118](https://github.com/metabase/metabase/issues/68118))

**查询**

- 修复原父级模型被删除时，已转换为 SQL 的问题被连带删除的问题 ([#68080](https://github.com/metabase/metabase/issues/68080))
- 修复从仪表板跳转至问题并进行交互时报错“Something went wrong”的问题 ([#68012](https://github.com/metabase/metabase/issues/68012))
- 修复较小屏幕上预览表头遮挡 SQL 编辑器的问题 ([#67903](https://github.com/metabase/metabase/issues/67903))

**可视化**

- 修复横向条形图工具提示未反映列重命名的问题 ([#67778](https://github.com/metabase/metabase/issues/67778))
- 修复在仪表板表格排序后复制单元格时，粘贴出的行顺序错乱的问题 ([#67432](https://github.com/metabase/metabase/issues/67432))
- 修复在 Safari 中缩小数值卡片尺寸时，数值可能像字符串一样被截断而非四舍五入的问题 ([#51082](https://github.com/metabase/metabase/issues/51082))
- 修复聚合后筛选器破坏 X 轴为分箱数值的直方图的问题 ([#10493](https://github.com/metabase/metabase/issues/10493))
- 修复订阅邮件中分类柱状图在特定宽度下丢失 X 轴标签的问题 ([#68048](https://github.com/metabase/metabase/issues/68048))

**其他**

- 修复告警弹窗中 Webhook 渠道未翻译的问题 ([#68174](https://github.com/metabase/metabase/issues/68174))

## Metabase 58.2

[官方更新日志](https://www.metabase.com/changelog/58#metabase-582)

### 升级 | 58.2

#### Metabase 开源版 | 58.2

- Docker 镜像： [`metabase/metabase:v0.58.2.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.58.2.x/metabase.jar)

#### Metabase 商业版 | 58.2

- Docker 镜像： [`metabase/metabase-enterprise:v1.58.2.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.58.2.x/metabase.jar)

### 改进 | 58.2

**嵌入**

- 模块化嵌入：支持在 initialSqlParameters 中传递多个值 ([#64673](https://github.com/metabase/metabase/issues/64673))
- 模块化嵌入：无子元素渲染时从 DOM 中隐藏静态问题顶部栏 ([#67852](https://github.com/metabase/metabase/issues/67852))

**可视化**

- 在深色模式下为折线图数据点填充适配的颜色 ([#67811](https://github.com/metabase/metabase/issues/67811))

**其他**

- 将 `MB_JDBC_NETWORKOUT_TIMEOUT_MS` 重命名为 `MB_JDBC_NETWORK_TIMEOUT_MS` ([#67863](https://github.com/metabase/metabase/issues/67863))
- 更新浅色模式下深色验证提示框中的文字颜色 ([#67799](https://github.com/metabase/metabase/issues/67799))
- 更新深色模式下省略面包屑的背景色 ([#67805](https://github.com/metabase/metabase/issues/67805))
- 在离线部署的 Metabase 中阻止添加超出用户上限的用户（而非导致应用崩溃） ([#66770](https://github.com/metabase/metabase/issues/66770))
- 改进字段值更新的日志信息 ([#66767](https://github.com/metabase/metabase/issues/66767))
- 在管理员租户页面高亮显示“人员”标签页 ([#67869](https://github.com/metabase/metabase/issues/67869))
- 提升租户集合列表视图的性能 ([#67958](https://github.com/metabase/metabase/issues/67958))
- 修改 `guest embeds disabled` 工具提示，提供指向管理设置的链接 ([#67925](https://github.com/metabase/metabase/issues/67925))
- 在租户列表页添加文档按钮 ([#67884](https://github.com/metabase/metabase/issues/67884))

### 错误修复 | 58.2

**管理**

- 修复切换模型数据源后遗留陈旧结果元数据，导致旧表被禁止访问时普通用户无法使用这些模型的问题 ([#67680](https://github.com/metabase/metabase/issues/67680))
- 修复按“公开者 -> 姓名”筛选内容时出现“Add Implicit Join”错误的问题 ([#67676](https://github.com/metabase/metabase/issues/67676))
- 修复存在基于内部使用情况分析模型的 X-ray 时序列化失败的问题 ([#41946](https://github.com/metabase/metabase/issues/41946))

**查询**

- 修复某些情况下 Metabase 生成错误 SQL 关联导致笛卡尔积的问题 ([#67667](https://github.com/metabase/metabase/issues/67667))
- 修复升级至 v57 后包含关联模型的问题因生成无效 SQL 而失败的问题 ([#67002](https://github.com/metabase/metabase/issues/67002))
- 修复切换数据库导致 SQL 问题筛选器失效时缺少有效警告（保存和运行按钮被禁用）的问题 ([#66844](https://github.com/metabase/metabase/issues/66844))
- 修复日期范围筛选器未遵循日期格式设置的问题 ([#65462](https://github.com/metabase/metabase/issues/65462))
- 修复取消勾选全部时间分组选项后，选择任意选项都会自动勾选“分钟”的问题 ([#64735](https://github.com/metabase/metabase/issues/64735))

**报表**

- 修复打开 Metabot 时仪表板标题被严重挤压的问题 ([#65362](https://github.com/metabase/metabase/issues/65362))
- 修复在 Firefox 中点击文档图表的任意位置会全选图表所有文字的问题 ([#66902](https://github.com/metabase/metabase/issues/66902))

**可视化**

- 修复堆叠横向条形图工具提示未显示“重命名”后系列名称的问题 ([#66574](https://github.com/metabase/metabase/issues/66574))
- 修复 Visualizer 模式下桑基图及其他非 Visualizer 图表默认被切换为柱状图或其他图表导致体验困惑的问题 ([#65317](https://github.com/metabase/metabase/issues/65317))
- 修复对数坐标轴对 `[0,1]` 区间小数显示错误数值的问题 ([#48659](https://github.com/metabase/metabase/issues/48659))

**其他**

- 修复分群搜索链接失效的问题 ([#67860](https://github.com/metabase/metabase/issues/67860))

## Metabase 58.1

[官方更新日志](https://www.metabase.com/changelog/58#metabase-581)

### 本次发布内容 | 58.1

- [破坏性变更](https://www.metabase.com/changelog/58#breaking-changes--581)
- [嵌入式分析更新](https://www.metabase.com/changelog/58#embedded-analytics-updates--581)
- [新功能](https://www.metabase.com/changelog/58#new-features--581)
- [改进](https://www.metabase.com/changelog/58#enhancements--581)
- [主要界面变更](https://www.metabase.com/changelog/58#notable-ui-changes--581)
- [错误修复](https://www.metabase.com/changelog/58#bug-fixes--581)

### 升级 | 58.1

#### Metabase 开源版 | 58.1

- Docker 镜像： [`metabase/metabase:v0.58.1.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.58.1.x/metabase.jar)

#### Metabase 商业版 | 58.1

- Docker 镜像： [`metabase/metabase-enterprise:v1.58.1.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.58.1.x/metabase.jar)

### 破坏性变更 | 58.1

- Metabase 现会严格遵循自定义 Y 轴上下限，即使这会截断部分数据点，这可能会改变现有图表的呈现方式。
  - 例如，假设数据范围为 30 至 60，而你将自定义 Y 轴范围设为 45 至 55。在 v58 之前，Metabase 在这种情况下不会报错，只要检测到部分数据点可能被排除在外，就会忽略 45 至 55 的自定义范围而展示完整数据范围。
  - 从 v58 起，无论数据实际范围如何，Metabase 都将遵循自定义 Y 轴上下限。
  - 这意味着如果你的现有可视化在设置中配置了此前被忽略的自定义 Y 轴范围，这些限制现在将会生效，因此你可能会看到部分数据从图表中“缺失”。你可以编辑图表的可视化设置以配置合适的 Y 轴上下限。
- 如果你在 JWT 身份验证中使用了以 `@` 开头的声明（claim），这些声明现将被忽略并丢弃，且不再持久化为用户属性。
  - 这是因为新增的租户（Tenants）功能依赖 JWT 声明中的特殊语法 `@tenants`。如果你的 JWT 中已包含 `@tenant` 声明且尚未启用新的租户功能，SSO 登录将会失败。
  - 如果你当前未在 JWT 中使用带 `@` 前缀的声明，则不受此变更影响。

### 嵌入式分析更新 | 58.1

- [租户（Tenants）](https://www.metabase.com/docs/v0.58/embedding/tenants)（Pro/Enterprise）
  - 通过在租户层级配置权限，简化多租户部署的权限管理；
  - 创建跨租户共享的用户组（例如每个租户均可拥有“高级用户”组），实现更精细的权限管理；
  - 创建跨租户共享集合以避免重复维护分析资产，同时支持为单个租户创建专属集合以提供定制化分析；
  - 通过远程同步（Remote Sync）使用 Git 管理共享租户集合；
  - 通过 JWT `@tenants` 声明自动创建并分配租户；
  - 前往**管理设置 > 人员 > 齿轮图标**并选择“多租户策略”即可开始使用。
- [访客嵌入（Guest embedding）](https://www.metabase.com/docs/v0.58/embedding/guest-embedding)（基础版面向所有方案开放，部分自定义选项仅限 Pro/Enterprise 方案）
  - 基于 SDK 组件构建的新一代静态嵌入实现；
  - 保留原有静态嵌入的全部功能，同时解锁更深度的主题定制能力，并新增所见即所得（WYSIWYG）嵌入配置向导；
  - 大幅简化向模块化嵌入（原名 Embedded Analytics JS，参见[主要界面变更](https://www.metabase.com/changelog/58#notable-ui-changes--580-beta)）的迁移路径；
  - 现有的静态嵌入将继续照常工作，无需担心兼容性问题，且现可直接获得更多主题定制选项；
  - 前往**管理设置 > 嵌入 > 访客嵌入**启用该功能，然后点击“新建嵌入”即可开始使用。
- [模块化嵌入支持仪表板订阅](https://www.metabase.com/docs/v0.58/embedding/components#dashboard)（原名 Embedded Analytics JS/SDK，参见[主要界面变更](https://www.metabase.com/changelog/58#notable-ui-changes--580-beta)）。

### 新功能 | 58.1

**Metabot AI**

- Metabase [Metabot AI](https://www.metabase.com/docs/v0.58/ai/metabot) 现作为付费附加组件正式发布（仅限 Metabase Cloud）。
  - 前往 [store.metabase.com](https://store.metabase.com) 为你的实例启用 Metabase AI。
- 新增专为自然语言查询优化的“AI 探索”页面（v57.8 亦已支持）。
  - 启用 Metabot 附加组件后，“+ 新建”菜单中将新增选项：**+ 新建 > AI 探索**。
  - 该页面的 AI 专门针对回答真实数据问题进行了优化，直接输入类似“上个季度我们有多少笔订单？”即可获得解答。
- [AI 驱动的 SQL 生成](https://www.metabase.com/docs/v0.58/ai/metabot#inline-sql-editing)（v57.8 亦已支持）
  - 启用 Metabot 附加组件后，可在 SQL 编辑器中使用快捷键 `Ctrl/CMD + Shift + i` 指示 Metabot 生成所需 SQL。
  - 可继续与 Metabot 协作持续修改 SQL，并选择接受或拒绝 Metabot 的修改建议。

**文档**

- [文档](https://www.metabase.com/docs/v0.58/documents/introduction)现面向所有 Metabase 方案**免费**开放。
  - 文档功能最初在 v57 中面向 Pro/Enterprise 方案发布，从 v58 起向所有用户开放。
  - 点击 **+ 新建 > 文档**即可开始使用。
- [文档辅助说明文本](https://www.metabase.com/docs/v0.58/documents/introduction#adding-supporting-text-to-charts)
  - 现可在文档中为图表添加并排展示的辅助说明文本，以补充上下文信息；
  - 点击图表右上角的三点菜单 > “添加辅助文本”即可配置。

**管理**

- 为 RDS PostgreSQL 和 MySQL 提供 [AWS IAM 身份验证支持](https://www.metabase.com/docs/v0.58/databases/connections/aws-rds#iam-authentication)（Pro/Enterprise 自托管）。

**嵌入**

参见[嵌入式分析更新](https://www.metabase.com/changelog/58#embedded-analytics-updates--581)。

### 改进 | 58.1

- Metabase Cloud 托管服务[现已支持澳大利亚区域](https://www.metabase.com/docs/latest/cloud/change-region#select-a-region)。
- 图表现会遵循自定义 Y 轴上下限，即使这会导致部分数据被截断。
- 当实体更新破坏文档时，在[依赖检查](https://www.metabase.com/docs/v0.58/questions/introduction#checking-for-breaking-changes)中列出受影响的文档。
  - 注意：依赖检查（包括对依赖文档的检查）仍为 Pro/Enterprise 专属功能。
- 将用户最近浏览记录纳入 Metabot 上下文，以提供更贴合需求的结果。
- 选择并复制多个表格单元格时一并包含表头。
  - 提示：自 v56 起支持拖拽选中并通过 Ctrl/Cmd+C 以电子表格友好格式复制多个表格单元格；从 v58 起还会同时复制和粘贴表头。
  - 新增用于配置 JDBC 网络超时的[环境变量](https://www.metabase.com/docs/v0.58/configuring-metabase/environment-variables#mb_jdbc_network_timeout_ms)
- 在“忘记密码”链接中包含邮箱地址，避免链接过期时再次要求用户输入邮箱 ([#63146](https://github.com/metabase/metabase/issues/63146))。

<details>
<summary>查看更多……</summary>

- 修复部分界面提示框的背景颜色 ([#66964](https://github.com/metabase/metabase/issues/66964))
- 改进从 Pro 自托管迁移至 Cloud 的流程 ([#66806](https://github.com/metabase/metabase/issues/66806))
- 对 MongoDB 连接 URI 进行脱敏处理 ([#65178](https://github.com/metabase/metabase/issues/65178))
- 修复更新数据权限时的竞态条件 ([#67201](https://github.com/metabase/metabase/issues/67201), [#66960](https://github.com/metabase/metabase/issues/66960))
- 将“查看 SQL”按钮改为纯图标形式 ([#67159](https://github.com/metabase/metabase/issues/67159))
- 修复仪表板问题选择器中的集合图标 ([#67139](https://github.com/metabase/metabase/issues/67139))
- 多项语义搜索改进 ([#66286](https://github.com/metabase/metabase/issues/66286), [#65654](https://github.com/metabase/metabase/issues/65654), [#65592](https://github.com/metabase/metabase/issues/65592), [#65442](https://github.com/metabase/metabase/issues/65442), [#65348](https://github.com/metabase/metabase/issues/65348), [#66528](https://github.com/metabase/metabase/issues/66528))
- 收集客户授权同意以允许 Metabase 客户成功工程师访问实例 ([#65701](https://github.com/metabase/metabase/issues/65701))
- 调整嵌入配置向导步骤顺序：第一步先选择身份验证方式；若启用了 SSO，则在最后一步支持使用当前会话 ([#66548](https://github.com/metabase/metabase/issues/66548))
- [静态嵌入] 修复静态嵌入样式 ([#65796](https://github.com/metabase/metabase/issues/65796))
- [模块化嵌入、SDK] 更新 CollectionBrowser 组件中“移至回收站”按钮的屏幕阅读器描述 ([#65747](https://github.com/metabase/metabase/issues/65747))
- [模块化嵌入、SDK] 在 CollectionBrowser 中将条目描述显示为可见列，而不再仅通过工具提示展示 ([#65702](https://github.com/metabase/metabase/issues/65702))
- 更新表图标样式 ([#66900](https://github.com/metabase/metabase/issues/66900))
- [深色模式] 更新 Metabot 插画 ([#65185](https://github.com/metabase/metabase/issues/65185))
- 修复远程同步图标误匹配非集合条目的问题 ([#66558](https://github.com/metabase/metabase/issues/66558))

</details>

### 主要界面变更 | 58.1

- 全新外观的数据选择器：
  - 在查询构建器中新建问题时，现可直接使用内联搜索查找表及其他实体
  - 快速浏览已选数据库或集合，或点击“浏览全部”打开完整实体浏览器
  - 此变更不适用于嵌入场景中的数据选择器
- [嵌入式分析方案](https://www.metabase.com/docs/v0.58/embedding/introduction)采用全新命名：
  - Embedded Analytics JS > [模块化嵌入（Modular embedding）](https://www.metabase.com/docs/v0.58/embedding/modular-embedding)
  - Embedded Analytics SDK > [模块化嵌入 SDK（Modular embedding SDK）](https://www.metabase.com/docs/v0.58/embedding/sdk/introduction)
  - Interactive embedding > [全应用嵌入（Full-app embedding）](https://www.metabase.com/docs/v0.58/embedding/full-app-embedding)
  - [访客嵌入（Guest embedding）](https://www.metabase.com/docs/v0.58/embedding/guest-embedding)是静态嵌入的全新实现，取代旧版静态嵌入类型。
- SQL 代码片段的“Top folder”更名为[“SQL Snippets”](https://www.metabase.com/docs/v0.58/permissions/snippets#folders)。
- [远程同步模式](https://www.metabase.com/docs/v0.58/installation-and-operation/remote-sync#key-concepts)从“Development”和“production”分别更名为“Read/write（读写）”和“Read-only（只读）”。
- [远程同步分支及推送/拉取控件](https://www.metabase.com/docs/v0.58/installation-and-operation/remote-sync#branch-management)现移至屏幕顶部，不再位于已同步集合旁边。

### 错误修复 | 58.1

**管理**

- 修复“运行中查询（Queries in flight）”缓慢泄漏最终导致 Metabase 响应极慢的问题 ([#66656](https://github.com/metabase/metabase/issues/66656))
- 修复从已同步集合软删除条目后立即永久删除时，远程同步未能识别脏状态的问题 ([#65977](https://github.com/metabase/metabase/issues/65977))
- 修复管理员搜索结果中包含其他用户个人集合的问题 ([#61219](https://github.com/metabase/metabase/issues/61219))
- 修复点击内容模型中的实体限定 ID 后无法跳转且一直加载旋转的问题 ([#38747](https://github.com/metabase/metabase/issues/38747))
- 修复在数据库连接详情中展开或收起高级选项始终将弹窗标记为未保存状态的问题 ([#65988](https://github.com/metabase/metabase/issues/65988))
- 修复集合权限弹窗中勾选“同时更改子集合”后状态未保留的问题 ([#56567](https://github.com/metabase/metabase/issues/56567))
- 修复非活动表仍显示在已连接侧栏中的问题 ([#28241](https://github.com/metabase/metabase/issues/28241))
- 修复深色模式下 CORS 设置弹窗出现白底白字的问题 ([#66881](https://github.com/metabase/metabase/issues/66881))
- 修复使用包含 SSO 配置的配置文件时应用无法启动的问题 ([#65294](https://github.com/metabase/metabase/issues/65294))
- 修复未提供完整配置却已保存时，远程同步取消操作行为异常的问题 ([#65653](https://github.com/metabase/metabase/issues/65653))
- 修复添加新数据库时数据库同步图标遮挡个人集合分页控件的界面重叠问题 ([#66011](https://github.com/metabase/metabase/issues/66011))
- 修复 API 树形端点忽略 collection-id 参数的问题 ([#60968](https://github.com/metabase/metabase/issues/60968))

**数据库**

- 修复生成无效 BigQuery 语法 `No matching signature for function TIMESTAMP Argument types: TIMESTAMP, STRING` 的问题 ([#66880](https://github.com/metabase/metabase/issues/66880))
- 修复 MongoDB 上字段筛选器别名失效的问题 ([#66888](https://github.com/metabase/metabase/issues/66888))
- 修复 Postgres 数组在缓存后损坏的问题 ([#55301](https://github.com/metabase/metabase/issues/55301))

**嵌入**

- 修复 SDK 交互式问题在设置第一个筛选器时始终展示结果的问题 ([#66461](https://github.com/metabase/metabase/issues/66461))
- 修复 SDK 交互式仪表板显示 3 种不同加载动画且仅支持自定义其中一种的问题 ([#65979](https://github.com/metabase/metabase/issues/65979))

**查询**

- 修复按隐式关联列分组并带有聚合后筛选器的问题执行“分组（Break out）”下钻失败的问题 ([#67228](https://github.com/metabase/metabase/issues/67228))
- 修复打开详情视图时筛选栏消失的问题 ([#66957](https://github.com/metabase/metabase/issues/66957))
- 修复实体选择器中错误允许将指标作为关联目标的问题 ([#66210](https://github.com/metabase/metabase/issues/66210))
- 修复将列用于筛选器后丢失该列元数据的问题 ([#64353](https://github.com/metabase/metabase/issues/64353))
- 修复日期来自自定义列时无法修改日期时间筛选器回溯时间窗口的问题 ([#63966](https://github.com/metabase/metabase/issues/63966))
- 修复使用条目详情视图时，添加自定义列必须刷新页面才能显示的问题 ([#63181](https://github.com/metabase/metabase/issues/63181))
- 修复除非底层表中的字段已标记为指向目标表的外键，否则在 Metabase 模型中将字段映射为外键无效的问题 ([#48427](https://github.com/metabase/metabase/issues/48427))
- 修复多值下拉列表/搜索框的交互体验退化问题 ([#64409](https://github.com/metabase/metabase/issues/64409))

**仪表板**

- 修复点击行为向问题传递日期参数时遗漏时间部分的问题 ([#66277](https://github.com/metabase/metabase/issues/66277))
- 修复按小时分组时的“更新筛选器”点击行为未保留小时部分的问题 ([#58556](https://github.com/metabase/metabase/issues/58556))
- 修复仪表板问题的点击行为未遵循默认筛选器的问题 ([#64368](https://github.com/metabase/metabase/issues/64368))
- 修复 PDF 导出未等待仪表板问题加载完成的问题 ([#33263](https://github.com/metabase/metabase/issues/33263))
- 修复仪表板卡片可视化设置错误持久化非仪表板级别设置的问题 ([#61224](https://github.com/metabase/metabase/issues/61224))

**可视化**

- 修复横向条形图在 Y 轴使用两列但仅保留其中一列时工具提示失效的问题 ([#67110](https://github.com/metabase/metabase/issues/67110))
- 修复在 Chrome 中导出仪表盘图为 PDF 时文字过大的问题 ([#65322](https://github.com/metabase/metabase/issues/65322))
- 修复数据量大的横向条形图可能导致浏览器崩溃的问题 ([#64086](https://github.com/metabase/metabase/issues/64086))
- 修复时间序列图在空间足够容纳时 X 轴仍跳过部分刻度的问题 ([#60475](https://github.com/metabase/metabase/issues/60475))
- 修复小数位较多时极低百分比数值与 Y 轴发生重叠的问题 ([#55853](https://github.com/metabase/metabase/issues/55853))
- 修复切换图例时饼图闪烁的问题 ([#48124](https://github.com/metabase/metabase/issues/48124))
- 修复禁用“自动 Y 轴范围”且下限高于最小值时，Y 轴下限被错误设为 0 的问题 ([#47944](https://github.com/metabase/metabase/issues/47944))
- 修复使用宽数据集时，悬停图钉导致图钉地图缩放级别被重置的问题 ([#11211](https://github.com/metabase/metabase/issues/11211))
- 修复在 100% 堆叠柱状图中隐藏某个分段后，柱体不再保持 100% 堆叠的问题 ([#66149](https://github.com/metabase/metabase/issues/66149))

**其他**

- 修复新建事件时用于选择事件时间线的下拉框未说明其用途的问题 ([#66428](https://github.com/metabase/metabase/issues/66428))
- 修复打开变量侧栏时无法在原生查询编辑器中打开信息侧栏的问题 ([#51717](https://github.com/metabase/metabase/issues/51717))
- 修复基于问题创建的问题显示错误面包屑导航的问题 ([#47005](https://github.com/metabase/metabase/issues/47005))
- 修复调整视口大小时 SQL 预览面板自动消失的问题 ([#67143](https://github.com/metabase/metabase/issues/67143))
- 修复“查看 SQL”面板错误记住其展开/收起状态的问题 ([#65818](https://github.com/metabase/metabase/issues/65818))
- 修复“报告问题”入口实际上未在应用内提交报告也未告知客户后续操作的问题 ([#64631](https://github.com/metabase/metabase/issues/64631))
- 修复修改问题名称后问题的已验证状态丢失的问题 ([#64025](https://github.com/metabase/metabase/issues/64025))
- 修复已保存问题信息弹窗出现多余滚动条的问题 ([#67703](https://github.com/metabase/metabase/issues/67703))
- 修复邀请用户页面中“属性（Attribute）”一词字号不协调的问题 ([#65297](https://github.com/metabase/metabase/issues/65297))
- 修复邀请用户时“组”标题位置异常的问题 ([#65296](https://github.com/metabase/metabase/issues/65296))
- 修复权限表在界面中未遵循冻结列设置的问题 ([#66772](https://github.com/metabase/metabase/issues/66772))
- 修复 Starter/OSS 环境中应用内上下文帮助仍展示其不支持的权限文档的问题 ([#61324](https://github.com/metabase/metabase/issues/61324))
- 修复侧栏条目轮廓与条目本身形状不一致的问题 ([#44674](https://github.com/metabase/metabase/issues/44674))
- 修复在无浏览器历史记录的情况下无法关闭部分弹窗的问题 ([#57113](https://github.com/metabase/metabase/issues/57113))
- 修复停用用户提示容易造成误解的问题 ([#66599](https://github.com/metabase/metabase/issues/66599))
