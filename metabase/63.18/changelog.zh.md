# Metabase 63.18

[官方更新日志](https://www.metabase.com/changelog/63#metabase-6318)

## 升级 | 63.18

### Metabase 开源版 | 63.18

- Docker 镜像：[`metabase/metabase:v0.63.18.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.63.18.x/metabase.jar)

### Metabase 商业版 | 63.18

- Docker 镜像：[`metabase/metabase-enterprise:v1.63.18.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.63.18.x/metabase.jar)

## 改进 | 63.18

### 嵌入

- 允许向 `EditableDashboard` 传入 `dataPicker`。 [#82259](https://github.com/metabase/metabase/pull/82259)

## 错误修复 | 63.18

### 管理

- 修复简单行列级安全策略（RCLS）无法比较列值与用户属性时放行并暴露所有行的问题。 [#81821](https://github.com/metabase/metabase/issues/81821)

### 运维

- 修复 Windows 主机上远程同步推送总是失败的问题，涉及所有 Git 提供商。 [#74095](https://github.com/metabase/metabase/issues/74095)
- 修复 load-from-h2 因转储和加载复制列表中遗漏 transform 表、违反 fk_metabase_table_transform_id 而失败的问题。 [#78704](https://github.com/metabase/metabase/issues/78704)

### AI

- 修复 MCP 搜索响应的 Schema 校验。 [#82202](https://github.com/metabase/metabase/issues/82202)
- 修复将 Metabase 托管在子路径下时，MCP OAuth 授权表单提交到错误路径的问题。 [#77723](https://github.com/metabase/metabase/issues/77723)

### 查询

- 修复取消选择问题中的部分列后，数据透视表无法运行的问题。 [#81203](https://github.com/metabase/metabase/issues/81203)
- MCP：修复在 SQL Server（MSSQL）上生成包含 OFFSET 却缺少 ORDER BY 的无效查询的问题。 [#81988](https://github.com/metabase/metabase/issues/81988)
