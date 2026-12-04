# Metabase 62.1

[官方更新日志](https://www.metabase.com/changelog/62#metabase-621)

## 本版有哪些更新？ | 62.1

- [不兼容变更](https://www.metabase.com/changelog/62#breaking-changes--621)
- [AI 更新](https://www.metabase.com/changelog/62#ai-updates--621)
- [嵌入式分析更新](https://www.metabase.com/changelog/62#embedded-analytics-updates--621)
- [新功能](https://www.metabase.com/changelog/62#new-features--621)
- [改进](https://www.metabase.com/changelog/62#enhancements--621)
- [错误修复](https://www.metabase.com/changelog/62#bug-fixes--621)

## 升级 | 62.1

### Metabase 开源版 | 62.1

- Docker 镜像： [`metabase/metabase:v0.62.1.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.62.1.x/metabase.jar)

### Metabase 商业版 | 62.1

- Docker 镜像： [`metabase/metabase-enterprise:v1.62.1.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.62.1.x/metabase.jar)

## 不兼容变更 | 62.1

我们[将旧版 Druid 驱动标记为已弃用](https://github.com/metabase/metabase/pull/75142)。请改用 Druid JDBC 连接器。

## AI 更新 | 62.1

- 在常用 AI 工具中使用 Metabase 连接器：现提供用于 OpenAI Codex 和 Claude 的官方 Metabase 插件或连接器。
  - 前往 Codex 或 Claude 市场，搜索“Metabase”。
  - 注意：官方 Claude 连接器目前仅支持 URL 以 `metabaseapp.com` 结尾的 Metabase 实例。也可以添加自定义 Claude 连接器，指向自己的 Metabase MCP 服务器 URL。
- Metabase MCP 服务器新增工具，可读取任意 Metabase 实体（如仪表板）、创建集合和执行 SQL。
  - 可能需要断开连接，再重新连接并认证 MCP 服务器，才能看到新工具
- 在 AI 客户端中显示 Metabase 图表
  - 如果在 Claude 或 ChatGPT 等工具中使用 Metabase MCP 服务器或官方连接器，结果现在会渲染为可交互的 Metabase 图表。
  - 可以对 AI 说“显示我在 Metabase 中的客户”。已连接的 MCP 服务器会生成图表并显示在客户端中。可直接在 AI 客户端中切换可视化、下钻、更改时间范围等。

## 嵌入式分析更新 | 62.1

- 模块化嵌入改用 POST 传递 JWT，避免在浏览器中暴露 JWT，也避免查询长度限制。
- 可通过程序与嵌入仪表板或问题的筛选器交互 ([#68086](https://github.com/metabase/metabase/issues/68086))
  - 新增 `parameters` 属性，支持从应用传入所显示的筛选条件或参数
  - 此前只能传递初始参数
- 简化嵌入向导
  - 配置了 SSO 时，默认使用需要身份验证的嵌入方式
  - 选择嵌入类型的同时选择要嵌入的实体
  - 以及其他改进
  - 打开命令面板并输入“New embed”即可试用

## 新功能 | 62.1

- **自定义可视化**（仅限 Pro/Enterprise） ([#2318](https://github.com/metabase/metabase/issues/2318))
  - 开发新的可视化并添加到 Metabase，像使用内置可视化一样使用它们，例如热力图
  - 定义自己的可视化设置
  - 与 Metabase 下钻、工具提示和其他图表工具集成
  - 从这个[示例](https://github.com/metabase/custom-viz-thumbs)开始
- **模式查看器**（仅限 Pro/Enterprise） ([#25956](https://github.com/metabase/metabase/issues/25956))
  - 显示数据库中各模式的实体关系图（ERD）
  - 查看关联表、字段和类型，也可聚焦特定表
  - 前往 **Data Studio > Schema viewer** 试用
- **Metabase CLI**
  - 建立在 Metabase API 上的命令行界面
  - 可操作任意 Metabase 实体，包括创建仪表板、转换、指标等
  - 针对与 AI 代理配合使用而设计
  - 在 npm 上查看 [Metabase CLI](https://www.npmjs.com/package/@metabase/cli)
- **集中管理提醒**
  - 可在一个位置管理整个实例的所有提醒，查找失去所属对象或发生错误的提醒，并可批量编辑或删除
  - 目前仅支持提醒；订阅管理即将推出！
  - 前往 **Admin > Tools > Alerts management**
- **图片的内容安全策略**
  - 新增管理设置，用于配置仪表板、记录显示、工具提示等位置允许加载图片的 URL
  - 此前允许任意 URL
  - 使用自定义可视化时需要设置图片 CSP
- **资料库中的子集合**（仅限 Pro/Enterprise）
  - 将表和指标整理到“市场营销”“销售”等子集合中
  - 适用集合权限规则

## 值得关注的界面变化 | 62.1

- 自定义主页和着陆页两项管理设置合并为一个主页设置
- 将指标标签页的缓存配置移入 **…** 菜单

## 改进 | 62.1

- 为使用问题结果作为列表来源的下拉框添加标签
- 为 ID 筛选器提供下拉选择和搜索输入
- 移除已有活跃订阅的仪表板筛选器时显示警告
- 运行转换只需要该转换的读取权限
- 提高资料库集合项目的搜索排名
- 在完整搜索页新增文档筛选器
- 不再向尚未接受邀请的管理员用户发邮件

<details>
<summary>更多改进……</summary>

**Metabot**

- 为每个已启用的内置 Metabot 预置建议提示词 ([#74951](https://github.com/metabase/metabase/issues/74951))
- 精简 Metabot 系统提示词，统一采用面向目标的写法 ([#74758](https://github.com/metabase/metabase/issues/74758))
- 始终显示“让 Metabot 修复”按钮 ([#74531](https://github.com/metabase/metabase/issues/74531))
- 禁用插图时，在 AI 探索页面隐藏 Metabot 标志 ([#73464](https://github.com/metabase/metabase/issues/73464))
- 点击文本框之外的区域时保存 Metabot 系统提示词 ([#73766](https://github.com/metabase/metabase/issues/73766))
- 使 Metabot 系统提示词文本框填满视口 ([#73908](https://github.com/metabase/metabase/issues/73908))
- AI 尚未配置时，将 Metabot 管理子页面重定向至索引页 ([#73775](https://github.com/metabase/metabase/issues/73775))

**查询**

- 将旧版 Druid 驱动标为已弃用 ([#75142](https://github.com/metabase/metabase/issues/75142))

**转换和 Data Studio**

- 在同一次作业运行中并行调度转换 ([#73098](https://github.com/metabase/metabase/issues/73098))
- 改善增量转换的标签说明 ([#74139](https://github.com/metabase/metabase/issues/74139))
- 将增量转换标签更新为“仅处理新数据” ([#75049](https://github.com/metabase/metabase/issues/75049))
- 转换运行列表可按耗时排序 ([#75102](https://github.com/metabase/metabase/issues/75102))
- 发布表时支持创建集合 ([#75261](https://github.com/metabase/metabase/issues/75261))
- 为转换超时机制增加观测能力 ([#73539](https://github.com/metabase/metabase/issues/73539))
- 增加对转换取消操作的观测 ([#73157](https://github.com/metabase/metabase/issues/73157))

**管理**

- 发送邮件时在日志中记录解析出的实际收件人 ([#74816](https://github.com/metabase/metabase/issues/74816))
- 反序列化不存在的引用时，创建非活动表和字段 ([#73741](https://github.com/metabase/metabase/issues/73741))
- 在未进行类型强制转换时修复并防止 effective_type 漂移 ([#72591](https://github.com/metabase/metabase/issues/72591))
- 将缓存策略选择器的单选按钮改为下拉框 ([#74948](https://github.com/metabase/metabase/issues/74948))
- 允许所有管理员用户启用最高至 Pro 的试用 ([#75056](https://github.com/metabase/metabase/issues/75056))
- 新增“strong-enough”密码类型 ([#75104](https://github.com/metabase/metabase/issues/75104))
- 仅在试用剩余不超过 7 天时显示警告横幅 ([#74971](https://github.com/metabase/metabase/issues/74971))

**其他**

- 将“探索”按钮移入图表卡片（UXW-4237） ([#74810](https://github.com/metabase/metabase/issues/74810))
- 更新指标首页的侧面板 ([#74809](https://github.com/metabase/metabase/issues/74809))
- 增加开发实例的升级入口 ([#74117](https://github.com/metabase/metabase/issues/74117))
- 增加租户功能的升级入口 ([#74188](https://github.com/metabase/metabase/issues/74188))
- CSV 追加和替换端点返回 204 No Content ([#74945](https://github.com/metabase/metabase/issues/74945))
- 空正文返回 null，取代空字符串 ([#74895](https://github.com/metabase/metabase/issues/74895))
- 调整表 API 中字段顺序的数据结构 ([#74890](https://github.com/metabase/metabase/issues/74890))
- GDGT-2495：规避 near-membrane 对 unsafe-eval 的要求 ([#74717](https://github.com/metabase/metabase/issues/74717))
- 支持编译时资源压缩和 Brotli 压缩 ([#72221](https://github.com/metabase/metabase/issues/72221))
- 整理 AI 用量限制的输入标签 ([#73606](https://github.com/metabase/metabase/issues/73606))
- 缩小“组限制”标题下的间距（UXW-3956） ([#73604](https://github.com/metabase/metabase/issues/73604))
- 移除“已使用的来源”中多余的滚动条 ([#74354](https://github.com/metabase/metabase/issues/74354))
- 关闭 Metabot 插图时，AI 聊天使用通用的空状态提示 ([#73607](https://github.com/metabase/metabase/issues/73607))
- 为嵌入式 Metabot 显示升级入口 ([#74109](https://github.com/metabase/metabase/issues/74109))
- 在 Data Studio 表元数据中按区域格式显示上次更新时间 ([#74001](https://github.com/metabase/metabase/issues/74001))
- 任务运行的日期筛选器排除当天 ([#73994](https://github.com/metabase/metabase/issues/73994))
- 在远程同步设置中为自动同步开关添加说明 ([#74507](https://github.com/metabase/metabase/issues/74507))
- 修复没有搜索结果时的字段筛选器 ([#74832](https://github.com/metabase/metabase/issues/74832))
- 在整个应用中为默认 Mantine Input 和 Select 添加悬停边框 ([#73945](https://github.com/metabase/metabase/issues/73945))

</details>

## 错误修复 | 62.1

**管理**

- 从首页永久删除指标会让应用进入用户难以处理的状态 ([#74462](https://github.com/metabase/metabase/issues/74462))
- 无法永久删除租户集合 ([#74461](https://github.com/metabase/metabase/issues/74461))
- MongoDB 忽略 X.509 身份验证，即使使用 additional-options 也总是回退至 SCRAM-SHA-1 ([#73748](https://github.com/metabase/metabase/issues/73748))
- 使用情况分析的活动日志中，与远程同步有关的条目版本始终为 null ([#73329](https://github.com/metabase/metabase/issues/73329))
- 编辑字段可见性设置可能导致页面卡死 ([#72916](https://github.com/metabase/metabase/issues/72916))
- 未填写访问令牌就保存远程同步设置后，无法编辑已选集合 ([#72745](https://github.com/metabase/metabase/issues/72745))
- 通过配置文件启用 SCIM 但尚未生成令牌时，界面存在错误 ([#72236](https://github.com/metabase/metabase/issues/72236))
- 要测试或轮换远程同步使用的 PAT，原先必须重新配置全部设置 ([#71149](https://github.com/metabase/metabase/issues/71149))
- 在同一会话中删除数据库后，编辑组权限失败 ([#68793](https://github.com/metabase/metabase/issues/68793))
- 管理设置“外观 > 品牌”中的“加载消息”翻译有误 ([#67513](https://github.com/metabase/metabase/issues/67513))
- 在 MySQL 中为慢视图计算指纹不会超时，且每次同步都会重试 ([#65912](https://github.com/metabase/metabase/issues/65912))
- 即使没有更改，每处理一个字段都会更新 metabase_table 中的 updated_at ([#44946](https://github.com/metabase/metabase/issues/44946))

**数据库**

- Mongo 驱动在 CI 中产生大量重复日志 ([#73514](https://github.com/metabase/metabase/issues/73514))
- 启用 partial_revokes 时，MySQL 可编辑表检查失败 ([#73276](https://github.com/metabase/metabase/issues/73276))
- Datediff 无法工作 ([#62148](https://github.com/metabase/metabase/issues/62148))
- 在 Metabase 中使用 Athena 时，复杂正则表达式处理异常 ([#33878](https://github.com/metabase/metabase/issues/33878))
- Apache Hive 不支持 Metabase 生成的含 ORDER BY 子句的 SQL ([#10973](https://github.com/metabase/metabase/issues/10973))

**嵌入**

- `useExistingSession` 身份验证错误指向了错误的文档页 ([#74341](https://github.com/metabase/metabase/issues/74341))
- 站点 URL 配置有误时，嵌入向导预览始终无法加载 ([#74340](https://github.com/metabase/metabase/issues/74340))
- 将嵌入仪表板中的问题转换为 SQL 时给出警告 ([#74171](https://github.com/metabase/metabase/issues/74171))
- SDK 开发模式记录 React 在渲染期间调用 setState 的警告 ([#73943](https://github.com/metabase/metabase/issues/73943))

**运维**

- 登录请求日志没有记录登录者身份 ([#74017](https://github.com/metabase/metabase/issues/74017))
- 推送远程同步更改可能失败，提示“No remote-syncable content available” ([#73880](https://github.com/metabase/metabase/issues/73880))

**内容组织**

- 在“浏览数据库”页面中，表的工具提示溢出 ([#74433](https://github.com/metabase/metabase/issues/74433))
- 从回收站还原文档没有效果 ([#74243](https://github.com/metabase/metabase/issues/74243))
- 搜索并点击“查看并筛选结果”后，无法更改搜索词 ([#71248](https://github.com/metabase/metabase/issues/71248))
- CSV 数值识别存在问题 ([#57145](https://github.com/metabase/metabase/issues/57145))
- 关闭侧栏时集合不显示面包屑导航 ([#46512](https://github.com/metabase/metabase/issues/46512))
- 还原卡片或仪表板时在前端显示错误 ([#45070](https://github.com/metabase/metabase/issues/45070))
- 点击事件弹窗中溢出菜单的外部区域时应关闭菜单 ([#41617](https://github.com/metabase/metabase/issues/41617))

**查询**

- 点击“持久化模型数据”开关后状态未更新 ([#74449](https://github.com/metabase/metabase/issues/74449))
- 提高 SQL 编辑器自动补全建议的对比度 ([#74313](https://github.com/metabase/metabase/issues/74313))
- Oracle：应用多个“包含”筛选器时，“此问题的 SQL”输出错误的 SQL ([#74086](https://github.com/metabase/metabase/issues/74086))
- Prometheus 未记录 SQL 解析超时 ([#73180](https://github.com/metabase/metabase/issues/73180))
- 透视表下钻错误地筛选了上一个日期区间 ([#71147](https://github.com/metabase/metabase/issues/71147))
- 对模型列进行汇总时未遵循其格式元数据 ([#68692](https://github.com/metabase/metabase/issues/68692))
- 网格地图的放大功能失效 ([#46916](https://github.com/metabase/metabase/issues/46916))

**报表**

- 筛选器下拉框中出现两条垂直滚动条 ([#74394](https://github.com/metabase/metabase/issues/74394))
- 在 master 分支渲染仪表板卡片时，浏览器控制台充斥“Error getting setting graph.tooltip_columns”类型错误 ([#74132](https://github.com/metabase/metabase/issues/74132))
- 堆叠系列的时间线事件工具提示无效 ([#74005](https://github.com/metabase/metabase/issues/74005))
- “移动筛选器”下拉框中选中项的文字颜色错误 ([#73932](https://github.com/metabase/metabase/issues/73932))
- [0.56.6] 柱状图忽略“更新仪表板筛选器”点击行为，转而触发跨筛选器下钻 ([#73448](https://github.com/metabase/metabase/issues/73448))
- 桑基图的点击筛选器无法映射到来源、目标和值以外的列 ([#72932](https://github.com/metabase/metabase/issues/72932))
- 替换数据源后未更新参数值来源的 card_id ([#72280](https://github.com/metabase/metabase/issues/72280))
- 某些散点图中的框选筛选功能失效 ([#71073](https://github.com/metabase/metabase/issues/71073))
- MySQL 表含 DATE 列时，可编辑表无法添加新行 ([#70647](https://github.com/metabase/metabase/issues/70647))

**可视化**

- 仪表板中表格卡片的底部圆角显示异常 ([#74639](https://github.com/metabase/metabase/issues/74639))
- Y 轴设置的“格式”区域出现多余的滚动条 ([#74530](https://github.com/metabase/metabase/issues/74530))
- 按一天中的小时透视时，表头包含了当前日期 ([#74525](https://github.com/metabase/metabase/issues/74525))
- 在 Cursor 中使用 MCP Apps 时图片无法加载 ([#74493](https://github.com/metabase/metabase/issues/74493))
- 浅色模式下事件工具提示文字呈深色 ([#73664](https://github.com/metabase/metabase/issues/73664))
- 瀑布图总计柱的工具提示显示了转换后的值 ([#72696](https://github.com/metabase/metabase/issues/72696))
- 趋势卡片中主数值旁的下标文字被截断 ([#72443](https://github.com/metabase/metabase/issues/72443))
- 同时含折线与柱形的堆叠柱状图中，横轴零值与柱标签重叠 ([#71396](https://github.com/metabase/metabase/issues/71396))
- 启用自定义行数上限后，所填的值被重置 ([#71276](https://github.com/metabase/metabase/issues/71276))
- 按系列拆分的条形图显示错误格式 ([#70230](https://github.com/metabase/metabase/issues/70230))
- 数值以链接形式显示时未应用正确格式 ([#56876](https://github.com/metabase/metabase/issues/56876))
- 更新透视表可视化的数据时出现显示异常 ([#56235](https://github.com/metabase/metabase/issues/56235))

**其他**

<details>
<summary>查看其他错误修复</summary>

- 无法在 Claude Web 或 Claude Code 中使用 MCP ([#75084](https://github.com/metabase/metabase/issues/75084))
- MCP：代理为 create_dashboard 的响应编造了链接 ([#74385](https://github.com/metabase/metabase/issues/74385))
- 从 60 升级到 61 测试版再次失败 ([#74124](https://github.com/metabase/metabase/issues/74124))
- 统计查询构建器需要点击两次“数据” ([#74115](https://github.com/metabase/metabase/issues/74115))
- 在命令面板搜索静态操作时，首批结果延迟 500 毫秒出现 ([#73856](https://github.com/metabase/metabase/issues/73856))
- 修订历史中显示集合 ID，取代 `null` ([#73681](https://github.com/metabase/metabase/issues/73681))
- 通用 Select 组件不支持键入时匹配选项 ([#73546](https://github.com/metabase/metabase/issues/73546))
- 对使用扩展拉丁字母的语言，备用字体显示效果不佳 ([#73544](https://github.com/metabase/metabase/issues/73544))
- 设置为“自定义”时，调度器组件可能错位 ([#73343](https://github.com/metabase/metabase/issues/73343))
- Python 转换界面中的组件相互重叠 ([#73290](https://github.com/metabase/metabase/issues/73290))
- 编辑已保存的问题时出现累计布局偏移（CLS） ([#72599](https://github.com/metabase/metabase/issues/72599))
- 切换数据库会清除正在编写的内联 SQL 提示词 ([#72372](https://github.com/metabase/metabase/issues/72372))
- 保存转换弹窗打开时，未保存更改警告失效 ([#68355](https://github.com/metabase/metabase/issues/68355))
- “删除订阅”确认弹窗的翻译不完整 ([#59667](https://github.com/metabase/metabase/issues/59667))
- 问题设置弹窗会破坏导航 ([#53826](https://github.com/metabase/metabase/issues/53826))

</details>
