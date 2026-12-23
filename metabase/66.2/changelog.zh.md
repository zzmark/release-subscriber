# Metabase 66.2

[官方更新日志](https://www.metabase.com/changelog/66#metabase-662)

## 升级 | 66.2

### Metabase 开源版 | 66.2

- Docker 镜像：[`metabase/metabase:v0.66.2.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.66.2.x/metabase.jar)

### Metabase 商业版 | 66.2

- Docker 镜像：[`metabase/metabase-enterprise:v1.66.2.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.66.2.x/metabase.jar)

## 改进 | 66.2

### 管理

- 修复当前版本不在受影响范围内时，安全中心仍将安全公告标记为影响当前实例的问题。 [#88719](https://github.com/metabase/metabase/issues/88719)
- 转换界面现改用后端权限标志，使标签页、新建菜单、作业、标签、Python 库和表元数据链接均按实际可执行权限显示。 [#89710](https://github.com/metabase/metabase/pull/89710)
- 新增仅限管理员使用的 API 端点，支持将查询转换为外部（序列化）形式及反向转换，供数据应用使用。 [#90136](https://github.com/metabase/metabase/pull/90136)
- 未指定创建者的序列化实体现默认归属为执行导入的用户，且导入操作不再更改已有记录的创建者。 [#90386](https://github.com/metabase/metabase/pull/90386)
- 序列化导入现拒绝非有效 NanoID 的实体 ID，并新增无需加载即可检查导出归档的校验（lint）API。 [#90122](https://github.com/metabase/metabase/pull/90122)
- 新增 `admin-write-public-read` 设置可见性级别，并更早拒绝已禁用的密码登录。 [#89661](https://github.com/metabase/metabase/pull/89661)

### 嵌入

- 当 CommonJS 依赖引入 React 时，数据应用在加载时不再崩溃。 [#90254](https://github.com/metabase/metabase/pull/90254)

### 查询

- 新增仅限管理员使用的 API 端点，支持将查询转换为外部（序列化）形式及反向转换，供数据应用使用。 [#90136](https://github.com/metabase/metabase/pull/90136)
- 当自动命名的公式所引用的自定义列或公式被重命名或编辑时，该公式现会同步重命名。 [#89619](https://github.com/metabase/metabase/pull/89619)

### 文档

- 保留文档在保存后的撤销操作历史。 [#90563](https://github.com/metabase/metabase/pull/90563)

### 内容组织

- 指标维度列表改在读取时计算，仅在用户编辑后才存入单列；导出包含 `curated_dimensions`，且导入会忽略 `card_schema`。 [#90417](https://github.com/metabase/metabase/pull/90417)
- [1/2] 保持始终同步命名空间（always-synced namespaces）的根集合为只读状态。 [#89867](https://github.com/metabase/metabase/pull/89867)

### 其他

- 仅按 v65 的原有范围继续同步 Library 与转换。 [#90453](https://github.com/metabase/metabase/pull/90453)
- 在 Data Studio 中展示测试夹具（test fixtures）。 [#89558](https://github.com/metabase/metabase/pull/89558)
- 将数据测试与测试夹具（test fixtures）纳入依赖关系图。 [#89579](https://github.com/metabase/metabase/pull/89579)
- 使用具备键盘无障碍能力的 UI 库（如 shadcn/ui 的选择框、菜单和对话框）时，数据应用不再崩溃。 [#90198](https://github.com/metabase/metabase/pull/90198)

## 错误修复 | 66.2

### 管理

- 修复含字母数字片段的环境变量被错误转换，导致显示为未设置或读取错误值的问题。 [#83713](https://github.com/metabase/metabase/issues/83713)

### 数据库

- 远程同步：修复首次通过拉取创建的字段缺少 `has_field_values`，导致其筛选器卡死在搜索框模式（且在表已发布时无法在只读实例上修复）的问题。 [#89711](https://github.com/metabase/metabase/issues/89711)
- 修复 CVE-2026-114456：将 Snowflake JDBC thin 驱动升级至 4.4.1。 [#90112](https://github.com/metabase/metabase/pull/90112)

### 性能优化

- 修复查询执行日志导出将整月数据加载到内存导致 Pod 发生 OOM 被终止的问题。 [#90006](https://github.com/metabase/metabase/pull/90006)
