---
title: Metabase 57.x 更新总结
description: Metabase 57.x（已 EOL 归档）开源版与商业版全系列 20 个正式版本的中文更新总结与整合双语 Changelog。
---

<ReleaseCard
  software="Metabase"
  version="57.x"
  date="2026-06-08"
  release-label="EOL"
  repository-url="https://github.com/metabase/metabase"
  docs-url="https://www.metabase.com/docs/latest/"
  release-url="https://www.metabase.com/changelog/57"
/>

## 概览

Metabase 57.x 系列首发于 `2025-11-01`，已于 `2026-05-31` 结束官方支持（EOL）。本归档整合该主版本周期内全部 20 个正式版本（`57.1` 至 `57.20`，最终维护版 `57.20` 发布于 `2026-06-08` UTC），涵盖开源版（`v0.57.x`）与商业版（`v1.57.x`）。由于该系列已停止官方维护与安全更新，生产环境建议升级至受支持的长期支持版本 `64.x`（LTS）或更新的受支持版本线（如 `65.x`）。

在整个 57.x 生命周期中，Metabase 在 `57.1` 推出了远程同步、深色模式、损坏依赖项检查、文档、可编辑表、SQL 片段变量、术语表（Glossary）、Embedding Hub 以及随主程序打包的 Embedding SDK；`57.8` 进一步上线专为自然语言问答优化的“AI 探索”页面与 SQL 编辑器 AI 生成能力；`57.13` 修复了严重安全漏洞 `GHSA-vcj8-rcm8-gfj9`；后续维护版（`57.14`–`57.20`）持续实施了 JWT 签名密钥默认隐藏、通知 Schema 限制、序列化导入数据库详情清理、安全中心上线、驱动 uberjar 扁平化打包以及 MySQL 不安全连接参数校验等安全与稳定性加固。参考 [官网 Changelog](https://www.metabase.com/changelog/57) 与 [版本支持周期](https://www.metabase.com/version-support)。

## Breaking Change

- **Embedding SDK `mapQuestionClickActions` 的 `clicked` 对象结构变更（`57.1`，Pro/Enterprise）**：简化了 `mapQuestionClickActions` 插件中 `clicked` 对象的结构，`data` 字段由数组改为键值对对象；原有数组结构仍可通过 `raw.data` 访问 (#64425)。
- **移除全屏仪表板夜间模式切换按钮（`57.1`，OSS & Pro/Enterprise）**：全屏仪表板移除了旧的夜间模式开关；实例内请改用全新深色模式，公开分享的仪表板请改用 `#theme=night` URL 参数。
- **ClickHouse 数据库路由支持回退（`57.1` / `57.2.7`，Pro/Enterprise）**：`57.1` 引入的 ClickHouse 数据库路由已在 `57.2.7` 回退，仅保留 Snowflake 数据库路由支持。
- **跨版本序列化导入提示与 API 文档鉴权变更（`57.5` / `57.17`，OSS & Pro/Enterprise；序列化为 Pro/Enterprise）**：在与导出版本不同的 Metabase 实例上运行序列化导入时会触发错误或警告提示 (#65310)；自动生成的 API 文档移除 `X-Metabase-Session`，改用 `X-API-Key` (#71155)。

## New Feature

- **远程同步、损坏依赖检查、文档与可编辑表（`57.1` / `57.3` / `57.7`，Pro/Enterprise）**：支持将 Metabase 实例与 GitHub 仓库双向推拉同步并接入 PR 评审流（`57.7` 支持从 v58 远程同步导入至 v57 #66895）；变更问题或模型列前自动检查并列出全部受影响的下游实体；推出支持图文图表混排与评论 @ 提及的**文档**功能（`57.3` 新增文档内直建问题、链接编辑、重排保留图表宽度及无权限智能链接降级 #65504, #65399, #65768, #65609）；支持在 Metabase 内直接编辑 Postgres 与 MySQL 数据库表数据，并优化审计日志事件命名 `table-data-event` (#65907)。
- **深色模式、SQL 片段变量、术语表与视图体验升级（`57.1` / `57.16`，OSS & Pro/Enterprise；数据库路由为 Pro/Enterprise）**：上线用户级深色模式 (#9203)；SQL 片段支持筛选器与时间分组变量并在查询间复用 (#14545)；进度条支持列驱动动态目标；数据参考新增术语表（Glossary）供 Metabot AI 理解业务定义；新增模型列表视图、独立 URL 记录详情视图、本地货币格式 (#23786) 与自定义 CSV 分隔符 (#10256)，并统一仪表板图表视觉规范与精简命令面板 (#62610, #64308)。
- **AI 探索页面与 Metabot SQL 生成（`57.2`–`57.4` / `57.8`，Pro/Enterprise Metabot 附加组件）**：`57.8` 推出面向自然语言问答的“AI 探索”页面，并在 SQL 编辑器中提供快捷键 `Ctrl/CMD + Shift + I` 驱动的交互式 SQL 生成与迭代编辑；此前陆续补齐 `/debug` 工具调用调试模式 (#64811)、MBQL5 工具端点 (#65844)、请求取消与传播 (#65511, #65660, #65461)、@ 提及体验优化 (#66131) 及侧栏错误边界 (#67749)。
- **嵌入式分析体系与运维能力增强（`57.1`–`57.3` / `57.11` / `57.18`–`57.19`，嵌入与安全中心为 Pro/Enterprise；打包与监控为 OSS & Pro/Enterprise）**：上线集中式 **Embedding Hub** (#62986)；Embedded Analytics JS 新增 Metabot/AI 聊天、集合浏览器及 `fetchRequestToken` 自定义 JWT 刷新钩子 (#64004)；Embedding SDK 随 Metabase 主程序打包以改善版本兼容性 (#60554)，新增 `mapClickActions`/`handleLinks` 点击插件、`SqlParametersList` 组件 (#64187)、AI 聊天布局选项及 `x-metabase-version` 响应头 (#61799)。自托管 Pro/Enterprise 在 `57.18` 新增含安全通知的**安全中心** (#72857)；全版本在 `57.11` 新增 JVM 启动 Prometheus 指标 (#68728)，并在 `57.19` 将驱动扁平化打包至 uberjar 并修复非 AOT 驱动打包 (#73600)。

## Performance

- **查询编译、同步与大实例内存溢出（OOM）治理（`57.1` / `57.3` / `57.7`–`57.9` / `57.11` / `57.16`，OSS & Pro/Enterprise）**：`57.3` 优化 `add-alias-info` 的平方级查找 (#65595) 并移除 SQL 驱动中多余的 MBQL 4 -> 5 -> 4 往返转换 (#65509)；`57.1` 修复下钻性能瓶颈 (#64705)、单表同步误调用慢速 `describe-database` (#63266) 及调整 c3p0 连接校验避免周期性唤醒无服务器数据库 (#58373)；`57.7`–`57.11` 持续实施多项 OOM 缓解与可观测性改进 (#66955, #66903, #66404, #67733, #67482, #67455)，修复 `api/collection/root/items` 在 v57 中的严重性能退化 (#68009)，改进指纹计算以防 OOM (#68391)，并缓存卡片 Schema 升级与引用 Schema (#68912, #68379)；`57.16` 解决 `check_card` 导致保存模型耗时过长的问题 (#70012)。

## Bugfix / Security

- **高危安全公告 `GHSA-vcj8-rcm8-gfj9` 与持续安全加固（`57.1` / `57.8` / `57.13`–`57.14` / `57.16`–`57.20`，OSS & Pro/Enterprise；安全中心与序列化为 Pro/Enterprise）**：`57.13` 修复严重安全漏洞 **[GHSA-vcj8-rcm8-gfj9](https://github.com/metabase/metabase/security/advisories/GHSA-vcj8-rcm8-gfj9)**（详见官方[安全更新公告](https://www.metabase.com/blog/security-vulnerability)），早于 `57.13` 的版本需立即升级；全周期安全加固还包括默认隐藏响应头服务器版本 (#57257)、API 不再泄漏堆栈跟踪 (#23083)、无下载权限禁止附带订阅附件 (#66827)、安全修复 (#69922) 与公开分享 Ring 中间件 (#70153)、移除未使用的 HTTP 数据操作（Action）路径 (#69764)、默认隐藏 JWT 签名密钥 (#70328)、限制通知 Schema 与模板值 (#70261)、序列化导入清理数据库详情配置 (#71311, #71322)、移除会话 API 日志 (#70444) 及 MySQL 连接不安全选项校验 (#73957)；`57.20` 修复安全中心无法处理含补丁版本号公告的问题 (#75334)。
- **集群锁、升级迁移、缓存与同步稳定性修复（`57.3` / `57.5` / `57.8` / `57.11`–`57.12` / `57.18`，OSS & Pro/Enterprise）**：修复创建新用户组或调用 new-table 通知端点触发集群锁 (#71881)、初始化时重建索引器栈溢出 (#68578)、`57.2` 执行 `BackfillDependencies` 期间 Pod 持续重启 (#65743)、`sync-fields` 连接 5 分钟超时关闭 (#64976)、缓存条目超过 65,535 条时预刷新失败 (#68353)、显式禁用查询缓存后无法重新启用 (#68398)、公开仪表板升级至 57 后缓存命中率骤降 (#67485)、升级至 57 误标记全部内容由 Metabase Internal 用户编辑 (#66365)，以及从 56 升级至 57 导致自定义表达式丢失或报错 `Query must include :database` (#67027, #66199)。
- **数据库驱动、SQL 与查询引擎修复（`57.1`–`57.12` / `57.17`，OSS & Pro/Enterprise）**：修复 BigQuery 取消作业或离开页面未终止查询 (#65916, #32027) 及带空格自定义表达式排序报错 (#65893)；Snowflake 改用支持排序规则的筛选函数 (#50233) 并禁用正则前后顾 (#68084)；修复 ClickHouse 参数化视图同步与含 `:` 数据库名异常 (#66395, #67844)、Postgres `bytea` 截断前 4 字节与 `BIT` 列筛选报错 (#30671, #31857)、MySQL JSON 展开与 `insert-col->val` (#61408, #69007)、SingleStore 同步失败 (#68309)、Athena 大写类型推断与 S3 暂存目录限制 (#68325, #60942)、Trino 同步异常 (#64643)，以及升级 57 后关联模型问题生成无效 SQL (#66464, #67002)、带参数 SQL 问题保存后失败 (#65714) 与非管理员 SQL 问题不显示卡片筛选器 (#70881)。
- **嵌入、深色模式、可视化与商业版专属修复（`57.1`–`57.20`，OSS & Pro/Enterprise；嵌入、RCLS、文档与远程同步为 Pro/Enterprise）**：修复 React 19 `findDOMNode` 兼容性 (#67850)、COEP 站点与子路径下 iframe 失效 (#67409, #67642)、静态嵌入 CSV 下载未应用 `MB_DOWNLOAD_ROW_LIMIT` (#66545)、`last_used_param_values` 包含静态/公开锁定筛选器 (#57765) 与 SDK 透明背景导出 PDF 变黑 (#65846)；修复深色模式登录后偏好重置 (#66874)、Firefox 默认开启深色模式 (#65665) 及内联样式触发 CSP 导致 PDF 导出布局损坏 (#66234)；修复启用列级/行列级安全（CLS/RCLS）时跨表与隐式关联聚合失败 (#66781, #65726)、远程同步键序不一致/只读实例更新缓存策略/Library 内模型 Action 破坏同步 (#66739, #70481, #68215)，以及可视化器趋势线丢失、维度重映射破坏与透视表列文字溢出 (#61197, #71223, #71013)。
