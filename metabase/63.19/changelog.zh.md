# Metabase 63.19

[官方更新日志](https://www.metabase.com/changelog/63#metabase-6319)

## 升级 | 63.19

### Metabase 开源版 | 63.19

- Docker 镜像：[`metabase/metabase:v0.63.19.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.63.19.x/metabase.jar)

### Metabase 商业版 | 63.19

- Docker 镜像：[`metabase/metabase-enterprise:v1.63.19.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.63.19.x/metabase.jar)

## 改进 | 63.19

### 管理

- 当自托管实例使用存在严重漏洞的 Metabase 版本时，向管理员显示“立即升级”横幅。 [#82214](https://github.com/metabase/metabase/pull/82214)
- 在使用情况分析中记录数据操作（Action）的执行情况。 [#82257](https://github.com/metabase/metabase/pull/82257)

### 嵌入

- Embedding SDK 会提醒仍使用 React 18 的宿主应用，后续将要求使用 React 19。 [#82432](https://github.com/metabase/metabase/pull/82432)

## 错误修复 | 63.19

### 管理

- 修复远程同步，使重命名或移动已同步集合时更新其全部内容的仓库路径，而不仅更新集合文件。 [#82865](https://github.com/metabase/metabase/pull/82865)
- 修复嵌套卡片参数的 values_source_config.card_id 可能泄露用户无权读取的私有卡片数据的权限绕过问题。 [#82600](https://github.com/metabase/metabase/pull/82600)
- 修复非管理员用户无法创建提醒的问题。 [#78101](https://github.com/metabase/metabase/issues/78101)
- 修复 Auth0 的 SAML 单点注销问题，在注销请求中包含 `SessionIndex`。 [#77837](https://github.com/metabase/metabase/issues/77837)

### 数据库

- 修复 Snowflake 驱动 HTTP 连接池泄漏导致所有查询在重启前持续阻塞的问题。 [#83093](https://github.com/metabase/metabase/issues/83093)
- 修复解析用户自定义数据类型别名时使用别名而非底层类型的问题。 [#62335](https://github.com/metabase/metabase/issues/62335)
- 修复已删除或已归档的表遗留外键关系、阻塞 Data Studio 查找和替换的问题。 [#82615](https://github.com/metabase/metabase/issues/82615)

### 运维

- 修复自适应缓存策略忽略“最短查询时长”、将每次查询都缓存的问题。 [#78340](https://github.com/metabase/metabase/issues/78340)
- 修复预先刷新缓存按历史累计热度而非近期热度预热参数组合的问题。 [#78341](https://github.com/metabase/metabase/issues/78341)

### 嵌入

- 修复 mapQuestionClickActions 插件的自定义操作不显示在 EditableDashboard 点击操作弹窗中的问题。 [#82832](https://github.com/metabase/metabase/pull/82832)
- 修复 InteractiveQuestion 和 StaticQuestion 在查询尚未结束时短暂显示“run your code”空状态而非加载提示的问题。 [#82693](https://github.com/metabase/metabase/pull/82693)
- 修复嵌入式仪表板仍可提供已归档（移入回收站）卡片数据的安全问题。 [#82529](https://github.com/metabase/metabase/pull/82529)
- 修复 SDK 实体导航到 GUI（MBQL）问题时丢失点击行为筛选条件的问题。 [#82409](https://github.com/metabase/metabase/pull/82409)

### AI

- 修复应用日志可能以明文泄露 pgvector / 语义搜索数据库凭据的问题。 [#82930](https://github.com/metabase/metabase/pull/82930)

### 查询

- 修复错误消息中受限表 ID 被错误添加千位分隔符的问题，现显示为普通数字。 [#82772](https://github.com/metabase/metabase/pull/82772)
- 修复大型 Schema 下 SQL 编辑器按键响应约比 54 版之前的 Ace 编辑器慢一倍、显示查询结果时更慢的问题。 [#77377](https://github.com/metabase/metabase/issues/77377)

### 可视化

- 修复图表设置弹窗中“显示为”下拉选项被裁切的问题。 [#79319](https://github.com/metabase/metabase/pull/79319)
- 修复类别映射重复处理后，订阅中的行图报“Series not found”的问题。 [#82654](https://github.com/metabase/metabase/issues/82654)

### 内容组织

- 修复尚无个人集合的新实例上 GET /api/collection 返回 500 的问题。 [#83130](https://github.com/metabase/metabase/pull/83130)

### 未分类

- 修复文档侧栏中“Agent-driven development”链接发生重定向且未正确高亮的问题。 [#82910](https://github.com/metabase/metabase/pull/82910)
