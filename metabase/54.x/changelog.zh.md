# Metabase 54.x

- [官方更新日志](https://www.metabase.com/changelog/54)
- [版本支持周期](https://www.metabase.com/version-support)
- 首发日期：`2025-03-25`｜停止支持（EOL）：`2026-05-31`
- 整合版本（共 24 个，按版本号降序排列）：`54.24`、`54.23`、`54.22`、`54.21`、`54.20`、`54.19`、`54.18`、`54.17`、`54.16`、`54.15`、`54.14`、`54.13`、`54.12`、`54.11`、`54.10`、`54.9`、`54.8`、`54.7`、`54.6`、`54.5`、`54.4`、`54.3`、`54.2`、`54.1`

## Metabase 54.24

[官方更新日志](https://www.metabase.com/changelog/54#metabase-5424)

### 升级 | 54.24

#### Metabase 开源版 | 54.24

- Docker 镜像：[`metabase/metabase:v0.54.24.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.54.24.x/metabase.jar)

#### Metabase 商业版 | 54.24

- Docker 镜像：[`metabase/metabase-enterprise:v1.54.24.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.54.24.x/metabase.jar)

## Metabase 54.23

[官方更新日志](https://www.metabase.com/changelog/54#metabase-5423)

### 升级 | 54.23

#### Metabase 开源版 | 54.23

- Docker 镜像：[`metabase/metabase:v0.54.23.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.54.23.x/metabase.jar)

#### Metabase 商业版 | 54.23

- Docker 镜像：[`metabase/metabase-enterprise:v1.54.23.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.54.23.x/metabase.jar)

### 改进 | 54.23

- untgz：使用 `resolveIn` 防止 Zip Slip 路径穿越漏洞 ([#70921](https://github.com/metabase/metabase/issues/70921))

## Metabase 54.22

[官方更新日志](https://www.metabase.com/changelog/54#metabase-5422)

### 升级 | 54.22

#### Metabase 开源版 | 54.22

- Docker 镜像：[`metabase/metabase:v0.54.22.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.54.22.x/metabase.jar)

#### Metabase 商业版 | 54.22

- Docker 镜像：[`metabase/metabase-enterprise:v1.54.22.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.54.22.x/metabase.jar)

### 改进 | 54.22

- 在序列化导入期间清理数据库配置详情 ([#71311](https://github.com/metabase/metabase/issues/71311))

## Metabase 54.21

[官方更新日志](https://www.metabase.com/changelog/54#metabase-5421)

### 升级 | 54.21

#### Metabase 开源版 | 54.21

- Docker 镜像：[`metabase/metabase:v0.54.21.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.54.21.x/metabase.jar)

#### Metabase 商业版 | 54.21

- Docker 镜像：[`metabase/metabase-enterprise:v1.54.21.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.54.21.x/metabase.jar)

### 改进 | 54.21

- 为公开分享端点新增 Ring 中间件 ([#70153](https://github.com/metabase/metabase/issues/70153))

## Metabase 54.20

[官方更新日志](https://www.metabase.com/changelog/54#metabase-5420)

**如果您正在运行 Metabase v54，请立即升级至 v55 及以上版本**。Metabase 维护版本 55.20、56.20、57.13 和 58.7 **修复了一项[严重安全漏洞](https://github.com/metabase/metabase/security/advisories/GHSA-vcj8-rcm8-gfj9)**。更多详情请参阅官方博客的[安全更新公告](https://www.metabase.com/blog/security-vulnerability)。

### 升级 | 54.20

#### Metabase 开源版 | 54.20

- Docker 镜像：[`metabase/metabase:v0.54.20.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.54.20.x/metabase.jar)

#### Metabase 商业版 | 54.20

- Docker 镜像：[`metabase/metabase-enterprise:v1.54.20.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.54.20.x/metabase.jar)

### 改进 | 54.20

- 避免持久化非仪表板设置 ([#67592](https://github.com/metabase/metabase/issues/67592))
- 增加对 `search_vector` 为 `nil` 情况的防护 ([#63172](https://github.com/metabase/metabase/issues/63172))
- 将时区标识 `Asia/Saigon` 替换为 `Asia/Ho_Chi_Minh` ([#62105](https://github.com/metabase/metabase/issues/62105))
- 改为提交初始化函数而非直接提交执行结果 ([#61733](https://github.com/metabase/metabase/issues/61733))

### 错误修复 | 54.20

**管理**

- 修复非管理员 SSO 用户无法在账户设置中更改语言的问题 ([#63581](https://github.com/metabase/metabase/issues/63581))
- 修复许可证从 Pro 降级为社区版时的身份模拟安全问题 ([#61357](https://github.com/metabase/metabase/issues/61357))
- 修复 LDAP 用户在账户设置中更改语言时报错 `You don't have permissions to do that.` 的问题 ([#60456](https://github.com/metabase/metabase/issues/60456))
- 修复 `metabase.sync.util` 在与 Athena 表交互时尝试重复插入新列的问题 ([#58441](https://github.com/metabase/metabase/issues/58441))

**查询**

- 修复 SQL 片段语法脆弱易出错的问题 ([#63488](https://github.com/metabase/metabase/issues/63488))
- 修复通过数据沙箱访问时字段值未被标记为活跃，从而显示过期值的问题 ([#62587](https://github.com/metabase/metabase/issues/62587))
- 修复使用点击行为将仪表板筛选器设为当前值时反而将其清空的问题 ([#59049](https://github.com/metabase/metabase/issues/59049))

**可视化**

- 修复仪表板卡片可视化设置错误持久化非仪表板设置的问题 ([#61224](https://github.com/metabase/metabase/issues/61224))

**其他**

- 修复提醒被重复发送两次的问题 ([#63189](https://github.com/metabase/metabase/issues/63189))

## Metabase 54.19

[官方更新日志](https://www.metabase.com/changelog/54#metabase-5419)

### 升级 | 54.19

#### Metabase 开源版 | 54.19

- Docker 镜像：[`metabase/metabase:v0.54.19.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.54.19.x/metabase.jar)

#### Metabase 商业版 | 54.19

- Docker 镜像：[`metabase/metabase-enterprise:v1.54.19.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.54.19.x/metabase.jar)

### 错误修复 | 54.19

**管理**

- 修复权限规模较大时，原生查询与问题界面中的数据库下拉菜单加载耗时过长的问题 ([#58978](https://github.com/metabase/metabase/issues/58978))

**查询**

- 修复仪表板日期筛选器中的时间部分未对查询结果生效的问题 ([#59778](https://github.com/metabase/metabase/issues/59778))

## Metabase 54.18

[官方更新日志](https://www.metabase.com/changelog/54#metabase-5418)

### 升级 | 54.18

#### Metabase 开源版 | 54.18

- Docker 镜像：[`metabase/metabase:v0.54.18.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.54.18.x/metabase.jar)

#### Metabase 商业版 | 54.18

- Docker 镜像：[`metabase/metabase-enterprise:v1.54.18.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.54.18.x/metabase.jar)

### 改进 | 54.18

- 暂时跳过失败的 SDK 兼容性测试 ([#61136](https://github.com/metabase/metabase/issues/61136))
- 更新文档中的 SDK NPM 链接 ([#61192](https://github.com/metabase/metabase/issues/61192))

## Metabase 54.17

[官方更新日志](https://www.metabase.com/changelog/54#metabase-5417)

### 升级 | 54.17

#### Metabase 开源版 | 54.17

- Docker 镜像：[`metabase/metabase:v0.54.17.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.54.17.x/metabase.jar)

#### Metabase 商业版 | 54.17

- Docker 镜像：[`metabase/metabase-enterprise:v1.54.17.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.54.17.x/metabase.jar)

### 改进 | 54.17

### 错误修复 | 54.17

**查询**

- 修复无法筛选日语或中文词汇的问题 ([#60630](https://github.com/metabase/metabase/issues/60630))
- 修复仅引用单个表列的自定义列引发各类异常的问题 ([#25189](https://github.com/metabase/metabase/issues/25189))

## Metabase 54.16

[官方更新日志](https://www.metabase.com/changelog/54#metabase-5416)

### 升级 | 54.16

#### Metabase 开源版 | 54.16

- Docker 镜像：[`metabase/metabase:v0.54.16.x`](https://hub.docker.com/r/metabase/metabase/tags)
- JAR 下载：[https://downloads.metabase.com/v0.54.16.x/metabase.jar](https://downloads.metabase.com/v0.54.16.x/metabase.jar)

#### Metabase 商业版 | 54.16

- Docker 镜像：[`metabase/metabase-enterprise:v1.54.16.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- JAR 下载：[https://downloads.metabase.com/enterprise/v1.54.16.x/metabase.jar](https://downloads.metabase.com/enterprise/v1.54.16.x/metabase.jar)

### 改进 | 54.16

- 停止使用“旧版（legacy）”时区标识 ([#60426](https://github.com/metabase/metabase/issues/60426))

## Metabase 54.15

[官方更新日志](https://www.metabase.com/changelog/54#metabase-5415)

### 升级 | 54.15

#### Metabase 开源版 | 54.15

- Docker 镜像：[`metabase/metabase:v0.54.15.x`](https://hub.docker.com/r/metabase/metabase/tags)
- JAR 下载：[https://downloads.metabase.com/v0.54.15.x/metabase.jar](https://downloads.metabase.com/v0.54.15.x/metabase.jar)

#### Metabase 商业版 | 54.15

- Docker 镜像：[`metabase/metabase-enterprise:v1.54.15.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- JAR 下载：[https://downloads.metabase.com/enterprise/v1.54.15.x/metabase.jar](https://downloads.metabase.com/enterprise/v1.54.15.x/metabase.jar)

### 改进 | 54.15

- 优雅关闭通知工作线程 ([#60005](https://github.com/metabase/metabase/issues/60005))
- 随机化示例数据库的同步调度时间 ([#59847](https://github.com/metabase/metabase/issues/59847))

### 错误修复 | 54.15

- [SDK] 修复将 `InteractiveQuestion` 的 `questionId` 从已有问题切换为 “new” 时显示空白状态的问题 ([#60075](https://github.com/metabase/metabase/issues/60075))
- 修复升级至 v54 后，使用笔记本问题填充仪表板筛选器下拉列表出错的问题 ([#59394](https://github.com/metabase/metabase/issues/59394))

## Metabase 54.14

[官方更新日志](https://www.metabase.com/changelog/54#metabase-5414)

### 升级 | 54.14

#### Metabase 开源版 | 54.14

- Docker 镜像：[`metabase/metabase:v0.54.14.x`](https://hub.docker.com/r/metabase/metabase/tags)
- JAR 下载：[https://downloads.metabase.com/v0.54.14.x/metabase.jar](https://downloads.metabase.com/v0.54.14.x/metabase.jar)

#### Metabase 商业版 | 54.14

- Docker 镜像：[`metabase/metabase-enterprise:v1.54.14.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- JAR 下载：[https://downloads.metabase.com/enterprise/v1.54.14.x/metabase.jar](https://downloads.metabase.com/enterprise/v1.54.14.x/metabase.jar)

### 改进 | 54.14

**嵌入**

- [SDK] 为 `SortableList` 拖拽浮层应用正确的 SDK 样式 ([#59713](https://github.com/metabase/metabase/issues/59713))
- 在 SDK 中将 Mantine 与 ECharts 工具提示渲染至正确的 Portal 容器中 ([#59513](https://github.com/metabase/metabase/issues/59513))

**查询**

- 新增关闭仪表板复用上次使用参数的设置项 ([#59293](https://github.com/metabase/metabase/issues/59293))

**其他**

- 为 54 分支添加工作流配置 ([#59757](https://github.com/metabase/metabase/issues/59757))
- 对缓存集合中的回收站名称进行本地化处理 ([#59745](https://github.com/metabase/metabase/issues/59745))
- 手动向后移植至 54：停机时关闭索引同步 ([#59707](https://github.com/metabase/metabase/issues/59707))
- 向后移植“同步期间 JSON 展开的性能与内存使用优化” ([#59641](https://github.com/metabase/metabase/issues/59641))
- 性能优化：优先筛选 JSON 字段 ([#59631](https://github.com/metabase/metabase/issues/59631))
- 修复卡片 `before-update` 钩子不再始终强制触发更新 ([#59559](https://github.com/metabase/metabase/issues/59559))
- 对任意文本字段启用子串优化 ([#59061](https://github.com/metabase/metabase/issues/59061))

### 错误修复 | 54.14

**管理**

- 修复启用“允许展开 JSON 列”时，即使配置了 `Xmx=2GB`，`sync-fields` 仍会在 90 秒内稳定触发 `OutOfMemoryError` 的问题 ([#55912](https://github.com/metabase/metabase/issues/55912))

**查询**

- 修复修改汇总块可能导致无关自定义列消失的问题 ([#59441](https://github.com/metabase/metabase/issues/59441))
- 修复将已保存的数据透视表作为其他问题的数据源时未显示预期结果的问题 ([#59275](https://github.com/metabase/metabase/issues/59275))
- 修复在自定义列上执行下钻失败的问题 ([#59005](https://github.com/metabase/metabase/issues/59005))

**其他**

- 修复表同步失败时返回含糊错误的问题（目前仅复现于单个用户） ([#59560](https://github.com/metabase/metabase/issues/59560))
- 修复热门条目在特定情况下抛出 Schema 错误的问题 ([#59477](https://github.com/metabase/metabase/issues/59477))

## Metabase 54.13

[官方更新日志](https://www.metabase.com/changelog/54#metabase-5413)

### 升级 | 54.13

#### Metabase 开源版 | 54.13

- Docker 镜像：[`metabase/metabase:v0.54.13.x`](https://hub.docker.com/r/metabase/metabase/tags)
- JAR 下载：[https://downloads.metabase.com/v0.54.13.x/metabase.jar](https://downloads.metabase.com/v0.54.13.x/metabase.jar)

#### Metabase 商业版 | 54.13

- Docker 镜像：[`metabase/metabase-enterprise:v1.54.13.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- JAR 下载：[https://downloads.metabase.com/enterprise/v1.54.13.x/metabase.jar](https://downloads.metabase.com/enterprise/v1.54.13.x/metabase.jar)

### 改进 | 54.13

**嵌入**

- 修复 SDK 在多个组件中输出 `Error:null` 日志的问题 ([#58474](https://github.com/metabase/metabase/issues/58474))
- 支持包含 31 至 63 个分组维度的数据透视表 ([#59494](https://github.com/metabase/metabase/issues/59494))
- 当目标键值与现有值相同时，不再误判键集合不存在 ([#59032](https://github.com/metabase/metabase/issues/59032)) ([#59433](https://github.com/metabase/metabase/issues/59433))
- 修复审计迁移中的 Schema 大小写处理 ([#59346](https://github.com/metabase/metabase/issues/59346))
- 修复 `metabase_metadata` 同步期间错误输出键集合不存在日志的问题 ([#59032](https://github.com/metabase/metabase/issues/59032))
- 优化 `effective children` 计算性能 ([#59004](https://github.com/metabase/metabase/issues/59004))

### 错误修复

**数据库**

- 修复 Snowflake 连接未遵循附加 JDBC 参数的问题 ([#58847](https://github.com/metabase/metabase/issues/58847))

**查询**

- 修复查询构建器中按 `ESC` 键无法关闭列弹出框的问题 ([#55673](https://github.com/metabase/metabase/issues/55673))

## Metabase 54.12

[官方更新日志](https://www.metabase.com/changelog/54#metabase-5412)

### 升级

#### Metabase 开源版 | 54.12

- Docker 镜像：[`metabase/metabase:v0.54.12.x`](https://hub.docker.com/r/metabase/metabase/tags)
- JAR 下载：[https://downloads.metabase.com/v0.54.12.x/metabase.jar](https://downloads.metabase.com/v0.54.12.x/metabase.jar)

#### Metabase 商业版 | 54.12

- Docker 镜像：[`metabase/metabase-enterprise:v1.54.12.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- JAR 下载：[https://downloads.metabase.com/enterprise/v1.54.12.x/metabase.jar](https://downloads.metabase.com/enterprise/v1.54.12.x/metabase.jar)

### 改进 | 54.12

**嵌入**

- [SDK] 新增可视化按钮、Hook 及 `onRun` 事件 ([#58080](https://github.com/metabase/metabase/issues/58080))

**其他**

- 将 ClickHouse JDBC 驱动回退至 0.8.4 ([#59179](https://github.com/metabase/metabase/issues/59179))
- 改进卡片元数据变更检测 ([#59131](https://github.com/metabase/metabase/issues/59131))
- 移除调试代码 ([#59041](https://github.com/metabase/metabase/issues/59041))
- 修复审计对齐源逻辑对空 Schema 的处理 ([#59003](https://github.com/metabase/metabase/issues/59003))
- 导出时始终完全展开数据透视表 ([#58716](https://github.com/metabase/metabase/issues/58716)) ([#58938](https://github.com/metabase/metabase/issues/58938))
- 修复云迁移分片键查找逻辑 ([#58881](https://github.com/metabase/metabase/issues/58881))
- 修复 3 个不稳定的测试用例 ([#58729](https://github.com/metabase/metabase/issues/58729))
- 随机化升级检查的触发时机 ([#58701](https://github.com/metabase/metabase/issues/58701))
- 大幅优化应用数据库内存占用 ([#58664](https://github.com/metabase/metabase/issues/58664))

### 错误修复 | 54.12

**管理**

- 修复仪表板订阅被计入最近浏览使用记录的问题 ([#59069](https://github.com/metabase/metabase/issues/59069))

**嵌入**

- 修复默认未保留 53 版嵌入数据选择器的问题，改为提供 54 版更新的可选开启项 ([#58357](https://github.com/metabase/metabase/issues/58357))
- 修复 SDK 仪表板 `initialParameters` 在用户应用中类型为 `any` 的问题 ([#58337](https://github.com/metabase/metabase/issues/58337))

**运维**

- 修复保存已筛选仪表板时因可能的 `updated_at` 列问题触发 Duplicate Key 错误的问题（v0.55.1.1） ([#59079](https://github.com/metabase/metabase/issues/59079))

**查询**

- 修复附着于表格单元格的“筛选条件……”弹出框默认选中错误筛选器的问题 ([#58247](https://github.com/metabase/metabase/issues/58247))

**报表**

- 修复云实例上保存特定仪表板发生超时的问题 ([#58802](https://github.com/metabase/metabase/issues/58802))

**可视化**

- 修复可视化设置界面异常出现双滚动条的问题 ([#48322](https://github.com/metabase/metabase/issues/48322))

## Metabase 54.11

[官方更新日志](https://www.metabase.com/changelog/54#metabase-5411)

### 升级 | 54.11

#### Metabase 开源版 | 54.11

- Docker 镜像：[`metabase/metabase:v0.54.11.x`](https://hub.docker.com/r/metabase/metabase/tags)
- JAR 下载：[https://downloads.metabase.com/v0.54.11.x/metabase.jar](https://downloads.metabase.com/v0.54.11.x/metabase.jar)

#### Metabase 商业版 | 54.11

- Docker 镜像：[`metabase/metabase-enterprise:v1.54.11.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- JAR 下载：[https://downloads.metabase.com/enterprise/v1.54.11.x/metabase.jar](https://downloads.metabase.com/enterprise/v1.54.11.x/metabase.jar)

### 改进 | 54.11

- 在 SDK 的 `InteractiveQuestion` 中新增 `entityTypes` 以自定义数据选择器 ([#58208](https://github.com/metabase/metabase/issues/58208))
- 迁移时检查应用数据库中的小写表名，避免重复创建表 ([#58605](https://github.com/metabase/metabase/issues/58605))
- 修复数据参考面板中的样式异常 ([#58544](https://github.com/metabase/metabase/issues/58544))

### 错误修复 | 54.11

**管理**

- 修复远程 `sshd` 重启后，通过 SSH 隧道建立的数据库连接永久中断的问题 ([#36403](https://github.com/metabase/metabase/issues/36403))

**数据库**

- 修复 ClickHouse `cast` 函数要求大写 `UUID` 而非小写 `uuid` 的问题 ([#58461](https://github.com/metabase/metabase/issues/58461))
- 修复自定义迁移中无操作回滚日志具有误导性的问题 ([#44400](https://github.com/metabase/metabase/issues/44400))

**查询**

- 修复筛选值包含逗号时被错误拆分的问题 ([#57967](https://github.com/metabase/metabase/issues/57967))
- 修复按同一原生列多次分组的问题中执行“查看这些记录……”失败的问题 ([#53604](https://github.com/metabase/metabase/issues/53604))
- 修复公开下载链接可能触发 URL 长度上限的问题 ([#51813](https://github.com/metabase/metabase/issues/51813))
- 修复聚合后自定义表达式中无法同时引用不同表中同名列的问题 ([#50308](https://github.com/metabase/metabase/issues/50308))

**报表**

- 修复仪表板订阅发送数字类型可视化时选错列的问题 ([#57793](https://github.com/metabase/metabase/issues/57793))
- 修复列数超过 8 列时 JSON 导出会对列重新排序的问题 ([#12247](https://github.com/metabase/metabase/issues/12247))

**可视化**

- 修复条件格式应用于多列时在订阅中不显示的问题 ([#58234](https://github.com/metabase/metabase/issues/58234))

**其他**

- 修复 `lang` 属性未遵循用户区域设置而始终使用实例区域设置的问题 ([#49538](https://github.com/metabase/metabase/issues/49538))

## Metabase 54.10

[官方更新日志](https://www.metabase.com/changelog/54#metabase-5410)

### 升级 | 54.10

#### Metabase 开源版 | 54.10

- Docker 镜像：[`metabase/metabase:v0.54.10.x`](https://hub.docker.com/r/metabase/metabase/tags)
- JAR 下载：[https://downloads.metabase.com/v0.54.10.x/metabase.jar](https://downloads.metabase.com/v0.54.10.x/metabase.jar)

#### Metabase 商业版 | 54.10

- Docker 镜像：[`metabase/metabase-enterprise:v1.54.10.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- JAR 下载：[https://downloads.metabase.com/enterprise/v1.54.10.x/metabase.jar](https://downloads.metabase.com/enterprise/v1.54.10.x/metabase.jar)

### 改进 | 54.10

**嵌入**

- SDK 文档：移除 `SdkDashboardDisplayProps` 类型注解中的 remarks 说明 ([#58368](https://github.com/metabase/metabase/issues/58368))
- [SDK] 从 SDK 数据选择器的实体类型筛选器中移除问题与指标 ([#58339](https://github.com/metabase/metabase/issues/58339))

**查询**

- 移除字段标识（field ident）计算 ([#58246](https://github.com/metabase/metabase/issues/58246))
- 在 54 分支中删除回填任务 ([#58241](https://github.com/metabase/metabase/issues/58241))
- 更新轻提示（Toast）样式设计 ([#58145](https://github.com/metabase/metabase/issues/58145))
- 延长 `util.queue` 测试的等待时间以确保在 CI 中稳定通过 ([#56681](https://github.com/metabase/metabase/issues/56681))

**报表**

- 由于现已保存问题级设置，将仪表板中表格卡片宽度固定适配屏幕尺寸 ([#57381](https://github.com/metabase/metabase/issues/57381))

**其他**

- SDK 文档：将 SDK 版本更新为 0.54.12 ([#58481](https://github.com/metabase/metabase/issues/58481))
- 当分箱不可用时禁用分布下钻 ([#58356](https://github.com/metabase/metabase/issues/58356))
- 移除 Quartz 任务执行耗时指标 ([#58351](https://github.com/metabase/metabase/issues/58351))
- 记录查看次数信息日志 ([#58259](https://github.com/metabase/metabase/issues/58259))
- 向后移植：延长 `util.queue` 测试的等待时间 [#56681](https://github.com/metabase/metabase/issues/56681) ([#58255](https://github.com/metabase/metabase/issues/58255))
- 禁用 Quartz 指标触发器监听器 ([#58244](https://github.com/metabase/metabase/issues/58244))
- 手动向后移植：再次点击表头时关闭弹出框 ([#58076](https://github.com/metabase/metabase/issues/58076))
- 从 annotate 中间件的 `col-info-for-expression` 中移除 `:expression_name` ([#57981](https://github.com/metabase/metabase/issues/57981))
- 改进应用数据库索引对非英语搜索的支持 ([#57979](https://github.com/metabase/metabase/issues/57979))
- 改进搜索指标统计 ([#57797](https://github.com/metabase/metabase/issues/57797))
- 仅查询最终需要建立索引的数据范围 ([#57552](https://github.com/metabase/metabase/issues/57552))
- 添加通知收件人时执行邮箱域名校验 ([#57416](https://github.com/metabase/metabase/issues/57416))

### 错误修复 | 54.10

**管理**

- 修复更改个人集合内子集合权限时报错“Cannot read properties of null (reading ‘archived’)”的问题 ([#57906](https://github.com/metabase/metabase/issues/57906))
- 修复从 H2 迁移至 Postgres 后无法使用分析集合的问题 ([#56917](https://github.com/metabase/metabase/issues/56917))
- 修复创建 API 密钥未选择用户组时，即使修正错误后输入框仍保持红色的问题 ([#52520](https://github.com/metabase/metabase/issues/52520))
- 修复表不存在时 `sync-fields` 任务失败的问题 ([#52496](https://github.com/metabase/metabase/issues/52496))
- 修复 `Usage analytics` 中的问题不应打开原生查询面板的问题 ([#49904](https://github.com/metabase/metabase/issues/49904))

**数据库**

- 修复 BigQuery `STRUCT` 类型在图形界面中同时使用自定义表达式与自定义列时出错的问题 ([#57784](https://github.com/metabase/metabase/issues/57784))

**嵌入**

- 修复静态嵌入弹窗“外观”设置中 Mantine 下拉选择框未显示默认字体的问题 ([#54490](https://github.com/metabase/metabase/issues/54490))
- 修复嵌入场景下关联（Join）中的数据源选择器默认指向数据表的问题 ([#51934](https://github.com/metabase/metabase/issues/51934))

**查询**

- 修复 Safari 浏览器中无法选择分组粒度（按月、分箱等）的问题 ([#58151](https://github.com/metabase/metabase/issues/58151))
- 修复 v54 中日期筛选器本地化回退异常的问题 ([#57592](https://github.com/metabase/metabase/issues/57592))

**报表**

- 修复传入链接卡片和 iFrame 卡片的变量未进行 URL 编码的问题 ([#58386](https://github.com/metabase/metabase/issues/58386))

**可视化**

- 修复应用格式化更新交互不直观的问题：滚动时即触发更新，按回车或点击弹出框外部却未生效 ([#36557](https://github.com/metabase/metabase/issues/36557))

## Metabase 54.9

[官方更新日志](https://www.metabase.com/changelog/54#metabase-549)

### 升级 | 54.9

#### Metabase 开源版 | 54.9

- Docker 镜像：[`metabase/metabase:v0.54.9.x`](https://hub.docker.com/r/metabase/metabase/tags)
- JAR 下载：[https://downloads.metabase.com/v0.54.9.x/metabase.jar](https://downloads.metabase.com/v0.54.9.x/metabase.jar)

#### Metabase 商业版 | 54.9

- Docker 镜像：[`metabase/metabase-enterprise:v1.54.9.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- JAR 下载：[https://downloads.metabase.com/enterprise/v1.54.9.x/metabase.jar](https://downloads.metabase.com/enterprise/v1.54.9.x/metabase.jar)

### 改进 | 54.9

- 为系统事件通知分配独立队列 ([#57769](https://github.com/metabase/metabase/issues/57769))
- 针对“嵌入”场景适配初始化引导流程 ([#57749](https://github.com/metabase/metabase/issues/57749))
- 回滚并禁用 `entity-id` 回填任务 ([#58098](https://github.com/metabase/metabase/issues/58098))
- 为所有日志上下文统一添加 `mb-` 前缀 ([#58023](https://github.com/metabase/metabase/issues/58023))
- 刷新临时令牌 ([#58046](https://github.com/metabase/metabase/issues/58046))
- 修正分享与订阅菜单中的文案 ([#58089](https://github.com/metabase/metabase/issues/58089))
- 修正 `ModalHeader` 返回按钮位置 ([#58008](https://github.com/metabase/metabase/issues/58008))
- 性能优化：对 `metabase.search.spec` 进行轻量化优化 ([#57935](https://github.com/metabase/metabase/issues/57935))
- 性能优化：缓存 `metabase.driver.util/features` 结果 ([#57811](https://github.com/metabase/metabase/issues/57811))

### 错误修复 | 54.9

**管理**

- 修复取消订阅并归档用户所有通知时未归档提醒的问题 ([#57880](https://github.com/metabase/metabase/issues/57880))

**查询**

- 修复数据透视表下载被限制在 1 万行的问题 ([#58087](https://github.com/metabase/metabase/issues/58087))
- 修复数据透视表合计项被误转为行而非列的问题 ([#58084](https://github.com/metabase/metabase/issues/58084))
- 修复 `notempty(regexextract([Referer URL], "store|pricing"))` 无法用作筛选自定义表达式的问题 ([#41265](https://github.com/metabase/metabase/issues/41265))

**报表**

- 修复无参数时仪表板订阅渲染出空行的问题 ([#58074](https://github.com/metabase/metabase/issues/58074))
- 修复发送给未填写姓名用户的邮件通知中收件人显示为 `null` 的问题 ([#30735](https://github.com/metabase/metabase/issues/30735))

**其他**

- 修复启动阶段若发送任务早于 Quartz 触发器初始化开始，导致部分通知未被调度的问题 ([#58004](https://github.com/metabase/metabase/issues/58004))

## Metabase 54.8

[官方更新日志](https://www.metabase.com/changelog/54#metabase-548)

### 升级 | 54.8

#### Metabase 开源版 | 54.8

- Docker 镜像：[`metabase/metabase:v0.54.8.x`](https://hub.docker.com/r/metabase/metabase/tags)
- JAR 下载：[https://downloads.metabase.com/v0.54.8.x/metabase.jar](https://downloads.metabase.com/v0.54.8.x/metabase.jar)

#### Metabase 商业版 | 54.8

- Docker 镜像：[`metabase/metabase-enterprise:v1.54.8.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- JAR 下载：[https://downloads.metabase.com/enterprise/v1.54.8.x/metabase.jar](https://downloads.metabase.com/enterprise/v1.54.8.x/metabase.jar)

### 改进 | 54.8

- [SDK] 支持根据主题自适应默认问题工具栏颜色 ([#57747](https://github.com/metabase/metabase/issues/57747))
- 通过 MBQL 库统一处理空值（null） ([#57942](https://github.com/metabase/metabase/issues/57942))
- 改进数据库回滚逻辑 ([#57754](https://github.com/metabase/metabase/issues/57754))
- 修复 Snowflake 连接测试与迁移反复执行的问题 ([#57540](https://github.com/metabase/metabase/issues/57540))
- 为数据上传功能新增数据仓库已暂停提示弹窗 ([#57285](https://github.com/metabase/metabase/issues/57285))

### 错误修复 | 54.8

**嵌入**

- [SDK] 修复数据表不再默认采用页面背景色的问题 ([#57762](https://github.com/metabase/metabase/issues/57762))

**查询**

- 修复选择“过去 X 小时”时 Metabase 日期变量计算值错误的问题 ([#57767](https://github.com/metabase/metabase/issues/57767))
- 修复无原生查询权限的用户能够查看基于 SQL 构建的模型底层 SQL 的问题 ([#57557](https://github.com/metabase/metabase/issues/57557))
- 修复应用筛选器后点击返回时未显示预加载指示器的问题 ([#57398](https://github.com/metabase/metabase/issues/57398))

**报表**

- 修复将表格导出为 XLSX 或 CSV 时，未对全部列遵循可视化设置中自定义列名的问题 ([#57453](https://github.com/metabase/metabase/issues/57453))

## Metabase 54.7

[官方更新日志](https://www.metabase.com/changelog/54#metabase-547)

### 升级 | 54.7

#### Metabase 开源版 | 54.7

- Docker 镜像：[`metabase/metabase:v0.54.7.x`](https://hub.docker.com/r/metabase/metabase/tags)
- JAR 下载：[https://downloads.metabase.com/v0.54.7.x/metabase.jar](https://downloads.metabase.com/v0.54.7.x/metabase.jar)

#### Metabase 商业版 | 54.7

- Docker 镜像：[`metabase/metabase-enterprise:v1.54.7.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- JAR 下载：[https://downloads.metabase.com/enterprise/v1.54.7.x/metabase.jar](https://downloads.metabase.com/enterprise/v1.54.7.x/metabase.jar)

### 改进 | 54.7

- 在仪表板与问题中使用专用端点处理字段重映射 ([#57571](https://github.com/metabase/metabase/issues/57571))
- 改进订阅和提醒中的文本列宽度 ([#56991](https://github.com/metabase/metabase/issues/56991))
- [svg] 对 `static-viz-context` 对象进行池化复用 ([#56648](https://github.com/metabase/metabase/issues/56648))

### 错误修复 | 54.7

**数据库**

- 修复 Redshift SQL 查询缺失基础类型时报错找不到 “pg_enum” 的问题 ([#56992](https://github.com/metabase/metabase/issues/56992))

**嵌入**

- 修复在公开或嵌入仪表板中，基于包含重命名字段的模型构建的问题无法获取字段值的问题 ([#57604](https://github.com/metabase/metabase/issues/57604))

**可视化**

- 修复文本卡片中的文本无法对齐的问题 ([#57485](https://github.com/metabase/metabase/issues/57485))

**其他**

- 修复添加代码片段图标不可见的问题 ([#57441](https://github.com/metabase/metabase/issues/57441))
- 修复邮件订阅的外部收件人不再显示在活动日志中的问题 ([#57614](https://github.com/metabase/metabase/issues/57614))
- 修复包含“包含（contains）”筛选器的订阅在发出时描述错误显示为 “and” 的问题 ([#56633](https://github.com/metabase/metabase/issues/56633))

## Metabase 54.6

[官方更新日志](https://www.metabase.com/changelog/54#metabase-546)

### 升级 | 54.6

#### Metabase 开源版 | 54.6

- Docker 镜像：[`metabase/metabase:v0.54.6.x`](https://hub.docker.com/r/metabase/metabase/tags)
- JAR 下载：[https://downloads.metabase.com/v0.54.6.x/metabase.jar](https://downloads.metabase.com/v0.54.6.x/metabase.jar)

#### Metabase 商业版 | 54.6

- Docker 镜像：[`metabase/metabase-enterprise:v1.54.6.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- JAR 下载：[https://downloads.metabase.com/enterprise/v1.54.6.x/metabase.jar](https://downloads.metabase.com/enterprise/v1.54.6.x/metabase.jar)

### 改进 | 54.6

- 查看可视化时新增用于添加更多筛选器的按钮 (#57215)
- 将上下文信息移至日志消息之后 (#57588)

### 错误修复 | 54.6

**数据库**

- 修复向 Druid JDBC 添加时间戳（或日期）类型筛选器失败的问题 (#45616)

**嵌入**

- [SDK] 修复更新集合实体 ID 导致 `InteractiveQuestion` 和 `CollectionBrowser` 崩溃的问题 (#57438)

**查询**

- 修复按包含累计聚合的表达式排序失效的问题 (#57289)
- 修复使用浏览器返回按钮后，“编辑查询定义”无法打开模型定义的问题 (#56775)
- 修复在聚合表达式中引用两个包含累计求和的指标导致查询损坏的问题 (#56612)

**报表**

- 修复导出为 PDF 时卡片周围出现灰色区域的问题 (#56344)

**可视化**

- 修复按“一天中的小时”分组时出现“未知日期样式”警告的问题 (#28785)

**其他**

- 修复迁移至 Cloud 失败的问题 (#57307)
- 修复邮件订阅面板中 `<TokenField />` 上按 `Esc` 键行为等同于 `Enter` 键的问题 (#24629)

## Metabase 54.5

[官方更新日志](https://www.metabase.com/changelog/54#metabase-545)

### 升级 | 54.5

#### Metabase 开源版 | 54.5

- Docker 镜像：[`metabase/metabase:v0.54.5.x`](https://hub.docker.com/r/metabase/metabase/tags)
- JAR 下载：[https://downloads.metabase.com/v0.54.5.x/metabase.jar](https://downloads.metabase.com/v0.54.5.x/metabase.jar)

#### Metabase 商业版 | 54.5

- Docker 镜像：[`metabase/metabase-enterprise:v1.54.5.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- JAR 下载：[https://downloads.metabase.com/enterprise/v1.54.5.x/metabase.jar](https://downloads.metabase.com/enterprise/v1.54.5.x/metabase.jar)

### 改进 | 54.5

- 在 Starburst 驱动名称中补充 Trino 说明 ([#56891](https://github.com/metabase/metabase/issues/56891))
- 在函数浏览器表达式列表中将 `CumulativeCount` 归为窗口函数、将 `Sum` 归为聚合函数 ([#57323](https://github.com/metabase/metabase/issues/57323))
- 为数据库连接弹窗底部操作栏启用吸底固定 ([#56997](https://github.com/metabase/metabase/issues/56997))
- [dashboard-templates] 使用更高效的 `every?` 实现 ([#56948](https://github.com/metabase/metabase/issues/56948))

### 错误修复 | 54.5

**管理**

- 修复无法使用 Tab 键在编辑数据库信息弹窗的输入框之间切换的问题 ([#56499](https://github.com/metabase/metabase/issues/56499))

**查询**

- 修复列无描述时，列弹出框未展开显示去重值列表的问题 ([#57132](https://github.com/metabase/metabase/issues/57132))
- 修复仪表板自动缓存刷新期间触发幽灵查询的问题 ([#57061](https://github.com/metabase/metabase/issues/57061))
- 修复将 BigInt 转换为日期时间时生成错误 SQL 的问题 ([#56886](https://github.com/metabase/metabase/issues/56886))
- 修复通过模型对转换为日期时间的纪元时间戳进行排序或筛选时出错的问题 ([#56799](https://github.com/metabase/metabase/issues/56799))
- 修复“包含”筛选器在仪表板与订阅之间大小写敏感性不一致的问题 ([#56759](https://github.com/metabase/metabase/issues/56759))
- 修复点击行为触发筛选时异常的问题 ([#56716](https://github.com/metabase/metabase/issues/56716))
- 修复查询引用无效字段时无法修改查询的问题 ([#56434](https://github.com/metabase/metabase/issues/56434))

**报表**

- 修复导出时未始终遵循数据透视表的行折叠状态的问题 ([#57077](https://github.com/metabase/metabase/issues/57077))
- 修复即便启用了“仅发送一次此提醒”，提醒仍被重复发送的问题 ([#56978](https://github.com/metabase/metabase/issues/56978))

**可视化**

- 修复折线图启用“用零替换缺失值”时工具提示显示错误数据的问题 ([#47757](https://github.com/metabase/metabase/issues/47757))

**其他**

- 修复报错时仍显示已批准域名列表、可能导致意外暴露域名信息的问题 ([#57138](https://github.com/metabase/metabase/issues/57138))

## Metabase 54.4

[官方更新日志](https://www.metabase.com/changelog/54#metabase-544)

### 升级 | 54.4

#### Metabase 开源版 | 54.4

- Docker 镜像：[`metabase/metabase:v0.54.4.x`](https://hub.docker.com/r/metabase/metabase/tags)
- JAR 下载：[https://downloads.metabase.com/v0.54.4.x/metabase.jar](https://downloads.metabase.com/v0.54.4.x/metabase.jar)

#### Metabase 商业版 | 54.4

- Docker 镜像：[`metabase/metabase-enterprise:v1.54.4.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- JAR 下载：[https://downloads.metabase.com/enterprise/v1.54.4.x/metabase.jar](https://downloads.metabase.com/enterprise/v1.54.4.x/metabase.jar)

### 改进 | 54.4

**嵌入**

- [SDK] 导出公开的插件与图标类型定义 ([#56851](https://github.com/metabase/metabase/issues/56851))
- [SDK] 导出更多公开的 SDK 类型定义 ([#56838](https://github.com/metabase/metabase/issues/56838))

**其他**

- 在自定义表达式帮助弹出框中添加文档链接 ([#56818](https://github.com/metabase/metabase/issues/56818))
- 使通知日志表述更清晰明确 ([#56701](https://github.com/metabase/metabase/issues/56701))

### 错误修复 | 54.4

**数据库**

- 修复 Metabase v54 无法兼容全大写数据库名称的问题 ([#56767](https://github.com/metabase/metabase/issues/56767))

**查询**

- 修复“过去（Previous）”日期筛选器文案未翻译的问题 ([#56768](https://github.com/metabase/metabase/issues/56768))
- 修复包含嵌套 `lTrim` 的查询执行失败的问题 ([#55687](https://github.com/metabase/metabase/issues/55687))
- 修复“所有选项”日期筛选器未能始终正确代入文本卡片参数的问题 ([#39385](https://github.com/metabase/metabase/issues/39385))
- 修复筛选外键下拉列表时随机生效（遗漏已有外键）的问题 ([#56839](https://github.com/metabase/metabase/issues/56839))

**报表**

- 修复定时邮件发送仪表板失败的问题 ([#56821](https://github.com/metabase/metabase/issues/56821))
- 修复任务显示成功但定时提醒实际未发送的问题 ([#56379](https://github.com/metabase/metabase/issues/56379))

**可视化**

- 修复 Metabase 54.x 在仪表板上不显示数据透视表卡片的问题 ([#56348](https://github.com/metabase/metabase/issues/56348))
- 修复调整某一列宽度时其他所有列全部折叠且水平滚动失效的问题 ([#56771](https://github.com/metabase/metabase/issues/56771))
- 修复修改列可见性后表格列宽错误的问题 ([#55504](https://github.com/metabase/metabase/issues/55504))

**其他**

- [SDK] 修复 SDK 内置 Mantine 7 的 CSS 变量泄漏至宿主应用 Mantine 7 的问题 ([#56960](https://github.com/metabase/metabase/issues/56960))
- 修复置顶问题未显示已验证徽章的问题 ([#51570](https://github.com/metabase/metabase/issues/51570))

## Metabase 54.3

[官方更新日志](https://www.metabase.com/changelog/54#metabase-543)

### 升级 | 54.3

#### Metabase 开源版 | 54.3

- Docker 镜像：[`metabase/metabase:v0.54.3.x`](https://hub.docker.com/r/metabase/metabase/tags)
- JAR 下载：[https://downloads.metabase.com/v0.54.3.x/metabase.jar](https://downloads.metabase.com/v0.54.3.x/metabase.jar)

#### Metabase 商业版 | 54.3

- Docker 镜像：[`metabase/metabase-enterprise:v1.54.3.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- JAR 下载：[https://downloads.metabase.com/enterprise/v1.54.3.x/metabase.jar](https://downloads.metabase.com/enterprise/v1.54.3.x/metabase.jar)

### 改进 | 54.3

- [SDK] 自动为交互式问题设置合理的默认展示形式 ([#56584](https://github.com/metabase/metabase/issues/56584))
- 启动时将所有处于错误状态的触发器重置为 `WAITING` ([#55769](https://github.com/metabase/metabase/issues/55769))

### 错误修复 | 54.3

**管理**

- 修复在 JVM 24 上启动报错的问题 ([#56085](https://github.com/metabase/metabase/issues/56085))

**数据库**

- 修复 ClickHouse 中百分位数被错误转换为 SQL 的问题 ([#56485](https://github.com/metabase/metabase/issues/56485))
- 修复 BigQuery 中按值筛选无法作用于包含小数秒的时间戳的问题 ([#51175](https://github.com/metabase/metabase/issues/51175))

**查询**

- 修复 Postgres 嵌套问题中字符串拼接运算符 SQL 格式化错误的问题 ([#55961](https://github.com/metabase/metabase/issues/55961))
- 修复自定义列自动格式化意外篡改 `regexextract()` 内部代码的问题 ([#56596](https://github.com/metabase/metabase/issues/56596))
- 修复查询侧边栏工具被最长一行查询语句挤向右侧的问题 ([#56570](https://github.com/metabase/metabase/issues/56570))
- 修复列下钻菜单中日期/时间示例字符串未本地化的问题 ([#55492](https://github.com/metabase/metabase/issues/55492))
- 修复 ISO 8601 日期类型转换与汇总异常的问题 ([#55171](https://github.com/metabase/metabase/issues/55171))
- 修复仅有 1 行数据时分组（Breakout）失效的问题 ([#53521](https://github.com/metabase/metabase/issues/53521))
- 修复无法在关联（Join）条件中多次使用同一列的问题 ([#40940](https://github.com/metabase/metabase/issues/40940))

**可视化**

- 修复按月展示的时间序列柱状图中柱体相互重叠的问题 ([#56424](https://github.com/metabase/metabase/issues/56424))
- 修复 Firefox 浏览器中工具提示出现淡白色线条的问题 ([#56307](https://github.com/metabase/metabase/issues/56307))
- 修复部分下载导出结果中系列颜色不正确的问题 ([#56415](https://github.com/metabase/metabase/issues/56415))

**其他**

- 修复在初始化引导流程中仍可打开命令面板的问题 ([#56498](https://github.com/metabase/metabase/issues/56498))
- 修复移动问题弹窗过窄且出现横向滚动条的问题 ([#55690](https://github.com/metabase/metabase/issues/55690))

## Metabase 54.2

[官方更新日志](https://www.metabase.com/changelog/54#metabase-542)

### 升级 | 54.2

#### Metabase 开源版 | 54.2

- Docker 镜像：[`metabase/metabase:v0.54.2.x`](https://hub.docker.com/r/metabase/metabase/tags)
- JAR 下载：[https://downloads.metabase.com/v0.54.2.x/metabase.jar](https://downloads.metabase.com/v0.54.2.x/metabase.jar)

#### Metabase 商业版 | 54.2

- Docker 镜像：[`metabase/metabase-enterprise:v1.54.2.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- JAR 下载：[https://downloads.metabase.com/enterprise/v1.54.2.x/metabase.jar](https://downloads.metabase.com/enterprise/v1.54.2.x/metabase.jar)

### 改进 | 54.2

**嵌入**

- [SDK] 修复每次重新渲染时重复调用 dataset 端点的问题 ([#56100](https://github.com/metabase/metabase/issues/56100))
- [SDK] 修复 SDK 中默认单元格背景色错误的问题 ([#55669](https://github.com/metabase/metabase/issues/55669))
- [SDK] 清理 `CreateDashboardModal` 上的 “Unrecognized Prop” 报错 ([#55523](https://github.com/metabase/metabase/issues/55523))

**其他**

- 为 Metabot 团队新增配置条目 ([#56384](https://github.com/metabase/metabase/issues/56384))
- [metrics] 新增停顿（hiccup）与内存分配速率监控指标 ([#56345](https://github.com/metabase/metabase/issues/56345))
- 更新期间不再强制检查表冗余状态（cruftiness） ([#56312](https://github.com/metabase/metabase/issues/56312))
- 将表格单元格垂直对齐方式由居中改为顶部对齐，以改善文本换行效果 ([#56256](https://github.com/metabase/metabase/issues/56256))
- 将默认搜索引擎回退为内置原地搜索（in-place） ([#56199](https://github.com/metabase/metabase/issues/56199))
- 测试期间不再执行 “configure the scheduler” Liquibase 迁移任务 ([#56176](https://github.com/metabase/metabase/issues/56176))
- 修正嵌入类型界面的拼写错误 ([#56116](https://github.com/metabase/metabase/issues/56116))
- 性能优化：优化 `available-drivers-info` 获取逻辑 ([#55970](https://github.com/metabase/metabase/issues/55970))
- 性能优化：优化设置项读取性能 ([#55969](https://github.com/metabase/metabase/issues/55969))
- [通知] 降低提醒功能的内存占用 ([#55896](https://github.com/metabase/metabase/issues/55896))
- 在 Jest 测试中允许使用断言函数 ([#55772](https://github.com/metabase/metabase/issues/55772))
- 支持接入单个 Google Sheets 电子表格 ([#54938](https://github.com/metabase/metabase/issues/54938))

### 错误修复 | 54.2

**管理**

- 修复 BigQuery 驱动配置表单中的文件上传输入框在 Firefox 浏览器下未正确隐藏的问题 ([#41476](https://github.com/metabase/metabase/issues/41476))

**数据库**

- 修复即便显式将 Athena 目录设为 `AwsDataCatalog`，Metabase 仍尝试扫描全部目录的问题 ([#55630](https://github.com/metabase/metabase/issues/55630))
- 修复 MySQL 对浮点类型执行 JSON 提取时丢失小数位的问题 ([#54782](https://github.com/metabase/metabase/issues/54782))
- 修复变量名包含非法字符导致 MongoDB 查询报 `FailedToParse` 错误的问题 ([#53816](https://github.com/metabase/metabase/issues/53816))

**查询**

- 修复多行表达式中未显示帮助提示浮层的问题 ([#56152](https://github.com/metabase/metabase/issues/56152))
- 修复“运行选中文本”仅包含查询中最后一段选区的问题 ([#54799](https://github.com/metabase/metabase/issues/54799))
- 修复带偏移量的相对日期未在时间序列控件栏或筛选器弹窗中反映的问题 ([#44550](https://github.com/metabase/metabase/issues/44550))

**报表**

- 修复表元数据列设置覆盖订阅表格中用户自定义列设置的问题 ([#55066](https://github.com/metabase/metabase/issues/55066))

**可视化**

- 修复可视化设置字段下拉框在点击时显示输入光标的问题 ([#56179](https://github.com/metabase/metabase/issues/56179))
- 修复悬停饼图扇区时高亮错误标签的问题 ([#55684](https://github.com/metabase/metabase/issues/55684))
- 修复点击进入对象详情视图时发生明显布局抖动的问题 ([#55503](https://github.com/metabase/metabase/issues/55503))
- 修复直方图设为 100% 堆叠时目标线不显示的问题 ([#51054](https://github.com/metabase/metabase/issues/51054))
- 修复存在 2 个聚合项时趋势线不显示的问题 ([#48034](https://github.com/metabase/metabase/issues/48034))
- 修复 X 轴采用非线性刻度时柱状图柱体相互重叠的问题 ([#46592](https://github.com/metabase/metabase/issues/46592))
- 修复地图可视化右上角按钮文字难以辨认的问题 ([#20264](https://github.com/metabase/metabase/issues/20264))
- 修复地图可视化允许拖出世界地图边界之外的问题 ([#5405](https://github.com/metabase/metabase/issues/5405))

**其他**

- 修复为列添加链接后列格式化未生效的问题 ([#19807](https://github.com/metabase/metabase/issues/19807))

## Metabase 54.1

[官方更新日志](https://www.metabase.com/changelog/54#metabase-541)

### 升级 | 54.1

#### Metabase 开源版 | 54.1

- Docker 镜像：[`metabase/metabase:v0.54.1.x`](https://hub.docker.com/r/metabase/metabase/tags)
- JAR 下载：[https://downloads.metabase.com/v0.54.1.x/metabase.jar](https://downloads.metabase.com/v0.54.1.x/metabase.jar)

#### Metabase 商业版 | 54.1

- Docker 镜像：[`metabase/metabase-enterprise:v1.54.1.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- JAR 下载：[https://downloads.metabase.com/enterprise/v1.54.1.x/metabase.jar](https://downloads.metabase.com/enterprise/v1.54.1.x/metabase.jar)

### 破坏性变更 | 54.1

- Embedding SDK 中的 `saveToCollection` 已弃用，请改用 `targetCollection` ([#54983](https://github.com/metabase/metabase/issues/54983))

### 新功能 | 54.1

**查询**

- 全新自定义表达式编辑器 ([#54253](https://github.com/metabase/metabase/issues/54253), [#54084](https://github.com/metabase/metabase/issues/54084), [#55537](https://github.com/metabase/metabase/issues/55537), [#55102](https://github.com/metabase/metabase/issues/55102), [#55164](https://github.com/metabase/metabase/issues/55164))
  - 支持多行表达式、自动格式化与内置函数库。
- 支持 `BigInteger` 大整数值 ([#53326](https://github.com/metabase/metabase/issues/53326), [#53630](https://github.com/metabase/metabase/issues/53630))

**新增自定义表达式**

- `date()`：将字符串转换为日期（目前仅支持 Postgres） ([#55435](https://github.com/metabase/metabase/issues/55435))
- `integer()`：将字符串转换为整数（仅支持 Postgres） ([#55364](https://github.com/metabase/metabase/issues/55364))
- `text()`：将值转换为字符串（仅支持 Postgres）
- `splitPart()`：按分隔符拆分字符串并提取第 n 部分（仅支持 Postgres） ([#55429](https://github.com/metabase/metabase/issues/55429))
- `path()`：提取 URL 路径 ([#55375](https://github.com/metabase/metabase/issues/55375))
- `DistinctIf()`：统计满足指定条件的去重值数量 ([#55131](https://github.com/metabase/metabase/issues/55131), [#55129](https://github.com/metabase/metabase/issues/55129))

**可视化**

- 全新升级的表格可视化 ([#54775](https://github.com/metabase/metabase/issues/54775), [#54703](https://github.com/metabase/metabase/issues/54703), [#54399](https://github.com/metabase/metabase/issues/54399))
  - 新增文本换行、对齐方式与行号索引。

**嵌入**

- 允许嵌入方自由选择要在数据选择器中暴露的实体类型 ([#55463](https://github.com/metabase/metabase/issues/55463))
  - 例如仅暴露模型，或同时暴露模型与数据表等。

**提醒**

- 为提醒功能新增 Cron 定时调度支持 ([#3846](https://github.com/metabase/metabase/issues/3846))
- 为提醒功能新增“按分钟”调度选项 ([#55184](https://github.com/metabase/metabase/issues/55184))

### 改进 | 54.1

- 简化嵌入场景的数据选择器 ([#54489](https://github.com/metabase/metabase/issues/54489))

**数据库**

- 将 ClickHouse 驱动升级为官方正式驱动 ([#54740](https://github.com/metabase/metabase/issues/54740))
- 将 Starburst 驱动升级为官方正式驱动 ([#55123](https://github.com/metabase/metabase/issues/55123))
  - 同样适用于 Trino
- 降低首次字段扫描的开销 ([#53387](https://github.com/metabase/metabase/issues/53387))
- 为 BigQuery 新增自定义主机名（hostname）支持 ([#51948](https://github.com/metabase/metabase/issues/51948))

**查询**

- 允许对 MongoDB UUID 字段使用文本类筛选器 ([#55792](https://github.com/metabase/metabase/issues/55792))
- 查看可视化时启用全新多阶段筛选器选择器 ([#55052](https://github.com/metabase/metabase/issues/55052))
- 升级原生查询编辑器（基于 CodeMirror） ([#50249](https://github.com/metabase/metabase/issues/50249))

**提醒**

- Slack 集成现支持向私有频道发送图片 ([#53319](https://github.com/metabase/metabase/issues/53319))
  - 不再需要配置公开频道用于托管图片
- Slack 集成现可列出私有频道 ([#44798](https://github.com/metabase/metabase/issues/44798))
- 允许拥有设置权限的用户创建 Webhook 提醒 ([#53210](https://github.com/metabase/metabase/issues/53210))

**仪表板**

- 将仪表板中的表格分页改为可视化设置项 ([#55735](https://github.com/metabase/metabase/issues/55735))
- 复制仪表板卡片后立即加载卡片内容 ([#55256](https://github.com/metabase/metabase/issues/55256))

<details>
<summary>查看更多改进……</summary>

**界面改进**

- 显示教学视频时遵循白标定制设置 ([#55987](https://github.com/metabase/metabase/issues/55987))
- 类型不兼容时展示更友好的错误提示信息 ([#55927](https://github.com/metabase/metabase/issues/55927))
- 更新部分函数名称的大小写以符合现代规范 ([#55672](https://github.com/metabase/metabase/issues/55672))
- 为未保存（dirty）查询状态添加悬停视觉反馈 ([#55627](https://github.com/metabase/metabase/issues/55627))
- 隐藏未使用的语义类型 ([#55327](https://github.com/metabase/metabase/issues/55327))
- 支持按 Escape 键关闭实体选择器 ([#55549](https://github.com/metabase/metabase/issues/55549))
- 改进各功能的空状态提示以提供更充分的上下文指引 ([#54438](https://github.com/metabase/metabase/issues/54438), [#54157](https://github.com/metabase/metabase/issues/54157), [#54136](https://github.com/metabase/metabase/issues/54136)), [#54101](https://github.com/metabase/metabase/issues/54101)
- 为 Pro 功能新增升级引导入口 ([#53080](https://github.com/metabase/metabase/issues/53080), [#53566](https://github.com/metabase/metabase/issues/53566), [#53632](https://github.com/metabase/metabase/issues/53632),[#53720](https://github.com/metabase/metabase/issues/53720), [#53727](https://github.com/metabase/metabase/issues/53727), [#53495](https://github.com/metabase/metabase/issues/53495), [#52974](https://github.com/metabase/metabase/issues/52974), [#52955](https://github.com/metabase/metabase/issues/52955), [#53099](https://github.com/metabase/metabase/issues/53099), [#53951](https://github.com/metabase/metabase/issues/53951))
- 确保界面元素支持 ARIA 无障碍属性 ([#53270](https://github.com/metabase/metabase/issues/53270))
- 允许在移动设备上缩放页面 ([#53483](https://github.com/metabase/metabase/issues/53483))
- 从管理后台移除旧版初始化检查清单 ([#54599](https://github.com/metabase/metabase/issues/54599))

**其他**

- 支持配置冗余表匹配规则（cruft patterns） ([#49320](https://github.com/metabase/metabase/issues/49320))
- 在使用分析（Usage Analytics）中新增 `is_verified` 与任务状态字段 ([#55908](https://github.com/metabase/metabase/issues/55908))
- 增强订阅与提醒的日志记录 ([#55751](https://github.com/metabase/metabase/issues/55751))
- 为 `field_usage` 表的 `query_execution_id` 列添加索引 ([#55712](https://github.com/metabase/metabase/issues/55712))
- 修复包含需预处理子句的 `case` 表达式编译逻辑 ([#55958](https://github.com/metabase/metabase/issues/55958))
- X-ray 生成的问题现改为直接保存在仪表板中 ([#52462](https://github.com/metabase/metabase/issues/52462))
- 采用 SDK 专用 ID 类型并统一相关变更 ([#55448](https://github.com/metabase/metabase/issues/55448))
- 修复 `FullWidthContainer` 中 `forwardRef` 缺失 `ref` 的警告 ([#54252](https://github.com/metabase/metabase/issues/54252))
- 新增斯洛文尼亚语本地化并同步多语言翻译 ([#55307](https://github.com/metabase/metabase/issues/55307))
- 新增斯洛文尼亚语支持 ([#54420](https://github.com/metabase/metabase/issues/54420))
- 将中文站点与用户区域设置由 `zh` 迁移至 `zh_CN` ([#55287](https://github.com/metabase/metabase/issues/55287))
- [pivot] 优化 CLJC 数据透视表 CSV 导出性能 ([#55235](https://github.com/metabase/metabase/issues/55235))
- 移除按表名解析逻辑，统一仅使用 ID 解析 ([#54839](https://github.com/metabase/metabase/issues/54839))
- 新增表数据编辑相关 API ([#54651](https://github.com/metabase/metabase/issues/54651))
- [mbql] 在规范化阶段改用更高效的 `keywordize-keys` 实现 ([#53432](https://github.com/metabase/metabase/issues/53432))
- 对 `core_session` 表中的会话 ID 进行哈希存储 ([#53266](https://github.com/metabase/metabase/issues/53266))
- 新增数据库健康检查 API 端点 ([#54446](https://github.com/metabase/metabase/issues/54446))
- 追踪通知等待耗时与总发送耗时 ([#54080](https://github.com/metabase/metabase/issues/54080))
- 为通知引入基于截止时间的优先级队列 ([#54647](https://github.com/metabase/metabase/issues/54647))
- 修复通道发送失败被跳过时的任务历史报告记录 ([#55312](https://github.com/metabase/metabase/issues/55312))
- 对通知发送队列进行去重 ([#54320](https://github.com/metabase/metabase/issues/54320))
- 重构提醒子系统 ([#50766](https://github.com/metabase/metabase/issues/50766))

</details>

### 错误修复 | 54.1

**管理**

- 修复用户数超过 1000 时，数据沙箱配置中不显示自定义属性的问题 ([#55647](https://github.com/metabase/metabase/issues/55647))
- 修复 Metabase 未对自带分析视图执行字段值扫描的问题 ([#46540](https://github.com/metabase/metabase/issues/46540))
- 修复邮箱输错时密码重置流程令人困惑的问题 ([#12987](https://github.com/metabase/metabase/issues/12987))

**数据库**

- 修复 BigQuery 嵌套层级的 `STRUCT` 类型在图形界面中出错的问题 ([#55562](https://github.com/metabase/metabase/issues/55562))
- 修复 MongoDB 中使用 `between` 筛选器与其他数据库驱动返回结果不一致的问题 ([#55302](https://github.com/metabase/metabase/issues/55302))
- 修复 Databricks SQL 报错时返回完整堆栈跟踪的问题 ([#53539](https://github.com/metabase/metabase/issues/53539))
- 修复迁移过程中发生 I/O 错误时未能干净中止迁移的问题 ([#50212](https://github.com/metabase/metabase/issues/50212))
- 修复无法对 Snowflake 中转换自 varchar 的 ISO8601 日期时间列使用相对日期筛选器的问题 ([#49907](https://github.com/metabase/metabase/issues/49907))
- [SQLite] 修复趋势图组件仅支持按年分组而不支持按季度、月、日等分组的问题 ([#12388](https://github.com/metabase/metabase/issues/12388))

**嵌入**

- 修复 SDK 修改宿主应用配色主题的问题 ([#54835](https://github.com/metabase/metabase/issues/54835))
- 修复在 Next.js 等框架中出现 “‘MetabaseProvider’ cannot be used as a JSX component.” 类型错误的问题 ([#53767](https://github.com/metabase/metabase/issues/53767))

**查询**

- 修复唯一值过多时下拉筛选器错误退化为搜索框行为的问题 ([#34726](https://github.com/metabase/metabase/issues/34726))
- 修复在自定义列中输入换行符后自动补全无法继续追加内容的问题 ([#31964](https://github.com/metabase/metabase/issues/31964))
- 修复返回模型页面时的导航异常问题 ([#55158](https://github.com/metabase/metabase/issues/55158))
- 修复列筛选组件无法搜索双引号字符的问题 ([#53737](https://github.com/metabase/metabase/issues/53737))
- 修复自定义列中特殊字符转义异常的问题 ([#53527](https://github.com/metabase/metabase/issues/53527))
- 修复在原生查询编辑器中无法切换至 MongoDB 数据库的问题 ([#53299](https://github.com/metabase/metabase/issues/53299))
- 修复将模型转换为 SQL 并添加变量后无法更改变量类型的问题 ([#50662](https://github.com/metabase/metabase/issues/50662))
- 修复筛选器中勾选全部搜索匹配项后，仍显示并勾选“全不选”的问题 ([#50070](https://github.com/metabase/metabase/issues/50070))
- 修复加载自动补全建议时重置用户已选项的问题 ([#48712](https://github.com/metabase/metabase/issues/48712))
- 修复笔记本编辑器仍可部分渲染时对失败请求的处理问题 ([#48562](https://github.com/metabase/metabase/issues/48562))
- 修复仪表板筛选器列映射界面渲染出空分组标题的问题 ([#47218](https://github.com/metabase/metabase/issues/47218))
- 修复可同时打开多个分桶菜单的问题 ([#45036](https://github.com/metabase/metabase/issues/45036))
- 修复日期筛选器在巴西葡萄牙语下缺失及错误本地化的问题 ([#36549](https://github.com/metabase/metabase/issues/36549))
- 修复在部分非英语语言下错误对表名执行复数变形的问题 ([#28559](https://github.com/metabase/metabase/issues/28559))
- 修复筛选器文案在特定时间周期下未能正确翻译的问题 ([#13188](https://github.com/metabase/metabase/issues/13188))
- 修复界面处理超大整数时因 JS 采用 64 位浮点存储导致的浮点精度舍入错误问题 ([#5816](https://github.com/metabase/metabase/issues/5816))

**可视化**

- 修复聚合列名包含特殊字符时数据透视表总计计算错误的问题 ([#55415](https://github.com/metabase/metabase/issues/55415))
- 修复数据透视表 CSV 导出中将平均值与去重计数的小计和总计错误按求和聚合的问题 ([#54496](https://github.com/metabase/metabase/issues/54496))
- 修复直角坐标系图表数据可视化设置中过长列名溢出的问题 ([#52975](https://github.com/metabase/metabase/issues/52975))
- 修复详情可视化类型中“将列显示为链接”不生效的问题 ([#48915](https://github.com/metabase/metabase/issues/48915))
- 修复详情视图中不可点击项呈现为可点击样式的问题 ([#48356](https://github.com/metabase/metabase/issues/48356))
- 修复散点图偶发将长数字误判为日期、并将坐标轴刻度从线性切换为时间序列的问题 ([#30102](https://github.com/metabase/metabase/issues/30102))
- 修复表格可视化设置未在订阅中生效的问题 ([#29277](https://github.com/metabase/metabase/issues/29277))
- 修复即便最小小数位数设为 0，调整数字可视化卡片大小时仍会增添小数位的问题 ([#25791](https://github.com/metabase/metabase/issues/25791))
- 修复最小小数位数输入框未限制仅接受正数的问题 ([#24333](https://github.com/metabase/metabase/issues/24333))
- 修复非表格可视化的“原始数据”视图中仍允许拖拽列顺序的问题 ([#19817](https://github.com/metabase/metabase/issues/19817))

**仪表板**

- 修复加载仪表板导致浏览器标签页崩溃的问题 ([#55880](https://github.com/metabase/metabase/issues/55880))
- 修复仪表板上小数格式化偶发未生效的问题 ([#54063](https://github.com/metabase/metabase/issues/54063))
- 修复仪表板编辑模式下拖拽卡片时意外选中页面文本的问题 ([#53842](https://github.com/metabase/metabase/issues/53842))
- 修复仪表板编辑模式下在不应显示处出现“信息”图标的问题 ([#46085](https://github.com/metabase/metabase/issues/46085))

**数据上传**

- 修复向 ClickHouse 上传 CSV 失败的问题 ([#55265](https://github.com/metabase/metabase/issues/55265))
- 修复在 ClickHouse 中更新或追加包含日期时间数据的 CSV 上传模型失败的问题 ([#55199](https://github.com/metabase/metabase/issues/55199))
- 修复无法修改已上传 CSV 列数据类型的问题 ([#48662](https://github.com/metabase/metabase/issues/48662))

**通知**

- 修复通知结果被限制为原始查询 2 千行、聚合查询 1 万行的问题 ([#55522](https://github.com/metabase/metabase/issues/55522))
- 修复订阅中缺失本地化翻译的问题 ([#33901](https://github.com/metabase/metabase/issues/33901))

<details>
<summary>查看更多错误修复……</summary>

**其他**

- 修复筛选“为空”条件时下拉菜单过于狭小挤压的问题 ([#54196](https://github.com/metabase/metabase/issues/54196))
- 修复下拉选项悬停效果不一致的问题 ([#53818](https://github.com/metabase/metabase/issues/53818))
- 修复新建原生问题时侧边栏同时高亮书签与集合的问题 ([#52809](https://github.com/metabase/metabase/issues/52809))
- [通知] 修复 Slack 返回 “channel_not_found” 错误时仍重试发送的问题 ([#49647](https://github.com/metabase/metabase/issues/49647))
- 修复页面导航期间应用部分崩溃的问题 ([#55162](https://github.com/metabase/metabase/issues/55162))
- 修复筛选语义类型列表体验不佳的问题 ([#53595](https://github.com/metabase/metabase/issues/53595))
- 修复外键目标下拉框中文本被截断的问题 ([#45409](https://github.com/metabase/metabase/issues/45409))
- 修复帮助工具提示显示为空的问题 ([#55082](https://github.com/metabase/metabase/issues/55082))
- 修复收起或展开侧边栏后图标悬停状态残留的问题 ([#54365](https://github.com/metabase/metabase/issues/54365))
- 修复图标尺寸不正确的问题 ([#54181](https://github.com/metabase/metabase/issues/54181))
- 修复筛选器与聚合中的自定义表达式输入框未自动获取焦点的问题 ([#54722](https://github.com/metabase/metabase/issues/54722))
- 修复筛选器下拉框的视觉回退问题 ([#54412](https://github.com/metabase/metabase/issues/54412))
- 修复水平表单中下拉选择框未对齐的问题 ([#54325](https://github.com/metabase/metabase/issues/54325))
- 修复原生查询编辑器中无法关闭数据参考侧边栏的问题 ([#54124](https://github.com/metabase/metabase/issues/54124))
- 修复笔记本视图中调整大小手柄错位的问题 ([#53817](https://github.com/metabase/metabase/issues/53817))
- 修复添加列弹出框被截断的问题 ([#53170](https://github.com/metabase/metabase/issues/53170))
- 修复变量类型选择器被字段选择器遮挡的问题 ([#52811](https://github.com/metabase/metabase/issues/52811))
- 修复筛选弹窗中无法通过键盘聚焦搜索输入框的问题 ([#52733](https://github.com/metabase/metabase/issues/52733))
- 修复原生查询中标题过长的卡片引用未换行的问题 ([#53171](https://github.com/metabase/metabase/issues/53171))
- 修复文档链接失效的问题 ([#54638](https://github.com/metabase/metabase/issues/54638))
- 修复可视化“警告”弹出框中文本未换行的问题 ([#54431](https://github.com/metabase/metabase/issues/54431))
- 修复点击数据下载弹出框外部时无法关闭的问题 ([#54361](https://github.com/metabase/metabase/issues/54361))
- 修复点击“添加或移除列”时在按钮外围出现异常边框的问题 ([#54360](https://github.com/metabase/metabase/issues/54360))
- 修复仪表板卡片可视化设置弹窗中图表高度受限于设置侧边栏高度的问题 ([#54357](https://github.com/metabase/metabase/issues/54357))
- 修复仪表板卡片可视化设置中图表工具提示被弹窗遮挡的问题 ([#54354](https://github.com/metabase/metabase/issues/54354))
- 修复 Firefox 浏览器下图表的“数据”设置下拉框呈现灰色背景的问题（Chrome 中正常） ([#54115](https://github.com/metabase/metabase/issues/54115))
- 修复仪表板卡片工具提示文本溢出的问题 ([#54405](https://github.com/metabase/metabase/issues/54405))
- 修复三个可见性选项显示完全相同说明文案的问题 ([#56077](https://github.com/metabase/metabase/issues/56077))
- 修复“欢迎使用 Metabase”界面中 Logo 显示过小的问题 ([#41687](https://github.com/metabase/metabase/issues/41687))
- 修复 `Offset` 函数示例有误的问题 ([#55940](https://github.com/metabase/metabase/issues/55940))
- 修复指标名称过长时表达式建议下拉框样式错乱的问题 ([#55984](https://github.com/metabase/metabase/issues/55984))
- 修复字段 `entity-id` 回填未生成正确结果的问题 ([#55929](https://github.com/metabase/metabase/issues/55929))
- 修复存在精确匹配时自定义表达式提示消失的问题 ([#55686](https://github.com/metabase/metabase/issues/55686))
- 修复可视化设置齿轮图标颜色过浅的问题 ([#56138](https://github.com/metabase/metabase/issues/56138))
- 修复“以图片显示”列破坏表格行高的问题 ([#55939](https://github.com/metabase/metabase/issues/55939))
- 修复启用换行的列同时设为“显示为 URL”时文本换行失效的问题 ([#55881](https://github.com/metabase/metabase/issues/55881))
- 修复 SQL 查询结果表格上方留白过多的问题 ([#55876](https://github.com/metabase/metabase/issues/55876))

</details>
