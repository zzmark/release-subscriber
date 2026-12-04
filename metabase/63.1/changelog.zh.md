# Metabase 63.1

[官方更新日志](https://www.metabase.com/changelog/63#metabase-631)

## 本版有哪些更新？ | 63.1

- [破坏性变更](https://www.metabase.com/changelog/63#breaking-changes--631)
- [AI 更新](https://www.metabase.com/changelog/63#ai-updates--631)
- [嵌入式分析更新](https://www.metabase.com/changelog/63#embedded-analytics-updates--631)
- [新功能](https://www.metabase.com/changelog/63#new-features--631)
- [改进](https://www.metabase.com/changelog/63#enhancements--631)
- [错误修复](https://www.metabase.com/changelog/63#bug-fixes--631)

## 升级 | 63.1

### Metabase 开源版 | 63.1

- Docker 镜像：[`metabase/metabase:v0.63.1.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.63.1.x/metabase.jar)

### Metabase 商业版 | 63.1

- Docker 镜像：[`metabase/metabase-enterprise:v1.63.1.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.63.1.x/metabase.jar)

## 破坏性变更 | 63.1

更新了随 Metabase 一起提供的示例数据库，由 H2 改为 SQLite。如果曾根据示例数据库的数据创建问题，这些问题将被删除。

对于 BigQuery 和 Starburst（Trino），“在查询中包含用户 ID 和查询哈希”数据库选项添加的注释现在位于 Metabase 发送的 SQL 末尾，而不在开头。这样，数据仓库错误信息中的行号与原生查询编辑器中的行号一致。如果从查询首行解析该注释，例如分析仓库查询日志，请改从最后一行读取。其他数据库保持原有行为。 [#76462](https://github.com/metabase/metabase/pull/76462)

## AI 更新 | 63.1

- **更多 AI 提供商**

  Metabase 应用内 AI 功能支持更多服务商。将自己的 API 密钥接入 Metabase，即可使用 AI 开始构建内容。当前支持以下服务商：
  - Metabase AI 服务（仅限云版）
  - Anthropic
  - AWS Bedrock（63 新增）
  - Microsoft Azure（63 新增）
  - OpenAI（63 新增）

  请在**管理 > AI > AI 设置 > 连接提供商**中配置 Metabase 的 AI。

- **MCP 改进**

  MCP 服务器现已支持：
  - 在 MCP 客户端中显示内联图表 ([#75550](https://github.com/metabase/metabase/pull/75550))。可以让 AI 展示柱状图。参见 [MCP 文档](https://www.metabase.com/docs/v0.63/ai/mcp#using-the-mcp-server)。
  - 创建[指标](https://www.metabase.com/docs/v0.63/data-modeling/metrics) ([#76690](https://github.com/metabase/metabase/pull/76690))
  - 将原生 SQL 保存为问题 ([#76170](https://github.com/metabase/metabase/pull/76170))
  - 搜索问题、仪表板和集合 ([#76316](https://github.com/metabase/metabase/pull/76316))
  - 审计：**管理 > AI > MCP > 授权**中新增标签页，可跟踪 OAuth 动态客户端的注册、批准与拒绝记录。

## 嵌入式分析更新 | 63.1

- **在 React SDK 中使用自定义可视化**（Pro/Enterprise）

  通过 `MetabaseProvider` 上新增的 `allowedCustomVisualizations` 属性，为嵌入内容启用指定的自定义可视化。

- **SDK 的 `use-action` Hook**

  使用 `useAction` Hook，可在用户点击按钮或提交应用表单时触发数据操作（Action）。参见 [SDK Action 文档](https://www.metabase.com/docs/v0.63/embedding/sdk/actions)。

## 新功能 | 63.1

- **双因素认证（2FA）**（Pro/Enterprise）

  现在可通过认证器应用设置双因素认证，并使用邮件 2FA 作为后备方式。先在**管理设置 > 认证**中启用，然后在用户的**账户设置**中配置。

- **矩形树图**

  新增矩形树图，用于展示层级关系或各部分占整体的比例。

  创建问题，在“汇总”中选择一个指标，在“分组依据”中选择两个分组，然后选择矩形树图查看结果。

- **订阅中的 PDF 附件**

  仪表板的邮件和 Slack 订阅新增“附加仪表板 PDF”开关。PDF 在服务端生成。可创建新的[仪表板订阅](https://www.metabase.com/docs/v0.63/dashboards/subscriptions)进行体验。

  OSS/Starter 版 Metabase 发出的 PDF 带有水印。

- **支持向 Snowflake 上传 CSV** ([#35069](https://github.com/metabase/metabase/issues/35069))
- **指标浏览器的维度选择器**

  在[指标浏览器](https://www.metabase.com/docs/v0.63/questions/metrics-explorer)中查看一个或多个指标时，新的侧栏选择器使选择维度更方便。

## 改进 | 63.1

- 管理员现在可以从问题或仪表板邀请其他人加入 Metabase。
- 地图和详情图现在可以在静态可视化中渲染，包括导出的 PDF 和仪表板订阅。
- 数据透视表现在也以透视表的形式出现在订阅中，不再变为普通表格。
- 文档新增描述字段。
- 从 Trino、Presto 和 Athena 同步列及表描述。
- 示例数据库改用 SQLite，此前随附的是 H2 数据库。
- 在 Data Studio 中筛选已发布的表。

<details>

<summary>查看更多……</summary>

**管理**

- 处理敏感数据时，可以隐藏“请管理员创建公开链接”提示 ([#60022](https://github.com/metabase/metabase/issues/60022))
- 提升 Athena 同步字段值的性能 ([#45335](https://github.com/metabase/metabase/issues/45335))
- 避免云数据库创建失败时销毁数据库 ([#76363](https://github.com/metabase/metabase/issues/76363))
- 指纹计算已永久失败时，停止在每次同步时重试 ([#75640](https://github.com/metabase/metabase/issues/75640))
- 拆分过长的邮件收件人列表，避免被 SMTP 服务商拒绝 ([#74825](https://github.com/metabase/metabase/issues/74825))
- 更新 API 密钥管理页面界面 ([#75170](https://github.com/metabase/metabase/issues/75170))

**查询**

- 支持通过 ID 运行已保存的问题 ([#71688](https://github.com/metabase/metabase/issues/71688))
- 数据库不支持区分大小写时隐藏相应选项 ([#75665](https://github.com/metabase/metabase/issues/75665))
- 生成可嵌套 SQL 时不再转义引号内字符串中的注释 ([#39401](https://github.com/metabase/metabase/issues/39401))

**仪表板**

- 应用仪表板筛选器后，可以从卡片编辑可视化或选择“换一种可视化方式” ([#70839](https://github.com/metabase/metabase/issues/70839))

**可视化**

- 在时间序列图中处理 X 轴的 null 值 ([#75962](https://github.com/metabase/metabase/issues/75962))
- 修复坐标轴标签旋转 45 度时被裁切的问题 ([#75815](https://github.com/metabase/metabase/issues/75815))
- 在拆分地图图表下方显示列标签 ([#74774](https://github.com/metabase/metabase/issues/74774))
- 静态导出（PDF、订阅）中的地图图例现在会应用列格式 ([#76024](https://github.com/metabase/metabase/issues/76024))
- 静态导出（PDF、订阅）支持渲染详情视图 ([#75386](https://github.com/metabase/metabase/issues/75386))
- 修复工具提示被弹窗和菜单遮挡的问题 ([#75373](https://github.com/metabase/metabase/issues/75373))

**内容组织**

- 在 Data Studio 中筛选已发布的表 ([#74702](https://github.com/metabase/metabase/issues/74702))

**嵌入**

- SDK 查询构建器控件根据创建查询的权限启用 ([#76862](https://github.com/metabase/metabase/issues/76862))
- 模块化 Embedding SDK 新增遥测，属于自愿参与的匿名使用情况跟踪。管理员可在**管理 > 设置 > 使用情况跟踪**中开启或关闭 ([#75785](https://github.com/metabase/metabase/issues/75785))。
- 在 localhost 上隐藏有关 `sdk-disabled` 的使用问题提示 ([#75930](https://github.com/metabase/metabase/issues/75930))
- 为使用白标功能的客户移除导出 PDF 中的品牌标识 ([#76426](https://github.com/metabase/metabase/issues/76426))

**运维**

- 移除已弃用的 `X-XSS-Protection` HTTP 标头 ([#11444](https://github.com/metabase/metabase/issues/11444))

**其他**

- 货币列表新增太平洋法郎（XPF） ([#75906](https://github.com/metabase/metabase/issues/75906))
- 导出 PDF 时支持表情符号、Markdown 文本对齐和 Visualizer 中自定义的名称 ([#77034](https://github.com/metabase/metabase/issues/77034), [#77031](https://github.com/metabase/metabase/issues/77031), [#77033](https://github.com/metabase/metabase/issues/77033))
- 改进数据透视表和对象详情的 PDF 渲染 ([#76728](https://github.com/metabase/metabase/issues/76728))
- 修复大屏幕上运行查询按钮图标过小的问题 ([#76223](https://github.com/metabase/metabase/issues/76223))
- 性能优化：延迟加载 ECharts、Leaflet 和 react-virtualized 等较重的前端模块，加快首次加载。

</details>

## 错误修复 | 63.1

**管理**

- 修复创建租户用户表单中 `@tenant.slug` 的提示文字错误 ([#76318](https://github.com/metabase/metabase/issues/76318))
- 修复 MySQL 表未关联任何字段的问题 ([#76222](https://github.com/metabase/metabase/issues/76222))
- 修复悬停时名称输入框边框被裁切的问题 ([#75922](https://github.com/metabase/metabase/issues/75922))
- 修复 MCP 的 CORS 允许列表错误区分 URL 末尾斜杠的问题 ([#75839](https://github.com/metabase/metabase/issues/75839))
- 修复权限表错误显示警告图标的问题 ([#75750](https://github.com/metabase/metabase/issues/75750))
- 修复添加组映射后用户预配控件变为“已禁用”的问题 ([#75352](https://github.com/metabase/metabase/issues/75352))
- 修复归档集合失败后仍静默忽略错误并显示成功通知的问题 ([#75180](https://github.com/metabase/metabase/issues/75180))
- 修复界面截断字段名导致不同字段难以区分的问题 ([#75000](https://github.com/metabase/metabase/issues/75000))
- 修复启用身份模拟后连管理员也无法运行 Redshift `SHOW` 查询的问题 ([#74538](https://github.com/metabase/metabase/issues/74538))
- 修复数据库没有已同步表时，表元数据页一直显示加载占位符的问题 ([#74508](https://github.com/metabase/metabase/issues/74508))
- Athena：修复用户缺少 `glue:GetDatabases` 权限时同步一直无法结束的问题 ([#74092](https://github.com/metabase/metabase/issues/74092))
- 修复使用情况分析未记录后台同步作业的问题 ([#73335](https://github.com/metabase/metabase/issues/73335))
- 修复将“All Users”的权限设为“无”时出现的权限冲突 ([#71300](https://github.com/metabase/metabase/issues/71300))
- 修复使缓存失效的端点返回 404 的问题 ([#66499](https://github.com/metabase/metabase/issues/66499))

**数据库**

- 修复 Databricks 忽略 EnableArrow=0 设置的问题 ([#76536](https://github.com/metabase/metabase/issues/76536))
- 修复按嵌套字段分组时未显示完整字段路径的问题 ([#33698](https://github.com/metabase/metabase/issues/33698))

**嵌入**

- 修复接受主题条款的提示中缺少使用条款链接的问题 ([#76727](https://github.com/metabase/metabase/issues/76727))

**运维**

- 修复序列化导出因警告而没有任何输出时仍报告成功（退出码 0 或 HTTP 200）的问题 ([#75176](https://github.com/metabase/metabase/issues/75176))
- 修复序列化时忽略 continue_on_error 和 full_stacktrace 的问题 ([#74622](https://github.com/metabase/metabase/issues/74622))
- 修复带有自引用筛选条件的卡片被误判为循环依赖，导致远程同步导入失败的问题 ([#73133](https://github.com/metabase/metabase/issues/73133))
- 修复通知载荷为 null 导致前端崩溃的问题 ([#73073](https://github.com/metabase/metabase/issues/73073))
- 修复含深层嵌套 MBQL 的问题可以导出，却无法通过远程同步导入的问题 ([#71590](https://github.com/metabase/metabase/issues/71590))
- 修复对含大量字段的实例进行序列化导致内存耗尽（OOM）崩溃的问题 ([#57737](https://github.com/metabase/metabase/issues/57737))

**内容组织**

- 修复刷新查询构建器中打开的表后，面包屑导航缺少 Schema 名称的问题 ([#75393](https://github.com/metabase/metabase/issues/75393))
- 修复删除文档开头带说明文字的图表导致文档崩溃的问题 ([#75137](https://github.com/metabase/metabase/issues/75137))
- 修复无法从已同步的集合中恢复条目的问题 ([#73449](https://github.com/metabase/metabase/issues/73449))
- 修复数据选择器不响应 Shift 加滚动操作的问题 ([#66456](https://github.com/metabase/metabase/issues/66456))

**查询**

- 修复在模型的新建数据操作（Action）对话框中，按 Escape 无法关闭“放弃更改？”提示的问题 ([#75562](https://github.com/metabase/metabase/issues/75562))
- 修复打开通过 API 创建的筛选条件时意外进入自定义表达式编辑器的问题 ([#75144](https://github.com/metabase/metabase/issues/75144))
- 修复切换 SQL 模型的数据库后，依赖该模型的卡片找不到数据源的问题 ([#74561](https://github.com/metabase/metabase/issues/74561))
- 修复表包含已重新映射的字段时，列选择器重复列出同一列的问题 ([#74177](https://github.com/metabase/metabase/issues/74177))
- 修复 ClickHouse 原生查询未正确处理 SETTINGS 的布尔值 true 和 false 的问题 ([#73431](https://github.com/metabase/metabase/issues/73431))
- 修复 ClickHouse 中 WITH RECURSIVE 失效的问题 ([#73161](https://github.com/metabase/metabase/issues/73161))
- 修复有多个联接时笔记本编辑器显示错误表的问题 ([#72823](https://github.com/metabase/metabase/issues/72823))
- 修复依赖关系图遗漏已隐藏的上游表的问题 ([#71630](https://github.com/metabase/metabase/issues/71630))
- 修复下钻后丢失所选列的问题 ([#69105](https://github.com/metabase/metabase/issues/69105))
- 修复保存 SQL 问题时，“这些更改会破坏其他内容”的提示错误列出该问题本身的情况 ([#67973](https://github.com/metabase/metabase/issues/67973))
- 修复自联接的列未重新映射的问题 ([#67808](https://github.com/metabase/metabase/issues/67808))
- 修复以不支持的方式使用自定义表达式时错误提示缺乏可操作性的问题 ([#65218](https://github.com/metabase/metabase/issues/65218))
- 修复联接原生 SQL 模型后无法在查询构建器中选列的问题 ([#64779](https://github.com/metabase/metabase/issues/64779))
- 修复查询报错的行号与 SQL 编辑器行号不一致的问题 ([#64133](https://github.com/metabase/metabase/issues/64133))
- 修复修改查询并删除同名列后，模型元数据覆盖错误的问题 ([#60930](https://github.com/metabase/metabase/issues/60930))
- 修复首次将指标加入汇总步骤时名称错误的问题 ([#58307](https://github.com/metabase/metabase/issues/58307))
- 修复将问题连接到空的仪表板筛选器后行数发生变化的问题 ([#48439](https://github.com/metabase/metabase/issues/48439))
- 修复对已分箱的列应用列筛选时结果不符合预期的问题 ([#15334](https://github.com/metabase/metabase/issues/15334))
- 修复饼图中 `Other` 扇区未显示下钻菜单的问题 ([#5334](https://github.com/metabase/metabase/issues/5334))
- 修复 SQL 筛选器顺序随机变化且无法手动调整的问题 ([#5136](https://github.com/metabase/metabase/issues/5136))

**报表**

- 修复仪表板中已保存问题的面包屑导航显示异常的问题 ([#76202](https://github.com/metabase/metabase/issues/76202))
- 修复链接卡片无法搜索文档的问题 ([#75485](https://github.com/metabase/metabase/issues/75485))
- 修复重命名仪表板后仍显示旧名称的问题 ([#75184](https://github.com/metabase/metabase/issues/75184))
- 修复 SectionLayoutPreview 组件的 key 属性不符合要求的问题 ([#75112](https://github.com/metabase/metabase/issues/75112))
- 修复 ClickHouse 仪表板筛选器在使用外键重映射时绕过 FieldValues 缓存，转而执行高开销 JOIN，导致大表可能耗尽内存的问题 ([#74154](https://github.com/metabase/metabase/issues/74154))
- 修复编辑仪表板的坐标轴配置时“保存”按钮一直禁用的问题 ([#73152](https://github.com/metabase/metabase/issues/73152))
- 修复底层问题默认返回“无结果”时无法使用 Visualizer 的问题 ([#64468](https://github.com/metabase/metabase/issues/64468))

**可视化**

- 修复对 `color-mix` 定义的颜色执行颜色运算失败，导致通知组件崩溃的问题 ([#77124](https://github.com/metabase/metabase/issues/77124))
- 修复图表设置“数据”选项卡中拖动、选项和移除按钮的显示问题 ([#76201](https://github.com/metabase/metabase/issues/76201))
- 修复图表设置中选择控件的显示问题 ([#76200](https://github.com/metabase/metabase/issues/76200))
- 修复同一列上多个互不重叠的条件格式颜色区间未生效的问题 ([#75933](https://github.com/metabase/metabase/issues/75933))
- 修复进度图“目标”设置中的箭头对齐问题 ([#75782](https://github.com/metabase/metabase/issues/75782))
- 修复图表 Y 轴自动定位线条时位置错误的问题 ([#75701](https://github.com/metabase/metabase/issues/75701))
- 修复启用迷你条形图后条件格式失效的问题 ([#75095](https://github.com/metabase/metabase/issues/75095))
- 修复混用紧凑和完整记数格式时，刻度标签可能被裁切且缺少货币符号的问题 ([#74568](https://github.com/metabase/metabase/issues/74568))
- 修复数据透视表在没有数据时不再返回“无结果”的问题 ([#74387](https://github.com/metabase/metabase/issues/74387))
- 修复 0.59.10 版中仪表板卡片可视化的时间偏移错误 ([#73972](https://github.com/metabase/metabase/issues/73972))
- 修复折线图用零填充缺失值时跳过夏令时开始当周的问题 ([#71811](https://github.com/metabase/metabase/issues/71811))
- 修复按月绘制时间序列图时条形重叠的问题 ([#71634](https://github.com/metabase/metabase/issues/71634))
- 修复选择控件溢出可视化设置弹层的问题 ([#71493](https://github.com/metabase/metabase/issues/71493))
- 修复下载 XLSX 文件却收到 JSON 的问题 ([#70365](https://github.com/metabase/metabase/issues/70365))
- 修复原生查询问题的趋势图丢失日期粒度的问题 ([#69525](https://github.com/metabase/metabase/issues/69525))
- 修复原生查询按时间分组且 X 轴使用有序类别刻度时，时段名称格式错误的问题 ([#68179](https://github.com/metabase/metabase/issues/68179))

**其他**

- 修复示例数据库中存在数据操作（Action）时从 v62 升级到 v63 失败的问题 ([#77818](https://github.com/metabase/metabase/issues/77818))
- 修复 getTextColorForBackground 函数在深色模式下返回错误颜色的问题 ([#76593](https://github.com/metabase/metabase/issues/76593))
- 修复 PDF 订阅中卡片无法渲染的问题 ([#76542](https://github.com/metabase/metabase/issues/76542))
- 修复 MCP `search` 文档对搜索范围说明不准确的问题，文档称可搜索卡片、仪表板和集合，实际仅返回表、指标和模型 ([#76317](https://github.com/metabase/metabase/issues/76317))
- 修复在命令面板中搜索操作时结果不符合预期的问题 ([#76055](https://github.com/metabase/metabase/issues/76055))
- 修复在 Excel 中打开导出的 CSV 时英镑符号显示错误的问题 ([#75875](https://github.com/metabase/metabase/issues/75875))
- 修复搜索结果不响应鼠标中键点击的问题 ([#75596](https://github.com/metabase/metabase/issues/75596))
- 修复从公开链接下载数据透视表时丢失透视格式的问题 ([#75545](https://github.com/metabase/metabase/issues/75545))
- 修复云客户遇到的 CPU 占用过高问题 ([#75524](https://github.com/metabase/metabase/issues/75524))
- 修复问题信息面板中部分图标颜色错误的问题 ([#75469](https://github.com/metabase/metabase/issues/75469))
- 修复 Metabot 无法分析有效的多系列横向条形图的问题 ([#74862](https://github.com/metabase/metabase/issues/74862))
- 修复上游表统计信息就绪之前，依赖它的转换可能提前运行的问题 ([#74478](https://github.com/metabase/metabase/issues/74478))
- 修复 MCP 服务器对大数据集分页不稳定且可能误报不支持分页的问题 ([#74369](https://github.com/metabase/metabase/issues/74369))
- 修复时间序列图检测到每周数据时，悬停提示中的日期范围错误的问题 ([#73005](https://github.com/metabase/metabase/issues/73005))
- 修复多主节点部署中更新仪表板 last_viewed_at 时发生的死锁 ([#72929](https://github.com/metabase/metabase/issues/72929))
- 修复 Agent API 与 MCP 的 `search` 工具及端点无法搜索模型的问题 ([#72886](https://github.com/metabase/metabase/issues/72886))
- 修复远程分支已删除时远程同步卡住的问题 ([#72778](https://github.com/metabase/metabase/issues/72778))
- 修复 Data Studio 无法访问由已删除转换创建的表的问题 ([#72542](https://github.com/metabase/metabase/issues/72542))
- 修复临时目录被删除后远程同步持续失败，直到实例重启才能恢复的问题 ([#71364](https://github.com/metabase/metabase/issues/71364))
- 修复集合数超过 65K 时权限图报错的问题 ([#70596](https://github.com/metabase/metabase/issues/70596))
- 修复从“数据结构”文件夹打开不存在的转换导致界面故障的问题 ([#69904](https://github.com/metabase/metabase/issues/69904))
- 修复提供错误分箱选项的问题 ([#48932](https://github.com/metabase/metabase/issues/48932))
- 修复缓存包含重名列的模型时生成无效查询的问题 ([#25014](https://github.com/metabase/metabase/issues/25014))
- 修复汇总菜单中对自定义列选择日期截断后，未按截断值分组的问题 ([#27808](https://github.com/metabase/metabase/issues/27808))
