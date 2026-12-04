# Metabase 53.x

- [官方更新日志](https://www.metabase.com/changelog/53)
- [版本支持周期](https://www.metabase.com/version-support)
- 首发日期：`2025-02-07`｜停止支持（EOL）：已停止支持（EOL，官方版本支持周期表不再列出具体 EOL 日期）
- 整合版本（共 18 个，按版本号降序排列）：`53.18`、`53.17`、`53.16`、`53.15`、`53.14`、`53.13`、`53.12`、`53.11`、`53.10`、`53.9`、`53.8`、`53.7`、`53.6`、`53.5`、`53.4`、`53.3`、`53.2`、`53.1`

## Metabase 53.18

[官方更新日志](https://www.metabase.com/changelog/53#metabase-5318)

### 升级 | 53.18

#### Metabase 开源版 | 53.18

- Docker 镜像： [`metabase/metabase:v0.53.18.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.53.18.x/metabase.jar)

#### Metabase 商业版 | 53.18

- Docker 镜像： [`metabase/metabase-enterprise:v1.53.18.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.53.18.x/metabase.jar)

### 改进 | 53.18

- 新增设置项，支持禁用复用仪表板最近使用的参数 ([#59293](https://github.com/metabase/metabase/issues/59293))
- 当表的数据查看（view-data）权限设为阻止（blocked）时，将创建查询（create-queries）和下载结果（download-results）权限同步设为禁止（no） ([#58597](https://github.com/metabase/metabase/issues/58597))
- 基于已隐藏卡片运行即席问题时显示更清晰的错误信息 ([#60064](https://github.com/metabase/metabase/issues/60064))
- 从 /api/collection/graph 端点中排除已归档的集合 ([#59065](https://github.com/metabase/metabase/issues/59065))
- 在 Ace 编辑器中同时支持按 \r 和 \r\n 拆分行 ([#60341](https://github.com/metabase/metabase/issues/60341))
- 将 ring-jetty 升级至 1.14.1 ([#57139](https://github.com/metabase/metabase/issues/57139))
- 导出时格式化日期时间改用动态变量获取区域设置（locale） ([#60079](https://github.com/metabase/metabase/issues/60079))

### 错误修复 | 53.18

**管理**

- 修复对表设置阻止权限可能导致未使用该表的嵌套问题（笔记本编辑器）错误应用查询权限的问题 ([#61051](https://github.com/metabase/metabase/issues/61051))
- 修复阻止（Block）权限导致多阶段查询无法作为下游问题数据源的问题 ([#60867](https://github.com/metabase/metabase/issues/60867))
- 修复回收站集合未遵循用户所选语言的问题 ([#59260](https://github.com/metabase/metabase/issues/59260))

**数据库**

- 修复 PostgreSQL 下载大型 CSV 时发生内存溢出（OOM）的问题 ([#60733](https://github.com/metabase/metabase/issues/60733))

**嵌入**

- 修复静态嵌入弹窗出现水平滚动条的问题 ([#54410](https://github.com/metabase/metabase/issues/54410))

**查询**

- 修复表格单元格上的“按此筛选……”弹窗默认选中错误筛选器的问题 ([#58247](https://github.com/metabase/metabase/issues/58247))
- 修复出现“Error normalizing query: Error creating query from legacy query: null”错误的问题 ([#57287](https://github.com/metabase/metabase/issues/57287))
- 修复基于含变量的 SQL 问题创建模型后未弹出错误提示的问题 ([#56913](https://github.com/metabase/metabase/issues/56913))
- 修复缺少禁用保存仪表板最近使用参数值选项的问题 ([#48055](https://github.com/metabase/metabase/issues/48055))
- 修复在 X-ray 中对日期字段继续执行 X-ray 探索失败的问题 ([#47196](https://github.com/metabase/metabase/issues/47196))
- 修复基于 SQL 问题的模型在多层聚合下筛选失败的问题 ([#48771](https://github.com/metabase/metabase/issues/48771))
- 修复与 order-by 或 effective-type 相关的异常行为 ([#30712](https://github.com/metabase/metabase/issues/30712))
- 修复自定义表达式混用数值函数与字符串函数时可能导致查询失败的问题 ([#12938](https://github.com/metabase/metabase/issues/12938))

## Metabase 53.17

[官方更新日志](https://www.metabase.com/changelog/53#metabase-5317)

### 升级 | 53.17

#### Metabase 开源版

- Docker 镜像： [`metabase/metabase:v0.53.17.x`](https://hub.docker.com/r/metabase/metabase/tags)
- JAR 下载：[https://downloads.metabase.com/v0.53.17.x/metabase.jar](https://downloads.metabase.com/v0.53.17.x/metabase.jar)

#### Metabase 商业版 | 53.17

- Docker 镜像： [`metabase/metabase-enterprise:v1.53.17.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- JAR 下载：[https://downloads.metabase.com/enterprise/v1.53.17.x/metabase.jar](https://downloads.metabase.com/enterprise/v1.53.17.x/metabase.jar)

### 改进 | 53.17

**嵌入**

- EMB-405：使问题相关测试通过 ([#58277](https://github.com/metabase/metabase/issues/58277))
- 在多个 Runner 中运行测试以覆盖全部问题测试 ([#58092](https://github.com/metabase/metabase/issues/58092))
- 修正共享和订阅菜单中的文本 ([#58089](https://github.com/metabase/metabase/issues/58089))

**其他**

- docs(sdk)：将 SDK 版本更新至 0.53.18 ([#58482](https://github.com/metabase/metabase/issues/58482))
- 添加 BigQuery User-Agent ([#58410](https://github.com/metabase/metabase/issues/58410))
- fix：拆分 Snyk 扫描任务 ([#58290](https://github.com/metabase/metabase/issues/58290))
- 改进 Snowplow 端到端测试辅助工具以降低测试不稳定性 ([#57750](https://github.com/metabase/metabase/issues/57750))

### 错误修复 | 53.17

**嵌入**

- [SDK] 修复在特定配置下工具提示因 renderToString 崩溃的问题 ([#58393](https://github.com/metabase/metabase/issues/58393))
- 修复嵌入页面冗余显示“still waiting…”等待提示的问题（现已移除） ([#57869](https://github.com/metabase/metabase/issues/57869))
- 修复在严格模式下，Embedding SDK 中的问题加载期间短暂显示错误的问题 ([#57706](https://github.com/metabase/metabase/issues/57706))

**内容组织**

- 修复搜索范围包含表时搜索栏耗时过长的问题 ([#58192](https://github.com/metabase/metabase/issues/58192))

**报表**

- 修复透视表包含超过 2 个行分组时下载结果错乱的问题 ([#58340](https://github.com/metabase/metabase/issues/58340))

## Metabase 53.16

[官方更新日志](https://www.metabase.com/changelog/53#metabase-5316)

### 升级 | 53.16

#### Metabase 开源版 | 53.16

- Docker 镜像： [`metabase/metabase:v0.53.16.x`](https://hub.docker.com/r/metabase/metabase/tags)
- JAR 下载：[https://downloads.metabase.com/v0.53.16.x/metabase.jar](https://downloads.metabase.com/v0.53.16.x/metabase.jar)

#### Metabase 商业版 | 53.16

- Docker 镜像： [`metabase/metabase-enterprise:v1.53.16.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- JAR 下载：[https://downloads.metabase.com/enterprise/v1.53.16.x/metabase.jar](https://downloads.metabase.com/enterprise/v1.53.16.x/metabase.jar)

### 错误修复 | 53.16

**查询**

- 修复透视表中无法隐藏不匹配筛选条件行的问题 ([#57054](https://github.com/metabase/metabase/issues/57054))

## Metabase 53.15

[官方更新日志](https://www.metabase.com/changelog/53#metabase-5315)

### 升级 | 53.15

#### Metabase 开源版 | 53.15

- Docker 镜像： [`metabase/metabase:v0.53.15.x`](https://hub.docker.com/r/metabase/metabase/tags)
- JAR 下载：[https://downloads.metabase.com/v0.53.15.x/metabase.jar](https://downloads.metabase.com/v0.53.15.x/metabase.jar)

#### Metabase 商业版 | 53.15

- Docker 镜像： [`metabase/metabase-enterprise:v1.53.15.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- JAR 下载：[https://downloads.metabase.com/enterprise/v1.53.15.x/metabase.jar](https://downloads.metabase.com/enterprise/v1.53.15.x/metabase.jar)

### 改进 | 53.15

- 修复嵌入功能中的多处翻译问题 ([#57787](https://github.com/metabase/metabase/issues/57787), [#57693](https://github.com/metabase/metabase/issues/57693), [#57534](https://github.com/metabase/metabase/issues/57534))
- [v53] 在仪表板和问题中改用专用端点进行字段重映射 ([#57842](https://github.com/metabase/metabase/issues/57842))
- 移除 Snowflake 快速同步 ([#57858](https://github.com/metabase/metabase/issues/57858))
- 支持在 bigint 主键上建立索引 ([#57661](https://github.com/metabase/metabase/issues/57661))

### 错误修复 | 53.15

- [SDK] 修复更新集合的实体 ID 导致 InteractiveQuestion 和 CollectionBrowser 崩溃的问题 ([#57438](https://github.com/metabase/metabase/issues/57438))

## Metabase 53.14

[官方更新日志](https://www.metabase.com/changelog/53#metabase-5314)

### 升级 | 53.14

#### Metabase 开源版 | 53.14

Docker 镜像：[`metabase/metabase:v0.53.14.x`](https://hub.docker.com/r/metabase/metabase/tags) JAR 下载：[https://downloads.metabase.com/v0.53.14.x/metabase.jar](https://downloads.metabase.com/v0.53.14.x/metabase.jar)

#### Metabase 商业版 | 53.14

Docker 镜像：[`metabase/metabase-enterprise:v1.53.14.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags) JAR 下载：[https://downloads.metabase.com/enterprise/v1.53.14.x/metabase.jar](https://downloads.metabase.com/enterprise/v1.53.14.x/metabase.jar)

### 改进 | 53.14

**嵌入**

- fix(sdk)：手动修复模块级 ttag 调用导致翻译失效的问题 (#57391)
- feat(sdk)：为交互式问题自动设置合理的默认展示类型 (#56667)

**其他**

- [serdes] 打破序列化/反序列化中的死循环 (#57482)
- 若现有索引表版本过旧，则在启动时立即重建索引 (#57159)
- 从搜索索引中删除与已删除记录对应的索引行 (#57086)
- feat：新增用于监控 Quartz 任务状态的 Prometheus 指标 (#56994)

### 错误修复 | 53.14

**嵌入**

- [SDK] 修复使用自定义 GeoJSON 文件的地图因域名错误而加载失败的问题 (#57439)
- 修复用户在交互式问题构建器中无法访问表的问题 (#57413)

## Metabase 53.13

[官方更新日志](https://www.metabase.com/changelog/53#metabase-5313)

### 升级 | 53.13

#### Metabase 开源版 | 53.13

- Docker 镜像： [`metabase/metabase:v0.53.13.x`](https://hub.docker.com/r/metabase/metabase/tags)
- JAR 下载：[https://downloads.metabase.com/v0.53.13.x/metabase.jar](https://downloads.metabase.com/v0.53.13.x/metabase.jar)

#### Metabase 商业版 | 53.13

- Docker 镜像： [`metabase/metabase-enterprise:v1.53.13.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- JAR 下载：[https://downloads.metabase.com/enterprise/v1.53.13.x/metabase.jar](https://downloads.metabase.com/enterprise/v1.53.13.x/metabase.jar)

### 改进 | 53.13

- fix：更新 report_card 时改用共享锁 ([#57040](https://github.com/metabase/metabase/issues/57040))
- 增强超时异常检测的健壮性 ([#56737](https://github.com/metabase/metabase/issues/56737))
- fix：避免持续占用数据库连接以防止死锁 ([#56524](https://github.com/metabase/metabase/issues/56524))
- fix：改进数据库状态指标 ([#56469](https://github.com/metabase/metabase/issues/56469))

### 错误修复 | 53.13

**管理**

- 修复修改已建立的 Snowflake RSA 连接设置时被强制要求重新上传私钥文件的问题 ([#56055](https://github.com/metabase/metabase/issues/56055))

**数据库**

- 修复 Snowflake RSA 连接无法配合主机名（Hostname）设置使用的问题 ([#53749](https://github.com/metabase/metabase/issues/53749))

**嵌入**

- [SDK] 修复点击截断图表图例中的“还有 X 项”时触发 tether 错误的问题 ([#57131](https://github.com/metabase/metabase/issues/57131))
- 修复 Embedding SDK 中的 Metabot 获取问题失败后加载指示器无法消失的问题 ([#57123](https://github.com/metabase/metabase/issues/57123))
- [SDK] 修复在静态问题中使用实体 ID 时画面闪烁数帧的问题 ([#57059](https://github.com/metabase/metabase/issues/57059))
- [SDK] 修复深色主题应用中桑基图的白色文字描边无法移除或按主题定制的问题 ([#56872](https://github.com/metabase/metabase/issues/56872))

**其他**

- 修复数据库包含超过 65,535 张表时同步失败的问题 ([#56803](https://github.com/metabase/metabase/issues/56803))

## Metabase 53.12

[官方更新日志](https://www.metabase.com/changelog/53#metabase-5312)

### 升级 | 53.12

#### Metabase 开源版 | 53.12

- Docker 镜像： [`metabase/metabase:v0.53.12.x`](https://hub.docker.com/r/metabase/metabase/tags)
- JAR 下载：[https://downloads.metabase.com/v0.53.12.x/metabase.jar](https://downloads.metabase.com/v0.53.12.x/metabase.jar)

#### Metabase 商业版 | 53.12

- Docker 镜像： [`metabase/metabase-enterprise:v1.53.12.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- JAR 下载：[https://downloads.metabase.com/enterprise/v1.53.12.x/metabase.jar](https://downloads.metabase.com/enterprise/v1.53.12.x/metabase.jar)

### 改进 | 53.12

**管理**

- 改进无法映射 base_type 时的日志记录 ([#56447](https://github.com/metabase/metabase/issues/56447))

### 错误修复 | 53.12

**元数据**

- 修复同步包含超过 65,535 张表的数据库时 X-ray 候选表选择崩溃的问题 ([#56693](https://github.com/metabase/metabase/issues/56693))

**嵌入**

- [SDK] 修复未设置 `locale` 时 SDK 默认使用英文而非实例语言的问题 ([#55116](https://github.com/metabase/metabase/issues/55116))

**可视化**

- 修复按月时间序列图表中柱条重叠的问题 ([#56424](https://github.com/metabase/metabase/issues/56424))

**其他**

- 修复 Quartz 定时任务进入 `ERROR` 状态后再也不会运行的问题 ([#55723](https://github.com/metabase/metabase/issues/55723))

## Metabase 53.11

[官方更新日志](https://www.metabase.com/changelog/53#metabase-5311)

### 升级 | 53.11

#### Metabase 开源版 | 53.11

- Docker 镜像： [`metabase/metabase:v0.53.11.x`](https://hub.docker.com/r/metabase/metabase/tags)
- JAR 下载：[https://downloads.metabase.com/v0.53.11.x/metabase.jar](https://downloads.metabase.com/v0.53.11.x/metabase.jar)

#### Metabase 商业版 | 53.11

- Docker 镜像： [`metabase/metabase-enterprise:v1.53.11.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- JAR 下载：[https://downloads.metabase.com/enterprise/v1.53.11.x/metabase.jar](https://downloads.metabase.com/enterprise/v1.53.11.x/metabase.jar)

### 改进 | 53.11

- fix(sdk)：修复每次重新渲染都重复调用 dataset 端点的问题 ([#56100](https://github.com/metabase/metabase/issues/56100))
- 新增停顿（hiccup）与内存分配速率 Prometheus 指标 ([#56345](https://github.com/metabase/metabase/issues/56345))
- 在搜索 API 中新增 include_metadata 参数 ([#56397](https://github.com/metabase/metabase/issues/56397))
- 同步期间不再唤醒 Snowflake 仓库以降低额外费用 ([#56337](https://github.com/metabase/metabase/issues/56337))
- feat：使集群锁机制可复用 ([#56310](https://github.com/metabase/metabase/issues/56310))
- 预防性内存溢出（OOM）优化：分批执行索引更新并改进索引同步日志 ([#55866](https://github.com/metabase/metabase/issues/55866))

### 错误修复 | 53.11

- 修复 CSV 导出中小计与总计错误地将平均值、去重计数按求和聚合的问题 ([#54496](https://github.com/metabase/metabase/issues/54496))
- 修复聚合列名称包含特殊字符时透视表总计结果错误的问题 ([#55415](https://github.com/metabase/metabase/issues/55415))

## Metabase 53.10

[官方更新日志](https://www.metabase.com/changelog/53#metabase-5310)

### 升级 | 53.10

#### Metabase 开源版 | 53.10

- Docker 镜像： [`metabase/metabase:v0.53.10.x`](https://hub.docker.com/r/metabase/metabase/tags)
- JAR 下载：[https://downloads.metabase.com/v0.53.10.x/metabase.jar](https://downloads.metabase.com/v0.53.10.x/metabase.jar)

#### Metabase 商业版 | 53.10

- Docker 镜像： [`metabase/metabase-enterprise:v1.53.10.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- JAR 下载：[https://downloads.metabase.com/enterprise/v1.53.10.x/metabase.jar](https://downloads.metabase.com/enterprise/v1.53.10.x/metabase.jar)

### 改进 | 53.10

- 支持通过环境变量配置 API 密钥 ([#55756](https://github.com/metabase/metabase/issues/55756))
- 将 SAML 颁发者身份（issuer identity）设为必填项 ([#56154](https://github.com/metabase/metabase/issues/56154))
- 为仪表板组件新增 `questionProps` 属性 ([#55993](https://github.com/metabase/metabase/issues/55993))

### 错误修复 | 53.10

**管理**

- 修复配置文件中保留 api-keys 条目会导致 Metabase 无法启动的问题 ([#56042](https://github.com/metabase/metabase/issues/56042))
- 修复对字段使用转换为 Unix 秒数操作时报错的问题 ([#53202](https://github.com/metabase/metabase/issues/53202))

**数据库**

- 修复 Metabase Cloud 中 SSH 登录已成功但 SSH 隧道仍报错“The connection attempt failed.”的问题 ([#56266](https://github.com/metabase/metabase/issues/56266))
- 修复重复请求仪表板卡片查询 API 导致数据库连接耗尽的问题 ([#56223](https://github.com/metabase/metabase/issues/56223))
- 修复启用 MB_SEARCH_ENGINE=appdb 时 PostgreSQL 锁争用导致 Metabase 停机的问题 ([#56058](https://github.com/metabase/metabase/issues/56058))
- 修复无法通过 SSH 隧道连接 Snowflake 的问题 ([#55795](https://github.com/metabase/metabase/issues/55795))

**查询**

- 修复因缓存导致模型元数据更改无法持久化保存的问题 ([#55955](https://github.com/metabase/metabase/issues/55955))
- 修复无法对显示名称包含特定字符的字段使用自定义表达式的问题 ([#55128](https://github.com/metabase/metabase/issues/55128))

**可视化**

- 修复公开仪表板上的联动筛选器失效的问题 ([#56072](https://github.com/metabase/metabase/issues/56072))
- 修复加载仪表板导致浏览器标签页崩溃的问题 ([#55880](https://github.com/metabase/metabase/issues/55880))
- 修复详情（Detail）可视化类型中“将列显示为链接”功能失效的问题 ([#48915](https://github.com/metabase/metabase/issues/48915))
- 修复散点图随机将长数值误判为日期并将坐标轴刻度从线性切换为时间序列的问题 ([#30102](https://github.com/metabase/metabase/issues/30102))

**其他**

- 修复多实例部署下记录卡片 `last_used_at` 引发死锁的问题 ([#56148](https://github.com/metabase/metabase/issues/56148))
- 修复数据库陷入同步循环时原生编辑器中的数据库列表持续闪烁的问题 ([#55951](https://github.com/metabase/metabase/issues/55951))

## Metabase 53.9

[官方更新日志](https://www.metabase.com/changelog/53#metabase-539)

### 升级 | 53.9

#### Metabase 开源版 | 53.9

- Docker 镜像： [`metabase/metabase:v0.53.9.x`](https://hub.docker.com/r/metabase/metabase/tags)
- JAR 下载：[https://downloads.metabase.com/v0.53.9.x/metabase.jar](https://downloads.metabase.com/v0.53.9.x/metabase.jar)

#### Metabase 商业版 | 53.9

- Docker 镜像： [`metabase/metabase-enterprise:v1.53.9.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- JAR 下载：[https://downloads.metabase.com/enterprise/v1.53.9.x/metabase.jar](https://downloads.metabase.com/enterprise/v1.53.9.x/metabase.jar)

### 改进 | 53.9

**数据库**

- 支持 Mongo Atlas Flex ([#54880](https://github.com/metabase/metabase/issues/54880))

**其他**

- 补充更多日志输出 ([#55837](https://github.com/metabase/metabase/issues/55837))
- 不再为非管理员用户加载 Google Sheets 同步状态组件 ([#55724](https://github.com/metabase/metabase/issues/55724))
- 为 `jdbc-get-tables` 添加日志记录并提高探测查询日志的详细程度 ([#55658](https://github.com/metabase/metabase/issues/55658))
- feat：新增剩余令牌检查统计数据与相关设置 ([#55638](https://github.com/metabase/metabase/issues/55638))
- [db-pool] 进一步解决由 c3p0 引发的线程死锁问题 ([#52351](https://github.com/metabase/metabase/issues/52351))

### 错误修复 | 53.9

**数据库**

- 修复每次升级都会重新加载使用情况分析卡片的问题 ([#55496](https://github.com/metabase/metabase/issues/55496))
- 修复 MongoDB 字段未被检测到的问题 ([#55214](https://github.com/metabase/metabase/issues/55214))

**查询**

- 修复在问题的汇总层应用筛选器后导致仪表板下钻行为失效的问题 ([#55678](https://github.com/metabase/metabase/issues/55678))

**其他**

- 修复无法通过 SSH 隧道连接 Snowflake 的问题 ([#55795](https://github.com/metabase/metabase/issues/55795))
- 修复重置密码链接失效的问题 ([#55793](https://github.com/metabase/metabase/issues/55793))
- 修复升级至 0.51 后打开集合页面过慢的问题 ([#51560](https://github.com/metabase/metabase/issues/51560))

## Metabase 53.8

[官方更新日志](https://www.metabase.com/changelog/53#metabase-538)

### 升级 | 53.8

#### Metabase 开源版 | 53.8

- Docker 镜像： [`metabase/metabase:v0.53.8.x`](https://hub.docker.com/r/metabase/metabase/tags)
- JAR 下载：[https://downloads.metabase.com/v0.53.8.x/metabase.jar](https://downloads.metabase.com/v0.53.8.x/metabase.jar)

#### Metabase 商业版 | 53.8

- Docker 镜像： [`metabase/metabase-enterprise:v1.53.8.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- JAR 下载：[https://downloads.metabase.com/enterprise/v1.53.8.x/metabase.jar](https://downloads.metabase.com/enterprise/v1.53.8.x/metabase.jar)

### 改进 | 53.8

**管理**

- 在 Metabase 商业版中新增通过 `config.yml` 管理 API 密钥的支持 ([#55127](https://github.com/metabase/metabase/issues/55127))
- 为 API 密钥新增校验规则 ([#55211](https://github.com/metabase/metabase/issues/55211))
- 记录添加 Google Sheets 数据源的用户 ([#55191](https://github.com/metabase/metabase/issues/55191))
- 改进 LDAP 设置中对无效端口号的校验与错误提示 ([#55130](https://github.com/metabase/metabase/issues/55130))
- 优化管理界面：修复徽标间距和开关误触问题 ([#55122](https://github.com/metabase/metabase/issues/55122), [#55121](https://github.com/metabase/metabase/issues/55121))

**其他**

- 提升大型表的元数据同步性能 ([#55239](https://github.com/metabase/metabase/issues/55239))
- 升级 Snowflake 驱动 ([#55338](https://github.com/metabase/metabase/issues/55338))
- 修正时间字符串定义 ([#55270](https://github.com/metabase/metabase/issues/55270))

### 错误修复 | 53.8

**管理**

- 修复 Snowflake 中新增表、视图或字段未同步的问题 ([#55497](https://github.com/metabase/metabase/issues/55497))
- 修复取消编辑模型元数据后应用顶部导航栏消失的问题 ([#55162](https://github.com/metabase/metabase/issues/55162))
- 修复 Metabase 使用情况分析视图缺少字段值扫描的问题 ([#46540](https://github.com/metabase/metabase/issues/46540))

**嵌入**

- 修复添加其他来源时授权来源列表中的 `localhost:*` 被移除的问题 ([#55478](https://github.com/metabase/metabase/issues/55478))
- 修复在环境变量中使用逗号配置 iframe 主机列表异常的问题 ([#54111](https://github.com/metabase/metabase/issues/54111))
- 修复静态嵌入与预览中面积图元素消失的问题 ([#53713](https://github.com/metabase/metabase/issues/53713))

**数据库**

- 修复在数据参考中编辑分群字段时崩溃的问题 ([#55322](https://github.com/metabase/metabase/issues/55322))

**查询**

- 修复小屏幕下编辑器中侧栏重叠的布局问题 ([#55163](https://github.com/metabase/metabase/issues/55163))
- 修复透视表 CSV 导出中聚合计算错误的问题 ([#54496](https://github.com/metabase/metabase/issues/54496))
- 修复模型中返回按钮导航异常的问题 ([#55158](https://github.com/metabase/metabase/issues/55158))
- 修复存在未保存更改时关闭浏览器或后退未进行拦截提示的问题 ([#32037](https://github.com/metabase/metabase/issues/32037))
- 修复自定义列在保持默认设置时渲染全部小数位的问题 ([#31405](https://github.com/metabase/metabase/issues/31405))
- 修复包含特殊字符时透视表 CSV 导出总计异常的问题 ([#55415](https://github.com/metabase/metabase/issues/55415))

**可视化**

- 修复图表缩放可能生成无效日期范围的问题 ([#53724](https://github.com/metabase/metabase/issues/53724))
- 修复将货币符号恢复为仅在表头显示时失效的问题 ([#54728](https://github.com/metabase/metabase/issues/54728))
- 修复瀑布图指标可视化设置中多余显示颜色选择器的问题（现已移除） ([#50801](https://github.com/metabase/metabase/issues/50801))
- 修复数据点较多时图表工具提示溢出的问题 ([#53586](https://github.com/metabase/metabase/issues/53586))
- 修复系列较多时图表工具提示被截断的问题 ([#48347](https://github.com/metabase/metabase/issues/48347))
- 修复图表订阅中自定义白标配色失效的问题 ([#47644](https://github.com/metabase/metabase/issues/47644))
- 修复科学计数法显示异常的问题 ([#25222](https://github.com/metabase/metabase/issues/25222))
- 修复包含外键经纬度字段的大型数据集在图钉地图中的显示问题 ([#9421](https://github.com/metabase/metabase/issues/9421))
- 修复订阅中的静态可视化未遵循自定义日期格式的问题 ([#54154](https://github.com/metabase/metabase/issues/54154))

**其他**

- 修复包含时间分组筛选器的仪表板无法进行序列化的问题 ([#54941](https://github.com/metabase/metabase/issues/54941))
- 修复 Slack 中“不为空（Is not null）”条件的显示问题 ([#34904](https://github.com/metabase/metabase/issues/34904))
- 修复组件上无效 `ref` 触发控制台报错的问题 ([#54959](https://github.com/metabase/metabase/issues/54959))
- 修复含普通模板标签的仪表板订阅参数失效的问题 ([#55205](https://github.com/metabase/metabase/issues/55205))

## Metabase 53.7

[官方更新日志](https://www.metabase.com/changelog/53#metabase-537)

### 升级 | 53.7

#### Metabase 开源版 | 53.7

- Docker 镜像： [`metabase/metabase:v0.53.7.x`](https://hub.docker.com/r/metabase/metabase/tags)
- JAR 下载：[https://downloads.metabase.com/v0.53.7.x/metabase.jar](https://downloads.metabase.com/v0.53.7.x/metabase.jar)

#### Metabase 商业版 | 53.7

- Docker 镜像： [`metabase/metabase-enterprise:v1.53.7.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- JAR 下载：[https://downloads.metabase.com/enterprise/v1.53.7.x/metabase.jar](https://downloads.metabase.com/enterprise/v1.53.7.x/metabase.jar)

### 改进 | 53.7

**仪表板**

- 复制仪表板时不复制数据操作（Action） ([#55197](https://github.com/metabase/metabase/issues/55197))

**性能优化**

- 提升匿名执行统计查询的效率 ([#55126](https://github.com/metabase/metabase/issues/55126), [#54932](https://github.com/metabase/metabase/issues/54932))
- 优化 MongoDB 查询的后处理性能 ([#54881](https://github.com/metabase/metabase/issues/54881))
- 小幅提升透视表性能 ([#54555](https://github.com/metabase/metabase/issues/54555))

**其他**

- 改进数据库同步的查询日志记录 ([#55039](https://github.com/metabase/metabase/issues/55039))
- 修复 styled components 中无法识别的属性导致的 React 控制台报错 ([#55081](https://github.com/metabase/metabase/issues/55081))
- 为 ClickHouse 上传表覆写日期字段类型 ([#55209](https://github.com/metabase/metabase/issues/55209))
- 在匿名统计中加入 Embedding SDK 配置信息 ([#54988](https://github.com/metabase/metabase/issues/54988))
- 在匿名统计中加入设置信息 ([#54981](https://github.com/metabase/metabase/issues/54981))
- Google Sheets 集成（功能分支合入） ([#51436](https://github.com/metabase/metabase/issues/51436))

### 错误修复 | 53.7

**管理**

- 修复使用 Azure Entra ID 登录时报错的问题 ([#55007](https://github.com/metabase/metabase/issues/55007))

**查询**

- 修复 Redshift 对整数列求平均值时返回整数值的问题 ([#48173](https://github.com/metabase/metabase/issues/48173))
- 修复重置或清除筛选值后仍显示旧输入状态的问题 ([#46177](https://github.com/metabase/metabase/issues/46177))
- 修复在原生查询编辑器中切换数据库时未移除关联到旧数据库的字段筛选器的问题 ([#31926](https://github.com/metabase/metabase/issues/31926))

**可视化**

- 修复含双坐标轴图表的已保存问题从 2 个指标改为 1 个指标时可视化报错的问题 ([#54755](https://github.com/metabase/metabase/issues/54755))
- 修复基于 SQL 问题并按天分组的问题对日期时间字段执行下钻失败的问题 ([#54108](https://github.com/metabase/metabase/issues/54108))
- 修复饼图未能正确处理空白切片下钻的问题 ([#49737](https://github.com/metabase/metabase/issues/49737))

**报表**

- 修复运行失败的告警在任务历史（task-history）中被错误标记为成功的问题 ([#54495](https://github.com/metabase/metabase/issues/54495))
- 修复下载结果时时区名称不正确的问题 ([#7388](https://github.com/metabase/metabase/issues/7388))

**其他**

- 修复编辑模型元数据时字段名称内边距异常的问题 ([#54898](https://github.com/metabase/metabase/issues/54898))

## Metabase 53.6

[官方更新日志](https://www.metabase.com/changelog/53#metabase-536)

### 升级 | 53.6

#### Metabase 开源版 | 53.6

- Docker 镜像： [`metabase/metabase:v0.53.6.x`](https://hub.docker.com/r/metabase/metabase/tags)
- JAR 下载：[https://downloads.metabase.com/v0.53.6.x/metabase.jar](https://downloads.metabase.com/v0.53.6.x/metabase.jar)

#### Metabase 商业版 | 53.6

- Docker 镜像： [`metabase/metabase-enterprise:v1.53.6.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- JAR 下载：[https://downloads.metabase.com/enterprise/v1.53.6.x/metabase.jar](https://downloads.metabase.com/enterprise/v1.53.6.x/metabase.jar)

### 改进 | 53.6

**嵌入**

- 改进 react-draggable 与 React 19 的兼容性 ([#54902](https://github.com/metabase/metabase/issues/54902))
- [SDK] 改进 _.compose 类型定义并修正 SDK 类型 ([#54850](https://github.com/metabase/metabase/issues/54850))

**查询**

- 将查询阶段上限提高至 1000 并优化错误提示信息 ([#54917](https://github.com/metabase/metabase/issues/54917))
- 自动格式化可根据货币样式变更同步更新可视化显示 ([#54349](https://github.com/metabase/metabase/issues/54349))

**数据库**

- 数据库连接失败时停止指纹采集（fingerprinting） ([#54697](https://github.com/metabase/metabase/issues/54697))
- 优化大型 Schema 的权限更新性能 ([#54858](https://github.com/metabase/metabase/issues/54858))

**其他**

- 现已提供兼容 ARM 架构的 Docker 镜像 ([#54473](https://github.com/metabase/metabase/issues/54473))
- 为图钉地图可视化加载正确的地图瓦片 ([#54475](https://github.com/metabase/metabase/issues/54475))
- 重新允许身份模拟用户命中查询缓存 ([#54521](https://github.com/metabase/metabase/issues/54521)) ([#54673](https://github.com/metabase/metabase/issues/54673))
- 优化站点 URL 输入框的内边距 ([#54536](https://github.com/metabase/metabase/issues/54536))
- 向数据上传模型追加数据后同步更新列信息 ([#54069](https://github.com/metabase/metabase/issues/54069))

### 错误修复 | 53.6

**管理**

- 修复使用 Okta 时单点注销（SLO）失败的问题 ([#46605](https://github.com/metabase/metabase/issues/46605))

**数据库**

- 修复未指定区域时 Athena 连接失败的问题 ([#53346](https://github.com/metabase/metabase/issues/53346)) ([#42671](https://github.com/metabase/metabase/issues/42671))

**内容组织**

- 修复追加数据弹窗中 CSV 上传下拉菜单失效的问题 ([#53824](https://github.com/metabase/metabase/issues/53824))
- 修复缺少根集合权限时无法将问题保存至仪表板的问题 ([#54573](https://github.com/metabase/metabase/issues/54573))

**查询**

- 修复 datetimeDiff 函数在按天（DAY）粒度处理 DATE 列时失败的问题 ([#54654](https://github.com/metabase/metabase/issues/54654))
- 修复 datetimeDiff 不支持毫秒单位的问题 ([#54449](https://github.com/metabase/metabase/issues/54449))
- 修复按 ESC 键无法关闭日期筛选器的问题 ([#54353](https://github.com/metabase/metabase/issues/54353))
- 修复含“起始于（Starting from）”条件的日期范围筛选器无法显示为自定义表达式的问题 ([#54146](https://github.com/metabase/metabase/issues/54146))
- 修复用递归查询覆盖卡片时未显示错误信息的问题 ([#53404](https://github.com/metabase/metabase/issues/53404))
- 修复将原生查询参数设为必填时抛出 TypeError 的问题 ([#52812](https://github.com/metabase/metabase/issues/52812))
- 修复离开编辑器后原生查询参数仍残留在 URL 中的问题 ([#52806](https://github.com/metabase/metabase/issues/52806))
- 修复小屏幕下新建问题时错误打开 SQL 视图的问题 ([#48170](https://github.com/metabase/metabase/issues/48170))
- 修复卡片创建与仪表板权限处理异常的问题 ([#54292](https://github.com/metabase/metabase/issues/54292))

**可视化**

- 修复文本筛选器输入过长内容导致页面右侧出现横向滚动条的问题 ([#44435](https://github.com/metabase/metabase/issues/44435))
- 修复仪表板“介于（Between）”筛选器在仅输入部分值时失效的问题 ([#54364](https://github.com/metabase/metabase/issues/54364))
- 修复仪表板卡片中图表工具提示显示异常的问题 ([#54614](https://github.com/metabase/metabase/issues/54614))
- 修复连接表后原始数据与表数据区域仍保持可见的问题 ([#34734](https://github.com/metabase/metabase/issues/34734))
- 修复删除仪表板中点击行为目标筛选器后 URL 中出现 undefined 的问题 ([#35444](https://github.com/metabase/metabase/issues/35444))
- 修复在模型元数据中移动列导致表格视图被重置的问题 ([#41419](https://github.com/metabase/metabase/issues/41419))
- 修复相对日期选择器下拉菜单中文本溢出的问题 ([#52090](https://github.com/metabase/metabase/issues/52090))
- 修复未关联卡片的筛选器仍显示在订阅中造成困惑的问题 ([#46087](https://github.com/metabase/metabase/issues/46087))

## Metabase 53.5

[官方更新日志](https://www.metabase.com/changelog/53#metabase-535)

### 升级 | 53.5

#### Metabase 开源版 | 53.5

- Docker 镜像： [`metabase/metabase:v0.53.5.x`](https://hub.docker.com/r/metabase/metabase/tags)
- JAR 下载：[https://downloads.metabase.com/v0.53.5.x/metabase.jar](https://downloads.metabase.com/v0.53.5.x/metabase.jar)

#### Metabase 商业版 | 53.5

- Docker 镜像： [`metabase/metabase-enterprise:v1.53.5.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- JAR 下载：[https://downloads.metabase.com/enterprise/v1.53.5.x/metabase.jar](https://downloads.metabase.com/enterprise/v1.53.5.x/metabase.jar)

### 改进 | 53.5

**可视化**

- 新增支持参数化以及公开共享/嵌入的地图瓦片 API ([#54150](https://github.com/metabase/metabase/issues/54150))
- 可视化设置使用错误语义类型时给出报错提示 ([#54271](https://github.com/metabase/metabase/issues/54271))

**仪表板**

- 保存已修改的仪表板问题时允许更改保存位置 ([#54526](https://github.com/metabase/metabase/issues/54526))
- 允许复制内部未保存独立问题的仪表板 ([#53780](https://github.com/metabase/metabase/issues/53780))
- 创建和复制保存在仪表板中的问题时支持选择目标标签页 ([#53580](https://github.com/metabase/metabase/issues/53580))
- 若最近选择的集合比仪表板更新，则默认以该集合作为保存位置 ([#53571](https://github.com/metabase/metabase/issues/53571))

**其他**

- 新增在 MongoDB 中按 UUID 筛选的能力 ([#54386](https://github.com/metabase/metabase/issues/54386))
- 改进 Embedding SDK 示例组件的导入路径 ([#53473](https://github.com/metabase/metabase/issues/53473))
- 为通知系统新增 Prometheus 指标 ([#53289](https://github.com/metabase/metabase/issues/53289))

### 错误修复 | 53.5

**数据库**

- 修复 Metabase 在 Oracle 中将 date 字段强制转换为 datetime 导致索引失效的问题 ([#53371](https://github.com/metabase/metabase/issues/53371))
- 修复转换为原生查询后筛选器中的 `ObjectId` 被转为字符串的问题 ([#38311](https://github.com/metabase/metabase/issues/38311))
- BigQuery：修复自定义列触发 INVALID_ARGUMENT 错误的问题 ([#37600](https://github.com/metabase/metabase/issues/37600))

**嵌入**

- 修复静态嵌入中级联筛选器未按预期工作的问题 ([#54601](https://github.com/metabase/metabase/issues/54601))
- 修复嵌入代码弹窗尺寸过小的问题 ([#54407](https://github.com/metabase/metabase/issues/54407))
- 修复含默认筛选器的公开或嵌入问题页面发起多余查询的问题 ([#17061](https://github.com/metabase/metabase/issues/17061))

**查询**

- 修复聚合后的下拉筛选器错误默认为搜索框的问题 ([#54328](https://github.com/metabase/metabase/issues/54328))
- 修复产品内关于 offset() 函数的帮助说明有误的问题 ([#54306](https://github.com/metabase/metabase/issues/54306))
- 修复仪表板日期筛选器在预览中显示错误日期的问题 ([#54236](https://github.com/metabase/metabase/issues/54236))
- 修复当前周期日期筛选器生成错误自定义表达式的问题 ([#54191](https://github.com/metabase/metabase/issues/54191))
- 修复源列经过映射和重命名后，基于原生查询的模型无法进行分组和下钻的问题 ([#53556](https://github.com/metabase/metabase/issues/53556))
- 修复预览图标与笔记本编辑器控件重叠的问题 ([#53036](https://github.com/metabase/metabase/issues/53036))
- 修复日期筛选器中部分翻译键未被翻译的问题 ([#48824](https://github.com/metabase/metabase/issues/48824))
- 修复带有“起始于（starting from）”值的相对日期时间控件未正确翻译的问题 ([#24624](https://github.com/metabase/metabase/issues/24624))

**可视化**

- 修复操作查询后表格可视化显示重复列的问题 ([#54547](https://github.com/metabase/metabase/issues/54547))
- 修复数据来自关联表时无法使用“放大”下钻的问题 ([#53956](https://github.com/metabase/metabase/issues/53956))
- 修复下载不含行总计的按列分组透视表失败的问题 ([#54530](https://github.com/metabase/metabase/issues/54530))
- 修复链接可视化的工具提示未渲染 Markdown 的问题 ([#52888](https://github.com/metabase/metabase/issues/52888))

**报表**

- 修复下载 CSV 时未遵循下载行数上限为 0 的配置的问题 ([#52019](https://github.com/metabase/metabase/issues/52019))
- 修复查询自身限制高于配置上限时下载 CSV 未遵循配置上限的问题 ([#51620](https://github.com/metabase/metabase/issues/51620))
- 修复未保存订阅的测试邮件中取消订阅功能失效的问题 ([#43391](https://github.com/metabase/metabase/issues/43391))

## Metabase 53.4

[官方更新日志](https://www.metabase.com/changelog/53#metabase-534)

### 升级 | 53.4

#### Metabase 开源版 | 53.4

- Docker 镜像： [`metabase/metabase:v0.53.4.x`](https://hub.docker.com/r/metabase/metabase/tags)
- JAR 下载：[https://downloads.metabase.com/v0.53.4.x/metabase.jar](https://downloads.metabase.com/v0.53.4.x/metabase.jar)

#### Metabase 商业版 | 53.4

- Docker 镜像： [`metabase/metabase-enterprise:v1.53.4.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- JAR 下载：[https://downloads.metabase.com/enterprise/v1.53.4.x/metabase.jar](https://downloads.metabase.com/enterprise/v1.53.4.x/metabase.jar)

### 改进 | 53.4

**仪表板**

- 允许复制内部未保存问题的仪表板 ([#53766](https://github.com/metabase/metabase/issues/53766))
- 支持为保存在仪表板中的问题指定目标标签页 ([#53615](https://github.com/metabase/metabase/issues/53615))

**其他**

- fix(sdk)：若未添加其他数据库，则在 CLI SDK 快速入门中自动选择示例数据库表 ([#53654](https://github.com/metabase/metabase/issues/53654))
- 尝试同时使用数据沙箱与身份模拟时返回明确错误 ([#53849](https://github.com/metabase/metabase/issues/53849))
- 优化邮件通知渲染时的内存占用 ([#53717](https://github.com/metabase/metabase/issues/53717))
- 减少仪表板页面在浏览器开发者控制台中的警告输出 ([#53528](https://github.com/metabase/metabase/issues/53528))

### 错误修复 | 53.4

**管理**

- 修复禁用会话限流（session throttling）后 Google 身份验证失效的问题 ([#53788](https://github.com/metabase/metabase/issues/53788))
- 修复禁用 Google SSO 后导致此前已配置 SSO 的用户被锁定的问题 ([#46634](https://github.com/metabase/metabase/issues/46634))
- 修复用户组页面错误地将管理员和组管理员排在其他用户之前的问题 ([#32596](https://github.com/metabase/metabase/issues/32596))

**数据库**

- 修复 v0.53.3.4 中 PostgreSQL 整数数组列导致查询展示报错的问题 ([#54190](https://github.com/metabase/metabase/issues/54190))
- 修复 Athena 和 Vertica 含数组查询未能正确处理的问题 ([#53551](https://github.com/metabase/metabase/issues/53551))
- 修复 Metabase Cloud 中错误显示 SQLite 选项的问题 ([#44233](https://github.com/metabase/metabase/issues/44233))

**嵌入**

- [SDK] 修复在 SDK 中 EditableDashboard 编辑模式侧栏仍显示“新建问题”按钮的问题（现已隐藏） ([#53896](https://github.com/metabase/metabase/issues/53896))
- [SDK] 修复下钻菜单容器宽度过宽的问题 ([#53891](https://github.com/metabase/metabase/issues/53891))

**查询**

- 修复在 MySQL 中下钻至小时和分钟粒度时报错的问题 ([#53777](https://github.com/metabase/metabase/issues/53777))
- 修复 MongoDB UUID 显示异常且筛选失效的问题 ([#53564](https://github.com/metabase/metabase/issues/53564))
- 修复 models/setting 中的国际化字符串问题 ([#16800](https://github.com/metabase/metabase/issues/16800))

**可视化**

- 修复地图筛选器在部分场景下不显示有效值的问题 ([#41056](https://github.com/metabase/metabase/issues/41056))
- 修复无法从图表中移除系列的问题 ([#54074](https://github.com/metabase/metabase/issues/54074))
- 修复无法更改折线或柱条颜色的问题 ([#53735](https://github.com/metabase/metabase/issues/53735))
- 修复堆叠柱状图与组合图中缺少“显示此系列的值”选项的问题 ([#53248](https://github.com/metabase/metabase/issues/53248))
- 修复向折线图添加“趋势线”后发送到 Slack 频道时趋势线不可见的问题 ([#53711](https://github.com/metabase/metabase/issues/53711))

**其他**

- 修复视口尺寸变化时创建数据操作（Action）弹窗自动关闭并丢失用户输入的问题 ([#32750](https://github.com/metabase/metabase/issues/32750))
- 修复基础与自定义数据操作（Action）中布尔字段不再渲染为开关控件的问题 ([#39101](https://github.com/metabase/metabase/issues/39101))
- 修复模型数据操作（Action）被误称为原生问题的问题 ([#52945](https://github.com/metabase/metabase/issues/52945))
- 修复查看非模型对象详情时发出多余 GET `/api/action` 请求的问题 ([#50266](https://github.com/metabase/metabase/issues/50266))
- 修复聚合名称等部分字符串未翻译的问题 ([#53988](https://github.com/metabase/metabase/issues/53988))
- 修复渲染订阅图表时泰文字符无法显示的问题 ([#54155](https://github.com/metabase/metabase/issues/54155))

## Metabase 53.3

[官方更新日志](https://www.metabase.com/changelog/53#metabase-533)

### 升级 | 53.3

#### Metabase 开源版 | 53.3

- Docker 镜像： [`metabase/metabase:v0.53.3.x`](https://hub.docker.com/r/metabase/metabase/tags)
- JAR 下载：[https://downloads.metabase.com/v0.53.3.x/metabase.jar](https://downloads.metabase.com/v0.53.3.x/metabase.jar)

#### Metabase 商业版 | 53.3

- Docker 镜像： [`metabase/metabase-enterprise:v1.53.3.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- JAR 下载：[https://downloads.metabase.com/enterprise/v1.53.3.x/metabase.jar](https://downloads.metabase.com/enterprise/v1.53.3.x/metabase.jar)

### 改进 | 53.3

- 将表格操作按钮对齐至表格单元格末尾 ([#53496](https://github.com/metabase/metabase/issues/53496))
- 确保菜单文本悬停颜色正确继承（inherit） ([#53433](https://github.com/metabase/metabase/issues/53433))

### 错误修复 | 53.3

**管理**

- 修复在元数据浏览器中查看缺失字段的表后界面卡死的问题 ([#53194](https://github.com/metabase/metabase/issues/53194))

**数据库**

- 修复在汇总（Summarize）阶段后对 PostgreSQL 枚举字段进行筛选导致问题报错的问题 ([#53451](https://github.com/metabase/metabase/issues/53451))
- 修复云迁移只读模式下 middleware.update-used-cards 被阻止的问题 ([#47376](https://github.com/metabase/metabase/issues/47376))

**查询**

- 修复问题名称过长破坏复制问题弹窗布局的问题 ([#53364](https://github.com/metabase/metabase/issues/53364))
- 修复筛选器弹窗中字段工具提示文本溢出的问题 ([#50731](https://github.com/metabase/metabase/issues/50731))
- 修复对按分钟聚合的时间戳进行筛选时返回“无结果”的问题 ([#50722](https://github.com/metabase/metabase/issues/50722))
- 修复出现“Unsupported unit: Seconds”错误的问题 ([#49469](https://github.com/metabase/metabase/issues/49469))
- 修复卡片未持久化时调用 `api/card/<id>/unpersist` 返回 404 错误的问题 ([#44857](https://github.com/metabase/metabase/issues/44857))
- 修复元数据提供程序（metadata provider）中的若干小问题 ([#53449](https://github.com/metabase/metabase/issues/53449))

**报表**

- 修复可视化选项上鼠标指针样式错误的问题 ([#53664](https://github.com/metabase/metabase/issues/53664))
- 修复编辑仪表板中透视表可视化选项时列标签未对齐的问题 ([#52905](https://github.com/metabase/metabase/issues/52905))
- [仪表板] 修复重复调用编辑仪表板接口导致仪表板保存失败的问题 ([#53132](https://github.com/metabase/metabase/issues/53132))
- 修复基于包含 PostgreSQL array_agg() 的问题创建卡片时订阅发送失败的问题 ([#53083](https://github.com/metabase/metabase/issues/53083))

**可视化**

- 修复回归问题：100% 堆叠直方图忽略 Y 轴最小值设置 ([#48021](https://github.com/metabase/metabase/issues/48021))
- 修复未设置“行”字段的透视表无法渲染的问题 ([#44500](https://github.com/metabase/metabase/issues/44500))
- 修复静态可视化表格中描述列显示损坏的问题 ([#53726](https://github.com/metabase/metabase/issues/53726))

## Metabase 53.2

[官方更新日志](https://www.metabase.com/changelog/53#metabase-532)

### 升级 | 53.2

#### Metabase 开源版 | 53.2

- Docker 镜像： [`metabase/metabase:v0.53.2.x`](https://hub.docker.com/r/metabase/metabase/tags)
- JAR 下载：[https://downloads.metabase.com/v0.53.2.x/metabase.jar](https://downloads.metabase.com/v0.53.2.x/metabase.jar)

#### Metabase 商业版 | 53.2

- Docker 镜像： [`metabase/metabase-enterprise:v1.53.2.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- JAR 下载：[https://downloads.metabase.com/enterprise/v1.53.2.x/metabase.jar](https://downloads.metabase.com/enterprise/v1.53.2.x/metabase.jar)

### 改进 | 53.2

- 移除 SQL 编辑器中标识符的蓝色高亮 ([#53479](https://github.com/metabase/metabase/issues/53479))
- 明确说明嵌入 CLI 不适用于已有的 Metabase 实例 ([#51384](https://github.com/metabase/metabase/issues/51384))
- 不再为身份模拟用户缓存查询结果 ([#53489](https://github.com/metabase/metabase/issues/53489))
- 改进预刷新缓存（preemptive caching）的性能与正确性 ([#53328](https://github.com/metabase/metabase/issues/53328))

### 错误修复 | 53.2

**查询**

- 修复问题名称过长破坏保存问题弹窗布局的问题 ([#53231](https://github.com/metabase/metabase/issues/53231))
- 修复表格与可视化切换控件偏离居中且切换时发生跳动的问题 ([#53116](https://github.com/metabase/metabase/issues/53116))
- 修复在模型上使用聚合问题时基于外键映射的筛选列表消失的问题 ([#53059](https://github.com/metabase/metabase/issues/53059))
- 修复允许保存引用自身的指标的问题（现已禁止） ([#52385](https://github.com/metabase/metabase/issues/52385))
- 修复对问题执行自连接并以覆盖原问题方式保存时引发循环依赖、导致问题损坏且无法恢复的问题 ([#35980](https://github.com/metabase/metabase/issues/35980))

**可视化**

- 修复可视化设置中的“重置为默认值”未提示图表名称也会随之更改的问题 ([#52769](https://github.com/metabase/metabase/issues/52769))
- 修复透视表点击行为配置中缺少列选项的问题 ([#52339](https://github.com/metabase/metabase/issues/52339))
- 修复条件格式规则包含过多列时移除按钮被折叠压缩的问题 ([#49931](https://github.com/metabase/metabase/issues/49931))

## Metabase 53.1

[官方更新日志](https://www.metabase.com/changelog/53#metabase-531)

### 升级 | 53.1

#### Metabase 开源版 | 53.1

- Docker 镜像： [`metabase/metabase:v0.53.1.x`](https://hub.docker.com/r/metabase/metabase/tags)
- JAR 下载：[https://downloads.metabase.com/v0.53.1.x/metabase.jar](https://downloads.metabase.com/v0.53.1.x/metabase.jar)

#### Metabase 商业版 | 53.1

- Docker 镜像： [`metabase/metabase-enterprise:v1.53.1.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- JAR 下载：[https://downloads.metabase.com/enterprise/v1.53.1.x/metabase.jar](https://downloads.metabase.com/enterprise/v1.53.1.x/metabase.jar)

### 破坏性变更 | 53.1

- 停止支持 Java 11 和 Java 17，现要求使用 Java 21 ([#52620](https://github.com/metabase/metabase/issues/52620))

### 新功能 | 53.1

- [在仪表板中直接保存问题](https://www.metabase.com/docs/v0.53/questions/introduction#saving-questions) ([#47326](https://github.com/metabase/metabase/issues/47326), [#51291](https://github.com/metabase/metabase/issues/51291), [#51239](https://github.com/metabase/metabase/issues/51239), [#51180](https://github.com/metabase/metabase/issues/51180), [#51180](https://github.com/metabase/metabase/issues/51180))
  - 现支持将问题直接保存在仪表板中（同时仍支持保存到集合）
- [预刷新缓存（Preemptive caching）](https://www.metabase.com/docs/v0.53/configuring-metabase/caching#refresh-cache-automatically) ([#52131](https://github.com/metabase/metabase/issues/52131), [#52126](https://github.com/metabase/metabase/issues/52126), [#51684](https://github.com/metabase/metabase/issues/51684), [#50816](https://github.com/metabase/metabase/issues/50816), [#52855](https://github.com/metabase/metabase/issues/52855))
  - 可选择在缓存因缓存策略失效后立即自动重新运行查询，无需等到用户尝试查看结果时再刷新
- [链接卡片](https://www.metabase.com/docs/v0.53/dashboards/introduction#link-cards)支持参数 ([#51428](https://github.com/metabase/metabase/issues/51428))
- [iframe 卡片](https://www.metabase.com/docs/v0.53/dashboards/introduction#iframe-cards)支持参数 ([#51374](https://github.com/metabase/metabase/issues/51374))
- 新增 [`in`](https://www.metabase.com/docs/v0.53/questions/query-builder/expressions/in) 和 `notIn` 自定义表达式函数 ([#51148](https://github.com/metabase/metabase/issues/51148), [#51134](https://github.com/metabase/metabase/issues/51134))
- 新增 [`If`](https://www.metabase.com/docs/v0.53/questions/query-builder/expressions-list#if) 自定义表达式作为 `Case` 自定义表达式函数的别名 ([#50698](https://github.com/metabase/metabase/issues/50698))
- 为经纬度新增更细粒度的分箱选项 ([#51472](https://github.com/metabase/metabase/issues/51472))
- 在信息面板中展示模型详情 ([#52057](https://github.com/metabase/metabase/issues/52057), [#52422](https://github.com/metabase/metabase/issues/52422), [#52349](https://github.com/metabase/metabase/issues/52349), [#51907](https://github.com/metabase/metabase/issues/51907))
- 在交互式嵌入中支持实体 ID ([#52320](https://github.com/metabase/metabase/issues/52320))

### 改进 | 53.1

- 通过 Embedding SDK 进行身份验证时禁用新设备登录提醒邮件 ([#52196](https://github.com/metabase/metabase/issues/52196))
- 允许在仪表板的“年月”和“季度与年份”筛选器中选择未来年份 ([#26386](https://github.com/metabase/metabase/issues/26386))
- 在实体选择器搜索中支持按特定实体类型筛选 ([#50526](https://github.com/metabase/metabase/issues/50526))
- 将日期筛选器中的“Last”更名为“Previous” ([#51650](https://github.com/metabase/metabase/issues/51650))
- 从 Metabase Cloud 移除 Exasol 和 Ocient ([#52924](https://github.com/metabase/metabase/issues/52924))
- 首次展示新选项时在集合菜单中添加提示标识与徽章 ([#52709](https://github.com/metabase/metabase/issues/52709))

<details>
<summary>查看更多……</summary>

**其他**

- 在“添加到仪表板”弹窗中筛选个人最近使用的仪表板 ([#52927](https://github.com/metabase/metabase/issues/52927))
- 在 53 正式首发版中保留旧版搜索引擎 ([#53162](https://github.com/metabase/metabase/issues/53162))
- 降低 SDK 误用风险 ([#53111](https://github.com/metabase/metabase/issues/53111))
- 更新 SDK 使用说明文案 ([#53105](https://github.com/metabase/metabase/issues/53105))
- 在 H2 上执行 dateadd 时不再对日期执行类型转换 ([#52928](https://github.com/metabase/metabase/issues/52928))
- 新增商业版功能 API 命名空间 ([#51700](https://github.com/metabase/metabase/issues/51700))
- 在应用数据库的 users 表中新增停用日期字段 ([#51728](https://github.com/metabase/metabase/issues/51728))
- 使序列化日志与错误信息更一致 ([#51390](https://github.com/metabase/metabase/issues/51390))
- 调整诊断弹窗，允许外部用户补充上下文信息 ([#51297](https://github.com/metabase/metabase/issues/51297))
- 增强使用 H2 应用数据库实例的实体搜索支持 ([#51042](https://github.com/metabase/metabase/issues/51042))
- 新增用于操作用户键值存储（KV store）的前端 API ([#51882](https://github.com/metabase/metabase/issues/51882))
- 新增按用户存储键值对（KV）的精简 API ([#48376](https://github.com/metabase/metabase/issues/48376))
- 加密查询缓存 ([#51803](https://github.com/metabase/metabase/issues/51803))
- 改进加密管理 ([#51546](https://github.com/metabase/metabase/issues/51546))
- 消除因属性透传（prop forwarding）引发的部分控制台报错 ([#51358](https://github.com/metabase/metabase/issues/51358))
- 在匹配逻辑中增加对阶段编号的防护校验 ([#51262](https://github.com/metabase/metabase/issues/51262))
- 改用 Postgres/Mongo 官方 Docker 镜像 ([#42870](https://github.com/metabase/metabase/issues/42870))
- 请求包含格式错误的 JSON 时返回更清晰的错误信息 ([#50629](https://github.com/metabase/metabase/issues/50629))
- 更新 v53 译文 ([#52775](https://github.com/metabase/metabase/issues/52775))
- 使公开仪表板卡片下载端点符合前端预期 ([#52763](https://github.com/metabase/metabase/issues/52763))
- 新增关于默认与活跃搜索引擎的指标 ([#52893](https://github.com/metabase/metabase/issues/52893))
- 为 53 版本更新 `Usage analytics` YAML 定义 ([#52833](https://github.com/metabase/metabase/issues/52833))
- [csv-export] 对透视表 CSV 导出进行后续性能优化 ([#52810](https://github.com/metabase/metabase/issues/52810))
- 新增规则以防止不安全的元素筛选 ([#52432](https://github.com/metabase/metabase/issues/52432))

**界面调整**

- 为仪表板添加空状态页面 ([#52723](https://github.com/metabase/metabase/issues/52723))
- 修复新建问题时导航栏高亮显示问题 ([#52847](https://github.com/metabase/metabase/issues/52847))
- 修复大屏幕下首页 Metabot 区域的间距问题 ([#52916](https://github.com/metabase/metabase/issues/52916))
- 支持按 Escape 键关闭 CSV 上传弹窗 ([#52913](https://github.com/metabase/metabase/issues/52913))
- 更新徽标（Logo）SVG 图形 ([#52908](https://github.com/metabase/metabase/issues/52908))
- 编辑标签页后提示保存仪表板更改 ([#53204](https://github.com/metabase/metabase/issues/53204))
- 滚动搜索结果时让滚动条随光标同步移动 ([#53226](https://github.com/metabase/metabase/issues/53226))
- 更新 Metabase Cloud 上传至 H2 数据库相关的法律说明文案 ([#52094](https://github.com/metabase/metabase/issues/52094))
- 不再截断“生成密钥（Generate Key）”标签 ([#51838](https://github.com/metabase/metabase/issues/51838))
- 更新可视化工具栏中的按钮样式 ([#51905](https://github.com/metabase/metabase/issues/51905))
- 使可视化图标保持固定，不再随可视化类型变动 ([#51670](https://github.com/metabase/metabase/issues/51670))
- 调整查询构建器中按钮的视觉样式，使其均呈现可用激活态 ([#51666](https://github.com/metabase/metabase/issues/51666))
- 更新“查看 SQL / 隐藏 SQL”按钮样式 ([#51651](https://github.com/metabase/metabase/issues/51651))
- 焕新仪表板与搜索参数中的日期选择器外观 ([#51596](https://github.com/metabase/metabase/issues/51596))
- fix：悬停在分桶选择器上时显示展开箭头图标 ([#51542](https://github.com/metabase/metabase/issues/51542))
- 为参数控件换用新版日期选择器 ([#50477](https://github.com/metabase/metabase/issues/50477))
- 为仪表板订阅添加空状态页面 ([#52724](https://github.com/metabase/metabase/issues/52724))
- 为模型添加空状态页面 ([#52106](https://github.com/metabase/metabase/issues/52106))
- 优化在仪表板中新建问题时“保存更改”弹窗的文案与间距 ([#51237](https://github.com/metabase/metabase/issues/51237))
- 自动去除标签页名称首尾空白字符 ([#50797](https://github.com/metabase/metabase/issues/50797))
- 修复输入表单抛出错误的问题 ([#51721](https://github.com/metabase/metabase/issues/51721))
- 消除弹窗被底层元素遮挡（pop-under）的问题 ([#51256](https://github.com/metabase/metabase/issues/51256))

</details>

### 错误修复 | 53.1

**数据库**

- 修复 Oracle 无法按分钟或小时聚合的问题 ([#49433](https://github.com/metabase/metabase/issues/49433))
- 修复变量名包含非法字符导致 MongoDB 查询报 FailedToParse 的问题 ([#52807](https://github.com/metabase/metabase/issues/52807))
- 修复每周起始日计算错误的问题 ([#52035](https://github.com/metabase/metabase/issues/52035))
- 修复自 0.45.x 起基于模型的问题按特定枚举值筛选失效的问题 ([#27680](https://github.com/metabase/metabase/issues/27680))

**查询**

- 修复名称过长时无法替换已有问题的问题 ([#53042](https://github.com/metabase/metabase/issues/53042))
- 修复默认筛选值的日历控件部分被滚动区域遮挡的问题 ([#52918](https://github.com/metabase/metabase/issues/52918))
- 修复含连接且在汇总后带筛选器的查询无法使用按字段分组下钻的问题 ([#52236](https://github.com/metabase/metabase/issues/52236))
- 修复共享下拉菜单的样式问题 ([#51036](https://github.com/metabase/metabase/issues/51036))
- 修复保存按钮禁用时显示空白工具提示的问题 ([#51035](https://github.com/metabase/metabase/issues/51035))
- 修复筛选器弹窗中分群筛选器未对齐的问题 ([#50734](https://github.com/metabase/metabase/issues/50734))
- 修复卡片标题字符长度限制不一致的问题 ([#49600](https://github.com/metabase/metabase/issues/49600))
- 修复查询失败时页面文档标题不正确的问题 ([#49270](https://github.com/metabase/metabase/issues/49270))
- 修复使用框选筛选器时报错“Unsupported temporal bucketing: You can’t bucket a :type/Date Field by :minute”的问题 ([#48608](https://github.com/metabase/metabase/issues/48608))
- 修复筛选器弹窗中显示错误值的问题 ([#48319](https://github.com/metabase/metabase/issues/48319))
- 修复恢复模型元数据后界面初始未显示（需刷新才可见）的问题 ([#45926](https://github.com/metabase/metabase/issues/45926))
- 修复分组字段存在外键重映射时 offset 窗口函数生成有误的问题 ([#45348](https://github.com/metabase/metabase/issues/45348))
- 修复允许实体名称超过 254 个字符的问题 ([#40175](https://github.com/metabase/metabase/issues/40175))
- 修复 `Year of Era` 时间分桶失效的问题 ([#38866](https://github.com/metabase/metabase/issues/38866))
- 修复在 PostgreSQL 的“timestamp without timezone”类型上按具体日期筛选失效的问题 ([#38401](https://github.com/metabase/metabase/issues/38401))
- 修复表连接过程中显示错误表名的问题 ([#37039](https://github.com/metabase/metabase/issues/37039))
- 修复修改日期范围时，日期范围选择器未高亮显示已选中的起始日期的问题 ([#51994](https://github.com/metabase/metabase/issues/51994))
- 修复对日期时间字段使用“按此日期筛选”时行为错误或令人困惑的问题 ([#51172](https://github.com/metabase/metabase/issues/51172))
- 修复字段筛选器变量查询含日期与时间的日期列时缺少 trunc 截断处理的问题 ([#49878](https://github.com/metabase/metabase/issues/49878))
- 修复原生查询编辑器日期选择器中的时间输入未始终使用 AM/PM 格式的问题 ([#49086](https://github.com/metabase/metabase/issues/49086))
- 修复“SQL 问题不支持下钻”弹窗过于干扰操作的问题 ([#38211](https://github.com/metabase/metabase/issues/38211))
- 修复“早于（Before）”筛选器文案暗示包含所选日期、但实际不包含的问题 ([#33494](https://github.com/metabase/metabase/issues/33494))
- 修复更新数据操作（Action）在查看与更新时间戳列时值不一致的问题 ([#32840](https://github.com/metabase/metabase/issues/32840))
- 修复图表包含多个聚合项时缺少更改日期与时间粒度选项的问题 ([#30476](https://github.com/metabase/metabase/issues/30476))
- 修复将问题转换为模型时弹出多余模型提示窗的问题 ([#25474](https://github.com/metabase/metabase/issues/25474))

**仪表板**

- 修复编辑仪表板筛选器映射时仪表板卡片标题看似并表现为可交互状态的问题 ([#47228](https://github.com/metabase/metabase/issues/47228))
- 修复打开编辑数据操作（Action）弹窗时计算的标签页 ID 有误的问题 ([#50690](https://github.com/metabase/metabase/issues/50690))
- 修复添加时间后仪表板日期范围筛选器控件被拉宽变形的问题 ([#50796](https://github.com/metabase/metabase/issues/50796))
- 修复在详情卡片上点击“查看更多”或“收起”时误触发点击筛选弹窗的问题 ([#50738](https://github.com/metabase/metabase/issues/50738))
- 修复鼠标悬停在筛选值上时“x”清除图标不可见的问题 ([#52434](https://github.com/metabase/metabase/issues/52434))

**可视化**

- 修复可视化设置标签栏随内容一起滚动的问题 ([#50340](https://github.com/metabase/metabase/issues/50340))
- 修复仪表盘图表中间刻度标签有时不可见的问题 ([#47937](https://github.com/metabase/metabase/issues/47937))
- 修复所有数值坐标轴缺少最后一个刻度标签的问题 ([#44735](https://github.com/metabase/metabase/issues/44735))
- 修复柱状图和折线图工具提示中缺失日期/时间字段的问题 ([#52043](https://github.com/metabase/metabase/issues/52043))
- 修复百分比字段的迷你条形图对小于 100% 的值也显示满格的问题 ([#34257](https://github.com/metabase/metabase/issues/34257))
- 修复非透视表导出为 Excel 时“乘以一个数（缩放）”设置失效的问题 ([#50518](https://github.com/metabase/metabase/issues/50518))
- 修复导出包含多个同名列的透视表时静默移除重复列的问题 ([#52768](https://github.com/metabase/metabase/issues/52768))

**嵌入**

- 修复 SDK 中 CreateDashboardModal 组件的输入框占位符文字颜色与创建按钮背景色未正确应用主题的问题 ([#52027](https://github.com/metabase/metabase/issues/52027))
- 修复静态嵌入中部分日期控件缺少深色主题样式的问题 ([#51658](https://github.com/metabase/metabase/issues/51658))
- 修复 SDK 弹窗的 z-index 层级被其他层叠上下文元素遮挡的问题 ([#49466](https://github.com/metabase/metabase/issues/49466))
- 修复 `enable-embedding-sdk` 取值错误的问题 ([#53247](https://github.com/metabase/metabase/issues/53247))

**其他**

- 修复携带 `parameters` 调用 `POST /api/dashboard/pivot/:dashboard-id/dashcard/:dashcard-id/card/:card-id/query/:export-format` 失败的问题 ([#52760](https://github.com/metabase/metabase/issues/52760))
- 修复常规设置中自动聚焦（autofocus）与 URL 哈希（hash）冲突导致定位混乱的问题 ([#52439](https://github.com/metabase/metabase/issues/52439))
- 修复构建导出期间数据库断开连接时报错“You can’t operate on a closed Statement!!!”的问题 ([#52420](https://github.com/metabase/metabase/issues/52420))
- 修复工具提示过宽的问题 ([#52199](https://github.com/metabase/metabase/issues/52199))
- 修复卡片报错时仪表板中显示的卡片名称不正确的问题 ([#49348](https://github.com/metabase/metabase/issues/49348))
- 修复在“了解我的数据”编辑模式下无法编辑字段描述的问题 ([#37907](https://github.com/metabase/metabase/issues/37907))
- 修复部分下拉菜单显示在命令面板弹窗遮罩层上方的问题 ([#45468](https://github.com/metabase/metabase/issues/45468))
- 修复无法从笔记本编辑器返回上一页的问题 ([#50971](https://github.com/metabase/metabase/issues/50971))
- 修复将零用户计数结果缓存时间过长的问题 ([#50777](https://github.com/metabase/metabase/issues/50777))
