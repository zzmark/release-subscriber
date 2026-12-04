---
title: Metabase 56.x 更新总结
description: Metabase 56.x（已 EOL 归档）开源版与商业版全系列 25 个正式版本的中文更新总结与整合双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="56.x"
  date="2026-05-07"
  release-label="EOL"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://www.metabase.com/changelog/56"
/>

## 概览

Metabase 56.x 系列首发于 `2025-08-01`，已于 `2026-05-31` 结束官方支持（EOL）。本归档整合该主版本周期内全部 25 个正式版本（`56.1` 至 `56.25`，最终维护版 `v0.56.25` 发布于 `2026-05-07`），涵盖开源版（`v0.56.x`）与商业版（`v1.56.x`）。由于该系列已停止官方维护与安全更新，生产环境建议升级至受支持的长期支持版本 `64.x`（LTS）或更新的受支持版本线（如 `65.x`）。

在整个 56.x 生命周期中，Metabase 在 `56.1` 推出了基于 `<script>` 标签的 Embedded Analytics JS、SQL 时间粒度参数、CTE 与别名表字段筛选器、基础 SQL 变量多选、自定义表达式连接、仪表板主体区域筛选器、静态嵌入内容翻译、Metabase Cloud 自定义 SMTP 发件人邮箱，以及改版后的管理设置与元数据编辑界面，同时将“沙箱（Sandboxing）”更名为“行和列级安全（Row and column security）”并为 MongoDB 同步引入 1000 个叶子字段的默认上限；后续维护版（`56.2`–`56.25`）持续扩展了 Athena / Starburst / Presto 数据库路由、Trino / Starburst 连接身份模拟与 SSH 隧道、`/livez` 与 `/readyz` 健康检查端点、Metabot Search 2.0 集成以及自托管 Pro/Enterprise 安全中心，并在 `56.20` 紧急修复了严重安全漏洞 **[GHSA-vcj8-rcm8-gfj9](https://github.com/metabase/metabase/security/advisories/GHSA-vcj8-rcm8-gfj9)**，叠加序列化导入清理、`untgz` Zip Slip 防护及多项透视表与 OOM 性能优化。参考 [官网 Changelog](https://www.metabase.com/changelog/56) 与 [版本支持周期](https://www.metabase.com/version-support)。

## Breaking Change

- **MongoDB 同步叶子字段数量默认上限为 1000（`56.1` / `56.2`，OSS & Pro/Enterprise）**：`56.1` 为避免 OOM 内存溢出，将 MongoDB 同步的叶子字段数量限制为 1000 个 (#59883)；依赖更多嵌套字段的部署可升级至 `56.2` 及以上并通过新增的最大同步字段数环境变量调整上限 (#61816)。
- **同一查询阶段不再支持基于自定义列进行连接（`56.1`，OSS & Pro/Enterprise）**：随自定义表达式连接上线，`56.1` 不再支持在同一阶段对自定义列执行连接，并回退了 56 Beta 版中的自定义列连接变更 (#60036, #61827)。
- **重新激活表默认收紧权限与管理项调整（`56.1` / `56.2`，OSS & Pro/Enterprise）**：`56.2` 将重新激活数据表的“查看数据”权限默认设为阻止（Block） (#53205)，表重新启用后需管理员按需放行；`56.1` 移除了发布/更新渠道选择项 (#61369)，并将原“沙箱（Sandboxing）”更名为“行和列级安全（Row and column security）”（仅改名，现有权限配置不受影响） (#58369)。
- **Embedded Analytics JS 默认禁用保存与卡片筛选器映射收紧（`56.3` / `56.5`，OSS & Pro/Enterprise；Embedded Analytics JS 为 Pro/Enterprise）**：`56.3` 将 Embedded Analytics JS 的 `is-save-enabled` 默认值设为 `false` (#62094)；`56.5` 限定仪表板卡片上的筛选器仅可映射至所属卡片 (#63051)。

## New Feature

- **Embedded Analytics JS 与嵌入式分析增强（`56.1`–`56.5` / `56.8` / `56.9` / `56.12` / `56.15`，Pro/Enterprise）**：`56.1` 推出通过 `<script>` 标签集成的 Embedded Analytics JS，相较 iframe 提供更高定制能力 (#60304, #61648, #61803)，并在 `56.2` 移除 Beta 标记 (#61920)；后续持续补充顶层面包屑导航 (#62128)、`metabase-browser` 集成 (#62366)、初始参数控件与派生主题配色 (#62356, #62522, #61961)、通过 JWT 获取嵌入令牌端点 (#61540)、`InteractiveDashboard` 与 `InteractiveQuestion` 的 `onVisualizationChange` 回调 (#63969)、透明背景 PDF 下载 (#63836)、模块化嵌入外部点击行为 (#64320)、`mapQuestionClickActions` 链接拦截 (#64623) 及 `Api` 的 `onBeforeRequestHandlers` (#65195)。`56.1` 同时推出静态嵌入内容翻译词典 (#59595, #56879) 与嵌入专属入门引导流程 (#61452)。
- **SQL 原生查询与查询构建器能力扩展（`56.1` / `56.4`，OSS & Pro/Enterprise）**：SQL 编辑器新增时间粒度参数（支持按天/周/月分组并联动仪表板参数） (#60995, #59658, #58180)、支持 CTE 与带别名表的字段筛选器 (#3324)、基础 SQL 变量多选 (#4728) 及布尔变量类型 (#20230)；查询构建器支持自定义表达式与常量（含 `1=1`）连接 (#60036, #60937)、自定义聚合按名称引用同阶段先前聚合 (#60307)、`today()` 与 `datetime()` 表达式函数 (#60472, #59206, #60389)、列选择器按表名与自定义表达式检索 (#60442)、布尔值下钻与 X-ray (#61202) 以及字符串筛选默认不区分大小写 (#62874)。
- **仪表板主体筛选器、管理体验升级与运维接口（`56.1` / `56.12` / `56.15` / `56.24`，OSS & Pro/Enterprise；安全中心与 Cloud 自定义 SMTP 为商业版/Cloud）**：支持将仪表板筛选器直接添加至仪表板主体区域的标题卡片或单个图表（同标签页生效） (#59684, #61220) 并支持表格单元格多选 (#59823)；全面升级管理设置页面 (#59812) 与“数据库 > Schema > 表 > 字段”层级元数据编辑界面 (#61206)，在导航侧栏统一数据添加入口 (#60330)；`/search` 支持无搜索词直接按创建者、类型与时间筛选 (#61615)，并支持删除已归档集合 (#2783)；`56.15` 新增 `/livez` 与 `/readyz` 健康检查端点 (#64479)；`56.1` 允许 Metabase Cloud 客户配置自有 SMTP 与发件人白标邮箱 (#31837, #59528)，`56.24` 为自托管 Pro/Enterprise 新增带安全通知的安全中心 (#72857)。
- **企业级数据连接、权限工具与 Metabot Beta（`56.1`–`56.4` / `56.7` / `56.13` / `56.18`，OSS & Pro/Enterprise；数据库路由、连接身份模拟、JWT 组分配与 Metabot 为 Pro/Enterprise）**：支持通过连接字符串自动解析并填充数据库连接详情 (#61323, #62328)；Pro/Enterprise 将数据库路由扩展至 Snowflake (#61434)、Redshift (#61390)、Athena (#61934) 与 Starburst/Presto (#61949)，新增 Trino/Starburst 连接身份模拟 (#58593)、Presto/Starburst SSH 隧道 (#65845)、基于 JWT 用户属性的自动组分配 (#61221, #60946) 与权限调试 API (#59583)；Metabot（Beta）新增 Embedding SDK 支持 (#62822)、动态 Agent 配置 (#62544)、接入 Search 2.0 (#62067) 以及语义搜索 Token 用量跟踪 (#63591)。

## Performance

- **透视表、宽表与查询核心路径加速（`56.1`–`56.4` / `56.9` / `56.14` / `56.16`，OSS & Pro/Enterprise）**：`56.1` 仅在启用行或列总计时才为透视表运行子查询 (#57999) 并提升透视表性能 (#61384, #60722)，`56.2` 与 `56.4` 进一步引入优化版 `clj->js` (#61241) 与前后端透视表构建优化 (#61477)；`56.3` 与 `56.9` 优化 `update-keys`、`walk` 及 `metabase.lib.field.resolution/merge-metadata` (#61993, #61992, #62425)；`56.14` 优化宽表与多层嵌套用户查询 (#65364)；`56.16` 引入新的 `MetadataProvider` 解决真实场景性能瓶颈 (#65508)；`56.1` 修复 `remove-inactive-field-refs` 中间件耗时过慢 (#61281) 与下钻弹窗打开极慢导致标签页卡死 (#60284)。
- **OOM 内存防护、同步分区与大规模实例瓶颈修复（`56.5` / `56.8` / `56.10` / `56.13` / `56.14` / `56.20`，OSS & Pro/Enterprise）**：`56.5` 按 Schema 分区执行字段同步以缩短同步耗时 (#63192)；`56.10` 与 `56.14` 在生成通知负载时引入磁盘缓冲并改按单元格数流式落盘，降低 OOM 风险 (#64390, #65518)；`56.20` 对 malli 缓存条目改用软引用/弱引用 (#68076)；修复仪表板筛选器因 N+1 查询引发 11–18 秒延迟 (#64456)、大规模实例写入权限修订表导致性能下降 (#64992)、`GET /api/user/current` 慢查询 (#63270)、升级 v56 后数据选择器搜索缓慢 (#66777) 及超大数据库删除超时 (#52729)。

## Bugfix / Security

- **严重安全漏洞 `GHSA-vcj8-rcm8-gfj9` 与安全加固（`56.1` / `56.3` / `56.5` / `56.9` / `56.20`–`56.23`，OSS & Pro/Enterprise；序列化、JWT/SAML 与 SDK 刷新令牌为 Pro/Enterprise）**：`56.20` 修复严重安全漏洞 **[GHSA-vcj8-rcm8-gfj9](https://github.com/metabase/metabase/security/advisories/GHSA-vcj8-rcm8-gfj9)**（详见官方[安全更新公告](https://www.metabase.com/blog/security-vulnerability)），官方要求早于 `56.20` 的所有 v56 实例立即升级；`56.21` 为公开分享端点新增 Ring 中间件 (#70153)；`56.22` / `56.23` 在序列化导入期间清理数据库详情配置 (#71311, #71324) 并向后移植 `untgz` 的 `resolveIn` 校验以防范 Zip Slip 路径穿越漏洞 (#71142)；同步修复 JWT/SAML 登录未遵循 `is_active` (#58582)、仅具“查看数据”权限的用户仍能进入笔记本编辑器 (#58628)、无自助查询权限的用户看到不可用筛选器 (#47097) 及 Embedding SDK 刷新令牌竞态条件 (#64094)。
- **权限、认证、升级与启动稳定性修复（`56.3` / `56.7` / `56.9` / `56.14` / `56.16` / `56.18` / `56.20`，OSS & Pro/Enterprise；行列安全、JWT SSO 与使用情况分析权限为 Pro/Enterprise）**：修复升级至 v56 时加载分析数据导致启动失败 (#63830)、从 55 升级至 56 后搜索索引陷入循环 (#63743)、重启后因 `search_index_metadata` 查询失败导致初始化失败 (#64102)、数据库超过 65535 张表时阻止组权限失败 (#65564) 以及回收站集合导致无法删除其他有权限集合 (#67418)；Pro/Enterprise 侧修复启用列级安全后已保存问题无法运行 (#64317)、含超长列名的 SQL 问题行列安全失效 (#66405)、自定义沙箱/列级安全导致管理视图丢列 (#62038)、JWT SSO 缺少 `return_to` 报 URI 路径分隔符错误 (#63814)、JWT 用户属性未传递至点击行为 (#65942) 以及无法修改使用情况分析集合权限 (#65867)。
- **数据库驱动、SQL 查询与模型元数据修复（`56.1` / `56.3`–`56.11` / `56.15` / `56.18` / `56.20` / `56.25`，OSS & Pro/Enterprise）**：修复 Postgres 嵌套数组异常与升级 `56.3` 后 `java.lang.Class.isArray()` 报错 (#61819, #62750)、`UNIXMilliSeconds->DateTime` 丢失毫秒 (#63991)、ClickHouse 升级查询失败、SSH 隧道同步、C 风格注释、CTE 筛选与 `Nullable(UUID)` 空值筛选 (#59166, #62377, #62741, #63635, #62492)、Athena 连接与字段同步失败 (#63396, #65728)、Snowflake Schema 与当前数据库报错 (#62998, #63652)、MongoDB `@DBRef` 文档加载与原生问题透视表失败 (#63231, #64124)、Trino 混合 Hive/Iceberg 表同步失败 (#63127)、SQL 问题丢失时区 (#64272)、已转 SQL 的问题随原父模型误删 (#68080) 以及 uberjar 驱动展平与非 AOT 驱动打包 (#73601)。
- **仪表板、可视化、订阅与嵌入式修复（`56.1`–`56.19`，OSS & Pro/Enterprise；Embedding SDK / Embedded Analytics JS / 内容翻译为 Pro/Enterprise）**：修复仪表板自动刷新整页重载 (#62170)、复制仪表板遗漏链接/iframe 卡片或残留筛选器关联 (#63525, #63904)、浏览器后退误保存修改 (#60843)、公开分享仪表板无痕模式白屏 (#62501)、查询缓存导致订阅可视化失真 (#64687)、订阅表格列顺序错误 (#63962) 与邮件除零异常 (#60428)、透视表下钻与 `.xlsx`/整数列/Oracle 总计导出故障 (#62663, #62051, #62724, #62879)、表格滚动 `id` 列重复 (#62053) 及标记点地图重复或缺失工具提示 (#63465, #40999)；Pro/Enterprise 侧修复内容翻译在透视表、自定义配色、重命名图例与数字卡片上不生效 (#62515, #62382, #63972, #65085)、Embedding SDK 仪表板无法运行/下钻/下载及缺少导出进度指示 (#61611, #64884, #65602, #65605) 与 Embedded Analytics JS 自定义表达式编辑器及 `localhost` API 密钥不可用 (#61959, #64682)。
