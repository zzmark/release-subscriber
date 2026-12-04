# Metabase 64.6

[官方更新日志](https://www.metabase.com/changelog/64#metabase-646)

## 升级 | 64.6

### Metabase 开源版 | 64.6

- Docker 镜像：[`metabase/metabase:v0.64.6.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.64.6.x/metabase.jar)

### Metabase 商业版 | 64.6

- Docker 镜像：[`metabase/metabase-enterprise:v1.64.6.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.64.6.x/metabase.jar)

## 改进 | 64.6

### 管理

- 重置密码时，新密码必须与当前密码不同。 [#86023](https://github.com/metabase/metabase/pull/86023)
- 导入以其他语言导出的 Library 集合时，不再出现“Cannot update properties on a semantic layer collection”错误。 [#86276](https://github.com/metabase/metabase/pull/86276)
- 批量更新表时遵循集合和字段顺序设置；部分 API 错误现在返回正确的 4xx 状态码。 [#85311](https://github.com/metabase/metabase/pull/85311)

### 嵌入

- 向“所有租户用户”组授予新添加数据库的最低访问权限。 [#86277](https://github.com/metabase/metabase/pull/86277)

### 其他

- 安全中心：公告支持补丁版本。 [#86349](https://github.com/metabase/metabase/pull/86349)

## 错误修复 | 64.6

### 管理

- 修复 `security-advisory-match` 审计事件未包含任何信息的问题。 [#86303](https://github.com/metabase/metabase/issues/86303)
- 修复邮件扫描服务检查邮件中的 URL 时意外取消用户 Metabase 邮件订阅、提醒或通知的问题。 [#83690](https://github.com/metabase/metabase/issues/83690)
- 修复连接含同名字段、受 SQL 沙箱保护的表时失败的问题。 [#74173](https://github.com/metabase/metabase/issues/74173)
- 修复用户先以邮箱和密码登录、之后使用模块化嵌入或 SSO 时无法重置密码的问题。 [#86197](https://github.com/metabase/metabase/issues/86197)
- 修复表元数据中设置的自定义列顺序在下次同步时恢复成数据库顺序的问题。 [#86100](https://github.com/metabase/metabase/issues/86100)

### 数据库

- Oracle 驱动配置：修复从 v64 开始拒绝逗号分隔的主机列表（host1,host2）、导致故障转移配置失效的问题。 [#86190](https://github.com/metabase/metabase/issues/86190)

### AI

- 修复即使限定为已验证内容，Metabot 仍可使用原始表的问题。 [#75242](https://github.com/metabase/metabase/issues/75242)

### 查询

- 修复在原生 SQL 问题中自动补全搜索用作数据源的卡片时前端崩溃的问题。 [#86298](https://github.com/metabase/metabase/issues/86298)

### 仪表板

- 修复两个外键指向同一张表时联动筛选器取值使用了错误外键的问题。 [#85225](https://github.com/metabase/metabase/issues/85225)
- 修复仪表板中字符串可视化被截断的问题。 [#85061](https://github.com/metabase/metabase/issues/85061)
- 修复指标维度选择器遗漏模型计算布尔字段的基础类型、导致 HTTP 400（v1.64.3.4）的问题。 [#85634](https://github.com/metabase/metabase/issues/85634)

### 文档

- 修复在仪表板中链接文档导致远程同步和序列化导入失败的问题。 [#86232](https://github.com/metabase/metabase/issues/86232)

### 可视化

- 修复在 v64 中启用了“透视表”且结果超过三列的表卡片显示成普通平面表的问题。 [#84401](https://github.com/metabase/metabase/issues/84401)
