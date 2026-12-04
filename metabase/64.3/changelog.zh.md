# Metabase 64.3

[官方更新日志](https://www.metabase.com/changelog/64#metabase-643)

## 升级 | 64.3

### Metabase 开源版 | 64.3

- Docker 镜像：[`metabase/metabase:v0.64.3.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.64.3.x/metabase.jar)

### Metabase 商业版 | 64.3

- Docker 镜像：[`metabase/metabase-enterprise:v1.64.3.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.64.3.x/metabase.jar)

## 功能增强 | 64.3

### 管理

- 当前 Metabase 版本已停止支持或即将停止支持时，“更新”设置页和安全中心会显示生命周期提示。 [#83276](https://github.com/metabase/metabase/pull/83276)
- MCP OAuth 令牌不再能访问 REST 端点（包括智能体的 read-resource 端点）；MCP 字段目录改用内容读取权限范围。 [#84248](https://github.com/metabase/metabase/pull/84248)
- 序列化导入不再信任归档中的示例数据库标记，并拒绝在托管实例上导入 SQLite 数据库。 [#83791](https://github.com/metabase/metabase/pull/83791)

### 数据库

- 添加或测试 SQLite 数据库时，会根据配置的可读路径验证数据库文件路径。 [#83497](https://github.com/metabase/metabase/pull/83497)

### 性能

- 透视表最多支持 4096 种分组组合，防止含大量分组的查询过度占用内存。 [#83882](https://github.com/metabase/metabase/pull/83882)

### AI

- Metabot 和 MCP 搜索提高资源库内容权重，将指标、度量、分段和最终层表排在模型之前，并返回度量和分段。 [#82337](https://github.com/metabase/metabase/pull/82337)
- Anthropic 和 OpenRouter 的 AI 模型选择器不再提供 Claude Opus 4.1。 [#83949](https://github.com/metabase/metabase/pull/83949)

### 查询

- 查询错误响应不再包含已编译 SQL 等内部异常数据，日志可记录经筛选的安全上下文。 [#84585](https://github.com/metabase/metabase/pull/84585)

### 可视化

- 在表视图中保留数据库值内的换行。 [#6178](https://github.com/metabase/metabase/issues/6178)

## 错误修复 | 64.3

### 管理

- 请求被拒绝时，API 错误响应不再泄露私有卡片的查询定义等内部数据。 [#83774](https://github.com/metabase/metabase/pull/83774)
- 权限 API 会拒绝给同一数据库上带沙箱的组授予原生查询权限，沙箱用户不再能运行原生 SQL。 [#84315](https://github.com/metabase/metabase/pull/84315)
- 对路由至目标数据库的用户，搜索不再显示路由数据库中的已索引实体值。 [#82702](https://github.com/metabase/metabase/pull/82702)
- 孤立的 login_history.session_id 外键（fk_login_history_session_id）导致云迁移失败。 [#83914](https://github.com/metabase/metabase/pull/83914)
- Entra ID 的 OIDC 配置因 AADSTS1002012 错误失败。 [#82685](https://github.com/metabase/metabase/issues/82685)
- 即使高级功能令牌检查失败，仍正确识别沙箱用户和身份模拟用户，避免他们查看完整用户目录或上传 CSV。 [#83788](https://github.com/metabase/metabase/pull/83788)
- 对无原生查询权限的用户，查询响应不再包含编译后的 SQL（native_form）。 [#83807](https://github.com/metabase/metabase/pull/83807)
- 编辑数据沙箱所用的已保存问题会重写组的行级安全策略，导致非管理员（包括沙箱用户）可移除自己的行过滤条件。 [#84195](https://github.com/metabase/metabase/pull/84195)
- 向已获授权的特定 schema 上传 CSV 后，用户失去后续上传权限。 [#70292](https://github.com/metabase/metabase/issues/70292)

### 性能

- 聚合使用含字面量 else 值的 if()/case() 时，透视表报错“Don’t know how to create ISeq from: java.lang.Integer”。 [#84452](https://github.com/metabase/metabase/issues/84452)

### AI

- 当 `construct_notebook_query` 拒绝对分组连接列的引用时（`:lib/uuid` 缺少必需键），Metabot 返回空白响应并停止。 [#83294](https://github.com/metabase/metabase/issues/83294)
- 提案：将写入和邮件工具标记为具有破坏性、能影响外部系统（SafetyCard 审查）。 [#84324](https://github.com/metabase/metabase/issues/84324)
- MCP v2：可选权限范围已改为主动启用，首次同意授权时可选取全部范围。 [#83210](https://github.com/metabase/metabase/issues/83210)

### 查询

- 在仪表板筛选器中选用自定义列，同时取消选择基础表的部分字段，会生成无效查询（[SQLITE_ERROR] SQL error or missing database (no such column: __mb_source.Column Name)）。 [#83820](https://github.com/metabase/metabase/issues/83820)
- 汇总列被自动重命名，导致表视图出现空单元格。 [#83416](https://github.com/metabase/metabase/issues/83416)
- 引用“Do not include”（敏感）列的查询现在会被拒绝；查询构建器用户无法再通过手写 MBQL 读取隐藏列。 [#83593](https://github.com/metabase/metabase/pull/83593)

### 仪表板

- 从 64 开始，小尺寸数字卡片的标题被隐藏，且无法保持显示。 [#84334](https://github.com/metabase/metabase/issues/84334)
- 包含多个趋势的趋势卡片在仪表板上始终只显示一个趋势，增大卡片高度也无效。 [#84105](https://github.com/metabase/metabase/issues/84105)
- 在 v64 之前创建的订阅无法使用“立即发送”选项。 [#84377](https://github.com/metabase/metabase/issues/84377)
- v64：连接仪表板筛选器后，指标卡片会显示为单行表格。 [#84409](https://github.com/metabase/metabase/issues/84409)

### 可视化

- 导入集合会使已启用的自定义可视化失效（序列化）。 [#83808](https://github.com/metabase/metabase/issues/83808)
