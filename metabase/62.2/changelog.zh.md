# Metabase 62.2

[官方更新日志](https://www.metabase.com/changelog/62#metabase-622)

## 升级 | 62.2

### Metabase 开源版 | 62.2

- Docker 镜像： [`metabase/metabase:v0.62.2.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.62.2.x/metabase.jar)

### Metabase 商业版 | 62.2

- Docker 镜像： [`metabase/metabase-enterprise:v1.62.2.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.62.2.x/metabase.jar)

## 改进 | 62.2

**管理**

- 在提醒管理中统计 Webhook 渠道 ([#75379](https://github.com/metabase/metabase/issues/75379))
- 新增管理 OAuth 客户端和令牌的端点 ([#74933](https://github.com/metabase/metabase/issues/74933))

**可视化**

- 修复时间线事件偶尔未渲染的问题 ([#75566](https://github.com/metabase/metabase/issues/75566))
- 为基于模型定义的指标显示值预览 ([#75169](https://github.com/metabase/metabase/issues/75169))

**Data Studio**

- 使模式查看器的字段顺序与表元数据视图一致 ([#75716](https://github.com/metabase/metabase/issues/75716))
- 对没有模式的数据库（MongoDB、MySQL 等），模式查看器应显示数据库名 ([#75616](https://github.com/metabase/metabase/issues/75616))
- 在 Data Studio 的表视图中点击表集合时发送 expandedIds ([#75404](https://github.com/metabase/metabase/issues/75404))
- 用户没有发布权限时隐藏集合操作按钮 ([#75275](https://github.com/metabase/metabase/issues/75275))
- 将 Data Studio 表视图中的表操作移至省略号菜单 ([#75202](https://github.com/metabase/metabase/issues/75202))

**AI**

- 按需加载 Metabot 技能以减少 token 消耗 ([#75249](https://github.com/metabase/metabase/issues/75249))
- 按字符串查找 load_skill ID，不再先转换为关键字 ([#75587](https://github.com/metabase/metabase/issues/75587))
- 修复位于 TLS 终止代理后方时的 MCP OAuth 发现 ([#75110](https://github.com/metabase/metabase/issues/75110))
- 支持 MCP 服务器 URL 别名 ([#75025](https://github.com/metabase/metabase/issues/75025))

**其他**

- 修复 formatDurationLong 在时间单位边界处的舍入 ([#75474](https://github.com/metabase/metabase/issues/75474))
- 在 OpenAPI 中将有默认值的参数标为可选 ([#75406](https://github.com/metabase/metabase/issues/75406))
- 改进 CPU 性能 ([#75554](https://github.com/metabase/metabase/issues/75554), [#75534](https://github.com/metabase/metabase/issues/75534)))

## 错误修复 | 62.2

**管理**

- 在 MySQL 中移除一张表的创建查询权限会移除整个数据库的权限 ([#74956](https://github.com/metabase/metabase/issues/74956))

**数据库**

- 修复 Apache Druid 间歇性报错 ([#75310](https://github.com/metabase/metabase/issues/75310))

**嵌入**

- 接受 SSO 条款前，访客嵌入选项一直不可用 ([#75793](https://github.com/metabase/metabase/issues/75793))

**内容组织**

- CSV 上传：标准化后的列名发生冲突，导致数据写入错误的列 ([#72421](https://github.com/metabase/metabase/issues/72421))

**查询**

- BigQuery 的字段筛选器失效 ([#75570](https://github.com/metabase/metabase/issues/75570))
- 筛选器崩溃并提示“Missing field-ids for parameter” ([#75407](https://github.com/metabase/metabase/issues/75407))
- SQL 字段筛选器的相对日期使用 UTC 日期边界，未遵循报表时区 ([#74542](https://github.com/metabase/metabase/issues/74542))

**其他**

- 排查依赖检查导致的内存耗尽 ([#75748](https://github.com/metabase/metabase/issues/75748))
- MariaDB 上无法运行 62.x，升级和新实例均受影响 ([#75458](https://github.com/metabase/metabase/issues/75458))
- Metabot 首次交互就消耗约 10 万个 token ([#75069](https://github.com/metabase/metabase/issues/75069))
