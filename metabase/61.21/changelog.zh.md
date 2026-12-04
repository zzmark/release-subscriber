# Metabase 61.21

[官方更新日志](https://www.metabase.com/changelog/61#metabase-6121)

## 升级 | 61.21

### Metabase 开源版 | 61.21

- Docker 镜像： [`metabase/metabase:v0.61.21.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.61.21.x/metabase.jar)

### Metabase 商业版 | 61.21

- Docker 镜像： [`metabase/metabase-enterprise:v1.61.21.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.61.21.x/metabase.jar)

## 改进 | 61.21

### 管理

- 启动时，加密静态加密列中仍为明文的值 [#81498](https://github.com/metabase/metabase/pull/81498)
- 如果应用数据库已有数据，启动时不对其进行加密；新增 `enable-encryption` 命令 [#81237](https://github.com/metabase/metabase/pull/81237)
- 加密订阅和提醒的收件人信息，并在发送时强制检查允许名单 [#81227](https://github.com/metabase/metabase/pull/81227)
- 按数据库引擎执行健康检查 [#78813](https://github.com/metabase/metabase/pull/78813)
- 将密码和重置令牌存储在 auth_identity 中 [#80718](https://github.com/metabase/metabase/pull/80718)
- 补充其他 Metabot 环境变量的文档 [#79662](https://github.com/metabase/metabase/pull/79662)

### 嵌入

- 允许将 Embedding SDK 设为 SAML 弹窗的目标 [#80479](https://github.com/metabase/metabase/pull/80479)

### 运维

- 加载数据时省去多余的服务器往返请求 [#80958](https://github.com/metabase/metabase/pull/80958)

### 查询

- 所有目标 Schema 均已明确指定名称时，在服务端筛选 [#81250](https://github.com/metabase/metabase/pull/81250)

## 错误修复 | 61.21

### 管理

- 修复数据库元数据端点中按表查询权限的问题 [#81397](https://github.com/metabase/metabase/pull/81397)
- 修复探测初始连接时错误占用应用数据库连接池的问题 [#81232](https://github.com/metabase/metabase/issues/81232)
- 修复还原修订时未按恢复后定义所指向的表检查权限的问题 [#80553](https://github.com/metabase/metabase/pull/80553)
- 修复 Slack 问题报告未受 `bug-reporting-enabled` 设置控制，以及非匿名报告未强制归属于当前会话用户的问题 [#80467](https://github.com/metabase/metabase/pull/80467)
- 修复同步成员关系时未按字符串精确匹配 SSO 组名的问题 [#80615](https://github.com/metabase/metabase/pull/80615)

### 数据库

- 修复处理日期时未考虑 ClickHouse 分桶规则的问题 [#79648](https://github.com/metabase/metabase/issues/79648)
- BigQuery：修复查询参数未将 java.math.BigInteger 映射为 INT64 的问题 [#78844](https://github.com/metabase/metabase/pull/78844)

### 嵌入

- 修复在公开和嵌入端点中，未将 `:param_fields` 限制为公开的 Field 列及已启用参数的问题 [#81383](https://github.com/metabase/metabase/pull/81383)
- 修复未校验嵌入式 SAML 弹窗来源的问题 [#80494](https://github.com/metabase/metabase/pull/80494)

### 运维

- 修复渲染通知邮件时未转义参数和标题文本的问题 [#80055](https://github.com/metabase/metabase/pull/80055)
- 修复导出目标 ID 不存在时未返回可操作错误信息的问题 [#80809](https://github.com/metabase/metabase/pull/80809)
- 修复通知 API 未遵循 HTTP PUT 规范的问题 [#79821](https://github.com/metabase/metabase/pull/79821)

### 内容组织

- 修复未限制通知 Markdown 链接可用协议，以及未按邮箱地址比较订阅收件人差异的问题 [#80597](https://github.com/metabase/metabase/pull/80597)

### 查询

- 修复在 Postgres 筛选条件中未按转换后的时区编译当前时间的问题 [#80155](https://github.com/metabase/metabase/issues/80155)
- 修复浏览无 Schema 层级的数据库中的表时未跳过字段的问题 [#79101](https://github.com/metabase/metabase/pull/79101)

### 报表

- 修复租户集合在仪表板问题选择器中显示为未知的问题 [#80726](https://github.com/metabase/metabase/issues/80726)
