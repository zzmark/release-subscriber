# Metabase 56.x

- [官方更新日志](https://www.metabase.com/changelog/56)
- [版本支持周期](https://www.metabase.com/version-support)
- 首发日期：`2025-08-01`｜停止支持（EOL）：`2026-05-31`
- 整合版本（共 25 个，按版本号降序排列）：`56.25`、`56.24`、`56.23`、`56.22`、`56.21`、`56.20`、`56.19`、`56.18`、`56.17`、`56.16`、`56.15`、`56.14`、`56.13`、`56.12`、`56.11`、`56.10`、`56.9`、`56.8`、`56.7`、`56.6`、`56.5`、`56.4`、`56.3`、`56.2`、`56.1`

## Metabase 56.25

[官方更新日志](https://www.metabase.com/changelog/56#metabase-5625)

### 升级 | 56.25

#### Metabase 开源版 | 56.25

- Docker 镜像： [`metabase/metabase:v0.56.25.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.56.25.x/metabase.jar)

#### Metabase 商业版 | 56.25

- Docker 镜像： [`metabase/metabase-enterprise:v1.56.25.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.56.25.x/metabase.jar)

### 改进 | 56.25

- Backport56：将驱动程序展平打入 uberjar，并修复非 AOT 驱动程序的打包问题 [#73601](https://github.com/metabase/metabase/issues/73601)

## Metabase 56.24

[官方更新日志](https://www.metabase.com/changelog/56#metabase-5624)

### 升级 | 56.24

#### Metabase 开源版 | 56.24

- Docker 镜像： [`metabase/metabase:v0.56.24.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.56.24.x/metabase.jar)

#### Metabase 商业版 | 56.24

- Docker 镜像： [`metabase/metabase-enterprise:v1.56.24.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.56.24.x/metabase.jar)

### 改进 | 56.24

- 新增带安全相关通知的安全中心（仅限自托管 Pro/Enterprise） ([#72857](https://github.com/metabase/metabase/issues/72857))
- 更新示例数据库，将 `CREATED_AT` 时间整体后移三年 ([#73043](https://github.com/metabase/metabase/issues/73043))

## Metabase 56.23

[官方更新日志](https://www.metabase.com/changelog/56#metabase-5623)

### 升级 | 56.23

#### Metabase 开源版 | 56.23

- Docker 镜像： [`metabase/metabase:v0.56.23.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.56.23.x/metabase.jar)

#### Metabase 商业版 | 56.23

- Docker 镜像： [`metabase/metabase-enterprise:v1.56.23.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.56.23.x/metabase.jar)

### 改进 | 56.23

**其他**

- [56] 在序列化导入期间清理数据库详情配置 ([#71311](https://github.com/metabase/metabase/issues/71311)) ([#71324](https://github.com/metabase/metabase/issues/71324))
- 向后移植“untgz：使用 resolveIn 防止 Zip Slip 路径穿越漏洞” ([#71142](https://github.com/metabase/metabase/issues/71142))

## Metabase 56.22

[官方更新日志](https://www.metabase.com/changelog/56#metabase-5622)

### 升级 | 56.22

#### Metabase 开源版 | 56.22

- Docker 镜像： [`metabase/metabase:v0.56.22.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.56.22.x/metabase.jar)

#### Metabase 商业版 | 56.22

- Docker 镜像： [`metabase/metabase-enterprise:v1.56.22.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.56.22.x/metabase.jar)

### 改进 | 56.22

- 🍒 [backport 56] 参数化 CI Runner 配置 ([#71254](https://github.com/metabase/metabase/issues/71254))
- 在序列化导入期间清理数据库详情配置 ([#71311](https://github.com/metabase/metabase/issues/71311))

## Metabase 56.21

[官方更新日志](https://www.metabase.com/changelog/56#metabase-5621)

### 升级 | 56.21

#### Metabase 开源版 | 56.21

- Docker 镜像： [`metabase/metabase:v0.56.21.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.56.21.x/metabase.jar)

#### Metabase 商业版 | 56.21

- Docker 镜像： [`metabase/metabase-enterprise:v1.56.21.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.56.21.x/metabase.jar)

### 改进 | 56.21

- 为公开分享端点新增 Ring 中间件 ([#70153](https://github.com/metabase/metabase/issues/70153))

## Metabase 56.20

[官方更新日志](https://www.metabase.com/changelog/56#metabase-5620)

**如果您正在运行早于 56.20 的 v56 小版本，请立即升级您的 Metabase**。

Metabase 小版本 56.20、57.13 和 58.7 **修复了一项[严重安全漏洞](https://github.com/metabase/metabase/security/advisories/GHSA-vcj8-rcm8-gfj9)**。更多详情请参阅我们的[安全更新公告](https://www.metabase.com/blog/security-vulnerability)。

### 升级 | 56.20

#### Metabase 开源版 | 56.20

- Docker 镜像： [`metabase/metabase:v0.56.20.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.56.20.x/metabase.jar)

#### Metabase 商业版 | 56.20

- Docker 镜像： [`metabase/metabase-enterprise:v1.56.20.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.56.20.x/metabase.jar)

### 改进 | 56.20

- 针对 MySQL 9.6.0 发布调整一项测试的数据加载行为 ([#68634](https://github.com/metabase/metabase/issues/68634))
- 当订阅未能通过指定渠道发送时，改为记录错误日志而非警告日志 ([#68214](https://github.com/metabase/metabase/issues/68214))
- 为 malli 缓存条目改用软引用/弱引用（Soft/Weak references） ([#68076](https://github.com/metabase/metabase/issues/68076))
- 修正 Metabase AI 计费周期文案的语法问题 ([#67191](https://github.com/metabase/metabase/issues/67191))
- 将 Metabase AI 定价调整为按整个计费周期的用量计费 ([#67053](https://github.com/metabase/metabase/issues/67053))

### 错误修复 | 56.20

**管理**

- 修复回收站中的集合导致用户即使对其他集合拥有权限也无法删除其他集合的问题 ([#67418](https://github.com/metabase/metabase/issues/67418))
- 修复值重映射（Remapping）不再显示重映射后的值（仅影响筛选器）的问题 ([#67338](https://github.com/metabase/metabase/issues/67338))
- 修复升级至 v56 后数据选择器中搜索缓慢的问题 ([#66777](https://github.com/metabase/metabase/issues/66777))

**嵌入**

- 修复有结果的卡片会导致先前已隐藏的无结果卡片在仪表板中留下空白区域的问题 ([#65908](https://github.com/metabase/metabase/issues/65908))

**查询**

- 修复已转换为 SQL 的问题在原父模型被删除时一并被删除的问题 ([#68080](https://github.com/metabase/metabase/issues/68080))
- 修复通过隐式连接对强制转换的 UNIX 时间戳字段执行筛选或聚合时生成无效 SQL 的问题 ([#67704](https://github.com/metabase/metabase/issues/67704))

## Metabase 56.19

[官方更新日志](https://www.metabase.com/changelog/56#metabase-5619)

### 升级 | 56.19

#### Metabase 开源版 | 56.19

- Docker 镜像： [`metabase/metabase:v0.56.19.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.56.19.x/metabase.jar)

#### Metabase 商业版 | 56.19

- Docker 镜像： [`metabase/metabase-enterprise:v1.56.19.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.56.19.x/metabase.jar)

### 错误修复 | 56.19

- SDK：修复导出数据时未显示下载进度指示器的问题 ([#65605](https://github.com/metabase/metabase/issues/65605))

## Metabase 56.18

[官方更新日志](https://www.metabase.com/changelog/56#metabase-5618)

### 升级 | 56.18

#### Metabase 开源版 | 56.18

- Docker 镜像： [`metabase/metabase:v0.56.18.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.56.18.x/metabase.jar)

#### Metabase 商业版 | 56.18

- Docker 镜像： [`metabase/metabase-enterprise:v1.56.18.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.56.18.x/metabase.jar)

### 改进 | 56.18

**管理**

- 为 Presto 和 Starburst 新增 SSH 隧道支持 ([#65845](https://github.com/metabase/metabase/issues/65845))

**查询**

- 当 Schema 版本已超过 `current-schema-version` 时，防止循环继续超出该版本 ([#66785](https://github.com/metabase/metabase/issues/66785))

**其他**

- 试用期结束后在 Metabot AI 购买页面展示不同的提示文案 ([#66706](https://github.com/metabase/metabase/issues/66706))
- 调整 Metabot 购买页面布局并添加演示视频 ([#66580](https://github.com/metabase/metabase/issues/66580))

### 错误修复 | 56.18

**管理**

- 修复配合 SQL 问题使用行和列级安全时，在包含超长列名的表上无法正常工作的问题 ([#66405](https://github.com/metabase/metabase/issues/66405))

**数据库**

- 修复 Snowflake 连接提示未指定当前数据库的问题 ([#63652](https://github.com/metabase/metabase/issues/63652))

**查询**

- 修复趋势图在某些情况下无法识别“上一周”数据已存在的问题 ([#65568](https://github.com/metabase/metabase/issues/65568))

## Metabase 56.17

[官方更新日志](https://www.metabase.com/changelog/56#metabase-5617)

### 升级 | 56.17

#### Metabase 开源版 | 56.17

- Docker 镜像： [`metabase/metabase:v0.56.17.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.56.17.x/metabase.jar)

#### Metabase 商业版 | 56.17

- Docker 镜像： [`metabase/metabase-enterprise:v1.56.17.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.56.17.x/metabase.jar)

### 错误修复 | 56.17

- 修复来自 JWT 的用户属性未传递至点击行为（Click behavior）的问题 ([#65942](https://github.com/metabase/metabase/issues/65942))

## Metabase 56.16

[官方更新日志](https://www.metabase.com/changelog/56#metabase-5616)

### 升级 | 56.16

#### Metabase 开源版 | 56.16

- Docker 镜像： [`metabase/metabase:v0.56.16.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.56.16.x/metabase.jar)

#### Metabase 商业版 | 56.16

- Docker 镜像： [`metabase/metabase-enterprise:v1.56.16.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.56.16.x/metabase.jar)

### 改进 | 56.16

- [性能] 基于真实性能问题引入新的 `MetadataProvider` 与查询优化 ([#65508](https://github.com/metabase/metabase/issues/65508))
- 修复非 Store 用户访问付费 Metabase AI 附加组件购买页面的问题 ([#66086](https://github.com/metabase/metabase/issues/66086))

### 错误修复 | 56.16

**管理**

- 修复无法修改使用情况分析（Usage Analytics）集合权限的问题 ([#65867](https://github.com/metabase/metabase/issues/65867))

**嵌入**

- 静态嵌入翻译：修复“数字（Number）”类型可视化不生效的问题 ([#65085](https://github.com/metabase/metabase/issues/65085))

**查询**

- 修复通过 Visualizer 组合含 SQL 变量的原生问题，并将仪表板和卡片筛选器同时绑定至该 SQL 变量时完全失败的问题 ([#64135](https://github.com/metabase/metabase/issues/64135))

**可视化**

- 修复水平条形图在工具提示中错误累加未用于坐标轴的数值的问题 ([#64931](https://github.com/metabase/metabase/issues/64931))
- 修复趋势图可视化仅在时间跨度大于 1 年时才显示年份的问题 ([#64915](https://github.com/metabase/metabase/issues/64915))

### 已修复 | 56.16

已确认在先前版本中修复的问题。

### 底层改进 | 56.16

**其他**

- 为 Snowflake 步骤补齐缺失的 ID ([#66251](https://github.com/metabase/metabase/issues/66251))
- 在 CI 中缓存 Yarn 依赖 ([#65946](https://github.com/metabase/metabase/issues/65946))
- GDGT-1235：修复不稳定的仪表板参数测试 ([#65902](https://github.com/metabase/metabase/issues/65902))

## Metabase 56.15

[官方更新日志](https://www.metabase.com/changelog/56#metabase-5615)

### 升级 | 56.15

#### Metabase 开源版 | 56.15

- Docker 镜像： [`metabase/metabase:v0.56.15.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.56.15.x/metabase.jar)

#### Metabase 商业版 | 56.15

- Docker 镜像： [`metabase/metabase-enterprise:v1.56.15.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.56.15.x/metabase.jar)

### 改进 | 56.15

**嵌入**

- 将 `Api` 类的 `onBeforeRequest` 增强为支持多个处理器的 `onBeforeRequestHandlers` ([#65195](https://github.com/metabase/metabase/issues/65195))

**其他**

- 抑制 Liquibase 的冗余日志输出 ([#65858](https://github.com/metabase/metabase/issues/65858))
- 修复含相同前缀的超长列名 CSV 追加数据时出错的问题 ([#65793](https://github.com/metabase/metabase/issues/65793))
- 在同步任务中正确同步已配置数据库路由的数据库 ([#65441](https://github.com/metabase/metabase/issues/65441))
- 新增用于从 Store 获取订阅方案和附加组件的代理 API ([#65423](https://github.com/metabase/metabase/issues/65423))
- 修复建议提示词的 Schema 定义并补充测试 ([#65299](https://github.com/metabase/metabase/issues/65299))
- 新增 `/livez` 和 `/readyz` 健康检查端点 ([#64479](https://github.com/metabase/metabase/issues/64479))
- [序列化] 实体未处于加载状态时不再显示“Loading …” ([#64461](https://github.com/metabase/metabase/issues/64461))

### 错误修复 | 56.15

**管理**

- 修复同步任务无法识别 Athena 表字段的问题 ([#65728](https://github.com/metabase/metabase/issues/65728))

## Metabase 56.14

[官方更新日志](https://www.metabase.com/changelog/56#metabase-5614)

### 升级 | 56.14

#### Metabase 开源版 | 56.14

- Docker 镜像： [`metabase/metabase:v0.56.14.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.56.14.x/metabase.jar)

#### Metabase 商业版 | 56.14

- Docker 镜像： [`metabase/metabase-enterprise:v1.56.14.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.56.14.x/metabase.jar)

### 改进 | 56.14

**查询**

- [性能] 优化宽表与多层嵌套用户查询的性能 ([#65364](https://github.com/metabase/metabase/issues/65364))

**其他**

- 改用单元格数而非行数来决定何时将通知数据流式写入磁盘，避免 OOM 内存溢出 ([#65518](https://github.com/metabase/metabase/issues/65518))

### 错误修复 | 56.14

**管理**

- 修复数据库包含超过 65535 张表（含非活动表）时，阻止用户组访问该数据库权限失败的问题 ([#65564](https://github.com/metabase/metabase/issues/65564))

**嵌入**

- 修复 Embedding SDK 不支持下载使用实体 ID（entity ID）的仪表板的问题 ([#65602](https://github.com/metabase/metabase/issues/65602))

**其他**

- 修复 `api/docs` 文档页面无法访问的问题 ([#65551](https://github.com/metabase/metabase/issues/65551))

## Metabase 56.13

[官方更新日志](https://www.metabase.com/changelog/56#metabase-5613)

### 升级 | 56.13

#### Metabase 开源版 | 56.13

- Docker 镜像： [`metabase/metabase:v0.56.13.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.56.13.x/metabase.jar)

#### Metabase 商业版 | 56.13

- Docker 镜像： [`metabase/metabase-enterprise:v1.56.13.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.56.13.x/metabase.jar)

### 改进 | 56.13

**管理**

- 驱动：为 Trino 和 Starburst 新增连接身份模拟（Connection Impersonation）支持 ([#58593](https://github.com/metabase/metabase/issues/58593))

**嵌入**

- [交互式嵌入] 当 `header=false` 且没有标签页时，移除仪表板标题栏边框 ([#65161](https://github.com/metabase/metabase/issues/65161))

**其他**

- 不将应用数据库尚未初始化导致的错误计入熔断器 ([#65301](https://github.com/metabase/metabase/issues/65301))
- 确保 PostgreSQL 中的搜索索引已完整创建 ([#65171](https://github.com/metabase/metabase/issues/65171))
- [Metabot] 调整建议提示词设置的描述文案 ([#65163](https://github.com/metabase/metabase/issues/65163))
- 修复若干搜索索引竞态条件 ([#64783](https://github.com/metabase/metabase/issues/64783))

### 错误修复 | 56.13

**管理**

- 修复权限修订表写入操作在大规模部署下导致性能下降的问题 ([#64992](https://github.com/metabase/metabase/issues/64992))
- 修复部分环境变量已生效但在界面上仍显示为可手动修改的问题 ([#64505](https://github.com/metabase/metabase/issues/64505))

**嵌入**

- [SDK] 修复使用 `entityId` 的嵌入式 `InteractiveDashboard` 无法下钻的问题 ([#64884](https://github.com/metabase/metabase/issues/64884))

**查询**

- 修复在 Postgres 中按关联表的枚举列筛选模型时抛出“Error running query”错误的问题 ([#64891](https://github.com/metabase/metabase/issues/64891))

**仪表板**

- 修复在仪表板上编辑可视化会清除底层可视化工具提示的问题 ([#64721](https://github.com/metabase/metabase/issues/64721))
- 修复删除文本卡片变量时未同时删除参数关联的问题 ([#63717](https://github.com/metabase/metabase/issues/63717))
- 修复在仪表板上合并两个时间序列图表时时间轴被错误延伸至当天的问题 ([#64921](https://github.com/metabase/metabase/issues/64921))

**可视化**

- 修复查询缓存可能导致订阅中的可视化结果不正确的问题 ([#64687](https://github.com/metabase/metabase/issues/64687))
- 修复基于 JSON 字段构建透视表时显示错误数据的问题 ([#52687](https://github.com/metabase/metabase/issues/52687))

## Metabase 56.12

[官方更新日志](https://www.metabase.com/changelog/56#metabase-5612)

### 升级 | 56.12

#### Metabase 开源版 | 56.12

- Docker 镜像： [`metabase/metabase:v0.56.12.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.56.12.x/metabase.jar)

#### Metabase 商业版 | 56.12

- Docker 镜像： [`metabase/metabase-enterprise:v1.56.12.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.56.12.x/metabase.jar)

### 改进 | 56.12

**嵌入**

*SDK*

- 使 `mapQuestionClickActions` 拦截链接并修复指向宿主应用的链接 ([#64623](https://github.com/metabase/metabase/issues/64623))

**内容组织**

- 支持删除已归档的集合 ([#2783](https://github.com/metabase/metabase/issues/2783))

**查询**

- 修复“排除小时”筛选器中的时区错误 ([#64290](https://github.com/metabase/metabase/issues/64290))

**其他**

- 统一书签按钮与其他操作按钮的外观样式 ([#64951](https://github.com/metabase/metabase/issues/64951))
- 允许将 `app` 和 `capacitor` 协议作为 Ionic 应用的合法来源（origin） ([#64719](https://github.com/metabase/metabase/issues/64719))

### 错误修复 | 56.12

**管理**

- 修复所有内容均为仪表板问题时，“仪表板和问题的缓存”页面无限加载的问题 ([#64798](https://github.com/metabase/metabase/issues/64798))
- 修复密码重置后未显示确认提示的问题 ([#60305](https://github.com/metabase/metabase/issues/60305))

**嵌入**

*SDK*

- [SDK] 修复弹窗在 57 版本中会于左上角闪现一帧的问题 ([#65069](https://github.com/metabase/metabase/issues/65069))
- 修复“In HTML, `<button>` cannot be a descendant of `<button>`.”错误并消除控制台警告 ([#64904](https://github.com/metabase/metabase/issues/64904))

*Embedded Analytics JS*

- 修复在 `localhost` 上使用 API 密钥连接远端 Metabase 实例时，Embedded Analytics JS 无法正常工作的问题 ([#64682](https://github.com/metabase/metabase/issues/64682))

**查询**

- 修复从仪表板下钻至问题时筛选器界面未正确设置的问题 ([#12496](https://github.com/metabase/metabase/issues/12496))

**可视化**

- 修复缩放地图后标记点地图的工具提示发生变化的问题 ([#64939](https://github.com/metabase/metabase/issues/64939))
- 修复重命名分组（Breakout）标签后在仪表板中查看问题时自定义配色失效的问题 ([#64963](https://github.com/metabase/metabase/issues/64963))

## Metabase 56.11

[官方更新日志](https://www.metabase.com/changelog/56#metabase-5611)

### 升级 | 56.11

#### Metabase 开源版 | 56.11

- Docker 镜像： [`metabase/metabase:v0.56.11.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.56.11.x/metabase.jar)

#### Metabase 商业版 | 56.11

- Docker 镜像： [`metabase/metabase-enterprise:v1.56.11.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.56.11.x/metabase.jar)

### 改进 | 56.11

- 允许在 Redshift 连接配置中同时支持 `db` 和 `dbname` 参数 ([#64748](https://github.com/metabase/metabase/issues/64748))
- 使“切换到数据”按钮支持键盘访问与交互 ([#64321](https://github.com/metabase/metabase/issues/64321))
- 鼠标悬停在修订历史条目上时显示完整时间戳 ([#63256](https://github.com/metabase/metabase/issues/63256))
- 搜索功能改进 ([#64785](https://github.com/metabase/metabase/issues/64785), [#64693](https://github.com/metabase/metabase/issues/64693))

### 错误修复 | 56.11

**内容组织**

- 修复在回收站中取消移动或删除操作后所选条目丢失的问题 ([#44911](https://github.com/metabase/metabase/issues/44911))

**查询**

- 修复含 SQL 参数的原生问题在参数值初始为空时不发起 `query` 请求的问题 ([#64293](https://github.com/metabase/metabase/issues/64293))
- 修复 SQL 问题中时区信息丢失的问题 ([#64272](https://github.com/metabase/metabase/issues/64272))
- 修复原生查询编辑器中搜索问题或模型在结果较多时无法使用的问题 ([#63711](https://github.com/metabase/metabase/issues/63711))

**可视化**

- 修复多系列折线图未为每个系列显示“显示此系列的数值”选项的问题 ([#58552](https://github.com/metabase/metabase/issues/58552))

**其他**

- 修复下载的结果与已筛选或已编辑的仪表板视图不一致的问题 ([#63416](https://github.com/metabase/metabase/issues/63416))

## Metabase 56.10

[官方更新日志](https://www.metabase.com/changelog/56#metabase-5610)

### 升级 | 56.10

#### Metabase 开源版 | 56.10

- Docker 镜像： [`metabase/metabase:v0.56.10.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.56.10.x/metabase.jar)

#### Metabase 商业版 | 56.10

- Docker 镜像： [`metabase/metabase-enterprise:v1.56.10.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.56.10.x/metabase.jar)

### 改进 | 56.10

**嵌入**

- 避免表格单元格默认使用“transparent（透明）”背景色 ([#64288](https://github.com/metabase/metabase/issues/64288))

**其他**

- 在建议提示词任务中捕获异常错误 ([#64520](https://github.com/metabase/metabase/issues/64520))
- 生成通知负载时在查询阶段使用磁盘缓冲，减少 OOM 内存溢出错误 ([#64390](https://github.com/metabase/metabase/issues/64390))

### 错误修复 | 56.10

**管理**

- 修复“设置 > 工具”页面损坏、无法点击或交互的问题 ([#59697](https://github.com/metabase/metabase/issues/59697))

**仪表板**

- 修复由于 N+1 查询问题导致选择仪表板筛选器产生 11–18 秒延迟的问题 ([#64456](https://github.com/metabase/metabase/issues/64456))

**查询**

- 修复在 v56 中以原生 Mongo 问题作为数据源的透视表执行失败的问题 ([#64124](https://github.com/metabase/metabase/issues/64124))
- 修复隐藏作为外键值重映射目标的字段时报错的问题 ([#63917](https://github.com/metabase/metabase/issues/63917))
- 修复名称过长的 SQL 片段无法更新的问题 ([#61070](https://github.com/metabase/metabase/issues/61070))
- 修复实体选择器未垂直自动滚动至已选条目的问题 ([#42274](https://github.com/metabase/metabase/issues/42274))

**可视化**

- 修复仅有一个可用值时柱状图在 X 轴多显示一个额外值的问题 ([#63671](https://github.com/metabase/metabase/issues/63671))

## Metabase 56.9

[官方更新日志](https://www.metabase.com/changelog/56#metabase-569)

### 升级 | 56.9

#### Metabase 开源版 | 56.9

- Docker 镜像： [`metabase/metabase:v0.56.9.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.56.9.x/metabase.jar)

#### Metabase 商业版 | 56.9

- Docker 镜像： [`metabase/metabase-enterprise:v1.56.9.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.56.9.x/metabase.jar)

### 改进 | 56.9

**管理**

- 为拥有相应权限的非管理员用户显示使用情况分析（Usage Analytics）链接 ([#64201](https://github.com/metabase/metabase/issues/64201))
- 在序列化错误信息中明确标示导入或导出方向 ([#63777](https://github.com/metabase/metabase/issues/63777))
- 当 LDAP 服务器响应缓慢时回退至常规身份验证 ([#63852](https://github.com/metabase/metabase/issues/63852))

**数据库**

- 在配置文件中支持 Redshift 的 `dbname` 参数 ([#37402](https://github.com/metabase/metabase/issues/37402))
- 记录迁移回滚失败时的错误日志 ([#62179](https://github.com/metabase/metabase/issues/62179))

**嵌入**

- 在模块化嵌入中启用外部点击行为；对内部点击行为回退至下钻菜单 ([#64320](https://github.com/metabase/metabase/issues/64320))
- 允许不含 `exp` 声明的 JWT 令牌并记录警告日志 ([#64238](https://github.com/metabase/metabase/issues/64238))
- 对嵌入代码片段中的单引号进行转义 ([#64242](https://github.com/metabase/metabase/issues/64242))
- 修复 Embedding SDK 刷新令牌的竞态条件 ([#64094](https://github.com/metabase/metabase/issues/64094))

**仪表板**

- 将原始卡片的标题和描述同步至在仪表板上编辑后的卡片 ([#64340](https://github.com/metabase/metabase/issues/64340))

**Metabot**

- 生成建议提示词时避免使用分析类内容 ([#64370](https://github.com/metabase/metabase/issues/64370))
- [METABOT] 修复 `get-table-details` 辅助函数中的 404 错误 ([#64342](https://github.com/metabase/metabase/issues/64342))
- [METABOT] 在最终搜索响应中应用 `limit` 参数 ([#64336](https://github.com/metabase/metabase/issues/64336))
- 将 Metabot 反馈直接上报至 Harbormaster ([#64040](https://github.com/metabase/metabase/issues/64040))

**其他**

- 修复分段控件（Segment control）组件的颜色显示 ([#64107](https://github.com/metabase/metabase/issues/64107))
- 将字段引用相关问题的日志级别下调至 debug ([#64281](https://github.com/metabase/metabase/issues/64281))
- [性能] 优化 `metabase.lib.field.resolution/merge-metadata` 性能 ([#62425](https://github.com/metabase/metabase/issues/62425))

### 错误修复 | 56.9

**管理**

- 修复“internal（内部）”查询不再正常工作的问题 ([#64383](https://github.com/metabase/metabase/issues/64383))
- 修复启用列级安全后已保存的问题无法运行的问题 ([#64317](https://github.com/metabase/metabase/issues/64317))
- 修复未携带 `return_to` 参数进行 JWT SSO 登录时提示“Ambiguous URI path separator”错误的问题 ([#63814](https://github.com/metabase/metabase/issues/63814))
- 修复 ClickHouse 连接未在所有操作中使用 SSH 隧道从而导致同步失败的问题 ([#62377](https://github.com/metabase/metabase/issues/62377))
- 修复数据库规模非常庞大时从界面移除数据库可能超时的问题 ([#52729](https://github.com/metabase/metabase/issues/52729))

**数据库**

- 修复 `UNIXMilliSeconds->DateTime` 在 Postgres、SQL Server 等驱动中丢失时间戳毫秒部分的问题 ([#63991](https://github.com/metabase/metabase/issues/63991))

**嵌入**

- 修复在嵌入式问题（Embedding SDK）中设置为链接格式的字段未以链接形式显示的问题 ([#59666](https://github.com/metabase/metabase/issues/59666))

**内容组织**

- 修复搜索“x or and or y”这类查询词时返回 500 错误的问题 ([#64329](https://github.com/metabase/metabase/issues/64329))
- 修复“搜索原生查询内容”选项索引了整个查询 JSON 而非仅索引代码的问题 ([#64121](https://github.com/metabase/metabase/issues/64121))
- 修复重启后因 `search_index_metadata` 查询失败导致 Metabase 初始化失败的问题 ([#64102](https://github.com/metabase/metabase/issues/64102))
- 修复无法再对驼峰命名（camelCase）的表名执行部分字符串匹配搜索的问题 ([#63995](https://github.com/metabase/metabase/issues/63995))
- 修复搜索 API 返回不存在卡片的问题 ([#62730](https://github.com/metabase/metabase/issues/62730))
- 修复上传 CSV 时数值匹配失败的问题 ([#61854](https://github.com/metabase/metabase/issues/61854))
- 修复“仅显示已验证项目”搜索选项未能列出已验证仪表板的问题 ([#61116](https://github.com/metabase/metabase/issues/61116))
- 修复搜索功能无法搜到使用情况分析（Usage Analytics）的问题 ([#59133](https://github.com/metabase/metabase/issues/59133))

**查询**

- 修复在 v55 中基于含同名列模型创建的问题在 v56 中运行失败的问题 ([#64058](https://github.com/metabase/metabase/issues/64058))
- 修复未保存 SQL 问题下钻菜单中的韩语翻译错误 ([#64036](https://github.com/metabase/metabase/issues/64036))
- 修复鼠标悬停时下钻图标不可见的问题 ([#63956](https://github.com/metabase/metabase/issues/63956))
- 修复关联表中强制转换为 Datetime 的列在查询编辑器中被自定义列引用后报错的问题 ([#63890](https://github.com/metabase/metabase/issues/63890))
- 修复至少自 v0.54.10.1 以来 UUID 筛选仍无法正常工作的问题 ([#62337](https://github.com/metabase/metabase/issues/62337))

**仪表板**

- 修复复制仪表板后筛选器仍保持原关联，导致将筛选器移至卡片时出错的问题 ([#63904](https://github.com/metabase/metabase/issues/63904))
- 修复复制仪表板时链接卡片与 iframe 卡片未被一并复制的问题 ([#63525](https://github.com/metabase/metabase/issues/63525))
- 修复名称包含较长西里尔字母的问题无法下载结果并提示“URL malformed”错误的问题 ([#63234](https://github.com/metabase/metabase/issues/63234))
- 修复在 iOS 宽屏设备上仪表板卡片编辑按钮无法点击的问题 ([#62225](https://github.com/metabase/metabase/issues/62225))
- 修复仪表板订阅邮件中的卡片链接未保留订阅所设筛选条件的问题 ([#39021](https://github.com/metabase/metabase/issues/39021))
- 修复问题说明在仪表板上被覆盖的问题 ([#63863](https://github.com/metabase/metabase/issues/63863))
- 修复包含特殊字符的电子邮箱未被格式化为邮箱链接的问题 ([#62100](https://github.com/metabase/metabase/issues/62100))

**可视化**

- 修复仪表板编辑模式下错误显示地图缩放按钮的问题 ([#64138](https://github.com/metabase/metabase/issues/64138))
- 修复列名过长时透视表导出结果不正确的问题 ([#63858](https://github.com/metabase/metabase/issues/63858))
- 修复含空系列的水平条形图无法以静态可视化形式发送的问题 ([#63820](https://github.com/metabase/metabase/issues/63820))

**其他**

- 修复 `/browse/models` 页面中的模型在 Firefox 上有时无法点击的问题 ([#64488](https://github.com/metabase/metabase/issues/64488))
- 修复首页热门项目中的普通数据表无法点击的问题 ([#60060](https://github.com/metabase/metabase/issues/60060))

## Metabase 56.8

[官方更新日志](https://www.metabase.com/changelog/56#metabase-568)

### 升级 | 56.8

#### Metabase 开源版 | 56.8

- Docker 镜像： [`metabase/metabase:v0.56.8.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.56.8.x/metabase.jar)

#### Metabase 商业版 | 56.8

- Docker 镜像： [`metabase/metabase-enterprise:v1.56.8.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.56.8.x/metabase.jar)

### 改进 | 56.8

**嵌入**

- 修复在系统设置为始终显示滚动条时 `metabase-browser` 出现双滚动条的问题 ([#63971](https://github.com/metabase/metabase/issues/63971))
- feat(sdk-embed)：为 `InteractiveDashboard` 和 `InteractiveQuestion` 新增 `onVisualizationChange` 回调 ([#63969](https://github.com/metabase/metabase/issues/63969))
- 完成 EMB-407：支持下载透明背景的 PDF ([#63836](https://github.com/metabase/metabase/issues/63836))
- feat(embed-js)：在 `useExistingUserSession` 失败时提供更清晰的错误信息 ([#63125](https://github.com/metabase/metabase/issues/63125))

**其他**

- ✨ 优化 `u/profile` 性能分析日志的输出格式 ([#64114](https://github.com/metabase/metabase/issues/64114))
- 将开发实例推广提示移至嵌入设置页面下方 ([#64099](https://github.com/metabase/metabase/issues/64099))
- 为 Metabot 和语义搜索任务实现添加防护检查 ([#64031](https://github.com/metabase/metabase/issues/64031))
- 调整翻译管理设置页面的字体颜色 ([#64029](https://github.com/metabase/metabase/issues/64029))
- 在搜索点击事件埋点中添加结果 ID ([#64009](https://github.com/metabase/metabase/issues/64009))

### 错误修复 | 56.8

**管理**

- 修复通过配置文件创建用户时若邮箱包含大写字母则创建失败的问题 ([#62894](https://github.com/metabase/metabase/issues/62894))
- 修复点击“新建问题”等操作时日志被大量“Error normalizing pMBQL”刷屏的问题 ([#63891](https://github.com/metabase/metabase/issues/63891))

**数据库**

- 修复 ClickHouse 中 SQL 的 CTE 子句与界面筛选器无法良好配合的问题 ([#63635](https://github.com/metabase/metabase/issues/63635))

**嵌入**

- 修复内容翻译忽略已重命名图例的问题 ([#63972](https://github.com/metabase/metabase/issues/63972))
- 修复标记点地图的静态嵌入失败并报错“dashboardId must be an int or a uuid”的问题 ([#63860](https://github.com/metabase/metabase/issues/63860))

**仪表板**

- 修复通过订阅发送的表格列顺序错误的问题 ([#63962](https://github.com/metabase/metabase/issues/63962))
- 修复特定情况下新创建的问题只能保存至仪表板的问题 ([#63463](https://github.com/metabase/metabase/issues/63463))
- 修复通过浏览器后退按钮返回先前的非仪表板页面时未放弃更改、反而将其保存的问题 ([#60843](https://github.com/metabase/metabase/issues/60843))
- 修复包含小数的迷你条形图在订阅和告警中显示异常的问题 ([#60182](https://github.com/metabase/metabase/issues/60182))

**可视化**

- 修复使用 SQL 问题作为数据源时标记点在地图网格中重复显示的问题 ([#63465](https://github.com/metabase/metabase/issues/63465))

**其他**

- 修复 `GET /api/user/current` 接口查询缓慢的问题 ([#63270](https://github.com/metabase/metabase/issues/63270))

## Metabase 56.7

[官方更新日志](https://www.metabase.com/changelog/56#metabase-567)

### 升级 | 56.7

#### Metabase 开源版 | 56.7

- Docker 镜像： [`metabase/metabase:v0.56.7.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.56.7.x/metabase.jar)

#### Metabase 商业版 | 56.7

- Docker 镜像： [`metabase/metabase-enterprise:v1.56.7.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.56.7.x/metabase.jar)

### 改进 | 56.7

**管理**

- 修复品牌设置中的配色板预览显示问题 ([#63677](https://github.com/metabase/metabase/issues/63677))
- 仅在焦点移出连接字符串输入框时再解析连接字符串 ([#63558](https://github.com/metabase/metabase/issues/63558))

**嵌入**

- 在嵌入配置流程中为问题嵌入显示启用保存功能的开关 ([#63908](https://github.com/metabase/metabase/issues/63908))
- 对 Embedding SDK 和 Embedded Analytics JS 不再发送新用户登录事件 ([#63883](https://github.com/metabase/metabase/issues/63883))

**Metabot**

- 为 Metabot 接入 Search 2.0 ([#62067](https://github.com/metabase/metabase/issues/62067))
- 新增语义搜索 Token 用量跟踪 ([#63591](https://github.com/metabase/metabase/issues/63591))
- 修复 Metabot 搜索去重中的错误 ([#63943](https://github.com/metabase/metabase/issues/63943))
- 为语义搜索任务添加防护检查 ([#63694](https://github.com/metabase/metabase/issues/63694))
- 自动设置模板标签 ([#63691](https://github.com/metabase/metabase/issues/63691))
- 修复数据库 URL 为空时语义搜索采集任务报错的问题 ([#63633](https://github.com/metabase/metabase/issues/63633))

### 错误修复 | 56.7

**数据库**

- 修复更新后 Metabase Athena 连接无法正常工作的问题 ([#63396](https://github.com/metabase/metabase/issues/63396))

**嵌入**

*静态嵌入*

- 修复静态嵌入无法加载标记点地图瓦片并报未授权错误的问题 ([#63687](https://github.com/metabase/metabase/issues/63687))
- 修复静态嵌入的表格可视化对返回行数的提示文本具有误导性的问题 ([#60046](https://github.com/metabase/metabase/issues/60046))
- 修复 iOS 浏览器中嵌入式仪表板标签页标题显示不正确的问题 ([#49170](https://github.com/metabase/metabase/issues/49170))

*SDK*

- SDK：修复地图瓦片 URL 错误的问题 ([#63638](https://github.com/metabase/metabase/issues/63638))

*交互式嵌入*

- 修复交互式嵌入搜索栏过长的问题 ([#56444](https://github.com/metabase/metabase/issues/56444))

**查询**

- 修复含 Postgres 数组类型的原生模型在更新后元数据损坏的问题 ([#63909](https://github.com/metabase/metabase/issues/63909))

**仪表板**

- 修复公开或静态嵌入场景下卡片筛选器导致出现多余水平滚动条的问题 ([#63629](https://github.com/metabase/metabase/issues/63629))
- 修复将问题卡片自动关联至仪表板筛选器的提示文本被截断的问题 ([#63258](https://github.com/metabase/metabase/issues/63258))

**可视化**

- 修复详情视图调整字段顺序后未能正确更新、导致字段名与值错位的问题 ([#63745](https://github.com/metabase/metabase/issues/63745))

**其他**

- 修复首页自动探索仪表板（Automagic Dashboards）空状态显示不正确的问题 ([#50011](https://github.com/metabase/metabase/issues/50011))
- 修复升级至 v56 后在启动加载分析数据时失败的问题 ([#63830](https://github.com/metabase/metabase/issues/63830))
- 修复实体选择器弹窗中滚动条卡顿异常的问题 ([#44966](https://github.com/metabase/metabase/issues/44966))
- 修复从 55 升级到 56 后索引/重建索引错误陷入循环的问题 ([#63743](https://github.com/metabase/metabase/issues/63743))
- 修复连接字符串输入框中撤销快捷键（CMD+Z）行为异常的问题 ([#63346](https://github.com/metabase/metabase/issues/63346))

## Metabase 56.6

[官方更新日志](https://www.metabase.com/changelog/56#metabase-566)

### 升级 | 56.6

#### Metabase 开源版 | 56.6

- Docker 镜像： [`metabase/metabase:v0.56.6.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.56.6.x/metabase.jar)

#### Metabase 商业版 | 56.6

- Docker 镜像： [`metabase/metabase-enterprise:v1.56.6.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.56.6.x/metabase.jar)

### 改进 | 56.6

- 小幅优化 MongoDB 和 SQL Server 的数据库连接配置界面 ([#63496](https://github.com/metabase/metabase/issues/63496))
- 将“数据库”设为添加数据弹窗中的首选项 ([#63412](https://github.com/metabase/metabase/issues/63412))
- 使移动问题时的错误信息能够正确显示 ([#63409](https://github.com/metabase/metabase/issues/63409))

### 错误修复 | 56.6

**管理**

- 修复在“表元数据”中搜索表时报错的问题 ([#63350](https://github.com/metabase/metabase/issues/63350))

**数据库**

- 修复 ClickHouse 中 SQL 问题包含 C 风格注释时执行失败的问题 ([#62741](https://github.com/metabase/metabase/issues/62741))
- 修复对包含 Null 值的 `Nullable(UUID)` 列应用筛选器时 ClickHouse 问题报错的问题 ([#62492](https://github.com/metabase/metabase/issues/62492))
- 修复以块注释开头的原生问题崩溃的问题 ([#57149](https://github.com/metabase/metabase/issues/57149))
- 修复 SQL 查询包含“?”字符时 Metabase 混淆筛选器的问题 ([#56690](https://github.com/metabase/metabase/issues/56690))

**嵌入**

- 修复图表应用 Visualizer 设置后内容翻译不生效的问题 ([#63297](https://github.com/metabase/metabase/issues/63297))
- 修复重命名列后透视表的内容翻译不生效的问题 ([#63296](https://github.com/metabase/metabase/issues/63296))
- 修复启用内容翻译的图表丢失自定义配色的问题 ([#62382](https://github.com/metabase/metabase/issues/62382))
- 修复不同绘图样式下内容翻译不生效的问题 ([#62373](https://github.com/metabase/metabase/issues/62373))

**内容组织**

- 修复无可重排项时仍显示书签拖拽手柄的问题 ([#62726](https://github.com/metabase/metabase/issues/62726))

**查询**

- 修复无法从问题中移除已被永久删除的指标的问题 ([#63571](https://github.com/metabase/metabase/issues/63571))
- 修复卡片因错误指纹断言异常（Bad fingerprint Assertion Error）而无法加载的问题 ([#63397](https://github.com/metabase/metabase/issues/63397))
- 修复含混合 Hive/Iceberg 表的 Trino 连接同步任务失败的问题 ([#63127](https://github.com/metabase/metabase/issues/63127))

**报表**

- 修复每月第一天日期选择器会向前回滚两个月的问题 ([#63308](https://github.com/metabase/metabase/issues/63308))

**可视化**

- 修复趋势图中“Aug”字母“g”底部被截断的问题 ([#63273](https://github.com/metabase/metabase/issues/63273))
- 修复统计视图中标题字段过宽的问题 ([#63151](https://github.com/metabase/metabase/issues/63151))
- 修复图表工具提示不再受最大宽度限制的问题 ([#63026](https://github.com/metabase/metabase/issues/63026))

## Metabase 56.5

[官方更新日志](https://www.metabase.com/changelog/56#metabase-565)

### 升级 | 56.5

#### Metabase 开源版 | 56.5

- Docker 镜像： [`metabase/metabase:v0.56.5.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.56.5.x/metabase.jar)

#### Metabase 商业版 | 56.5

- Docker 镜像： [`metabase/metabase-enterprise:v1.56.5.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.56.5.x/metabase.jar)

### 改进 | 56.5

**数据库**

- 按 Schema 分区执行字段同步，以缩短同步耗时 ([#63192](https://github.com/metabase/metabase/issues/63192))

**嵌入**

*Embedded Analytics SDK：*

- feat(sdk)：为 `MetabotQuestion` 添加“开始新对话”按钮并优化视觉呈现 ([#63211](https://github.com/metabase/metabase/issues/63211))

*Embedded Analytics JS：*

- feat(embed-js)：当实例包含超过 2 个模型时，在嵌入流程代码片段中附加 `entity-types=model` ([#63068](https://github.com/metabase/metabase/issues/63068))
- feat(embed-js)：设置无效的 `metabaseConfig` 键时抛出错误 ([#63064](https://github.com/metabase/metabase/issues/63064))
- 新增“启用以继续”按钮，用于显式启用 Embedded Analytics JS ([#63054](https://github.com/metabase/metabase/issues/63054))
- 在嵌入配置流程预览中立即显示加载指示遮罩 ([#63001](https://github.com/metabase/metabase/issues/63001))
- 在管理面板中将 Embedded Analytics JS 的“立即体验”入口展示在文档之前 ([#62954](https://github.com/metabase/metabase/issues/62954))
- fix(embed-js)：优化嵌入配置流程的文案表达 ([#63126](https://github.com/metabase/metabase/))

*静态嵌入：*

- 对内容翻译采用不区分大小写的查找匹配 ([#61795](https://github.com/metabase/metabase/issues/61795))

**查询**

- 在“汇总”步骤中为非聚合表达式提供帮助说明 ([#61810](https://github.com/metabase/metabase/issues/61810))
- 在步骤预览中不再显示“查看详情”按钮 ([#63071](https://github.com/metabase/metabase/issues/63071))

**可视化**

- 修正散点气泡图直径的计算公式 ([#63104](https://github.com/metabase/metabase/issues/63104))

**仪表板**

- 仪表板卡片上的筛选器现在仅可映射至所属卡片 ([#63051](https://github.com/metabase/metabase/issues/63051))

**其他**

- 在 `/search` 完整搜索结果中排除其他用户的个人集合 ([#62307](https://github.com/metabase/metabase/issues/62307))
- 将 Store OpenAPI 描述的缓存时间限制为 5 分钟 ([#63168](https://github.com/metabase/metabase/issues/63168))
- 为 Metabot 面板中的“清空对话”操作添加工具提示 ([#63309](https://github.com/metabase/metabase/issues/63309))

### 错误修复 | 56.5

**管理**

- 修复 ClickHouse 连接未在所有操作中使用 SSH 隧道从而导致同步失败的问题 ([#62377](https://github.com/metabase/metabase/issues/62377))

**数据库**

- 修复包含 `@DBRef` 的文档在 Metabase 中无法加载的问题 ([#63231](https://github.com/metabase/metabase/issues/63231))
- 修复关闭数据库路由时 Snowflake 每次查询前仍执行多余 `USE DATABASE` 语句的问题 ([#63040](https://github.com/metabase/metabase/issues/63040))
- Snowflake：修复在数据库配置中指定了 Schema 后查询时仍要求显式指定 Schema 的问题 ([#62998](https://github.com/metabase/metabase/issues/62998))

**嵌入**

*Embedded Analytics SDK：*

- 修复通过 Embedding SDK 下载问题时未保留问题标题作为文件名的问题 ([#61708](https://github.com/metabase/metabase/issues/61708))

*Embedded Analytics JS：*

- 修复传入新属性时 Embedded Analytics JS 中的水平条形图被异常缩放的问题 ([#63186](https://github.com/metabase/metabase/issues/63186))

*静态嵌入：*

- 修复深色模式下选中的表格单元格文字难以辨认的问题 ([#63108](https://github.com/metabase/metabase/issues/63108))

**查询**

- 修复点击“合并（Combine）”弹窗外部区域会导致当前编辑内容丢失的问题 ([#63180](https://github.com/metabase/metabase/issues/63180))
- 修复使用空名称创建仪表板时提示成功但后端返回 400 错误的问题 ([#63176](https://github.com/metabase/metabase/issues/63176))
- 修复查询构建器未遵循关联表中已选列的问题 ([#63165](https://github.com/metabase/metabase/issues/63165))
- 修复“`<`”下钻操作按钮缺少轮廓线的问题 ([#63037](https://github.com/metabase/metabase/issues/63037))
- 修复编写自定义聚合时无法自动补全非聚合函数的问题 ([#62987](https://github.com/metabase/metabase/issues/62987))
- 修复查询构建器中“连接数据”区域的对齐问题 ([#61435](https://github.com/metabase/metabase/issues/61435))
- 修复问题名称过长导致笔记本编辑器布局错乱的问题 ([#53370](https://github.com/metabase/metabase/issues/53370))
- 修复仪表板或问题名称过长时操作菜单被隐藏的问题 ([#52872](https://github.com/metabase/metabase/issues/52872))
- 修复右键菜单中出现多个“放大”下钻选项的问题 ([#51890](https://github.com/metabase/metabase/issues/51890))
- 修复从仪表板跳转至问题执行筛选时，向无自助查询权限的用户暴露了无法使用的筛选器的问题 ([#47097](https://github.com/metabase/metabase/issues/47097))
- 修复点击 `NULL` 外键值时缺少按该值筛选表格的下钻选项的问题 ([#35561](https://github.com/metabase/metabase/issues/35561))

**可视化**

- 修复为事件添加时间时报错的问题 ([#62999](https://github.com/metabase/metabase/issues/62999))
- 修复通过“添加更多数据”增加第二个系列时丢失百分比（%）格式的问题 ([#61521](https://github.com/metabase/metabase/issues/61521))

## Metabase 56.4

[官方更新日志](https://www.metabase.com/changelog/56#metabase-564)

### 升级 | 56.4

#### Metabase 开源版 | 56.4

- Docker 镜像： [`metabase/metabase:v0.56.4.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.56.4.x/metabase.jar)

#### Metabase 商业版 | 56.4

- Docker 镜像： [`metabase/metabase-enterprise:v1.56.4.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.56.4.x/metabase.jar)

### 改进 | 56.4

**嵌入**

- 为 Embedded Analytics JS 的派生颜色新增 `background-light` ([#62522](https://github.com/metabase/metabase/issues/62522))
- 在 Embedded Analytics JS 中使用控件组件展示初始参数 ([#62356](https://github.com/metabase/metabase/issues/62356))

**查询**

- 字符串筛选条件默认不区分大小写 ([#62874](https://github.com/metabase/metabase/issues/62874))

**可视化**

- 在表格可视化中保留空白字符 ([#62763](https://github.com/metabase/metabase/issues/62763))
- 同时针对后端与前端优化透视表构建性能 ([#61477](https://github.com/metabase/metabase/issues/61477))

**其他**

- 在没有可上传数据的有效数据库时隐藏 CSV 上传面板 ([#62854](https://github.com/metabase/metabase/issues/62854))
- 不再向非管理员用户显示“探索付费功能”链接 ([#62816](https://github.com/metabase/metabase/issues/62816))
- 修复仪表板筛选器设置中水平标签页的对齐问题 ([#61895](https://github.com/metabase/metabase/issues/61895))
- 在云端迁移期间若 Store API 请求失败，返回 HTTP 500 状态码 ([#62534](https://github.com/metabase/metabase/issues/62534))

**Metabot**

*目前处于 Beta 阶段*

- 为 Embedding SDK 提供 Metabot 支持 ([#62822](https://github.com/metabase/metabase/issues/62822))
- [BOT-316] Metabase 后端支持动态 Agent 配置（dynamic agent profiles） ([#62544](https://github.com/metabase/metabase/issues/62544))
- [Metabot] 将 `available_actions` 加入 Metabot 上下文 ([#62464](https://github.com/metabase/metabase/issues/62464))
- [METABOT] 不再对 `ai-service` 请求状态应用 `update-keys` ([#62137](https://github.com/metabase/metabase/issues/62137))
- [搜索] 修正搜索 Snowplow 事件的 Schema 版本号 ([#62897](https://github.com/metabase/metabase/issues/62897))
- [搜索] 扩展搜索事件上报指标 ([#62200](https://github.com/metabase/metabase/issues/62200))

### 错误修复 | 56.4

**管理**

- 修复 56 版本中“迁移至云端”未跳转至 Store 而是跳转至 `localhost` 的问题 ([#62869](https://github.com/metabase/metabase/issues/62869))
- 修复执行“清除已缓存的字段值”操作反而会重新刷新字段值的问题 ([#62626](https://github.com/metabase/metabase/issues/62626))
- 修复打开筛选预览时将字段可见性改为“不包含”导致页面崩溃的问题 ([#61806](https://github.com/metabase/metabase/issues/61806))
- 修复在数据库连接页面使用 Tab 键切换焦点时，输入框未自动滚动至可见区域的问题 ([#60319](https://github.com/metabase/metabase/issues/60319))
- 修复权限不足无法运行查询时直接显示查询错误的问题 ([#54912](https://github.com/metabase/metabase/issues/54912))

**数据库**

- 修复升级至 v0.56.3 后 Postgres 查询因 `java.lang.Class.isArray()` 报错而失败的问题 ([#62750](https://github.com/metabase/metabase/issues/62750))

**嵌入**

- 修复内容翻译未能翻译透视表列的问题 ([#62515](https://github.com/metabase/metabase/issues/62515))
- 修复内容翻译文案中使用错误表头名称的问题 ([#62194](https://github.com/metabase/metabase/issues/62194))
- 修复在无痕模式（或未登录状态）下查看公开分享的仪表板时显示空白页面的问题 ([#62501](https://github.com/metabase/metabase/issues/62501))
- 修复未启用嵌入标题时下载按钮与表格表头重叠的问题 ([#62398](https://github.com/metabase/metabase/issues/62398))
- 修复包含超过 1000 个标记点的嵌入式地图显示“dashboardId must be an int”错误的问题 ([#62066](https://github.com/metabase/metabase/issues/62066))
- 修复仪表板通过静态嵌入发布并取消发布后，创建该仪表板的用户无法修改筛选器的问题 ([#61516](https://github.com/metabase/metabase/issues/61516))
- 修复静态嵌入仪表板的导出图标与标签页导航箭头重叠的问题 ([#61255](https://github.com/metabase/metabase/issues/61255))

**内容组织**

- 修复在集合中勾选项目时发生内容布局偏移的问题 ([#62725](https://github.com/metabase/metabase/issues/62725))
- 修复打开命令面板时发生布局偏移的问题 ([#59112](https://github.com/metabase/metabase/issues/59112))

**查询**

- 修复无法打开问题所引用的已归档模型的问题 ([#52071](https://github.com/metabase/metabase/issues/52071))
- 修复筛选器输入框中文本光标不可见的问题 ([#62742](https://github.com/metabase/metabase/issues/62742))
- 修复最新版本中透视表下钻功能失效的问题 ([#62663](https://github.com/metabase/metabase/issues/62663))
- 修复卡片筛选器未能与仪表板筛选器正确关联的问题 ([#62627](https://github.com/metabase/metabase/issues/62627))
- 修复已选列数量超过总列数的问题 ([#62591](https://github.com/metabase/metabase/issues/62591))
- 修复无法为模型中的字段指定特定列类型的问题 ([#62397](https://github.com/metabase/metabase/issues/62397))
- 修复数据选择器骨架屏在垂直方向发生偏移的问题 ([#62279](https://github.com/metabase/metabase/issues/62279))
- 修复在查询编辑器中将列强制转换为 Datetime 后无法与连接操作正常配合的问题 ([#62099](https://github.com/metabase/metabase/issues/62099))
- 修复重命名仪表板时名称可超过 100 个字符限制的问题 ([#60982](https://github.com/metabase/metabase/issues/60982))
- 修复无法通过键盘在下拉框中选择筛选器值的问题 ([#60337](https://github.com/metabase/metabase/issues/60337))
- 修复问题超时后无法使用 Ctrl/Cmd + Enter 快捷键重新运行查询的问题 ([#59356](https://github.com/metabase/metabase/issues/59356))
- 修复向问题添加聚合时已有字段选择丢失的问题 ([#59194](https://github.com/metabase/metabase/issues/59194))
- 修复即使模型已关联数据表，关联表信息仍可能显示为空的问题 ([#57469](https://github.com/metabase/metabase/issues/57469))
- 修复仪表板筛选器的无障碍访问问题 ([#52674](https://github.com/metabase/metabase/issues/52674))
- 修复在仪表板编辑模式下为新参数设置默认值后报错的问题 ([#49319](https://github.com/metabase/metabase/issues/49319))
- 修复未指定仪表板筛选器值时自动预填先前值的问题 ([#48524](https://github.com/metabase/metabase/issues/48524))
- 修复通过自定义目标点击跳转时未重置仪表板筛选器的问题 ([#46541](https://github.com/metabase/metabase/issues/46541))
- 修复仪表板卡片参数映射中的自动关联提示出现异常滚动条的问题 ([#46372](https://github.com/metabase/metabase/issues/46372))
- 修复对表格数据视图排序时丢失可视化配置修改的问题 ([#42723](https://github.com/metabase/metabase/issues/42723))
- 修复在含连接的问题中使用 `coalesce` 表达式时报错的问题 ([#56602](https://github.com/metabase/metabase/issues/56602))
- 修复编辑或下发后模型被展开为底层数据源的问题 ([#50915](https://github.com/metabase/metabase/issues/50915))
- 修复通过将两个其他指标相除创建的指标会导致问题出错的问题 ([#30574](https://github.com/metabase/metabase/issues/30574))

**报表**

- 修复 Oracle 数据库中透视表原始总计导出为空白的问题 ([#62879](https://github.com/metabase/metabase/issues/62879))
- 修复按整数列执行透视时透视表导出结果为空白值的问题 ([#62724](https://github.com/metabase/metabase/issues/62724))
- 修复新建仪表板弹窗中输入框标签错误使用 `font-weight: 800` 的问题 ([#62087](https://github.com/metabase/metabase/issues/62087))
- 修复在仪表板查看模式下编辑 Visualizer 卡片的可视化设置后更改未保存的问题 ([#62021](https://github.com/metabase/metabase/issues/62021))
- 修复仪表板上表格自动调整列宽导致数字被截断的问题 ([#61946](https://github.com/metabase/metabase/issues/61946))
- 修复连续多次更改筛选器时查询结果暂时显示不正确的问题 ([#61944](https://github.com/metabase/metabase/issues/61944))
- 修复筛选器编辑侧栏中标题对齐异常的问题 ([#61886](https://github.com/metabase/metabase/issues/61886))
- 修复仪表板数据操作（Action）期望单值时的警告文本被截断的问题 ([#29365](https://github.com/metabase/metabase/issues/29365))

**可视化**

- 修复添加系列时 Visualizer 组合图表配置错乱的问题 ([#62861](https://github.com/metabase/metabase/issues/62861))
- 修复筛选器与图表显示中的翻译问题 ([#34942](https://github.com/metabase/metabase/issues/34942))
- 修复通过订阅发送水平条形图时未遵循已修改图例名称的问题 ([#31944](https://github.com/metabase/metabase/issues/31944))
- 修复标记点地图仅显示一次标记点、平移至另一方向后标记点不显示的问题 ([#5369](https://github.com/metabase/metabase/issues/5369))

**其他**

- 修复 `/setup` 初始化流程中未发送邀请邮件的问题 ([#62320](https://github.com/metabase/metabase/issues/62320))
- 修复在设置页面选择“身份验证”或“嵌入”分区时出现错误提示的问题 ([#62780](https://github.com/metabase/metabase/issues/62780))

## Metabase 56.3

[官方更新日志](https://www.metabase.com/changelog/56#metabase-563)

### 升级 | 56.3

#### Metabase 开源版 | 56.3

- Docker 镜像： [`metabase/metabase:v0.56.3.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.56.3.x/metabase.jar)

#### Metabase 商业版 | 56.3

- Docker 镜像： [`metabase/metabase-enterprise:v1.56.3.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.56.3.x/metabase.jar)

### 改进 | 56.3

**数据库**

- 支持通过连接字符串自动填充数据库连接详情 ([#61323](https://github.com/metabase/metabase/issues/61323))
- 为 Starburst 和 Presto 启用数据库路由功能 ([#61949](https://github.com/metabase/metabase/issues/61949))
- 正确处理连接字符串中的空白字符，并解码用户名与密码 ([#62328](https://github.com/metabase/metabase/issues/62328))
- 切换数据库的多目录（multi-catalog）配置时，同步调整非活动表的 Schema ([#61554](https://github.com/metabase/metabase/issues/61554))

**嵌入**

- 在模块化嵌入的自定义颜色列表中新增 `background-hover` ([#62403](https://github.com/metabase/metabase/issues/62403))
- 将 `metabase-browser` 体验集成至嵌入配置流程 ([#62366](https://github.com/metabase/metabase/issues/62366))
- 将 Embedded Analytics JS 的 `is-save-enabled` 默认值设为 `false` ([#62094](https://github.com/metabase/metabase/issues/62094))
- 在“新建 > 嵌入”流程中为静态问题显示“允许下载”选项 ([#61969](https://github.com/metabase/metabase/issues/61969))
- 在“新建 > 嵌入”流程中基于 3 种基础色派生主题感知配色 ([#61961](https://github.com/metabase/metabase/issues/61961))
- 为 Embedded Analytics JS 新增顶层面包屑导航 ([#62128](https://github.com/metabase/metabase/issues/62128))
- 在管理面板中添加 Embedded Analytics JS 文档入口 ([#62296](https://github.com/metabase/metabase/issues/62296))
- 更新嵌入首页，加入 Embedded Analytics JS 说明 ([#62169](https://github.com/metabase/metabase/issues/62169))
- 通过缩小持久化条目范围修复“新建 > 嵌入”流程的状态持久化问题 ([#62177](https://github.com/metabase/metabase/issues/62177))

**其他**

- 为违反自定义约束的数据操作（Action）提供更清晰的错误信息 ([#62271](https://github.com/metabase/metabase/issues/62271))
- 为通知流程增加日志上下文传播 ([#62286](https://github.com/metabase/metabase/issues/62286))
- [序列化] 实体加载失败时报告该实体的本地主键 ([#62205](https://github.com/metabase/metabase/issues/62205))
- [Metabot] 若字段值缺失，在 `get-field-values` 工具执行时自动填充字段值 ([#62020](https://github.com/metabase/metabase/issues/62020))
- [性能] 实现经过性能优化的 `update-keys` ([#61993](https://github.com/metabase/metabase/issues/61993))
- [性能] 将更快的 `walk` 实现合并回 `metabase.util.performance` ([#61992](https://github.com/metabase/metabase/issues/61992))

### 错误修复 | 56.3

**管理**

- 修复自定义沙箱/列级安全可能导致列在管理视图中消失的问题 ([#62038](https://github.com/metabase/metabase/issues/62038))
- 修复创建用户时授予管理员权限后界面未立即更新、需刷新页面才生效的问题 ([#60241](https://github.com/metabase/metabase/issues/60241))

**数据库**

- 修复 Postgres 嵌套数组返回结果不正确的问题 ([#61819](https://github.com/metabase/metabase/issues/61819))

**嵌入**

- 修复在 Embedded Analytics JS 中自定义表达式编辑器无法使用的问题 ([#61959](https://github.com/metabase/metabase/issues/61959))

**内容组织**

- 修复导航栏中集合面包屑图标被压缩变小的问题 ([#62163](https://github.com/metabase/metabase/issues/62163))

**查询**

- 修复在仪表板中使用“Offset”作为筛选器变量值时执行失败的问题 ([#61787](https://github.com/metabase/metabase/issues/61787))
- 修复在窄屏宽度下原生查询编辑器显示无意义的“筛选器”按钮的问题 ([#58994](https://github.com/metabase/metabase/issues/58994))
- 修复仅具有“查看数据”权限的用户仍能进入笔记本编辑器的问题 ([#58628](https://github.com/metabase/metabase/issues/58628))
- 修复无法在连接条件中使用自定义表达式的问题 ([#52451](https://github.com/metabase/metabase/issues/52451))

**仪表板**

- 修复自 56 版本起自动刷新会重载整个仪表板的问题 ([#62170](https://github.com/metabase/metabase/issues/62170))
- 修复对始终要求有值且已设默认值的筛选器无法选择默认值的问题 ([#62157](https://github.com/metabase/metabase/issues/62157))

**可视化**

- 修复滚动表格时 `id` 列重复出现、每一列都变为 `id` 列的问题 ([#62053](https://github.com/metabase/metabase/issues/62053))
- 修复透视表下载为 `.xlsx` 文件时报“bit operation not supported for: class java.math.BigDecimal”错误的问题 ([#62051](https://github.com/metabase/metabase/issues/62051))
- 修复水平条形图标签文本过长时图表不可见的问题 ([#59899](https://github.com/metabase/metabase/issues/59899))
- 修复可视化尺寸调整的防抖逻辑导致布局跳动的问题 ([#54147](https://github.com/metabase/metabase/issues/54147))
- 修复数据点超过 1000 个时地图标记点不显示工具提示的问题 ([#40999](https://github.com/metabase/metabase/issues/40999))

## Metabase 56.2

[官方更新日志](https://www.metabase.com/changelog/56#metabase-562)

### 升级 | 56.2

#### Metabase 开源版 | 56.2

- Docker 镜像： [`metabase/metabase:v0.56.2.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.56.2.x/metabase.jar)

#### Metabase 商业版 | 56.2

- Docker 镜像： [`metabase/metabase-enterprise:v1.56.2.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.56.2.x/metabase.jar)

### 改进 | 56.2

**管理**

- 将重新激活的数据表的“查看数据”权限默认设为阻止（Block） ([#53205](https://github.com/metabase/metabase/issues/53205))

**数据库**

- 为 Athena 启用数据库路由功能 ([#61934](https://github.com/metabase/metabase/issues/61934))
- 为 Redshift 始终设置连接角色 ([#61869](https://github.com/metabase/metabase/issues/61869))
- 新增用于配置 MongoDB 最大同步字段数的环境变量 ([#61816](https://github.com/metabase/metabase/issues/61816))

**嵌入**

- 新增通过 JWT 获取嵌入令牌的端点 ([#61540](https://github.com/metabase/metabase/issues/61540))
- 更新嵌入配置流程中问题参数区域的副标题 ([#61968](https://github.com/metabase/metabase/issues/61968))
- 移除 Embedded Analytics JS 的 Beta 标记 ([#61920](https://github.com/metabase/metabase/issues/61920))

**其他**

- 为现有基于 JWT 的用户将登录属性同步至 JWT 属性 ([#61940](https://github.com/metabase/metabase/issues/61940))
- JWT 登录时不再将登录属性置为空值 ([#61927](https://github.com/metabase/metabase/issues/61927))
- 修正通知负载（Payload）类型的拼写错误 ([#61823](https://github.com/metabase/metabase/issues/61823))
- [性能] 修复 `metabase.util.performance` 中与 `cljc` 相关的问题 ([#61847](https://github.com/metabase/metabase/issues/61847))
- [透视表] 实现性能优化后的 `clj->js` 并在前端重新计算透视表时采用 ([#61241](https://github.com/metabase/metabase/issues/61241))

### 错误修复 | 56.2

**仪表板**

- 修复无法再为仪表板上的卡片设置说明的问题 ([#61457](https://github.com/metabase/metabase/issues/61457))
- 修复下载仪表板卡片结果时使用实例日期区域设置而忽略用户区域设置的问题 ([#49531](https://github.com/metabase/metabase/issues/49531))

**可视化**

- 修复日期格式化存在未定义行为的问题 ([#59803](https://github.com/metabase/metabase/issues/59803))
- 修复在表格视图中无法向前导航至详情弹窗的问题 ([#55487](https://github.com/metabase/metabase/issues/55487))
- 修复鼠标移开后图表部分区域仍保持高亮的问题 ([#61883](https://github.com/metabase/metabase/issues/61883))

## Metabase 56.1

[官方更新日志](https://www.metabase.com/changelog/56#metabase-561)

### 升级 | 56.1

#### Metabase 开源版 | 56.1

- Docker 镜像： [`metabase/metabase:v0.56.1.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.56.1.x/metabase.jar)

#### Metabase 商业版 | 56.1

- Docker 镜像： [`metabase/metabase-enterprise:v1.56.1.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.56.1.x/metabase.jar)

### 破坏性变更 | 56.1

- 将 MongoDB 同步的叶子字段数量上限设为 1000 个，以避免 OOM 内存溢出错误 ([#59883](https://github.com/metabase/metabase/issues/59883))

### 新功能 | 56.1

**查询**

- 在 SQL 问题中支持[时间粒度参数](https://www.metabase.com/docs/v0.56/questions/native-editor/time-grouping-parameters) ([#60995](https://github.com/metabase/metabase/issues/60995), [#59658](https://github.com/metabase/metabase/issues/59658), [#58180](https://github.com/metabase/metabase/issues/58180))
  - 支持在 SQL 查询中按天、周、月等粒度选择分组
  - 可关联至仪表板的时间粒度参数
- 支持为[带别名的表](https://www.metabase.com/docs/v0.56/questions/native-editor/field-filters#specifying-the-table-and-field-alias)配置字段筛选器 ([#3324](https://github.com/metabase/metabase/issues/3324))
  - 定义字段筛选器时可选指定别名，使字段筛选器能够与 CTE 及带别名的表配合使用
- 在基础 SQL 变量中支持[选择多个值](https://www.metabase.com/docs/v0.56/questions/native-editor/basic-sql-parameters#basic-variable-that-allows-people-to-select-multiple-values) ([#4728](https://github.com/metabase/metabase/issues/4728))
- 在自定义聚合中支持引用先前的聚合 ([#60307](https://github.com/metabase/metabase/issues/60307))
  - 在同一查询阶段创建多个聚合时，可像引用自定义列一样按名称引用先前的聚合
- 支持[在自定义表达式中配置连接](https://www.metabase.com/docs/v0.56/questions/query-builder/join#joins-with-custom-expressions) ([#60036](https://github.com/metabase/metabase/issues/60036), [#60937](https://github.com/metabase/metabase/issues/60937), [#60457](https://github.com/metabase/metabase/issues/60457))
  - 可指定自定义表达式或常量作为连接条件（支持 `1=1` 连接）
  - 同一阶段不再支持基于自定义列进行连接
- 新增 `today()` 自定义表达式函数 ([#60472](https://github.com/metabase/metabase/issues/60472))
- 新增 `datetime()` 自定义表达式函数 ([#59206](https://github.com/metabase/metabase/issues/59206), [#60389](https://github.com/metabase/metabase/issues/60389))
- 新增布尔（Boolean）SQL 变量类型 ([#20230](https://github.com/metabase/metabase/issues/20230))

**仪表板**

- 支持在[仪表板主体区域](https://www.metabase.com/docs/v0.56/dashboards/filters#adding-a-filter-or-parameter-widget)放置仪表板筛选器 ([#59684](https://github.com/metabase/metabase/issues/59684), [#61220](https://github.com/metabase/metabase/issues/61220), [#61085](https://github.com/metabase/metabase/issues/61085), [#60784](https://github.com/metabase/metabase/issues/60784), [#60913](https://github.com/metabase/metabase/issues/60913), [#60566](https://github.com/metabase/metabase/issues/60566), [#60517](https://github.com/metabase/metabase/issues/60517), [#60476](https://github.com/metabase/metabase/issues/60476), [#60425](https://github.com/metabase/metabase/issues/60425), [#60424](https://github.com/metabase/metabase/issues/60424), [#60333](https://github.com/metabase/metabase/issues/60333), [#60331](https://github.com/metabase/metabase/issues/60331), [#60271](https://github.com/metabase/metabase/issues/60271), [#60144](https://github.com/metabase/metabase/issues/60144), [#59083](https://github.com/metabase/metabase/issues/59083))
  - 可将仪表板筛选器添加至标题卡片或单个图表上
  - 此类筛选器仅可在同一标签页内生效

**管理**

- 允许 Metabase Cloud 客户[自定义发件人（From）邮箱地址](https://www.metabase.com/docs/v0.56/configuring-metabase/email#custom-smtp-server-on-metabase-cloud) ([#31837](https://github.com/metabase/metabase/issues/31837), [#59528](https://github.com/metabase/metabase/issues/59528), [#61115](https://github.com/metabase/metabase/issues/61115))
  - Cloud 客户现可配置自有 SMTP 服务器并实现邮件白标定制

**内容组织**

- 无需输入搜索词即可使用 `/search` 页面 [#61615](https://github.com/metabase/metabase/issues/61615)
  - 支持直接筛选特定用户创建的全部内容、特定类型的全部内容或指定日期范围内的全部内容
  - 访问 `[your Metabase url]/search` 并使用左侧筛选器即可体验

**嵌入**

- 为静态嵌入新增[内容翻译](https://www.metabase.com/docs/v0.56/embedding/translations)功能 ([#59595](https://github.com/metabase/metabase/issues/59595), [#56879](https://github.com/metabase/metabase/issues/56879), [#61039](https://github.com/metabase/metabase/issues/61039), [#61263](https://github.com/metabase/metabase/issues/61263), [#61366](https://github.com/metabase/metabase/issues/61366), [#59569](https://github.com/metabase/metabase/issues/59569), [#61025](https://github.com/metabase/metabase/issues/61025), [#60955](https://github.com/metabase/metabase/issues/60955), [#59479](https://github.com/metabase/metabase/issues/59479))
  - 支持上传词典以翻译问题名称、列值等业务内容
  - Metabase 内置界面元素此前已可通过指定区域设置实现翻译
- 新增面向嵌入场景的专属入门引导流程 ([#61452](https://github.com/metabase/metabase/issues/61452), [#61658](https://github.com/metabase/metabase/issues/61658), [#61067](https://github.com/metabase/metabase/issues/61067), [#60975](https://github.com/metabase/metabase/issues/60975))

### Embedded Analytics JS | 56.1

([#60304](https://github.com/metabase/metabase/issues/60304), [#61648](https://github.com/metabase/metabase/issues/61648), [#61617](https://github.com/metabase/metabase/issues/61617), [#61597](https://github.com/metabase/metabase/issues/61597), [#61606](https://github.com/metabase/metabase/issues/61606), [#61593](https://github.com/metabase/metabase/issues/61593), [#61590](https://github.com/metabase/metabase/issues/61590), [#61463](https://github.com/metabase/metabase/issues/61463), [#61416](https://github.com/metabase/metabase/issues/61416), [#61392](https://github.com/metabase/metabase/issues/61392), [#61375](https://github.com/metabase/metabase/issues/61375), [#61014](https://github.com/metabase/metabase/issues/61014), [#61006](https://github.com/metabase/metabase/issues/61006), [#60646](https://github.com/metabase/metabase/issues/60646), [#61330](https://github.com/metabase/metabase/issues/61330), [#61292](https://github.com/metabase/metabase/issues/61292), [#61788](https://github.com/metabase/metabase/issues/61788), [#61803](https://github.com/metabase/metabase/issues/61803))

通过 `<script>` 标签将 Metabase 仪表板更灵活地嵌入到您的应用中，相比 iframe 具备更高的定制自由度。[了解更多并立即体验](https://www.metabase.com/docs/v0.56/embedding/embedded-analytics-js)。

### 改进 | 56.1

**管理**

- 将“沙箱（Sandboxing）”重命名为“行和列级安全（Row and column security）” ([#58369](https://github.com/metabase/metabase/issues/58369))
  - 仅变更功能显示名称，现有权限配置不变
- 支持通过 JWT 进行用户组分配 ([#61221](https://github.com/metabase/metabase/issues/61221), [#61234](https://github.com/metabase/metabase/issues/61234), [#61273](https://github.com/metabase/metabase/issues/61273), [#60946](https://github.com/metabase/metabase/issues/60946))
  - 可选择用于组分配的用户属性
  - 若未定义组映射规则，则按名称匹配 Metabase 用户组并分配用户
- 为更多数据库启用[数据库路由](https://www.metabase.com/docs/latest/permissions/database-routing)功能
  - Snowflake ([#61434](https://github.com/metabase/metabase/issues/61434))
  - Redshift ([#61390](https://github.com/metabase/metabase/issues/61390))
- 升级元数据编辑界面
  - 支持预览字段格式与筛选效果
  - 提供“数据库 > Schema > 表 > 字段”的可视化层级结构
  - 提供更清晰的数据类型与类型转换功能
  - [#61206](https://github.com/metabase/metabase/issues/61206), [#61148](https://github.com/metabase/metabase/issues/61148), [#61190](https://github.com/metabase/metabase/issues/61190), [#61444](https://github.com/metabase/metabase/issues/61444), [#61272](https://github.com/metabase/metabase/issues/61272), [#61265](https://github.com/metabase/metabase/issues/61265), [#61260](https://github.com/metabase/metabase/issues/61260), [#61131](https://github.com/metabase/metabase/issues/61131), [#60974](https://github.com/metabase/metabase/issues/60974), [#60970](https://github.com/metabase/metabase/issues/60970), [#60928](https://github.com/metabase/metabase/issues/60928), [#60919](https://github.com/metabase/metabase/issues/60919), [#60851](https://github.com/metabase/metabase/issues/60851), [#60848](https://github.com/metabase/metabase/issues/60848), [#60846](https://github.com/metabase/metabase/issues/60846), [#60844](https://github.com/metabase/metabase/issues/60844), [#60840](https://github.com/metabase/metabase/issues/60840), [#60770](https://github.com/metabase/metabase/issues/60770), [#60760](https://github.com/metabase/metabase/issues/60760), [#60694](https://github.com/metabase/metabase/issues/60694), [#60626](https://github.com/metabase/metabase/issues/60626), [#59052](https://github.com/metabase/metabase/issues/59052)
- 升级管理设置界面
  - 重新组织并现代化改造管理设置
  - 将常规设置中的标签页拆分为独立页面
  - [#59812](https://github.com/metabase/metabase/issues/59812), [#59811](https://github.com/metabase/metabase/issues/59811), [#59767](https://github.com/metabase/metabase/issues/59767), [#59710](https://github.com/metabase/metabase/issues/59710), [#59702](https://github.com/metabase/metabase/issues/59702), [#59668](https://github.com/metabase/metabase/issues/59668), [#59531](https://github.com/metabase/metabase/issues/59531), [#59140](https://github.com/metabase/metabase/issues/59140), [#59072](https://github.com/metabase/metabase/issues/59072), [#58755](https://github.com/metabase/metabase/issues/58755), [#58750](https://github.com/metabase/metabase/issues/58750), [#58749](https://github.com/metabase/metabase/issues/58749), [#58688](https://github.com/metabase/metabase/issues/58688), [#58670](https://github.com/metabase/metabase/issues/58670), [#58547](https://github.com/metabase/metabase/issues/58547), [#57827](https://github.com/metabase/metabase/issues/57827), [#57716](https://github.com/metabase/metabase/issues/57716)
- 在导航侧栏提供统一的数据添加入口（支持数据库、电子表格、CSV 等） ([#60330](https://github.com/metabase/metabase/issues/60330), [#60759](https://github.com/metabase/metabase/issues/60759), [#58785](https://github.com/metabase/metabase/issues/58785), [#58408](https://github.com/metabase/metabase/issues/58408))
- 优化管理设置中的升级流程与付费功能引导 ([#59464](https://github.com/metabase/metabase/issues/59464), [#61007](https://github.com/metabase/metabase/issues/61007), [#60332](https://github.com/metabase/metabase/issues/60332), [#60044](https://github.com/metabase/metabase/issues/60044))
- 为缺少许可证令牌的场景新增横幅提示 ([#59030](https://github.com/metabase/metabase/issues/59030))
- SSO 登录时不再清除手动创建的用户属性 ([#21682](https://github.com/metabase/metabase/issues/21682))

**仪表板**

- 更新仪表板参数的视觉外观 ([#60746](https://github.com/metabase/metabase/issues/60746))
- 仪表板加载期间显示卡片骨架屏 ([#60564](https://github.com/metabase/metabase/issues/60564), [#60998](https://github.com/metabase/metabase/issues/60998))
- 优化全屏深色模式下仪表板图表的视觉表现 ([#59956](https://github.com/metabase/metabase/issues/59956))
- 删除包含已保存至仪表板问题的标签页时，新增确认弹窗 ([#59435](https://github.com/metabase/metabase/issues/59435))

**可视化**

- 支持表格单元格多选 ([#59823](https://github.com/metabase/metabase/issues/59823))
- 修复表格可视化中 ID 列的列宽问题 ([#59505](https://github.com/metabase/metabase/issues/59505))
- 仅在启用行或列总计时才为透视表可视化执行子查询 ([#57999](https://github.com/metabase/metabase/issues/57999))
- 修复在 Visualizer 中打开的图表的附加工具提示列显示问题 ([#58519](https://github.com/metabase/metabase/issues/58519))
- 提升透视表性能 ([#61384](https://github.com/metabase/metabase/issues/61384), [#60722](https://github.com/metabase/metabase/issues/61384))

**查询**

- 列选择器改进 ([#60442](https://github.com/metabase/metabase/issues/60442))
  - 支持搜索自定义表达式
  - 支持按表名搜索字段名称
- 仅在非 Mac 设备上将 `Ctrl+F` 绑定至搜索功能 ([#60429](https://github.com/metabase/metabase/issues/60429))
- 为 MongoDB 启用常量自定义表达式 ([#60107](https://github.com/metabase/metabase/issues/60107))
- 输入框处于聚焦状态时不再阻止 `Cmd+Enter` 快捷键生效 ([#58630](https://github.com/metabase/metabase/issues/58630))
- 支持处理包含多个外键的隐式连接 ([#58551](https://github.com/metabase/metabase/issues/58551))
- 为布尔值提供下钻选项与 X-ray 分析 ([#61202](https://github.com/metabase/metabase/issues/61202))

<details>
<summary>查看更多……</summary>

**其他**

- [发布阻断] 回退 56 Beta 版中关于连接自定义列的变更 ([#61827](https://github.com/metabase/metabase/issues/61827))
- 为事件图标链接添加蓝点提示标识 ([#59605](https://github.com/metabase/metabase/issues/59605))
- 简化模型与指标筛选器 ([#58382](https://github.com/metabase/metabase/issues/58382))
- 在主导航栏中将“浏览数据库”移至“浏览模型”上方 ([#58405](https://github.com/metabase/metabase/issues/58405))
- 更新“仅发送此告警一次”选项的文案 ([#60194](https://github.com/metabase/metabase/issues/60194))
- 在日志级别自定义设置中将“Duration”文案改为“Reset to defaults after” ([#61183](https://github.com/metabase/metabase/issues/61183))
- fix：简化沙箱权限管理 ([#61542](https://github.com/metabase/metabase/issues/61542))
- 允许 `/api/field/{id}/search/{id2}` 端点接受空值 ([#61497](https://github.com/metabase/metabase/issues/61497))
- 移除发布/更新渠道选择项 ([#61369](https://github.com/metabase/metabase/issues/61369))
- feat：新增用于排查权限问题的调试 API ([#59583](https://github.com/metabase/metabase/issues/59583))
- 在 JWT 和 SAML 登录中遵循 `is_active` 状态 ([#58582](https://github.com/metabase/metabase/issues/58582))
- 更新界面翻译（2025-07-22） ([#61314](https://github.com/metabase/metabase/issues/61314))
- 更新界面翻译（2025-05-28） ([#58558](https://github.com/metabase/metabase/issues/58558))

**界面调整**

- 修复嵌入管理设置中的升级按钮与身份验证链接 ([#61802](https://github.com/metabase/metabase/issues/61802))
- 清理嵌入配置流程预览中的堆叠卡片背景 ([#61782](https://github.com/metabase/metabase/issues/61782))
- 优化 Embedding SDK 设置页面的界面设计 ([#61653](https://github.com/metabase/metabase/issues/61653))
- 精简应用筛选器的轻提示（Toast）文案 ([#60748](https://github.com/metabase/metabase/issues/60748))
- 修正信息图标的排版位置 ([#60747](https://github.com/metabase/metabase/issues/60747))
- 重新设计数据库连接字符串切换控件界面 ([#60520](https://github.com/metabase/metabase/issues/60520))
- 在初始化流程中改用新组件替代旧版数据库选择器 ([#60511](https://github.com/metabase/metabase/issues/60511))
- 调整仪表板标签页样式，使底部边框撑满整行宽度 ([#60470](https://github.com/metabase/metabase/issues/60470))
- 完成 VIZ-1235：更新顶部导航筛选器外观 ([#60197](https://github.com/metabase/metabase/issues/60197))
- 修复按钮焦点样式问题 ([#60174](https://github.com/metabase/metabase/issues/60174))
- 修复初始化页面首选语言步骤的无障碍访问问题 ([#60183](https://github.com/metabase/metabase/issues/60183))
- 重构“浏览数据库”页面 ([#60157](https://github.com/metabase/metabase/issues/60157))
- 调整 `InputBlurChange` 样式以与先前实现保持一致 ([#59799](https://github.com/metabase/metabase/issues/59799))
- 全新应用仪表板筛选器界面 ([#59670](https://github.com/metabase/metabase/issues/59670))
- VIZ-1099 / VIZ-1107：优化仪表板视觉观感——M2 卡片标题与标签页样式 ([#59659](https://github.com/metabase/metabase/issues/59659))
- 修正标题（Heading）可视化组件的内边距 ([#59555](https://github.com/metabase/metabase/issues/59555))
- 通过多项细节打磨提升仪表板视觉观感 ([#59267](https://github.com/metabase/metabase/issues/59267))
- 优化下载弹窗的界面细节 ([#58844](https://github.com/metabase/metabase/issues/58844))
- 优化表格组件的空状态界面 ([#58325](https://github.com/metabase/metabase/issues/58325))

**Metabot**

*目前处于内测阶段。访问[此页面](https://www.metabase.com/features/metabase-ai)报名试用。*

- 为指标、报表及表详情新增数据加载选项 ([#58542](https://github.com/metabase/metabase/issues/58542))
- [Metabot] 设置项热修复 ([#60071](https://github.com/metabase/metabase/issues/60071))
- 更新 Metabot 设置以适配新版导航栏 ([#59440](https://github.com/metabase/metabase/issues/59440))

</details>

### 错误修复 | 56.1

**管理**

- 修复离线隔离（Airgapped）Metabase 令牌到期提示显示“Trial”而非“Airgapping”的问题 ([#59362](https://github.com/metabase/metabase/issues/59362))
- 修复仅填写名字（First Name）的用户未出现在使用情况分析中的问题 ([#58222](https://github.com/metabase/metabase/issues/58222))
- 修复管理面板更新计数器无论落后多少个版本都始终显示为 1 的问题 ([#30114](https://github.com/metabase/metabase/issues/30114))
- 同步：修复未能区分来自数据库的元数据与用户手动设置元数据的问题 ([#12574](https://github.com/metabase/metabase/issues/12574))
- 修复原生查询功能忽略 `required` 等模板标签属性的问题 ([#38263](https://github.com/metabase/metabase/issues/38263))

**数据库**

- 修复升级至 v0.55.1 后 ClickHouse 查询无法正常工作的问题 ([#59166](https://github.com/metabase/metabase/issues/59166))
- 修复无法在“管理 > 表元数据”中重命名 BigQuery `STRUCT` 类型字段的问题 ([#55563](https://github.com/metabase/metabase/issues/55563))
- 修复在 SparkSQL 中查询数组（array）类型列失败的问题 ([#61588](https://github.com/metabase/metabase/issues/61588))

**内容组织**

- 修复集合批量操作组件的视觉退化问题 ([#61517](https://github.com/metabase/metabase/issues/61517))
- 修复当路径中存在受限集合时，普通用户无法删除子集合的问题 ([#59652](https://github.com/metabase/metabase/issues/59652))
- 修复未输入搜索词时 `/search` 页面报错的问题 ([#60944](https://github.com/metabase/metabase/issues/60944))

**报表**

- 修复 Slack 和邮件告警未正确渲染货币符号的问题 ([#57468](https://github.com/metabase/metabase/issues/57468))
- 修复从 1.54 升级至 1.55 后邮件发送报“Error sending to channel channel/email, java.lang.ArithmeticException: Divide by zero”的问题 ([#60428](https://github.com/metabase/metabase/issues/60428))

**仪表板**

- 修复无法在仪表板上合并单系列图表与分组图表的问题 ([#61133](https://github.com/metabase/metabase/issues/61133))
- 修复缺少平均查询耗时的慢加载仪表板卡片显示耗时为 0 的问题 ([#60988](https://github.com/metabase/metabase/issues/60988))
- 修复仪表板订阅侧栏中筛选器顺序与仪表板不一致的问题 ([#60365](https://github.com/metabase/metabase/issues/60365))
- 修复移除仪表板卡片标题后无法点击跳转至来源问题的问题 ([#58414](https://github.com/metabase/metabase/issues/58414))
- 修复从另一个问题重新开始时 Visualizer 返回栈错乱的问题 ([#57897](https://github.com/metabase/metabase/issues/57897))
- 修复仪表板参数选择在外键上使用错误样式的问题 ([#53275](https://github.com/metabase/metabase/issues/53275))
- 修复将仪表板筛选器关联至多个仪表板卡片后，以分组用户身份查看时下拉筛选器显示实体键而非实体名称的问题 ([#47951](https://github.com/metabase/metabase/issues/47951))
- 修复编辑筛选器时“设为默认”按钮有时会显示但点击无效的问题 ([#58867](https://github.com/metabase/metabase/issues/58867))
- 修复无搜索结果时参数目标列表消失的问题 ([#60987](https://github.com/metabase/metabase/issues/60987))
- 修复仪表板目标列弹窗空状态交互体验不佳的问题 ([#46767](https://github.com/metabase/metabase/issues/46767))
- 修复由 X-ray 创建的仪表板中的地图出现“HTTP ERROR 400 Ambiguous URI empty”错误的问题 ([#59984](https://github.com/metabase/metabase/issues/59984))

**查询**

- 修复同一张表自连接的模型中列名同时反映到两个列上的问题 ([#32499](https://github.com/metabase/metabase/issues/32499))
- 修复在表达式编辑器中允许错误引用聚合自身的问题 ([#61010](https://github.com/metabase/metabase/issues/61010))
- 修复启用外键值重映射时生成无效 SQL 的问题 ([#60587](https://github.com/metabase/metabase/issues/60587))
- 修复驱动返回的初始元数据列数与 MLv2 预期列数不匹配的问题 ([#60444](https://github.com/metabase/metabase/issues/60444))
- 修复问题中下钻弹窗打开极慢并导致标签页卡死的问题 ([#60284](https://github.com/metabase/metabase/issues/60284))
- 修复对嵌套连接问题执行透视表分组时报“column not found”错误的问题 ([#59918](https://github.com/metabase/metabase/issues/59918))
- 修复主数据源非原始表时通过关联数据源执行隐式连接失效的问题 ([#59695](https://github.com/metabase/metabase/issues/59695))
- 修复无法连接列名与已映射数据库字段不一致的原生模型（连接条件之外）的问题 ([#58829](https://github.com/metabase/metabase/issues/58829))
- 修复在元数据中同时配置了列别名和已映射数据库列的原生模型在执行连接时报错的问题 ([#58314](https://github.com/metabase/metabase/issues/58314))
- 修复包含多次连接同一张表的模型在编辑模型元数据时失败的问题 ([#57359](https://github.com/metabase/metabase/issues/57359))
- 修复保存带自定义标题的问题时会短暂闪烁显示默认标题的问题 ([#55631](https://github.com/metabase/metabase/issues/55631))
- 修复表头下钻未对 `type/SerializedJSON` 列显示筛选选项的问题 ([#55141](https://github.com/metabase/metabase/issues/55141))
- 修复对 SQL 模型执行聚合时出现“ERROR: column source.source does not exist”错误的问题 ([#52465](https://github.com/metabase/metabase/issues/52465))
- 修复查询含嵌套（JSON）字段的表的所有字段时，界面显示全部字段但实际仅返回非嵌套字段的问题 ([#47146](https://github.com/metabase/metabase/issues/47146))
- 修复在自连接表模型中添加或移除单个列时误添加或移除全部列的问题 ([#46756](https://github.com/metabase/metabase/issues/46756))
- 修复模型错误显示来自多次连接表的列的问题 ([#40635](https://github.com/metabase/metabase/issues/40635))
- 修复指定为数量（quantity）类型的模型文本列筛选器失效的问题 ([#39855](https://github.com/metabase/metabase/issues/39855))
- 修复从含自定义列的模型获取筛选器值时报错并出现前端显示异常的问题 ([#35840](https://github.com/metabase/metabase/issues/35840))
- 修复使用带连接的问题作为数据源时列重复显示两次的问题 ([#34743](https://github.com/metabase/metabase/issues/34743))
- 修复模型字段配置自定义值重映射后查询失败的问题 ([#23449](https://github.com/metabase/metabase/issues/23449))
- 修复查询构建器生成的 SQL 在最外层 `WHERE` 子句中引用错误列的问题 ([#56416](https://github.com/metabase/metabase/issues/56416))
- 修复关联表存在同名列时编辑模型定义导致列名错误的问题 ([#54920](https://github.com/metabase/metabase/issues/54920))
- 修复当值中包含逗号时下拉框会添加两个值而非一个值的问题 ([#54205](https://github.com/metabase/metabase/issues/54205))
- 修复多层嵌套连接查询中的连接别名去重导致生成错误原生查询的问题 ([#51856](https://github.com/metabase/metabase/issues/51856))
- 修复连接包含相同隐式连接分组字段的已保存问题时报错的问题 ([#48754](https://github.com/metabase/metabase/issues/48754))
- 修复添加或移除去重计数汇总后汇总计算结果发生变化的问题 ([#48752](https://github.com/metabase/metabase/issues/48752))
- 修复在问题查询构建器中连接两个模型时因缺少列而失败的问题 ([#47988](https://github.com/metabase/metabase/issues/47988))
- 修复在模型元数据中取消勾选映射到同一数据库列的字段时，一次误移除多个列的问题 ([#44767](https://github.com/metabase/metabase/issues/44767))
- 问题构建器：修复聚合中的自定义表达式不能与被聚合列同名的问题 ([#44567](https://github.com/metabase/metabase/issues/44567))
- 修复应用筛选器后更改直方图分箱大小时，分箱值筛选器未同步更新的问题 ([#42942](https://github.com/metabase/metabase/issues/42942))
- 修复基于自定义列分组提取日期无法正常工作的问题 ([#40061](https://github.com/metabase/metabase/issues/40061))
- 修复多个模型字段映射到同一数据库字段时引发异常错误的问题 ([#36161](https://github.com/metabase/metabase/issues/36161))
- 修复查询处理器混淆嵌套显式连接与外层隐式连接的问题 ([#33972](https://github.com/metabase/metabase/issues/33972))
- 修复聚合引用的字段已从数据库移除后，无法更改或删除“Unknown field”的问题 ([#33835](https://github.com/metabase/metabase/issues/33835))
- 修复不同数据源的列共享相同字段 ID 时查询返回错误元数据的问题 ([#25113](https://github.com/metabase/metabase/issues/25113))
- 修复删除列时未同步删除关联列标题的问题 ([#12679](https://github.com/metabase/metabase/issues/12679))
- 修复在柱状图可视化中尝试放大时出现无效查询错误的问题 ([#42817](https://github.com/metabase/metabase/issues/42817))

<details>
<summary>查看更多……</summary>

**其他**

- 修复未在数据库连接上始终设置角色的问题 ([#61563](https://github.com/metabase/metabase/issues/61563))
- 修复分享菜单中的“公开链接”菜单项尺寸过大的问题 ([#61518](https://github.com/metabase/metabase/issues/61518))
- 修复集合批量操作组件的视觉退化问题 ([#61517](https://github.com/metabase/metabase/issues/61517))
- 修复 Embedding SDK 仪表板无法正常工作的问题 ([#61611](https://github.com/metabase/metabase/issues/61611))
- 修复按钮悬停状态不一致的问题 ([#61322](https://github.com/metabase/metabase/issues/61322))
- 修复升级 Mantine 后部分组件标签错误居中的问题 ([#60983](https://github.com/metabase/metabase/issues/60983))
- 修复菜单悬停状态异常的问题 ([#60584](https://github.com/metabase/metabase/issues/60584))
- 修复设置字段格式会清除类型强制转换策略的问题 ([#60483](https://github.com/metabase/metabase/issues/60483))
- 修复仪表板没有筛选器时顶部内边距过小的问题 ([#60285](https://github.com/metabase/metabase/issues/60285))
- 修复内部 Slack 设置链接 URL 过时的问题 ([#60015](https://github.com/metabase/metabase/issues/60015))
- 修复从底层查询移除笛卡尔图表维度导致崩溃的问题 ([#59671](https://github.com/metabase/metabase/issues/59671))
- 修复同步时 `jsonb` 列的 `:visibility-type` 被覆盖的问题 ([#59123](https://github.com/metabase/metabase/issues/59123))
- 修复实例仅有一名用户时仍显示“其他用户的个人集合”的问题 ([#58420](https://github.com/metabase/metabase/issues/58420))
- 修复编辑元数据时重复获取字段值并触发过多接口请求的问题 ([#57284](https://github.com/metabase/metabase/issues/57284))
- 修复点击更新徽章时图标异常旋转的问题 ([#59987](https://github.com/metabase/metabase/issues/59987))
- 修复 `lib.aggregation/aggregation-column` 可能在表达式而非内部引用上调用 `find-matching-column` 的问题 ([#48567](https://github.com/metabase/metabase/issues/48567))
- 修复元数据错误丢失 `unique-name-fn`（`lib/metadata` 需要传递选项）的问题 ([#59665](https://github.com/metabase/metabase/issues/59665))
- 修复 `remove-inactive-field-refs` 中间件耗时过慢的问题 ([#61281](https://github.com/metabase/metabase/issues/61281))
- [refs] 修复引用 `active: false` 列时报“Column does not exist”错误的问题 ([#60498](https://github.com/metabase/metabase/issues/60498))
- 修复使用连接时 MLv2 元数据计算返回重复列的问题 ([#59664](https://github.com/metabase/metabase/issues/59664))
- 修复选择特定数据源后笔记本编辑器无法使用的问题 ([#46406](https://github.com/metabase/metabase/issues/46406))
- 修复从 V0.49 升级至 V0.50 后问题报错的问题 ([#45403](https://github.com/metabase/metabase/issues/45403))
- 修复 pMBQL Schema 未禁止在 `:expressions` 列表中使用 `count()`、`sum()` 等聚合函数的问题 ([#41344](https://github.com/metabase/metabase/issues/41344))

</details>
