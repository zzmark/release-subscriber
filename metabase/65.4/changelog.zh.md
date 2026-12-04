# Metabase 65.4

来源：[官网 Changelog](https://www.metabase.com/changelog/65#metabase-654)

## 升级 | 65.4

### Metabase 开源版 | 65.4

- Docker 镜像： [`metabase/metabase:v0.65.4.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.65.4.x/metabase.jar)

### Metabase 商业版 | 65.4

- Docker 镜像： [`metabase/metabase-enterprise:v1.65.4.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.65.4.x/metabase.jar)

## 改进 | 65.4

### 管理

- 改进管理员配置远程同步的流程和 Data Studio 的远程同步对话框。 [#86397](https://github.com/metabase/metabase/pull/86397)
- 改进管理员配置远程同步的流程和 Data Studio 的远程同步对话框。 [#86397](https://github.com/metabase/metabase/pull/86397)
- 导入以其他语言导出的 Library 集合时，不再出现“Cannot update properties on a semantic layer collection”错误。 [#86276](https://github.com/metabase/metabase/pull/86276)

### 嵌入

- 对新添加的数据库，为“所有租户用户”组授予最低访问权限 [#86277](https://github.com/metabase/metabase/pull/86277)
- 添加数据应用创建指南和仓库链接 [#86082](https://github.com/metabase/metabase/pull/86082)

### AI

- Metabot 现在会及时显示回答，无需等待数分钟。快捷键会运行最新的回调，按 `r` 可取消正在执行的查询。 [#86703](https://github.com/metabase/metabase/pull/86703)

### 查询

- 仅当有且只有一个已启用的数据库时才自动选择它 [#86171](https://github.com/metabase/metabase/pull/86171)

### 可视化

- 数字卡片和趋势卡片会截断放不下的值，仪表板卡片在鼠标悬停时保持原有阴影。 [#84599](https://github.com/metabase/metabase/pull/84599)

### 内容组织

- 从 Library 中移除仪表板 [#86523](https://github.com/metabase/metabase/pull/86523)

### 界面调整

- 依赖关系图面板中的转换不再显示空的“0 个字段”区域。 [#86219](https://github.com/metabase/metabase/pull/86219)

### 其他

- 安全中心：支持在安全公告中指定补丁版本 [#86349](https://github.com/metabase/metabase/pull/86349)

## 错误修复 | 65.4

### 管理

- 修复 `security-advisory-match` 审计事件不包含任何信息的问题 [#86303](https://github.com/metabase/metabase/issues/86303)
- 修复带 URL 扫描功能的邮件安全服务意外取消用户 Metabase 邮件订阅、提醒和通知的问题 [#83690](https://github.com/metabase/metabase/issues/83690)
- 修复连接受 SQL 沙箱限制且含有同名字段的表时失败的问题 [#74173](https://github.com/metabase/metabase/issues/74173)
- 修复先通过邮箱和密码登录、之后使用模块化嵌入或 SSO 的用户无法再重置密码的问题 [#86197](https://github.com/metabase/metabase/issues/86197)
- 修复根集合权限检查问题：现在在根集合中移动或创建卡片、文档或集合要求对根集合具有写入权限。 [#86225](https://github.com/metabase/metabase/pull/86225)
- 修复表元数据中设置的自定义列顺序在下次同步时被恢复为数据库顺序的问题 [#86100](https://github.com/metabase/metabase/issues/86100)

### 数据库

- 修复自 v64 起 Oracle 驱动配置拒绝逗号分隔主机（host1,host2）导致故障转移配置失效的问题 [#86190](https://github.com/metabase/metabase/issues/86190)

### AI

- 修复启用已验证内容限制后 Metabot 仍能使用原始表的问题 [#75242](https://github.com/metabase/metabase/issues/75242)

### 查询

- 修复在原生 SQL 问题中自动补全搜索作为数据源的卡片时前端崩溃的问题 [#86298](https://github.com/metabase/metabase/issues/86298)

### 仪表板

- 修复仪表板中字符串可视化被截断的问题 [#85061](https://github.com/metabase/metabase/issues/85061)
- 修复两个外键指向同一张表时联动筛选器值使用错误外键的问题 [#85225](https://github.com/metabase/metabase/issues/85225)
- 修复指标维度选择器遗漏模型计算布尔字段的 base-type 导致 HTTP 400（v1.64.3.4）的问题 [#85634](https://github.com/metabase/metabase/issues/85634)

### 文档

- 修复从仪表板链接到文档导致远程同步和序列化导入失败的问题 [#86232](https://github.com/metabase/metabase/issues/86232)

### 可视化

- 修复 v64 中启用“透视表”且结果多于三列的表格卡片被渲染为普通平面表格的问题 [#84401](https://github.com/metabase/metabase/issues/84401)

### 界面调整

- 修复 v65 中部分白标元素（品牌配色）与 v64 显示不一致的问题 [#84368](https://github.com/metabase/metabase/issues/84368)
