# Metabase 61.5

[官方更新日志](https://www.metabase.com/changelog/61#metabase-615)

## 升级 | 61.5

### Metabase 开源版 | 61.5

- Docker 镜像： [`metabase/metabase:v0.61.5.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.61.5.x/metabase.jar)

### Metabase 商业版 | 61.5

- Docker 镜像： [`metabase/metabase-enterprise:v1.61.5.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.61.5.x/metabase.jar)

## 改进 | 61.5

- 改进 CPU 性能 ([#75553](https://github.com/metabase/metabase/issues/75553), [#75533](https://github.com/metabase/metabase/issues/75533))
- 将 MCP 规范 URL 和 OAuth 代理发现支持移植到 v61 (#75025、#75110) ([#75494](https://github.com/metabase/metabase/issues/75494))
- 显示 MCP 保存问题的位置，默认保存到个人集合 ([#75491](https://github.com/metabase/metabase/issues/75491))
- 在无法访问的指标页面上更清楚地显示权限状态 ([#75068](https://github.com/metabase/metabase/issues/75068))

## 错误修复 | 61.5

**管理**

- 修复仅使用 OIDC 作为 SSO 提供程序时无法禁用密码登录的问题 ([#75252](https://github.com/metabase/metabase/issues/75252))

**查询**

- 修复原生 SQL 编辑器的搜索忽略所选数据库的问题 ([#75757](https://github.com/metabase/metabase/issues/75757))
