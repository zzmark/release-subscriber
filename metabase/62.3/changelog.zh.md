# Metabase 62.3

[官方更新日志](https://www.metabase.com/changelog/62#metabase-623)

## 升级 | 62.3

### Metabase 开源版 | 62.3

- Docker 镜像： [`metabase/metabase:v0.62.3.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.62.3.x/metabase.jar)

### Metabase 商业版 | 62.3

- Docker 镜像： [`metabase/metabase-enterprise:v1.62.3.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.62.3.x/metabase.jar)

## 改进 | 62.3

**AI**

- 修正 MCP Apps 可视化选择器中建议的可视化选项 ([#75876](https://github.com/metabase/metabase/issues/75876))
- 重命名管理设置中控制 MCP 内联图表的开关 ([#75859](https://github.com/metabase/metabase/issues/75859))
- 始终启用 SQL 防护技能以避免重复调用工具 ([#76176](https://github.com/metabase/metabase/issues/76176))
- 通过 MCP 创建内容时，遵循显式传入的 null collection_id ([#75727](https://github.com/metabase/metabase/issues/75727))

**其他**

- 新增搜索调试 API，解释某实体未出现在结果中的原因 ([#76233](https://github.com/metabase/metabase/issues/76233))
- 管理员通知按通知 ID 分组，而非按卡片 ID 分组 ([#75928](https://github.com/metabase/metabase/issues/75928))
- 修改转换功能升级推广页面上容易引起误解的文案 ([#74938](https://github.com/metabase/metabase/issues/74938))

## 错误修复 | 62.3

**管理**

- MySQL/PlanetScale：修复升级到 1.62 时将所有表标记为非活动状态导致图形界面问题失败的问题 ([#75929](https://github.com/metabase/metabase/issues/75929))
- 修复 62 版中无法正常创建和浏览租户子集合的问题 ([#75968](https://github.com/metabase/metabase/issues/75968))

**内容组织**

- 修复近期改动导致搜索结果排序质量下降的问题 ([#76174](https://github.com/metabase/metabase/issues/76174))
