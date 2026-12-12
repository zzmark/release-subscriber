---
title: ClickHouse 26.11 更新总结
description: ClickHouse 26.11 的中文更新总结、原始 Changelog、简体中文翻译与 Release 演示。
---

<ReleaseCard software="ClickHouse" version="26.11" date="2026-11-24" repository-url="https://github.com/ClickHouse/ClickHouse" docs-url="https://clickhouse.com/docs/" release-url="https://clickhouse.com/docs/resources/changelogs/oss/2026" accent="#C96A24" presentation-url="https://presentations.clickhouse.com/2026-release-26.11/" presentation-zh-url="./presentation.zh/" />

## 概览

ClickHouse `26.11` 发布于 `2026-11-24`，为月度常规版本（非 LTS）。官方 Changelog 共收录 `1,702` 条变更（`48` 项不兼容变更、`40` 项新特性、`54` 项实验性特性、`364` 项性能优化、`196` 项改进、`932` 项缺陷修复与 `68` 项构建测试改进）；配套 Release 演示文稿共 `64` 页，按其口径汇总为 `95` 项新特性（包含 `40` 项正式特性、`54` 项实验性特性与 `#116042`）、`364` 项性能优化和 `932` 项缺陷修复。Changelog 未单列 `<Warning>` 或 CVE 编号。

本版重点围绕安全边界收紧、数据湖与列存格式扩展以及分布式查询性能提升展开，其中以下能力存在默认开关与适用边界：

- **本地持久化与进程隔离**：`clickhouse-local` 默认改用本地持久化目录而非临时目录（需旧行为时传 `--tmp`，`#116042`）；`filesystem_isolation` 在代码层面默认 `disabled` 以兼容手动配置，而官方安装包 `config.xml` 默认设为 `best_effort`，当系统限制无特权用户命名空间（如 Ubuntu 24.04+）时会打印告警并退回非隔离执行（`#128412`）。
- **实验性与有条件语法**：`SHUFFLE` 子句仍为实验性功能（需开启 `allow_experimental_shuffle_query`），且 `ORDER BY rand()` 仅在关闭外部排序（`max_bytes_before_external_sort = 0` 且 `max_bytes_ratio_before_external_sort = 0`）或配合 `LIMIT` 时重写为洗牌（`#100305`、`#130128`）；`INSERT ... RETURNING (SELECT ...)` 为非原子操作，会忽略 `async_insert` 与表引擎去重，且需写在 `VALUES` / `FORMAT` / `SELECT` 之前（`#126476`）。
- **分析与数据湖**：`hash` 与 `parallel_hash` 合并为统一 `hash` 算法（`#115605`）；新增原生 ORC 读写器（`#127690`）、GeoParquet 1.1（`#129121`）、`ALP` 正式 GA（`#129732`）、`Vortex` 读写（`#112950`）以及 Iceberg v3 `Variant` 写入与 `Puffin`（`#130482`、`#121982`）；而 Parquet / 数据湖 `use_columns_cache`（`#124531`）及基于 `TimeSeries` 引擎的 Prometheus `/federate`（`#125250`，PrivatePreview 设置）仍处于实验阶段。
- **供应链与运行时加固**：官方 Linux `amd64` / `aarch64` 切换为 Musl static-PIE 构建（`#109239`），并配合编译链接加固、拒绝预加载共享库注入（`#129501`）、默认校验证书主机名（`#116724`、`#126138`）及多处权限与认证缺陷修复。

## Breaking Change

- **运行模式与集群兼容性**：
  - `clickhouse-local` 未指定 `--path` 时改为持久化至 `$XDG_DATA_HOME/clickhouse-local` 或 `~/.local/share/clickhouse-local`（macOS 为 `~/Library/Application Support/clickhouse-local`），且同一目录仅允许单个实例运行；传入 `--tmp` 可恢复旧版临时会话行为（`#116042`）。
  - 进程启动检测到 `/etc/ld.so.preload`、`ld.so --preload` 或审计共享库注入时直接拒绝启动（`#129501`）。
  - 配置了 `<secret>` 的集群拒绝连接低于 `23.3` 版本的节点（`#129053`）；原生协议低于修订版 `54429` 时不再传递查询设置（`#131099`）；不再支持 `distributed_ddl_entry_format_version` `1` 和 `2`（升级前需调至 `>= 4` 并排空 DDL 队列），同时拒绝 `CLONE AS`（`#131402`）。
- **TLS、外部凭据与细粒度权限**：
  - 出站 TLS 连接默认启用主机名校验，如需跳过需配置 `openSSL.client.extendedVerification = false`（`#116724`、`#126138`）。
  - 在用户查询中使用 Azure SQL 服务端身份（`#120343`）或 MongoDB `MONGODB-OIDC`、`MONGODB-AWS`、`GSSAPI`、`MONGODB-X509` 及 `tlsCertificateKeyFile`（`#129969`）时，需显式开启 `allow_server_credentials_in_user_queries`。
  - `S3`、`S3Queue` 与 `Azure*` 引擎表会将建表时的凭据限制模式持久化并跨会话生效（`#131104`）。
  - 权限校验进一步拆分与收紧：新增 `AI FUNCTIONS` 权限并在 MergeTree 键、TTL、跳数索引、投影及 Mutation 中禁用 AI 函数（`#127057`）；拆分 `HANDLER ADMIN`（`#129033`）与 `CREATE/DROP WORKLOAD`、`RESOURCE`（`#129772`）；读取 `system.tables` DDL 列需 `SHOW COLUMNS`（`#117448`）；`CREATE TABLE x AS src` 若继承嵌入凭据需具备 `src` 的 `SELECT` 权限（`#118866`）；`after_processing_move_*` 需 `WRITE ON S3`/`AZURE` 与 `SELECT`（`#127180`）；`SHOW FILESYSTEM CACHES` 改为全局校验（`#131711`）。
  - `SQL SECURITY DEFINER` 与 `SQL SECURITY NONE` 视图执行会作为子查询写入 `system.query_log`；依赖相关行策略假定的场景需结合 `is_initial_query = 1` 核对调整（`#130654`）。
- **存储、编码与缓存限制**：
  - `table_disk = true` 的可写磁盘限制为仅能由单张表使用（`#124298`）；存储策略禁止将两个磁盘配置在同一目录下（`#127796`）。
  - `SLRU` 缓存强制校验 `max_file_segment_size <= max_size * min(ratio, 1 - ratio)`（`#125817`）。
  - `plain_rewritable` 默认启用 `enable_hard_links = 1`，一旦产生硬链接将无法回退到 `26.10` 及更早版本（`#126226`）。
  - `ZXC` 压缩升级至 v9 Beta，升级前需先对既有 v8 数据重编码（`#131071`）；非追加模式的 File 引擎拒绝直接 `INSERT`（`#126699`）。
- **查询引擎、语法与移除项**：
  - Join 算法 `hash` 与 `parallel_hash` 合并为统一 `hash`，由 `parallel_hash_join_threshold` 与 `hash_join_layout` 控制并行或串行布局，`EXPLAIN` 统一显示 `HashJoin`（`#115605`）。
  - 保留虚拟列名（如 `_part`）禁止再用作普通列（`#131176`）；键、TTL、跳数索引与约束定义禁止引用列别名（`#123053`）；移除 `LOCAL JOIN` 关键词（`#120222`）；临时表禁用复杂表引擎（`#130554`）。
  - `vector_similarity` 索引新增参数上限并禁止用于特化 MergeTree 引擎（`#126482`、`#130572`）。
  - `kill_throw_if_noop` 默认改为 `true`（`#125968`）；`Seconds` 类型设置项拒绝负值（`#131269`）；`max_distributed_connections = 0` 将被拒绝（升级前需排空 Distributed 队列，`#129262`）。
  - 移除旧版 `DeltaLake` 读取器（`#128445`），以及 `detectCharset` 与 `detectLanguageUnknown` 函数（`#127086`）。

## New Feature

- **查询、HTTP 与交互工具**：
  - 新增 `INSERT ... RETURNING (SELECT ...)`（非原子执行且需位于 `VALUES` / `FORMAT` / `SELECT` 之前，`#126476`）；HTTP 接口支持 `PUT /database/table.Format`（`#115849`）。
  - `clickhouse-client` 支持 `--vim` 模式（`#111218`）；新增 `system.connections`（`#99702`）及 `INFORMATION_SCHEMA.*_PRIVILEGES` 权限视图。
  - 新增 `arrayPermutations`、`arrayCombinations`、`lengthSpheroid`、`polygonMinimumRotatedRectangleCartesian`、`JSONRemove`、`JSONExtractLeafValues` 与 `arrayTreePreorder` 函数，新增 `FirstApplicable` 编解码器（`#128473`），`ALP` 编码进入 GA（`#129732`）。
- **数据湖、格式与隔离运维**：
  - 支持 `Vortex` 格式读写（`#112950`）。
  - `Parquet` 支持 `GEOMETRY`/`GEOGRAPHY`、GeoParquet 1.1 与 `ALP` 编码（`#125131`、`#129121`、`#125135`）。
  - `Iceberg` 支持 v3 `Variant` 写入、Avro 读取及 `Puffin`（`#130482`、`#130078`、`#121982`）。
  - `JSON` 类型支持配置 `SHARED` 类型化路径（`#127000`）。
  - 新增进程隔离 `filesystem_isolation`（`#128412`）、支持任意 `ProfileEvent` 配额（`#117004`）、支持 `NamedCollection` 备份恢复（`#126028`）以及 `MADV_DONTDUMP` 内存标记。
- **实验性与预览能力**：
  - 新增实验性 `SHUFFLE` 子句与有条件 `ORDER BY rand()` 洗牌重写（`#100305`、`#130128`）、Parquet/数据湖 `use_columns_cache`（`#124531`）、`system.functions.signature`、`GDeflate` 压缩、`system.query_log.query_plan`、GPU JIT（LLVM NVPTX）、Iceberg REST Catalog / Compaction 与 `TimeSeries` Prometheus `/federate`（`#125250`）。

## Performance

- **聚合、去重与窗口**：
  - 引入自适应聚合器（Adaptive Aggregator），加速固定列加 `String` 复合键及 `Nullable` / `LowCardinality` 场景下的 `GROUP BY`（`#123531`、`#129180`、`#126098`、`#128167`）。
  - 支持并行 `DISTINCT`（`#114550`）与全类型基数分区 `uniqExact` / `count(DISTINCT)`（`#127280`）。
  - 窗口函数增加批处理执行、存储排序复用与流式 `row_number`（`#125749`、`#131135`、`#120264`）。
- **Join 与外部存储**：
  - Join 重排新增 `DPsub` 与 `CD-C` 算法（`#120110`），补充基于代价的 Merge Join、`JOIN ... LIMIT` 延迟物化与非 Robin-Hood 哈希 Join（`#128012`）。
  - 新增原生 `ORC` 读写器，读取吞吐提升约 `1.4-2.3x`（`#127690`）；`Parquet` 与 `Iceberg` 引入 `PREWHERE`、Top-K 下推与 Query Condition Cache，并消除了大量 Iceberg 元数据 `HEAD`/`LIST` 请求（`#127099`、`#127094`、`#127085`、`#127100`）。
- **元数据、启动与 Keeper**：
  - `plain_rewritable` 支持元数据快照（`#121431`），新增 `statistics_cache`（`#120758`）与 `quick_startup` 缩短启动时间（`#131257`），ClickHouse Keeper 支持批量写入 Raft 日志（`#117436`）。

## Bugfix / Security

- **构建与运行时防御**：
  - `amd64` / `aarch64` 官方构建迁移至 Musl static-PIE（`#109239`），开启 `-z noexecstack`/`-z nodlopen`（`#127981`）、`-fstrict-flex-arrays=3`（`#128007`）、ARM PAC（`#131784`）与 jemalloc 安全检查（`#130612`），升级 `brotli` 至 `v1.2.1` 修复越界写（`#127419`）并更新 Alpine 基础包（`#124094`）。
  - 清理多处运行时内存地址泄露（`#126039`、`#126760`、`#127596`、`#129112`、`#129556`、`#129735`、`#129739`），剔除不受信任的 eMudhra / `emSign` 根证书（`#127318`），Web UI 启用 Trusted Types 并本地打包 JS（`#131051`、`#131141`），`clickhouse-client` 与 `keeper-client` 脱敏 CLI 密钥（`#131963`）。
- **认证、权限与注入修复**：
  - 密码与 TOTP 校验改为常量时间实现，Keeper TOTP 强制单次使用（`#125785`、`#125664`、`#117408`）；修复 SSH/TOTP 用户枚举（`#121704`）、MySQL 协议 2FA 绕过及 TOTP 错误提示差异。
  - 修复带 `<secret>` 集群上 `SQL SECURITY DEFINER` 可刷新物化视图的提权漏洞（`#117798`）、并行副本 `SQL SECURITY` 视图校验缺陷（`#123729`）、行策略 `Scalar` 数据包伪造绕过、`RESTORE` / 文本索引预后处理函数 / `DESCRIBE TABLE` 权限缺陷、`readonly` 模式多处越权（角色授权、`ALTER DATABASE`、`KILL TRANSACTION`、`INSERT INTO FUNCTION`、`CREATE TEMPORARY VIEW`、命名集合 DDL、`rename_files_after_processing`）及 HTTP 头 CRLF 注入（`#124905`、`#125497`），并对 S3 预签名 URL 与 Azure `connection_string` 做脱敏处理。
- **稳定性修正**：
  - 共修复 `932` 项缺陷，涵盖分布式并发执行、内存溢出与越界访问、MergeTree 后台合并与数据片段清理、副本同步以及外部格式边界场景。
