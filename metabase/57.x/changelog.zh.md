# Metabase 57.x

- [官方更新日志](https://www.metabase.com/changelog/57)
- [版本支持周期](https://www.metabase.com/version-support)
- 首发日期：`2025-11-01`｜停止支持（EOL）：`2026-05-31`
- 整合版本（共 20 个，按版本号降序排列）：`57.20`、`57.19`、`57.18`、`57.17`、`57.16`、`57.15`、`57.14`、`57.13`、`57.12`、`57.11`、`57.10`、`57.9`、`57.8`、`57.7`、`57.6`、`57.5`、`57.4`、`57.3`、`57.2`、`57.1`

## Metabase 57.20

[官方更新日志](https://www.metabase.com/changelog/57#metabase-5720)

### 升级 | 57.20

#### Metabase 开源版 | 57.20

- Docker 镜像：[`metabase/metabase:v0.57.20.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.57.20.x/metabase.jar)

#### Metabase 商业版 | 57.20

- Docker 镜像：[`metabase/metabase-enterprise:v1.57.20.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.57.20.x/metabase.jar)

### 改进 | 57.20

**查询**

- 手动向后移植“检查 MySQL 连接参数中的不安全选项” ([#73957](https://github.com/metabase/metabase/issues/73957))

### 错误修复 | 57.20

**管理**

- 修复安全中心无法处理含补丁版本号的安全公告的问题 ([#75334](https://github.com/metabase/metabase/issues/75334))

**可视化**

- 修复可视化器破坏整型 Category 字段内部维度重映射（重命名列时未更新 `remapped_from` 引用）的问题 ([#71223](https://github.com/metabase/metabase/issues/71223))

## Metabase 57.19

[官方更新日志](https://www.metabase.com/changelog/57#metabase-5719)

### 升级 | 57.19

#### Metabase 开源版 | 57.19

- Docker 镜像：[`metabase/metabase:v0.57.19.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.57.19.x/metabase.jar)

#### Metabase 商业版 | 57.19

- Docker 镜像：[`metabase/metabase-enterprise:v1.57.19.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.57.19.x/metabase.jar)

### 改进 | 57.19

- 向后移植至 57：将驱动扁平化打包至 uberjar 并修复非 AOT 驱动打包问题 ([#73600](https://github.com/metabase/metabase/issues/73600))

## Metabase 57.18

[官方更新日志](https://www.metabase.com/changelog/57#metabase-5718)

### 升级 | 57.18

#### Metabase 开源版 | 57.18

- Docker 镜像：[`metabase/metabase:v0.57.18.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.57.18.x/metabase.jar)

#### Metabase 商业版 | 57.18

- Docker 镜像：[`metabase/metabase-enterprise:v1.57.18.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.57.18.x/metabase.jar)

### 改进 | 57.18

- 新增包含安全相关通知的安全中心（Pro/Enterprise 自托管版） ([#72857](https://github.com/metabase/metabase/issues/72857))
- 更新示例数据库，将 `CREATED_AT` 时间整体后移三年 ([#73042](https://github.com/metabase/metabase/issues/73042))

### 错误修复 | 57.18

- 修复创建新用户组或调用 new-table 通知端点时触发集群锁的问题 ([#71881](https://github.com/metabase/metabase/issues/71881))

## Metabase 57.17

[官方更新日志](https://www.metabase.com/changelog/57#metabase-5717)

### 升级 | 57.17

#### Metabase 开源版 | 57.17

- Docker 镜像：[`metabase/metabase:v0.57.17.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.57.17.x/metabase.jar)

#### Metabase 商业版 | 57.17

- Docker 镜像：[`metabase/metabase-enterprise:v1.57.17.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.57.17.x/metabase.jar)

### 改进 | 57.17

- [57] 在序列化导入期间清理数据库详情配置 ([#71311](https://github.com/metabase/metabase/issues/71311)) ([#71322](https://github.com/metabase/metabase/issues/71322))
- 从自动生成的 API 文档中移除 `X-Metabase-Session`，改用 `X-API-Key` ([#71155](https://github.com/metabase/metabase/issues/71155))
- 移除会话 API 中的日志输出 ([#70444](https://github.com/metabase/metabase/issues/70444))

### 错误修复 | 57.17

**管理**

- 修复非管理员用户的 SQL 问题不显示卡片筛选器的问题 ([#70881](https://github.com/metabase/metabase/issues/70881))

**可视化**

- 修复透视表可视化中下一个分组列完全折叠时，当前分组列文字溢出的问题 ([#71013](https://github.com/metabase/metabase/issues/71013))

## Metabase 57.16

[官方更新日志](https://www.metabase.com/changelog/57#metabase-5716)

### 升级 | 57.16

#### Metabase 开源版 | 57.16

- Docker 镜像：[`metabase/metabase:v0.57.16.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.57.16.x/metabase.jar)

#### Metabase 商业版 | 57.16

- Docker 镜像：[`metabase/metabase-enterprise:v1.57.16.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.57.16.x/metabase.jar)

### 改进 | 57.16

**管理**

- 默认隐藏 JWT 签名密钥 ([#70328](https://github.com/metabase/metabase/issues/70328))

**查询**

- 在 v57 中移除依赖真实令牌的转换测试 ([#70672](https://github.com/metabase/metabase/issues/70672))

**报表**

- 支持自定义 CSV 分隔符 ([#10256](https://github.com/metabase/metabase/issues/10256))

**其他**

- 在序列化导入期间清理数据库详情配置 ([#71311](https://github.com/metabase/metabase/issues/71311))
- 为企业版设置补全缺失标签 ([#70846](https://github.com/metabase/metabase/issues/70846))
- 修复包含损坏依赖项的卡片在调用 check-card 端点时返回 500 错误的问题 ([#70828](https://github.com/metabase/metabase/issues/70828))
- 记录阻止降级的数据库迁移项日志 ([#70701](https://github.com/metabase/metabase/issues/70701))
- 限制通知 Schema 及允许使用的模板值 ([#70261](https://github.com/metabase/metabase/issues/70261))
- 不再向 Pro 自托管用户展示云托管升级引导 ([#69522](https://github.com/metabase/metabase/issues/69522))

### 错误修复 | 57.16

**管理**

- 修复远程同步中无法在只读实例上更新仪表板缓存策略的问题 ([#70481](https://github.com/metabase/metabase/issues/70481))

**其他**

- 修复受 check_card 影响导致保存模型耗时过长的问题 ([#70012](https://github.com/metabase/metabase/issues/70012))

## Metabase 57.15

[官方更新日志](https://www.metabase.com/changelog/57#metabase-5715)

### 升级 | 57.15

#### Metabase 开源版 | 57.15

- Docker 镜像：[`metabase/metabase:v0.57.15.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.57.15.x/metabase.jar)

#### Metabase 商业版 | 57.15

- Docker 镜像：[`metabase/metabase-enterprise:v1.57.15.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.57.15.x/metabase.jar)

### 错误修复 | 57.15

- 修复可视化器中缺少趋势线设置选项且编辑后未保留该设置的问题 ([#61197](https://github.com/metabase/metabase/issues/61197))
- 修复在可视化器中添加系列后导致仪表板订阅发送错误图例的问题 ([#64453](https://github.com/metabase/metabase/issues/64453))
- 修复使用序数 X 轴合并包含重复维度值的问题时出现多余“(empty)”分组的问题 ([#65304](https://github.com/metabase/metabase/issues/65304))

## Metabase 57.14

[官方更新日志](https://www.metabase.com/changelog/57#metabase-5714)

### 升级 | 57.14

#### Metabase 开源版 | 57.14

- Docker 镜像：[`metabase/metabase:v0.57.14.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.57.14.x/metabase.jar)

#### Metabase 商业版 | 57.14

- Docker 镜像：[`metabase/metabase-enterprise:v1.57.14.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.57.14.x/metabase.jar)

### 改进 | 57.14

**其他**

- 为公开分享端点新增 Ring 中间件 ([#70153](https://github.com/metabase/metabase/issues/70153))
- 改进通知相关日志记录 ([#70099](https://github.com/metabase/metabase/issues/70099))
- 确保能够正确解析 Map 查找操作 ([#70060](https://github.com/metabase/metabase/issues/70060))
- 为重复告警排查添加诊断日志 ([#70020](https://github.com/metabase/metabase/issues/70020))
- [57] 安全修复 ([#69922](https://github.com/metabase/metabase/issues/69922))
- 移除未使用的 HTTP 数据操作（Action）代码路径 ([#69764](https://github.com/metabase/metabase/issues/69764))
- 审计数据库排除 databasechangeloglock 表 ([#69487](https://github.com/metabase/metabase/issues/69487))

### 错误修复 | 57.14

**管理**

- 修复数据库中任意 Schema 或表设置为“查看数据：已阻止”时不允许上传文件的问题 ([#68136](https://github.com/metabase/metabase/issues/68136))

## Metabase 57.13

[官方更新日志](https://www.metabase.com/changelog/57#metabase-5713)

**如果您正在运行早于 57.13 的小版本，请立即将 Metabase 升级至最新版本**。

Metabase 57.13 和 58.7 小版本**修复了一项[严重安全漏洞](https://github.com/metabase/metabase/security/advisories/GHSA-vcj8-rcm8-gfj9)**（GHSA-vcj8-rcm8-gfj9）。更多详情请参阅我们的[安全更新公告](https://www.metabase.com/blog/security-vulnerability)。

### 升级 | 57.13

#### Metabase 开源版 | 57.13

- Docker 镜像：[`metabase/metabase:v0.57.13.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.57.13.x/metabase.jar)

#### Metabase 商业版 | 57.13

- Docker 镜像：[`metabase/metabase-enterprise:v1.57.13.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.57.13.x/metabase.jar)

### 改进 | 57.13

- 回退“在执行 discard all 前先执行回滚 ([#69026](https://github.com/metabase/metabase/issues/69026))” ([#69633](https://github.com/metabase/metabase/issues/69633))

## Metabase 57.12

[官方更新日志](https://www.metabase.com/changelog/57#metabase-5712)

### 升级 | 57.12

#### Metabase 开源版 | 57.12

- Docker 镜像：[`metabase/metabase:v0.57.12.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.57.12.x/metabase.jar)

#### Metabase 商业版 | 57.12

- Docker 镜像：[`metabase/metabase-enterprise:v1.57.12.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.57.12.x/metabase.jar)

### 改进 | 57.12

### 错误修复 | 57.12

**管理**

- 修复过去显式禁用查询缓存后无法重新启用的问题 ([#68398](https://github.com/metabase/metabase/issues/68398))
- 修复 Athena 返回大写数据库类型时同步推断出错误基础类型与有效类型的问题 ([#68325](https://github.com/metabase/metabase/issues/68325))

**数据库**

- [手动向后移植] 修复 MySQL 的 insert-col->val 转换问题 ([#69007](https://github.com/metabase/metabase/issues/69007))

**运维**

- 修复队列监听器错误处理不够完善的问题 ([#68924](https://github.com/metabase/metabase/issues/68924))

**内容组织**

- 修复新建问题始终无法保存的问题 ([#68130](https://github.com/metabase/metabase/issues/68130))

**查询**

- 修复带默认值的 case() 导致 convertTimezone 结果错误的问题 ([#68712](https://github.com/metabase/metabase/issues/68712))
- 修复“详情视图”字段搜索建议不生效的问题 ([#10851](https://github.com/metabase/metabase/issues/10851))

### 已修复 | 57.12

经确认已在先前版本中修复的问题。

### 底层改进 | 57.12

- 在执行 discard all 前先执行回滚 ([#69026](https://github.com/metabase/metabase/issues/69026))
- 搜索索引：缓存卡片 Schema 升级结果 ([#68912](https://github.com/metabase/metabase/issues/68912))
- OpenAPI->TS：编译来自 master 的全部变更以便双向后移植 ([#68841](https://github.com/metabase/metabase/issues/68841))
- 将查询处理器（qp）中已忽略参数的日志级别从 info 调整为 debug ([#68748](https://github.com/metabase/metabase/issues/68748))

## Metabase 57.11

[官方更新日志](https://www.metabase.com/changelog/57#metabase-5711)

### 升级 | 57.11

#### Metabase 开源版 | 57.11

- Docker 镜像：[`metabase/metabase:v0.57.11.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.57.11.x/metabase.jar)

#### Metabase 商业版 | 57.11

- Docker 镜像：[`metabase/metabase-enterprise:v1.57.11.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.57.11.x/metabase.jar)

### 改进 | 57.11

- 新增 JVM 启动阶段的 Prometheus 指标 ([#68728](https://github.com/metabase/metabase/issues/68728))
- 改进令牌检查相关日志输出 ([#68625](https://github.com/metabase/metabase/issues/68625))
- 改进指纹计算以避免内存溢出（OOM） ([#68391](https://github.com/metabase/metabase/issues/68391))
- 新增可复用缓存的自定义引用 Schema ([#68379](https://github.com/metabase/metabase/issues/68379))

### 错误修复 | 57.11

**管理**

- 修复需管理的缓存条目超过 65,535 条时预刷新缓存失败的问题 ([#68353](https://github.com/metabase/metabase/issues/68353))
- 修复 SingleStore（使用 MySQL 驱动）同步失败的问题 ([#68309](https://github.com/metabase/metabase/issues/68309))
- 修复附加在 Library（已同步集合）内模型上的数据操作（Action）导致远程同步中断的问题 ([#68215](https://github.com/metabase/metabase/issues/68215))
- 修复管理设置 / 上传页面中上传条目重复显示的问题 ([#60625](https://github.com/metabase/metabase/issues/60625))

**查询**

- 修复引用已归档表的仪表板有时加载失败的问题 ([#68493](https://github.com/metabase/metabase/issues/68493))
- 修复升级至 v57 后含关联模型的问题因生成无效 SQL 而失败的问题 ([#67002](https://github.com/metabase/metabase/issues/67002))
- 修复在“使用情况分析 / 内容”中按“创建者 > 全名”筛选时生成无效 SQL 的问题 ([#66418](https://github.com/metabase/metabase/issues/66418))

**报表**

- 修复无法向曾经包含标签页的仪表板添加卡片的问题 ([#67971](https://github.com/metabase/metabase/issues/67971))

**其他**

- 修复 Metabase 初始化时重建索引器发生栈溢出的问题 ([#68578](https://github.com/metabase/metabase/issues/68578))

## Metabase 57.10

[官方更新日志](https://www.metabase.com/changelog/57#metabase-5710)

### 升级 | 57.10

#### Metabase 开源版 | 57.10

- Docker 镜像：[`metabase/metabase:v0.57.10.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.57.10.x/metabase.jar)

#### Metabase 商业版 | 57.10

- Docker 镜像：[`metabase/metabase-enterprise:v1.57.10.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.57.10.x/metabase.jar)

### 改进 | 57.10

- 当订阅未能通过渠道发送时改为记录 error 日志而非 warning ([#68214](https://github.com/metabase/metabase/issues/68214))
- 提高缓存中间件的日志详细程度 ([#68121](https://github.com/metabase/metabase/issues/68121))
- 为 Snowflake 驱动禁用正则表达式前瞻与后顾语法 ([#68084](https://github.com/metabase/metabase/issues/68084))
- 修改数据权限前先获取锁 ([#67201](https://github.com/metabase/metabase/issues/67201))

### 错误修复 | 57.10

**管理**

- 修复 ClickHouse 数据库名包含特殊字符 `:` 时导致界面异常的问题 ([#67844](https://github.com/metabase/metabase/issues/67844))

**查询**

- 修复日期列设为实体键或外键时趋势图失效的问题 ([#35281](https://github.com/metabase/metabase/issues/35281))

**报表**

- 修复未更新当前筛选器就直接打开另一筛选器时导致两个筛选器均不可用的问题 ([#67672](https://github.com/metabase/metabase/issues/67672))

**可视化**

- 修复数值跨度较大时表格颜色区间导致崩溃的问题 ([#67087](https://github.com/metabase/metabase/issues/67087))

## Metabase 57.9

[官方更新日志](https://www.metabase.com/changelog/57#metabase-579)

### 升级 | 57.9

#### Metabase 开源版 | 57.9

- Docker 镜像：[`metabase/metabase:v0.57.9.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.57.9.x/metabase.jar)

#### Metabase 商业版 | 57.9

- Docker 镜像：[`metabase/metabase-enterprise:v1.57.9.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.57.9.x/metabase.jar)

### 改进 | 57.9

- [Metabot] 为 Metabot 聊天侧栏新增错误边界组件，以更妥善地处理严重前端故障 ([#67749](https://github.com/metabase/metabase/issues/67749))

### 错误修复 | 57.9

**嵌入**

- 修复使用了不兼容 React 19 的 findDOMNode 的问题 ([#67850](https://github.com/metabase/metabase/issues/67850))
- 修复用户在 metabase-browser 中没有“初始集合”访问权限时在探索界面卡死的问题 ([#66769](https://github.com/metabase/metabase/issues/66769))

**运维**

- 修复在已同步集合中软删除条目后立即永久删除时，远程同步未识别出变更状态的问题 ([#65977](https://github.com/metabase/metabase/issues/65977))
- 修复序列化不存在的集合实体 ID 时指向根集合（Our Analytics）的问题 ([#61227](https://github.com/metabase/metabase/issues/61227))

**内容组织**

- 修复 v57 中 ‘api/collection/root/items’ 出现严重性能退化的问题 ([#68009](https://github.com/metabase/metabase/issues/68009))

**查询**

- 修复不支持模型持久化时提示信息不够清晰的问题 ([#63712](https://github.com/metabase/metabase/issues/63712))

**可视化**

- 修复漏斗图可视化中第一步数值小于后续步骤时图形被裁剪的问题 ([#67932](https://github.com/metabase/metabase/issues/67932))
- 修复图表副标题无法显示的问题 ([#66055](https://github.com/metabase/metabase/issues/66055))
- 修复表格可视化中“按周”的时间分组字段未遵循格式设置的问题 ([#22359](https://github.com/metabase/metabase/issues/22359))

## Metabase 57.8

[官方更新日志](https://www.metabase.com/changelog/57#metabase-578)

### 升级 | 57.8

#### Metabase 开源版 | 57.8

- Docker 镜像：[`metabase/metabase:v0.57.8.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.57.8.x/metabase.jar)

#### Metabase 商业版 | 57.8

- Docker 镜像：[`metabase/metabase-enterprise:v1.57.8.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.57.8.x/metabase.jar)

### 改进 | 57.8

**Metabot**

- 全新“AI 探索”页面，专为自然语言查询而优化。
  - 启用 Metabot 附加组件后，“+ 新建”菜单中将新增一个选项：+ 新建 > AI 探索。
  - 该页面上的 AI 专门针对真实数据问答进行了优化，直接输入类似“上个季度我们有多少笔订单？”的问题即可。
- AI 驱动的 SQL 生成。
  - 启用 Metabot 附加组件后，可前往 SQL 编辑器并使用 Ctrl/CMD + Shift + I 指示 Metabot 生成所需 SQL。
  - 可以继续与 Metabase 协作持续编辑 SQL，并自行选择接受或拒绝 Metabot 的修改。

**其他**

- 新增澳大利亚区域的云托管支持 ([#41339](https://github.com/metabase/metabase/issues/41339))
- 创建者没有下载权限时禁止添加附件 ([#66827](https://github.com/metabase/metabase/issues/66827))
- 多项降低内存溢出（OOM）错误的改进 ([#67733](https://github.com/metabase/metabase/issues/67733), [#67482](https://github.com/metabase/metabase/issues/67482), [#67455](https://github.com/metabase/metabase/issues/67455))

### 错误修复 | 57.8

**管理**

- 修复对非 MySQL 或 Postgres 数据库未禁用“编辑表数据”选项的问题 ([#65901](https://github.com/metabase/metabase/issues/65901))
- 修复无法对示例问题“Product category orders per age group”中的字段进行分箱的问题 ([#64391](https://github.com/metabase/metabase/issues/64391))
- 修复拥有“管理表元数据”权限仍不足以触发同步或扫描的问题 ([#64096](https://github.com/metabase/metabase/issues/64096))
- 修复已停用的表仍显示在已连接侧栏中的问题 ([#28241](https://github.com/metabase/metabase/issues/28241))
- 修复令牌检查端点不可路由时应用无法加载的问题 ([#67697](https://github.com/metabase/metabase/issues/67697))

**数据库**

- 修复 BigQuery 不兼容域名提取正则表达式的问题 ([#63822](https://github.com/metabase/metabase/issues/63822))

**嵌入**

- 修复 Metabase 部署在子路径下时 iframe 可能损坏的问题 ([#67642](https://github.com/metabase/metabase/issues/67642))
- 修复启用了 Cross-Origin-Embedder-Policy（COEP）的站点中静态嵌入与交互式嵌入失败的问题 ([#67409](https://github.com/metabase/metabase/issues/67409))
- 修复 Embedded Analytics JS 探索嵌入中，表未配置外键时缺少可关联字段的问题 ([#66610](https://github.com/metabase/metabase/issues/66610))
- 修复交互式嵌入中 iframe 闪烁（先以深色主题加载再切换为浅色主题）的问题 ([#66544](https://github.com/metabase/metabase/issues/66544))

**内容组织**

- 修复 API tree 端点忽略 collection-id 参数的问题 ([#60968](https://github.com/metabase/metabase/issues/60968))
- 修复序列化导出不包含自定义主页的问题 ([#38969](https://github.com/metabase/metabase/issues/38969))

**查询**

- 修复查询包含两个相同别名的隐式关联时报错的问题 ([#67411](https://github.com/metabase/metabase/issues/67411))
- 修复升级至 57 后公开仪表板缓存命中率下降（缓存未命中）并导致数据库查询成本上升的问题 ([#67485](https://github.com/metabase/metabase/issues/67485))
- 修复从 57 变更至 56 后枚举列筛选失效的问题（影响 1 个云实例） ([#67440](https://github.com/metabase/metabase/issues/67440))
- 修复内部重映射导致通过模型出现外部重映射列的问题 ([#67128](https://github.com/metabase/metabase/issues/67128))
- 修复从 56 升级至 57 时部分自定义表达式丢失的问题 ([#67027](https://github.com/metabase/metabase/issues/67027))
- 修复表包含多个指向同一列的外键列时筛选器显示错误值的问题 ([#65838](https://github.com/metabase/metabase/issues/65838))
- 修复日期选择器筛选器中“排除一天中的某小时”未遵循实例本地化设置的问题 ([#64269](https://github.com/metabase/metabase/issues/64269))
- 修复隐藏主键后，将其用作外键的查询报错 `Missing ::desired-alias->escaped for "ID"` 的问题 ([#64050](https://github.com/metabase/metabase/issues/64050))
- 修复在 Metabase 模型中将字段映射为外键时，若底层表中该字段未预先标记为指向目标表的外键则不生效的问题 ([#48427](https://github.com/metabase/metabase/issues/48427))
- 修复序列化遗漏卡片所依赖指标的问题 ([#67029](https://github.com/metabase/metabase/issues/67029))

**报表**

- 修复仪表板筛选器未遵循数值格式设置的问题 ([#62107](https://github.com/metabase/metabase/issues/62107))

**可视化**

- 修复在包含表格的页面切换浅色/深色模式时出现浅色与深色混杂的问题 ([#67017](https://github.com/metabase/metabase/issues/67017))
- 修复汇总块中的指标引用了日期字段时无法添加趋势线的问题 ([#62069](https://github.com/metabase/metabase/issues/62069))
- 修复列的展开文本仅在默认列宽下可见的问题 ([#35198](https://github.com/metabase/metabase/issues/35198))

## Metabase 57.7

[官方更新日志](https://www.metabase.com/changelog/57#metabase-577)

### 升级 | 57.7

#### Metabase 开源版 | 57.7

- Docker 镜像：[`metabase/metabase:v0.57.7.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.57.7.x/metabase.jar)

#### Metabase 商业版 | 57.7

- Docker 镜像：[`metabase/metabase-enterprise:v1.57.7.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.57.7.x/metabase.jar)

### 改进 | 57.7

- 支持从 v58 向 v57 进行远程同步导入 ([#66895](https://github.com/metabase/metabase/issues/66895))
- 性能与可观测性改进 ([#66955](https://github.com/metabase/metabase/issues/66955), [#66903](https://github.com/metabase/metabase/issues/66903), [#66404](https://github.com/metabase/metabase/issues/66404))

### 错误修复 | 57.7

**管理**

- 修复深色模式下退出再登录后，账户设置中的主题偏好重置为“使用系统默认”的问题 ([#66874](https://github.com/metabase/metabase/issues/66874))
- 修复查询引用另一张启用了列级安全（CLS）的表中的字段时失败的问题 ([#66781](https://github.com/metabase/metabase/issues/66781))
- 修复停用用户操作提示容易产生误导的问题 ([#66599](https://github.com/metabase/metabase/issues/66599))
- 修复无法选择所属数据库无数据权限的“已保存的问题”的问题 ([#13347](https://github.com/metabase/metabase/issues/13347))
- 修复深色模式下 CORS 弹出框白底白字的问题 ([#66889](https://github.com/metabase/metabase/issues/66889))

**嵌入**

- [SDK] 修复以字符串形式传入数字 ID 时，嵌入的 InteractiveDashboard / InteractiveQuestion 无法下钻的问题 ([#66807](https://github.com/metabase/metabase/issues/66807))
- [静态嵌入] 修复静态嵌入 CSV 下载未应用 `MB_DOWNLOAD_ROW_LIMIT` 上限的问题 ([#66545](https://github.com/metabase/metabase/issues/66545))

**运维**

- 修复远程同步键排序不一致的问题 ([#66739](https://github.com/metabase/metabase/issues/66739))
- 修复包含 `relativeDateTime` 的旧版查询反序列化失败并提示权限错误的问题 ([#66121](https://github.com/metabase/metabase/issues/66121))

**内容组织**

- 修复包含自动换行文本的表格在文档中显示异常的问题 ([#64834](https://github.com/metabase/metabase/issues/64834))

**查询**

- 修复 MongoDB 原生问题中“预览查询”输出难以阅读的问题 ([#66886](https://github.com/metabase/metabase/issues/66886))
- 修复从仪表板中的散点图下钻时报错的问题 ([#66721](https://github.com/metabase/metabase/issues/66721))
- 修复聚合后对自定义列执行下钻时报错提示不够优雅的问题 ([#66715](https://github.com/metabase/metabase/issues/66715))
- 修复查询预览将已注释内容显示为未注释状态的问题 ([#66690](https://github.com/metabase/metabase/issues/66690))

**可视化**

- 修复浅色主题下条形图上的百分比标签不可见的问题 ([#66581](https://github.com/metabase/metabase/issues/66581))

## Metabase 57.6

[官方更新日志](https://www.metabase.com/changelog/57#metabase-576)

### 升级 | 57.6

#### Metabase 开源版 | 57.6

- Docker 镜像：[`metabase/metabase:v0.57.6.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.57.6.x/metabase.jar)

#### Metabase 商业版 | 57.6

- Docker 镜像：[`metabase/metabase-enterprise:v1.57.6.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.57.6.x/metabase.jar)

### 改进 | 57.6

**数据库**

- Druid JDBC：在 JSON 展开查询中跳过过长的值 ([#46137](https://github.com/metabase/metabase/issues/46137))

**嵌入**

- 修复嵌入配置设置中的文档链接地址 ([#66460](https://github.com/metabase/metabase/issues/66460))
- 将命令面板项从“create new embed”重命名为“embed” ([#66457](https://github.com/metabase/metabase/issues/66457))

**其他**

- 移除云端用于禁用匿名分析的开关 ([#66469](https://github.com/metabase/metabase/issues/66469))
- 修改设置时写入有效期为 5 分钟的更新时间戳 Cookie ([#66338](https://github.com/metabase/metabase/issues/66338))
- 用户取消查询时不再记录堆栈跟踪日志 ([#66292](https://github.com/metabase/metabase/issues/66292))
- 原生查询解析支持包含相互依赖 CTE 的查询 ([#66139](https://github.com/metabase/metabase/issues/66139))
- 将 Library 重命名为 Synced Collection ([#65447](https://github.com/metabase/metabase/issues/65447))
- 将卡片或仪表板设为公开或取消公开时记录事件 ([#64582](https://github.com/metabase/metabase/issues/64582))

### 错误修复 | 57.6

**数据库**

- 修复 Postgres 中被视为布尔值的 BIT 类型列在筛选器与布尔类型比较时出现类型错误的问题 ([#31857](https://github.com/metabase/metabase/issues/31857))
- 修复 ClickHouse 参数化视图在执行 sync-fields 时失败的问题 ([#66395](https://github.com/metabase/metabase/issues/66395))
- 修复连接 Athena 时仍强制要求填写 S3 暂存目录的问题 ([#60942](https://github.com/metabase/metabase/issues/60942))
- 修复 MySQL JSON 展开使用 JSON_EXTRACT() 而非 JSON_UNQUOTE(JSON_EXTRACT()) 的问题 ([#61408](https://github.com/metabase/metabase/issues/61408))

**嵌入**

- [静态嵌入] 修复深色模式下静态嵌入出现黑色背景而非透明背景的问题 ([#66585](https://github.com/metabase/metabase/issues/66585))
- [静态嵌入] 修复未指定主题的静态嵌入默认采用深色模式（或系统设置）的问题 ([#66253](https://github.com/metabase/metabase/issues/66253))
- [SDK] 修复 CLI 快速入门在配置数据沙箱时失败的问题 ([#65445](https://github.com/metabase/metabase/issues/65445))

**内容组织**

- 修复在文档评论中 @ 提及用户时导致文档崩溃的问题 ([#66447](https://github.com/metabase/metabase/issues/66447))
- 修复集合名称字符长度限制不一致的问题 ([#64257](https://github.com/metabase/metabase/issues/64257))

**查询**

- 修复在“查看 SQL”中难以全选 SQL 进行复制粘贴的问题 ([#66723](https://github.com/metabase/metabase/issues/66723))
- 修复非英语区域设置下“一年中的第几周”无代码聚合失败的问题 ([#66658](https://github.com/metabase/metabase/issues/66658))
- 修复升级至 v57 后包含关联模型的指标和问题因生成无效 SQL 而失败的问题 ([#66464](https://github.com/metabase/metabase/issues/66464))
- 修复日期选择器筛选器未能正确遵循浏览器语言设置的问题 ([#65480](https://github.com/metabase/metabase/issues/65480))
- 修复点击弹窗遮罩或点击返回关闭问题缓存设置时未显示未保存更改警告的问题 ([#53825](https://github.com/metabase/metabase/issues/53825))

**可视化**

- 修复仪表盘图（Gauge）可视化范围节点在输入框失焦时被转换为整数的问题 ([#66686](https://github.com/metabase/metabase/issues/66686))
- 修复在条形图中重命名系列导致可视化异常的问题 ([#66490](https://github.com/metabase/metabase/issues/66490))

**其他**

- 修复文档包含 Metabot 区块时公开分享页面无法加载的问题 ([#66564](https://github.com/metabase/metabase/issues/66564))
- 修复语义搜索对“cloud”等部分搜索词失效的问题 ([#66712](https://github.com/metabase/metabase/issues/66712))
- 修复 v57 在 Firefox 中默认启用深色模式的问题 ([#65665](https://github.com/metabase/metabase/issues/65665))
- 修复每次实例重启后“上传 CSV”默认被重置为 Metabase Cloud Storage 的问题 ([#66594](https://github.com/metabase/metabase/issues/66594))

## Metabase 57.5

[官方更新日志](https://www.metabase.com/changelog/57#metabase-575)

### 升级 | 57.5

#### Metabase 开源版 | 57.5

- Docker 镜像：[`metabase/metabase:v0.57.5.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.57.5.x/metabase.jar)

#### Metabase 商业版 | 57.5

- Docker 镜像：[`metabase/metabase-enterprise:v1.57.5.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.57.5.x/metabase.jar)

### 改进 | 57.5

- 在与导出版本不同的 Metabase 版本上运行序列化导入时提示错误或警告 ([#65310](https://github.com/metabase/metabase/issues/65310))
- 修复使用自定义字体时升级引导按钮错位及步骤卡片溢出的问题 ([#66443](https://github.com/metabase/metabase/issues/66443))
- 更新水印 SVG 颜色与不透明度 ([#66339](https://github.com/metabase/metabase/issues/66339))
- 在列表视图中遵循“显示迷你条形图”设置 ([#66012](https://github.com/metabase/metabase/issues/66012))

### 错误修复 | 57.5

**管理**

- 修复 sync-fields 连接在 5 分钟后关闭并导致表列更新失败的问题 ([#64976](https://github.com/metabase/metabase/issues/64976))
- 修复从 56 升级至 57 后部分问题因“Query must include :database”报错失败的问题 ([#66199](https://github.com/metabase/metabase/issues/66199))

**报表**

- 修复因内联样式触发 CSP 违规导致 PDF 导出布局损坏的问题 ([#66234](https://github.com/metabase/metabase/issues/66234))
- 修复未配置通知渠道时非管理员用户创建订阅和告警看到的警告提示不完整的问题 ([#65526](https://github.com/metabase/metabase/issues/65526))

**可视化**

- 修复信息图标中工具提示背景消失的问题 ([#66034](https://github.com/metabase/metabase/issues/66034))
- [错误报告] 修复下载图表图片时颜色异常的问题 ([#64042](https://github.com/metabase/metabase/issues/64042))

**其他**

- 修复升级至 57 后所有内容均被标记为由 Metabase Internal 用户编辑的问题 ([#66365](https://github.com/metabase/metabase/issues/66365))

## Metabase 57.4

[官方更新日志](https://www.metabase.com/changelog/57#metabase-574)

### 升级 | 57.4

#### Metabase 开源版 | 57.4

- Docker 镜像：[`metabase/metabase:v0.57.4.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.57.4.x/metabase.jar)

#### Metabase 商业版 | 57.4

- Docker 镜像：[`metabase/metabase-enterprise:v1.57.4.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.57.4.x/metabase.jar)

### 改进 | 57.4

- 改善 Metabot 中 @ 提及功能的易用性体验 ([#66131](https://github.com/metabase/metabase/issues/66131))
- 为术语表（Glossary）新增使用情况分析统计 ([#65957](https://github.com/metabase/metabase/issues/65957))
- 确保远程同步设置中的“拉取更改”按钮不会被截断 ([#65932](https://github.com/metabase/metabase/issues/65932))
- [Metabot] 支持取消请求 ([#65511](https://github.com/metabase/metabase/issues/65511))
- 为“以文件形式附加结果”区域增加底部内边距 ([#62483](https://github.com/metabase/metabase/issues/62483))

### 错误修复 | 57.4

**数据库**

- 修复点击取消后 Metabase 未实际取消 BigQuery 作业的问题 ([#65916](https://github.com/metabase/metabase/issues/65916))
- 修复用户离开页面时 BigQuery 未停止查询的问题 ([#32027](https://github.com/metabase/metabase/issues/32027))

**嵌入**

- 修复标记地图问题在静态嵌入弹窗预览中不显示标记点的问题 ([#66026](https://github.com/metabase/metabase/issues/66026))
- 修复在静态嵌入预览的搜索框中无法搜索参数值的问题 ([#65996](https://github.com/metabase/metabase/issues/65996))

**查询**

- 修复数据库搜索下拉框缺少空状态提示的问题 ([#66089](https://github.com/metabase/metabase/issues/66089))
- 修复 57.1 中带参数的 SQL 问题保存后执行失败，但在仪表板中和保存前均可正常运行的问题 ([#65714](https://github.com/metabase/metabase/issues/65714))

**报表**

- 修复布尔类型仪表板筛选器缺少德语翻译的问题 ([#64982](https://github.com/metabase/metabase/issues/64982))

**可视化**

- 修复非秒级粒度的时间戳字段缺少时间序列选项的问题 ([#66148](https://github.com/metabase/metabase/issues/66148))

**其他**

- 修复添加筛选条件后搜索分页未重置，导致搜索结果错误或缺失的问题 ([#65501](https://github.com/metabase/metabase/issues/65501))

### 已修复 | 57.4

经确认已在先前版本中修复的问题。

### 底层改进 | 57.4

**其他**

- 仅在 master 和 release 分支上运行 JAR 健康检查 ([#66237](https://github.com/metabase/metabase/issues/66237))
- 改进已跳过 SDK 测试的处理方式 ([#66211](https://github.com/metabase/metabase/issues/66211))
- 修复 SDK host-apps 拉取 uberjar 的问题 ([#66194](https://github.com/metabase/metabase/issues/66194))
- 使用正确的 Action 拉取 uberjar ([#66165](https://github.com/metabase/metabase/issues/66165))
- 清理 backend-test 测试矩阵 ([#66158](https://github.com/metabase/metabase/issues/66158))
- 并行构建 Embedding SDK 包与 uberjar ([#66122](https://github.com/metabase/metabase/issues/66122))
- 合并嵌入相关 CI 工作流 ([#66075](https://github.com/metabase/metabase/issues/66075))
- 精简 Cypress（Node.js）模块运行器输出 ([#65881](https://github.com/metabase/metabase/issues/65881))

## Metabase 57.3

[官方更新日志](https://www.metabase.com/changelog/57#metabase-573)

### 升级 | 57.3

#### Metabase 开源版 | 57.3

- Docker 镜像：[`metabase/metabase:v0.57.3.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.57.3.x/metabase.jar)

#### Metabase 商业版 | 57.3

- Docker 镜像：[`metabase/metabase-enterprise:v1.57.3.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.57.3.x/metabase.jar)

### 改进 | 57.3

**管理**

- 优化审计日志中表编辑事件的名称：`table-data-event` ([#65907](https://github.com/metabase/metabase/issues/65907))

**数据库**

- 在 Snowflake 中改用更具体的筛选函数 `Contains`、`Not contains`、`Start with` 和 `End with` 替代 `LIKE` 以支持排序规则（Collation） ([#50233](https://github.com/metabase/metabase/issues/50233))

**文档**

- 支持直接从文档中创建新问题 ([#65504](https://github.com/metabase/metabase/issues/65504))
- 为文档新增链接编辑功能 ([#65399](https://github.com/metabase/metabase/issues/65399))
- 在文档标题中按回车键时将光标移至文档正文 ([#65732](https://github.com/metabase/metabase/issues/65732))
- 在文档中重新排列图表顺序时保留图表宽度 ([#65768](https://github.com/metabase/metabase/issues/65768))
- 当查看者无权访问智能链接中的内容时显示“无访问权限”，不再阻塞整篇文档加载 ([#65609](https://github.com/metabase/metabase/issues/65609))

**嵌入**

*SDK*：

- 临时隐藏不兼容提示横幅 ([#65813](https://github.com/metabase/metabase/issues/65813))
- 将 SDK 打包代码移至 oss 目录 ([#65753](https://github.com/metabase/metabase/issues/65753))
- 将集合浏览器组件中的删除按钮文案更新为“移至回收站” ([#65688](https://github.com/metabase/metabase/issues/65688))

*Embedded Analytics JS*：

- 将集合浏览器组件中的删除按钮文案更新为“移至回收站” ([#65688](https://github.com/metabase/metabase/issues/65688))
- Embedded Analytics JS 向导应派生出更浅的仪表板背景色 ([#65547](https://github.com/metabase/metabase/issues/65547))

**性能优化**

- [性能] 优化 `add-alias-info` 中的平方级复杂度查找 ([#65595](https://github.com/metabase/metabase/issues/65595))
- [性能] 移除 SQL 驱动中多余的 MBQL 4 -> 5 -> 4 往返转换 ([#65509](https://github.com/metabase/metabase/issues/65509))

**可视化**

- 将仪表盘图（Gauge）可视化的标签占位文字更新为“可选（Optional）” ([#65989](https://github.com/metabase/metabase/issues/65989))

**Metabot**

*当前处于测试阶段*

- Metabot 工具端点支持 MBQL5 ([#65844](https://github.com/metabase/metabase/issues/65844))
- 真正实现请求取消功能 ([#65660](https://github.com/metabase/metabase/issues/65660))
- 支持 Metabot 请求取消 ([#65538](https://github.com/metabase/metabase/issues/65538))
- 修复在 Metabot 上下文中填充 `:used_tables` 的逻辑 ([#65787](https://github.com/metabase/metabase/issues/65787))
- Metabot：处理并向下传播请求取消信号 ([#65461](https://github.com/metabase/metabase/issues/65461))

### 错误修复 | 57.3

**管理**

- 修复 57.2 执行 BackfillDependencies 期间 Pod 不断重启的问题 ([#65743](https://github.com/metabase/metabase/issues/65743))
- 修复启用行列级安全（RCLS）时，对带自定义外键显示值的隐式关联列进行聚合报错的问题 ([#65726](https://github.com/metabase/metabase/issues/65726))

**数据库**

- BigQuery：修复包含空格的自定义表达式在排序时报错的问题 ([#65893](https://github.com/metabase/metabase/issues/65893))

**嵌入**

*SDK*：

- SDK：修复 EditableDashboard 有时未能显示正确标签页的问题 ([#65802](https://github.com/metabase/metabase/issues/65802))
- SDK：修复当主题 `dashboard.background` 设为“transparent”时，将 SDK 仪表板导出为 PDF 背景变黑的问题 ([#65846](https://github.com/metabase/metabase/issues/65846))

*静态 / 公开嵌入*：

- 修复公开嵌入中主题不再生效的问题 ([#65731](https://github.com/metabase/metabase/issues/65731))
- 修复 `last_used_param_values` 包含静态/公开嵌入上所设筛选器（含锁定筛选器）的问题 ([#57765](https://github.com/metabase/metabase/issues/57765))

**内容组织**

- 修复上传 CSV 至云存储 20–30 分钟后失效的问题 ([#65945](https://github.com/metabase/metabase/issues/65945))
- 修复部分词搜索有时未能返回预期结果的问题 ([#60649](https://github.com/metabase/metabase/issues/60649))

**查询**

- 修复升级至 57.1 后仪表板筛选器显示为搜索框而非下拉框的问题 ([#65713](https://github.com/metabase/metabase/issues/65713))
- 修复通过可视化器合并含 SQL 变量的原生问题并将仪表板与卡片筛选器均绑定至该 SQL 变量时完全失效的问题 ([#64135](https://github.com/metabase/metabase/issues/64135))

**报表**

- 修复 Metabase 0.57.2 中仪表板筛选器异常的问题 ([#65798](https://github.com/metabase/metabase/issues/65798))
- 修复仪表板侧栏调用 `/api/search` 返回其他仪表板内部卡片从而导致报错的问题 ([#64862](https://github.com/metabase/metabase/issues/64862))

**其他**

- 修复点击管理页面 Logo 报错的问题 ([#65543](https://github.com/metabase/metabase/issues/65543))

## Metabase 57.2

[官方更新日志](https://www.metabase.com/changelog/57#metabase-572)

### 升级 | 57.2

#### Metabase 开源版 | 57.2

- Docker 镜像：[`metabase/metabase:v0.57.2.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.57.2.x/metabase.jar)

#### Metabase 商业版 | 57.2

- Docker 镜像：[`metabase/metabase-enterprise:v1.57.2.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.57.2.x/metabase.jar)

### 改进 | 57.2

**嵌入**

- [SDK] 将 `getNoDataIllustration` 和 `getNoObjectIllustration` 移至 `MetabaseGlobalPluginsConfig` ([#65590](https://github.com/metabase/metabase/issues/65590))

**可视化**

- 更新仪表盘图（Gauge）颜色设置的界面观感 ([#65552](https://github.com/metabase/metabase/issues/65552))
- 范围条件格式改用透明背景而非白色背景 ([#65426](https://github.com/metabase/metabase/issues/65426))

**Metabot**

*当前处于测试阶段*

- 新增 Metabot `/debug` 模式以展示工具调用过程 ([#64811](https://github.com/metabase/metabase/issues/64811))
- 若干杂项错误修复 ([#65255](https://github.com/metabase/metabase/issues/65255))

**其他**

- 将“添加到仪表板”弹窗替换为轻提示（Toast） ([#65400](https://github.com/metabase/metabase/issues/65400))
- 路径变化时自动关闭新建弹窗 ([#65472](https://github.com/metabase/metabase/issues/65472))

### 错误修复 | 57.2

**管理**

- 修复权限页面中树形项无法折叠的问题 ([#65610](https://github.com/metabase/metabase/issues/65610))
- 修复深色模式下包含 Google 登录框的 SSO 登录页样式退化的问题 ([#65600](https://github.com/metabase/metabase/issues/65600))

**数据库**

- 修复 Postgres `bytea` 列在问题结果中被截断为仅显示前 4 个字节的问题 ([#30671](https://github.com/metabase/metabase/issues/30671))

**嵌入**

- 修复 `SaveQuestionModal` 未将实体 ID 作为目标集合 ID 处理的问题 ([#64584](https://github.com/metabase/metabase/issues/64584))

**查询**

- 修复移除查询阶段后笔记本编辑器显示过多按钮的问题 ([#45041](https://github.com/metabase/metabase/issues/45041))
- 修复关联超过 2 张表时未显示“先前结果”选项的问题 ([#41607](https://github.com/metabase/metabase/issues/41607))

## Metabase 57.1

[官方更新日志](https://www.metabase.com/changelog/57#metabase-571)

### 本版有哪些更新？ | 57.1

- [新功能](https://www.metabase.com/changelog/57#new-features--571)
- [嵌入式分析更新](https://www.metabase.com/changelog/57#embedded-analytics--571)
- [改进](https://www.metabase.com/changelog/57#enhancements--571)
- [错误修复](https://www.metabase.com/changelog/57#bug-fixes--571)

### 升级 | 57.1.x

#### Metabase 开源版 | 57.1.x

- Docker 镜像：[`metabase/metabase:v0.57.1.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.57.1.x/metabase.jar)

#### Metabase 商业版 | 57.1

- Docker 镜像：[`metabase/metabase-enterprise:v1.57.1.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.57.1.x/metabase.jar)

### 新功能 | 57.1

- [远程同步](https://www.metabase.com/docs/v0.57/installation-and-operation/remote-sync)（仅限 Pro/Enterprise）
  - 将 Metabase 实例与 GitHub 仓库同步，以推送和拉取变更。
  - 可以配置“开发”Metabase 实例将变更推送至 GitHub 仓库，再配置只读的“生产”实例自动从同一仓库拉取变更。
  - 支持选择同步分支，并启用基于 PR 评审的工作流。
  - 前往**管理设置 > 远程同步**即可开始使用。
- [深色模式](https://www.metabase.com/docs/v0.57/configuring-metabase/appearance#dark-mode) ([#9203](https://github.com/metabase/metabase/issues/9203))。
  - 用户级设置，可在深色模式下使用 Metabase。
  - 前往**账户设置**启用，或打开命令面板（Ctrl/Cmd + K）输入“dark mode”。
- [检查损坏的依赖项](https://www.metabase.com/docs/v0.57/questions/introduction#checking-for-breaking-changes)（仅限 Pro/Enterprise）
  - 修改问题或模型（如删除或重命名被其他实体引用的列）可能破坏其他问题时，系统将给出提示并列出全部受影响的实体。
- [文档](https://www.metabase.com/docs/v0.57/documents/introduction)（仅限 Pro/Enterprise）
  - 文档支持将文本、图表与其他内容组合起来，用数据讲述完整故事。
  - 可在文档中发表评论并 @ 提及他人。
  - 前往 **+ 新建 > 文档**即可试用。
- [可编辑表](https://www.metabase.com/docs/v0.57/data-modeling/editable-tables)（仅限 Pro/Enterprise）
  - 支持直接在 Metabase 中编辑数据库表内的数据。
  - 适用于 Postgres 和 MySQL。
  - 点击左侧栏中的**数据库**，悬停在表上并点击铅笔图标即可编辑。
- [SQL 片段支持变量](https://www.metabase.com/docs/v0.57/questions/native-editor/snippets#sql-parameters-in-snippets) ([#14545](https://github.com/metabase/metabase/issues/14545))
  - 支持在 SQL 片段中包含筛选器和时间分组参数，从而在多条 SQL 查询间复用。
- [进度条动态目标](https://www.metabase.com/docs/v0.57/questions/visualizations/progress-bar#set-goal-for-a-progress-bar)
  - 可选择某一列作为进度条的目标值，不再局限于固定常量目标。
- [术语表（Glossary）](https://www.metabase.com/docs/v0.57/exploration-and-organization/data-model-reference#glossary)
  - 在数据参考中新增区域，用于定义“ARR”等常用业务术语。
  - Metabot AI 会结合术语表理解您的数据。

### 嵌入式分析 | 57.1

*嵌入中心（Embedding Hub）* ([#62986](https://github.com/metabase/metabase/issues/62986))。

- 提供分步式嵌入配置引导。
- 如果在实例初始化时将使用场景选为“嵌入”，可在首页直接访问，也可前往管理 > 嵌入 > 设置。
- 集中管理各项嵌入设置（管理 > 嵌入）。

*Embedded Analytics JS*

- [Embedded Analytics JS](https://www.metabase.com/docs/v0.57/embedding/embedded-analytics-js) 新增组件：
  - Metabot / AI 聊天
  - 集合浏览器

*Embedded Analytics SDK*

- **破坏性变更**：简化了 `mapQuestionClickActions` 插件中 `clicked` 对象的数据结构。`data` 现改为键值对对象而非数组，旧结构仍可通过 `raw.data` 访问。具体变更见[此处](https://github.com/metabase/metabase/pull/64425/files#diff-9217747eb51088962cd98c91f22fa891fca59bc5fa8b478180488725d97d5ed1R8-R26)。
- Embedding SDK 新增点击行为选项：
  - 通过 `mapClickActions` 插件在点击单元格时执行自定义操作
  - 通过 `handleLinks` 插件自定义点击链接时的行为
- [`MetabotQuestion` AI 聊天](https://www.metabase.com/docs/v0.57/embedding/sdk/ai-chat)新增布局选项：可设置将聊天窗口显示在结果下方或侧边
- 支持在[集合浏览器](https://www.metabase.com/docs/v0.57/embedding/sdk/collections)中归档项目
- 在 InteractiveQuestion 和 StaticQuestion 中使用 SqlParametersList 组件显示 SQL 参数 ([#64187](https://github.com/metabase/metabase/issues/64187))
- Embedding SDK 现随 Metabase 主程序一同打包，以提供更好的版本兼容性。技术细节见 [#60554](https://github.com/metabase/metabase/issues/60554)。

<details>
<summary>更多嵌入相关改进</summary>

- Embedded Analytics JS：支持通过 `fetchRequestToken` 自定义获取 JWT 认证刷新令牌的方式 ([#64004](https://github.com/metabase/metabase/issues/64004))
- 无论是否启用 SDK，均为 localhost 发送 CORS 响应头 ([#61747](https://github.com/metabase/metabase/issues/61747))
- 在嵌入弹窗中以嵌入流程替换交互式嵌入卡片 ([#63942](https://github.com/metabase/metabase/issues/63942))
- 将 SameSite Cookie 设置从交互式嵌入移至安全标签页 ([#64533](https://github.com/metabase/metabase/issues/64533))
- 在命令面板中新增“New embed”选项以打开 Embedded Analytics JS 配置向导 ([#63944](https://github.com/metabase/metabase/issues/63944))
- SDK：在 API 响应中添加 `x-metabase-version` 响应头 ([#61799](https://github.com/metabase/metabase/issues/61799))
- SDK：调整 StaticQuestion 与 SqlParametersList 的视觉样式 ([#64313](https://github.com/metabase/metabase/issues/64313))
- SDK：修复 SDK 中参数的类型用法 ([#63918](https://github.com/metabase/metabase/issues/63918))
- SDK：改进 `mapQuestionClickActions`，提供实用上下文而非 Metabase 内部上下文 ([#63344](https://github.com/metabase/metabase/issues/63344))
- 优化 Embedded Analytics JS 向导的界面设计 ([#65113](https://github.com/metabase/metabase/issues/65113), [#64895](https://github.com/metabase/metabase/issues/64895))

</details>

### 改进 | 57.1

- 为以下数据库启用[数据库路由](https://www.metabase.com/docs/v0.57/permissions/database-routing)：
  - Snowflake
  - ❗ **已于 57.2.7 回退**：ClickHouse。
- 模型新增[列表视图](https://www.metabase.com/docs/v0.57/data-modeling/models#model-list-view)
  - 以更简洁的卡片式布局呈现数据行，突出展示关键字段。
- 全新[详情视图](https://www.metabase.com/docs/v0.57/exploration-and-organization/exploration#view-details-of-a-record)
  - 可在侧边抽屉或独立页面中更便捷地查看记录详情，每条记录均拥有唯一 URL。
- 改进仪表板中图表的视觉观感
  - 统一字号规范，减少网格线和刻度线带来的视觉干扰，并调整饼图图例位置等。
  - 具体改动见 [#62610](https://github.com/metabase/metabase/issues/62610)、[#64308](https://github.com/metabase/metabase/issues/64308)。
- 提供本地货币格式作为可选项 ([#23786](https://github.com/metabase/metabase/issues/23786))
- 精简命令面板：从初始界面移除命令和 Metabot 聊天，仅展示最近访问的项目等；要使用命令直接输入即可（例如“New question”）。
- 移除全屏仪表板的夜间模式切换按钮。在 Metabase 内请改用全新的深色模式，或在公开分享的仪表板 URL 中使用 `#theme=night` 参数。

<details>
<summary>更多改进……</summary>

**数据库**

- 支持在连接 Athena 时指定数据库 ([#62183](https://github.com/metabase/metabase/issues/62183))
- 调整 c3p0 连接校验策略，避免周期性唤醒无服务器（Serverless）数据库 ([#58373](https://github.com/metabase/metabase/issues/58373))

**查询**

- 尝试将简单表达式用作聚合函数时显示更友好的错误提示 ([#61893](https://github.com/metabase/metabase/issues/61893))

**可视化**

- 修复受沙箱保护的表中带整型分组列的透视表无法导出为格式化 XLSX 的问题 [#63196](https://github.com/metabase/metabase/issues/63196)
- 将折线图、柱状图、面积图和散点图的垂直图例移至右侧 ([#62270](https://github.com/metabase/metabase/issues/62270))
- 在表格可视化中保留空白字符 ([#30351](https://github.com/metabase/metabase/issues/30351))

**其他**

- 修复 API 端点有时返回堆栈跟踪信息的问题 ([#23083](https://github.com/metabase/metabase/issues/23083))
- 为令牌检查增加宽限期 ([#64938](https://github.com/metabase/metabase/issues/64938)) ([#65208](https://github.com/metabase/metabase/issues/65208))
- 不将应用数据库未初始化的错误计入熔断器 ([#65300](https://github.com/metabase/metabase/issues/65300))
- 修复建议提示词 Schema 并补充测试 ([#65299](https://github.com/metabase/metabase/issues/65299))
- 将问题中的“创建告警”从“分享”移至三点菜单 ([#64510](https://github.com/metabase/metabase/issues/64510))
- 不再自动隐藏名为 Sessions 的表 ([#63949](https://github.com/metabase/metabase/issues/63949))
- 为通过初始化邀请加入的用户使用独立的邮件内容 ([#63778](https://github.com/metabase/metabase/issues/63778))
- 实体未处于加载状态时，不再在序列化日志中输出“Loading …” ([#64461](https://github.com/metabase/metabase/issues/64461))
- 当存在“public” Schema 时，X-ray 始终优先使用该 Schema ([#62285](https://github.com/metabase/metabase/issues/62285))
- 新增 `rename-tables!` 驱动方法 ([#63302](https://github.com/metabase/metabase/issues/63302))

**体验优化**

- 修复命令面板中过大的副文本元素样式 ([#65369](https://github.com/metabase/metabase/issues/65369))
- 移除将问题移入所属仪表板选项上的“new”徽章 ([#65485](https://github.com/metabase/metabase/issues/65485))
- 在升级页面展示经过整理筛选的更新日志 ([#62943](https://github.com/metabase/metabase/issues/62943))
- 在初始化流程中使用语言选择器替代原有的语言选择步骤 ([#63584](https://github.com/metabase/metabase/issues/63584))
- 将云端初始化流程布局还原为与自托管初始化流程一致 ([#63577](https://github.com/metabase/metabase/issues/63577))
- 当“仅复制仪表板”操作不可用时，在仪表板复制弹窗中隐藏该选项 ([#64559](https://github.com/metabase/metabase/issues/64559))
- 将 X-ray 保存为仪表板后，在“已保存”按钮旁显示“查看”链接 ([#64265](https://github.com/metabase/metabase/issues/64265))
- 改进“添加数据库”页面 ([#62927](https://github.com/metabase/metabase/issues/62927), [#64213](https://github.com/metabase/metabase/issues/64213), [#63887](https://github.com/metabase/metabase/issues/63887), [#63818](https://github.com/metabase/metabase/issues/63818), [#63499](https://github.com/metabase/metabase/issues/63499), [#63491](https://github.com/metabase/metabase/issues/63491), [#63420](https://github.com/metabase/metabase/issues/63420), [#62956](https://github.com/metabase/metabase/issues/62956), [#62121](https://github.com/metabase/metabase/issues/62121), [#62057](https://github.com/metabase/metabase/issues/62057), [#61163](https://github.com/metabase/metabase/issues/61163), [#62420](https://github.com/metabase/metabase/issues/62420))
- 在元数据页面添加指向表的链接 ([#61764](https://github.com/metabase/metabase/issues/61764))
- 配置自定义品牌色时将 Metabot 标志置灰 ([#64566](https://github.com/metabase/metabase/issues/64566))
- 简化 Metabot 图标 ([#65017](https://github.com/metabase/metabase/issues/65017))
- 移除已弃用的单选按钮表单 ([#64679](https://github.com/metabase/metabase/issues/64679))
- 点击已同步 Google Sheets 的通知时自动刷新页面 ([#64614](https://github.com/metabase/metabase/issues/64614))
- 统一实体信息侧边抽屉中所有标题的颜色 ([#63882](https://github.com/metabase/metabase/issues/63882))
- 优化管理设置中自定义地图的空状态展示 ([#63874](https://github.com/metabase/metabase/issues/63874))
- 修复仪表板订阅面板中“邮件已发送”按钮文字错位的问题 ([#63869](https://github.com/metabase/metabase/issues/63869))
- 调整模型和已保存问题标题中已验证徽章图标的大小与间距，使其更贴近文本 ([#63871](https://github.com/metabase/metabase/issues/63871))
- 将表元数据区域中字段卡片的悬停状态改为浅蓝色，避免与背景色相同 ([#63831](https://github.com/metabase/metabase/issues/63831))
- 优化 SQL 查询中“变量与参数”标签页的选项卡组件 ([#63829](https://github.com/metabase/metabase/issues/63829))
- 调整告警中目标线条件的文案表述 ([#63823](https://github.com/metabase/metabase/issues/63823))
- 在“人员”页面中改用选项卡而非单选按钮切换已启用/已停用用户 ([#63817](https://github.com/metabase/metabase/issues/63817))
- 当“筛选器设置”是仪表板上唯一的选项卡时不显示该选项卡标签 ([#63815](https://github.com/metabase/metabase/issues/63815))
- 更新用户邀请邮件设计 ([#63682](https://github.com/metabase/metabase/issues/63682))
- 调整旧版 SQL 生成按钮以切换 Metabot 聊天面板 ([#63554](https://github.com/metabase/metabase/issues/63554))
- 修复数据库同步/扫描按钮在同步失败时不显示失败状态的问题 ([#63301](https://github.com/metabase/metabase/issues/63301))
- 为工具提示设置最大宽度 ([#62277](https://github.com/metabase/metabase/issues/62277))
- 更新“自定义主页”弹窗界面 ([#62280](https://github.com/metabase/metabase/issues/62280))
- 在“分享”菜单的交互式嵌入区块中添加免费试用入口 ([#61714](https://github.com/metabase/metabase/issues/61714))
- 优化因权限不足触发操作失败时的错误提示信息 ([#62282](https://github.com/metabase/metabase/issues/62282))
- 初始化时自动重建缺失的索引表 ([#62278](https://github.com/metabase/metabase/issues/62278))
- 将 `send-server-version?` 设为 false，在响应头中隐藏服务器版本号 ([#57257](https://github.com/metabase/metabase/issues/57257))
- 基于 Lib 重新实现 `metabase.driver.common.parameters.*` ([#61158](https://github.com/metabase/metabase/issues/61158))
- 为内部工具/数据应用向 `metabase_field` 添加新列 ([#60263](https://github.com/metabase/metabase/issues/60263))
- 改进异常日志的上下文信息 ([#55909](https://github.com/metabase/metabase/issues/55909))

</details>

### 错误修复 | 57.1

**管理**

- 修复对 Our Analytics 没有集合访问权限的用户无法将文档保存至个人集合的问题 ([#64935](https://github.com/metabase/metabase/issues/64935))
- 修复更改品牌自定义颜色后需要手动刷新页面才生效的问题 ([#64685](https://github.com/metabase/metabase/issues/64685))
- 修复 Trino 连接上同步作业无法正常运行的问题 ([#64643](https://github.com/metabase/metabase/issues/64643))
- 修复 Metabase 使用情况分析中仪表板概览筛选器错误链接到“内容”而非“仪表板”的问题 ([#41684](https://github.com/metabase/metabase/issues/41684))
- 修复同步单张表时调用 `describe-database` 导致速度过慢的问题 ([#63266](https://github.com/metabase/metabase/issues/63266))
- 修复 ClickHouse 密码错误时的提示信息具有误导性的问题 ([#60228](https://github.com/metabase/metabase/issues/60228))
- 修复连接 Athena 时不支持设置完整主机名的问题 ([#51149](https://github.com/metabase/metabase/issues/51149))
- 修复未查看结果即保存卡片时会在 `view_log` 表中生成一条“浏览”记录的问题 ([#25847](https://github.com/metabase/metabase/issues/25847))
- 修复 Aurora MySQL 应用数据库在未使用 `SQL SECURITY INVOKER` 时无法创建使用情况分析视图的问题 ([#45641](https://github.com/metabase/metabase/issues/45641))
- 修复“复制”操作机制不一致且容易引起困惑的问题 ([#23857](https://github.com/metabase/metabase/issues/23857))

**数据库**

- 修复 MongoDB 表格可视化不显示包含 JSONObject 的列的问题 ([#63670](https://github.com/metabase/metabase/issues/63670))

**嵌入**

- [Embedded Analytics JS] 修复在开启操作系统深色模式偏好的设备上显示黑色背景的问题 ([#65533](https://github.com/metabase/metabase/issues/65533))
- [SDK] 修复 InteractiveDashboard 在空仪表板上渲染“添加图表”按钮且标题可编辑的问题 ([#65001](https://github.com/metabase/metabase/issues/65001))
- [SDK] 修复包含实体 ID 的仪表板中下钻与跳转到仪表板卡片失效的问题 ([#62953](https://github.com/metabase/metabase/issues/62953))
- [SDK] 修复“无结果”状态的自定义品牌图片未在嵌入场景中生效的问题 ([#64757](https://github.com/metabase/metabase/issues/64757))
- [SDK] 修复汇总和分组菜单中缺少悬停文字颜色的问题 ([#64477](https://github.com/metabase/metabase/issues/64477))
- [模块化嵌入] 修复 URL 类型列不可点击的问题 ([#63992](https://github.com/metabase/metabase/issues/63992))

**内容组织**

- 修复搜索实体（如客户名称）时有时指向过期实体，导致问题加载但侧面板返回 404 的问题 ([#65378](https://github.com/metabase/metabase/issues/65378))
- 修复最近访问中没有问题时菜单显示异常状态的问题 ([#62728](https://github.com/metabase/metabase/issues/62728))
- 修复模型与指标页面存在多余重定向的问题 ([#55166](https://github.com/metabase/metabase/issues/55166))
- 修复难以返回 SQL 片段根集合的问题 ([#63405](https://github.com/metabase/metabase/issues/63405))

**查询**

- 修复已删除的实体名称列仍出现在查询构建器列列表中的问题 ([#65207](https://github.com/metabase/metabase/issues/65207))
- 修复下钻操作存在性能问题的问题 ([#64705](https://github.com/metabase/metabase/issues/64705))
- 修复日期范围选择器文本输入框与日历控件不同步的问题 ([#64602](https://github.com/metabase/metabase/issues/64602))
- 修复包含复杂数据类型的 Postgres 问题无法保存的问题 ([#64471](https://github.com/metabase/metabase/issues/64471))
- 修复嵌套问题未返回分箱信息的问题 ([#63662](https://github.com/metabase/metabase/issues/63662))
- 修复修正错误并重新运行查询后界面上的错误提示未消失的问题 ([#63410](https://github.com/metabase/metabase/issues/63410))
- 修复某些场景下嵌套问题生成无效 `GROUP BY` 子句的问题 ([#63245](https://github.com/metabase/metabase/issues/63245))
- 修复对聚合列排序不生效的问题 ([#62885](https://github.com/metabase/metabase/issues/62885))
- 修复仪表板筛选器作用于模型关联字段时偶尔报错的问题 ([#57596](https://github.com/metabase/metabase/issues/57596))
- 修复慢速网络下存在竞态条件，导致离开编辑器后 URL 中未清理原生查询参数的问题 ([#56636](https://github.com/metabase/metabase/issues/56636))
- 修复编辑或查看数据参考、编辑模型元数据时缺少货币选择器（或货币信息）的问题 ([#55619](https://github.com/metabase/metabase/issues/55619))
- 修复含多个分组的问题无法切换关联字段的问题 ([#47734](https://github.com/metabase/metabase/issues/47734))
- 修复返回上一页时触发多余 `POST /api/dataset` 请求的问题 ([#45787](https://github.com/metabase/metabase/issues/45787))
- 修复标题过长的模型所建已保存问题无法在图形化查询中运行的问题 ([#35252](https://github.com/metabase/metabase/issues/35252))
- 修复从嵌套查询选择两个仅关联别名不同而其余相同的字段时查询失败的问题 ([#27521](https://github.com/metabase/metabase/issues/27521))
- 修复关联表中名称含连字符的列在自定义表达式编辑器中触发校验异常的问题 ([#58371](https://github.com/metabase/metabase/issues/58371))
- 修复基于文本语义类型列的日期字段筛选器在刷新问题时失败的问题 ([#58061](https://github.com/metabase/metabase/issues/58061))
- 修复在建议编辑器弹出框中点击鼠标中键或右键会关闭弹出框的问题 ([#41305](https://github.com/metabase/metabase/issues/41305))

**仪表板**

- 修复带有自定义可视化设置的卡片标题会先短暂显示原标题再变为修改后名称的问题 ([#50044](https://github.com/metabase/metabase/issues/50044))

**可视化**

- 修复点击透视表底部的原始数据切换开关后该开关消失的问题 ([#56094](https://github.com/metabase/metabase/issues/56094))
- 修复受沙箱保护的表中带整型分组列的透视表无法导出为格式化 XLSX 的问题 ([#63196](https://github.com/metabase/metabase/issues/63196))
- 修复无法为深层嵌套问题的分组列创建透视表的问题 ([#63261](https://github.com/metabase/metabase/issues/63261))
- 修复数值卡片在精简模式下直接截断数值而非四舍五入的问题 ([#59454](https://github.com/metabase/metabase/issues/59454))
- 修复查询缓存可能导致订阅发送错误可视化图表的问题 ([#64687](https://github.com/metabase/metabase/issues/64687))
- 修复趋势图中精简数值并不总是遵循小数位设置的问题 ([#63145](https://github.com/metabase/metabase/issues/63145))
- 修复文本字段相互重叠的问题 ([#62628](https://github.com/metabase/metabase/issues/62628))
- 修复查询变更时未重置对象详情导航状态从而可能进入无效状态的问题 ([#54317](https://github.com/metabase/metabase/issues/54317))
- 修复仪表板中的趋势卡片溢出卡片边界的问题 ([#64285](https://github.com/metabase/metabase/issues/64285))

**其他**

- 修复模型列表视图在执行操作前重复显示列的问题 ([#65412](https://github.com/metabase/metabase/issues/65412))
- 修复标题含空格的文档错误显示未保存更改警告的问题 ([#64412](https://github.com/metabase/metabase/issues/64412))
- 修复命令面板中未显示文档所属集合名称的问题 ([#64100](https://github.com/metabase/metabase/issues/64100))
- 修复仍可编辑回收站中文档的问题 ([#63112](https://github.com/metabase/metabase/issues/63112))
- 修复关联原生查询时 `Lib.visibleColumns` 未被标记为已选中的问题 ([#39033](https://github.com/metabase/metabase/issues/39033))
- 修复自关联已保存问题时 `Lib.visibleColumns` 未被标记为已选中的问题 ([#62383](https://github.com/metabase/metabase/issues/62383))
- [refs] 修复指向源列的分组被误判为隐式关联从而破坏查询的问题 ([#60501](https://github.com/metabase/metabase/issues/60501))
- [refs] 修复关联带 `:fields` 列表的卡片时返回列数不匹配的问题 ([#60497](https://github.com/metabase/metabase/issues/60497))
- 修复企业版登录页 Logo 被错误缩放为导航栏图标尺寸的问题 ([#61945](https://github.com/metabase/metabase/issues/61945))
- 修复 `/search` 页面中创建者下拉列表过于拥挤的问题 ([#61903](https://github.com/metabase/metabase/issues/61903))
- 修复 Metabase Logo 颜色可被外部样式覆盖的问题 ([#58349](https://github.com/metabase/metabase/issues/58349))
- 修复无法从 master 分支构建 Docker 镜像的问题 ([#64958](https://github.com/metabase/metabase/issues/64958))
