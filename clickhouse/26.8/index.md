---
title: ClickHouse 26.8 LTS 更新总结
description: ClickHouse 26.8 LTS 的中文更新总结、原始 Changelog、简体中文翻译与 Release 演示。
---

<ReleaseCard
  software="ClickHouse"
  version="26.8"
  date="2026-08-27"
  repository-url="https://github.com/ClickHouse/ClickHouse"
  docs-url="https://clickhouse.com/docs/"
  release-url="https://clickhouse.com/docs/resources/changelogs/oss/2026"
  accent="#168AAD"
  release-label="LTS"
  presentation-url="https://presentations.clickhouse.com/2026-release-26.8/"
  presentation-zh-url="./presentation.zh/"
/>

## 概览

ClickHouse 26.8 是夏季长期支持（LTS）版本，包含 21 项向后不兼容变更、49 项新功能、48 项实验性功能、127 项性能改进、138 项改进与 556 项错误修复。重点更新包括 SQL 可定义的持久化 HTTP 处理器（`CREATE HANDLER`）、基于 URL 路径的表与数据库接口、响应分帧格式、管道式 SQL（`|>`）、`default_session_user`、后台查询、本地原子化 `CREATE MATERIALIZED VIEW ... POPULATE`、Keeper LSM 磁盘存储、BigQuery／S3 Tables／Snowflake Horizon 集成，以及中文／日文／ICU／正则文本分词器和 AI 函数。

升级前应重点核查：`max_insert_threads` 默认值切换为 `auto`、MySQL 与 NATS 禁止通过 SQL 指定服务器本地凭据文件路径、PostgreSQL 数据库引擎纳入 `remote_url_allow_hosts`、`include_from` 不再隐式读取 `/etc/metrika.xml`、`SYSTEM ... CACHE ON CLUSTER` 细粒度权限变化、`EXPLAIN SYNTAX` 默认改为单行输出、异步指标合并为 `Map` 键值结构、`allow_feature_tier` 的 production 档位调整，以及滚动升级时轻量级 `UPDATE` 补丁数据片段 v2 格式兼容性。

## Breaking Change

- `MySQL` 数据源的 TLS 凭据（`ssl_ca`、`ssl_cert`、`ssl_key`）与 `NATS` 表引擎的 `nats_credential_file` 不再允许通过 SQL（如 `CREATE NAMED COLLECTION`、查询参数或 `CREATE DICTIONARY`）指定服务器本地文件路径；服务器配置文件仍支持路径，SQL 侧应改用新增内联参数 `ssl_ca_pem`／`ssl_cert_pem`／`ssl_key_pem` 或 `nats_credentials`（日志与 `SHOW` 查询中会自动脱敏）。`PostgreSQL` 与 `MaterializedPostgreSQL` 数据库引擎现同步遵循 `remote_url_allow_hosts`。
- `SYSTEM ... CACHE ON CLUSTER` 改为按各命令自身的细粒度权限校验，不再统一检查 `SYSTEM DROP CACHE` 权限组；仅持有旧权限组而未获授 `SYSTEM SYNC FILESYSTEM CACHE` 的用户将被拒绝。`include_from` 不再默认隐式加载 `/etc/metrika.xml`，依赖该文件的 `config.xml`、`users.xml` 及 XML 字典配置均须显式声明 `<include_from>/etc/metrika.xml</include_from>`。
- `EXPLAIN SYNTAX` 默认将格式化后的查询作为单条包含换行的 `String` 记录返回（`single_record = 1`），依赖逐行输出的脚本需显式设置 `single_record = 0`。`X-ClickHouse-Format` 请求头成为 `output_format` 别名，现在会覆盖查询中的 `FORMAT` 子句与路径扩展名（不影响 `INSERT` 请求体解析，后者仍应使用 `input_format` 或 `format`）。
- 异步指标支持 `Map` 类型，按 CPU 核心、设备、温度、EDAC 与队列拆分的标量指标（如 `OSUserTimeCPU0`、`Block*_*`、`Network*_*`、`Disk*_*` 等）合并为键值指标：`system.asynchronous_metrics` 新增 `key_values` 列且合并指标的 `value` 变为 `NaN`；`system.asynchronous_metric_log` 新增 `key` 列；Prometheus 改为按标签导出，Graphite 改为 `<prefix>.<Metric>.<key>`。迁移期间可通过 `asynchronous_metrics_key_values_mode` 设为 `legacy_names` 或 `both` 并使用 `SYSTEM RELOAD CONFIG` 热生效。
- `max_insert_threads` 默认值由 `1` 改为 `auto`（可用 CPU 核心数），并行执行 `INSERT SELECT` 及可安全分流的普通 `INSERT`，可能改变生成的数据片段数量与插入行顺序（设 `1` 或低于 `26.8` 的 `compatibility` 可恢复）。轻量级 `UPDATE` 补丁数据片段升级为按 `(sorting_key..., _block_number, _block_offset)` 排序的 v2 磁盘格式；从早于 26.8 的版本滚动升级期间，在所有副本完成升级前须保留 `patch_parts_version = 'v1'` 或使用 `compatibility`。
- `Date32` 支持范围扩展为 `[0000-01-01, 9999-12-31]`，`toDate32(N)` 对 `[120530, 2932896]` 区间数值改为按天数而非 1970 年初时间戳解析。`JSONEachRow` 等格式中 `DateTime`／`DateTime64` 列的未加引号数字改为按可带亚秒精度的 Unix 时间戳解释。`system.users.valid_until` 类型由 `Array(DateTime)` 改为 `Array(DateTime64(0))`；换算为微秒会溢出 `Int64` 的时间跨度设置值现在会被拒绝。
- `arrayIntersect` 与 `arraySymmetricDifference` 不再将单个参数内的重复元素计入跨参数共享，含重复元素的调用结果会发生变化。对 `AggregateFunction`（含嵌套在复合类型中的状态）执行窗口 `PARTITION BY`／`ORDER BY` 现在报 `ILLEGAL_COLUMN`。针对单个 `Distributed` 表的简单视图默认将外层查询整体下推到分片（`optimize_trivial_view_pushdown_to_distributed = 1`），`FINAL` 与 `SAMPLE` 将传递至本地表且单分片集群不再返回 `extremes`。
- 移除 `library` 字典源（`dictionaries_lib_path` 失效）及 `Arrow`／`ArrowStream` 基于 Apache Arrow 库的旧读写器（统一由原生实现承担）。`disable_insertion_and_mutation` 现在同样停止 `Kafka`、`RabbitMQ` 与 `NATS` 表的后台消费，`message_queue_disable_insertion` 改为需要重启服务器。实验性 `ALP(STD)` 编解码器改用 `Float64` 计算 `Float32` 缩放，旧数据解码可能存在 1 ULP 差异。新增 `private preview` 功能层级后，`allow_feature_tier` 仅允许 production 设置的取值由 `2` 调整为 `3`。

## New Feature

- 新增 `CREATE HANDLER`／`ALTER HANDLER`／`DROP HANDLER` 与 `system.handlers`，可通过 SQL 定义并持久化自定义 HTTP 处理器；HTTP 接口支持按 URL 路径访问数据库与表并组合筛选、排序、分页和压缩参数，同时新增 `framing_output_format`（`EventStream`、`JSONEachPacketBase64`、`JSONEachPacketString`）用于单流复用响应数据包。
- SQL 与会话管理新增管道运算符（`|>`，支持省略 `SELECT`）、AST JSON 序列化函数 `parseQueryToJSON`／`formatQueryFromJSON` 与实验性 `clickhouse_json` 方言、`default_session_user`（支持按协议端点覆盖）、`CREATE/ALTER USER ... VALID FOR`、`run_query_in_background` 后台查询、`system.user_query_log`、`create_union_system_log_tables` 自动聚合日志表，以及在挂载／卸载表窗口期间可诊断服务器的 introspection 原生 TCP 端口（`shutdown_wait_unfinished` 默认提升至 120 秒）。
- 本地 `CREATE MATERIALIZED VIEW ... POPULATE` 默认实现原子快照填充（`materialized_views_populate_atomically = 1`），并支持与 `TO` 子句组合回填；Keeper 新增基于自定义 LSM 树的磁盘／S3 存储模式（`use_lsmt_storage`）与 HTTP Cluster Raft 拓扑视图，并补充模拟 ZooKeeper 选举指标。
- 数据湖与外部集成新增 `BigQuery` 表引擎／表函数、可写入的 S3 Tables 目录、Snowflake Horizon 目录读写、`Puffin` 格式、`ORC` `uniontype`（映射为 `Variant`）、`HiveText` 输出、`HDFS` `_etag` 虚拟列、`PostgreSQL` 全套引擎／字典的 TLS/SSL 支持、`NATS` 内联凭据及 `always_fetch_mutated_part` 副本拉取设置。
- 窗口函数支持 SQL:2011 `GROUPS` 帧；新增基于排序的双不等式连接算法 `IEJoin`、数组整数索引下标 `arr[indexes]`、`notHas`、`gini`、`mergedJSONPatch`、`MultiPoint`、`QBit` 元素索引与切片、`mergeTreeCodecBlockCounts`，以及 `ALTER TABLE ... MODIFY PROJECTION` 免重建改设置和细粒度 `RESTORE` 设置（`restore_table_data`／`restore_access_entities`／`restore_functions`）。
- 文本索引与分词新增 `chinese`（jieba 算法）、`japanese`（MeCab）、`icu` 和 `splitByRegexp` 四种分词器；新增 LLM 函数 `aiSimilarity`、`aiRedact`、`aiFilter`；支持动画 `PNG`、Prometheus 常量 `<labels>`、Web SQL UI（`/play`）服务端排序／过滤／分页，以及 `chdig` v26.8.1。
- 实验性能力涵盖基于代价的 Cascades 分布式优化器（`enable_cascades_optimizer`）、按块自适应编解码器选择（`enable_adaptive_codec_selection`）、`clickhouse` `wasm64` WebAssembly 构建、`parallel_replicas_plan_based` 与 `make_distributed_plan` 多项扩展、流式查询 watermark、`StorageKafka2` 分区到分片亲和性，以及多项 PromQL 与 `TimeSeries` 增强。

## Performance

- 新增默认启用的自适应并行聚合（`enable_adaptive_aggregator`）、单层聚合并行最终合并（`enable_parallel_single_level_merge`）、`GROUP BY ... ORDER BY ... LIMIT` 有界堆剪枝（`enable_group_by_top_k_optimization`）、紧凑单 `String` 键哈希表（`enable_packed_string_keys_in_aggregation`），以及无聚合函数时基于 `HashSet` 的路径（最高提速 1.8 倍）与无键聚合消除多余流扩散。
- 新增 `parallel_full_sorting_merge` 并发排序合并连接（基准测试较 `parallel_hash` 快约 2.4 倍、内存少约 3.3 倍）、恒假 `JOIN ON` 短路、连接运行时过滤器探测行数阈值，以及按分区独立数据流执行 `DISTINCT` 和窗口函数以跳过重散列；前缀已排序 `DISTINCT` 最高提速 2.4 倍。
- `Parquet` V3 读取器支持字典页行组过滤、`ORDER BY ... LIMIT` 对象存储惰性物化（测试场景 I/O 降低数十倍）及 GeoParquet 行组／页面级空间剪枝；`INSERT` 在表小于 25 GiB 时默认物化列统计信息以改善 JOIN 顺序规划；`length`／`empty` 等降体积函数下推到排序和过滤之前。
- `MergeTree` 支持跨数据片段共享由 schema 推导的元数据、新增 `jemalloc_merge_tree_arenas` 降低多核合并锁竞争、默认启用 `read_in_order_use_virtual_row` 降低大量数据片段有序读取的内存占用、Packed 数据片段改为流式提交，并降低快照提交默认线程池规模以缓解 CFS 限流。
- 为 `system.metric_log` 新增 128 桶 Map 模式；Keeper 采用共享锁／无锁追赶与并发变更日志启动读取；x86_64 向量化短偏移 ZSTD 解压、`groupUniqArray` 采用 CRC32 哈希（最高提速 3 倍），并支持 `nullIf` 谓词主键／跳数索引剪枝与聚簇列 `IN` 复用上一行结果。

## Bugfix / Security

- 安全与边界加固：修复 `SHOW CREATE`、`system.query_log`、服务器日志和 `EXPLAIN` 中泄露 S3、备份及 `encrypt`／`decrypt`／HMAC 凭据的问题；收紧 `user_files` 路径校验与本地对象访问限制；`URL` 数据库改为先鉴权再探测本地文件；修复禁用分析器时参数化视图忽略 `SQL SECURITY` 的问题；修复 `SYSTEM STOP/START CLEANUP` 等集群命令权限检查；禁止 `GRANT role TO role` 自引用；修复 TLS 握手对端证书内存泄漏；并默认限制实验性 AI 函数的不安全 HTTP 端点与单查询出站调用次数。
- 持久化与内存安全：合并或物化数据片段时对文本索引文件执行 `fsync`，`fsync_part_directory` 同步持久化父目录，防止断电损坏；修复 `String`（`with_size_stream`）与 `JSON`（`map`）读取越界风险、ZooKeeper 超大请求 `int32` 长度溢出、损坏 `set` 跳数索引粒度越界，以及 `MergeTree` 并发 `RENAME COLUMN`／`DROP TABLE` 与轻量级 `UPDATE` 导致的数据丢失或中止。
- 数据湖与格式兼容：修复 ClickHouse 写入 `Iceberg` 的 `Avro`／`ORC`／`Parquet` 数据文件缺少字段 ID 或类型注解导致 Spark／PyIceberg 无法读取的问题；修复无 `refs` 或无 `sequence_number` 清单的 Iceberg 兼容性、畸形 `Protobuf`／`ORC` 崩溃、`ArrowFlight` 登录导致 `system.session_log` 不可读，以及恢复 `{_partition_id}` 默认 `wildcard` 分区策略兼容。
- 引擎、连接器与构建修复：修复大量聚合、JOIN、窗口函数、跳数索引、数据类型转换、SQLite／PostgreSQL 谓词下推字面量转义、Keeper、Kafka／RabbitMQ／NATS 与 macOS/aarch64 协程栈回溯崩溃问题；修复非 CI 本地源码构建因 `SANITIZE` 变量判断失误导致所有内置 Rust 组件以 `opt-level = 0` 编译的构建缺陷。
