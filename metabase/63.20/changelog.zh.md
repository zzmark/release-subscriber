# Metabase 63.20

[官方更新日志](https://www.metabase.com/changelog/63#metabase-6320)

## 升级 | 63.20

### Metabase 开源版 | 63.20

- Docker 镜像：[`metabase/metabase:v0.63.20.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.63.20.x/metabase.jar)

### Metabase 商业版 | 63.20

- Docker 镜像：[`metabase/metabase-enterprise:v1.63.20.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.63.20.x/metabase.jar)

## 改进 | 63.20

### 管理

- 将仪表板和问题渲染为 PDF 或 PNG 时，限制可使用的链接和图片 URL 类型。 [#82755](https://github.com/metabase/metabase/pull/82755)

### 数据库

- 针对允许的网络，Snowflake 和 Databricks 现在会额外校验包含主机地址的连接参数，包括百分号编码的 Snowflake 参数。 [#83126](https://github.com/metabase/metabase/pull/83126)
- 更严格地校验 Snowflake、Vertica 等数据库的 JDBC 连接选项，阻止可访问任意 URL 或本地文件的属性。 [#83156](https://github.com/metabase/metabase/pull/83156)
- 加强对 SQLite 数据库连接详情的校验。 [#83285](https://github.com/metabase/metabase/pull/83285)
- 数据库连接校验会拒绝更多可能实例化任意 Java 类的不安全 JDBC 属性。 [#82785](https://github.com/metabase/metabase/pull/82785)
- Druid 连接不再接受含分号、引号或空白字符的主机和端口值。 [#83286](https://github.com/metabase/metabase/pull/83286)

### 嵌入

- 公开数据透视查询端点不再在错误响应中暴露卡片的 SQL、名称、堆栈跟踪或列指纹。 [#82531](https://github.com/metabase/metabase/pull/82531)
- 移除嵌入首页的反馈表单。现在点击“I ran into issues”会直接关闭首页。 [#83930](https://github.com/metabase/metabase/pull/83930)
- 关闭自动重新运行后，嵌入的问题仍可按需重新运行。 [#83595](https://github.com/metabase/metabase/issues/83595)

## 错误修复 | 63.20

### 管理

- 修复沙箱用户、身份模拟用户和数据库路由用户误用持久化模型缓存，从而可能通过引用模型卡片绕过沙箱限制的问题。 [#82579](https://github.com/metabase/metabase/pull/82579)
- 修复 mb git-sync 导出冲突。远程同步不再将冲突任务视为上次成功同步，重试时仍会检测并合并远端更改。 [#83683](https://github.com/metabase/metabase/pull/83683)

### 数据库

- 修复 Postgres 展开 JSON 时因连接用户没有列的 SELECT 权限而报“permission denied”，并跳过整张表字段同步的问题。 [#83790](https://github.com/metabase/metabase/issues/83790)
- 修复同步时 _metabase_metadata 表可修改非描述性属性的问题，现仅允许设置描述性元数据属性。 [#83886](https://github.com/metabase/metabase/pull/83886)

### 运维

- 修复删除仪表板会永久删除订阅的问题。 [#81667](https://github.com/metabase/metabase/issues/81667)
- 修复邮件提醒和订阅中表格摘要重复带链接的问题，现已移除该链接（整张表本身已是链接）。 [#34165](https://github.com/metabase/metabase/issues/34165)
- 修复远程同步中创建公开链接后仪表板未标记为已更改的问题。 [#83004](https://github.com/metabase/metabase/issues/83004)

### 查询

- 修复从 0.55 升级后，api/card/:card-id/query/export-format 返回 500 的问题。 [#81323](https://github.com/metabase/metabase/issues/81323)

### 仪表板

- 修复更新问题时显示与移动问题有关的误导性错误消息的问题。 [#82617](https://github.com/metabase/metabase/issues/82617)
- 修复“更新仪表板筛选器”的点击行为影响表格所有行而非选定列、从而阻止在其他列上下钻或分组的问题。 [#82956](https://github.com/metabase/metabase/issues/82956)

### 文档

- 修复没有根集合 Curate 管理权限时，在现有文档中新建图表无法保存的问题。 [#81837](https://github.com/metabase/metabase/issues/81837)

### 界面调整

- 修复缓存失效策略框顶部间距异常的问题。 [#83884](https://github.com/metabase/metabase/issues/83884)
