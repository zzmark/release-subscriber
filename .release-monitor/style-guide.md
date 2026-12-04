# Release Monitor 翻译与总结写作规范

本规范是仓库内全部产品 `changelog.zh.md`、`index.md`、`blog.zh.md` 以及 ClickHouse `presentation.zh/index.html` 的统一质量标准。开始翻译或撰写总结前，须同时阅读本文档与对应产品的 `.release-monitor/software/<slug>.yaml`（尤其是其中的 `glossary:` 术语表与 `notes:`）。

---

## 一、核心翻译原则

### 1. 翻译方式与模型要求

- **严禁原始机翻**：禁止使用 Google Translate、浏览器整页翻译、基础词典直译或“机翻后轻度润色”。
- **高能力模型人工级直译**：必须基于软件的产品定位、技术栈、上下文与产品级 `glossary:` 逐段理解后直译，确保技术语义准确（尤其是安全逻辑、权限边界、条件取反、默认行为与因果关系）。
- **超大版本分块与跨块复核**：面对大型 Changelog（如 ClickHouse 月度版、Metabase 主版本、大型 Chrome/Logto 版本），应按顶层章节分块翻译，并在合并后做一次**跨块术语一致性、代码保真度与结构完整性复核**，防止前半段严谨、后半段退化或术语前后打架。

### 2. 领域准确优先与英文术语保留原则

翻译的目标是让工程师无歧义地理解版本变化，而不是追求“全篇零英文”。对行业内已约定俗成、或强行汉化极易失真与产生歧义的技术术语，**优先保留英文**，必要时仅在首次出现处加简明中文括号说明：

| 类别 | 规范写法 | 严禁出现的错误译法 |
| --- | --- | --- |
| AI / LLM | `Agent`、LLM `Token`（认证/会话 token 译为 `令牌`） | `代理`/`智能体`（在 Paseo 等规定保留 `Agent` 的产品中）、`代币`、把 LLM token 译为 `令牌` |
| Git / 协作与 CI | `PR` / `Pull Request`、`Issue`、`Action`、`Runner`、`worktree` | `拉取请求`、`工单`、`动作` |
| 数据 / 存储 / 可观测 | `Schema`、`Trace`、`Span`、`MergeTree`、`Mutation` | `模式`（指数据库 schema 时）、`跟踪`/`对数`/`公制`、`合并树` |
| 身份与安全 | `Passkey`、`OIDC`、`OAuth`、`SSO`、`MFA`、`JWT`、`SCIM`、`Webhook` | `密码`（指 passkey）、`补助金`（指 OAuth grant） |
| 产品专有功能名 | `Send`、`web-vault`、`Origin Trial`、`Conditional Mediation`、`Library`、`Curate`、`Metabot`、`Embedding SDK` | `条件调解`、`整理权限`、`树状图`（指 treemap）、`作曲家药丸` |

> 各产品的具体固定译法以对应 `.release-monitor/software/<slug>.yaml` 中的 `glossary:` 为权威；同一产品跨所有历史与新增版本必须保持高度一致。

---

## 二、硬性格式与排版规则

### 1. 标点与引号

- 正文一律使用**简体中文弯引号 `“...”`**（嵌套使用 `‘...’`），**禁止使用直角引号 `「...」`、`『...』`**。
- 中文句子以全角标点结尾，不残留英文句号 `.` 或多余的半角冒号 `:`（代码、版本号、路径、URL、英文专有句段除外）。

### 2. PR / Issue 编号与裸 URL 隔离

- PR 编号、Issue 编号与裸 URL 外部一律使用 **ASCII 半角括号**，并保持清晰边界：
  - 正确：`修复会话刷新竞态 (#1234)`、`移除旧端点 (https://example.com/pulls/42)`、`参见 https://example.com/docs 。`（更推荐用 Markdown 链接或半角括号隔离）
  - 错误：`修复问题（#1234）`、`移除旧端点（https://example.com/pulls/42）`、`详见 https://example.com/docs。`
- **绝对禁止**将全角右括号 `）`、全角句号 `。`、全角逗号 `，` 等中文标点紧贴在裸 URL 尾部，否则 Markdown 自动链接解析器会把中文标点拼进 URL 导致死链。

### 3. 代码、命令与技术标识符绝对保真

- 反引号行内代码（`` `...` ``）与围栏代码块（```` ```...``` ````）中的内容**一律原样保留**，严禁翻译、拼写篡改或误断行：
  - REST API 路径与 HTTP 方法（如 `` `GET /api/my-account/grants` ``）
  - CLI 与迁移命令（如 `` `npm run alteration deploy` ``、`` `logto db alteration deploy` ``）
  - SQL 关键字、字符串字面量、函数名、表名、配置项、环境变量、JSON 字段名、OIDC Claim、错误码、包名、版本号、Commit SHA、CVE / GHSA 编号
- 行内代码本身包含反引号时，必须按 CommonMark 规范使用更长的反引号分隔符（如 `` `` `foo` `` ``）并在首尾保留必要空格。
- 严禁出现**未闭合反引号**或**4 反引号损坏代码块围栏**。
- 严禁随意剥离上游原本用反引号包裹的标识符。

### 4. HTML 实体、链接与博客残留清理

- 正文中禁止泄漏未解码的 HTML 实体（如 `&lt;`、`&gt;`、`&#95;`、`&quot;`）：
  - HTML 标签、泛型与尖括号占位符须用行内代码包裹，例如 `` `<random-key>` ``、`` `Promise<Uint8Array>` ``、`` `<audio>` ``。
  - UI 菜单路径使用普通 `>`（如 `**管理 > 设置**`）或 `→`，不要写成 `&gt;`。
- 禁止出现破坏 Markdown 解析的坏链语法（如 `[1][url](url)`）。
- Gitea / Gitea Runner 官方发布博客译文（`blog.zh.md`）必须清理 Hugo 摘要分隔符 `<!--more-->`，并保留完整署名、发布日期、原文链接与许可声明。

### 5. Bugfix 句式与贡献者署名

- 在错误修复章节（`Bug Fixes`、`Bug fixes`、`Fixed`、`错误修复`、`问题修复` 等）中，若上游直接以故障现象作为标题（如 `Crash when opening empty dashboard`），中文译文须统一采用**“修复……”**或**“解决……”**句式（如 `修复打开空仪表板时崩溃的问题`），避免读起来像“新版本引入了该故障”。
- 贡献者署名须按产品约定本地化（如 Paseo 统一为 `（由 @user 贡献）`，禁止残留裸英文 `by @user`）。

---

## 三、Summary（`index.md`）质量与深度标准

### 1. 结构与标杆范本

- 仓库内高质量 `index.md` 标杆：
  - [`clickhouse/26.10/index.md`](../clickhouse/26.10/index.md)（超大型月度版：升级前置检查详尽、官方资料差异如实注明、Breaking/Feature/Perf/Security 均具象到设置项与 CVE）
  - [`logto/1.46.0/index.md`](../logto/1.46.0/index.md)（功能型主版本：显式迁移命令、最低运行时版本、权限收紧与错误码完整清晰）
  - [`gitea/28.3.0/index.md`](../gitea/28.3.0/index.md)（安全维护版：紧扣官方博客披露的 CVE 编号、攻击面与修复动作）
- `index.md` **仅允许使用以下 H2 章节并严格按序排列**：
  1. `## 概览`（必选）
  2. `## Breaking Change`（按需）
  3. `## New Feature`（按需）
  4. `## Performance`（按需）
  5. `## Bugfix / Security`（按需）
- 无实际内容的条件章节**必须整节省略**。严禁写出任何占位章节或敷衍套话，例如：
  - `本版本没有新增功能 / 性能优化 / 破坏性变更`
  - `加入上游 Changelog 所列的新功能`
  - `升级包含上游列出的破坏性变化，部署前请核对原始 Changelog`

### 2. 内容深度与强制覆盖项

- **概览**：必须交代版本定位、核心亮点和真实升级注意事项（如数据库迁移命令、LTS/常规属性、最低依赖版本、非稳定渠道限定、OSS vs Pro/Enterprise 区分、博客/演示补充说明）。
- **Breaking Change 必覆**：上游存在破坏性变更、移除项、弃用项、最低环境要求变化或升级阻断警告（如 ClickHouse `<Warning>`）时，必须在 `## Breaking Change` 中具象说明受影响配置项、API 端点或迁移步骤。
- **Security / CVE 必覆**：上游 Changelog 或官方发布博客（尤其是 Gitea / Gitea Runner 的 `blog.zh.md`）披露了 CVE、GHSA 或高危安全修复（RCE、权限绕过、凭证/哈希泄漏、SSRF、IDOR、XSS、证书吊销等）时，必须在 `## Bugfix / Security`（及必要时的 `## 概览`）中明确列出具体 CVE/GHSA 编号与受影响范围；**严禁把安全漏洞误归类到 `Performance` 或普通功能改进中**。
- **Performance 必覆**：上游包含独立 Performance 章节或明确的性能/内存/查询优化时，须在 `## Performance` 中提炼核心优化点与适用前提。
- **体量比例**：摘要深度须与上游改动规模匹配。大型版本（上游正文 > 10 KB）不可压缩成两三百字的泛泛空壳；小型补丁版则应精炼、准确，不注水也不编造。

### 3. 产品专项摘要规则

- **Metabase**：只要本版 Changelog 包含 Pro / Enterprise 专属功能、修复或升级说明，`index.md` 必须显式区分开源版（OSS）与商业版（Pro / Enterprise）。
- **HyperDX**：`概览`与各分类必须严格依据本版 `changelog.md` 实际聚合的包集合如实说明，严禁凭空写入未包含在本周期中的包名（如 `otel-collector`）。
- **Gitea & Gitea Runner**：当对应版本已存在或后续补充官方发布博客（`blog.zh.md`）时，**允许且必须**同步更新该版本的 `index.md`，将博客披露的 CVE、安全风险、重要修复和升级建议纳入总结，并在 frontmatter `description` 中体现博客译文（`changelog.md` 原文仍保持与 GitHub/Gitea Release 一致，不混入博客正文）。
- **Chrome**：保留非稳定渠道、Origin Trial、仅限特定平台等限定语，不得将尚未全量进入 Stable 的能力写成已正式稳定发布。
- **ClickHouse**：`presentation.zh/index.html` 必须改写全部资源路径为官方绝对 URL（禁止提交本地 `pictures/` 副本，禁止残留相对路径 `pictures/` 导致 404），保持 `<source type="video/mp4">` 等合法 MIME 类型不被 URL 重写破坏，并翻译 HTML `<title>`。

---

## 四、提交前检查清单

完成任何版本的新增、回填或修订后，必须执行：

1. 单产品快速检查：`node scripts/release-check.mjs --slug <slug>`
2. 全仓门禁与首页同步：
   - `npm run releases:sync-home`
   - `npm run releases:check`（覆盖元数据校验 + 结构一致性 + 格式/机翻/术语/摘要覆盖/演示 HTML 质量门禁）
   - `npm run docs:build`
3. 人工抽检 `changelog.md`、`changelog.zh.md`、`index.md`（及 `blog.zh.md` / `presentation.zh/index.html`）的语义准确度与自然度。脚本不能替代对事实逻辑与译文流畅度的最终把关。
