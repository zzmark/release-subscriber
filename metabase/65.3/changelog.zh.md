# Metabase 65.3

来源：[官网 Changelog](https://www.metabase.com/changelog/65#metabase-653)

## 升级 | 65.3

### Metabase 开源版 | 65.3

- Docker 镜像： [`metabase/metabase:v0.65.3.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.65.3.x/metabase.jar)

### Metabase 商业版 | 65.3

- Docker 镜像： [`metabase/metabase-enterprise:v1.65.3.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.65.3.x/metabase.jar)

## 改进 | 65.3

### 管理

- 新增环境变量 MB_SQL_PARSING_TIMEOUT_MS，可配置 SQL 解析超时，默认为 30000 毫秒。 [#86085](https://github.com/metabase/metabase/pull/86085)
- 重置密码时拒绝使用当前密码，必须另设新密码。 [#86023](https://github.com/metabase/metabase/pull/86023)
- 自托管实例和开源版默认将匿名分析数据发送到 Metabase Track，仍由匿名追踪设置控制。 [#84252](https://github.com/metabase/metabase/pull/84252)
- 以其他身份执行的原生查询现在统一接受校验，包括连接来源阶段。字面值列表超过 2,000 项时拒绝执行，并提示缩短列表。 [#84202](https://github.com/metabase/metabase/pull/84202)
- 修复多项 API 问题：批量更新表现在接受集合和字段顺序，部分错误返回对应状态码，不再统一返回 500。 [#85311](https://github.com/metabase/metabase/pull/85311)

### 数据库

- 校验构建 JDBC URL 所用的数据库连接信息（主机、端口、数据库、目录、账户），拒绝其中的字符 ?、&、; 和 #。 [#85741](https://github.com/metabase/metabase/pull/85741)
- 在 Metabase Cloud 上禁用无令牌的 Snowflake 工作负载身份联合（WIF），防止实例间相互访问数据。 [#85631](https://github.com/metabase/metabase/pull/85631)

### 嵌入

- 在开源版 Data Studio 中显示数据应用的升级提示。 [#85821](https://github.com/metabase/metabase/pull/85821)

### AI

- 对 MB_PGVECTOR_DB_URL 设置执行更严格的校验，拒绝格式错误的 URL，并在错误信息中省略被拒绝的值。 [#85900](https://github.com/metabase/metabase/pull/85900)
- Metabot 的只读 SQL 检查现在拒绝通过 IDENTIFIER(…) 调用 Snowflake 函数；仍可将 IDENTIFIER(‘t’) 用作表名或列名。 [#85605](https://github.com/metabase/metabase/pull/85605)
- MCP 搜索的 fields 参数接受 source_card_id、source_card_name 和 source_unavailable，指标结果中不再返回源卡片的实体 ID。 [#85509](https://github.com/metabase/metabase/pull/85509)
- 重命名 AI 管理设置中的 Metabot 查询执行开关，明确其控制 Metabot 执行查询及读取结果的能力。 [#85594](https://github.com/metabase/metabase/pull/85594)
- Metabot 默认可以运行查询并读取结果；管理员可在 Metabot 设置中关闭此功能。 [#84568](https://github.com/metabase/metabase/pull/84568)

### 查询

- 有多个数据库可用时，原生编辑器允许自行选择数据库，不再自动选择第一个。 [#86171](https://github.com/metabase/metabase/pull/86171)

### 仪表板

- 仪表板卡片提供新的卡片级筛选界面，并更新了日期筛选弹窗。 [#85576](https://github.com/metabase/metabase/pull/85576)

### 可视化

- 将自定义可视化项目模板的 vite 升级至 8.1.6，以处理安全警报。 [#85837](https://github.com/metabase/metabase/pull/85837)

### 界面调整

- Data Studio 侧栏为数据应用显示 Beta 标记。 [#85812](https://github.com/metabase/metabase/pull/85812)
- 改进探索页面的样式，包括对齐方式、历史研究按钮的背景重叠、文本框文字顶端对齐以及研究按钮的阴影。 [#85132](https://github.com/metabase/metabase/pull/85132)

### 其他

- 生成数据应用的端点对无效查询或数据操作（Action）定义返回 400，并移除不支持的批量隐式数据操作（Action）类型。 [#86020](https://github.com/metabase/metabase/pull/86020)

## 错误修复 | 65.3

### 管理

- 修复 MB_TRACING_ENABLED 在 63.21.1 上不生效的问题 [#85691](https://github.com/metabase/metabase/issues/85691)
- 修复“通知管理员通过 SSO 创建了新用户”设置（MB_SEND_NEW_SSO_USER_ADMIN_EMAIL）未生效、启用后不发送邮件的问题 [#85094](https://github.com/metabase/metabase/issues/85094)

### 数据库

- ClickHouse：修复安装 0.64.4 补丁后只读连接失败并提示 `Cannot modify 'max_execution_time' setting in readonly mode` 的问题 [#85850](https://github.com/metabase/metabase/issues/85850)
- 修复身份模拟查询校验使每次查询额外耗时 10 至 40 秒的问题 [#85833](https://github.com/metabase/metabase/issues/85833)

### 嵌入

- 修复已提供服务的数据应用中显示 React 18 警告的问题（现已隐藏该警告） [#85678](https://github.com/metabase/metabase/pull/85678)

### AI

- 修复 `construct_notebook_query` 因缺少必需键 `:lib/uuid` 拒绝对已分组连接列的引用后，Metabot 返回空白并停止的问题 [#83294](https://github.com/metabase/metabase/issues/83294)
- 修复无权使用 AI 功能的用户仍在“新建 +”菜单下看到 AI 探索的问题 [#85780](https://github.com/metabase/metabase/issues/85780)
- 修复 Metabot 向无法运行原生查询的用户（包括残留原生查询授权的沙箱用户）提供 SQL 工具的问题。 [#85609](https://github.com/metabase/metabase/pull/85609)

### 其他

- 修复远程同步未将已有 Library 标记为已同步的问题 [#85723](https://github.com/metabase/metabase/issues/85723)
