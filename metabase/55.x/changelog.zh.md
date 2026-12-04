# Metabase 55.x

- [官方更新日志](https://www.metabase.com/changelog/55)
- [版本支持周期](https://www.metabase.com/version-support)
- 首发日期：`2025-06-02`｜停止支持（EOL）：`2026-05-31`
- 整合版本（共 26 个，按版本号降序排列）：`55.24`、`55.23`、`55.22`、`55.21`、`55.20`、`55.19`、`55.18`、`55.17`、`55.16`、`55.15`、`55.14`、`55.13`、`55.12`、`55.11`、`55.10`、`55.9`、`55.8.4`、`55.8.3`、`55.8`、`55.7`、`55.6`、`55.5`、`55.4`、`55.3`、`55.2`、`55.1`

## Metabase 55.24

[官方更新日志](https://www.metabase.com/changelog/55#metabase-5524)

### 升级 | 55.24

#### Metabase 开源版 | 55.24

- Docker 镜像： [`metabase/metabase:v0.55.24.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.55.24.x/metabase.jar)

#### Metabase 商业版 | 55.24

- Docker 镜像： [`metabase/metabase-enterprise:v1.55.24.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.55.24.x/metabase.jar)

### 改进 | 55.24

- 反向移植至 55：将驱动扁平化打入 uberjar 并修复非 AOT 驱动打包 ([#73602](https://github.com/metabase/metabase/issues/73602))

## Metabase 55.23

[官方更新日志](https://www.metabase.com/changelog/55#metabase-5523)

### 升级 | 55.23

#### Metabase 开源版 | 55.23

- Docker 镜像： [`metabase/metabase:v0.55.23.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.55.23.x/metabase.jar)

#### Metabase 商业版 | 55.23

- Docker 镜像： [`metabase/metabase-enterprise:v1.55.23.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.55.23.x/metabase.jar)

### 改进 | 55.23

**其他**

- [55] 在序列化导入期间清理并校验数据库连接详情 ([#71311](https://github.com/metabase/metabase/issues/71311)) ([#71326](https://github.com/metabase/metabase/issues/71326))
- 在序列化导入期间清理并校验数据库连接详情 ([#71311](https://github.com/metabase/metabase/issues/71311))

## Metabase 55.22

[官方更新日志](https://www.metabase.com/changelog/55#metabase-5522)

### 升级 | 55.22

#### Metabase 开源版 | 55.22

- Docker 镜像： [`metabase/metabase:v0.55.22.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.55.22.x/metabase.jar)

#### Metabase 商业版 | 55.22

- Docker 镜像： [`metabase/metabase-enterprise:v1.55.22.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.55.22.x/metabase.jar)

### 改进 | 55.22

- [反向移植至 55] 支持参数化配置 Runner ([#71255](https://github.com/metabase/metabase/issues/71255))
- 在序列化导入期间清理并校验数据库连接详情 ([#71311](https://github.com/metabase/metabase/issues/71311))

## Metabase 55.21

[官方更新日志](https://www.metabase.com/changelog/55#metabase-5521)

### 升级 | 55.21

#### Metabase 开源版 | 55.21

- Docker 镜像： [`metabase/metabase:v0.55.21.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.55.21.x/metabase.jar)

#### Metabase 商业版 | 55.21

- Docker 镜像： [`metabase/metabase-enterprise:v1.55.21.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.55.21.x/metabase.jar)

### 改进 | 55.21

- 为公开分享端点新增 Ring 中间件 ([#70153](https://github.com/metabase/metabase/issues/70153))

## Metabase 55.20

[官方更新日志](https://www.metabase.com/changelog/55#metabase-5520)

**如果您正在运行早于 55.20 的 v55 小版本，请立即将 Metabase 升级至最新版本**。Metabase 小版本 55.20、56.20、57.13 和 58.7 **修复了一项[严重安全漏洞](https://github.com/metabase/metabase/security/advisories/GHSA-vcj8-rcm8-gfj9)**。更多详情请参阅我们的[安全更新公告](https://www.metabase.com/blog/security-vulnerability)。

### 升级 | 55.20

#### Metabase 开源版 | 55.20

- Docker 镜像： [`metabase/metabase:v0.55.20.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.55.20.x/metabase.jar)

#### Metabase 商业版 | 55.20

- Docker 镜像： [`metabase/metabase-enterprise:v1.55.20.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.55.20.x/metabase.jar)

### 改进 | 55.20

- 避免 Redshift 同步过程中的 DDL 竞态条件（relation does not exist 错误） ([#65546](https://github.com/metabase/metabase/issues/65546))
- 新增在导入时跳过搜索重建索引的开关标志 ([#65537](https://github.com/metabase/metabase/issues/65537))
- 熔断器不再将应用数据库未就绪错误计入失败次数 ([#65302](https://github.com/metabase/metabase/issues/65302))
- 手动反向移植宽限期机制 ([#65173](https://github.com/metabase/metabase/issues/65173)) ([#65247](https://github.com/metabase/metabase/issues/65247))
- 在独立连接中创建搜索索引表 ([#65166](https://github.com/metabase/metabase/issues/65166))
- 修复计费模块中硬编码的商店 API URL ([#65135](https://github.com/metabase/metabase/issues/65135))
- 为应用数据库重建索引增加额外错误处理 ([#65013](https://github.com/metabase/metabase/issues/65013))
- 修复 devcontainer 中已弃用的 apt-key 调用 ([#64879](https://github.com/metabase/metabase/issues/64879))
- 修复索引过程中的部分竞态条件 ([#64783](https://github.com/metabase/metabase/issues/64783))

### 错误修复 | 55.20

**内容组织**

- 修复日志中出现 search_index__ 错误且可能导致云端实例无法启动的问题 ([#64872](https://github.com/metabase/metabase/issues/64872))
- 修复升级至 v56 时在加载分析数据阶段导致启动失败的问题 ([#63830](https://github.com/metabase/metabase/issues/63830))

**可视化**

- 修复时间线事件未在图表中显示的问题 ([#56290](https://github.com/metabase/metabase/issues/56290))

## Metabase 55.19

[官方更新日志](https://www.metabase.com/changelog/55#metabase-5519)

### 升级 | 55.19

#### Metabase 开源版 | 55.19

- Docker 镜像： [`metabase/metabase:v0.55.19.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.55.19.x/metabase.jar)

#### Metabase 商业版 | 55.19

- Docker 镜像： [`metabase/metabase-enterprise:v1.55.19.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.55.19.x/metabase.jar)

### 错误修复 | 55.19

- 修复极小尺寸的仪表板卡片无法使用卡片操作的问题 ([#64492](https://github.com/metabase/metabase/issues/64492))
- 修复仪表板文本框中两个变量之间的文本仅在变量有值时才显示的问题 ([#63866](https://github.com/metabase/metabase/issues/63866))

## Metabase 55.18

[官方更新日志](https://www.metabase.com/changelog/55#metabase-5518)

### 升级 | 55.18

#### Metabase 开源版 | 55.18

- Docker 镜像： [`metabase/metabase:v0.55.18.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.55.18.x/metabase.jar)

#### Metabase 商业版 | 55.18

- Docker 镜像： [`metabase/metabase-enterprise:v1.55.18.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.55.18.x/metabase.jar)

### 改进 | 55.18

- 修复 Embedding SDK 中 SQL 问题无法下钻的问题 ([#64083](https://github.com/metabase/metabase/issues/64083))
- 在保存 LDAP 服务器配置前校验管理员邮箱地址 ([#62616](https://github.com/metabase/metabase/issues/62616))

## Metabase 55.17

[官方更新日志](https://www.metabase.com/changelog/55#metabase-5517)

### 升级 | 55.17

#### Metabase 开源版 | 55.17

- Docker 镜像： [`metabase/metabase:v0.55.17.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.55.17.x/metabase.jar)

#### Metabase 商业版 | 55.17

- Docker 镜像： [`metabase/metabase-enterprise:v1.55.17.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.55.17.x/metabase.jar)

### 改进 | 55.17

**嵌入**

- 向主题传入 undefined 时重置颜色配置 ([#63957](https://github.com/metabase/metabase/issues/63957))
- 通过 Embedding SDK 或 Embedded Analytics JS 登录时不发送新用户登录通知 ([#63883](https://github.com/metabase/metabase/issues/63883))

**其他**

- 修正内部集合的筛选逻辑 ([#64065](https://github.com/metabase/metabase/issues/64065))
- 自动设置模板标签 ([#63691](https://github.com/metabase/metabase/issues/63691))

### 错误修复 | 55.17

**管理**

- 修复通过 PATCH 停用 Okta SCIM 2.0 用户时因 (path: null) 报错失败的问题 ([#64038](https://github.com/metabase/metabase/issues/64038))
- 修复 ClickHouse 同步数据库 Schema 时对每张表重复执行相同查询的问题 ([#63644](https://github.com/metabase/metabase/issues/63644))

**数据库**

- 修复 Starburst 驱动中因 UnsupportedOperationException: isClosed 导致 Trino 取消查询失败的问题 ([#63731](https://github.com/metabase/metabase/issues/63731))
- 修复字段筛选器在 Postgres 枚举类型（enum）上失效的问题 ([#63537](https://github.com/metabase/metabase/issues/63537))

**嵌入**

- 修复静态嵌入因未授权错误导致图钉地图瓦片无法加载的问题 ([#63687](https://github.com/metabase/metabase/issues/63687))
- SDK：修复地图瓦片请求 URL 错误的问题 ([#63638](https://github.com/metabase/metabase/issues/63638))
- 修复静态嵌入和公开分享的仪表板尝试调用 /api/database 和 /api/query_metadata 的问题 ([#63310](https://github.com/metabase/metabase/issues/63310))

**运维**

- 修复反序列化时因无法读取 NativeQuerySnippet 文件而报错的问题 ([#51901](https://github.com/metabase/metabase/issues/51901))

## Metabase 55.16

[官方更新日志](https://www.metabase.com/changelog/55#metabase-5516)

### 升级 | 55.16

#### Metabase 开源版 | 55.16

- Docker 镜像： [`metabase/metabase:v0.55.16.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.55.16.x/metabase.jar)

#### Metabase 商业版 | 55.16

- Docker 镜像： [`metabase/metabase-enterprise:v1.55.16.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.55.16.x/metabase.jar)

### 改进 | 55.16

**嵌入**

- Embedding SDK：在原生问题的工具栏中隐藏筛选和汇总按钮 ([#63082](https://github.com/metabase/metabase/issues/63082))
- Embedding SDK：防止 SDK 仪表板中出现双滚动条 ([#62962](https://github.com/metabase/metabase/issues/62962))

**其他**

- 更新 Metabot AI 服务条款链接 ([#63370](https://github.com/metabase/metabase/issues/63370))
- [Metabot] 向 Metabot 上下文中添加 `available_actions` ([#62464](https://github.com/metabase/metabase/issues/62464))

### 错误修复 | 55.16

- 修复使用 MySQL 8.0.28 时“使用情况分析 / Metabase Metrics”集合中的问题执行失败的问题 ([#61331](https://github.com/metabase/metabase/issues/61331))
- 修复 Select 组件滚动条显示异常的问题 ([#61189](https://github.com/metabase/metabase/issues/61189))

## Metabase 55.15

[官方更新日志](https://www.metabase.com/changelog/55#metabase-5515)

### 升级 | 55.15

#### Metabase 开源版 | 55.15

- Docker 镜像： [`metabase/metabase:v0.55.15.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.55.15.x/metabase.jar)

#### Metabase 商业版 | 55.15

- Docker 镜像： [`metabase/metabase-enterprise:v1.55.15.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.55.15.x/metabase.jar)

### 改进 | 55.15

- 在提供 Metabot 购买入口时忽略大小写匹配 ([#62808](https://github.com/metabase/metabase/issues/62808))

## Metabase 55.14

[官方更新日志](https://www.metabase.com/changelog/55#metabase-5514)

### 升级 | 55.14

#### Metabase 开源版 | 55.14

- Docker 镜像： [`metabase/metabase:v0.55.14.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.55.14.x/metabase.jar)

#### Metabase 商业版 | 55.14

- Docker 镜像： [`metabase/metabase-enterprise:v1.55.14.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.55.14.x/metabase.jar)

### 改进 | 55.14

- 在 Metabase 管理页面新增购买 Metabot AI 附加组件的按钮 ([#62513](https://github.com/metabase/metabase/issues/62513))

### 错误修复 | 55.14

**数据库**

- 修复原生 SQL 包含含 DDL 语句的函数时 Postgres 结果下载失败的问题 ([#61892](https://github.com/metabase/metabase/issues/61892))

**嵌入**

- 修复交互式问题（Interactive Question）在部分场景下未显示 `save` 按钮的问题 ([#62396](https://github.com/metabase/metabase/issues/62396))

## Metabase 55.13

[官方更新日志](https://www.metabase.com/changelog/55#metabase-5513)

### 升级 | 55.13

#### Metabase 开源版 | 55.13

- Docker 镜像： [`metabase/metabase:v0.55.13.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.55.13.x/metabase.jar)

#### Metabase 商业版 | 55.13

- Docker 镜像： [`metabase/metabase-enterprise:v1.55.13.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.55.13.x/metabase.jar)

### 改进 | 55.13

**报表**

- 支持仅发送附件的仪表板订阅 ([#61784](https://github.com/metabase/metabase/issues/61784))

**Metabot**

*目前仅在私有测试版中提供*

- [Metabot] 新增用户反馈功能 ([#62048](https://github.com/metabase/metabase/issues/62048))

### 错误修复 | 55.13

**嵌入**

- 修复公开仪表板嵌入未遵循 `background=false` 设置的问题 ([#62391](https://github.com/metabase/metabase/issues/62391))
- 修复在卡片加载完成前从嵌入页面导航离开时导致 Safari 标签页卡死的问题 ([#62302](https://github.com/metabase/metabase/issues/62302))

**其他**

- 修复序列化加载期间执行阻塞式搜索重建索引的问题 ([#62308](https://github.com/metabase/metabase/issues/62308))
- 修复从 55.11 迁移至 56.2 时发生迁移错误的问题 ([#62104](https://github.com/metabase/metabase/issues/62104))

### 底层改进 | 55.13

- 新增用于删除集合的 API 端点 ([#61684](https://github.com/metabase/metabase/issues/61684))
- 完全跳过运行 Vertica 测试 ([#62452](https://github.com/metabase/metabase/issues/62452))
- 为并发集群锁创建补充测试，并修复 Postgres 上的相关问题 ([#62204](https://github.com/metabase/metabase/issues/62204))
- 文档：更新自动生成文档脚本 ([#62190](https://github.com/metabase/metabase/issues/62190))
- 更新环境变量文档生成脚本 ([#62068](https://github.com/metabase/metabase/issues/62068))
- 更新渠道测试权限模型 ([#62015](https://github.com/metabase/metabase/issues/62015))

## Metabase 55.12

[官方更新日志](https://www.metabase.com/changelog/55#metabase-5512)

### 升级 | 55.12

#### Metabase 开源版 | 55.12

- Docker 镜像： [`metabase/metabase:v0.55.12.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.55.12.x/metabase.jar)

#### Metabase 商业版 | 55.12

- Docker 镜像： [`metabase/metabase-enterprise:v1.55.12.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.55.12.x/metabase.jar)

### 改进 | 55.12

- 将 Snowflake CSID 设置为 Metabase_Metabase ([#61866](https://github.com/metabase/metabase/issues/61866))

**Metabot**

*目前仅在私有测试版中提供*

- [Metabot] 移除非流式 Metabot 代码 ([#61988](https://github.com/metabase/metabase/issues/61988))
- 校验结果元数据列的数据权限 ([#61740](https://github.com/metabase/metabase/issues/61740))
- 支持在 Metabot 响应中渲染 Markdown 链接 ([#61732](https://github.com/metabase/metabase/issues/61732))

### 错误修复 | 55.12

**嵌入**

- 修复静态嵌入深色模式下透视表样式显示异常的问题 ([#61741](https://github.com/metabase/metabase/issues/61741))

**内容组织**

- 修复修订历史功能损坏的问题 ([#61555](https://github.com/metabase/metabase/issues/61555))

**报表**

- 修复下载 SQL 问题结果时缺少新增列的问题 ([#61337](https://github.com/metabase/metabase/issues/61337))

## Metabase 55.11

[官方更新日志](https://www.metabase.com/changelog/55#metabase-5511)

### 升级 | 55.11

#### Metabase 开源版 | 55.11

- Docker 镜像： [`metabase/metabase:v0.55.11.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.55.11.x/metabase.jar)

#### Metabase 商业版 | 55.11

- Docker 镜像： [`metabase/metabase-enterprise:v1.55.11.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.55.11.x/metabase.jar)

### 改进 | 55.11

- 升级 Snowflake 驱动中的 commons-lang3 依赖以修复安全问题 ([#61656](https://github.com/metabase/metabase/issues/61656))
- /api/dashboard/save 使用提交者的用户 ID 作为 creator_id ([#61524](https://github.com/metabase/metabase/issues/61524))
- 为开发工作创建原型 API ([#61473](https://github.com/metabase/metabase/issues/61473))
- 下载按钮改为始终显示，不再需要悬停后才出现 ([#60478](https://github.com/metabase/metabase/issues/60478))

### 错误修复 | 55.11

**管理**

- 修复非管理员用户查看非表格图表生成的问题时抛出 403 错误的问题 ([#59050](https://github.com/metabase/metabase/issues/59050))
- 修复无法在 Metabase 分析 / 自定义报表中创建新集合的问题 ([#40138](https://github.com/metabase/metabase/issues/40138))

**数据库**

- 修复 SparkSQL 中查询数组类型列失败的问题 ([#61588](https://github.com/metabase/metabase/issues/61588))
- 修复 Metabase 在 Snowflake 中无法同步超过约 2500 张表的问题 ([#60240](https://github.com/metabase/metabase/issues/60240))

**内容组织**

- 修复描述仅包含空白字符时无法保存问题（Question）的异常 ([#58534](https://github.com/metabase/metabase/issues/58534))

**报表**

- 修复进度条上的告警被自动禁用的问题 ([#61491](https://github.com/metabase/metabase/issues/61491))

**可视化**

- 修复从 X-ray 创建的仪表板发起 /api/tiles 请求时返回“HTTP ERROR 400 Ambiguous URI empty”的问题 ([#59984](https://github.com/metabase/metabase/issues/59984))
- 修复下载的 .xlsx 文件中 UUID 两侧出现引号的问题 ([#57719](https://github.com/metabase/metabase/issues/57719))

## Metabase 55.10

[官方更新日志](https://www.metabase.com/changelog/55#metabase-5510)

### 升级 | 55.10

#### Metabase 开源版 | 55.10

- Docker 镜像： [`metabase/metabase:v0.55.10.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.55.10.x/metabase.jar)

#### Metabase 商业版 | 55.10

- Docker 镜像： [`metabase/metabase-enterprise:v1.55.10.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.55.10.x/metabase.jar)

### 改进 | 55.10

- 数据库路由：新增 BigQuery 支持 ([#60025](https://github.com/metabase/metabase/issues/60025))
- 允许为 preview_card_png API 端点传入 width 参数 ([#61348](https://github.com/metabase/metabase/issues/61348))

### 错误修复 | 55.10

**数据库**

- 修复更新 Snowflake 私钥后仍继续使用旧密钥的问题 ([#60441](https://github.com/metabase/metabase/issues/60441))

**内容组织**

- 修复 Metabase 提示框字体异常导致样式不佳的问题 ([#59704](https://github.com/metabase/metabase/issues/59704))
- 修复仪表板中的问题在保存到集合前无法从笔记本编辑器访问的问题 ([#56887](https://github.com/metabase/metabase/issues/56887))

**查询**

- 修复 SQL 编辑器自动补全建议因背景透明而与查询文本重叠的问题 ([#61087](https://github.com/metabase/metabase/issues/61087))

**报表**

- 修复可视化编辑器中缺少“若无结果则隐藏此卡片”选项的问题 ([#60757](https://github.com/metabase/metabase/issues/60757))

**可视化**

- 修复时间值格式化不正确的问题 ([#57071](https://github.com/metabase/metabase/issues/57071))
- 修复在 Safari 中隐藏系列时抛出“null is not an object (evaluating ‘e.removeChild’)”错误的问题 ([#56249](https://github.com/metabase/metabase/issues/56249))

**其他**

- 修复 OpenAPI 规范缺少 `responses` 字段导致 Scalar 文档报错的问题 ([#61303](https://github.com/metabase/metabase/issues/61303))

## Metabase 55.9

[官方更新日志](https://www.metabase.com/changelog/55#metabase-559)

### 升级 | 55.9

#### Metabase 开源版 | 55.9

- Docker 镜像： [`metabase/metabase:v0.55.9.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.55.9.x/metabase.jar)

#### Metabase 商业版 | 55.9

- Docker 镜像： [`metabase/metabase-enterprise:v1.55.9.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.55.9.x/metabase.jar)

### 改进 | 55.9

**管理**

- 在表元数据中按名称对货币选项排序 ([#60794](https://github.com/metabase/metabase/issues/60794))

**查询**

- 禁用 :case 和 :coalesce 的类型兼容性检查 ([#61279](https://github.com/metabase/metabase/issues/61279))
- 允许跳过 case 和 coalesce 参数的类型检查 ([#61264](https://github.com/metabase/metabase/issues/61264))

**仪表板**

- 打开设置侧边栏时，仪表板卡片编辑界面中的“设置”按钮应呈现按下状态 ([#61101](https://github.com/metabase/metabase/issues/61101))

**其他**

- 更新界面翻译（2025-07-17） ([#61144](https://github.com/metabase/metabase/issues/61144))
- 显示应用权限保存时的错误信息 ([#61038](https://github.com/metabase/metabase/issues/61038))
- 回退“修复因无效维度可视化设置计算导致图表崩溃的问题 ([#60892](https://github.com/metabase/metabase/issues/60892)) ([#60952](https://github.com/metabase/metabase/issues/60952))” ([#60994](https://github.com/metabase/metabase/issues/60994))

**Metabot**

*目前仅在私有测试版中提供*

- [Metabot] 确保在流式响应期间保存状态 ([#61282](https://github.com/metabase/metabase/issues/61282))
- [Metabot] 修复响应包含代码时出现横向滚动条的问题 ([#61174](https://github.com/metabase/metabase/issues/61174))
- [Metabot] 改进加载体验逻辑 ([#61173](https://github.com/metabase/metabase/issues/61173))
- [Metabot] 在调用文档搜索工具时显示提示文本 ([#61099](https://github.com/metabase/metabase/issues/61099))

### 错误修复 | 55.9

**管理**

- 修复按并集而非子集批量处理字段字典导致 OOM 错误增加的问题 ([#61196](https://github.com/metabase/metabase/issues/61196))
- 修复重映射列错误显示数值格式设置的问题 ([#17427](https://github.com/metabase/metabase/issues/17427))
- 修复通过序列化导入的模型未在搜索结果或模型板块中显示的问题 ([#60437](https://github.com/metabase/metabase/issues/60437))

**查询**

- 修复原生查询编辑器在较窄屏幕宽度下出现 CSS 样式异常的问题 ([#58995](https://github.com/metabase/metabase/issues/58995))

**仪表板**

- 修复仪表板卡片意外改变分组顺序的问题 ([#60985](https://github.com/metabase/metabase/issues/60985))
- 修复在可视化编辑器（“以其他方式可视化”）中尝试编辑旧版 Metabase 创建的卡片时报错“cannot read properties of undefined (reading ‘column’)”的问题 ([#61112](https://github.com/metabase/metabase/issues/61112))
- 修复设置 `include-current: true` 时仪表板日期筛选器标签未随之更新的问题 ([#60605](https://github.com/metabase/metabase/issues/60605))
- 修复“以其他方式可视化”使用了原始卡片定义而非仪表板卡片配置的问题 ([#61072](https://github.com/metabase/metabase/issues/61072))
- 修复出现“Cannot read properties of undefined (reading ‘column’)”错误的问题 ([#59830](https://github.com/metabase/metabase/issues/59830))
- 修复从查询构建器将卡片添加到首个标签页为空的仪表板时导致无效状态的问题 ([#61013](https://github.com/metabase/metabase/issues/61013))

**报表**

- 修复格式化 CSV 导出中货币符号错误（使用了默认货币而非列元数据配置）的问题 ([#59545](https://github.com/metabase/metabase/issues/59545))

**可视化**

- 修复折线图空间充足时时间线事件仍被合并分组的问题 ([#55592](https://github.com/metabase/metabase/issues/55592))

**其他**

- 修复文档所示的通知 Cron 语法（Quartz Cron 语法）包含 /（斜杠）时在 v_alerts 中报错（导致“使用情况分析 > 告警”模型损坏）的问题 ([#60427](https://github.com/metabase/metabase/issues/60427))

## Metabase 55.8.4

[官方更新日志](https://www.metabase.com/changelog/55#metabase-5584)

### 升级 | 55.8.4

#### Metabase 开源版 | 55.8.4

- Docker 镜像： [`metabase/metabase:v0.55.8.4`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.55.8.4/metabase.jar)

#### Metabase 商业版 | 55.8.4

- Docker 镜像： [`metabase/metabase-enterprise:v1.55.8.4`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.55.8.4/metabase.jar)

### 改进 | 55.8.5

- 在格式化选项中按名称对货币选项排序 ([#60794](https://github.com/metabase/metabase/issues/60794))

### 错误修复 | 55.8.4

**查询**

- 修复按并集而非子集批量处理字段字典导致 OOM 错误增加的问题 ([#61196](https://github.com/metabase/metabase/issues/61196))

**仪表板**

- 修复切换“包含今天”选项时仪表板日期筛选器标签未更新的问题 ([#60605](https://github.com/metabase/metabase/issues/60605))

**Metabot**

*目前仅在私有测试版中提供*

- [Metabot] 修复响应包含代码时出现横向滚动条的问题 ([#61174](https://github.com/metabase/metabase/issues/61174)) ([#61177](https://github.com/metabase/metabase/issues/61177))

## Metabase 55.8.3

[官方更新日志](https://www.metabase.com/changelog/55#metabase-5583)

### 升级 | 55.8.3

#### Metabase 开源版 | 55.8.3

- Docker 镜像： [`metabase/metabase:v0.55.8.3`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.55.8.3/metabase.jar)

#### Metabase 商业版 | 55.8.3

- Docker 镜像： [`metabase/metabase-enterprise:v1.55.8.3`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.55.8.3/metabase.jar)

### 错误修复 | 55.8.3

- 修复通过序列化导入的模型未在搜索结果或模型板块中显示的问题 ([#60437](https://github.com/metabase/metabase/issues/60437))

**Metabot**

*目前仅在私有测试版中提供*

- [Metabot] 修复调用搜索工具时未显示提示文本的问题 ([#61099](https://github.com/metabase/metabase/issues/61099)) ([#61109](https://github.com/metabase/metabase/issues/61109))

## Metabase 55.8

[官方更新日志](https://www.metabase.com/changelog/55#metabase-558)

### 升级 | 55.8

#### Metabase 开源版 | 55.8

- Docker 镜像： [`metabase/metabase:v0.55.8.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.55.8.x/metabase.jar)

#### Metabase 商业版 | 55.8

- Docker 镜像： [`metabase/metabase-enterprise:v1.55.8.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.55.8.x/metabase.jar)

### 改进 | 55.8

**查询**

- 改进自定义表达式编辑器中的错误提示信息 ([#60825](https://github.com/metabase/metabase/issues/60825))

**可视化**

- 将单维度饼图中的“内环（Inner Ring）”标签更改为“分组（Breakout）” ([#58723](https://github.com/metabase/metabase/issues/58723))

**仪表板**

- 修复仪表板卡片中“官方”图标显示过小的问题 ([#60853](https://github.com/metabase/metabase/issues/60853))
- 修复编辑仪表板卡片时内容溢出的问题 ([#60695](https://github.com/metabase/metabase/issues/60695))
- 在仪表板中编辑饼图时为列标签提供更大显示空间 ([#60637](https://github.com/metabase/metabase/issues/60637))
- 改进编辑仪表板卡片时移除列与切换可视化类型时的错误处理 ([#60543](https://github.com/metabase/metabase/issues/60543))
- 将按钮文案从“以其他方式可视化”更改为“编辑可视化” ([#60325](https://github.com/metabase/metabase/issues/60325))

**报表**

- 在 Slack 通知中禁用链接预览展开 ([#60277](https://github.com/metabase/metabase/issues/60277))

**其他**

- 为数据源搜索添加提示信息 ([#60926](https://github.com/metabase/metabase/issues/60926))
- 修复针对非模型源数据库执行 SQL 数据操作（Action）时报“Card not found”错误的问题 ([#60705](https://github.com/metabase/metabase/issues/60705))
- 为 PUT settings/api/{key} 端点添加 Schema 校验 ([#60645](https://github.com/metabase/metabase/issues/60645))
- 降低 BigQuery 同步过程中的内存压力 ([#59683](https://github.com/metabase/metabase/issues/59683))

### 错误修复 | 55.8

**管理**

- 修复界面中 CSV 上传说明仅提及 Postgres 和 MySQL、遗漏文档已支持的 Redshift 和 ClickHouse 的问题 ([#60229](https://github.com/metabase/metabase/issues/60229))
- 修复 Schema 同步不应为多列同时设置“实体名称（Entity Name）”语义类型的问题 ([#49783](https://github.com/metabase/metabase/issues/49783))

**嵌入**

- 修复嵌入问题和仪表板中字段筛选器区分大小写的问题 ([#29371](https://github.com/metabase/metabase/issues/29371))

**内容组织**

- 修复关闭“Metabase Cloud Storage”的 CSV 上传后无法重新启用的问题 ([#50109](https://github.com/metabase/metabase/issues/50109))

**查询**

- 修复循环嵌套问题无论分配多少内存都会导致 OOM 崩溃的问题 ([#60719](https://github.com/metabase/metabase/issues/60719))
- 修复自定义表达式未校验混合数据类型的问题 ([#57674](https://github.com/metabase/metabase/issues/57674))
- 修复新建问题弹窗中名称输入框文字未加粗的问题 ([#54481](https://github.com/metabase/metabase/issues/54481))
- 修复行数统计格式不一致的问题 ([#48295](https://github.com/metabase/metabase/issues/48295))
- 修复时区输入有误时使用 convertTimezone 的自定义列消失的问题 ([#38498](https://github.com/metabase/metabase/issues/38498))
- 修复未校验自定义表达式中 date/datetime 参数的问题 ([#26512](https://github.com/metabase/metabase/issues/26512))

**报表**

- 修复通过订阅发送的仪表盘图（Gauge）颜色不一致的问题 ([#60324](https://github.com/metabase/metabase/issues/60324))
- 修复导出透视表为 PDF 时出现灰色块遮挡可视化内容的问题 ([#57799](https://github.com/metabase/metabase/issues/57799))

**可视化**

- 修复“格式 > 链接文本”输入框失焦时触发冗余 PUT 请求的问题 ([#60841](https://github.com/metabase/metabase/issues/60841))
- 修复 CSV 最大下载量说明文案有误的问题 ([#60769](https://github.com/metabase/metabase/issues/60769))
- 修复出现“Cannot read properties of undefined (reading ‘column’)”错误的问题 ([#59830](https://github.com/metabase/metabase/issues/59830))
- 修复列格式化中数值 1e-18 因非整数无法转换为 BigInt 而报错的问题 ([#57884](https://github.com/metabase/metabase/issues/57884))
- 修复在图表设置中筛选列时点击“全部移除”行为异常的问题 ([#57327](https://github.com/metabase/metabase/issues/57327))
- 修复为嵌套 JSON 绘制图表时系列显示为 [object Object] 的问题 ([#52684](https://github.com/metabase/metabase/issues/52684))

**其他**

- 修复数据库用户与登录用户名称不一致时 MS SQL Server 连接失败的问题 ([#60665](https://github.com/metabase/metabase/issues/60665))
- 修复鼠标悬停时柱状图数据标签跳动 1px 的问题 ([#48846](https://github.com/metabase/metabase/issues/48846))

## Metabase 55.7

[官方更新日志](https://www.metabase.com/changelog/55#metabase-557)

### 升级 | 55.7

#### Metabase 开源版 | 55.7

- Docker 镜像： [`metabase/metabase:v0.55.7.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.55.7.x/metabase.jar)

#### Metabase 商业版 | 55.7

- Docker 镜像： [`metabase/metabase-enterprise:v1.55.7.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.55.7.x/metabase.jar)

### 改进 | 55.7

**查询**

- 当帮助提示片段处于激活状态时不显示自定义表达式错误 ([#60445](https://github.com/metabase/metabase/issues/60445))

**仪表板**

- 改进仪表板可视化编辑器中气泡大小字段选择器的视觉样式 ([#60380](https://github.com/metabase/metabase/issues/60380))
- 优化仪表板可视化编辑器中对已选列的智能识别 ([#60338](https://github.com/metabase/metabase/issues/60338))
- 在仪表板可视化编辑器中为可拖放列的区域提供更清晰的视觉指示 ([#60281](https://github.com/metabase/metabase/issues/60281))
- 在仪表板可视化编辑器的数据源选择器中新增“重置”按钮 ([#60123](https://github.com/metabase/metabase/issues/60123))

**其他**

- 性能优化：小幅优化透视表性能 ([#60461](https://github.com/metabase/metabase/issues/60461))
- 在 Metabase 初始化设置期间成功连接数据库时显示成功提示信息 ([#60301](https://github.com/metabase/metabase/issues/60301))
- 优化数据库路由界面的说明文案 ([#60216](https://github.com/metabase/metabase/issues/60216))
- 为仪表板错误提示字符串补充多语言翻译 ([#60178](https://github.com/metabase/metabase/issues/60178))

**Metabot**

*目前仅在私有测试版中提供*

- [Metabot] 发送图表配置时仅包含可见的时间线事件 ([#60467](https://github.com/metabase/metabase/issues/60467))
- [Metabot] 将流式响应设为默认模式 ([#60311](https://github.com/metabase/metabase/issues/60311))
- [Metabot] 优化文本流式输出体验 ([#60226](https://github.com/metabase/metabase/issues/60226))
- [Metabot] 迭代优化思考状态与错误提示样式 ([#60095](https://github.com/metabase/metabase/issues/60095))

### 错误修复 | 55.7

**查询**

- 修复查询包含代码片段时无法查看查询预览的问题 ([#60534](https://github.com/metabase/metabase/issues/60534))
- 修复添加特定筛选条件后汇总侧边栏变空白的问题 ([#57573](https://github.com/metabase/metabase/issues/57573))

**报表**

- 修复未配置邮件服务时非管理员用户无法发送 Slack 告警的问题 ([#59266](https://github.com/metabase/metabase/issues/59266))

**仪表板**

- 修复为带前缀的列添加点击行为后出现格式异常的问题 ([#57803](https://github.com/metabase/metabase/issues/57803))
- 修复在仪表板卡片切换为漏斗图时部分设置未保留的问题 ([#60438](https://github.com/metabase/metabase/issues/60438))
- 修复仪表板卡片包含过多系列时浏览器卡死的问题 ([#60385](https://github.com/metabase/metabase/issues/60385))
- 修复多系列仪表板卡片中筛选器关联不同列时下钻使用了错误字段的问题 ([#60572](https://github.com/metabase/metabase/issues/60572))
- 修复点击行为中已分箱数据未正确传递给区间（between）筛选器的问题 ([#52861](https://github.com/metabase/metabase/issues/52861))
- 修复从仪表板导出卡片为 PNG 时标题字体被截断的问题 ([#45499](https://github.com/metabase/metabase/issues/45499))

**可视化**

- 修复趋势图中 SQL 查询与 GUI 查询日期显示不一致的问题 ([#40949](https://github.com/metabase/metabase/issues/40949))
- 修复双 Y 轴图表中悬停在关联右侧 Y 轴的系列上时未显示右侧 Y 轴网格线的问题 ([#48847](https://github.com/metabase/metabase/issues/48847))

**其他**

- 修复编辑器按钮样式不一致的问题 ([#53829](https://github.com/metabase/metabase/issues/53829))

## Metabase 55.6

[官方更新日志](https://www.metabase.com/changelog/55#metabase-556)

### 升级 | 55.6

#### Metabase 开源版 | 55.6

- Docker 镜像： [`metabase/metabase:v0.55.6.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.55.6.x/metabase.jar)

#### Metabase 商业版 | 55.6

- Docker 镜像： [`metabase/metabase-enterprise:v1.55.6.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.55.6.x/metabase.jar)

### 改进 | 55.6

**仪表板**

- 在编辑仪表板卡片时正确处理默认颜色 ([#60115](https://github.com/metabase/metabase/issues/60115))
- 为仪表板上的可视化编辑操作更换新图标 ([#60040](https://github.com/metabase/metabase/issues/60040))
- 改进仪表板卡片缺失列时的错误状态展示 ([#60003](https://github.com/metabase/metabase/issues/60003))
- 优化编辑卡片时撤销/重做按钮的文案标签 ([#59990](https://github.com/metabase/metabase/issues/59990))
- 为未使用新版编辑界面的卡片恢复“编辑问题”入口 ([#59982](https://github.com/metabase/metabase/issues/59982))

**嵌入**

- 移除嵌入首页上 Embedding SDK 的 Beta 徽章 ([#59857](https://github.com/metabase/metabase/issues/59857))
- 为新版 iframe 嵌入新增 ready 事件处理器 ([#59714](https://github.com/metabase/metabase/issues/59714))

**其他**

- 修复 Firefox 在开发环境下下载失败的问题 ([#59880](https://github.com/metabase/metabase/issues/59880))
- 更新界面翻译（2025-06-26） ([#60156](https://github.com/metabase/metabase/issues/60156))
- 缩小设置标签可点击尺寸以减少误触 ([#59818](https://github.com/metabase/metabase/issues/59818))
- 改进无首页仪表板访问权限的设置管理员所看到的错误状态提示 ([#59817](https://github.com/metabase/metabase/issues/59817))
- 为新菜单项添加唯一 key 以修复控制台报错 ([#60117](https://github.com/metabase/metabase/issues/60117))
- 清理 X-ray 侧边栏的视觉显示问题 ([#59739](https://github.com/metabase/metabase/issues/59739))
- 区分外部重映射与显式连接（explicit join） ([#60029](https://github.com/metabase/metabase/issues/60029))
- 停止断言请求未被取消 ([#59962](https://github.com/metabase/metabase/issues/59962))

### 错误修复 | 55.6

**管理**

- 修复向示例数据库上传数据时“适用附加条款”弹窗文字不可读的问题 ([#60230](https://github.com/metabase/metabase/issues/60230))
- 修复管理前端未加载到新建子集合时未能为该子集合设置权限的问题 ([#41498](https://github.com/metabase/metabase/issues/41498))

**数据库**

- 修复 Postgres JSONB 的 “?” 运算符与字段筛选器不兼容的问题 ([#49373](https://github.com/metabase/metabase/issues/49373))

**嵌入**

- SDK：修复从可视化编辑器设置中打开取色器时取色器被弹窗遮挡在下方的问题 ([#60116](https://github.com/metabase/metabase/issues/60116))
- 修复无标签页但含筛选器的仪表板在设置 titled=false 时误禁用 PDF 导出的问题 ([#59503](https://github.com/metabase/metabase/issues/59503))

**内容组织**

- 修复 `POST /api/cards/dashboards` 中存在 N+1 查询的问题 ([#59906](https://github.com/metabase/metabase/issues/59906))

**查询**

- 修复仪表板日期筛选器中的时间部分对结果不生效的问题 ([#59778](https://github.com/metabase/metabase/issues/59778))
- 修复出现“Invalid query: {:stages [{:collection [‘should be a string’ ‘non-blank string’]}]}”无效查询错误的问题 ([#59675](https://github.com/metabase/metabase/issues/59675))
- 修复输入时仪表板筛选器输入框内容溢出的问题 ([#59306](https://github.com/metabase/metabase/issues/59306))
- 修复设置“无语义类型”后对“星期几（Day of week）”和“小时内分钟（Minute of hour）”执行 X-ray 时抛出空指针（nil）异常的问题 ([#23820](https://github.com/metabase/metabase/issues/23820))

**报表**

- 修复小屏宽度下仪表板编辑模式不允许拖拽卡片但鼠标光标仍变为拖拽图标的问题 ([#56495](https://github.com/metabase/metabase/issues/56495))

**可视化**

- 修复通过可视化编辑器对仪表板级别进行任意修改后导致问题中设置的系列格式丢失的问题 ([#59580](https://github.com/metabase/metabase/issues/59580))
- 修复条形图启用“显示数据点数值”时未显示最大值的问题 ([#59507](https://github.com/metabase/metabase/issues/59507))
- 修复对象详情可视化触发冗余 API 请求的问题 ([#56830](https://github.com/metabase/metabase/issues/56830))

**其他**

- 修复点击“+ 新建”按钮后焦点未自动移入下拉菜单的问题 ([#56304](https://github.com/metabase/metabase/issues/56304))
- 修复对折线图执行下钻后切换可视化类型抛出错误的问题 ([#55484](https://github.com/metabase/metabase/issues/55484))

## Metabase 55.5

[官方更新日志](https://www.metabase.com/changelog/55#metabase-555)

### 升级 | 55.5

#### Metabase 开源版 | 55.5

- Docker 镜像： [`metabase/metabase:v0.55.5.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.55.5.x/metabase.jar)

#### Metabase 商业版 | 55.5

- Docker 镜像： [`metabase/metabase-enterprise:v1.55.5.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.55.5.x/metabase.jar)

### 改进 | 55.5

**嵌入**

- 打磨面向嵌入场景的引导流程 ([#59854](https://github.com/metabase/metabase/issues/59854), [#59850](https://github.com/metabase/metabase/issues/59850), [#59825](https://github.com/metabase/metabase/issues/59825), [#59784](https://github.com/metabase/metabase/issues/59784), [#59712](https://github.com/metabase/metabase/issues/59712), [#59694](https://github.com/metabase/metabase/issues/59694))
- 为新版 iframe 嵌入新增使用现有用户会话的选项 ([#59701](https://github.com/metabase/metabase/issues/59701))
- Embedding SDK：修复短暂闪烁“Question new not found error”报错的问题 ([#59696](https://github.com/metabase/metabase/issues/59696))
- 允许在新版 iframe 嵌入中更新更多设置项 ([#59487](https://github.com/metabase/metabase/issues/59487))

**其他**

- 新增格式化快捷键 Shift + Command + F ([#59534](https://github.com/metabase/metabase/issues/59534))
- 对不受支持的数据库引擎隐藏数据库路由选项 ([#59934](https://github.com/metabase/metabase/issues/59934), [#59849](https://github.com/metabase/metabase/issues/59849), [#59806](https://github.com/metabase/metabase/issues/59806))
- 增强“添加数据”组件的键盘可操作性 ([#59468](https://github.com/metabase/metabase/issues/59468))
- 解决集合模块中的循环依赖问题 ([#59685](https://github.com/metabase/metabase/issues/59685))

### 错误修复 | 55.5

**管理**

- 修复可滚动下拉框缺少底部内边距的问题 ([#54974](https://github.com/metabase/metabase/issues/54974))

**运维**

- 修复问题或仪表板名称过长时序列化因“Filename too long”失败的问题 ([#59233](https://github.com/metabase/metabase/issues/59233))

**内容组织**

- 修复回收站集合未遵循用户所选语言的问题 ([#59260](https://github.com/metabase/metabase/issues/59260))
- 修复执行无关操作后错误弹窗再次出现的问题 ([#55382](https://github.com/metabase/metabase/issues/55382))
- Safari：修复完整搜索页面中文字发生重叠的问题 ([#52013](https://github.com/metabase/metabase/issues/52013))
- 修复侧边栏打开时“…”按钮视觉焦点状态错误的问题 ([#51898](https://github.com/metabase/metabase/issues/51898))

**查询**

- 修复 `most-specific-common-ancestor` 因参数顺序不同而计算出错误公共祖先的问题 ([#59366](https://github.com/metabase/metabase/issues/59366))
- 修复原生查询编辑器与可视化区域之间分隔条拖拽异常的问题 ([#59110](https://github.com/metabase/metabase/issues/59110))
- 修复表元数据中同一张表存在两个指向另一张表的外键时界面隐式显示首个外键的问题 ([#40676](https://github.com/metabase/metabase/issues/40676))
- [MLv2] 修复从含隐式分组的多阶段查询中移除字段导致报错的问题 ([#35067](https://github.com/metabase/metabase/issues/35067))

**报表**

- 修复将图表拖拽到仪表板顶部耗时过长的问题 ([#59645](https://github.com/metabase/metabase/issues/59645))

**可视化**

- 修复列信息浮层显示在列设置浮层后方的问题 ([#55637](https://github.com/metabase/metabase/issues/55637))
- 修复原生查询按小于 1 的步长对经纬度分箱时网格地图异常的问题 ([#49462](https://github.com/metabase/metabase/issues/49462))
- 修复同时包含正负值的堆叠柱状图在工具提示中显示不合理百分比拆分的问题 ([#47596](https://github.com/metabase/metabase/issues/47596))

**其他**

- 修复从 v55 降级回 v54 后启动报错的问题 ([#59566](https://github.com/metabase/metabase/issues/59566))

## Metabase 55.4

[官方更新日志](https://www.metabase.com/changelog/55#metabase-554)

### 升级 | 55.4

#### Metabase 开源版 | 55.4

- Docker 镜像： [`metabase/metabase:v0.55.4.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.55.4.x/metabase.jar)

#### Metabase 商业版 | 55.4

- Docker 镜像： [`metabase/metabase-enterprise:v1.55.4.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.55.4.x/metabase.jar)

### 改进 | 55.4

- 新增禁用保存上次使用仪表板参数值的选项 ([#48055](https://github.com/metabase/metabase/issues/48055))
- 更新 npm `latest` 标签对应的 Embedding SDK 版本 ([#59532](https://github.com/metabase/metabase/issues/59532))
- 新增面向嵌入场景的引导流程 ([#58853](https://github.com/metabase/metabase/issues/58853), [#59612](https://github.com/metabase/metabase/issues/59612), [#59476](https://github.com/metabase/metabase/issues/59476))
- 修复卡片 before-update 钩子总是强制触发更新的问题 ([#59559](https://github.com/metabase/metabase/issues/59559))

### 错误修复 | 55.4

**管理**

- 修复 JWT SSO URI 字段未强制设为必填导致 Embedding SDK 与 iframe 的 SSO 失败的问题 ([#59307](https://github.com/metabase/metabase/issues/59307))
- 修复字段值搜索端点对引用 UUID 的外键字段漏返部分字段值的问题 ([#59020](https://github.com/metabase/metabase/issues/59020))
- 修复未校验**管理 > 设置**中 `From Name` 输入内容的问题 ([#58037](https://github.com/metabase/metabase/issues/58037))

**嵌入**

- 修复在 URL 中传入 `?locale` 时静态嵌入问题无法下载结果的问题 ([#53037](https://github.com/metabase/metabase/issues/53037))

**查询**

- 修复在问题的聚合块中调整列顺序会意外改动后续查询阶段自定义表达式的问题 ([#59273](https://github.com/metabase/metabase/issues/59273))
- 修复重新排序同一字段的多个分组后导致筛选器和图表损坏的问题 ([#48306](https://github.com/metabase/metabase/issues/48306))

**报表**

- 修复全新实例中示例仪表板文字被截断损坏的问题 ([#58308](https://github.com/metabase/metabase/issues/58308))

**可视化**

- 修复仅绘制单一系列时面积图重复显示两次数据点数值的问题 ([#57370](https://github.com/metabase/metabase/issues/57370))
- 修复 Metabase 0.54.2.4 中列间距过大难以调整且调整后无法保持的问题 ([#56639](https://github.com/metabase/metabase/issues/56639))

**其他**

- 修复升级至 v54 后原生编辑器快捷键失效的问题 ([#59284](https://github.com/metabase/metabase/issues/59284))

## Metabase 55.3

[官方更新日志](https://www.metabase.com/changelog/55#metabase-553)

### 升级 | 55.3

#### Metabase 开源版 | 55.3

- Docker 镜像： [`metabase/metabase:v0.55.3.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.55.3.x/metabase.jar)

#### Metabase 商业版 | 55.3

- Docker 镜像： [`metabase/metabase-enterprise:v1.55.3.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.55.3.x/metabase.jar)

### 改进 | 55.3

- 联动筛选器在关联无法生效时发出警告或禁止关联 ([#14595](https://github.com/metabase/metabase/issues/14595))
- 支持为字符串列指定“包含（Contains）”作为默认筛选运算符 ([#56921](https://github.com/metabase/metabase/issues/56921))
- 实体名称过长导致无法保存时向用户显示友好错误提示 ([#5030](https://github.com/metabase/metabase/issues/5030))

**其他**

- 修复设置按钮的颜色显示 ([#59347](https://github.com/metabase/metabase/issues/59347))
- 优化区间设置中“刻度线数量”的交互细节 ([#59254](https://github.com/metabase/metabase/issues/59254), [#59299](https://github.com/metabase/metabase/issues/59299))
- 为仪表板参数卡片 API 补充测试用例 ([#59205](https://github.com/metabase/metabase/issues/59205))

### 错误修复 | 55.3

**数据库**

- 修复同步任务在判断能否同步表时意外使用连接角色的问题 ([#59499](https://github.com/metabase/metabase/issues/59499))
- 修复为特定数据库启用或禁用上传功能时数据库缓存陈旧未更新的问题 ([#59184](https://github.com/metabase/metabase/issues/59184))

**查询**

- 修复选择字段筛选器后无法更改变量的问题 ([#51679](https://github.com/metabase/metabase/issues/51679))
- 修复非字符串列上单值与多值字符串筛选器控件异常的问题 ([#59352](https://github.com/metabase/metabase/issues/59352))
- 修复选中单个较长筛选值时内容超出屏幕范围的问题 ([#44090](https://github.com/metabase/metabase/issues/44090))

**其他**

- 修复编辑模式下可视化编辑器仪表板卡片标题旁的展开箭头未隐藏的问题 ([#59280](https://github.com/metabase/metabase/issues/59280))
- 修复 `:alias/escaped->original` 未豁免规范化且未保持 string => string 键映射的问题 ([#42307](https://github.com/metabase/metabase/issues/42307))

## Metabase 55.2

[官方更新日志](https://www.metabase.com/changelog/55#metabase-552)

### 升级 | 55.2

#### Metabase 开源版

- Docker 镜像： [`metabase/metabase:v0.55.2.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.55.2.x/metabase.jar)

#### Metabase 商业版 | 55.2

- Docker 镜像： [`metabase/metabase-enterprise:v1.55.2.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.55.2.x/metabase.jar)

### 改进 | 55.2

- 从 v55 起将新版搜索引擎设为默认选项 ([#58718](https://github.com/metabase/metabase/issues/58718))
- 点击仪表板卡片标题时直接跳转至对应问题，不再弹出仅含一项的菜单 ([#58797](https://github.com/metabase/metabase/issues/58797))
- 移除 data-editing API ([#58955](https://github.com/metabase/metabase/issues/58955))
- 编辑元数据但未作任何更改时不再显示成功状态提示 ([#58946](https://github.com/metabase/metabase/issues/58946))
- Embedding SDK：在错误信息中隐藏 JWT 令牌响应内容 ([#59108](https://github.com/metabase/metabase/issues/59108))
- 修复认证卡片中的拼写错误 ([#59101](https://github.com/metabase/metabase/issues/59101))
- 修复 metabase_metadata 同步期间误报 keyset not exists 日志的问题 ([#59032](https://github.com/metabase/metabase/issues/59032))
- 添加社区翻译说明提示 ([#58789](https://github.com/metabase/metabase/issues/58789))

**嵌入**

- Embedding SDK 重构：将 authMethod 重命名为 preferredAuthMethod ([#59099](https://github.com/metabase/metabase/issues/59099))
- 移除 Embedding SDK 测试中的临时变通代码 ([#59097](https://github.com/metabase/metabase/issues/59097))
- 恢复此前跳过的 Embedding SDK 测试用例 ([#59029](https://github.com/metabase/metabase/issues/59029))
- 在 55 正式版发布后移除包的预发布标识符 ([#59017](https://github.com/metabase/metabase/issues/59017))
- 在 55 正式版发布后更新 Embedding SDK 发布工作流 ([#59016](https://github.com/metabase/metabase/issues/59016))
- 为新版 iframe 嵌入的 SSO 身份验证补充端到端测试 ([#58939](https://github.com/metabase/metabase/issues/58939))
- 为新版 iframe 嵌入支持 SSO 身份验证 ([#58567](https://github.com/metabase/metabase/issues/58567))
- Embedding SDK 重构：将认证相关函数移至 auth-common 模块 ([#58557](https://github.com/metabase/metabase/issues/58557))
- 为水印背景使用固定尺寸并更新来源 URL ([#58647](https://github.com/metabase/metabase/issues/58647))
- 将“镜像（mirror）”数据库重命名为“目标（destination）”数据库 ([#58438](https://github.com/metabase/metabase/issues/58438))

### 错误修复 | 55.2

**管理**

- 修复“使用 Google 登录”按钮宽度不再占满 100% 的问题 ([#58928](https://github.com/metabase/metabase/issues/58928))
- 修复同步期间警告产生大量日志消息的问题 ([#16838](https://github.com/metabase/metabase/issues/16838))

**数据库**

- 修复尝试同步无权限的表时导致 Metabase 在 Oracle 上同步失败的问题 ([#58304](https://github.com/metabase/metabase/issues/58304))

**内容组织**

- 修复保存问题弹窗未自动聚焦的问题 ([#54708](https://github.com/metabase/metabase/issues/54708))

**查询**

- 修复自定义列上下钻失败的问题 ([#59005](https://github.com/metabase/metabase/issues/59005))
- 修复新版可视化空状态提示对原生查询不合理的问题 ([#58806](https://github.com/metabase/metabase/issues/58806))
- 修复映射到多系列仪表板卡片的参数缺少字段值的问题 ([#58328](https://github.com/metabase/metabase/issues/58328))
- 修复在自定义列中使用聚合函数时自定义表达式编辑器缺少校验的问题 ([#58230](https://github.com/metabase/metabase/issues/58230))
- 修复仅有单个数据库时新建 SQL 问题页面数据库选择器闪烁的问题 ([#57644](https://github.com/metabase/metabase/issues/57644))
- 修复模型被错误显示为西格玛（Σ）图标的问题 ([#54400](https://github.com/metabase/metabase/issues/54400))
- 修复在包含表连接的问题中查看关联表 ID 详情时显示错误数据的问题 ([#28095](https://github.com/metabase/metabase/issues/28095))

**可视化**

- 修复目标线工具提示格式与坐标轴刻度格式不一致的问题 ([#48473](https://github.com/metabase/metabase/issues/48473))
- 修复负值与 X 轴标签重叠导致难以阅读的问题 ([#48130](https://github.com/metabase/metabase/issues/48130))

## Metabase 55.1

[官方更新日志](https://www.metabase.com/changelog/55#metabase-551)

### 升级 | 55.1

#### Metabase 开源版 | 55.1

- Docker 镜像： [`metabase/metabase:v0.55.1.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.55.1.x/metabase.jar)

#### Metabase 商业版 | 55.1

- Docker 镜像： [`metabase/metabase-enterprise:v1.55.1.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.55.1.x/metabase.jar)

### 破坏性变更 | 55.1

- 透视表的 XLSX 导出现在改为导出为普通 XLSX 文件，而非 Excel 原生数据透视表（PivotTable）格式 ([#56622](https://github.com/metabase/metabase/issues/56622), [#58313](https://github.com/metabase/metabase/issues/58313))
  - 在导出时勾选相应选项后，数据仍会按透视后的结构导出，但生成的 XLSX 文件将不再使用 Excel PivotTable 交互界面。
  - 作出此变更的原因是 Excel PivotTable 无法原生支持 Metabase 的全部聚合函数，此前会导致 XLSX 导出结果出现准确性问题。
  - 如果必须使用 Excel PivotTable，请改为导出未聚合的数据，再直接在 Excel 中创建透视表。
- 更新 Embedding SDK 的 JWT SSO 认证流程
  - 如果您正将 JWT 认证与 Embedding SDK 搭配使用，需要调整处理 JWT 令牌的方式。详情请参阅 [SDK 54 及更早版本 JWT SSO 配置升级指南](https://www.metabase.com/docs/latest/embedding/authentication#upgrade-guide-for-jwt-sso-setups-on-sdk-version-54-or-below)
- 移除静态嵌入中已弃用的 `hide_download_button` 哈希参数支持 ([#58401](https://github.com/metabase/metabase/issues/58401))
  - 该参数自 v51 起已弃用，请改用 [`downloads` 参数](https://www.metabase.com/docs/v0.55/embedding/static-embedding-parameters#customizing-the-appearance-of-a-static-embed)。

### 新功能 | 55.1

**数据库**

- 支持 Databricks 多目录（multi-catalog）连接 ([#55732](https://github.com/metabase/metabase/issues/55732), [#57148](https://github.com/metabase/metabase/issues/57148), [#57484](https://github.com/metabase/metabase/issues/57484))
- [数据库路由](https://www.metabase.com/docs/v0.55/permissions/database-routing) ([#54648](https://github.com/metabase/metabase/issues/54648), [#57117](https://github.com/metabase/metabase/issues/57117), [#57070](https://github.com/metabase/metabase/issues/57070), [#56931](https://github.com/metabase/metabase/issues/56931), [#56901](https://github.com/metabase/metabase/issues/56901), [#56853](https://github.com/metabase/metabase/issues/56853))
  - 使用模板数据库构建问题，并根据用户属性选择实际执行查询的数据库
- MongoDB 支持[基础数据沙箱](https://www.metabase.com/docs/v0.55/permissions/data-sandboxes#basic-data-sandboxes-filter-by-a-column-in-the-table) ([#49303](https://github.com/metabase/metabase/issues/49303))
  - 基于用户属性实施行级安全控制
  - 注意：MongoDB 暂不支持基于 SQL 问题的高级数据沙箱
- MySQL 和 SQL Server 支持[连接身份模拟](https://www.metabase.com/docs/v0.55/permissions/impersonation) ([#57622](https://github.com/metabase/metabase/issues/57622))
  - 使用数据库角色控制 Metabase 中的数据查看权限

**可视化**

- 全新的仪表板卡片编辑界面 ([#48280](https://github.com/metabase/metabase/issues/48280), [#58106](https://github.com/metabase/metabase/issues/58106), [#57560](https://github.com/metabase/metabase/issues/57560), [#58525](https://github.com/metabase/metabase/issues/58525), [#58484](https://github.com/metabase/metabase/issues/58484), [#58437](https://github.com/metabase/metabase/issues/58437), [#58399](https://github.com/metabase/metabase/issues/58399), [#58311](https://github.com/metabase/metabase/issues/58311), [#57833](https://github.com/metabase/metabase/issues/57833), [#57830](https://github.com/metabase/metabase/issues/57830), [#57829](https://github.com/metabase/metabase/issues/57829), [#58274](https://github.com/metabase/metabase/issues/58274), [#58237](https://github.com/metabase/metabase/issues/58237), [#58228](https://github.com/metabase/metabase/issues/58228), [#58243](https://github.com/metabase/metabase/issues/58243), [#57957](https://github.com/metabase/metabase/issues/57957), [#57919](https://github.com/metabase/metabase/issues/57919), [#57806](https://github.com/metabase/metabase/issues/57806), [#57805](https://github.com/metabase/metabase/issues/57805), [#58933](https://github.com/metabase/metabase/issues/58933))
  - 复用同一查询以不同方式可视化结果
  - 无需编辑原始查询即可添加或移除分组
  - 拖拽度量与维度并组合多个系列
  - 基于独立组件构建漏斗图
  - 以及更多能力！
- 支持调整柱状图和折线图上的网格线数量 ([#56910](https://github.com/metabase/metabase/issues/56910))

**管理**

- 开发实例 ([#56579](https://github.com/metabase/metabase/issues/56579), [#57620](https://github.com/metabase/metabase/issues/57620), [#57553](https://github.com/metabase/metabase/issues/57553), [#57746](https://github.com/metabase/metabase/issues/57746))
  - 按固定费用部署开发或预发布（staging）Metabase 实例，此前需要额外创建一份独立订阅。
- 可自定义日志级别 ([#57524](https://github.com/metabase/metabase/issues/57524), [#57205](https://github.com/metabase/metabase/issues/57205), [#57022](https://github.com/metabase/metabase/issues/57022), [#56973](https://github.com/metabase/metabase/issues/56973), [#56772](https://github.com/metabase/metabase/issues/56772), [#57667](https://github.com/metabase/metabase/issues/57667))
  - 支持在管理界面直接选择日志级别
  - 内置常见排障场景的日志预设，如序列化或联动筛选器
- 表元数据新增多种类型强制转换策略
  - 支持在表元数据中配置 String → Integer、String → Float、Float → Integer 和 Datetime → Date 转换，此前仅支持转换为时间类型。
  - 另见下方查询构建器中新增的列类型转换自定义表达式。

**查询**

- 为仪表板和 SQL 字段筛选器新增布尔类型筛选器 ([#57435](https://github.com/metabase/metabase/issues/57435))

**自定义表达式**

- 所有 SQL 数据库（Oracle 上的 date() 除外）及 MongoDB 现已支持 `date()`、`text()` 和 `integer()` 类型转换表达式 ([#55774](https://github.com/metabase/metabase/issues/55774), [#57653](https://github.com/metabase/metabase/issues/57653), [#56180](https://github.com/metabase/metabase/issues/56180), [#56177](https://github.com/metabase/metabase/issues/56177), [#55704](https://github.com/metabase/metabase/issues/55704), [#56178](https://github.com/metabase/metabase/issues/56178))。
- Postgres、MySQL/MariaDB、BigQuery、Redshift、ClickHouse 和 Snowflake 现已支持用于拆分字符串的 `splitPart()` 表达式 ([#55935](https://github.com/metabase/metabase/issues/55935), [#55938](https://github.com/metabase/metabase/issues/55938), [#55918](https://github.com/metabase/metabase/issues/55918), [#55914](https://github.com/metabase/metabase/issues/55914), [#55691](https://github.com/metabase/metabase/issues/55691))
- `date()` 自定义表达式除将字符串转为日期外，现还支持将日期时间截断为日期 ([#57448](https://github.com/metabase/metabase/issues/57448), [#57523](https://github.com/metabase/metabase/issues/57523))
- `integer()` 自定义表达式除将字符串转为整数外，现还支持对浮点数取整 ([#56817](https://github.com/metabase/metabase/issues/56817))
- 新增自定义表达式：
  - `datetime()`：将字符串转换为日期时间 ([#58048](https://github.com/metabase/metabase/issues/58048))
  - `float()`：将字符串转换为浮点数 ([#56814](https://github.com/metabase/metabase/issues/56814), [#56982](https://github.com/metabase/metabase/issues/56982))
  - 两者均支持 Postgres、MySQL/MariaDB、BigQuery、Redshift、ClickHouse 和 Snowflake。
- 支持将常量作为独立的自定义表达式使用（MongoDB 暂不支持） ([#56534](https://github.com/metabase/metabase/issues/56534), [#56533](https://github.com/metabase/metabase/issues/56533), [#56334](https://github.com/metabase/metabase/issues/56334), [#56254](https://github.com/metabase/metabase/issues/56254), [#56942](https://github.com/metabase/metabase/issues/56942))

**嵌入**

- Embedding SDK 身份验证支持 SAML ([#56869](https://github.com/metabase/metabase/issues/56869), [#58641](https://github.com/metabase/metabase/issues/58641))
- 支持在静态嵌入和公开嵌入中按单个实体分别禁用 PDF 和结果下载 ([#56131](https://github.com/metabase/metabase/issues/56131), [#56211](https://github.com/metabase/metabase/issues/56211), [#56541](https://github.com/metabase/metabase/issues/56541))
  - `downloads` URL 参数除 `true` 和 `false` 外，现还接受 `results` 和 `pdf`。

**其他**

- 键盘快捷键 ([#57212](https://github.com/metabase/metabase/issues/57212), [#57116](https://github.com/metabase/metabase/issues/57116), [#56812](https://github.com/metabase/metabase/issues/56812), [#56806](https://github.com/metabase/metabase/issues/56806), [#56798](https://github.com/metabase/metabase/issues/56798), [#56610](https://github.com/metabase/metabase/issues/56610), [#56457](https://github.com/metabase/metabase/issues/56457), [#55945](https://github.com/metabase/metabase/issues/55945))
  - 为创建问题、收藏仪表板等常见操作提供上下文快捷键。按 ? 可查看快捷键列表。

### 改进 | 55.1

**报表**

- 使用免费开源版 Metabase 的用户在订阅导出的 PDF 中将看到“Powered by Metabase”徽标 ([#58096](https://github.com/metabase/metabase/issues/58096), [#57501](https://github.com/metabase/metabase/issues/57501), [#57266](https://github.com/metabase/metabase/issues/57266), [#57088](https://github.com/metabase/metabase/issues/57088))
- 记住用户上次选择的下载格式 ([#50651](https://github.com/metabase/metabase/issues/50651))
- 限制“按分钟”调度选项的可选时间间隔 ([#56068](https://github.com/metabase/metabase/issues/56068))

**查询**

- 无参数自定义表达式统一使用括号 ([#56835](https://github.com/metabase/metabase/issues/56835))
  - 今后请输入 `Count()` 而非 `Count`。既有查询不受影响。
- 数值下拉筛选器支持使用其他问题的结果作为筛选值来源 ([#56825](https://github.com/metabase/metabase/issues/56825))
- 支持在仪表板筛选器控件中按“Enter”键提交筛选值 ([#57388](https://github.com/metabase/metabase/issues/57388))
- 重命名日期选择器标签：“特定日期（Specific dates）”改为“固定日期范围（Fixed date range）”，“相对日期（Relative dates）”改为“相对日期范围（Relative date range）” ([#56699](https://github.com/metabase/metabase/issues/56699))
- 查询构建器的搜索框筛选器支持按重映射字段值搜索 ([#56621](https://github.com/metabase/metabase/issues/56621))
- 在自定义表达式编辑器中提供更精确的错误提示信息 ([#57332](https://github.com/metabase/metabase/issues/57332), [#57199](https://github.com/metabase/metabase/issues/57199), [#57170](https://github.com/metabase/metabase/issues/57170), [#56984](https://github.com/metabase/metabase/issues/56984), [#56962](https://github.com/metabase/metabase/issues/56962), [#55737](https://github.com/metabase/metabase/issues/55737))

**数据建模**

- 简化表元数据的编辑体验 ([#57518](https://github.com/metabase/metabase/issues/57518), [#56374](https://github.com/metabase/metabase/issues/56374), [#56289](https://github.com/metabase/metabase/issues/56289), [#36956](https://github.com/metabase/metabase/issues/36956), [#56060](https://github.com/metabase/metabase/issues/56060), [#58434](https://github.com/metabase/metabase/issues/58434))
  - 仅显示与数据库字段类型兼容的语义类型
  - 改进列排序界面
- 改进分群的查看和编辑体验 ([#56213](https://github.com/metabase/metabase/issues/56213), [#56151](https://github.com/metabase/metabase/issues/56151), [#56146](https://github.com/metabase/metabase/issues/56146))

**界面**

- 整理“+ 新建”菜单并新增“添加实体”按钮 ([#57649](https://github.com/metabase/metabase/issues/57649), [#57647](https://github.com/metabase/metabase/issues/57647), [#57641](https://github.com/metabase/metabase/issues/57641), [#57605](https://github.com/metabase/metabase/issues/57605), [#57616](https://github.com/metabase/metabase/issues/57616), [#57555](https://github.com/metabase/metabase/issues/57555), [#57496](https://github.com/metabase/metabase/issues/57496))
  - 从“+ 新建”菜单中移除集合、模型和指标。
  - 可在对应的“浏览……”页面中创建集合、模型和指标
  - 也可通过导航侧边栏创建集合
- 改进管理任务页面 ([#56791](https://github.com/metabase/metabase/issues/56791), [#56664](https://github.com/metabase/metabase/issues/56664), [#56491](https://github.com/metabase/metabase/issues/56491), [#56383](https://github.com/metabase/metabase/issues/56383))
  - 支持对任务进行排序、筛选和分页
  - 在任务详情中新增下载、复制和查看日志操作
- 为空可视化添加辅助说明文本，引导用户如何创建可视化 ([#55706](https://github.com/metabase/metabase/issues/55706))

**其他**

- 从受支持的翻译列表中移除泛用的 zh（请改用具体的 `zh-*` 区域设置） ([#57672](https://github.com/metabase/metabase/issues/57672))
- 支持为 Google Sheets 点击“立即同步”，无需等待下次定时同步 ([#54940](https://github.com/metabase/metabase/issues/54940))

<details>
<summary>查看更多……</summary>

- 优化版本信息获取逻辑 ([#58000](https://github.com/metabase/metabase/issues/58000))
- 不再为目标数据库显示 Schema ([#58409](https://github.com/metabase/metabase/issues/58409))
- 将原生查询侧边栏图标移至顶部标题栏 ([#58501](https://github.com/metabase/metabase/issues/58501))
- 为同步期间的表筛选添加日志记录 ([#58777](https://github.com/metabase/metabase/issues/58777))
- 垂直居中单选框标签 ([#58389](https://github.com/metabase/metabase/issues/58389))
- 在筛选器浮层中使用更具表意性的图标 ([#58377](https://github.com/metabase/metabase/issues/58377))
- 修复 Embedding SDK 中时间线事件工具提示的日期文字颜色 ([#58122](https://github.com/metabase/metabase/issues/58122))
- 移除 Embedding SDK 嵌入仪表板的页脚 ([#57779](https://github.com/metabase/metabase/issues/57779))
- 移除数据库、表和字段上的 entity_id ([#58236](https://github.com/metabase/metabase/issues/58236))
- 修复地理位置仪表板筛选器类型的检查逻辑 ([#57677](https://github.com/metabase/metabase/issues/57677))
- 将 regexextract 重命名为 regexExtract ([#57013](https://github.com/metabase/metabase/issues/57013))
- 改为检查分类坐标轴类型，而非检查“分类（Category）”语义类型 ([#57128](https://github.com/metabase/metabase/issues/57128))
- 计算与参数兼容的列时，以 `has_field_values` 检查替代 `Category` 检查 ([#56825](https://github.com/metabase/metabase/issues/56825))
- 修复重映射字段的筛选器输入框占位符文本 ([#56691](https://github.com/metabase/metabase/issues/56691))
- 在查询构建器筛选器中按 Esc 键关闭搜索结果下拉框 ([#56562](https://github.com/metabase/metabase/issues/56562))
- 修复查看旧卡片历史记录时报“Cannot SELECT a Card without including :card_schema”错误的问题 ([#56394](https://github.com/metabase/metabase/issues/56394))
- 确保为 CSV 下载缓冲输出流 ([#58238](https://github.com/metabase/metabase/issues/58238))
- 更新告警调度中 Cron 语法的说明文案 ([#58518](https://github.com/metabase/metabase/issues/58518))
- 将“Doing science”改为句首大写格式，不再使用全大写 ([#58404](https://github.com/metabase/metabase/issues/58404))
- 新增 field-values API 端点 ([#58403](https://github.com/metabase/metabase/issues/58403))
- 整理设置菜单结构 ([#58365](https://github.com/metabase/metabase/issues/58365))
- 将表单输入框字体大小统一为 md（14px）并优化间距 ([#58258](https://github.com/metabase/metabase/issues/58258))
- 修复数据集路由的 401 与 403 状态码区分 ([#57871](https://github.com/metabase/metabase/issues/57871))
- 统一使用 ToolbarButton 渲染主视图顶部操作按钮 ([#57791](https://github.com/metabase/metabase/issues/57791))
- 修复嵌入代码模板中的 Python 换行符问题 ([#57350](https://github.com/metabase/metabase/issues/57350))
- 让订阅筛选器的提示文案更清晰 ([#57299](https://github.com/metabase/metabase/issues/57299))
- 将 /api/ee/gsheets/folder 重命名为 /api/ee/gsheets/connection ([#57239](https://github.com/metabase/metabase/issues/57239))
- 禁止非管理员调用仅限管理员使用的 Google Sheets 端点 ([#57186](https://github.com/metabase/metabase/issues/57186))
- 在嵌入实体的侧边栏中隐藏实体 ID ([#57052](https://github.com/metabase/metabase/issues/57052))
- 为 GET /task/ 端点新增排序能力 ([#56795](https://github.com/metabase/metabase/issues/56795))
- 修复重新排序表列时界面闪烁的问题 ([#56543](https://github.com/metabase/metabase/issues/56543))
- 为 `/task/` 端点新增筛选能力，并新增 `/task/unique_tasks` 端点 ([#56451](https://github.com/metabase/metabase/issues/56451))
- 仅向发起同步的管理员显示 Google Sheets 同步状态 ([#55587](https://github.com/metabase/metabase/issues/55587))

</details>

### API 变更

请参阅 [API 更新日志](https://www.metabase.com/docs/v0.55/developers-guide/api-changelog)

### 错误修复

**管理**

- 修复删除包含超过 65535 个字段的数据库时失败的问题 ([#58491](https://github.com/metabase/metabase/issues/58491))
- 修复存在仅大小写不同的同名表或 Schema 时导致同步中断的问题 ([#56949](https://github.com/metabase/metabase/issues/56949))
- 修复创建、编辑或删除用户组时缺少错误处理的问题 ([#52886](https://github.com/metabase/metabase/issues/52886))
- 修复 SSO 未遵循 MAX_SESSION_AGE 和 MB_SESSION_COOKIES 配置的问题 ([#51889](https://github.com/metabase/metabase/issues/51889))
- 修复 sync_schema 端点应为异步执行却以同步方式运行（主要在 Snowflake 上）的问题 ([#41964](https://github.com/metabase/metabase/issues/41964))
- 修复 Redshift 外部表中的整数列未能获取有效元数据的问题 ([#41788](https://github.com/metabase/metabase/issues/41788))

**查询**

- 修复 ClickHouse 中 UUID 与文本比较失效的问题 ([#58579](https://github.com/metabase/metabase/issues/58579))
- 修复汇总侧边栏中重复显示分箱信息的问题 ([#57697](https://github.com/metabase/metabase/issues/57697))
- 修复无法使用浏览器前进/后退导航操作模型编辑器的问题 ([#55486](https://github.com/metabase/metabase/issues/55486))
- 修复复制模型时错误提示用户将该模型添加到仪表板的问题 ([#54452](https://github.com/metabase/metabase/issues/54452))
- 修复默认筛选器名称未遵循 `include-current` 参数的问题 ([#50139](https://github.com/metabase/metabase/issues/50139))
- 修复被禁用“创建查询”权限的用户在空仪表板上仍看到“提出新问题”提示的问题 ([#44937](https://github.com/metabase/metabase/issues/44937))
- 修复对表执行 X-ray 后导航侧边栏集合树未显示新建集合的问题 ([#57493](https://github.com/metabase/metabase/issues/57493))
- 修复搜索值选择器中部分值无法被选中的问题 ([#56210](https://github.com/metabase/metabase/issues/56210))
- 修复 `Offset(CumulativeSum(...), 1)` 无法正常工作的问题 ([#55720](https://github.com/metabase/metabase/issues/55720))
- 修复自定义表达式在两个返回日期的聚合函数之间嵌套日期函数时失效的问题 ([#55622](https://github.com/metabase/metabase/issues/55622))
- 修复创建新指标时聚合表达式编辑器未能正确处理名为 Count 的列的问题 ([#55300](https://github.com/metabase/metabase/issues/55300))
- 修复当 MB_JDBC_DATA_WAREHOUSE_UNRETURNED_CONNECTION_TIMEOUT_SECONDS 值更大时 MB_DB_QUERY_TIMEOUT_MINUTES 被忽略的问题 ([#54739](https://github.com/metabase/metabase/issues/54739))
- 修复公开下载链接可能触发 URL 长度上限的问题 ([#51813](https://github.com/metabase/metabase/issues/51813))
- 修复无法区分可隐式连接的列分组的问题 ([#46845](https://github.com/metabase/metabase/issues/46845))
- 修复带筛选条件计算的指标之间出现冲突的问题 ([#25455](https://github.com/metabase/metabase/issues/25455))
- 修复下拉菜单打开时点击列名未能关闭菜单的问题 ([#16789](https://github.com/metabase/metabase/issues/16789))

**可视化**

- 修复自定义 GeoJSON 被删除后渲染地图可视化时错误提示不友好的问题 ([#39134](https://github.com/metabase/metabase/issues/39134))
- 修复货币标签选项文字未显示的问题 ([#58727](https://github.com/metabase/metabase/issues/58727))
- 修复当视口宽度小于约 1060px 时可视化行数统计发生不必要换行的问题 ([#55518](https://github.com/metabase/metabase/issues/55518))
- 修复透视表未为仅含单一取值的系列显示总计的问题 ([#52333](https://github.com/metabase/metabase/issues/52333))
- 修复条件格式应用于多列时在订阅中无法显示的问题 ([#58234](https://github.com/metabase/metabase/issues/58234))
- 修复按时间单位分组时仪表盘图（Gauge）显示异常的问题 ([#55728](https://github.com/metabase/metabase/issues/55728))
- 修复更改度量小数位数直接影响 Y 轴刻度值的问题 ([#35046](https://github.com/metabase/metabase/issues/35046))
- 修复地图可视化中点击“保存为默认视图”未保存卡片的问题 ([#20263](https://github.com/metabase/metabase/issues/20263))

**报表**

- 修复订阅筛选器值显示技术格式日期而非人类可读格式的问题 ([#24651](https://github.com/metabase/metabase/issues/24651))
- 修复 XLSX 导出中的格式化问题 ([#54498](https://github.com/metabase/metabase/issues/54498))
- 修复 XLSX 导出中小计和总计将最小值、最大值、平均值及去重计数错误按求和聚合的问题 ([#54497](https://github.com/metabase/metabase/issues/54497))
- 修复语义类型为“头像图片 URL（Avatar IMG URL）”的列在订阅发送时显示原始 URL 而非图片的问题 ([#40189](https://github.com/metabase/metabase/issues/40189))
- 修复列数超过 8 列时 JSON 导出会对列重新排序的问题 ([#12247](https://github.com/metabase/metabase/issues/12247))

<details>
<summary>查看更多……</summary>

**其他**

- 修复同步结束阶段发生错误时字段值扫描未短路中止的问题 ([#51683](https://github.com/metabase/metabase/issues/51683))
- 修复指纹计算未遵循 effective_type 的问题 ([#15937](https://github.com/metabase/metabase/issues/15937))
- 修复在字符串筛选器选择器中切换运算符后内边距消失的问题 ([#58923](https://github.com/metabase/metabase/issues/58923))
- 修复 Metabase 为整数字段错误设置“分类（Category）”语义类型的问题 ([#33888](https://github.com/metabase/metabase/issues/33888))
- 修复首次尝试更改字体时未生效的问题 ([#45486](https://github.com/metabase/metabase/issues/45486))
- 修复部分情况下表元数据页面的类型下拉菜单无法完整显示的问题 ([#56428](https://github.com/metabase/metabase/issues/56428))
- 修复字段顺序侧边抽屉的加载状态破坏元数据页面布局的问题 ([#56371](https://github.com/metabase/metabase/issues/56371))
- 修复编辑权限时 Mongo 表列表显示变短的问题 ([#56823](https://github.com/metabase/metabase/issues/56823))
- 修复问题工具栏按钮悬停背景色不一致的问题 ([#55520](https://github.com/metabase/metabase/issues/55520))
- 修复可视化编辑器实体仍使用 card.entity_id 而非 card.id 的问题 ([#58285](https://github.com/metabase/metabase/issues/58285))
- 修复移动项目时“最近使用”列表未排除当前集合的问题 ([#57057](https://github.com/metabase/metabase/issues/57057))
- 修复 type/Category 缺少非语义类型祖先的问题 ([#56504](https://github.com/metabase/metabase/issues/56504))
- 修复列排序与预定义列顺序配合不佳的问题 ([#56482](https://github.com/metabase/metabase/issues/56482))
- 修复在数据参考中无法更改字段的外键类型映射的问题 ([#55618](https://github.com/metabase/metabase/issues/55618))
- 修复在数据参考的字段详情视图中无法更改字段语义类型的问题 ([#55617](https://github.com/metabase/metabase/issues/55617))
- 修复 `lang` 属性未遵循用户区域设置、转而使用实例区域设置的问题 ([#49538](https://github.com/metabase/metabase/issues/49538))

</details>
