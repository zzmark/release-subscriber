# Metabase 61.2

[官方更新日志](https://www.metabase.com/changelog/61#metabase-612)

## 升级 | 61.2

### Metabase 开源版 | 61.2

- Docker 镜像： [`metabase/metabase:v0.61.2.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.61.2.x/metabase.jar)

### Metabase 商业版 | 61.2

- Docker 镜像： [`metabase/metabase-enterprise:v1.61.2.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.61.2.x/metabase.jar)

## 改进 | 61.2

**Metabot**

- 即使尚未配置 Metabot，也显示聊天界面并提示用户配置 ([#72298](https://github.com/metabase/metabase/issues/72298))
- 在 Metabot 聊天的数据源控件中显示模型的正确路径 ([#74185](https://github.com/metabase/metabase/issues/74185))
- AI 聊天概览页查询区域的按钮保持原有大小 ([#74159](https://github.com/metabase/metabase/issues/74159))

**其他**

- 在 Cloud Starter 中隐藏空的使用情况跟踪区域 ([#74262](https://github.com/metabase/metabase/issues/74262))
- 改进问题和仪表板侧边面板中使用情况分析的升级提示 ([#73933](https://github.com/metabase/metabase/issues/73933))

## 错误修复 | 61.2

**管理**

- 修复无法在界面中使用 SQL 问题配置沙箱的问题 ([#74290](https://github.com/metabase/metabase/issues/74290))
- 修复点击“Install in Cursor”只会切换开关而无法启动安装的问题 ([#74258](https://github.com/metabase/metabase/issues/74258))

**嵌入**

- 修复笔记本编辑器中的保存按钮错误左对齐的问题 ([#73835](https://github.com/metabase/metabase/issues/73835))
