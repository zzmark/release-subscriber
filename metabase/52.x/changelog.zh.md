# Metabase 52.x

- [官方更新日志](https://www.metabase.com/changelog/52)（收录 `52.14`–`52.1`）
- [GitHub Releases](https://github.com/metabase/metabase/releases)（`52.17`–`52.15` 的官方来源；官网更新日志止步于 `52.14`，后续 3 个正式维护版由 GitHub Releases 发布）
- [版本支持周期](https://www.metabase.com/version-support)
- 首发日期：`2024-12-05`｜停止支持（EOL）：已停止支持（EOL，官方版本支持周期表不再列出具体 EOL 日期）
- 整合版本（共 17 个，按版本号降序排列）：`52.17`、`52.16`、`52.15`、`52.14`、`52.13`、`52.12`、`52.11`、`52.10`、`52.9`、`52.8`、`52.7`、`52.6`、`52.5`、`52.4`、`52.3`、`52.2`、`52.1`

## Metabase 52.17

[GitHub Release (v0.52.17)](https://github.com/metabase/metabase/releases/tag/v0.52.17)

### 升级 | 52.17

> 升级前请务必备份 Metabase 应用数据库！

请参阅[升级指南](https://metabase.com/docs/latest/operations-guide/upgrading-metabase)。

[充分发挥 Metabase 的价值](https://www.metabase.com/pricing?utm_source=github&utm_medium=release-notes&utm_campaign=plan-comparison)。进一步了解高级功能、托管云服务与一流技术支持。

#### Metabase 开源版 | 52.17

- Docker 镜像：[`metabase/metabase:v0.52.17.x`](https://hub.docker.com/r/metabase/metabase/tags)
- JAR 下载：[https://downloads.metabase.com/v0.52.17.x/metabase.jar](https://downloads.metabase.com/v0.52.17.x/metabase.jar)

#### Metabase 商业版 | 52.17

- Docker 镜像：[`metabase/metabase-enterprise:v1.52.17.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- JAR 下载：[https://downloads.metabase.com/enterprise/v1.52.17.x/metabase.jar](https://downloads.metabase.com/enterprise/v1.52.17.x/metabase.jar)

### 改进 | 52.17

**嵌入**

- [SDK] 修复在 master 分支创建新问题时点击“可视化”显示“Question not found”的问题 ([#55398](https://github.com/metabase/metabase/issues/55398))
- 移除不必要的 `InteractiveQuestionProviderWithLocation` ([#55165](https://github.com/metabase/metabase/pull/55165))
- [SDK] 使用示例数据库时不配置沙箱隔离且不显示用户切换器 ([#55105](https://github.com/metabase/metabase/pull/55105))
- 修复样式组件（styled components）因无法识别的属性在 React 控制台报错的问题 ([#55081](https://github.com/metabase/metabase/pull/55081))
- [SDK] 将所有 `react-dom` 依赖请求标记为外部依赖以兼容 React 19 ([#55071](https://github.com/metabase/metabase/pull/55071))
- [SDK] 复用 `InteractiveQuestion` 代码以整合 `StaticQuestion` 实现 ([#54700](https://github.com/metabase/metabase/pull/54700))
- 新增基础校验以测试 Embedding SDK 与 React 17 和 React 18 的兼容性 ([#45714](https://github.com/metabase/metabase/issues/45714))

**其他**

- 手动向后移植：当维度列不可用时仍渲染笛卡尔坐标系图表 ([#54870](https://github.com/metabase/metabase/pull/54870)) ([#55874](https://github.com/metabase/metabase/pull/55874))
- 支持项：为 `starburst-legacy-impersonation` 添加 Snowplow 日志记录 ([#55569](https://github.com/metabase/metabase/pull/55569))
- 获取 GeoJSON 时改用自定义 DNS 解析器 ([#55460](https://github.com/metabase/metabase/pull/55460))

### 错误修复 | 52.17

**嵌入**

- 修复在可视化图表上下钻（例如“查看这些订单”）时进入查询构建器、必须先点击“可视化”才能查看表格的问题 ([#55114](https://github.com/metabase/metabase/issues/55114))

**可视化**

- 修复将包含双轴图表的已保存问题从 2 个指标修改为 1 个指标时图表可视化报错的问题 ([#54755](https://github.com/metabase/metabase/issues/54755))

## Metabase 52.16

[GitHub Release (v0.52.16)](https://github.com/metabase/metabase/releases/tag/v0.52.16)

### 升级 | 52.16

> 升级前请务必备份 Metabase 应用数据库！

请参阅[升级指南](https://metabase.com/docs/latest/operations-guide/upgrading-metabase)。

[充分发挥 Metabase 的价值](https://www.metabase.com/pricing?utm_source=github&utm_medium=release-notes&utm_campaign=plan-comparison)。进一步了解高级功能、托管云服务与一流技术支持。

#### Metabase 开源版 | 52.16

- Docker 镜像：[`metabase/metabase:v0.52.16.x`](https://hub.docker.com/r/metabase/metabase/tags)
- JAR 下载：[https://downloads.metabase.com/v0.52.16.x/metabase.jar](https://downloads.metabase.com/v0.52.16.x/metabase.jar)

#### Metabase 商业版 | 52.16

- Docker 镜像：[`metabase/metabase-enterprise:v1.52.16.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- JAR 下载：[https://downloads.metabase.com/enterprise/v1.52.16.x/metabase.jar](https://downloads.metabase.com/enterprise/v1.52.16.x/metabase.jar)

### 改进 | 52.16

**嵌入**

- [SDK] 为分组（Breakout）和筛选（Filter）添加模板字符串 ([#55150](https://github.com/metabase/metabase/pull/55150))
- [SDK] 为 `SaveQuestion` / `InteractiveQuestion` 添加稳定 ID ([#55024](https://github.com/metabase/metabase/pull/55024))
- 将文件名从 `Result` 改为 `DefaultView` ([#55014](https://github.com/metabase/metabase/pull/55014))
- 将 `cardId` 统一转换为 `questionId` 以保持一致性 ([#55013](https://github.com/metabase/metabase/pull/55013))
- [SDK] 修复弹出框（Popover）在 Safari 上无法正常工作的问题 ([#55012](https://github.com/metabase/metabase/pull/55012))
- [SDK] 确保所有仪表板以一致的方式使用实体 ID ([#55010](https://github.com/metabase/metabase/pull/55010))
- [SDK] 为 `CollectionBrowser` 添加实体 ID 支持 ([#54985](https://github.com/metabase/metabase/pull/54985))
- [SDK] 为此前缺失支持的位置补齐稳定 ID 支持 ([#54975](https://github.com/metabase/metabase/pull/54975))
- [SDK] 新增 `targetCollection` 并弃用 `saveToCollection` ([#54971](https://github.com/metabase/metabase/pull/54971))
- 避免 Embedding SDK 在发生类型错误时直接报错中断 ([#54964](https://github.com/metabase/metabase/pull/54964))
- [SDK] 实验性支持 React 19 版本范围 ([#54904](https://github.com/metabase/metabase/pull/54904))
- 向后移植：“针对示例应用运行 Cypress 测试” ([#54862](https://github.com/metabase/metabase/pull/54862))
- 替换样式组件与函数组件中的 `defaultProps` ([#54725](https://github.com/metabase/metabase/pull/54725))
- [SDK] 新增 `DownloadWidget` 和 `DownloadWidgetDropdown` 组件 ([#54546](https://github.com/metabase/metabase/pull/54546))

**其他**

- 运行旧版 Metabase 时禁止执行数据库向下迁移（migrate down） ([#54984](https://github.com/metabase/metabase/pull/54984))
- 仅 `last_viewed_at` 变更时不更新仪表板的 `updated_by` 字段 ([#54613](https://github.com/metabase/metabase/pull/54613))

## Metabase 52.15

[GitHub Release (v0.52.15)](https://github.com/metabase/metabase/releases/tag/v0.52.15)

### 升级 | 52.15

> 升级前请务必备份 Metabase 应用数据库！

请参阅[升级指南](https://metabase.com/docs/latest/operations-guide/upgrading-metabase)。

[充分发挥 Metabase 的价值](https://www.metabase.com/pricing?utm_source=github&utm_medium=release-notes&utm_campaign=plan-comparison)。进一步了解高级功能、托管云服务与一流技术支持。

#### Metabase 开源版 | 52.15

- Docker 镜像：[`metabase/metabase:v0.52.15.x`](https://hub.docker.com/r/metabase/metabase/tags)
- JAR 下载：[https://downloads.metabase.com/v0.52.15.x/metabase.jar](https://downloads.metabase.com/v0.52.15.x/metabase.jar)

#### Metabase 商业版 | 52.15

- Docker 镜像：[`metabase/metabase-enterprise:v1.52.15.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- JAR 下载：[https://downloads.metabase.com/enterprise/v1.52.15.x/metabase.jar](https://downloads.metabase.com/enterprise/v1.52.15.x/metabase.jar)

### 改进 | 52.15

**嵌入：React 19 支持更新**

- 修复 `react-draggable` 与 React 19 的兼容性问题 ([#54901](https://github.com/metabase/metabase/pull/54901))
- 将 `react-virtualized` 升级至 9.22.5 ([#54645](https://github.com/metabase/metabase/pull/54645))
- 将 `react-grid-layout` 升级至 1.4.4 ([#54644](https://github.com/metabase/metabase/pull/54644))
- 在核心组件中替换 `findDOMNode` ([#54650](https://github.com/metabase/metabase/pull/54650))
- [SDK] 移除 React 19 环境下 `LegendLabel` 中的 `react-router` 控制台报错 ([#54926](https://github.com/metabase/metabase/pull/54926))
- [SDK] 将 `react-dom/client` 标记为外部依赖以修复 React 19 中的警告 ([#54919](https://github.com/metabase/metabase/pull/54919))

**嵌入**

- 将 `RulePreview` 组件迁移至 Mantine ([#54472](https://github.com/metabase/metabase/pull/54472))
- 将 `RuleListing` 组件迁移至 Mantine ([#54471](https://github.com/metabase/metabase/pull/54471))
- 将 `RuleDescription` 组件迁移至 Mantine ([#54470](https://github.com/metabase/metabase/pull/54470))
- [SDK] 修复条件格式中的 `ColorRangeSelector` ([#54450](https://github.com/metabase/metabase/pull/54450))
- 将 `RuleEditor` 的子组件迁移至 Mantine ([#54104](https://github.com/metabase/metabase/pull/54104))

**其他**

- 修复条件格式中颜色选择器和下拉框行为异常的问题 ([#54483](https://github.com/metabase/metabase/pull/54483))

### 错误修复 | 52.15

**数据库**

- 修复 Oracle 中日期（Date）字段被强制转换为日期时间（datetime）导致无法使用索引的问题 ([#53371](https://github.com/metabase/metabase/issues/53371))

**查询**

- 修复对包含重命名列的原生模型执行分组和下钻时失败的问题 ([#53556](https://github.com/metabase/metabase/issues/53556))

**其他**

- 修复查看问题、仪表板和订阅时意外更新其 `updated_at` 时间戳的问题 ([#53687](https://github.com/metabase/metabase/issues/53687))
- 修复新用户通知被发送到 API 密钥关联邮箱地址的问题 ([#54347](https://github.com/metabase/metabase/issues/54347))

## Metabase 52.14

[官方更新日志](https://www.metabase.com/changelog/52#metabase-5214)

### 升级 | 52.14

#### Metabase 开源版 | 52.14

- Docker 镜像：[`metabase/metabase:v0.52.14.x`](https://hub.docker.com/r/metabase/metabase/tags)
- JAR 下载：[https://downloads.metabase.com/v0.52.14.x/metabase.jar](https://downloads.metabase.com/v0.52.14.x/metabase.jar)

#### Metabase 商业版 | 52.14

- Docker 镜像：[`metabase/metabase-enterprise:v1.52.14.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- JAR 下载：[https://downloads.metabase.com/enterprise/v1.52.14.x/metabase.jar](https://downloads.metabase.com/enterprise/v1.52.14.x/metabase.jar)

### 改进 | 52.14

**Embedding SDK**

- 在法律条款弹窗和设置页面中为 SDK 添加“for React”标识 ([#54534](https://github.com/metabase/metabase/issues/54534))
- 确保 Markdown 文档同步包含 `saveToCollection` 变更 ([#54382](https://github.com/metabase/metabase/issues/54382))
- 使用 `questionId={new}` 创建新问题 ([#54323](https://github.com/metabase/metabase/issues/54323))
- 调整浏览器开发者控制台中 SDK 版本兼容性警告的显示颜色 ([#54260](https://github.com/metabase/metabase/issues/54260))
- 在核心应用的两处位置添加 `for React` 标识 ([#54234](https://github.com/metabase/metabase/issues/54234))
- 将 `saveToCollectionId` 重命名为 `saveToCollection` ([#54225](https://github.com/metabase/metabase/issues/54225))
- 弃用 `CreateQuestion` 组件 ([#54212](https://github.com/metabase/metabase/issues/54212))
- 新增 SDK 调试信息组件 ([#54201](https://github.com/metabase/metabase/issues/54201))
- 为 `CreateQuestion` 组件更新新的查询布局 ([#53976](https://github.com/metabase/metabase/issues/53976))
- 在 SDK CLI 中回退至示例数据库时不再提示用户选择表 ([#53654](https://github.com/metabase/metabase/issues/53654))
- 当已存在容器时，SDK CLI 应尽早询问是否移除该容器 ([#53545](https://github.com/metabase/metabase/issues/53545))

### 错误修复 | 52.14

- BigQuery：修复更新字段值时抛出 `NoClassDefFoundError` 的问题 ([#54511](https://github.com/metabase/metabase/issues/54511))
- 修复条件格式中“等于”和“不等于”对 PK/PK 列无法正常工作的问题 ([#17448](https://github.com/metabase/metabase/issues/17448))

**Embedding SDK**

- [SDK] 修复 `mapQuestionClickActions` SDK 插件在 `InteractiveDashboard` 中不生效的问题 ([#54208](https://github.com/metabase/metabase/issues/54208))
- [SDK] 修复透视表可视化设置标签页切换时宽度突变突兀的问题 [#53885](https://github.com/metabase/metabase/issues/53885)
- [SDK] 修复切换可视化类型时透视表数值不显示的问题 ([#53901](https://github.com/metabase/metabase/issues/53901))
- [SDK] 修复开发者控制台报错“Function components cannot be given refs”的问题 ([#54280](https://github.com/metabase/metabase/issues/54280))
- [SDK] 修复 SDK 法律条款窗口中的文本溢出问题 ([#54541](https://github.com/metabase/metabase/issues/54541))

## Metabase 52.13

[官方更新日志](https://www.metabase.com/changelog/52#metabase-5213)

### 升级 | 52.13

#### Metabase 开源版 | 52.13

- Docker 镜像：[`metabase/metabase:v0.52.13.x`](https://hub.docker.com/r/metabase/metabase/tags)
- JAR 下载：[https://downloads.metabase.com/v0.52.13.x/metabase.jar](https://downloads.metabase.com/v0.52.13.x/metabase.jar)

#### Metabase 商业版 | 52.13

- Docker 镜像：[`metabase/metabase-enterprise:v1.52.13.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- JAR 下载：[https://downloads.metabase.com/enterprise/v1.52.13.x/metabase.jar](https://downloads.metabase.com/enterprise/v1.52.13.x/metabase.jar)

### 改进 | 52.13

**嵌入**

- 修复汇总侧栏中分桶标签在选中时不可见的问题 ([#54176](https://github.com/metabase/metabase/issues/54176))
- 修正 Embedding SDK 管理设置中的拼写错误 ([#54134](https://github.com/metabase/metabase/issues/54134))
- 移除从过滤列表中剔除包名时的拼写错误 ([#54072](https://github.com/metabase/metabase/issues/54072))
- [SDK] 过滤掉部分可能依赖 `@types/react` 的依赖项 ([#53821](https://github.com/metabase/metabase/issues/53821))
- [SDK] 为 CLI 生成的示例组件补充文档说明 ([#53695](https://github.com/metabase/metabase/issues/53695))
- 将“为嵌入 CLI 添加 Next.js 兼容性”向后移植至 52 版本 ([#53692](https://github.com/metabase/metabase/issues/53692))
- [SDK] 在 CLI 添加数据库连接前询问用户是否需要添加数据库 ([#53680](https://github.com/metabase/metabase/issues/53680))
- 移除 Embedding SDK 的测试版（beta）标识 ([#53596](https://github.com/metabase/metabase/issues/53596))
- [SDK] 创建仪表板及在集合浏览器中支持将 `collectionId` 处理为 `personal` ([#53553](https://github.com/metabase/metabase/issues/53553))
- 在嵌入 CLI 中使用 Next.js 实验性兼容层并输出提示信息 ([#50096](https://github.com/metabase/metabase/issues/50096))

**其他**

- [SDK] 将文档中的 SDK 版本更新至 0.52.11 ([#53913](https://github.com/metabase/metabase/issues/53913))
- 在连接健康检查期间添加日志记录 ([#53781](https://github.com/metabase/metabase/issues/53781))
- 支持批量获取个人集合名称以提升性能 ([#53572](https://github.com/metabase/metabase/issues/53572))

### 错误修复 | 52.13

**嵌入**

- [SDK] 修复仪表板空状态提示中编辑图标错位的问题 ([#53895](https://github.com/metabase/metabase/issues/53895))
- [SDK] 修复分桶选项中的视觉显示异常 ([#53880](https://github.com/metabase/metabase/issues/53880))
- 修复 Embedding SDK 错误图标未显示的问题 ([#50673](https://github.com/metabase/metabase/issues/50673))

## Metabase 52.12

[官方更新日志](https://www.metabase.com/changelog/52#metabase-5212)

### 升级 | 52.12

#### Metabase 开源版 | 52.12

- Docker 镜像：[`metabase/metabase:v0.52.12.x`](https://hub.docker.com/r/metabase/metabase/tags)
- JAR 下载：[https://downloads.metabase.com/v0.52.12.x/metabase.jar](https://downloads.metabase.com/v0.52.12.x/metabase.jar)

#### Metabase 商业版 | 52.12

- Docker 镜像：[`metabase/metabase-enterprise:v1.52.12.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- JAR 下载：[https://downloads.metabase.com/enterprise/v1.52.12.x/metabase.jar](https://downloads.metabase.com/enterprise/v1.52.12.x/metabase.jar)

### 改进 | 52.12

**嵌入**

- [SDK] 运行 CLI 时显示更明确的引导说明 ([#53658](https://github.com/metabase/metabase/issues/53658))
- [SDK] 当检测到不受支持的 React 版本时中止 CLI 并给出提示信息 ([#53656](https://github.com/metabase/metabase/issues/53656))
- [SDK] CLI 中的 Pro 许可证配置项默认设为 `false` ([#53655](https://github.com/metabase/metabase/issues/53655))
- 加快 Embedding SDK 构建速度 ([#53537](https://github.com/metabase/metabase/issues/53537))
- 在 JSON 文件中包含 Metabase URL，帮助用户明确 Metabase 实例地址 ([#53294](https://github.com/metabase/metabase/issues/53294))
- [SDK] 精简并完善 `InteractiveQuestion` 文档 ([#53283](https://github.com/metabase/metabase/issues/53283))
- 明确说明嵌入 CLI 不适用于已有的 Metabase 实例 ([#51384](https://github.com/metabase/metabase/issues/51384))

**其他**

- 处理配置存在歧义的 Snowflake 连接 ([#53645](https://github.com/metabase/metabase/issues/53645))
- 查询数据库权限时一次性获取所有数据库的权限 ([#53491](https://github.com/metabase/metabase/issues/53491))
- 启动时检查连通性 ([#52934](https://github.com/metabase/metabase/issues/52934))

## Metabase 52.11

[官方更新日志](https://www.metabase.com/changelog/52#metabase-5211)

### 升级 | 52.11

#### Metabase 开源版 | 52.11

- Docker 镜像：[`metabase/metabase:v0.52.11.x`](https://hub.docker.com/r/metabase/metabase/tags)
- JAR 下载：[https://downloads.metabase.com/v0.52.11.x/metabase.jar](https://downloads.metabase.com/v0.52.11.x/metabase.jar)

#### Metabase 商业版 | 52.11

- Docker 镜像：[`metabase/metabase-enterprise:v1.52.11.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- JAR 下载：[https://downloads.metabase.com/enterprise/v1.52.11.x/metabase.jar](https://downloads.metabase.com/enterprise/v1.52.11.x/metabase.jar)

### 改进 | 52.11

- 应用 CSS 容器查询（container queries）使分析组件支持响应式布局 ([#50095](https://github.com/metabase/metabase/issues/50095))
- 向后移植：不为启用连接身份模拟的用户缓存查询结果 ([#53533](https://github.com/metabase/metabase/issues/53533))

### 错误修复 | 52.11

- 修复在嵌入 CLI 中选择其他表时出现“Dashboard not found”错误的问题 ([#52796](https://github.com/metabase/metabase/issues/52796))

## Metabase 52.10

[官方更新日志](https://www.metabase.com/changelog/52#metabase-5210)

### 升级 | 52.10

#### Metabase 开源版 | 52.10

- Docker 镜像：[`metabase/metabase:v0.52.10.x`](https://hub.docker.com/r/metabase/metabase/tags)
- JAR 下载：[https://downloads.metabase.com/v0.52.10.x/metabase.jar](https://downloads.metabase.com/v0.52.10.x/metabase.jar)

#### Metabase 商业版 | 52.10

- Docker 镜像：[`metabase/metabase-enterprise:v1.52.10.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- JAR 下载：[https://downloads.metabase.com/enterprise/v1.52.10.x/metabase.jar](https://downloads.metabase.com/enterprise/v1.52.10.x/metabase.jar)

### 改进 | 52.10

**嵌入**

- 新增法律条款弹窗以展示 Embedding SDK 使用条款 ([#53139](https://github.com/metabase/metabase/issues/53139))
- [SDK] 移除 `Visualization` 组件中的不安全生命周期方法报错 ([#52885](https://github.com/metabase/metabase/issues/52885))
- [SDK] 移除 `ExplicitSize` 中由 `findDOMNode` 引发的控制台报错 ([#52253](https://github.com/metabase/metabase/issues/52253))
- 修复在 Next.js 中渲染组件组合时报错的问题 ([#51628](https://github.com/metabase/metabase/issues/51628))
- 修复 React Grid Layout 中因 `minWidth` 大于元素宽度或 `maxWidth` 引发的控制台报错 ([#48499](https://github.com/metabase/metabase/issues/48499))
- 修复 Embedding SDK 中明显可见的不安全 React 生命周期控制台报错 ([#48497](https://github.com/metabase/metabase/issues/48497))

### 错误修复 | 52.10

**管理**

- 修复无法修改或更新 Snowflake 连接的问题 ([#53141](https://github.com/metabase/metabase/issues/53141))
- 修复在 Metabase Pro 中通过 `/api/user` 端点设置 `user_group_memberships` 始终失败的问题 ([#46671](https://github.com/metabase/metabase/issues/46671))

**嵌入**

- 修复 Embedding SDK 中交互式问题默认布局内未应用主题样式的元素 ([#52261](https://github.com/metabase/metabase/issues/52261))
- 修复 Embedding SDK 中图表工具提示在低于首屏高度的位置不显示的问题 ([#51904](https://github.com/metabase/metabase/issues/51904))

**查询**

- 修复在趋势图上使用“按此日期筛选”下钻时报错的问题 ([#46168](https://github.com/metabase/metabase/issues/46168))

**其他**

- 修复任务历史（Task History）表行数据可能膨胀过大的问题 ([#52748](https://github.com/metabase/metabase/issues/52748))
- 修复瑞典克朗（Swedish Krona）货币符号显示为“Skr”而非“kr”的问题 ([#47374](https://github.com/metabase/metabase/issues/47374))

## Metabase 52.9

[官方更新日志](https://www.metabase.com/changelog/52#metabase-529)

### 升级 | 52.9

#### Metabase 开源版 | 52.9

- Docker 镜像：[`metabase/metabase:v0.52.9.x`](https://hub.docker.com/r/metabase/metabase/tags)
- JAR 下载：[https://downloads.metabase.com/v0.52.9.x/metabase.jar](https://downloads.metabase.com/v0.52.9.x/metabase.jar)

#### Metabase 商业版 | 52.9

- Docker 镜像：[`metabase/metabase-enterprise:v1.52.9.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- JAR 下载：[https://downloads.metabase.com/enterprise/v1.52.9.x/metabase.jar](https://downloads.metabase.com/enterprise/v1.52.9.x/metabase.jar)

### 改进 | 52.9

**嵌入**

- [SDK] 新增移除仪表板页脚的选项 ([#52555](https://github.com/metabase/metabase/issues/52555))
- 通过 Embedding SDK 进行身份验证时禁用新设备登录提醒邮件 ([#52196](https://github.com/metabase/metabase/issues/52196))

**其他**

- 兼容处理经双重 Base64 编码的旧版密钥 ([#52836](https://github.com/metabase/metabase/issues/52836))
- 为带标签的计数器指标初始化零值 ([#52834](https://github.com/metabase/metabase/issues/52834))
- 为 Materialize 配置功能排除项 ([#52045](https://github.com/metabase/metabase/issues/52045))

### 错误修复 | 52.9

**管理**

- 修复升级至 52.8 后旧权限弃用提醒邮件被反复触发发送的问题 ([#53054](https://github.com/metabase/metabase/issues/53054))

**查询**

- 修复模型元数据中的“显示为链接”配置不生效的问题 ([#51925](https://github.com/metabase/metabase/issues/51925))
- 修复按包含空值的字段分组时显示错误列下钻操作的问题 ([#49740](https://github.com/metabase/metabase/issues/49740))
- 修复打开指标时面包屑导航显示错误的问题 ([#47006](https://github.com/metabase/metabase/issues/47006))
- 修复更新类数据操作（Action）在查看和更新时时间戳列的值不一致的问题 ([#32840](https://github.com/metabase/metabase/issues/32840))

**报表**

- 修复透视表 XLSX 导出中透视表字段被命名为“Sum”而非实际列名的问题 ([#51342](https://github.com/metabase/metabase/issues/51342))
- 修复非透视 Excel 下载中“乘以某个数值”（缩放）设置不生效的问题 ([#50518](https://github.com/metabase/metabase/issues/50518))

**可视化**

- 修复仪表板卡片尺寸缩小时未遵循自定义分隔符样式的问题 ([#51075](https://github.com/metabase/metabase/issues/51075))
- 修复多指标无分组图表中无法修改系列颜色的问题 ([#46750](https://github.com/metabase/metabase/issues/46750))
- 修复百分比字段的迷你条形图对小于 100% 的数值显示满格条形的问题 ([#34257](https://github.com/metabase/metabase/issues/34257))
- 修复设为类别（category）的列允许数值聚合却无法设置样式与格式的问题 ([#30431](https://github.com/metabase/metabase/issues/30431))
- 修复条形图图例的字体回退与 `--mb-default-font-family` 不一致的问题 ([#53007](https://github.com/metabase/metabase/issues/53007))

**其他**

- 修复界面日志环形缓冲区（ring buffer）存储日志量未设上限的问题 ([#52537](https://github.com/metabase/metabase/issues/52537))
- 修复仪表板标签页名称未去除首尾空白字符的问题 ([#50797](https://github.com/metabase/metabase/issues/50797))

## Metabase 52.8

[官方更新日志](https://www.metabase.com/changelog/52#metabase-528)

### 升级 | 52.8

#### Metabase 开源版 | 52.8

- Docker 镜像：[`metabase/metabase:v0.52.8.x`](https://hub.docker.com/r/metabase/metabase/tags)
- JAR 下载：[https://downloads.metabase.com/v0.52.8.x/metabase.jar](https://downloads.metabase.com/v0.52.8.x/metabase.jar)

#### Metabase 商业版 | 52.8

- Docker 镜像：[`metabase/metabase-enterprise:v1.52.8.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- JAR 下载：[https://downloads.metabase.com/enterprise/v1.52.8.x/metabase.jar](https://downloads.metabase.com/enterprise/v1.52.8.x/metabase.jar)

### 改进 | 52.8

**查询**

- 支持在聚合表达式内部使用聚合函数 ([#52611](https://github.com/metabase/metabase/issues/52611))
- 在 Pro/Enterprise 版中不再自动持久化/缓存模型 ([#52209](https://github.com/metabase/metabase/issues/52209))

**其他**

- [SDK] 更新 Next.js 兼容层的组件列表 ([#52511](https://github.com/metabase/metabase/issues/52511))
- 支持在搜索结果上按 Cmd+Click 在新标签页打开链接 ([#35902](https://github.com/metabase/metabase/issues/35902))
- 修复“管理 > 数据模型 > 分群”中使用实体框架时加载器闪烁及出现双滚动条的问题 ([#52411](https://github.com/metabase/metabase/issues/52411))
- 将权重更新请求改为 PUT 方法 ([#52582](https://github.com/metabase/metabase/issues/52582))
- 在 `/api/ee/serialization/import` 中传递 `full_stacktrace` 参数 ([#52580](https://github.com/metabase/metabase/issues/52580))
- 使开源版上的 `/auth/sso` 返回 JSON 错误而非 404 HTML 页面 ([#51972](https://github.com/metabase/metabase/issues/51972))
- 不再对沙箱查询执行清理处理 ([#52710](https://github.com/metabase/metabase/issues/52710))
- 为改进后的搜索功能添加 Prometheus 指标 ([#52737](https://github.com/metabase/metabase/issues/52737), [#52652](https://github.com/metabase/metabase/issues/52652), [#52534](https://github.com/metabase/metabase/issues/52534), [#52452](https://github.com/metabase/metabase/issues/52452))
- 始终调度新的触发器 ([#52600](https://github.com/metabase/metabase/issues/52600))

### 错误修复 | 52.8

**管理**

- 修复自定义重映射中未显示日期字段的问题 ([#7108](https://github.com/metabase/metabase/issues/7108))
- 修复仪表板中无法按枚举（enum）字段筛选的问题 ([#40396](https://github.com/metabase/metabase/issues/40396))
- 修复同步时区日志可读性不佳的问题 ([#46867](https://github.com/metabase/metabase/issues/46867))

**数据库**

- 修复 Postgres XML 列无法可视化的问题 ([#50065](https://github.com/metabase/metabase/issues/50065))
- 修复 MongoDB 导出 CSV 时日期值附带时间部分的问题 ([#46856](https://github.com/metabase/metabase/issues/46856))
- 修复 Athena 导出 CSV 时日期值附带时间部分的问题 ([#46849](https://github.com/metabase/metabase/issues/46849))
- 修复 Presto JDBC 中 `yyyymmddhhmmss` 字节到时间戳类型强制转换失效的问题 ([#46848](https://github.com/metabase/metabase/issues/46848))
- 修复嵌套 Mongo 问题转换为原生查询时未预选表的问题 ([#40557](https://github.com/metabase/metabase/issues/40557))

**嵌入**

- 修复将静态问题字体设置为任意字体时嵌入预览未切换字体的问题 ([#45638](https://github.com/metabase/metabase/issues/45638))
- 修复 Embedding SDK `SaveQuestionForm` 组件中保存按钮与取消按钮尺寸不一致的问题 ([#50010](https://github.com/metabase/metabase/issues/50010))

**运维**

- 修复序列化功能两次导入含空实体 ID（NULL Entity ID）的同一 YAML 文件后导致导出失败的问题 ([#50106](https://github.com/metabase/metabase/issues/50106))

**内容组织**

- 修复向 ClickHouse 数据库上传包含 Unicode 字符的 CSV 文件时生成超长 URL 编码表名的问题 ([#52116](https://github.com/metabase/metabase/issues/52116))

**查询**

- 修复自定义表达式帮助弹出框被隐藏的问题 ([#52711](https://github.com/metabase/metabase/issues/52711))
- 修复升级至 52 版本后汇总下钻不显示底层字段的问题 ([#52627](https://github.com/metabase/metabase/issues/52627))
- 修复关联数据选择器未显示近期使用表的问题 ([#52523](https://github.com/metabase/metabase/issues/52523))
- 修复日期和数值筛选器默认名称不准确的问题 ([#51996](https://github.com/metabase/metabase/issues/51996))
- 修复数据操作（Action）无法设为公开的问题 ([#51282](https://github.com/metabase/metabase/issues/51282))
- 修复基于模型的问题中数值列点击行为不生效的问题 ([#51058](https://github.com/metabase/metabase/issues/51058))
- 修复包含变量模板标签的原生查询未禁用下钻的问题 ([#49051](https://github.com/metabase/metabase/issues/49051))
- 修复拖放子句后筛选器弹出框附着到错误触发元素的问题 ([#48922](https://github.com/metabase/metabase/issues/48922))
- 修复 `convertTimezone` 自定义表达式帮助中不应包含外部链接的问题 ([#27184](https://github.com/metabase/metabase/issues/27184))
- 修复将 `is empty` 和 `is not empty` 归入“排除”选项导致语义反转、令人困惑的问题 ([#26771](https://github.com/metabase/metabase/issues/26771))
- 修复在聚合“自定义表达式”中使用 `Coalesce` 异常的问题 ([#19289](https://github.com/metabase/metabase/issues/19289))

**报表**

- 修复编辑仪表板可视化标题时可能移除三点编辑菜单的问题 ([#46897](https://github.com/metabase/metabase/issues/46897))
- 修复 XLSX 导出未将列内容截断至 32767 个字符导致报错的问题 ([#42115](https://github.com/metabase/metabase/issues/42115))
- 修复自动更新至 Metabase 52.6 后邮件订阅中几乎所有图表都显示“无结果”的问题 ([#52467](https://github.com/metabase/metabase/issues/52467))

**可视化**

- 修复趋势卡片无法选择多个对比项的问题 ([#50686](https://github.com/metabase/metabase/issues/50686))
- 修复仪表板中工具提示被图表遮挡的问题 ([#52732](https://github.com/metabase/metabase/issues/52732))

## Metabase 52.7

[官方更新日志](https://www.metabase.com/changelog/52#metabase-527)

### 升级 | 52.7

#### Metabase 开源版 | 52.7

- Docker 镜像：[`metabase/metabase:v0.52.7.x`](https://hub.docker.com/r/metabase/metabase/tags)
- JAR 下载：[https://downloads.metabase.com/v0.52.7.x/metabase.jar](https://downloads.metabase.com/v0.52.7.x/metabase.jar)

#### Metabase 商业版 | 52.7

- Docker 镜像：[`metabase/metabase-enterprise:v1.52.7.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- JAR 下载：[https://downloads.metabase.com/enterprise/v1.52.7.x/metabase.jar](https://downloads.metabase.com/enterprise/v1.52.7.x/metabase.jar)

### 改进 | 52.7

**数据库**

- 支持使用服务主体通过 OAuth（OAuth M2M）对 Databricks 进行访问认证 ([#51276](https://github.com/metabase/metabase/issues/51276))
- 加快 Snowflake 的同步速度 ([#49624](https://github.com/metabase/metabase/issues/49624))

**嵌入**

- 更新 Node.js 静态嵌入代码模板（改用 `const` 替代 `var`） ([#52366](https://github.com/metabase/metabase/issues/52366))
- 为交互式问题下拉菜单添加弹出框（popover）属性 ([#52225](https://github.com/metabase/metabase/issues/52225))
- 在 Embedding SDK 中合并可视化类型与设置按钮 ([#52076](https://github.com/metabase/metabase/issues/52076))
- 确保自定义表达式编辑器内的样式保持生效 ([#51878](https://github.com/metabase/metabase/issues/51878))
- 在 Embedding SDK 中禁用自定义点击操作 ([#51099](https://github.com/metabase/metabase/issues/51099))
- 新增交互式问题图表设置下拉菜单（Chart Settings Dropdown）组件 ([#50976](https://github.com/metabase/metabase/issues/50976))

**其他**

- 新增表时自动检测现有沙箱并将该表设为表级阻止（table-level block） ([#52052](https://github.com/metabase/metabase/issues/52052))
- 修复列选择界面中长名称换行异常的问题 ([#52245](https://github.com/metabase/metabase/issues/52245), [#52290](https://github.com/metabase/metabase/issues/52290))
- 允许图表控制按钮根据文本长度自适应调整尺寸 ([#52356](https://github.com/metabase/metabase/issues/52356))
- 在输入框下方显示错误信息 ([#52235](https://github.com/metabase/metabase/issues/52235))
- 更新 v52.7 的翻译源文件 ([#52315](https://github.com/metabase/metabase/issues/52315))
- 优化主题切换时的过渡动画问题 ([#52265](https://github.com/metabase/metabase/issues/52265))
- 向 Prometheus 新增 `csv_upload_failed` 指标 ([#52219](https://github.com/metabase/metabase/issues/52219))
- 性能优化：优化 `metabase.formatter/strip-trailing-zeroes` ([#51774](https://github.com/metabase/metabase/issues/51774))

### 错误修复 | 52.7

**查询**

- 修复更改分组字段的时间粒度后排序生成错误 SQL 的问题 ([#52124](https://github.com/metabase/metabase/issues/52124))
- 修复在汇总后带有筛选条件的查询中执行按列分组下钻失败的问题 ([#52221](https://github.com/metabase/metabase/issues/52221))
- 修复使用空值执行下钻时应用崩溃的问题 ([#51751](https://github.com/metabase/metabase/issues/51751))
- 修复自定义列公式自动补全会覆盖现有公式部分内容的问题 ([#50925](https://github.com/metabase/metabase/issues/50925))
- 修复尝试添加自定义表达式聚合时错误提示令人困惑的问题 ([#50753](https://github.com/metabase/metabase/issues/50753))
- 修复汇总后按未分桶的自定义日期列排序失败的问题 ([#49809](https://github.com/metabase/metabase/issues/49809))
- 修复编辑问题时为多系列可视化生成错误分组的问题 ([#48358](https://github.com/metabase/metabase/issues/48358))
- 修复汇总后存在筛选条件时表格丢失下钻功能的问题 ([#46932](https://github.com/metabase/metabase/issues/46932))
- 修复聚合选择器未显示全部列的问题 ([#46832](https://github.com/metabase/metabase/issues/46832))
- 修复卡片未遵循默认值的问题（自 0.47.12 升级至 0.48.8 或 0.49.8 后出现） ([#40038](https://github.com/metabase/metabase/issues/40038))
- 修复自定义表达式错误提示有时具有误导性的问题 ([#15892](https://github.com/metabase/metabase/issues/15892))

**报表**

- 修复订阅图表中星期几的显示与 Metabase 内实际可视化不一致的问题 ([#49166](https://github.com/metabase/metabase/issues/49166))
- 修复复制仪表板时未保留“全宽（Full width）”设置的问题 ([#44640](https://github.com/metabase/metabase/issues/44640))
- 修复仪表板订阅包含标题卡片时出现“URI Illegal character in opaque part”错误的问题 ([#42057](https://github.com/metabase/metabase/issues/42057))

**嵌入**

- 修复 Mantine 组件中 `error` 颜色的悬停色异常问题 ([#52371](https://github.com/metabase/metabase/issues/52371))
- 修复在 Embedding SDK 中显示部分 PNG 图片时 URL 无效的问题 ([#52102](https://github.com/metabase/metabase/issues/52102))
- 修复 Embedding SDK 中 `CreateDashboardModal` 组件的输入框占位文本颜色与创建按钮背景色未正确应用主题的问题 ([#52027](https://github.com/metabase/metabase/issues/52027))
- 修复笔记本数据选择器在 Embedding SDK 入门套件环境中报错的问题 ([#51906](https://github.com/metabase/metabase/issues/51906))
- 修复在浅色与深色主题间切换时仪表板筛选器缺少过渡效果的问题 ([#51848](https://github.com/metabase/metabase/issues/51848))
- 修复 SDK 横幅文档链接错误并使文档链接更加细化的问题 ([#51680](https://github.com/metabase/metabase/issues/51680))
- 修复 SDK 组件处理不同实体 ID 格式时行为混乱的问题 ([#49581](https://github.com/metabase/metabase/issues/49581))
- 修复分组列搜索空状态文本颜色错误的问题 ([#46667](https://github.com/metabase/metabase/issues/46667))
- 修复将静态仪表板字体修改为其他字体后再改回实例字体时嵌入预览未切换字体的问题 ([#45637](https://github.com/metabase/metabase/issues/45637))

**其他**

- 修复 Redshift 中 `yyyymmddhhmmss` 字节到时间戳类型强制转换失效的问题 ([#46850](https://github.com/metabase/metabase/issues/46850))
- 修复可视化选项失效的问题 ([#51936](https://github.com/metabase/metabase/issues/51936))
- 修复列出所有模型时发生意外错误的问题 ([#48144](https://github.com/metabase/metabase/issues/48144))

## Metabase 52.6

[官方更新日志](https://www.metabase.com/changelog/52#metabase-526)

### 升级 | 52.6

#### Metabase 开源版 | 52.6

- Docker 镜像：[`metabase/metabase:v0.52.6.x`](https://hub.docker.com/r/metabase/metabase/tags)
- JAR 下载：[https://downloads.metabase.com/v0.52.6.x/metabase.jar](https://downloads.metabase.com/v0.52.6.x/metabase.jar)

#### Metabase 商业版 | 52.6

- Docker 镜像：[`metabase/metabase-enterprise:v1.52.6.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- JAR 下载：[https://downloads.metabase.com/enterprise/v1.52.6.x/metabase.jar](https://downloads.metabase.com/enterprise/v1.52.6.x/metabase.jar)

### 改进 | 52.6

**可视化**

- 修复多阶段查询中的透视表下钻问题 ([#51950](https://github.com/metabase/metabase/issues/51950))
- 优化透视表 CSV 导出性能 ([#51985](https://github.com/metabase/metabase/issues/51985))

**数据库**

- 支持 Databricks OAuth M2M 身份验证 ([#51900](https://github.com/metabase/metabase/issues/51900))
- 将密钥对（key-pair）设为 Snowflake 的默认身份验证方式 ([#51248](https://github.com/metabase/metabase/issues/51248))
- 改进对异常断开数据库连接的处理 ([#51176](https://github.com/metabase/metabase/issues/51176))
- 修复 ClickHouse 文件上传问题 ([#52181](https://github.com/metabase/metabase/issues/52181))

**Embedding SDK**

- 按新设计更新错误状态配色 ([#52029](https://github.com/metabase/metabase/issues/52029))
- 修复使用 `--watch` 构建的 SDK 产物无法再与 Cypress 协同工作的问题 ([#51930](https://github.com/metabase/metabase/issues/51930))
- 改造 `ChartsettingOrderedItems` 以与 `ChartSettingSelect` 保持一致 ([#51332](https://github.com/metabase/metabase/issues/51332))
- 修复 `ChartSettingsPopover` 的样式与 `z-index` 层级问题 ([#51154](https://github.com/metabase/metabase/issues/51154))
- [SDK] 修复 SDK 图表设置中 `ColorSelector` 的对齐问题 ([#51000](https://github.com/metabase/metabase/issues/51000))
- [SDK] 调整交互式问题（Interactive Question）布局 ([#50152](https://github.com/metabase/metabase/issues/50152))

**其他**

- 在每个实例上运行搜索索引工作进程 ([#52108](https://github.com/metabase/metabase/issues/52108))
- 默认启用实时搜索索引，无需开启实验性特性开关 ([#52018](https://github.com/metabase/metabase/issues/52018))
- 为搜索索引队列添加追踪日志并修复计时器 ([#52017](https://github.com/metabase/metabase/issues/52017))
- 重构集合列表查询以提升性能 ([#51929](https://github.com/metabase/metabase/issues/51929))
- [通知] 降低内存占用 ([#51708](https://github.com/metabase/metabase/issues/51708))
- 在“创建 API 密钥”弹窗中显示后端返回的错误信息 ([#51395](https://github.com/metabase/metabase/issues/51395))

### 错误修复 | 52.6

**查询**

- 修复同比（YoY）可视化中 2025 年显示两个“第 1 周”数据点的问题 ([#51777](https://github.com/metabase/metabase/issues/51777))
- 修复包含聚合的查询结果未能正确缓存的问题 ([#51672](https://github.com/metabase/metabase/issues/51672))

**仪表板**

- 修复移除联动筛选器的源筛选器后，后者失效并残留无效引用的问题 ([#49556](https://github.com/metabase/metabase/issues/49556))
- 修复修改仪表板中其他筛选器时字段筛选器立即解除关联的问题 ([#51957](https://github.com/metabase/metabase/issues/51957))
- 修复移动端视口下文本卡片中的长文本未自动换行的问题 ([#35337](https://github.com/metabase/metabase/issues/35337))
- 修复邮件中的仪表板/铃铛图标未与邮件标题顶部对齐的问题 ([#18791](https://github.com/metabase/metabase/issues/18791))

**可视化**

- 修复透视表在调整视口大小前无法渲染的问题 ([#51926](https://github.com/metabase/metabase/issues/51926))
- 修复无法修改 X 轴或 Y 轴日期格式的问题 ([#51839](https://github.com/metabase/metabase/issues/51839))
- 修复上次更新后缺失“透视表”按钮的问题 ([#9874](https://github.com/metabase/metabase/issues/9874))
- 修复地图无法通过鼠标滚轮缩放和平移的问题 ([#9437](https://github.com/metabase/metabase/issues/9437))
- 修复时间序列图表使用对数刻度（Log scale）时出现的问题 ([#4286](https://github.com/metabase/metabase/issues/4286))

**其他**

- 修复将 Snowflake 从密码认证切换至 RSA 认证时交互流程令人困惑的问题 ([#51057](https://github.com/metabase/metabase/issues/51057))
- 修复基础数据操作（Action）在主键为 UUID 的模型上无法正常工作的问题 ([#47139](https://github.com/metabase/metabase/issues/47139))
- 修复通过序列化加载实体时会误将目标实例上的用户设为已激活状态的问题 ([#51801](https://github.com/metabase/metabase/issues/51801))

## Metabase 52.5

[官方更新日志](https://www.metabase.com/changelog/52#metabase-525)

### 升级 | 52.5

#### Metabase 开源版 | 52.5

- Docker 镜像：[`metabase/metabase:v0.52.5.x`](https://hub.docker.com/r/metabase/metabase/tags)
- JAR 下载：[https://downloads.metabase.com/v0.52.5.x/metabase.jar](https://downloads.metabase.com/v0.52.5.x/metabase.jar)

#### Metabase 商业版 | 52.5

- Docker 镜像：[`metabase/metabase-enterprise:v1.52.5.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- JAR 下载：[https://downloads.metabase.com/enterprise/v1.52.5.x/metabase.jar](https://downloads.metabase.com/enterprise/v1.52.5.x/metabase.jar)

### 改进 | 52.5

- 将 JWT 身份提供程序 URI（Identity Provider URI）设为可选配置 ([#51826](https://github.com/metabase/metabase/issues/51826))
- 支持在 Embedding SDK 中通过主题配置 `EditableDashboard` 组件的网格颜色 ([#47567](https://github.com/metabase/metabase/issues/47567))
- 若干无障碍（a11y）小幅改进 ([#51577](https://github.com/metabase/metabase/issues/51577))

### 错误修复 | 52.5

- 修复鼠标悬停后折线图线条消失的问题 ([#51383](https://github.com/metabase/metabase/issues/51383))

## Metabase 52.4

[官方更新日志](https://www.metabase.com/changelog/52#metabase-524)

### 升级 | 52.4

#### Metabase 开源版 | 52.4

- Docker 镜像：[`metabase/metabase:v0.52.4`](https://hub.docker.com/r/metabase/metabase/tags)
- JAR 下载：[https://downloads.metabase.com/v0.52.4/metabase.jar](https://downloads.metabase.com/v0.52.4/metabase.jar)

#### Metabase 商业版 | 52.4

- Docker 镜像：[`metabase/metabase-enterprise:v1.52.4`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- JAR 下载：[https://downloads.metabase.com/enterprise/v1.52.4/metabase.jar](https://downloads.metabase.com/enterprise/v1.52.4/metabase.jar)

### 改进 | 52.4

**数据库**

- 为 Druid JDBC 驱动添加基本身份验证（Basic Auth）支持 ([#45728](https://github.com/metabase/metabase/issues/45728))

**可视化**

- 在桑基图工具提示中显示百分比 ([#51193](https://github.com/metabase/metabase/issues/51193))

**查询**

- 为联动筛选器查询添加日志记录 ([#46888](https://github.com/metabase/metabase/issues/46888))

**其他**

- 性能优化：为 `url?` 和 `email?` 谓词添加快速路径 ([#51522](https://github.com/metabase/metabase/issues/51522))
- [OpenAPI] 减少生成文档中 `oneOf`/`allOf` 的数量 ([#51495](https://github.com/metabase/metabase/issues/51495))
- [清理] 允许关闭集合清理横幅提示 ([#51434](https://github.com/metabase/metabase/issues/51434))
- 使用小型线程池异步发送订阅（Pulse） ([#51380](https://github.com/metabase/metabase/issues/51380))
- 移除 Slack 错误信息的翻译处理 ([#51375](https://github.com/metabase/metabase/issues/51375))
- 新增搜索错误相关的 Prometheus 指标 ([#51357](https://github.com/metabase/metabase/issues/51357))
- 在多实例之间协调搜索索引的创建与轮换 ([#51279](https://github.com/metabase/metabase/issues/51279))

### 错误修复 | 52.4

**数据库**

- 修复在 SQL Server / Azure Synapse 中无法按 UUID 类型的 ID 列筛选的问题 ([#51189](https://github.com/metabase/metabase/issues/51189))
- 修复在 MongoDB 中对多阶段问题应用筛选器时生成无效查询的问题 ([#50832](https://github.com/metabase/metabase/issues/50832))

**仪表板**

- 修复全屏深色模式下包含表格的仪表板内容几乎不可见的问题 ([#51524](https://github.com/metabase/metabase/issues/51524))

**报表**

- 修复使用“乘以某个数值”设置时导出格式化 CSV 或 JSON 会对数值字段执行四舍五入的问题 ([#49439](https://github.com/metabase/metabase/issues/49439))
- 修复仪表板 PDF 导出内容被截断的问题 ([#51491](https://github.com/metabase/metabase/issues/51491))

**可视化**

- 修复柱状图柱条重叠的问题 ([#51521](https://github.com/metabase/metabase/issues/51521))
- 修复点击“查看详情”时选中错误折线的问题 ([#51301](https://github.com/metabase/metabase/issues/51301))

**其他**

- 修复无权限用户在命令面板中仍会看到管理操作的问题 ([#49729](https://github.com/metabase/metabase/issues/49729))
- 修复 52 版本中应用数据库发生死锁的问题 ([#51316](https://github.com/metabase/metabase/issues/51316))
- 修复清理查询执行日志时可能超时的问题 ([#51432](https://github.com/metabase/metabase/issues/51432))
- 修复新版指标 API 缺少人类可读文本形式指标定义的问题 ([#51303](https://github.com/metabase/metabase/issues/51303))

## Metabase 52.3

[官方更新日志](https://www.metabase.com/changelog/52#metabase-523)

### 升级 | 52.3

> 升级前请务必备份 Metabase 应用数据库！

请参阅[升级指南](https://www.metabase.com/docs/latest/installation-and-operation/upgrading-metabase)。

[充分发挥 Metabase 的价值](https://www.metabase.com/pricing?utm_source=github-release-notes)。进一步了解高级功能、托管云服务与一流技术支持。

#### Metabase 开源版 | 52.3

- Docker 镜像：[`metabase/metabase:v0.52.3`](https://hub.docker.com/r/metabase/metabase/tags)
- JAR 下载：[https://downloads.metabase.com/v0.52.3/metabase.jar](https://downloads.metabase.com/v0.52.3/metabase.jar)

#### Metabase 商业版 | 52.3

- Docker 镜像：[`metabase/metabase-enterprise:v1.52.3`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- JAR 下载：[https://downloads.metabase.com/enterprise/v1.52.3/metabase.jar](https://downloads.metabase.com/enterprise/v1.52.3/metabase.jar)

### 改进 | 52.3

**嵌入**

- 修复嵌入加载器未随 `#locale` 参数进行本地化翻译的问题 ([#50841](https://github.com/metabase/metabase/issues/50841))
- 支持在 Embedding SDK 的 `InteractiveQuestion` 组件中传入参数值 ([#50493](https://github.com/metabase/metabase/issues/50493))
- [SDK] 为 Next.js 创建“兼容层” ([#50439](https://github.com/metabase/metabase/issues/50439))
- [SDK] 当组件在 Provider 之外渲染时避免导致宿主应用崩溃 ([#50736](https://github.com/metabase/metabase/issues/50736))

**查询**

- 修复多阶段查询中的分布下钻问题 ([#51247](https://github.com/metabase/metabase/issues/51247))

**其他**

- 使用 `pr-str` 输出日志数据以确保其可解析 ([#51275](https://github.com/metabase/metabase/issues/51275))
- 增加搜索索引维护相关的日志输出 ([#51206](https://github.com/metabase/metabase/issues/51206))
- 搜索索引尚未就绪时提供更清晰的诊断信息 ([#51201](https://github.com/metabase/metabase/issues/51201))
- 在匹配逻辑中对阶段编号（stage number）增加保护校验 ([#51263](https://github.com/metabase/metabase/issues/51263))
- 更新 `embedding-sdk-react` 和 `embedding-iframe` 的 `x-metabase-clients` 追踪标识 ([#51179](https://github.com/metabase/metabase/issues/51179))
- 减少 Snowflake 的冗余日志输出 ([#51138](https://github.com/metabase/metabase/issues/51138))
- 修正告警条件文案 ([#51117](https://github.com/metabase/metabase/issues/51117))
- 修复“邀请”页面截图 ([#51098](https://github.com/metabase/metabase/issues/51098))
- [搜索] 以直方图形式统计条目平均索引耗时 ([#51095](https://github.com/metabase/metabase/issues/51095))
- 修复新手引导折叠项有时会展开到视口之外的问题 ([#51006](https://github.com/metabase/metabase/issues/51006))
- 精简已取消请求的过于冗长的日志输出 ([#50992](https://github.com/metabase/metabase/issues/50992))
- 使用 `time_history` 图标展示问题的最后更新时间 ([#50952](https://github.com/metabase/metabase/issues/50952))
- 封装默认参与搜索的模型范围 ([#50938](https://github.com/metabase/metabase/issues/50938))
- 启用错误报告功能 ([#50856](https://github.com/metabase/metabase/issues/50856))
- 使侧栏中的“如何使用 Metabase”链接支持关闭隐藏 ([#50536](https://github.com/metabase/metabase/issues/50536))
- 通过 `describe-indexes` 加快数据库同步速度 ([#49981](https://github.com/metabase/metabase/issues/49981))

### 错误修复 | 52.3

**数据库**

- 修复视图和物化视图未能正常同步的问题 ([#50223](https://github.com/metabase/metabase/issues/50223))

**查询**

- 修复无法保存包含超长交叉表（crosstab）定义的原生查询的问题 ([#51131](https://github.com/metabase/metabase/issues/51131))
- 修复通过点击行为更新筛选器时无法填充数据操作（Action）字段的问题 ([#51020](https://github.com/metabase/metabase/issues/51020))
- 修复所选筛选值的顺序不同导致哈希不匹配进而触发缓存未命中的问题 ([#48887](https://github.com/metabase/metabase/issues/48887))
- 修复对来自关联表和自定义列的属性按“一天中的小时”分组时报错的问题 ([#48058](https://github.com/metabase/metabase/issues/48058))

**报表**

- 修复 PDF 导出在仪表板中间截断内容的问题 ([#50584](https://github.com/metabase/metabase/issues/50584))

**可视化**

- 修复瀑布图总计柱缺少工具提示的问题 ([#48118](https://github.com/metabase/metabase/issues/48118))

**其他**

- 修复初始值位于其他用户的个人集合时，实体选择器生成错误初始路径的问题 ([#50604](https://github.com/metabase/metabase/issues/50604))
- 修复密码包含特殊字符 `{{` 或 `[[` 时无法通过 `config.yml` 启动实例的问题 ([#31562](https://github.com/metabase/metabase/issues/31562))
- 修复 master 分支上写入设置时报错的问题 ([#50978](https://github.com/metabase/metabase/issues/50978))
- 修复向问题 URL 重复传递两次 `?limit=` 参数时返回裸 500 错误的问题 ([#45345](https://github.com/metabase/metabase/issues/45345))

## Metabase 52.2

[官方更新日志](https://www.metabase.com/changelog/52#metabase-522)

### 升级 | 52.2

#### Metabase 开源版 | 52.2

- Docker 镜像：[`metabase/metabase:v0.52.2`](https://hub.docker.com/r/metabase/metabase/tags)
- JAR 下载：[https://downloads.metabase.com/v0.52.2/metabase.jar](https://downloads.metabase.com/v0.52.2/metabase.jar)

#### Metabase 商业版 | 52.2

- Docker 镜像：[`metabase/metabase-enterprise:v1.52.2`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- JAR 下载：[https://downloads.metabase.com/enterprise/v1.52.2/metabase.jar](https://downloads.metabase.com/enterprise/v1.52.2/metabase.jar)

### 改进 | 52.2

- 优化未启用嵌入功能时的嵌入配置流程 ([#50842](https://github.com/metabase/metabase/issues/50842))
- 修复新版搜索中模型筛选相关的边界情况 ([#50937](https://github.com/metabase/metabase/issues/50937))
- 推出全新改进的示例集合 ([#50829](https://github.com/metabase/metabase/issues/50829))
- 确保在令牌状态记忆化缓存期间正确获取用户数 ([#50813](https://github.com/metabase/metabase/issues/50813))
- 在“浏览模型”和“浏览指标”页面显示 `/api/search` 返回的错误信息 ([#50713](https://github.com/metabase/metabase/issues/50713))
- 新增非管理员用户的新手引导清单 ([#50576](https://github.com/metabase/metabase/issues/50576))
- 弃用告警与订阅（Alert 和 Pulse）API ([#50453](https://github.com/metabase/metabase/issues/50453))

### 错误修复 | 52.2

**查询**

- 修复 Postgres 枚举（enum）字段上“为空”和“不为空”筛选器失效的问题 ([#48022](https://github.com/metabase/metabase/issues/48022))

**可视化**

- 修复饼图在包含负值时停止工作的问题 ([#50692](https://github.com/metabase/metabase/issues/50692))
- 修复工具提示无法正常显示的问题 ([#50630](https://github.com/metabase/metabase/issues/50630))

## Metabase 52.1

[官方更新日志](https://www.metabase.com/changelog/52#metabase-521)

### 升级 | 52.1

#### Metabase 开源版 | 52.1

- Docker 镜像：[`metabase/metabase:v0.52.1`](https://hub.docker.com/r/metabase/metabase/tags)
- JAR 下载：[https://downloads.metabase.com/v0.52.1/metabase.jar](https://downloads.metabase.com/v0.52.1/metabase.jar)

#### Metabase 商业版 | 52.1

- Docker 镜像：[`metabase/metabase-enterprise:v1.52.1`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- JAR 下载：[https://downloads.metabase.com/enterprise/v1.52.1/metabase.jar](https://downloads.metabase.com/enterprise/v1.52.1/metabase.jar)

### 新功能 | 52.1

**可视化**

- [桑基图](https://www.metabase.com/docs/v0.52/questions/sharing/visualizations/sankey) / 用户流向可视化 ([#11888](https://github.com/metabase/metabase/issues/11888), [#29671](https://github.com/metabase/metabase/issues/29671), [#50550](https://github.com/metabase/metabase/issues/50550), [#50611](https://github.com/metabase/metabase/issues/50611))
- 为柱状图、折线图及其他图表新增灰色系配色 ([#49130](https://github.com/metabase/metabase/issues/49130))

**嵌入**

- 静态嵌入支持通过哈希参数 `#locale=xx` 设置界面语言本地化 ([#8490](https://github.com/metabase/metabase/issues/8490), [#49770](https://github.com/metabase/metabase/issues/49770), [#50313](https://github.com/metabase/metabase/issues/50313), [#50199](https://github.com/metabase/metabase/issues/50199))

**查询**

- 当问题不可编辑时显示“仅查看（view-only）”徽章 ([#48791](https://github.com/metabase/metabase/issues/48791))

**仪表板**

- 支持将仪表板筛选器连接至任意查询阶段的列 ([#46519](https://github.com/metabase/metabase/issues/46519))
- 已验证仪表板（Verified dashboards） ([#48954](https://github.com/metabase/metabase/issues/48954), [#49398](https://github.com/metabase/metabase/issues/49398))

### 改进 | 52.1

- 增强搜索：提升搜索速度、匹配准确度与排序效果 ([#40964](https://github.com/metabase/metabase/issues/40964), [#50684](https://github.com/metabase/metabase/issues/50684), [#50778](https://github.com/metabase/metabase/issues/50778))
  - 当前位于特性开关之后，可通过设置环境变量 `MB_SEARCH_ENGINE=appdb` 启用。

**Embedding SDK**

- 在 Embedding SDK 的问题组件中使用普通字符串类型替代 NanoID 表示实体 ID ([#50563](https://github.com/metabase/metabase/issues/50563))
- 为 `StaticDashboard` 补齐 `InteractiveDashboard` 的缺失属性以保持 SDK 一致性 ([#50490](https://github.com/metabase/metabase/issues/50490))
- 重命名 SDK 组件中的参数值属性以契合各自使用场景 ([#50492](https://github.com/metabase/metabase/issues/50492))
- 支持在 SDK 的集合浏览器（Collection Browser）组件中隐藏“最后编辑时间/编辑者”信息 ([#49232](https://github.com/metabase/metabase/issues/49232))

<details>
<summary>查看更多改进……</summary>

**界面调整**

- 嵌入场景下的笔记本采用旧版数据选择器 ([#50535](https://github.com/metabase/metabase/issues/50535))
- 在侧栏和“浏览数据库”页面新增“添加数据库”按钮 ([#49088](https://github.com/metabase/metabase/issues/49088), [#49499](https://github.com/metabase/metabase/issues/49499))
- 在带存储能力的 Cloud 实例中提供更醒目的“上传 CSV”按钮 ([#49500](https://github.com/metabase/metabase/issues/49500))
- 优化新手引导体验 ([#49570](https://github.com/metabase/metabase/issues/49570), [#50579](https://github.com/metabase/metabase/issues/50579))
- 当单选搜索框尚未输入筛选值时不预先展示候选值 ([#49577](https://github.com/metabase/metabase/issues/49577))
- 在仪表板信息侧边抽屉中显示仪表板标签页的实体 ID ([#48385](https://github.com/metabase/metabase/issues/48385))
- 新增升级引导侧边抽屉标签页 ([#48100](https://github.com/metabase/metabase/issues/48100))
- 更新字段重映射选项中的字段选择器 ([#50458](https://github.com/metabase/metabase/issues/50458))

**其他**

- 更新 v52.1 的多语言翻译 ([#50534](https://github.com/metabase/metabase/issues/50534))
- 传递实体 ID 执行导出时不再要求前缀 ([#50786](https://github.com/metabase/metabase/issues/50786))
- 在诊断信息弹窗中加入指标信息 ([#50328](https://github.com/metabase/metabase/issues/50328))
- 不再在 Docker 基础镜像中硬编码 `Linux/x64` 架构 ([#49979](https://github.com/metabase/metabase/issues/49979))
- 在 `/api/docs` 使用 Scalar 渲染 OpenAPI 文档 ([#48199](https://github.com/metabase/metabase/issues/48199))
- 移除 `POST /api/user/:id/send_invite` 端点 ([#48976](https://github.com/metabase/metabase/issues/48976))
- 在 `/api/database/:id/fields` 响应中返回表 ID ([#14437](https://github.com/metabase/metabase/issues/14437))

</details>

### 错误修复 | 52.1

**内容组织**

- 修复实体选择器不允许选择只读集合中问题的问题 ([#50602](https://github.com/metabase/metabase/issues/50602))

**查询**

- 修复默认筛选组件选用“搜索框”时实际仍使用“下拉列表”输入框的问题 ([#44665](https://github.com/metabase/metabase/issues/44665))
- 修复编辑包含多个值的“包含（Contains）”筛选器自定义表达式时报错的问题 ([#49304](https://github.com/metabase/metabase/issues/49304))
- 修复对汇总结果下钻时仅显示第一张表字段的问题 ([#48032](https://github.com/metabase/metabase/issues/48032))
- 修复模型返回空结果集时无法编辑该模型元数据的问题 ([#37300](https://github.com/metabase/metabase/issues/37300))
- 修复在聚合后添加自定义列导致仪表板筛选能力严重受限的问题 ([#19744](https://github.com/metabase/metabase/issues/19744))
- 修复隐藏表后无法编辑已使用该表的现有问题的问题 ([#15947](https://github.com/metabase/metabase/issues/15947))
- 修复查询错误信息被运行按钮遮挡而无法查看的问题 ([#12586](https://github.com/metabase/metabase/issues/12586))

**可视化**

- 修复折线图宽度较小时不显示工具提示和数据点数值的问题 ([#47847](https://github.com/metabase/metabase/issues/47847))

**Embedding SDK**

- [SDK] 修复宿主应用先引入 CSS 再引入 SDK 时，`body` 和 `h1` 标签被核心应用样式覆盖的问题 ([#50279](https://github.com/metabase/metabase/issues/50279))

**订阅与提醒**

- 修复选择 Slack 频道时拖动滚动条会导致菜单消失的问题 ([#33383](https://github.com/metabase/metabase/issues/33383))
- 修复非英语区域设置下仪表板订阅侧栏中“已发送”文本缺少右侧内边距的问题 ([#24150](https://github.com/metabase/metabase/issues/24150))
- 修复删除告警弹窗在删除告警时未显示 Webhook 名称的问题 ([#48428](https://github.com/metabase/metabase/issues/48428))
- 修复未配置 Slack 时告警弹窗仍将 Slack 显示为可用渠道的问题 ([#48407](https://github.com/metabase/metabase/issues/48407))
- 修复删除告警弹窗显示实际未启用渠道的问题 ([#48402](https://github.com/metabase/metabase/issues/48402))

**其他**

- 修复 v51 缺失缓存响应头的问题 ([#50373](https://github.com/metabase/metabase/issues/50373))
