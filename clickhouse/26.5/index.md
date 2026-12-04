---
title: ClickHouse 26.5 更新总结
description: ClickHouse 26.5 的中文更新总结、原始 Changelog、简体中文翻译与 Release 演示。
---

<ReleaseCard
  software="ClickHouse"
  version="26.5"
  date="2026-05-21"
  repository-url="https://github.com/ClickHouse/ClickHouse"
  docs-url="https://clickhouse.com/docs/"
  release-url="https://clickhouse.com/docs/resources/changelogs/oss/2026"
  accent="#5B8C3A"
  presentation-url="https://presentations.clickhouse.com/2026-release-26.5/"
  presentation-zh-url="./presentation.zh/"
/>

## 概览

ClickHouse 26.5 是春季 OSS 月度常规版本，官方 Changelog 收录 10 项向后不兼容变更、31 项新功能、7 项实验性功能、48 项性能改进、51 项通用改进与 224 项缺陷修复（发布会演示汇总为 38 项新功能、51 项性能优化与 224 项缺陷修复）。核心特性包括哈希连接自动按内存比例溢写（`max_bytes_ratio_before_external_join = 0.5` 默认启用）、`filesystem` 表函数、多路径 SQL/JSON 函数、子查询级查询缓存、高阶函数裸函数名、`CREATE OR REPLACE MATERIALIZED VIEW`、`SYSTEM PAUSE VIEW`、`/processors-profile` 流水线热力图，以及实验性的 `/webterminal` 浏览器终端、`Kafka2` 直接 `SELECT`、Iceberg 地理类型与 Paimon 增量读取。

安全与稳定性方面，本版本修复了 PostgreSQL／Cassandra／XDBC 字典源 SQL 注入漏洞、多处表函数与日志中的凭据泄漏、预认证 HTTP／TCP 握手资源耗尽风险，以及 26.x 中 JIT `Decimal` 条件表达式返回缩小 `10^scale` 倍、分布式异步插入恢复丢数等高危正确性问题。升级前应重点排查默认切换为 `best_effort` 的日期时间解析、动态磁盘默认禁用 `from_env`/`from_zk`/`include`、HTTP 请求头默认上限大幅收紧、原生 Parquet 读取器强制切换、临时表解析优先级变化、`kql` 表函数移除以及 `RANK`/`DENSE_RANK` 参数校验收紧对现有业务的影响。

## Breaking Change

- `date_time_input_format` 与 `cast_string_to_date_time_mode` 默认值由 `basic` 改为 `best_effort`；此前无法解析的非基础日期时间字符串（如 `2024 April 4`）现在可能默认解析成功。依赖旧严格解析报错逻辑的查询须显式设为 `basic` 或配置 `compatibility`。
- 动态磁盘新增 `dynamic_disk_allow_from_env`、`dynamic_disk_allow_from_zk` 和 `dynamic_disk_allow_include` 设置，默认禁止在动态磁盘配置中使用 `from_env`、`from_zk` 与 `include`；依赖这些特性的配置须在升级前显式启用对应设置。
- 彻底移除过时的基于 Arrow 的 Parquet 读取器与写入器，所有 Parquet 读写强制使用原生实现。
- 收紧预认证阶段 HTTP 请求头默认限制：`http_max_fields` 从 1,000,000 降至 1,000，`http_max_field_name_size` 从 128 KB 降至 4 KB，并新增 `http_max_request_header_size` 与 `http_headers_read_timeout`；依赖旧高上限的客户端须在服务端显式恢复配置。
- 移除 `kql` 表函数，须改用 `SET dialect = 'kusto'` 执行 KQL 查询。
- 窗口函数 `RANK` 与 `DENSE_RANK` 按 SQL 标准不再接受参数，传入参数（如 `RANK(x) OVER (...)`）改为抛出 `NUMBER_OF_ARGUMENTS_DOESNT_MATCH`；可通过 `allow_rank_dense_rank_arguments = 1` 恢复旧宽松行为。
- 禁止将 `Tuple` 元素命名为 `null`，以避免与 `Nullable` 的 `.null` 子列冲突；`CAST` 转为未显式指定时区的 `DateTime`/`DateTime64` 时，现在会保留源 `DateTime`/`DateTime64` 的显式时区（与 `toDateTime`/`toDateTime64` 行为一致）。
- 未指定数据库时，`SHOW CREATE TABLE t` 与 `CHECK TABLE t` 现改为优先匹配同名临时表（与 `DESCRIBE TABLE` 保持一致），并新增 `DESCRIBE TEMPORARY TABLE` 语法；对临时表执行不带 `TEMPORARY` 的 `DETACH TABLE` 改为抛出 `SYNTAX_ERROR`，须改用 `DROP [TEMPORARY] TABLE`。
- `system.metric_log` 新增 `histograms` 嵌套列记录所有直方图指标（由 `system_metric_log_show_zero_values_in_histograms` 控制零值输出），同时弃用 `system.histogram_metric_log` 表。
- 其他值得注意的行为变化：外层查询的 `use_query_cache` 不再自动传播至子查询，需通过 `query_cache_for_subqueries = true` 或子查询级设置开启；`input_format_column_name_matching_mode` 默认由 `match_case` 改为 `auto`（大小写不敏感回退）；`DEFAULT`/`ALIAS`/`MATERIALIZED` 列定义现在会在 DDL 阶段拒绝任意嵌套深度的子查询；`toUUID` 及 UUID 转换与解析格式不再容忍含非十六进制字符的伪造字符串。

## New Feature

- 新增 `max_bytes_ratio_before_external_join` 并默认设为 `0.5`，在配置了内存限制时，哈希连接右表超过可用内存一半会自动溢写并切换为 `grace_hash` 连接；与绝对阈值 `max_bytes_before_external_join` 联用时取较小值。
- 新增 `filesystem` 表函数，可将目录结构与文件内容作为表以 SQL 查询；`file` 表函数支持传入 `Array(String)` 路径列表，`url` 表函数／`URL` 表引擎新增 `url_base` 相对路径解析设置。
- 新增 SQL 词法／语法分析与文本函数：`tokenizeQuery`、`highlightQuery`、`regexpPosition`（及 PostgreSQL 别名 `regexpInstr`/`regexp_instr`）、`isPrime`、`isProbablePrime`、`prettyPrintJSON`；`bech32Encode`/`bech32Decode` 扩展非 SegWit 编码模式；高阶函数支持直接传入裸函数名（如 `arrayMap(negate, [1, 2, 3])`）；`LIMIT BY` 支持负值与负偏移从分组末尾取行。
- `JSON_VALUE`、`JSON_EXISTS`、`JSON_QUERY` 支持一次传入多条 JSONPath（`Tuple`/`Array`）；新增 PostgreSQL／SQL 标准兼容别名 `STRING_AGG`、`STDDEV`、`array_to_string`、`unnest`；`Alias` 表引擎脱离实验性阶段正式可用；`AvroConfluent` 格式新增输出写入能力并自动注册 Schema Registry。
- 新增 `CREATE OR REPLACE MATERIALIZED VIEW` 原子替换与 `SYSTEM PAUSE VIEW`（等待当前刷新完成后暂停后续刷新）；Kafka 引擎新增 `kafka_autodetect_client_rack` 与 `kafka_map_virtual_columns_on_write`（将 `_key`/`_timestamp`/`_headers.*` 映射为消息元数据）；支持在子查询级别独立启用查询缓存。
- 可观测性与工具增强：新增 `system.zookeeper_watches`、`system.predicate_statistics_log`、`/processors-profile` 查询流水线热力图页面、`system.blob_storage_log` 的 `Read` 事件、`Shards` Profile Event、S3 GET 直方图指标；Web UI（`play.html`）新增语法高亮并停止预填 `default` 用户名；`clickhouse-client` 进度条显示磁盘临时数据用量并支持 `clear`/`/clear`。
- 实验性能力与数据湖：新增 `/webterminal` 浏览器交互式终端（`allow_experimental_webterminal`）、`Kafka2` 直接 `SELECT` 与 `kafka_commit_on_select`、ArrowFlight SQL 预处理语句、`Iceberg` 地理类型（`geometry`/`geography`）与写入 field id，以及由 Keeper 跟踪快照进度的 `Paimon`/`PaimonS3`/`PaimonAzure`/`PaimonHDFS`/`PaimonLocal` 增量读取引擎（`allow_experimental_paimon_storage_engine`）。

## Performance

- `ORDER BY ... LIMIT n` 查询支持在排序键仅引用保留侧时将 Top-K 下推穿过 `LEFT`/`RIGHT` JOIN（`query_plan_top_k_through_join` 默认启用）；默认启用 `use_top_k_dynamic_filtering` 与 `use_skip_indexes_for_top_k`（默认限于定长排序列以避免变长列回退）。
- 针对无 `HAVING`/`ORDER BY`/窗口函数的 `GROUP BY k LIMIT n` 查询，新增 `OptimizeTrivialGroupByLimitPass`（`optimize_trivial_group_by_limit_query` 默认启用），收集到 `n + offset` 个不同键后即提前停止分组；`prealloc_serialized` 聚合与哈希连接探测引入哈希预计算与软件预取（`enable_software_prefetch_in_join`）。
- 大型 `Merge` 表查询显著降低计划开销；限制 `UNION ALL` 并发活跃流数量降低峰值内存；新增 `max_threads_min_free_memory_per_thread` 与 `max_insert_threads_min_free_memory_per_thread` 按可用内存自动降并发，并降低 `< 4 GiB` 低内存环境的内存占用；长生命周期 `MergeTree` 元数据路由至独立 jemalloc arena 减少碎片，启用 `jemalloc` oversize-arena 降低缺页。
- 用户态页缓存冷读对象存储时合并连续缓存未命中为单次 HTTP 请求；本地 `file`/`File` 引擎复用 Parquet 页脚元数据缓存；`Iceberg` 支持查询条件缓存并优化大型 JSON 元数据转义处理；启用 `fsync_after_insert` 时并行刷盘（ClickBench `hits` 加载提速约 22%）；远端磁盘删除数据片段的并行阈值降至 `16`（`concurrent_part_removal_threshold_for_remote_disk`）。
- 索引与列路径优化：为 `_part_offset` 与 `_block_number` 虚拟列（含投影）增加粒度级隐式 min-max 索引；支持 `coalesce`/`ifNull` 谓词重写用于主键与跳数索引裁剪；文本索引支持 `hasAny`/`hasAll`；通过简单 `ALIAS` 列与嵌套 `JSON` 数组路径访问子列走按子列读取路径；新增 `defer_partition_pruning_after_final` 供事件日志场景选择性恢复 `FINAL` 分区裁剪。
- 底层计算加速：在 macOS 上启用 LLVM JIT 编译；新增 AVX2/AVX512 数据并行 `MD5` 实现；在 AArch64 上用 NEON 向量化 `find_first_symbols`/`splitInto`（TSV 解析提速约 2 倍、URL 函数与 `splitByChar` 提速约 1.3 倍）；去除 `Settings` 字段虚表使复制体积缩减约 28 倍，`MemoryTracker` 布局优化提速约 25%。

## Bugfix / Security

- **安全与权限加固**：修复 PostgreSQL、Cassandra 与 XDBC 字典源中字符串键单引号转义错误（原用 `\'` 而非 SQL 标准 `''`）导致的 **SQL 注入漏洞**；修复 `paimonCluster`/`paimonS3Cluster`/`paimonAzureCluster`/`deltaLakeS3` 在 `query_log` 中的凭据泄漏、隐藏 `HMAC` 函数密钥并修复日志嵌套凭据脱敏；为 `CREATE DATABASE` 源引擎补齐数据源权限检查；修复 `MergeTreeSettings` 别名绕过设置约束与 `DROP ROLE`/`USER`/`SETTINGS PROFILE`/`ROW POLICY`/`QUOTA` 后磁盘 `.sql` 残留悬空 UUID 导致重启报错 `ACCESS_ENTITY_NOT_FOUND` 的问题。
- **预认证与输入防护**：收紧 HTTP 请求头默认上限并将预认证 TCP Hello 字符串上限设为 64 KB、新增 `handshake_timeout_milliseconds` 防范未认证连接耗尽资源；限制 `CustomSeparated` 单行最多 1,000,000 字段与 `timeSeries*ToGrid` 最多 1,600 万桶；转义 `clickhouse install` 与 `clickhouse git-import` 中的 Shell 参数；更新 distroless Docker 基础镜像以修复 `libssl3t64` 中的 OpenSSL CVE，同时升级 `libarchive` 3.8.7、`mongo-c-driver` 2.3.0 与 `librdkafka` 2.14.1。
- **高危数据正确性与静默丢数修复**：修复 26.x 中 JIT 编译 `if`/`multiIf` 返回 `Decimal` 结果时静默缩小 `10^scale` 倍的严重回退；修复 `Distributed` 异步插入异常关机恢复时单个损坏 `.bin` 文件导致整批完好数据丢失的问题；修复对物化视图源表执行 `EXCHANGE TABLES` 或 `CREATE OR REPLACE TABLE` 后物化视图停止触发导致的静默丢数；修复 `INTO OUTFILE ... TRUNCATE` 未使用临时文件原子重命名导致失败时破坏原文件，以及读取 S3 tar 归档异构 Parquet 文件时元数据缓存错用导致静默丢数的问题。
- **查询与数据湖正确性修复**：修复 `WHERE p AND <LowCardinality(Nullable(int)) constant>` 误裁剪全部数据片段、`BFloat16` 与字符串字面量比较返回零行、按分区键非单射函数 `GROUP BY` 产生重复分组、`UNION ALL` 内含 `SELECT DISTINCT` 的 CTE 误删列、同查询多次引用参数化视图丢条件、`hilbertEncode`/`mortonEncode` 非常量掩码、稀疏序列化丢失 `-0.0` 符号、`JSONExtract` 提取至 `Variant` 截断小数，以及 Iceberg REST 目录（OneLake/BigLake 等）分页截断 `SHOW TABLES`/`system.tables` 列表的问题。
- **内存安全与崩溃修复**：修复 Rust CXX 桥接堆缓冲区溢出、聚合状态乘整数时的堆释放后使用（UAF）、`StorageKafka2` 与 `AvroConfluentRowInputFormat` 释放后使用、`quantileTiming` 反序列化越界写、`arrayFill`/`arrayReverseFill` 与 `ALP` 编解码器越界读、带 `is_deleted` 的 `ReplacingMergeTree` 惰性 `FINAL` 空指针崩溃、`filesystem` 表函数忽略内存限制触发 OOM，以及 `Kafka` `DROP TABLE`、`DETACH DATABASE ... SYNC` 和 `ParallelFormattingOutputFormat` 死锁挂起等问题。
