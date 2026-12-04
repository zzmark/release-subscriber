# Metabase 64.3

[官方更新日志](https://www.metabase.com/changelog/64#metabase-643)

## 升级 | 64.3

### Metabase 开源版 | 64.3

- Docker 镜像：[`metabase/metabase:v0.64.3.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.64.3.x/metabase.jar)

### Metabase 商业版 | 64.3

- Docker 镜像：[`metabase/metabase-enterprise:v1.64.3.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.64.3.x/metabase.jar)

## 改进 | 64.3

### 管理

- 当前 Metabase 版本已停止支持或即将停止支持时，“更新”设置页和安全中心会显示生命周期提示。 [#83276](https://github.com/metabase/metabase/pull/83276)
- MCP OAuth 令牌不再能访问 REST 端点（包括 Agent 的 read-resource 端点）；MCP 字段目录改用内容读取权限范围。 [#84248](https://github.com/metabase/metabase/pull/84248)
- 序列化导入不再信任归档中的示例数据库标记，并拒绝在托管实例上导入 SQLite 数据库。 [#83791](https://github.com/metabase/metabase/pull/83791)

### 数据库

- 添加或测试 SQLite 数据库时，会根据配置的可读路径验证数据库文件路径。 [#83497](https://github.com/metabase/metabase/pull/83497)

### 性能优化

- 透视表最多支持 4096 种分组组合，防止含大量分组的查询过度占用内存。 [#83882](https://github.com/metabase/metabase/pull/83882)

### AI

- Metabot 和 MCP 搜索提高 Library 内容权重，将指标、度量、分群和最终层表排在模型之前，并返回度量和分群。 [#82337](https://github.com/metabase/metabase/pull/82337)
- Anthropic 和 OpenRouter 的 AI 模型选择器不再提供 Claude Opus 4.1。 [#83949](https://github.com/metabase/metabase/pull/83949)

### 查询

- 查询错误响应不再包含已编译 SQL 等内部异常数据，日志可记录经筛选的安全上下文。 [#84585](https://github.com/metabase/metabase/pull/84585)

### 可视化

- 在表视图中保留数据库值内的换行。 [#6178](https://github.com/metabase/metabase/issues/6178)

## 错误修复 | 64.3

### 管理

- 修复请求被拒绝时 API 错误响应泄露私有卡片查询定义等内部数据的问题。 [#83774](https://github.com/metabase/metabase/pull/83774)
- 修复权限 API 允许给同一数据库上已配置沙箱的组授予原生查询权限的问题，沙箱用户不再能运行原生 SQL。 [#84315](https://github.com/metabase/metabase/pull/84315)
- 修复对路由至目标数据库的用户，搜索仍显示路由数据库中已索引实体值的问题。 [#82702](https://github.com/metabase/metabase/pull/82702)
- 修复孤立的 login_history.session_id 外键（fk_login_history_session_id）导致云迁移失败的问题。 [#83914](https://github.com/metabase/metabase/pull/83914)
- 修复 Entra ID 的 OIDC 配置因 AADSTS1002012 错误而失败的问题。 [#82685](https://github.com/metabase/metabase/issues/82685)
- 修复高级功能令牌检查失败时无法正确识别沙箱用户和身份模拟用户的问题，避免他们查看完整用户目录或上传 CSV。 [#83788](https://github.com/metabase/metabase/pull/83788)
- 修复无原生查询权限用户的查询响应仍包含已编译 SQL（native_form）的问题。 [#83807](https://github.com/metabase/metabase/pull/83807)
- 修复编辑数据沙箱所用的已保存问题会重写组的行级安全策略、导致非管理员（包括沙箱用户）可移除自身行过滤条件的问题。 [#84195](https://github.com/metabase/metabase/pull/84195)
- 修复向已获授权的特定 Schema 上传 CSV 后，用户失去后续上传权限的问题。 [#70292](https://github.com/metabase/metabase/issues/70292)

### 性能优化

- 修复聚合使用含字面量 else 值的 if()/case() 时，透视表报错“Don’t know how to create ISeq from: java.lang.Integer”的问题。 [#84452](https://github.com/metabase/metabase/issues/84452)

### AI

- Metabot：修复 `construct_notebook_query` 拒绝对分组连接列的引用（`:lib/uuid` 缺少必需键）后返回空白响应并停止的问题。 [#83294](https://github.com/metabase/metabase/issues/83294)
- 修复写入和邮件工具未按 SafetyCard 审查要求标记为具有破坏性且影响外部系统（open-world）的问题。 [#84324](https://github.com/metabase/metabase/issues/84324)
- MCP v2：修复可选权限范围改为 opt-in 后首次同意授权未提供全部范围选项的问题。 [#83210](https://github.com/metabase/metabase/issues/83210)

### 查询

- 修复在仪表板筛选器中选用自定义列、同时取消选择基础表的部分字段时生成无效查询（[SQLITE_ERROR] SQL error or missing database (no such column: __mb_source.Column Name)）的问题。 [#83820](https://github.com/metabase/metabase/issues/83820)
- 修复汇总列被自动重命名导致表视图出现空单元格的问题。 [#83416](https://github.com/metabase/metabase/issues/83416)
- 修复查询构建器用户可通过手写 MBQL 读取隐藏列的问题，现在会拒绝引用“不包含”（Do not include，敏感）列的查询。 [#83593](https://github.com/metabase/metabase/pull/83593)

### 仪表板

- 修复从 64 开始小尺寸数字卡片的标题被隐藏且无法保持显示的问题。 [#84334](https://github.com/metabase/metabase/issues/84334)
- 修复包含多个趋势的趋势卡片在仪表板上始终只显示一个趋势、增大卡片高度也无效的问题。 [#84105](https://github.com/metabase/metabase/issues/84105)
- 修复在 v64 之前创建的订阅无法使用“立即发送”选项的问题。 [#84377](https://github.com/metabase/metabase/issues/84377)
- v64：修复连接仪表板筛选器后指标卡片显示为单行表格的问题。 [#84409](https://github.com/metabase/metabase/issues/84409)

### 可视化

- 修复序列化导入集合会导致已启用的自定义可视化失效的问题。 [#83808](https://github.com/metabase/metabase/issues/83808)
