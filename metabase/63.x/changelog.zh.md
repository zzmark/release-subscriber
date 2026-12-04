# Metabase 63.x

- [官方更新日志](https://www.metabase.com/changelog/63)
- [版本支持周期](https://www.metabase.com/version-support)
- 首发日期：`2026-07-07`｜停止支持（EOL）：`2026-11-01`
- 整合版本（共 11 个，按版本号降序排列）：`63.22`、`63.21`、`63.20`、`63.19`、`63.18`、`63.17`、`63.16`、`63.15`、`63.14`、`63.2`、`63.1`

## Metabase 63.22

[官方更新日志](https://www.metabase.com/changelog/63#metabase-6322)

### 升级 | 63.22

#### Metabase 开源版 | 63.22

- Docker 镜像：[`metabase/metabase:v0.63.22.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.63.22.x/metabase.jar)

#### Metabase 商业版 | 63.22

- Docker 镜像：[`metabase/metabase-enterprise:v1.63.22.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.63.22.x/metabase.jar)

### 错误修复 | 63.22

#### 管理

- 修复沙箱响应包含列指纹的问题，现予以移除。 [#83366](https://github.com/metabase/metabase/pull/83366)
- 修复数据仓库与 RLCS 配合使用时的边界情况问题。 [#85440](https://github.com/metabase/metabase/issues/85440)
- 修复 Docker 镜像信任 emSign ECC Root CA - G3 根证书的安全问题，现不再信任该证书。 [#85066](https://github.com/metabase/metabase/pull/85066)
- 修复 HTTP 请求头校验不足的问题。 [#82509](https://github.com/metabase/metabase/pull/82509)
- 修复 metabase.PREMIUM_FEATURES_LAST_UPDATED Cookie 处理不当的问题。 [#82514](https://github.com/metabase/metabase/pull/82514)

#### 数据库

- 修复 ClickHouse 兼容性问题，将相关版本更新至 26.9 / 0.11.0。 [#82869](https://github.com/metabase/metabase/issues/82869)
- 修复 JAR 清单缺少 Add-Opens 项的问题。 [#85226](https://github.com/metabase/metabase/pull/85226)
- 修复数据库连接失败后未关闭空连接池的问题。 [#84206](https://github.com/metabase/metabase/issues/84206)
- 修复 Databricks 驱动无法按配置使用 Thrift 客户端的问题。 [#79840](https://github.com/metabase/metabase/issues/79840)

#### 查询

- 修复代码片段引用检查不足的问题。 [#83685](https://github.com/metabase/metabase/pull/83685)

#### 仪表板

- 修复一对多连接后链式筛选约束处理异常的问题，改为使用半连接应用约束。 [#83955](https://github.com/metabase/metabase/pull/83955)

#### 内容组织

- 修复发送 POST /oauth/authorize/decision 请求时携带 Referer 请求头的问题，现予以省略。 [#76305](https://github.com/metabase/metabase/issues/76305)

#### 其他

- 修复 Metabot 结构化查询传递给前端的格式问题，改为以 MBQL 5 格式发送。 [#83113](https://github.com/metabase/metabase/issues/83113)

## Metabase 63.21

[官方更新日志](https://www.metabase.com/changelog/63#metabase-6321)

### 升级 | 63.21

#### Metabase 开源版 | 63.21

- Docker 镜像：[`metabase/metabase:v0.63.21.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.63.21.x/metabase.jar)

#### Metabase 商业版 | 63.21

- Docker 镜像：[`metabase/metabase-enterprise:v1.63.21.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.63.21.x/metabase.jar)

### 改进 | 63.21

#### 管理

- 在更新设置页和安全中心显示版本终止支持的横幅。 [#83276](https://github.com/metabase/metabase/pull/83276)
- 允许配置可读和可写路径。 [#81794](https://github.com/metabase/metabase/pull/81794)
- 重新设计 SAML 和 OIDC 设置页面。 [#81833](https://github.com/metabase/metabase/issues/81833)

#### 数据库

- 将配置的路径限制应用于 SQLite 数据库文件。 [#83497](https://github.com/metabase/metabase/pull/83497)

### 错误修复 | 63.21

#### 管理

- 修复沙箱配置校验不足的问题。 [#84315](https://github.com/metabase/metabase/pull/84315)
- 修复 API 中 ex-info 异常数据的跟踪与处理问题。 [#83774](https://github.com/metabase/metabase/pull/83774)
- 修复 load-from-h2 和 dump-to-h2 复制会话的问题，现不再复制会话。 [#83914](https://github.com/metabase/metabase/pull/83914)
- 修复 SQLite 序列化数据校验不足的问题。 [#83791](https://github.com/metabase/metabase/pull/83791)
- 修复 result_metadata 处理不当的问题。 [#84195](https://github.com/metabase/metabase/pull/84195)
- 修复相关功能状态不可用时未报告沙箱和身份模拟策略的问题，现无论功能是否可用均予以报告。 [#83788](https://github.com/metabase/metabase/pull/83788)
- 修复在获授权的特定 Schema 中上传 CSV 后丢失后续上传权限的问题。 [#70292](https://github.com/metabase/metabase/issues/70292)

#### 数据库

- 修复已索引实体搜索结果未排除数据库路由用户的问题。 [#82702](https://github.com/metabase/metabase/pull/82702)

#### 查询

- 修复从列传递给聚合的元数据未做筛选的问题。 [#83416](https://github.com/metabase/metabase/issues/83416)
- 修复查询错误响应与日志处理不当的问题。 [#84585](https://github.com/metabase/metabase/pull/84585)
- 修复查询已有汇总时，returned-columns 未忽略 :fields 的问题。 [#83820](https://github.com/metabase/metabase/issues/83820)
- 修复查询中间件未跟踪敏感列的问题。 [#83593](https://github.com/metabase/metabase/pull/83593)
- 修复不需要 native_form 时查询响应仍保留该字段的问题。 [#83807](https://github.com/metabase/metabase/pull/83807)
- 修复数据透视表分组字段组合数未受限制的问题。 [#83882](https://github.com/metabase/metabase/pull/83882)

#### 可视化

- Gdgt-3328：修复导入集合后现有自定义可视化失效的问题。 [#83808](https://github.com/metabase/metabase/issues/83808)

## Metabase 63.20

[官方更新日志](https://www.metabase.com/changelog/63#metabase-6320)

### 升级 | 63.20

#### Metabase 开源版 | 63.20

- Docker 镜像：[`metabase/metabase:v0.63.20.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.63.20.x/metabase.jar)

#### Metabase 商业版 | 63.20

- Docker 镜像：[`metabase/metabase-enterprise:v1.63.20.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.63.20.x/metabase.jar)

### 改进 | 63.20

#### 管理

- 将仪表板和问题渲染为 PDF 或 PNG 时，限制可使用的链接和图片 URL 类型。 [#82755](https://github.com/metabase/metabase/pull/82755)

#### 数据库

- 针对允许的网络，Snowflake 和 Databricks 现在会额外校验包含主机地址的连接参数，包括百分号编码的 Snowflake 参数。 [#83126](https://github.com/metabase/metabase/pull/83126)
- 更严格地校验 Snowflake、Vertica 等数据库的 JDBC 连接选项，阻止可访问任意 URL 或本地文件的属性。 [#83156](https://github.com/metabase/metabase/pull/83156)
- 加强对 SQLite 数据库连接详情的校验。 [#83285](https://github.com/metabase/metabase/pull/83285)
- 数据库连接校验会拒绝更多可能实例化任意 Java 类的不安全 JDBC 属性。 [#82785](https://github.com/metabase/metabase/pull/82785)
- Druid 连接不再接受含分号、引号或空白字符的主机和端口值。 [#83286](https://github.com/metabase/metabase/pull/83286)

#### 嵌入

- 公开数据透视查询端点不再在错误响应中暴露卡片的 SQL、名称、堆栈跟踪或列指纹。 [#82531](https://github.com/metabase/metabase/pull/82531)
- 移除嵌入首页的反馈表单。现在点击“I ran into issues”会直接关闭首页。 [#83930](https://github.com/metabase/metabase/pull/83930)
- 关闭自动重新运行后，嵌入的问题仍可按需重新运行。 [#83595](https://github.com/metabase/metabase/issues/83595)

### 错误修复 | 63.20

#### 管理

- 修复沙箱用户、身份模拟用户和数据库路由用户误用持久化模型缓存，从而可能通过引用模型卡片绕过沙箱限制的问题。 [#82579](https://github.com/metabase/metabase/pull/82579)
- 修复 mb git-sync 导出冲突。远程同步不再将冲突任务视为上次成功同步，重试时仍会检测并合并远端更改。 [#83683](https://github.com/metabase/metabase/pull/83683)

#### 数据库

- 修复 Postgres 展开 JSON 时因连接用户没有列的 SELECT 权限而报“permission denied”，并跳过整张表字段同步的问题。 [#83790](https://github.com/metabase/metabase/issues/83790)
- 修复同步时 _metabase_metadata 表可修改非描述性属性的问题，现仅允许设置描述性元数据属性。 [#83886](https://github.com/metabase/metabase/pull/83886)

#### 运维

- 修复删除仪表板会永久删除订阅的问题。 [#81667](https://github.com/metabase/metabase/issues/81667)
- 修复邮件提醒和订阅中表格摘要重复带链接的问题，现已移除该链接（整张表本身已是链接）。 [#34165](https://github.com/metabase/metabase/issues/34165)
- 修复远程同步中创建公开链接后仪表板未标记为已更改的问题。 [#83004](https://github.com/metabase/metabase/issues/83004)

#### 查询

- 修复从 0.55 升级后，api/card/:card-id/query/export-format 返回 500 的问题。 [#81323](https://github.com/metabase/metabase/issues/81323)

#### 仪表板

- 修复更新问题时显示与移动问题有关的误导性错误消息的问题。 [#82617](https://github.com/metabase/metabase/issues/82617)
- 修复“更新仪表板筛选器”的点击行为影响表格所有行而非选定列、从而阻止在其他列上下钻或分组的问题。 [#82956](https://github.com/metabase/metabase/issues/82956)

#### 文档

- 修复没有根集合 Curate 管理权限时，在现有文档中新建图表无法保存的问题。 [#81837](https://github.com/metabase/metabase/issues/81837)

#### 界面调整

- 修复缓存失效策略框顶部间距异常的问题。 [#83884](https://github.com/metabase/metabase/issues/83884)

## Metabase 63.19

[官方更新日志](https://www.metabase.com/changelog/63#metabase-6319)

### 升级 | 63.19

#### Metabase 开源版 | 63.19

- Docker 镜像：[`metabase/metabase:v0.63.19.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.63.19.x/metabase.jar)

#### Metabase 商业版 | 63.19

- Docker 镜像：[`metabase/metabase-enterprise:v1.63.19.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.63.19.x/metabase.jar)

### 改进 | 63.19

#### 管理

- 当自托管实例使用存在严重漏洞的 Metabase 版本时，向管理员显示“立即升级”横幅。 [#82214](https://github.com/metabase/metabase/pull/82214)
- 在使用情况分析中记录数据操作（Action）的执行情况。 [#82257](https://github.com/metabase/metabase/pull/82257)

#### 嵌入

- Embedding SDK 会提醒仍使用 React 18 的宿主应用，后续将要求使用 React 19。 [#82432](https://github.com/metabase/metabase/pull/82432)

### 错误修复 | 63.19

#### 管理

- 修复远程同步，使重命名或移动已同步集合时更新其全部内容的仓库路径，而不仅更新集合文件。 [#82865](https://github.com/metabase/metabase/pull/82865)
- 修复嵌套卡片参数的 values_source_config.card_id 可能泄露用户无权读取的私有卡片数据的权限绕过问题。 [#82600](https://github.com/metabase/metabase/pull/82600)
- 修复非管理员用户无法创建提醒的问题。 [#78101](https://github.com/metabase/metabase/issues/78101)
- 修复 Auth0 的 SAML 单点注销问题，在注销请求中包含 `SessionIndex`。 [#77837](https://github.com/metabase/metabase/issues/77837)

#### 数据库

- 修复 Snowflake 驱动 HTTP 连接池泄漏导致所有查询在重启前持续阻塞的问题。 [#83093](https://github.com/metabase/metabase/issues/83093)
- 修复解析用户自定义数据类型别名时使用别名而非底层类型的问题。 [#62335](https://github.com/metabase/metabase/issues/62335)
- 修复已删除或已归档的表遗留外键关系、阻塞 Data Studio 查找和替换的问题。 [#82615](https://github.com/metabase/metabase/issues/82615)

#### 运维

- 修复自适应缓存策略忽略“最短查询时长”、将每次查询都缓存的问题。 [#78340](https://github.com/metabase/metabase/issues/78340)
- 修复预先刷新缓存按历史累计热度而非近期热度预热参数组合的问题。 [#78341](https://github.com/metabase/metabase/issues/78341)

#### 嵌入

- 修复 mapQuestionClickActions 插件的自定义操作不显示在 EditableDashboard 点击操作弹窗中的问题。 [#82832](https://github.com/metabase/metabase/pull/82832)
- 修复 InteractiveQuestion 和 StaticQuestion 在查询尚未结束时短暂显示“run your code”空状态而非加载提示的问题。 [#82693](https://github.com/metabase/metabase/pull/82693)
- 修复嵌入式仪表板仍可提供已归档（移入回收站）卡片数据的安全问题。 [#82529](https://github.com/metabase/metabase/pull/82529)
- 修复 SDK 实体导航到 GUI（MBQL）问题时丢失点击行为筛选条件的问题。 [#82409](https://github.com/metabase/metabase/pull/82409)

#### AI

- 修复应用日志可能以明文泄露 pgvector / 语义搜索数据库凭据的问题。 [#82930](https://github.com/metabase/metabase/pull/82930)

#### 查询

- 修复错误消息中受限表 ID 被错误添加千位分隔符的问题，现显示为普通数字。 [#82772](https://github.com/metabase/metabase/pull/82772)
- 修复大型 Schema 下 SQL 编辑器按键响应约比 54 版之前的 Ace 编辑器慢一倍、显示查询结果时更慢的问题。 [#77377](https://github.com/metabase/metabase/issues/77377)

#### 可视化

- 修复图表设置弹窗中“显示为”下拉选项被裁切的问题。 [#79319](https://github.com/metabase/metabase/pull/79319)
- 修复类别映射重复处理后，订阅中的行图报“Series not found”的问题。 [#82654](https://github.com/metabase/metabase/issues/82654)

#### 内容组织

- 修复尚无个人集合的新实例上 GET /api/collection 返回 500 的问题。 [#83130](https://github.com/metabase/metabase/pull/83130)

#### 未分类

- 修复文档侧栏中“Agent-driven development”链接发生重定向且未正确高亮的问题。 [#82910](https://github.com/metabase/metabase/pull/82910)

## Metabase 63.18

[官方更新日志](https://www.metabase.com/changelog/63#metabase-6318)

### 升级 | 63.18

#### Metabase 开源版 | 63.18

- Docker 镜像：[`metabase/metabase:v0.63.18.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.63.18.x/metabase.jar)

#### Metabase 商业版 | 63.18

- Docker 镜像：[`metabase/metabase-enterprise:v1.63.18.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.63.18.x/metabase.jar)

### 改进 | 63.18

#### 嵌入

- 允许向 `EditableDashboard` 传入 `dataPicker`。 [#82259](https://github.com/metabase/metabase/pull/82259)

### 错误修复 | 63.18

#### 管理

- 修复简单行列级安全策略（RCLS）无法比较列值与用户属性时放行并暴露所有行的问题。 [#81821](https://github.com/metabase/metabase/issues/81821)

#### 运维

- 修复 Windows 主机上远程同步推送总是失败的问题，涉及所有 Git 提供商。 [#74095](https://github.com/metabase/metabase/issues/74095)
- 修复 load-from-h2 因转储和加载复制列表中遗漏 transform 表、违反 fk_metabase_table_transform_id 而失败的问题。 [#78704](https://github.com/metabase/metabase/issues/78704)

#### AI

- 修复 MCP 搜索响应的 Schema 校验。 [#82202](https://github.com/metabase/metabase/issues/82202)
- 修复将 Metabase 托管在子路径下时，MCP OAuth 授权表单提交到错误路径的问题。 [#77723](https://github.com/metabase/metabase/issues/77723)

#### 查询

- 修复取消选择问题中的部分列后，数据透视表无法运行的问题。 [#81203](https://github.com/metabase/metabase/issues/81203)
- MCP：修复在 SQL Server（MSSQL）上生成包含 OFFSET 却缺少 ORDER BY 的无效查询的问题。 [#81988](https://github.com/metabase/metabase/issues/81988)

## Metabase 63.17

[官方更新日志](https://www.metabase.com/changelog/63#metabase-6317)

### 升级 | 63.17

#### Metabase 开源版 | 63.17

- Docker 镜像：[`metabase/metabase:v0.63.17.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.63.17.x/metabase.jar)

#### Metabase 商业版 | 63.17

- Docker 镜像：[`metabase/metabase-enterprise:v1.63.17.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.63.17.x/metabase.jar)

### 改进 | 63.17

#### 管理

- 新增 MB_DISABLE_LEGACY_STARTUP_ENCRYPTION，可在发现旧版明文时拒绝启动，避免启动时自动加密。 [#82097](https://github.com/metabase/metabase/pull/82097)
- 在 GET /api/transform/run/:run-id 中检查对转换的读取权限。 [#81761](https://github.com/metabase/metabase/pull/81761)
- 启动时加密旧版明文时显示警告，并确保迁移不遗留明文。 [#81898](https://github.com/metabase/metabase/pull/81898)
- 使用各设置的名称作为加密上下文保存其值。 [#81751](https://github.com/metabase/metabase/pull/81751)
- 仅从已认证超级用户的请求推导 site-url。 [#81130](https://github.com/metabase/metabase/pull/81130)

#### 数据库

- 尝试将转换的目标表更改为其源表之一时显示错误。 [#81676](https://github.com/metabase/metabase/pull/81676)

#### 性能优化

- 优化 fix-sql-params 正则表达式。 [#81893](https://github.com/metabase/metabase/pull/81893)
- 无需设置参数时不再访问数据仓库服务器。 [#81727](https://github.com/metabase/metabase/pull/81727)

#### 运维

- 向用户显示 HTTP 500 响应正文中的错误。 [#74693](https://github.com/metabase/metabase/pull/74693)
- 即使处于新安装模式，也会将示例数据库从 H2 迁移至 SQLite。 [#81596](https://github.com/metabase/metabase/pull/81596)
- 转义用户搜索字符串中的 LIKE 元字符。 [#81161](https://github.com/metabase/metabase/pull/81161)

#### 嵌入

- 整理嵌入设置。 [#81452](https://github.com/metabase/metabase/pull/81452)

#### AI

- Metabot 元数据遵守沙箱、身份模拟和路由规则。 [#81769](https://github.com/metabase/metabase/pull/81769)

### 错误修复 | 63.17

#### 管理

- 修复分组同步包含大量映射时 JWT 管理设置页面崩溃的问题。 [#81838](https://github.com/metabase/metabase/issues/81838)
- 修复 LDAP 未校验服务器证书且未规范化同步属性的问题。 [#81039](https://github.com/metabase/metabase/pull/81039)

#### 数据库

- 修复 MongoDB 中对连接集合（`$lookup`）的嵌套字段进行投影（`$project`）时映射无效的问题。 [#81546](https://github.com/metabase/metabase/issues/81546)
- 修复所有 sql-jdbc 驱动未对身份模拟查询执行单语句限制的问题。 [#81653](https://github.com/metabase/metabase/pull/81653)
- 修复 v0.60.12 中 BigQuery 宽结果集 CSV 导出约比 v0.53.9.5 慢 2.3 倍的问题。 [#79273](https://github.com/metabase/metabase/issues/79273)
- 修复转换为原生查询后未预选 MongoDB 表的问题。 [#80725](https://github.com/metabase/metabase/issues/80725)
- 修复 SQL Server 驱动总是发送 instanceName，导致无法连接 Microsoft Fabric 或 Synapse 无服务器实例的问题。 [#81270](https://github.com/metabase/metabase/issues/81270)

#### 运维

- 修复 JAR 所在路径包含空格时 Metabase 初始化失败的问题。 [#81733](https://github.com/metabase/metabase/issues/81733)

#### 嵌入

- 修复过期的会话 Cookie 覆盖有效嵌入会话请求头的问题。 [#81132](https://github.com/metabase/metabase/issues/81132)

#### AI

- 修复缺少原生问题权限的用户可通过 Metabot 打开 SQL 编辑器的问题。 [#80290](https://github.com/metabase/metabase/issues/80290)

#### 查询

- 修复升级至 v1.63.13/v1.63.14 后，MongoDB 带外键关系的字段无法联动筛选的问题。 [#80557](https://github.com/metabase/metabase/issues/80557)
- 修复同一字段用于连接和汇总时，仪表板时间分组筛选器关联到问题中错误字段的问题。 [#80098](https://github.com/metabase/metabase/issues/80098)
- 修复连接两张存在同名列的沙箱表时缺少 desired-alias->escaped 的问题。 [#70233](https://github.com/metabase/metabase/issues/70233)
- Postgres：修复原生查询使用 :: 进行类型转换时 SQLGlot 解析出错的问题。 [#81373](https://github.com/metabase/metabase/issues/81373)
- 修复 Redshift 将 ‘true’ 当作布尔值，与 character varying 比较时产生“operator does not exist: character varying = boolean”错误的问题。 [#80004](https://github.com/metabase/metabase/issues/80004)
- 修复模型的自定义列名未保存在已保存问题中的问题。 [#65532](https://github.com/metabase/metabase/issues/65532)

## Metabase 63.16

[官方更新日志](https://www.metabase.com/changelog/63#metabase-6316)

### 升级 | 63.16

#### Metabase 开源版 | 63.16

- Docker 镜像：[`metabase/metabase:v0.63.16.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.63.16.x/metabase.jar)

#### Metabase 商业版 | 63.16

- Docker 镜像：[`metabase/metabase-enterprise:v1.63.16.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.63.16.x/metabase.jar)

### 改进 | 63.16

#### 管理

- 加密订阅和提醒的收件人信息，并在发送时执行邮件允许列表规则。 [#81227](https://github.com/metabase/metabase/pull/81227)
- 通过 API 编写原生查询数据操作（Action）时，要求具备原生查询权限。 [#80612](https://github.com/metabase/metabase/pull/80612)

#### 数据库

- 当所有目标 Schema 均提供确切名称时，在服务器端筛选数据库 Schema 以提升性能。 [#81250](https://github.com/metabase/metabase/pull/81250)

#### 运维

- 性能分析包现在包含完整日志输出，方便排查问题。 [#80848](https://github.com/metabase/metabase/pull/80848)

#### 查询

- 减少加载数据时不必要的服务端往返请求，以提升性能。 [#80958](https://github.com/metabase/metabase/pull/80958)

### 错误修复 | 63.16

#### 管理

- 修复序列化导出指定的目标集合 ID 不存在时缺少明确报错的问题，现返回清楚且可指导处理的错误。 [#80809](https://github.com/metabase/metabase/pull/80809)
- 修复 Metabase 在启动时自动加密已有应用数据库的问题，现需使用新命令 `enable-encryption` 显式加密。 [#81237](https://github.com/metabase/metabase/pull/81237)
- 修复具有表级权限的非管理员用户，在访问 GET /api/database/:id/metadata 时失败的问题。 [#81397](https://github.com/metabase/metabase/pull/81397)
- 修复回滚修订时的权限校验问题，现依据恢复后的表定义进行校验。 [#80553](https://github.com/metabase/metabase/pull/80553)
- 修复 Slack 错误报告 API 忽略功能开关，并信任调用方提供的身份而非当前会话用户的问题。 [#80467](https://github.com/metabase/metabase/pull/80467)
- 修复 JWT SSO 分组同步在登录时处理构造的分组声明可能引发 SQL 注入的问题。 [#80615](https://github.com/metabase/metabase/pull/80615)
- 修复通用 OIDC 登录未验证 email_verified 声明、可能造成账户被接管的问题。 [#80269](https://github.com/metabase/metabase/pull/80269)
- 修复从“所有租户用户”切换为按组授权后，Metabot 访问权限未清除的问题。 [#80394](https://github.com/metabase/metabase/issues/80394)

#### 数据库

- 修复 ClickHouse 驱动未正确发送 session_timezone 的问题，日期筛选现在遵循报表时区。 [#79671](https://github.com/metabase/metabase/issues/79671)
- 修复 ClickHouse 在嵌套源查询上按周、月、季度或年分组时出现“Illegal type”错误的回归问题。 [#79648](https://github.com/metabase/metabase/issues/79648)

#### 嵌入

- 修复 MCP Apps 界面凭据过期后导致已缓存资源失去访问权限的问题，现会在过期前自动刷新。 [#80853](https://github.com/metabase/metabase/issues/80853)
- 修复公开和嵌入的仪表板及问题可能暴露非公开或未启用参数字段的问题，现仅公开属于公开字段列且已启用的参数字段。 [#81383](https://github.com/metabase/metabase/pull/81383)
- 修复并发访客嵌入共享同一个 JWT 或访客令牌时的问题，现在多个嵌入问题可正常工作。 [#81021](https://github.com/metabase/metabase/issues/81021)
- 修复特定租户的集合在仪表板问题选择器的面包屑中显示为“Unknown”的问题。 [#80726](https://github.com/metabase/metabase/issues/80726)
- 修复嵌入认证所用 SAML 弹窗未校验来源的安全问题。 [#80494](https://github.com/metabase/metabase/pull/80494)

#### 运维

- 修复 Metabase 启动时无法连接应用数据库未显示底层连接错误的问题。 [#81232](https://github.com/metabase/metabase/issues/81232)

#### 内容组织

- 修复更新通知时请求体未包含 ID 会删除该通知并返回 404 的问题。 [#79821](https://github.com/metabase/metabase/pull/79821)

#### 报表

- 修复邮件通知中的仪表板标题卡片可能注入不安全 HTML 或脚本的问题，并限制 Markdown 链接仅使用安全协议。 [#80597](https://github.com/metabase/metabase/pull/80597)

#### 可视化

- 修复在仪表板查询构建器中新建问题时，可视化预览空白或折叠的问题。 [#79893](https://github.com/metabase/metabase/issues/79893)

## Metabase 63.15

[官方更新日志](https://www.metabase.com/changelog/63#metabase-6315)

### 升级 | 63.15

#### Metabase 开源版 | 63.15

- Docker 镜像：[`metabase/metabase:v0.63.15.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.63.15.x/metabase.jar)

#### Metabase 商业版 | 63.15

- Docker 镜像：[`metabase/metabase-enterprise:v1.63.15.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.63.15.x/metabase.jar)

### 改进 | 63.15

#### 管理

- 通过 API 编写原生查询数据操作（Action）时，要求具备原生查询权限。 [#80612](https://github.com/metabase/metabase/pull/80612)
- 新增使用服务端密钥签署会话密钥的设置。 [#80046](https://github.com/metabase/metabase/pull/80046)
- 对测试订阅端点增加权限检查。 [#80136](https://github.com/metabase/metabase/pull/80136)

#### 嵌入

- 允许将 Embedding SDK 指定为 SAML 弹窗的目标。 [#80479](https://github.com/metabase/metabase/pull/80479)
- 嵌入现在可指定多个后备字体。 [#80442](https://github.com/metabase/metabase/pull/80442)

### 错误修复 | 63.15

#### 管理

- 修复从“所有租户用户”切换为按组授权后，Metabot 访问权限未清除的问题。 [#80394](https://github.com/metabase/metabase/issues/80394)
- 修复允许将身份模拟角色设为驱动用于表示默认角色的保留值的问题，现予以拒绝。 [#80616](https://github.com/metabase/metabase/pull/80616)
- 修复发送通知或使用内联渠道时未校验写权限的问题，现要求具备写权限。 [#80069](https://github.com/metabase/metabase/pull/80069)

#### 数据库

- 修复移除默认行数限制后 Mongo 原生查询预览侧栏异常的问题。 [#80395](https://github.com/metabase/metabase/pull/80395)

#### 运维

- 修复保存查询执行信息时错误地将字符串值按标识符加引号的问题。 [#74468](https://github.com/metabase/metabase/issues/74468)
- 修复向较旧 Metabase 版本导入序列化数据时可能损坏内容却没有警告的问题。 [#78849](https://github.com/metabase/metabase/issues/78849)

## Metabase 63.14

[官方更新日志](https://www.metabase.com/changelog/63#metabase-6314)

### 升级 | 63.14

#### Metabase 开源版 | 63.14

- Docker 镜像：[`metabase/metabase:v0.63.14.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.63.14.x/metabase.jar)

#### Metabase 商业版 | 63.14

- Docker 镜像：[`metabase/metabase-enterprise:v1.63.14.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.63.14.x/metabase.jar)

### 发布说明 | 63.14

此版本着重加强 Metabase 安全性。许多变更此前已纳入仅通过 JAR 和 Docker 镜像发布的小版本。

部分安全措施需要对 Metabase 引入破坏性变更。

**破坏性变更**包括：

- 不再支持以文档未说明的方式或以前端并非严格需要的方式使用 Metabase API。
  - 一项值得注意的 API 变更是：`/api/card/{card-id}/query/{export-format}` 端点现在要求 `parameters` 数组中的每个参数都有非空的 `id`。参数 ID 可从卡片的参数数组条目中取得。GET /api/card/{card-id} 返回的 parameters 数组中，每个条目都包含 id（UUID）、slug 和 target，可一次建立筛选器名称到 ID 的映射并重复使用。
- 用户现在需要对问题在整条依赖链上的所有依赖项拥有集合“查看”权限，包括模型、指标和其他问题。
  - 如果依赖链中有项目所在的集合未向用户授予“查看”权限，卡片会返回权限错误，指出用户无法访问的项目。
- 序列化导出不再包含数据库密钥。导入仍然可用。

### 其他改进 | 63.14

#### 管理

- 安全公告现在清楚地显示受影响版本范围。 [#78649](https://github.com/metabase/metabase/pull/78649)

#### 数据库

- 新增 warehouse-allowed-hosts 设置，用于控制 Metabase 可连接的网络。 [#79181](https://github.com/metabase/metabase/pull/79181)
- 优化无 Schema 层级的数据库的元数据端点响应载荷。 [#73928](https://github.com/metabase/metabase/issues/73928)
- BigQuery：在客户端拒绝过大的查询，并返回易于理解的错误消息 (#79020)。 [#79019](https://github.com/metabase/metabase/issues/79019)

#### 嵌入

- 允许嵌入应用复制到剪贴板。 [#80067](https://github.com/metabase/metabase/issues/80067)

#### 内容组织

- 过滤卡片 API 返回的创建者字段。 [#79065](https://github.com/metabase/metabase/pull/79065)
- 提升 GET /api/collection 的性能。 [#79073](https://github.com/metabase/metabase/pull/79073)

#### 查询

- 提升字段值处理性能。 [#79132](https://github.com/metabase/metabase/pull/79132)

#### 报表

- 从仪表板新建问题时，查询构建器会利用可用屏幕空间，改善显示拥挤的问题。 [#77270](https://github.com/metabase/metabase/pull/77270)

#### 其他

- 通过 OpenRouter 启用 Kimi K3 和 Deepseek V4 Flash 0731。 [#79207](https://github.com/metabase/metabase/pull/79207)
- Metabot 的 AI 提供商新增 Mistral 选项。 [#78521](https://github.com/metabase/metabase/pull/78521)
- 在 Metabot 中新增 Z.AI 提供商。 [#78253](https://github.com/metabase/metabase/pull/78253)
- OpenRouter AI 提供商新增 Mistral Medium 3.5 模型。 [#78644](https://github.com/metabase/metabase/pull/78644)
- 通过 OpenRouter 支持 GLM-5.2 和 DeepSeek V4 Pro 模型。 [#78253](https://github.com/metabase/metabase/pull/78253)

### 错误修复 | 63.14

#### 管理

- 修复 v1.58 收到 SC-2026-015 误报通知的问题。 [#79404](https://github.com/metabase/metabase/issues/79404)
- 修复属于客户 RCLS 权限组的用户无法使用指标的问题。 [#76044](https://github.com/metabase/metabase/issues/76044)

#### 数据库

- 修复大型 Databricks 实例启用多个目录时，IN 元组比较拖慢字段同步、每个 Schema 约耗时 3.5 分钟的问题。 [#79504](https://github.com/metabase/metabase/issues/79504)
- [Snowflake] 修复 Schema 名称含下划线时，同步过程中日志大量输出“Failed to check if table is dynamic”堆栈跟踪的问题。 [#78541](https://github.com/metabase/metabase/issues/78541)

#### 嵌入

- Embedding SDK：修复在仪表板中调整表列宽度时，ResizeObserver → setState 循环触发“Maximum update depth exceeded”并使卡片崩溃的问题。 [#78557](https://github.com/metabase/metabase/issues/78557)
- SDK：修复设置 `targetCollection="tenant"` 后保存目标静默回退至默认根集合“Our Analytics”、导致租户用户根本无法保存的问题。 [#77709](https://github.com/metabase/metabase/issues/77709)
- 修复嵌入式 editableDashboard 在“编辑问题”后失去返回导航的问题。 [#76796](https://github.com/metabase/metabase/issues/76796)

#### 查询

- SQL Server：修复报表时区不是 UTC 时，在 `datetimeoffset` 列使用“今天”相对日期筛选器返回错误行的问题。 [#78612](https://github.com/metabase/metabase/issues/78612)
- 修复查询超时后只显示难以理解的 Metabase 错误“query_processor.middleware.cache Error processing query: Assert failed: (some? %)”的问题。 [#66655](https://github.com/metabase/metabase/issues/66655)
- 修复解析含大型 IN/ARRAY 字面量列表的 SQL 查询时，可能错误改写查询（例如更改 null 值）的问题。 [#74284](https://github.com/metabase/metabase/issues/74284)

## Metabase 63.2

[官方更新日志](https://www.metabase.com/changelog/63#metabase-632)

### 升级 | 63.2

#### Metabase 开源版 | 63.2

- Docker 镜像：[`metabase/metabase:v0.63.2.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.63.2.x/metabase.jar)

#### Metabase 商业版 | 63.2

- Docker 镜像：[`metabase/metabase-enterprise:v1.63.2.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.63.2.x/metabase.jar)

### 错误修复 | 63.2

**嵌入**

- 模块化嵌入：修复 CollectionBrowser 显示仪表板问题的情况 ([#77905](https://github.com/metabase/metabase/issues/77905))

**其他**

- 修复使用自定义最小值和最大值时，色阶条件格式不再对超出范围的值使用端点颜色的问题 ([#77957](https://github.com/metabase/metabase/issues/77957))
- 修复升级促销提示显示不当的问题 ([#77822](https://github.com/metabase/metabase/issues/77822))

## Metabase 63.1

[官方更新日志](https://www.metabase.com/changelog/63#metabase-631)

### 本版有哪些更新？ | 63.1

- [破坏性变更](https://www.metabase.com/changelog/63#breaking-changes--631)
- [AI 更新](https://www.metabase.com/changelog/63#ai-updates--631)
- [嵌入式分析更新](https://www.metabase.com/changelog/63#embedded-analytics-updates--631)
- [新功能](https://www.metabase.com/changelog/63#new-features--631)
- [改进](https://www.metabase.com/changelog/63#enhancements--631)
- [错误修复](https://www.metabase.com/changelog/63#bug-fixes--631)

### 升级 | 63.1

#### Metabase 开源版 | 63.1

- Docker 镜像：[`metabase/metabase:v0.63.1.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.63.1.x/metabase.jar)

#### Metabase 商业版 | 63.1

- Docker 镜像：[`metabase/metabase-enterprise:v1.63.1.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.63.1.x/metabase.jar)

### 破坏性变更 | 63.1

更新了随 Metabase 一起提供的示例数据库，由 H2 改为 SQLite。如果曾根据示例数据库的数据创建问题，这些问题将被删除。

对于 BigQuery 和 Starburst（Trino），“在查询中包含用户 ID 和查询哈希”数据库选项添加的注释现在位于 Metabase 发送的 SQL 末尾，而不在开头。这样，数据仓库错误信息中的行号与原生查询编辑器中的行号一致。如果从查询首行解析该注释，例如分析仓库查询日志，请改从最后一行读取。其他数据库保持原有行为。 [#76462](https://github.com/metabase/metabase/pull/76462)

### AI 更新 | 63.1

- **更多 AI 提供商**

  Metabase 应用内 AI 功能支持更多服务商。将自己的 API 密钥接入 Metabase，即可使用 AI 开始构建内容。当前支持以下服务商：
  - Metabase AI 服务（仅限云版）
  - Anthropic
  - AWS Bedrock（63 新增）
  - Microsoft Azure（63 新增）
  - OpenAI（63 新增）

  请在**管理 > AI > AI 设置 > 连接提供商**中配置 Metabase 的 AI。

- **MCP 改进**

  MCP 服务器现已支持：
  - 在 MCP 客户端中显示内联图表 ([#75550](https://github.com/metabase/metabase/pull/75550))。可以让 AI 展示柱状图。参见 [MCP 文档](https://www.metabase.com/docs/v0.63/ai/mcp#using-the-mcp-server)。
  - 创建[指标](https://www.metabase.com/docs/v0.63/data-modeling/metrics) ([#76690](https://github.com/metabase/metabase/pull/76690))
  - 将原生 SQL 保存为问题 ([#76170](https://github.com/metabase/metabase/pull/76170))
  - 搜索问题、仪表板和集合 ([#76316](https://github.com/metabase/metabase/pull/76316))
  - 审计：**管理 > AI > MCP > 授权**中新增标签页，可跟踪 OAuth 动态客户端的注册、批准与拒绝记录。

### 嵌入式分析更新 | 63.1

- **在 React SDK 中使用自定义可视化**（Pro/Enterprise）

  通过 `MetabaseProvider` 上新增的 `allowedCustomVisualizations` 属性，为嵌入内容启用指定的自定义可视化。

- **SDK 的 `use-action` Hook**

  使用 `useAction` Hook，可在用户点击按钮或提交应用表单时触发数据操作（Action）。参见 [SDK Action 文档](https://www.metabase.com/docs/v0.63/embedding/sdk/actions)。

### 新功能 | 63.1

- **双因素认证（2FA）**（Pro/Enterprise）

  现在可通过认证器应用设置双因素认证，并使用邮件 2FA 作为后备方式。先在**管理设置 > 认证**中启用，然后在用户的**账户设置**中配置。

- **矩形树图**

  新增矩形树图，用于展示层级关系或各部分占整体的比例。

  创建问题，在“汇总”中选择一个指标，在“分组依据”中选择两个分组，然后选择矩形树图查看结果。

- **订阅中的 PDF 附件**

  仪表板的邮件和 Slack 订阅新增“附加仪表板 PDF”开关。PDF 在服务端生成。可创建新的[仪表板订阅](https://www.metabase.com/docs/v0.63/dashboards/subscriptions)进行体验。

  OSS/Starter 版 Metabase 发出的 PDF 带有水印。

- **支持向 Snowflake 上传 CSV** ([#35069](https://github.com/metabase/metabase/issues/35069))
- **指标浏览器的维度选择器**

  在[指标浏览器](https://www.metabase.com/docs/v0.63/questions/metrics-explorer)中查看一个或多个指标时，新的侧栏选择器使选择维度更方便。

### 改进 | 63.1

- 管理员现在可以从问题或仪表板邀请其他人加入 Metabase。
- 地图和详情图现在可以在静态可视化中渲染，包括导出的 PDF 和仪表板订阅。
- 数据透视表现在也以透视表的形式出现在订阅中，不再变为普通表格。
- 文档新增描述字段。
- 从 Trino、Presto 和 Athena 同步列及表描述。
- 示例数据库改用 SQLite，此前随附的是 H2 数据库。
- 在 Data Studio 中筛选已发布的表。

<details>

<summary>查看更多……</summary>

**管理**

- 处理敏感数据时，可以隐藏“请管理员创建公开链接”提示 ([#60022](https://github.com/metabase/metabase/issues/60022))
- 提升 Athena 同步字段值的性能 ([#45335](https://github.com/metabase/metabase/issues/45335))
- 避免云数据库创建失败时销毁数据库 ([#76363](https://github.com/metabase/metabase/issues/76363))
- 指纹计算已永久失败时，停止在每次同步时重试 ([#75640](https://github.com/metabase/metabase/issues/75640))
- 拆分过长的邮件收件人列表，避免被 SMTP 服务商拒绝 ([#74825](https://github.com/metabase/metabase/issues/74825))
- 更新 API 密钥管理页面界面 ([#75170](https://github.com/metabase/metabase/issues/75170))

**查询**

- 支持通过 ID 运行已保存的问题 ([#71688](https://github.com/metabase/metabase/issues/71688))
- 数据库不支持区分大小写时隐藏相应选项 ([#75665](https://github.com/metabase/metabase/issues/75665))
- 生成可嵌套 SQL 时不再转义引号内字符串中的注释 ([#39401](https://github.com/metabase/metabase/issues/39401))

**仪表板**

- 应用仪表板筛选器后，可以从卡片编辑可视化或选择“换一种可视化方式” ([#70839](https://github.com/metabase/metabase/issues/70839))

**可视化**

- 在时间序列图中处理 X 轴的 null 值 ([#75962](https://github.com/metabase/metabase/issues/75962))
- 修复坐标轴标签旋转 45 度时被裁切的问题 ([#75815](https://github.com/metabase/metabase/issues/75815))
- 在拆分地图图表下方显示列标签 ([#74774](https://github.com/metabase/metabase/issues/74774))
- 静态导出（PDF、订阅）中的地图图例现在会应用列格式 ([#76024](https://github.com/metabase/metabase/issues/76024))
- 静态导出（PDF、订阅）支持渲染详情视图 ([#75386](https://github.com/metabase/metabase/issues/75386))
- 修复工具提示被弹窗和菜单遮挡的问题 ([#75373](https://github.com/metabase/metabase/issues/75373))

**内容组织**

- 在 Data Studio 中筛选已发布的表 ([#74702](https://github.com/metabase/metabase/issues/74702))

**嵌入**

- SDK 查询构建器控件根据创建查询的权限启用 ([#76862](https://github.com/metabase/metabase/issues/76862))
- 模块化 Embedding SDK 新增遥测，属于自愿参与的匿名使用情况跟踪。管理员可在**管理 > 设置 > 使用情况跟踪**中开启或关闭 ([#75785](https://github.com/metabase/metabase/issues/75785))。
- 在 localhost 上隐藏有关 `sdk-disabled` 的使用问题提示 ([#75930](https://github.com/metabase/metabase/issues/75930))
- 为使用白标功能的客户移除导出 PDF 中的品牌标识 ([#76426](https://github.com/metabase/metabase/issues/76426))

**运维**

- 移除已弃用的 `X-XSS-Protection` HTTP 标头 ([#11444](https://github.com/metabase/metabase/issues/11444))

**其他**

- 货币列表新增太平洋法郎（XPF） ([#75906](https://github.com/metabase/metabase/issues/75906))
- 导出 PDF 时支持表情符号、Markdown 文本对齐和 Visualizer 中自定义的名称 ([#77034](https://github.com/metabase/metabase/issues/77034), [#77031](https://github.com/metabase/metabase/issues/77031), [#77033](https://github.com/metabase/metabase/issues/77033))
- 改进数据透视表和对象详情的 PDF 渲染 ([#76728](https://github.com/metabase/metabase/issues/76728))
- 修复大屏幕上运行查询按钮图标过小的问题 ([#76223](https://github.com/metabase/metabase/issues/76223))
- 性能优化：延迟加载 ECharts、Leaflet 和 react-virtualized 等较重的前端模块，加快首次加载。

</details>

### 错误修复 | 63.1

**管理**

- 修复创建租户用户表单中 `@tenant.slug` 的提示文字错误 ([#76318](https://github.com/metabase/metabase/issues/76318))
- 修复 MySQL 表未关联任何字段的问题 ([#76222](https://github.com/metabase/metabase/issues/76222))
- 修复悬停时名称输入框边框被裁切的问题 ([#75922](https://github.com/metabase/metabase/issues/75922))
- 修复 MCP 的 CORS 允许列表错误区分 URL 末尾斜杠的问题 ([#75839](https://github.com/metabase/metabase/issues/75839))
- 修复权限表错误显示警告图标的问题 ([#75750](https://github.com/metabase/metabase/issues/75750))
- 修复添加组映射后用户预配控件变为“已禁用”的问题 ([#75352](https://github.com/metabase/metabase/issues/75352))
- 修复归档集合失败后仍静默忽略错误并显示成功通知的问题 ([#75180](https://github.com/metabase/metabase/issues/75180))
- 修复界面截断字段名导致不同字段难以区分的问题 ([#75000](https://github.com/metabase/metabase/issues/75000))
- 修复启用身份模拟后连管理员也无法运行 Redshift `SHOW` 查询的问题 ([#74538](https://github.com/metabase/metabase/issues/74538))
- 修复数据库没有已同步表时，表元数据页一直显示加载占位符的问题 ([#74508](https://github.com/metabase/metabase/issues/74508))
- Athena：修复用户缺少 `glue:GetDatabases` 权限时同步一直无法结束的问题 ([#74092](https://github.com/metabase/metabase/issues/74092))
- 修复使用情况分析未记录后台同步作业的问题 ([#73335](https://github.com/metabase/metabase/issues/73335))
- 修复将“All Users”的权限设为“无”时出现的权限冲突 ([#71300](https://github.com/metabase/metabase/issues/71300))
- 修复使缓存失效的端点返回 404 的问题 ([#66499](https://github.com/metabase/metabase/issues/66499))

**数据库**

- 修复 Databricks 忽略 EnableArrow=0 设置的问题 ([#76536](https://github.com/metabase/metabase/issues/76536))
- 修复按嵌套字段分组时未显示完整字段路径的问题 ([#33698](https://github.com/metabase/metabase/issues/33698))

**嵌入**

- 修复接受主题条款的提示中缺少使用条款链接的问题 ([#76727](https://github.com/metabase/metabase/issues/76727))

**运维**

- 修复序列化导出因警告而没有任何输出时仍报告成功（退出码 0 或 HTTP 200）的问题 ([#75176](https://github.com/metabase/metabase/issues/75176))
- 修复序列化时忽略 continue_on_error 和 full_stacktrace 的问题 ([#74622](https://github.com/metabase/metabase/issues/74622))
- 修复带有自引用筛选条件的卡片被误判为循环依赖，导致远程同步导入失败的问题 ([#73133](https://github.com/metabase/metabase/issues/73133))
- 修复通知载荷为 null 导致前端崩溃的问题 ([#73073](https://github.com/metabase/metabase/issues/73073))
- 修复含深层嵌套 MBQL 的问题可以导出，却无法通过远程同步导入的问题 ([#71590](https://github.com/metabase/metabase/issues/71590))
- 修复对含大量字段的实例进行序列化导致内存耗尽（OOM）崩溃的问题 ([#57737](https://github.com/metabase/metabase/issues/57737))

**内容组织**

- 修复刷新查询构建器中打开的表后，面包屑导航缺少 Schema 名称的问题 ([#75393](https://github.com/metabase/metabase/issues/75393))
- 修复删除文档开头带说明文字的图表导致文档崩溃的问题 ([#75137](https://github.com/metabase/metabase/issues/75137))
- 修复无法从已同步的集合中恢复条目的问题 ([#73449](https://github.com/metabase/metabase/issues/73449))
- 修复数据选择器不响应 Shift 加滚动操作的问题 ([#66456](https://github.com/metabase/metabase/issues/66456))

**查询**

- 修复在模型的新建数据操作（Action）对话框中，按 Escape 无法关闭“放弃更改？”提示的问题 ([#75562](https://github.com/metabase/metabase/issues/75562))
- 修复打开通过 API 创建的筛选条件时意外进入自定义表达式编辑器的问题 ([#75144](https://github.com/metabase/metabase/issues/75144))
- 修复切换 SQL 模型的数据库后，依赖该模型的卡片找不到数据源的问题 ([#74561](https://github.com/metabase/metabase/issues/74561))
- 修复表包含已重新映射的字段时，列选择器重复列出同一列的问题 ([#74177](https://github.com/metabase/metabase/issues/74177))
- 修复 ClickHouse 原生查询未正确处理 SETTINGS 的布尔值 true 和 false 的问题 ([#73431](https://github.com/metabase/metabase/issues/73431))
- 修复 ClickHouse 中 WITH RECURSIVE 失效的问题 ([#73161](https://github.com/metabase/metabase/issues/73161))
- 修复有多个联接时笔记本编辑器显示错误表的问题 ([#72823](https://github.com/metabase/metabase/issues/72823))
- 修复依赖关系图遗漏已隐藏的上游表的问题 ([#71630](https://github.com/metabase/metabase/issues/71630))
- 修复下钻后丢失所选列的问题 ([#69105](https://github.com/metabase/metabase/issues/69105))
- 修复保存 SQL 问题时，“这些更改会破坏其他内容”的提示错误列出该问题本身的情况 ([#67973](https://github.com/metabase/metabase/issues/67973))
- 修复自联接的列未重新映射的问题 ([#67808](https://github.com/metabase/metabase/issues/67808))
- 修复以不支持的方式使用自定义表达式时错误提示缺乏可操作性的问题 ([#65218](https://github.com/metabase/metabase/issues/65218))
- 修复联接原生 SQL 模型后无法在查询构建器中选列的问题 ([#64779](https://github.com/metabase/metabase/issues/64779))
- 修复查询报错的行号与 SQL 编辑器行号不一致的问题 ([#64133](https://github.com/metabase/metabase/issues/64133))
- 修复修改查询并删除同名列后，模型元数据覆盖错误的问题 ([#60930](https://github.com/metabase/metabase/issues/60930))
- 修复首次将指标加入汇总步骤时名称错误的问题 ([#58307](https://github.com/metabase/metabase/issues/58307))
- 修复将问题连接到空的仪表板筛选器后行数发生变化的问题 ([#48439](https://github.com/metabase/metabase/issues/48439))
- 修复对已分箱的列应用列筛选时结果不符合预期的问题 ([#15334](https://github.com/metabase/metabase/issues/15334))
- 修复饼图中 `Other` 扇区未显示下钻菜单的问题 ([#5334](https://github.com/metabase/metabase/issues/5334))
- 修复 SQL 筛选器顺序随机变化且无法手动调整的问题 ([#5136](https://github.com/metabase/metabase/issues/5136))

**报表**

- 修复仪表板中已保存问题的面包屑导航显示异常的问题 ([#76202](https://github.com/metabase/metabase/issues/76202))
- 修复链接卡片无法搜索文档的问题 ([#75485](https://github.com/metabase/metabase/issues/75485))
- 修复重命名仪表板后仍显示旧名称的问题 ([#75184](https://github.com/metabase/metabase/issues/75184))
- 修复 SectionLayoutPreview 组件的 key 属性不符合要求的问题 ([#75112](https://github.com/metabase/metabase/issues/75112))
- 修复 ClickHouse 仪表板筛选器在使用外键重映射时绕过 FieldValues 缓存，转而执行高开销 JOIN，导致大表可能耗尽内存的问题 ([#74154](https://github.com/metabase/metabase/issues/74154))
- 修复编辑仪表板的坐标轴配置时“保存”按钮一直禁用的问题 ([#73152](https://github.com/metabase/metabase/issues/73152))
- 修复底层问题默认返回“无结果”时无法使用 Visualizer 的问题 ([#64468](https://github.com/metabase/metabase/issues/64468))

**可视化**

- 修复对 `color-mix` 定义的颜色执行颜色运算失败，导致通知组件崩溃的问题 ([#77124](https://github.com/metabase/metabase/issues/77124))
- 修复图表设置“数据”选项卡中拖动、选项和移除按钮的显示问题 ([#76201](https://github.com/metabase/metabase/issues/76201))
- 修复图表设置中选择控件的显示问题 ([#76200](https://github.com/metabase/metabase/issues/76200))
- 修复同一列上多个互不重叠的条件格式颜色区间未生效的问题 ([#75933](https://github.com/metabase/metabase/issues/75933))
- 修复进度图“目标”设置中的箭头对齐问题 ([#75782](https://github.com/metabase/metabase/issues/75782))
- 修复图表 Y 轴自动定位线条时位置错误的问题 ([#75701](https://github.com/metabase/metabase/issues/75701))
- 修复启用迷你条形图后条件格式失效的问题 ([#75095](https://github.com/metabase/metabase/issues/75095))
- 修复混用紧凑和完整记数格式时，刻度标签可能被裁切且缺少货币符号的问题 ([#74568](https://github.com/metabase/metabase/issues/74568))
- 修复数据透视表在没有数据时不再返回“无结果”的问题 ([#74387](https://github.com/metabase/metabase/issues/74387))
- 修复 0.59.10 版中仪表板卡片可视化的时间偏移错误 ([#73972](https://github.com/metabase/metabase/issues/73972))
- 修复折线图用零填充缺失值时跳过夏令时开始当周的问题 ([#71811](https://github.com/metabase/metabase/issues/71811))
- 修复按月绘制时间序列图时条形重叠的问题 ([#71634](https://github.com/metabase/metabase/issues/71634))
- 修复选择控件溢出可视化设置弹层的问题 ([#71493](https://github.com/metabase/metabase/issues/71493))
- 修复下载 XLSX 文件却收到 JSON 的问题 ([#70365](https://github.com/metabase/metabase/issues/70365))
- 修复原生查询问题的趋势图丢失日期粒度的问题 ([#69525](https://github.com/metabase/metabase/issues/69525))
- 修复原生查询按时间分组且 X 轴使用有序类别刻度时，时段名称格式错误的问题 ([#68179](https://github.com/metabase/metabase/issues/68179))

**其他**

- 修复示例数据库中存在数据操作（Action）时从 v62 升级到 v63 失败的问题 ([#77818](https://github.com/metabase/metabase/issues/77818))
- 修复 getTextColorForBackground 函数在深色模式下返回错误颜色的问题 ([#76593](https://github.com/metabase/metabase/issues/76593))
- 修复 PDF 订阅中卡片无法渲染的问题 ([#76542](https://github.com/metabase/metabase/issues/76542))
- 修复 MCP `search` 文档对搜索范围说明不准确的问题，文档称可搜索卡片、仪表板和集合，实际仅返回表、指标和模型 ([#76317](https://github.com/metabase/metabase/issues/76317))
- 修复在命令面板中搜索操作时结果不符合预期的问题 ([#76055](https://github.com/metabase/metabase/issues/76055))
- 修复在 Excel 中打开导出的 CSV 时英镑符号显示错误的问题 ([#75875](https://github.com/metabase/metabase/issues/75875))
- 修复搜索结果不响应鼠标中键点击的问题 ([#75596](https://github.com/metabase/metabase/issues/75596))
- 修复从公开链接下载数据透视表时丢失透视格式的问题 ([#75545](https://github.com/metabase/metabase/issues/75545))
- 修复云客户遇到的 CPU 占用过高问题 ([#75524](https://github.com/metabase/metabase/issues/75524))
- 修复问题信息面板中部分图标颜色错误的问题 ([#75469](https://github.com/metabase/metabase/issues/75469))
- 修复 Metabot 无法分析有效的多系列横向条形图的问题 ([#74862](https://github.com/metabase/metabase/issues/74862))
- 修复上游表统计信息就绪之前，依赖它的转换可能提前运行的问题 ([#74478](https://github.com/metabase/metabase/issues/74478))
- 修复 MCP 服务器对大数据集分页不稳定且可能误报不支持分页的问题 ([#74369](https://github.com/metabase/metabase/issues/74369))
- 修复时间序列图检测到每周数据时，悬停提示中的日期范围错误的问题 ([#73005](https://github.com/metabase/metabase/issues/73005))
- 修复多主节点部署中更新仪表板 last_viewed_at 时发生的死锁 ([#72929](https://github.com/metabase/metabase/issues/72929))
- 修复 Agent API 与 MCP 的 `search` 工具及端点无法搜索模型的问题 ([#72886](https://github.com/metabase/metabase/issues/72886))
- 修复远程分支已删除时远程同步卡住的问题 ([#72778](https://github.com/metabase/metabase/issues/72778))
- 修复 Data Studio 无法访问由已删除转换创建的表的问题 ([#72542](https://github.com/metabase/metabase/issues/72542))
- 修复临时目录被删除后远程同步持续失败，直到实例重启才能恢复的问题 ([#71364](https://github.com/metabase/metabase/issues/71364))
- 修复集合数超过 65K 时权限图报错的问题 ([#70596](https://github.com/metabase/metabase/issues/70596))
- 修复从“数据结构”文件夹打开不存在的转换导致界面故障的问题 ([#69904](https://github.com/metabase/metabase/issues/69904))
- 修复提供错误分箱选项的问题 ([#48932](https://github.com/metabase/metabase/issues/48932))
- 修复缓存包含重名列的模型时生成无效查询的问题 ([#25014](https://github.com/metabase/metabase/issues/25014))
- 修复汇总菜单中对自定义列选择日期截断后，未按截断值分组的问题 ([#27808](https://github.com/metabase/metabase/issues/27808))
