# Metabase 64.6

[官方更新日志](https://www.metabase.com/changelog/64#metabase-646)

## 升级 | 64.6

### Metabase 开源版 | 64.6

- Docker 镜像：[`metabase/metabase:v0.64.6.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.64.6.x/metabase.jar)

### Metabase 商业版 | 64.6

- Docker 镜像：[`metabase/metabase-enterprise:v1.64.6.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.64.6.x/metabase.jar)

## 功能增强 | 64.6

### 管理

- 重置密码时，新密码必须与当前密码不同。 [#86023](https://github.com/metabase/metabase/pull/86023)
- 导入以其他语言导出的资源库集合时，不再出现“Cannot update properties on a semantic layer collection”错误。 [#86276](https://github.com/metabase/metabase/pull/86276)
- 批量更新表时遵循集合和字段顺序设置；部分 API 错误现在返回正确的 4xx 状态码。 [#85311](https://github.com/metabase/metabase/pull/85311)

### 嵌入

- 向“所有租户用户”组授予新添加数据库的最低访问权限。 [#86277](https://github.com/metabase/metabase/pull/86277)

### 其他

- 安全中心：公告支持补丁版本。 [#86349](https://github.com/metabase/metabase/pull/86349)

## 错误修复 | 64.6

### 管理

- `security-advisory-match` 审计事件没有包含任何信息。 [#86303](https://github.com/metabase/metabase/issues/86303)
- 邮件扫描服务检查邮件中的 URL 时，会意外取消用户的 Metabase 邮件订阅、提醒或通知。 [#83690](https://github.com/metabase/metabase/issues/83690)
- 连接含同名字段、受 SQL 沙箱保护的表时失败。 [#74173](https://github.com/metabase/metabase/issues/74173)
- 用户先以邮箱和密码登录，之后使用模块化嵌入或 SSO，便无法重置密码。 [#86197](https://github.com/metabase/metabase/issues/86197)
- 表元数据中设置的自定义列顺序在下次同步时恢复成数据库中的顺序。 [#86100](https://github.com/metabase/metabase/issues/86100)

### 数据库

- Oracle 驱动配置：从 v64 开始拒绝逗号分隔的主机列表（host1,host2），导致故障转移配置失效。 [#86190](https://github.com/metabase/metabase/issues/86190)

### AI

- 即使限定为已验证内容，Metabot 仍可使用原始表。 [#75242](https://github.com/metabase/metabase/issues/75242)

### 查询

- 在原生 SQL 问题中自动补全搜索用作数据源的卡片时，前端崩溃。 [#86298](https://github.com/metabase/metabase/issues/86298)

### 仪表板

- 当两个外键指向同一张表时，联动筛选器的取值使用了错误的外键。 [#85225](https://github.com/metabase/metabase/issues/85225)
- 仪表板中的字符串可视化被截断。 [#85061](https://github.com/metabase/metabase/issues/85061)
- 指标维度选择器遗漏模型计算布尔字段的基础类型，导致 HTTP 400（v1.64.3.4）。 [#85634](https://github.com/metabase/metabase/issues/85634)

### 文档

- 在仪表板中链接文档会导致远程同步和序列化导入失败。 [#86232](https://github.com/metabase/metabase/issues/86232)

### 可视化

- 在 v64 中，启用了“透视表”且结果超过三列的表卡片会显示成普通平面表。 [#84401](https://github.com/metabase/metabase/issues/84401)
