# Metabase 63.16

[官方更新日志](https://www.metabase.com/changelog/63#metabase-6316)

## 升级 | 63.16

### Metabase 开源版 | 63.16

- Docker 镜像：[`metabase/metabase:v0.63.16.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.63.16.x/metabase.jar)

### Metabase 商业版 | 63.16

- Docker 镜像：[`metabase/metabase-enterprise:v1.63.16.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.63.16.x/metabase.jar)

## 改进 | 63.16

### 管理

- 加密订阅和提醒的收件人信息，并在发送时执行邮件允许列表规则。 [#81227](https://github.com/metabase/metabase/pull/81227)
- 通过 API 编写原生查询操作时，要求具备原生查询权限。 [#80612](https://github.com/metabase/metabase/pull/80612)

### 数据库

- 当所有目标模式均提供确切名称时，在服务器端筛选数据库模式以提升性能。 [#81250](https://github.com/metabase/metabase/pull/81250)

### 运行维护

- 性能分析包现在包含完整日志输出，方便排查问题。 [#80848](https://github.com/metabase/metabase/pull/80848)

### 查询

- 减少加载数据时不必要的服务端往返请求，以提升性能。 [#80958](https://github.com/metabase/metabase/pull/80958)

## 修复 | 63.16

### 管理

- 序列化导出指定的目标集合 ID 不存在时，返回清楚且可指导处理的错误。 [#80809](https://github.com/metabase/metabase/pull/80809)
- Metabase 不再在启动时自动加密已有的应用数据库。请使用新命令 `enable-encryption` 显式加密。 [#81237](https://github.com/metabase/metabase/pull/81237)
- 修复具有表级权限的非管理员用户访问 GET /api/database/:id/metadata 时失败的问题。 [#81397](https://github.com/metabase/metabase/pull/81397)
- 回滚修订时，依据恢复后的表定义进行权限校验。 [#80553](https://github.com/metabase/metabase/pull/80553)
- 修复 Slack 错误报告 API 忽略功能开关，并信任调用方提供的身份而非当前会话用户的问题。 [#80467](https://github.com/metabase/metabase/pull/80467)
- 修复 JWT SSO 分组同步在登录时处理构造的分组声明可能引发 SQL 注入的问题。 [#80615](https://github.com/metabase/metabase/pull/80615)
- 修复通用 OIDC 登录未验证 email_verified 声明、可能造成账户被接管的问题。 [#80269](https://github.com/metabase/metabase/pull/80269)
- 修复从“所有租户用户”切换为按组授权后，Metabot 访问权限未清除的问题。 [#80394](https://github.com/metabase/metabase/issues/80394)

### 数据库

- 修复 ClickHouse 驱动未正确发送 session_timezone 的问题，日期筛选现在遵循报告时区。 [#79671](https://github.com/metabase/metabase/issues/79671)
- 修复 ClickHouse 在嵌套源查询上按周、月、季度或年分组时出现“Illegal type”错误的回归问题。 [#79648](https://github.com/metabase/metabase/issues/79648)

### 嵌入

- MCP Apps 界面凭据会在过期前自动刷新，避免已缓存资源失去访问权限。 [#80853](https://github.com/metabase/metabase/issues/80853)
- 公开和嵌入的仪表板及问题只会公开属于公开字段列且参数已启用的参数字段。 [#81383](https://github.com/metabase/metabase/pull/81383)
- 修复并发访客嵌入共享同一个 JWT 或访客令牌时的问题，现在多个嵌入问题可正常工作。 [#81021](https://github.com/metabase/metabase/issues/81021)
- 修复特定租户的集合在仪表板问题选择器的面包屑中显示为“Unknown”的问题。 [#80726](https://github.com/metabase/metabase/issues/80726)
- 校验用于嵌入认证的 SAML 弹窗来源，修复安全问题。 [#80494](https://github.com/metabase/metabase/pull/80494)

### 运行维护

- Metabase 启动时无法连接应用数据库，会显示底层连接错误。 [#81232](https://github.com/metabase/metabase/issues/81232)

### 内容组织

- 修复更新通知时请求体未包含 ID 会删除该通知并返回 404 的问题。 [#79821](https://github.com/metabase/metabase/pull/79821)

### 报告

- 修复邮件通知中的仪表板标题卡片可能注入不安全 HTML 或脚本的问题，并限制 Markdown 链接仅使用安全协议。 [#80597](https://github.com/metabase/metabase/pull/80597)

### 可视化

- 修复在仪表板查询构建器中新建问题时，可视化预览空白或折叠的问题。 [#79893](https://github.com/metabase/metabase/issues/79893)
