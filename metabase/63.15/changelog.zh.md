# Metabase 63.15

[官方更新日志](https://www.metabase.com/changelog/63#metabase-6315)

## 升级 | 63.15

### Metabase 开源版 | 63.15

- Docker 镜像：[`metabase/metabase:v0.63.15.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.63.15.x/metabase.jar)

### Metabase 商业版 | 63.15

- Docker 镜像：[`metabase/metabase-enterprise:v1.63.15.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.63.15.x/metabase.jar)

## 改进 | 63.15

### 管理

- 通过 API 编写原生查询数据操作（Action）时，要求具备原生查询权限。 [#80612](https://github.com/metabase/metabase/pull/80612)
- 新增使用服务端密钥签署会话密钥的设置。 [#80046](https://github.com/metabase/metabase/pull/80046)
- 对测试订阅端点增加权限检查。 [#80136](https://github.com/metabase/metabase/pull/80136)

### 嵌入

- 允许将 Embedding SDK 指定为 SAML 弹窗的目标。 [#80479](https://github.com/metabase/metabase/pull/80479)
- 嵌入现在可指定多个后备字体。 [#80442](https://github.com/metabase/metabase/pull/80442)

## 错误修复 | 63.15

### 管理

- 修复从“所有租户用户”切换为按组授权后，Metabot 访问权限未清除的问题。 [#80394](https://github.com/metabase/metabase/issues/80394)
- 修复允许将身份模拟角色设为驱动用于表示默认角色的保留值的问题，现予以拒绝。 [#80616](https://github.com/metabase/metabase/pull/80616)
- 修复发送通知或使用内联渠道时未校验写权限的问题，现要求具备写权限。 [#80069](https://github.com/metabase/metabase/pull/80069)

### 数据库

- 修复移除默认行数限制后 Mongo 原生查询预览侧栏异常的问题。 [#80395](https://github.com/metabase/metabase/pull/80395)

### 运维

- 修复保存查询执行信息时错误地将字符串值按标识符加引号的问题。 [#74468](https://github.com/metabase/metabase/issues/74468)
- 修复向较旧 Metabase 版本导入序列化数据时可能损坏内容却没有警告的问题。 [#78849](https://github.com/metabase/metabase/issues/78849)
