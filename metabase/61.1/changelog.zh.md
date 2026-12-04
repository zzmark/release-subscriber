# Metabase 61.1

[官方更新日志](https://www.metabase.com/changelog/61#metabase-611)

## 本版有哪些更新？ | 61.1

- [嵌入式分析更新](https://www.metabase.com/changelog/61#embedded-analytics-updates--611)
- [AI 更新](https://www.metabase.com/changelog/61#ai-updates--611)
- [新功能](https://www.metabase.com/changelog/61#new-features--611)
- [改进](https://www.metabase.com/changelog/61#enhancements--611)
- [错误修复](https://www.metabase.com/changelog/61#bug-fixes--611)

## 升级 | 61.1

### Metabase 开源版 | 61.1

- Docker 镜像： [`metabase/metabase:v0.61.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.61.x/metabase.jar)

### Metabase 商业版 | 61.1

- Docker 镜像： [`metabase/metabase-enterprise:v1.61.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.61.x/metabase.jar)

## 嵌入式分析更新 | 61.1

- **嵌入内容的详细使用情况分析**（Pro/Enterprise）
  - [使用情况分析](https://www.metabase.com/docs/latest/usage-and-performance-tools/usage-analytics)集合中新增仪表板，可按嵌入内容、身份验证类型和租户等维度查看浏览量和用户数。
  - 开启个人身份信息（PII）识别后，还可按主机、用户代理和 IP 等记录分析数据。
  - 查询日志分析新增列，显示查询是否使用了数据库路由或身份模拟。
- **模块化嵌入主题**（Pro/Enterprise）
  - 为嵌入内容创建并保存外观主题预设，包括字体和颜色，然后一键应用。
  - 前往**管理 > 嵌入 > 主题**创建并保存主题，然后在嵌入向导（Ctrl+k > 新建嵌入）中使用。
- **模块化嵌入的移动端体验**
  - 改进移动端嵌入组件中图表、可视化设置、查询构建器和集合浏览器的触控操作。
- **为使用 JWT 的访客嵌入添加令牌续期机制** ([#69010](https://github.com/metabase/metabase/issues/69010))
  - 以前访客嵌入的 JWT 不会自动重新生成，导致筛选器被重置等问题。
  - 现在可在主配置中指定 `guestEmbedProviderUri`，指向获取新 JWT 的端点。
- **嵌入式分析的其他更新**
  - 改进嵌入入门流程。连接数据库并创建仪表板后可以返回指南，设置行级安全性（RLS）时隐藏示例数据库。
  - 在模块化分析设置向导中添加 Pro 功能升级提示。
  - 新增 `useMetabot` 钩子，可自定义嵌入式 AI 聊天的布局。
  - Embedding SDK 的 npm 包发布工作流支持可信发布者。

## AI 更新 | 61.1

- **AI 权限控制与用量限制**（Pro/Enterprise）
  - 配置各用户组可以使用的 AI 工具，例如 AI 聊天和 SQL 生成，也可不给予任何工具权限。
  - 设置全局和各用户组的 Token 或消息数量上限。
  - 前往**管理 > AI > 使用权限**进行设置。
- **AI 使用情况分析**（Pro/Enterprise）
  - 按日期和用户组监测 Token 用量。
- **自定义 Metabot AI**（Pro/Enterprise）
  - 可设置 Metabase 内置 AI Agent 的名称和图标。
  - 前往**管理 > AI > 自定义**进行设置。
- **添加自己的系统提示词**（Pro/Enterprise）
  - 为 Metabot 的常规聊天、自然语言查询和 SQL 生成工具分别预设指令，作为对应工具的系统提示词。
  - 前往**管理 > AI > 系统提示词**进行设置。
- **改进 Metabot 的查询能力**
  - Metabot 现在可以在查询构建器中使用自定义表达式、创建自定义列、使用联接和构建多步骤查询等。

## 新功能 | 61.1

- 参阅**[AI 更新](https://www.metabase.com/changelog/61#ai-updates--610-beta)**和**[嵌入式分析更新](https://www.metabase.com/changelog/61#embedded-analytics-updates--610-beta)**。
- **转换按用量计费**
  - 按转换的实际运行次数单次计费，无需批量购买。
  - 前 1,000 次转换免费。
- **使用指标执行算术运算**
  - 在指标浏览器中可以对来自不同表和数据库的指标执行算术运算。例如，无论数据源如何，都可以用 `Revenue / Daily Active Users` 计算 `Revenue Per User`。
  - 打开一个指标，在顶部栏输入表达式即可开始。

## 重要界面变更 | 61.1

- 在指标浏览器中查看指标时，现使用*单击鼠标左键*打开分组菜单，原先需*单击鼠标右键*。
- 在指标浏览器顶部栏添加多个指标时，输入逗号，添加下一个指标并按 Enter。此操作取代了从列表中选择指标的方式。

## 改进 | 61.1

- 可以停用转换作业并保留配置
- 指标浏览器筛选器支持添加分群
- 指标浏览器新增“总计”选项卡，显示指标未经分组的总值
- 支持在 JWT 正文中传递参数 ([#47486](https://github.com/metabase/metabase/issues/47486))

<details>
<summary>更多改进……</summary>

**指标**

- 当指标查看器没有结果时，显示“无结果”提示 ([#73705](https://github.com/metabase/metabase/issues/73705))
- 在指标查看器中使用小型选择器和实体选择器 ([#73137](https://github.com/metabase/metabase/issues/73137))
- 修复指标查看器报“没有兼容维度”的问题 ([#72731](https://github.com/metabase/metabase/issues/72731))
- 修复指标查看器选项卡选择器中维度重复和“多个维度”标签错误的问题 ([#72637](https://github.com/metabase/metabase/issues/72637))
- 添加计算维度和图表关注度的函数 ([#72630](https://github.com/metabase/metabase/issues/72630))
- 支持使用数字作为指标名称 ([#71870](https://github.com/metabase/metabase/issues/71870))
- GDGT-2089：调整可视化设置侧边栏样式 ([#71472](https://github.com/metabase/metabase/issues/71472))

**远程同步与序列化**

- 修复 Python 转换的序列化和反序列化问题 ([#71735](https://github.com/metabase/metabase/issues/71735))
- 为序列化和反序列化的文件及文件夹使用易读的名称 ([#71583](https://github.com/metabase/metabase/issues/71583))
- 在序列化和反序列化时跳过默认值 ([#71544](https://github.com/metabase/metabase/issues/71544))
- 修复实体不存在时，其数据库、数据表或字段 ID 导致序列化和反序列化失败的问题 ([#72399](https://github.com/metabase/metabase/issues/72399))
- 修复 Git 同步，使其能够从托管的导出目录中移除过期的 YAML 文件 ([#71739](https://github.com/metabase/metabase/issues/71739))
- 远程同步发生冲突时，切换分支仅更新部分设置 ([#69874](https://github.com/metabase/metabase/issues/69874))

**转换**

- 未启用转换检查器时，显示该功能的升级提示 ([#71341](https://github.com/metabase/metabase/issues/71341))
- 创建转换时，为不可用的数据库显示工具提示 ([#70987](https://github.com/metabase/metabase/issues/70987))

**AI**

- 为 Anthropic 模型添加提示词缓存 ([#72851](https://github.com/metabase/metabase/issues/72851))
- 为 AI 分析、控制、自定义和提示词区域添加升级提示 ([#73515](https://github.com/metabase/metabase/issues/73515))
- 将 MCP 和 Agent API 移至独立的设置页面 ([#73838](https://github.com/metabase/metabase/issues/73838))
- 为 API 中的工具添加标题，以符合 Claude Connector 的要求 ([#73725](https://github.com/metabase/metabase/issues/73725))
- 改进多项 AI 搜索和查询工具功能 ([#73304](https://github.com/metabase/metabase/issues/73304))
- 在管理界面中为 MCP 设置添加直达 Cursor 的按钮 ([#72890](https://github.com/metabase/metabase/issues/72890))
- 新增 create_question 和 create_dashboard 两项 MCP 工具 ([#72742](https://github.com/metabase/metabase/issues/72742))
- 添加提供字段值的端点 ([#73003](https://github.com/metabase/metabase/issues/73003))

**管理**

- 为 Oracle 和 SQL Server 实现 current-user-table-privileges，修复 N+1 查询问题 ([#72043](https://github.com/metabase/metabase/issues/72043))

**其他**

- 在嵌入主题中使用正方形和八边形配色方案 ([#73535](https://github.com/metabase/metabase/issues/73535))
- 将参数放入 JWT 正文内部，修正参数位置 ([#47486](https://github.com/metabase/metabase/issues/47486))

</details>

## 错误修复 | 61.1

**管理**

- 修复远程同步加载文档时修订事件失败的问题 ([#72293](https://github.com/metabase/metabase/issues/72293))
- 修复在数据库或 Schema 视图中，所有表均已禁止访问的数据库或 Schema 仍显示为已设置细粒度权限的问题 ([#73520](https://github.com/metabase/metabase/issues/73520))
- 修复含 UUID 列的 Snowflake 表同步失败并提示“no Fields associated with it”的问题 ([#71595](https://github.com/metabase/metabase/issues/71595))
- 修复 SQLite 外键关系无法同步的问题 ([#45788](https://github.com/metabase/metabase/issues/45788))

**数据库**

- 修复使用 Metabase 字段筛选器查询 Athena 数据时发生字段匹配错误的问题 ([#47003](https://github.com/metabase/metabase/issues/47003))
- 修复查询报错提示函数 floor(money) 不存在的问题 ([#32068](https://github.com/metabase/metabase/issues/32068))

**嵌入**

- 修复身份验证嵌入流程中的竞态条件导致无法设置商业版翻译端点的问题 ([#73927](https://github.com/metabase/metabase/issues/73927))
- 修复 Embedding SDK 的身份验证状态钩子在初次加载后一直为 null、直到路由变化才更新的问题 ([#73608](https://github.com/metabase/metabase/issues/73608))
- 修复在模块化嵌入的面包屑导航中选择“新建探索”时提示信息不清晰的问题 ([#72918](https://github.com/metabase/metabase/issues/72918))
- 修复模块化嵌入导出 PDF 时缺少进度指示的问题 ([#72771](https://github.com/metabase/metabase/issues/72771))
- 修复商业版实例上访客嵌入设置错误内容翻译端点的问题 ([#71279](https://github.com/metabase/metabase/issues/71279))
- 修复在静态嵌入视图中，基于“包含”筛选运算符的联动下拉筛选器失效的问题 ([#57028](https://github.com/metabase/metabase/issues/57028))
- 修复 SDK 样式泄漏并影响宿主应用的问题 ([#72956](https://github.com/metabase/metabase/issues/72956))
- 修复模块化嵌入导出 PDF 时缺少进度指示的问题 ([#72771](https://github.com/metabase/metabase/issues/72771))
- 修复管理员无法在问题选择器中浏览共享集合的问题 ([#71936](https://github.com/metabase/metabase/issues/71936))

**内容组织**

- 修复 MongoDB、MariaDB 等无 Schema 层级的数据库访问 /browse/databases/:id 页面时卡死并提示“Maximum update depth exceeded”的问题 ([#73928](https://github.com/metabase/metabase/issues/73928))
- 修复保存文档时对话框默认选中已停用 Library 的问题 ([#73538](https://github.com/metabase/metabase/issues/73538))
- 修复文档加载状态提示未居中的问题 ([#73442](https://github.com/metabase/metabase/issues/73442))
- 修复新创建的问题需再次打开才会出现在最近使用列表中的问题 ([#70014](https://github.com/metabase/metabase/issues/70014))
- 修复点击侧边栏中已展开集合时界面闪烁的问题 ([#73291](https://github.com/metabase/metabase/issues/73291))

**查询**

- 修复嵌套问题包含 JSON 字段时 Metabase 构建查询有误的问题 ([#73776](https://github.com/metabase/metabase/issues/73776))
- 修复使用 MCP 时生成的 SQL Server 2019 查询将 TOP 与 OFFSET/FETCH 混用导致语法错误的问题 ([#73483](https://github.com/metabase/metabase/issues/73483))
- 修复范围字段筛选器为空时发送 null 参数导致运行按钮遮罩一直显示的问题 ([#70311](https://github.com/metabase/metabase/issues/70311))
- 修复已聚合的查询指标仍返回 `drill-thru/distribution` 下钻选项的问题 ([#34341](https://github.com/metabase/metabase/issues/34341))

**报表**

- 修复在仪表板上编辑数值卡片标题时，标题出现在“条件颜色”设置中的问题 ([#73070](https://github.com/metabase/metabase/issues/73070))
- 修复无法将仪表板中的问题保存到仪表板所在集合的问题 ([#71047](https://github.com/metabase/metabase/issues/71047))
- 修复某些情况下切换选项卡会意外重新运行查询的问题 ([#70534](https://github.com/metabase/metabase/issues/70534))

**其他**

- 修复从 60 升级到 61 beta 失败的问题 ([#74047](https://github.com/metabase/metabase/issues/74047))
- 修复启用 Slack 中的 Metabot 后，登录页错误显示“使用 SSO 登录”的问题 ([#73672](https://github.com/metabase/metabase/issues/73672))
- 修复在深色模式下打开 Data Studio 时短暂闪现浅色模式的问题 ([#72487](https://github.com/metabase/metabase/issues/72487))
- 修复使用“让 Metabot 修复”时重置 SQL 变量配置的问题 ([#68991](https://github.com/metabase/metabase/issues/68991))
- 修复 Slack 频道改名后仪表板订阅无法继续使用的问题 ([#19496](https://github.com/metabase/metabase/issues/19496))
