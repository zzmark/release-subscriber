# Metabase 66.3

[官方更新日志](https://www.metabase.com/changelog/66#metabase-663)

## 升级 | 66.3

### Metabase 开源版 | 66.3

- Docker 镜像：[`metabase/metabase:v0.66.3.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.66.3.x/metabase.jar)

### Metabase 商业版 | 66.3

- Docker 镜像：[`metabase/metabase-enterprise:v1.66.3.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.66.3.x/metabase.jar)

## 改进 | 66.3

### AI

- Metabot 在 SQL 编辑器之外不再单独花费一步加载 `read-resource` 技能，同时 `read_resource` 的工具说明现已包含读取提示。 [#89623](https://github.com/metabase/metabase/pull/89623)
- Metabot 工具返回结果不再在每次调用时重复相同的使用说明，从而减少长对话中的 Token 消耗。 [#90264](https://github.com/metabase/metabase/pull/90264)
- Metabot 在执行普通分组（group-by）前不再读取字段的示例值，从而节省一次 LLM 调用；执行筛选前仍会读取示例值。 [#89630](https://github.com/metabase/metabase/pull/89630)
- Metabot 在每次 LLM 调用时发送更精简的工具定义，降低 Token 用量与成本。 [#89486](https://github.com/metabase/metabase/pull/89486)

### 其他

- 数据测试页面在加载下一项时不再残留显示上一项转换或测试的内容。 [#90317](https://github.com/metabase/metabase/pull/90317)

## 错误修复 | 66.3

### 数据库

- 修复编辑基础（隐式）模型数据操作（Action）会破坏其所在集合的序列化导出与 Git 同步的问题。 [#90778](https://github.com/metabase/metabase/issues/90778)

### 查询

- 修复在已连接表上取消选择或选择展开的 JSON 列不生效的问题。 [#90629](https://github.com/metabase/metabase/issues/90629)
