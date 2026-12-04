# Metabase 62.18

[官方更新日志](https://www.metabase.com/changelog/62#metabase-6218)

## 升级 | 62.18

### Metabase 开源版 | 62.18

- Docker 镜像： [`metabase/metabase:v0.62.18.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.62.18.x/metabase.jar)

### Metabase 商业版 | 62.18

- Docker 镜像： [`metabase/metabase-enterprise:v1.62.18.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.62.18.x/metabase.jar)

## 改进 | 62.18

### 管理

- 通过 API 创建原生查询数据操作（Action）需要原生查询权限 [#80612](https://github.com/metabase/metabase/pull/80612)
- 为测试订阅的端点增加权限检查 [#80136](https://github.com/metabase/metabase/pull/80136)

### 数据库

- 拒绝使用与驱动默认角色哨兵值相同的模拟角色 [#80616](https://github.com/metabase/metabase/pull/80616)

### 嵌入

- 嵌入功能现可指定多个备用字体，原来只能指定一个 [#80442](https://github.com/metabase/metabase/pull/80442)

## 错误修复 | 62.18

### 管理

- 修复发送通知和使用内联渠道缺少写入权限校验的问题 [#80069](https://github.com/metabase/metabase/pull/80069)

### 数据库

- 修复保存查询执行信息时错误地将字符串值按标识符引用的问题 [#74468](https://github.com/metabase/metabase/issues/74468)

### 运维

- 修复将序列化数据导入旧版 Metabase 时可能在无警告情况下损坏内容的问题 [#78849](https://github.com/metabase/metabase/issues/78849)

### 查询

- 修复移除默认行数限制后 Mongo 原生查询预览侧栏异常的问题 [#80395](https://github.com/metabase/metabase/pull/80395)

### 未分类

- 修复切换到组级权限时未清除“所有租户用户”的 Metabot 访问权限的问题 [#80394](https://github.com/metabase/metabase/issues/80394)
