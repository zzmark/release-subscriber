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

- 允许将嵌入 SDK 设为 SAML 弹窗的目标 [#80479](https://github.com/metabase/metabase/pull/80479)

### 运维

- 加载数据时省去多余的服务器往返请求 [#80958](https://github.com/metabase/metabase/pull/80958)

### 查询

- 所有目标模式均已明确指定名称时，在服务端筛选 [#81250](https://github.com/metabase/metabase/pull/81250)

## 错误修复 | 61.21

### 管理

- 修复数据库元数据端点中按表查询权限的问题 [#81397](https://github.com/metabase/metabase/pull/81397)
- 探测初始连接时不再使用应用数据库连接池 [#81232](https://github.com/metabase/metabase/issues/81232)
- 还原修订时，根据恢复后定义所指向的表检查权限 [#80553](https://github.com/metabase/metabase/pull/80553)
- 根据 bug-reporting-enabled 设置决定是否允许 Slack 问题报告；非匿名报告必须归属于当前会话用户 [#80467](https://github.com/metabase/metabase/pull/80467)
- 同步成员关系时按字符串精确匹配 SSO 组名 [#80615](https://github.com/metabase/metabase/pull/80615)

### 数据库

- 处理日期时考虑 ClickHouse 的分桶规则 [#79648](https://github.com/metabase/metabase/issues/79648)
- BigQuery：在查询参数中将 java.math.BigInteger 映射为 INT64 [#78844](https://github.com/metabase/metabase/pull/78844)

### 嵌入

- 在公开和嵌入端点中，将 :param_fields 限制为公开的 Field 列及已启用的参数 [#81383](https://github.com/metabase/metabase/pull/81383)
- 检查嵌入式 SAML 弹窗的来源 [#80494](https://github.com/metabase/metabase/pull/80494)

### 运维

- 渲染通知邮件时转义参数和标题文本 [#80055](https://github.com/metabase/metabase/pull/80055)
- 导出目标 ID 不存在时，返回说明如何处理的错误信息 [#80809](https://github.com/metabase/metabase/pull/80809)
- 通知 API 遵循 HTTP PUT 规范 [#79821](https://github.com/metabase/metabase/pull/79821)

### 内容组织

- 限制通知 Markdown 链接可用的协议，并按邮箱地址比较定时推送的收件人差异 [#80597](https://github.com/metabase/metabase/pull/80597)

### 查询

- 在 Postgres 的筛选条件中，按转换后的时区编译当前时间 [#80155](https://github.com/metabase/metabase/issues/80155)
- 浏览没有模式的数据库中的表时跳过字段 [#79101](https://github.com/metabase/metabase/pull/79101)

### 报表

- 修复租户集合在仪表板问题选择器中显示为未知的问题 [#80726](https://github.com/metabase/metabase/issues/80726)
