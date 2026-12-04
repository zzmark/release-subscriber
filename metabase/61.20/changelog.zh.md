# Metabase 61.20

[官方更新日志](https://www.metabase.com/changelog/61#metabase-6120)

## 升级 | 61.20

### Metabase 开源版 | 61.20

- Docker 镜像： [`metabase/metabase:v0.61.20.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.61.20.x/metabase.jar)

### Metabase 商业版 | 61.20

- Docker 镜像： [`metabase/metabase-enterprise:v1.61.20.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.61.20.x/metabase.jar)

## 改进 | 61.20

### 管理

- 通过 API 创建原生查询数据操作（Action）需要原生查询权限 [#80612](https://github.com/metabase/metabase/pull/80612)
- 新增使用服务端密钥签署会话密钥的设置 [#80046](https://github.com/metabase/metabase/pull/80046)
- 为测试订阅的端点增加权限检查 [#80136](https://github.com/metabase/metabase/pull/80136)
- 发送通知和使用内联渠道需要写入权限 [#80069](https://github.com/metabase/metabase/pull/80069)

### 数据库

- 拒绝使用与驱动默认角色哨兵值相同的模拟角色 [#80616](https://github.com/metabase/metabase/pull/80616)

### 嵌入

- 嵌入功能现可指定多个备用字体，原来只能指定一个 [#80442](https://github.com/metabase/metabase/pull/80442)

## 错误修复 | 61.20

### 管理

- 修复切换到组级权限时未清除“所有租户用户”的 Metabot 访问权限的问题 [#80394](https://github.com/metabase/metabase/issues/80394)

### 数据库

- 修复保存查询执行信息时错误地将字符串值按标识符引用的问题 [#74468](https://github.com/metabase/metabase/issues/74468)

### 查询

- 修复移除默认行数限制后 Mongo 原生查询预览侧栏异常的问题 [#80395](https://github.com/metabase/metabase/pull/80395)
