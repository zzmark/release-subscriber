# Release Monitor 配置规范

## Windows 主机上的报告邮件

部署成功后，将每个新版本的完整 UTF-8 HTML 报告保存到本机，再运行
`./scripts/send-report.ps1 -Report <HTML路径> -Subject "Release Monitor | <slug> <version>"`。
历史回填不发信。补发使用同一报告和主题，无需重新发布版本。

脚本使用本机 Python 3 和 SMTP 隐式 TLS。配置位于当前用户的
`%LOCALAPPDATA%/release-subscriber/smtp.json`，字段为 `EMAIL`（收件人）、
`SMTP_HOST`、`SMTP_PORT`、`SMTP_FROM`（登录账号及发件人）和 `SMTP_FROM_NAME`。
在相同目录使用 Windows PowerShell 的 `Get-Credential | Export-Clixml`
保存凭据至 `smtp.credential.xml`。以同一用户运行 `./scripts/send-report.ps1 -CheckAuth` 可仅验证登录。

同一收件人和主题共用一条本地投递记录。返回 `accepted` 表示 SMTP 服务器已接收；
返回 `pending confirmation` 时先核实投递结果，再决定是否清除对应的 receipts 记录并补发。

此目录保存 Release Monitor 的长期规则与软件级配置，供后续人工维护和自动任务读取。这里的文件不是发布报告，不应由 VitePress 作为内容页展示。

## 状态

GitHub Release 发现阶段使用 `python scripts/scan-github.py`，单产品可追加 slug。运行环境需已登录的 GitHub CLI 和 PyYAML（`python -m pip install PyYAML`）。脚本按页查询元数据，与本地版本目录比较后输出候选。仅在发布阶段读取候选版本正文。扫描失败的产品须报告为未完成。

- `active`：已经生成版本资料，并继续跟踪后续版本。
- `planned`：仅完成基础配置，尚未扫描或回填任何版本。

只有在明确开始执行后，才可把软件从 `planned` 改为 `active`。

## 目录与文件

每个版本使用以下基础结构：

```text
<software>/<version>/
├── index.md
├── changelog.md
└── changelog.zh.md
```

- `index.md`：中文结构化更新总结；写作深度、章节约束与标杆范本见 [.release-monitor/style-guide.md](style-guide.md)。
- `changelog.md`：上游原始 Changelog；除软件级规则明确要求聚合或抽取外，应保留原文。
- `changelog.zh.md`：与原始 Changelog 结构对应的简体中文翻译，须严格遵循 [.release-monitor/style-guide.md](style-guide.md) 及对应 `software/<slug>.yaml` 中的 `glossary:` 术语表。
- 软件级配置可以要求额外资料。ClickHouse 版本还包含 `presentation.zh/index.html`，作为可在线浏览的中文 Release 演示；图片等资源引用官方绝对地址，不提交本地副本，且不得残留相对路径或破坏 `<source type>` 等 MIME 类型。

## index.md 生成规则

固定内容：

1. Release Card：软件名、版本号、发布时间、项目主页、官方文档、版本页面、原始及中文 Changelog。
2. 概览：说明版本定位、核心亮点、重要变化与真实升级注意事项（如数据库迁移命令、运行环境要求、渠道限制、OSS 与 Pro/Enterprise 区分）。

条件内容按以下顺序生成（仅允许使用这些 H2 标题）：

1. `Breaking Change`
2. `New Feature`
3. `Performance`
4. `Bugfix / Security`

某个分类没有实际内容时，必须省略整个章节。禁止写入“本版本没有新增功能”“没有性能优化”“加入上游 Changelog 所列的新功能”等占位说明或敷衍套话。上游 Changelog（或 Gitea / Gitea Runner 同步补充的官方发布博客）存在明确 Breaking Change、Performance 或 Security / CVE 时，必须在对应章节具象说明配置项、端点、迁移步骤或 CVE/GHSA 编号。

软件级配置可以为 Release Card 增加额外链接或标记。ClickHouse 必须加入原始 Release 演示、中文 Release 演示链接，并在 3 月和 8 月版本显示 `LTS` 标记。

## 翻译规则

完整写作、标点、代码保真与摘要标准见 [.release-monitor/style-guide.md](style-guide.md)，各产品术语见对应 `software/<slug>.yaml` 的 `glossary:`：

- 所有译文必须由具备充分领域理解能力的高能力模型结合软件用途、技术栈、上下文与产品 `glossary:` 完成。
- 严禁使用 Google Translate、浏览器翻译、基础机翻或低能力模型直出，包括“机翻后润色”。
- 遵循“领域准确优先”的英文保留原则：对行业通用或硬译失真的术语（如 LLM `Agent`/`Token`、`PR`、`Issue`、`Action`、`Runner`、`worktree`、`Schema`、`Trace`、`Span`、`Passkey`、`MergeTree`、`Mutation`、`Send`、`web-vault`、`Origin Trial`、`Conditional Mediation`、`Library`、`Curate` 等）按规范与产品术语表保留英文或采用统一译法。
- 超大 Changelog（如 ClickHouse、Metabase 主版本等）必须按章节分块翻译，并在合并后执行跨块术语一致性与结构完整性复核。
- 是否使用 subagent 由执行任务根据内容规模自行决定。
- 必须完整保留 Markdown 或幻灯片结构、链接、反引号行内代码、代码块、SQL、API 路径、CLI 命令、版本号、包名、Claim、CVE/GHSA 编号和无需翻译的专有名词。
- 正文统一使用简体中文引号 `“...”`（禁止 `「...」`）；PR 编号与裸 URL 一律使用 ASCII 半角括号隔离（如 `(#123)`、`(https://...)`），严禁将全角 `）` 或 `。` 粘连到裸 URL 上；清理正文中残留的 `&lt;`/`&gt;`/`&#95;` 与博客中的 Hugo `<!--more-->`。
- 同一软件内的技术术语、章节标题与错误修复句式（统一 `修复……`）必须保持一致。
- 提交前必须运行 `npm run releases:check`（单产品可先跑 `node scripts/release-check.mjs --slug <slug>`）与 `npm run docs:build`，并结合人工抽检核对逐段对应关系、错译漏译、术语统一与摘要深度。

## 通用选择规则

- 最低版本号为包含边界，除非软件级配置另有说明。
- 忽略上游 Draft Release（包括 GitHub 与 Gitea）。
- 默认只处理稳定版本；软件级配置可以覆盖预发布版本规则。
- 发布时间优先取上游 Release 或 Changelog 明确给出的发布日期，页面显示 UTC 日期 `YYYY-MM-DD`。
- 已生成的历史版本默认不可改写；只有用户明确要求修订，或命中软件级配置的显式补充规则（例如 Gitea / Gitea Runner 补充官方发布博客时同步更新对应版本的 `index.md` 以反映披露的 CVE 与安全影响，同时保持 `changelog.md` 原文不变）时才更新。
- 新版本应保持原始 Changelog、中文翻译和结构化总结之间可追溯。

## 主题规则

Release Card 支持 `accent` 参数。

- 未配置主题的软件不得自行分配颜色。
- ClickHouse 按版本号中的月份切换四季主题色，具体映射以 `software/clickhouse.yaml` 为准；不能按任务执行日期或页面生成日期取色。
