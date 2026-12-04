---
title: ClickHouse 26.9 更新总结
description: ClickHouse 26.9 的中文更新总结、原始 Changelog、简体中文翻译与 Release 演示。
---

<ReleaseCard
  software="ClickHouse"
  version="26.9"
  date="2026-09-21"
  repository-url="https://github.com/ClickHouse/ClickHouse"
  docs-url="https://clickhouse.com/docs/"
  release-url="https://clickhouse.com/docs/resources/changelogs/oss/2026"
  accent="#C96A24"
  presentation-url="https://presentations.clickhouse.com/2026-release-26.9/"
  presentation-zh-url="./presentation.zh/"
/>

## 概览

ClickHouse 26.9 是秋季 OSS 月度常规版本，包含 17 项向后不兼容变更、27 项新功能、28 项实验性功能、135 项性能改进、67 项改进和 464 项错误修复。重点更新包括支持磁盘溢写的 `DISTINCT`、按边界条件取行的 `LIMIT ... AFTER/UNTIL`、增量刷新物化视图（面向 `Iceberg` 目标支持恰好一次语义）、`CREATE TOKEN` 与按认证方式限定授权范围的 `GRANTS (...)`、符合 SQL 标准的线性回归聚合函数 `regr_*`、表／数据库容量上限、`JSON` 方括号子列语法、`keyValuePairs` Map 文本索引分词器，以及无需 Keeper 协调的 `S3Queue` `exclusive` 模式。

升级前应重点核查：旧查询分析器已彻底禁止关闭；默认压缩方法由 `LZ4` 改为 `ZSTD(3)`；CatBoost 集成、`WasmEdge` 引擎与实验性 `WINDOW VIEW` 已移除，须提前撤销 `SYSTEM RELOAD MODEL` 权限并清理表元数据与 DDL 队列；`Nullable(Tuple(...))` 默认启用对依赖提取元组子列的表键／TTL／跳数索引存在启动风险；`system.query_log` 等表的 `interface`／`http_method` 列类型变更；`BACKUP ... TO Disk` 与 `rename_files_after_processing` 收紧权限要求；`allow_experimental_codecs` 废弃且禁止持久化代理表。

## Breaking Change

- 旧查询分析器已无法关闭：`enable_analyzer`（及旧名 `allow_experimental_analyzer`）已废弃，设为 `0` 会被拒绝且 `compatibility` 不再生效。同时新增 `validate_group_by_all_key_types`（默认 `true`），若升级自 26.7 之前并依赖 `GROUP BY ALL` 展开 `Variant`／`Dynamic` 分组键，可将其设为 `0` 或配置低于 `26.7` 的 `compatibility`。
- 默认压缩方法由 `LZ4` 切换为 `ZSTD(3)`：网络通信（含 HTTP `compress=1`）、`StripeLog`、`Set`／`Join` 持久化文件及 `MergeTree` 辅助文件统一采用 `ZSTD(3)`；`MergeTree` 列数据按数据片段大小自动选择（小于 100 MB 用 `LZ4`，达到或超过 100 MB 用 `ZSTD(3)`）。需沿用 `LZ4` 时应显式设置 `network_compression_method`、`<compression>` 或列／表级 `CODEC(LZ4)`。
- 移除 CatBoost 集成（`catboostEvaluate`、`system.models`、`SYSTEM RELOAD MODEL(S)`）：升级前必须从所有用户和角色（含 `users.xml` 与 Keeper 复制式访问存储）撤销 `SYSTEM RELOAD MODEL` 权限，等待 DDL 队列中相关条目执行完成，移除表列表达式、二级索引、约束、投影、键和 TTL 对 `catboostEvaluate` 的引用，并在撤销后重新生成 `BACKUP ... ACCESS` 备份，否则会导致配置加载失败、表无法挂载或访问实体被丢弃。
- 移除 WebAssembly UDF 的 `WasmEdge` 引擎（`webassembly_udf_engine` 仅保留 `wasmtime`，配置为 `'wasmedge'` 将无法启动）、实验性 `WINDOW VIEW`（含 `WATCH` 与 `windowID`，元数据残留会阻断启动，须升级前删除；时间窗口函数 `tumble`／`hop` 保留）、`storage_configuration` 磁盘选项 `read_resource`／`write_resource`（改用 `CREATE RESOURCE`）、分片式聚合 `enable_sharding_aggregator`（改用 `enable_adaptive_aggregator`）及 `s3_disable_checksum`。
- `Nullable(Tuple(...))` 正式可用并默认启用：结构体推断及从 `Variant`／`Dynamic`／`JSON`／`Nullable(Tuple)` 提取的元组子列缺失时返回 `NULL`。若现有表的分区键、排序键、TTL 或跳数索引依赖此类提取子列，首次启动新版本前须在默认配置文件中设置 `allow_nullable_tuple_in_extracted_subcolumns = 0` 或旧 `compatibility`，以免表无法加载或数据片段被分离。
- `system.query_log`、`system.query_thread_log`、`system.processes`（及 `system.user_query_log` 和 `all_` 联合表）的 `interface` 与 `http_method` 列由 `UInt8` 改为 `Enum8`（新增 `Unknown`）。升级时旧表会按规则重命名为 `*_0` 等，普通 `SELECT` 返回名称且不再接受算术运算（如 `interface + 0`）。
- 权限与编解码器配置收紧：`BACKUP ... TO Disk(...)`、`RESTORE ... FROM Disk(...)` 与 `Backup` 数据库引擎现在要求目标磁盘的 `SOURCES` 授权（`WRITE ON DISK`／`READ ON DISK`）；启用 `rename_files_after_processing` 读取 `File` 数据源除 `READ ON FILE` 外还需 `WRITE ON FILE`；`allow_experimental_codecs` 已废弃且不再启用任何编解码器，须改用各自的 `enable_<codec_name>_codec`（`ALP` 通过 `enable_alp_codec` 晋升为 Beta）。
- 持久化代理表与函数约束：不再允许 `CREATE TABLE ... AS <func>(...)` 持久化基于 `mergeTreeIndex`／`mergeTreeProjection`／`mergeTreeAnalyzeIndexes*`／`mergeTreeTextIndex`／`mergeTreeCodecBlockCounts` 或 `timeSeriesSamples`／`timeSeriesData`／`timeSeriesTags`／`timeSeriesMetrics` 的 `Proxy` 表（`ATTACH`、`RESTORE` 与副本恢复将拒绝，须排查删除并改为直接查询函数）；`runningConcurrency` 标记为非确定性函数且禁止用于排序键、分区键或文本索引处理器，升级前需清理相关表定义。

## New Feature

- `DISTINCT` 支持磁盘溢写（`max_bytes_before_external_distinct` 与 `max_bytes_ratio_before_external_distinct`，默认超可用内存一半触发）；`LIMIT` 新增数据流边界语法 `LIMIT n AFTER cond`、`LIMIT UNTIL cond`、`LIMIT AFTER cond1 UNTIL cond2` 和 `LIMIT n AFTER cond ALL`。
- 可刷新物化视图支持 `REFRESH ... APPEND INCREMENTAL` 增量追加；面向 `Iceberg` 目标时，刷新游标与快照摘要原子提交，提供恰好一次语义。`Iceberg` v3 同步新增 `first_row_id` 与 `last_seq_num` 虚拟列并在插入时写入。
- 新增 `CREATE TOKEN` 语句与 `CREATE/ALTER USER ... ADD IDENTIFIED ... GRANTS (...)` 子句，可将应用程序令牌的会话权限收窄为原有权限与声明授权的交集；`clickhouse-client --ssh-key-file` 支持无参数自动探测 `~/.ssh` 身份文件与 `ssh-agent`。
- 新增 9 个 SQL 标准线性回归聚合函数（`regr_slope`、`regr_intercept`、`regr_r2`、`regr_count`、`regr_avgx`、`regr_avgy`、`regr_sxx`、`regr_syy`、`regr_sxy`）、`parseISO8601Duration`、`arrayFlattenedLength`、`DateTime` 与 `Time` 加减运算，以及零参数 `year()`（现为独立非确定性函数）。
- 存储与索引方面新增表容量上限（`max_table_size_rows`／`max_table_size_bytes_compressed`／`max_table_size_bytes_uncompressed`）、数据库表数量上限 `max_tables`、`skip_empty_columns_on_insert`、`JSON` 方括号路径语法与 `type_json_skip_null_typed_paths`、用于直接索引 `Map(String, String)` 的 `keyValuePairs` 文本分词器，以及 `splitByRegexp` 捕获组提取模式。
- 运维与集成新增 `S3Queue` `mode = 'exclusive'`（单机免 Keeper 高吞吐摄取）、`NATS` 私有 CA 与客户端证书认证、`WORKLOAD`／`RESOURCE` 的 `BACKUP`／`RESTORE` 与 `workload_admission_timeout_ms`、jemalloc 内存碎片分析表 `system.jemalloc_sampled_allocations`（含 Web UI 标签页）、`system.statements`、`system.session_query_ids`，以及 Keeper 背压检查四字母命令。
- 实验性能力涵盖 `/ui` 内嵌 SQL Console、专用词法／语法解析器重写的 `KQL`（Kusto）方言、`trino` SQL 方言、`Merge` 表基于计划的并行副本读取（`parallel_replicas_allow_merge_tables`）、`silk` 纤程运行时、`DeltaLake` 建表与 Unity Catalog 注册、Cascades 优化器聚合下推至 `JOIN` 之前、面向每条子数据流的自适应编解码器选择、IVF 向量聚类函数，以及 `TimeSeries` `SELECT` 与多个 Prometheus HTTP API 端点／PromQL 范围函数。

## Performance

- 查询计划与执行：`arrayJoin` 函数统一规划为 `ARRAY JOIN` 并将筛选下推到数组展开之前，配合 `arrayElement`／`arraySlice` 直接读取惰性复制数组以减少宽行复制；`GROUP BY ... ORDER BY ... LIMIT` 新增两级聚合桶 Top-K 裁剪（`query_plan_aggregation_bucket_top_k`）；自适应聚合（`enable_adaptive_aggregator`）对宽键增加回退路径；`A UNION DISTINCT B` 并行去重各分支；多流大表达式查询减少表头重复计算。
- 连接与索引：哈希连接新增按行存储负载布局（`enable_hash_join_row_store`）以加速输出重建；`IEJoin` 改为按列统计信息选择最具选择性的不等式对；`WHERE` 跨公共超类型等值合并使更多 `CROSS JOIN` 转为 `INNER JOIN`；`USING` 条件可穿透 `RIGHT JOIN` 下推；`bloom_filter` 跳数索引扩展支持 `transform_null_in = 1` 与 `arrayJoin` 谓词；文本索引加速合并并修复与 `ORDER BY ... LIMIT` 组合时的退化。
- 存储与统计：列统计信息可直接回答部分 `min`、`max` 与 `count` 聚合；轻量级 `UPDATE` 补丁数据片段写入排序键列避免应用时全量驻留内存；修复 `LowCardinality` 列在低 `index_granularity` 表上独立小读取的 CPU 退化；`MergeTree` 紧凑型数据片段读取量估算改为计入列 `CODEC`；对象存储并行加载子列标记并复用连接减少 TLS 握手。
- 硬件与运维：支持 VAES／ARM AES 指令的 CPU 改用 ARS 加速 `rand*` 与 UUID 生成；AArch64 优化小块复制、NEON 过滤及无分支 `roundDuration`／`roundAge`；修复 `FixedString` 上 `groupConcat` 平方级复杂度；支持通过 `database_catalog_shutdown_table_concurrency` 并行关停多表数据库，加快停机速度。

## Bugfix / Security

- 安全与权限加固：修复 `Alias` 表引擎的 RBAC 绕过漏洞（未授权用户不再能探测目标表模式、行数与存在性）；修复 `ATTACH TABLE ... AS REPLICATED` 允许不安全 ZooKeeper 路径导致跨表注册副本的风险；修复 `<disableProtocols>` 配置 `tlsv1_3` 却未实际禁用 TLS 1.3 的缺陷；在 `SHOW CREATE DATABASE` 和 `system.databases.engine_full` 中遮蔽 `DataLakeCatalog` 的 `aws_external_id`；将 `openssl` 更新至 3.5.8 并支持 `caConfig` CA 证书热重载；修复通配与符号链接／`..` 路径规范化防止误读或误重命名文件；加强 `Variant` 与多种聚合状态的反序列化校验以防越界读取。
- 数据一致性与崩溃修复：修复 `MergeTree` 数据片段 `columns.txt` 因元数据改写中断变空而被分离导致的数据丢失、轻量级 `UPDATE` v1 补丁数据片段丢行及行数虚高问题；修复 `JSON`／`Object`／`Dynamic` 逻辑相等值因物理布局不同产生不同哈希导致连接漏匹配；修复溢写 `JOIN` 内存分配失败崩溃；修复 `bloom_filter`／`minmax`／`text` 跳数索引在 `LowCardinality`、`Map` 点号列名和 `NaN` 比较下的误剪枝，以及 `DateTime64` 超出 `UInt32` 秒范围时主键裁剪漏行问题。
- 格式与数据湖修复：修复畸形 `Parquet`（含非零起始偏移索引与 `DELTA_BYTE_ARRAY`）、`ORC`、`Iceberg` 清单及 `MsgPack`／`ProtobufList` 导致的崩溃或无限计数循环；修复 `Iceberg` 恒等分区返回 `NULL`、省略可选 `snapshot_id`/`refs` 报错及对象存储并发提交误报 `PreconditionFailed` 的问题，并支持 `Iceberg` 写入 `Decimal` 与跨桶读取。
- 集群、连接器与运行时修复：修复 `Kafka` `AWS_MSK_IAM` 令牌每小时认证失败、`ReplicatedMergeTree` 并发轻量级 `UPDATE` 忽略 `lock_acquire_timeout` 过早超时、`KeeperMap` 单表达式主键与 26.4 滚动升级兼容性及损坏元数据隔离、`ZooKeeper` multi 请求混合读写校验、AI 函数配额与日志用量漏记，以及 Docker 镜像中绝对路径 `filesystem_caches` 目录权限初始化问题。
