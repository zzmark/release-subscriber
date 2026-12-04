# Metabase 61.3

[官方更新日志](https://www.metabase.com/changelog/61#metabase-613)

## 升级 | 61.3

### Metabase 开源版 | 61.3

- Docker 镜像： [`metabase/metabase:v0.61.3.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [下载 JAR](https://downloads.metabase.com/v0.61.3.x/metabase.jar)

### Metabase 商业版 | 61.3

- Docker 镜像： [`metabase/metabase-enterprise:v1.61.3.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [下载 JAR](https://downloads.metabase.com/enterprise/v1.61.3.x/metabase.jar)

## 改进 | 61.3

**AI**

- 允许管理员购买 Metabot AI ([#74602](https://github.com/metabase/metabase/issues/74602))
- 为 ChatGPT 应用做好 MCP 适配准备 ([#74435](https://github.com/metabase/metabase/issues/74435))
- MCP：通知客户端工具列表已更改（GHY-3661） ([#74679](https://github.com/metabase/metabase/issues/74679))
- 在自托管实例中收集 Metabot 反馈 ([#74555](https://github.com/metabase/metabase/issues/74555))
- [AI 分析] 对全部 Metabot 表按 MB_AI_USAGE_MAX_RETENTION_DAYS 清理过期数据 ([#74035](https://github.com/metabase/metabase/issues/74035))
- [AI 分析] 日期筛选器遵循数据保留期 ([#74441](https://github.com/metabase/metabase/issues/74441))
- [AI 分析] 支持按资料、用户名和 IP 地址对会话排序 ([#74380](https://github.com/metabase/metabase/issues/74380))

**其他**

- 在管理设置中增加远程同步的升级入口 ([#73948](https://github.com/metabase/metabase/issues/73948))
- 转换页增加没有可写数据库时的提示状态 ([#72880](https://github.com/metabase/metabase/issues/72880))
- 对转换内部的查询使用转换超时设置 ([#72522](https://github.com/metabase/metabase/issues/72522))
- 移除序列化和反序列化输出中多余的卡片字段 ([#72055](https://github.com/metabase/metabase/issues/72055))

## 错误修复 | 61.3

**管理**

- 修复安全中心的测试通知被发送至无效地址的问题 ([#73693](https://github.com/metabase/metabase/issues/73693))
- 修复 AI 设置自动重新加载时界面闪烁并失去焦点的问题 ([#73489](https://github.com/metabase/metabase/issues/73489))

**嵌入**

- 修复前端错误总是被发送至无效端点的问题 ([#74599](https://github.com/metabase/metabase/issues/74599))
- 修复嵌入向导 SSO 流程第三步内边距过大的问题 ([#74342](https://github.com/metabase/metabase/issues/74342))
- 修复从 InteractiveDashboard 导航到另一个仪表板后样式错乱的问题 ([#74312](https://github.com/metabase/metabase/issues/74312))
- 修复模块化嵌入的 Metabase-Browser 组件中新建问题与新建仪表板保存选项不一致的问题 ([#72917](https://github.com/metabase/metabase/issues/72917))

**查询**

- 修复对 UUID 类型列使用搜索框筛选器且在筛选器配置中将值映射为标签时返回 500 错误的问题 ([#74766](https://github.com/metabase/metabase/issues/74766))
- 修复从 v59 直接升级到 v61 时迁移失败的问题 ([#74443](https://github.com/metabase/metabase/issues/74443))

**其他**

- 修复 render-minibar 抛出 NullPointerException 导致 Slack 和邮件通知失败的问题 ([#74007](https://github.com/metabase/metabase/issues/74007))
