---
title: Gitea 28.5.0 官方发布博客（中文）
description: Gitea 28.5.0 正式发布博客的完整简体中文翻译。
---

# Gitea 28.5.0 正式发布

作者：[bircni](https://github.com/bircni)、[lunny](https://github.com/lunny) · 技术监督委员会 · 博客发布日期（UTC）：2026-12-17

> 本文为 [Gitea 官方发布博客](https://blog.gitea.com/release-of-28.5.0/) 的非官方简体中文翻译，保留原文结构、代码与链接。原文及源代码来自 [Gitea Blog](https://gitea.com/gitea/blog/src/branch/main/content/post/gitea/release-of-28.5.0.md)，按 [Apache-2.0](../../licenses/gitea-blog-apache-2.0.md) 许可使用。本译文的修改为中文翻译；原作者署名如上。文中的历史版本更新日志属于博客原文，博客日期与 GitHub Release 日期分别保留。

我们很高兴宣布发布 **Gitea 28.5.0**，这是 28 系列的第五个维护版本。本版包含 22 项安全修复，因此我们强烈建议所有用户尽快升级。本版还修复了 PR、仓库、软件包、API 和 Webhook 方面的问题。

## 安全

本版修复了以下安全漏洞。请尽快升级。

- [CVE-2026-21390](https://github.com/go-gitea/gitea/security/advisories/GHSA-h7hj-v87w-vjf4)：带有协议头但缺少主机名（host）的镜像或迁移地址（例如 `http:/path`）会绕过禁止普通用户使用本地路径的检查，随后被当作本地路径使用。普通用户可借此通过迁移将其他用户的私有仓库复制到自己的账户中，而推送镜像同步则可能将 LFS 对象写入 LFS 存储目录之外的路径。现在缺少主机名的地址会被拒绝，且属于相对本地路径的 LFS 端点将被忽略。由 [#40812](https://github.com/go-gitea/gitea/pull/40812) / [#40935](https://github.com/go-gitea/gitea/pull/40935) 修复。感谢 Anthropic 报告问题，感谢 [@lunny](https://github.com/lunny) 和 [@bircni](https://github.com/bircni) 提供补丁。
- [CVE-2026-72504](https://github.com/go-gitea/gitea/security/advisories/GHSA-8g5w-8wjf-8gmg)：利用上述同样缺少主机名的地址，推送镜像的 LFS 同步会向服务器文件系统写入数据，并跟随仓库所有者预先植入的符号链接。普通用户可借此覆盖自己仓库的 Git 钩子，从而以 Gitea 系统用户的身份在服务器上执行命令。由 [#40812](https://github.com/go-gitea/gitea/pull/40812) / [#40935](https://github.com/go-gitea/gitea/pull/40935) 修复。感谢 [@DIABL0-SEC](https://github.com/DIABL0-SEC) 报告问题，感谢 [@lunny](https://github.com/lunny) 和 [@bircni](https://github.com/bircni) 提供补丁。
- [CVE-2026-78035](https://github.com/go-gitea/gitea/security/advisories/GHSA-3cvh-6hw9-9g7w)：Terraform 状态后端允许所有能看到状态所有者的访问者读取状态，使得公开用户和组织的 Terraform 状态（通常包含凭据）无需登录即可被下载。现在读取状态必须拥有对该所有者的实际软件包访问权限，且 `public-only` 令牌不再授予该权限。由 [#40810](https://github.com/go-gitea/gitea/pull/40810) / [#40926](https://github.com/go-gitea/gitea/pull/40926) 修复。感谢 [@rj-karan](https://github.com/rj-karan)、[@zeb-labs](https://github.com/zeb-labs) 和 [@whoamiamleo](https://github.com/whoamiamleo) 报告问题，感谢 [@lunny](https://github.com/lunny) 提供补丁。
- [CVE-2026-154985](https://github.com/go-gitea/gitea/security/advisories/GHSA-vpmc-c96f-hmx5)：屏蔽用户时，系统按页移除其协作关系，但会跳过每隔一页的数据，导致在同一所有者下参与超过 25 个仓库协作的被屏蔽用户仍保留对其中部分仓库（包括私有仓库）的访问权限。现在系统会移除所有关联关系，同时清除被屏蔽用户对私有仓库的标星与关注。由 [#40781](https://github.com/go-gitea/gitea/pull/40781) / [#40819](https://github.com/go-gitea/gitea/pull/40819) 修复。感谢 [@percpyc](https://github.com/percpyc) 和 [@kjungi704](https://github.com/kjungi704) 报告问题，感谢 [@jtjisgod](https://github.com/jtjisgod)、[@01-2](https://github.com/01-2) 和 [@jhcho715](https://github.com/jhcho715) 进行分析，感谢 [@lunny](https://github.com/lunny) 提供补丁。
- [CVE-2026-154311](https://github.com/go-gitea/gitea/security/advisories/GHSA-q6h2-pfjj-xmc9)：Actions 运行列表的局部刷新会毫无限制地处理请求中的每一个运行 ID（包括重复项）。针对公开仓库的一次小型匿名请求就可能消耗约一分钟的 CPU 时间。现在该刷新每次最多处理一页不重复的运行记录。由 [#40783](https://github.com/go-gitea/gitea/pull/40783) / [#40934](https://github.com/go-gitea/gitea/pull/40934) 修复。感谢 Anthropic 报告问题，感谢 [@lunny](https://github.com/lunny) 提供补丁。
- [CVE-2026-152618](https://github.com/go-gitea/gitea/security/advisories/GHSA-mrwc-xpqg-6xcf)：Actions 作业视图会为请求中的每个日志游标重新读取一次步骤的完整日志，且没有任何数量限制。针对公开仓库的一次小型匿名请求就可能使服务器分配数 GB 内存。现在每个请求中每个步骤的日志最多只会被读取和返回一次。由 [#40783](https://github.com/go-gitea/gitea/pull/40783) / [#40934](https://github.com/go-gitea/gitea/pull/40934) 修复。感谢 Anthropic 报告问题，感谢 [@lunny](https://github.com/lunny) 提供补丁。
- [CVE-2026-154288](https://github.com/go-gitea/gitea/security/advisories/GHSA-wcph-rv6m-4xvc)：发布 npm 软件包时，系统会存储 `dist-tags` 中的每一项，且耗时随数量呈平方级增长。已注册用户仅通过一次小型发布即可使服务器耗费数十秒 CPU 时间，并在使用 SQLite 时阻塞其他写入操作。现在包含超过 16 个 dist-tags 的发布请求将被拒绝。由 [#40784](https://github.com/go-gitea/gitea/pull/40784) / [#40920](https://github.com/go-gitea/gitea/pull/40920) 修复。感谢 Anthropic 报告问题，感谢 [@lunny](https://github.com/lunny) 提供补丁。
- [CVE-2026-151447](https://github.com/go-gitea/gitea/security/advisories/GHSA-w878-8g9r-x7fx)：npm 软件包页面渲染存储的 README 和 `repository.directory` 时没有大小限制。用户可以发布一个特定软件包，使每次浏览该页面（包括匿名访问）都导致服务器分配数 GB 内存。现在 README 大小限制为 1 MiB，过长的目录路径将被忽略。由 [#40784](https://github.com/go-gitea/gitea/pull/40784) / [#40920](https://github.com/go-gitea/gitea/pull/40920) 修复。感谢 Anthropic 报告问题，感谢 [@lunny](https://github.com/lunny) 提供补丁。
- [CVE-2026-150502](https://github.com/go-gitea/gitea/security/advisories/GHSA-jw5h-hw4h-hph4)：NuGet v2 订阅源会在内存中为依赖组内的每个依赖项重复拼接目标框架字符串。用户只需上传一个小型软件包，即可在每次匿名列出订阅源时导致服务器因内存耗尽（OOM）而崩溃。现在此类软件包会被拒绝上传，且订阅源会对已存储软件包的依赖字符串长度设置上限。由 [#40784](https://github.com/go-gitea/gitea/pull/40784) / [#40920](https://github.com/go-gitea/gitea/pull/40920) 修复。感谢 Anthropic 报告问题，感谢 [@lunny](https://github.com/lunny) 提供补丁。
- [CVE-2026-120728](https://github.com/go-gitea/gitea/security/advisories/GHSA-8x9r-cpxw-mg6p)：Markdown 脚注解析器对部分输入会消耗平方级时间，因此用户发布的评论可能在每次被查看时占用数秒 CPU 时间。现在脚注解析已改为线性时间复杂度。由 [#40787](https://github.com/go-gitea/gitea/pull/40787) / [#40823](https://github.com/go-gitea/gitea/pull/40823) 修复。感谢 Anthropic 报告问题，感谢 [@lunny](https://github.com/lunny) 提供补丁。
- [CVE-2026-142019](https://github.com/go-gitea/gitea/security/advisories/GHSA-7jj5-hg2g-pm3c)：Markdown 中永久链接（permalink）的代码预览对其数量和大小均未加限制。在包含公开仓库的实例上，单次匿名标记渲染请求即可耗尽服务器内存。现在单篇文档最多展开 20 个代码预览，且每个预览的源码与输出大小均受限制。由 [#40795](https://github.com/go-gitea/gitea/pull/40795) / [#40933](https://github.com/go-gitea/gitea/pull/40933) 修复。感谢 Anthropic 报告问题，感谢 [@lunny](https://github.com/lunny) 提供补丁。
- [CVE-2026-154208](https://github.com/go-gitea/gitea/security/advisories/GHSA-mv6q-gcc9-6fwc)：提交标题和正文在渲染时没有长度限制，且文件列表的每一行都会渲染一次。有权向公开仓库推送的用户可以存入一个小型提交，使每次匿名访问该仓库都消耗数 GB 内存或数十秒 CPU 时间。现在提交标题、正文和附注均设有显示大小上限。由 [#40795](https://github.com/go-gitea/gitea/pull/40795) / [#40933](https://github.com/go-gitea/gitea/pull/40933) 修复。感谢 Anthropic 报告问题，感谢 [@lunny](https://github.com/lunny) 提供补丁。
- [CVE-2026-149192](https://github.com/go-gitea/gitea/security/advisories/GHSA-5fj3-w4c9-vc7h)：文件渲染端点会忽略 `MAX_DISPLAY_FILE_SIZE` 配置，将任意大小的文件传递给 Jupyter Notebook 等渲染器处理。拥有推送权限的用户可以提交一个特制的 Notebook 文件，其匿名渲染请求即可耗尽服务器内存。现在该端点会拒绝超出大小限制的文件（包括 LFS 文件）。由 [#40812](https://github.com/go-gitea/gitea/pull/40812) / [#40935](https://github.com/go-gitea/gitea/pull/40935) 修复。感谢 Anthropic 报告问题，感谢 [@lunny](https://github.com/lunny) 提供补丁。
- [CVE-2026-155485](https://github.com/go-gitea/gitea/security/advisories/GHSA-hv6q-7wr3-v85x)：软件包 API（`/api/v1/packages/{owner}/{type}/{name}`）在校验访问权限之前就先查询了请求的软件包，对存在的软件包返回 403，对不存在的返回 404。任何已登录用户均可借此确认私有用户和组织的软件包名称及版本。现在无论软件包是否存在，无权访问的调用方都将收到相同的响应。由 [#40810](https://github.com/go-gitea/gitea/pull/40810) / [#40926](https://github.com/go-gitea/gitea/pull/40926) 修复。感谢 Anthropic 报告问题，感谢 [@lunny](https://github.com/lunny) 提供补丁。
- [CVE-2026-154305](https://github.com/go-gitea/gitea/security/advisories/GHSA-55cc-42g6-4gp4)：在启用“驳回过期批准”或“忽略过期批准”时，如果向 PR 推送了回退目标分支变更或从已批准变更中删除文件的内容，先前的批准不会被标记为过期，且对比出错时也被视为无变化。对源分支（head branch）拥有写权限的用户可借此利用早先的批准，将未经评审的变更合入受保护分支。现在只要推送改变了 PR 实际应用到目标分支的内容，或者无法确定是否改变时，先前批准就会变为过期状态。由 [#40609](https://github.com/go-gitea/gitea/pull/40609) / [#40690](https://github.com/go-gitea/gitea/pull/40690) 修复。感谢 Anthropic 报告问题，感谢 [@bircni](https://github.com/bircni) 提供补丁。
- [CVE-2026-154986](https://github.com/go-gitea/gitea/security/advisories/GHSA-5cpj-2qp8-76qc)：迁移与拉取镜像设置在检查导入本地路径权限之前，就会先解析本地 LFS 端点并检查路径是否存在。任何用户都能通过不同的错误消息确认服务器上某个路径是否存在，例如借此猜测其他用户私有仓库的名称。现在系统会先校验权限。由 [#40812](https://github.com/go-gitea/gitea/pull/40812) / [#40935](https://github.com/go-gitea/gitea/pull/40935) 修复。感谢 Anthropic 报告问题，感谢 [@lunny](https://github.com/lunny) 和 [@bircni](https://github.com/bircni) 提供补丁。
- [CVE-2026-152179](https://github.com/go-gitea/gitea/security/advisories/GHSA-hcx6-2vmx-xm7p)：Debian 软件包解析器会读取上传归档中的每一个 `control.tar` 成员，且每个成员各自拥有独立的大小限制和解压器。有权上传 Debian 软件包的用户仅通过一次小型上传即可使服务器占用数 GB 内存。现已将其替换为仓库内置读取器，在读取首个 `control.tar` 成员后即停止。由 [#40401](https://github.com/go-gitea/gitea/pull/40401) / [#40410](https://github.com/go-gitea/gitea/pull/40410) 修复。感谢 Anthropic 报告问题，感谢 [@silverwind](https://github.com/silverwind) 提供补丁。
- [CVE-2026-155477](https://github.com/go-gitea/gitea/security/advisories/GHSA-jwwc-7pgw-gvf4)：TOTP 验证码的一次性使用检查按用户输入的原始字符串进行比对，而校验逻辑却会忽略首尾空白字符。知晓用户密码并获取其刚使用过的验证码的攻击者，可通过在验证码前后添加空白字符来重放并成功登录。现在进行两项检查前都会先去除首尾空白字符。由 [#40786](https://github.com/go-gitea/gitea/pull/40786) / [#40820](https://github.com/go-gitea/gitea/pull/40820) 修复。感谢 [@thisis0xczar](https://github.com/thisis0xczar) 报告问题，感谢 [@lunny](https://github.com/lunny) 提供补丁。
- [CVE-2026-154261](https://github.com/go-gitea/gitea/security/advisories/GHSA-v5qq-q84f-648f)：用户设置 API（`PATCH /api/v1/user/settings`）忽略了 `USER_DISABLED_FEATURES` 和 `EXTERNAL_USER_DISABLE_FEATURES` 中的 `change_full_name` 项，导致用户可以修改管理员本意受控的全名。现在该 API 与个人资料表单一致，返回 403 状态码。由 [#40786](https://github.com/go-gitea/gitea/pull/40786) / [#40820](https://github.com/go-gitea/gitea/pull/40820) 修复。感谢 Anthropic 报告问题，感谢 [@lunny](https://github.com/lunny) 提供补丁。
- [CVE-2026-154282](https://github.com/go-gitea/gitea/security/advisories/GHSA-m6xx-969p-cqc7)：软件包注册表未检查账户是否已停用或被禁止登录。被停用的站点管理员仍可使用已有令牌或密码保留对所有软件包的读取、发布和删除权限。现在此类账户的请求将被拒绝并返回 401 状态码。由 [#40786](https://github.com/go-gitea/gitea/pull/40786) / [#40820](https://github.com/go-gitea/gitea/pull/40820) 修复。感谢 Anthropic 报告问题，感谢 [@lunny](https://github.com/lunny) 提供补丁。
- [CVE-2026-154316](https://github.com/go-gitea/gitea/security/advisories/GHSA-gfhp-wgxf-h9cv)：Actions 作业令牌可以在保留的 `gitea-actions` 所有者名下读取和发布软件包。有权运行工作流的用户可在该名下存放无法删除的软件包，导致站点管理员软件包列表崩溃，且实例上的所有作业都能读取和替换这些软件包。现在系统用户不再拥有任何软件包。由 [#40810](https://github.com/go-gitea/gitea/pull/40810) / [#40926](https://github.com/go-gitea/gitea/pull/40926) 修复。感谢 Anthropic 报告问题，感谢 [@lunny](https://github.com/lunny) 提供补丁。
- [CVE-2026-154332](https://github.com/go-gitea/gitea/security/advisories/GHSA-549q-98gr-wv73)：在“协作者 (Collaborator)”和“协作者 + 提交者 (Collaborator+Committer)”信任模型下，SSH 签名的提交跳过了协作者校验，导致非协作者用户签名的提交也被显示为受信任。现在所有密钥类型都会执行该检查。由 [#40655](https://github.com/go-gitea/gitea/pull/40655) / [#40695](https://github.com/go-gitea/gitea/pull/40695) 修复。感谢 [@eyoshioka](https://github.com/eyoshioka) 报告问题，感谢 [@KO1231](https://github.com/KO1231) 提供补丁。
- 发布二进制文件现使用 Go 1.27.5 构建，该版本修复了 [CVE-2026-97044](https://go.dev/issue/82374)、[CVE-2026-97047](https://go.dev/issue/82948)、[CVE-2026-97048](https://go.dev/issue/83243)、[CVE-2026-97049](https://go.dev/issue/83244)、[CVE-2026-97050](https://go.dev/issue/83251) 和 [CVE-2026-97053](https://go.dev/issue/83349)：涉及 `net/http` 主机名、媒体类型与尾部标头（trailer）处理、`mime/multipart` 以及 `encoding/json` 中的过高 CPU 与内存消耗问题，以及通过 HTTPS 代理发送的 HTTPS 请求未加密到达该代理的问题。由 [#40715](https://github.com/go-gitea/gitea/pull/40715) / [#40734](https://github.com/go-gitea/gitea/pull/40734) 更新。

感谢所有以负责任的方式披露这些问题的安全研究人员。

## 重点修复

### PR 和 Issue

- PR 在同步完成前不再被标记为可合并 ([#40697](https://github.com/go-gitea/gitea/pull/40697))，`git merge-tree` 使用所有合并基进行冲突检查 ([#40859](https://github.com/go-gitea/gitea/pull/40859))，且不再不必要地重复请求代码所有者 ([#40690](https://github.com/go-gitea/gitea/pull/40690))。
- 向要求签名提交的分支推送未签名提交不再触发 500 错误 ([#40684](https://github.com/go-gitea/gitea/pull/40684))，向配置了受保护文件模式的空仓库执行首次推送时也不再报错 ([#40817](https://github.com/go-gitea/gitea/pull/40817))。
- Issue 不再允许依赖自身 ([#40866](https://github.com/go-gitea/gitea/pull/40866))，评论列表中可正确加载旧里程碑 ([#40704](https://github.com/go-gitea/gitea/pull/40704))。
- 活动订阅源会记录已驳回的 PR 评审 ([#40779](https://github.com/go-gitea/gitea/pull/40779))，重建分支或标签后的提交计数恢复准确 ([#40771](https://github.com/go-gitea/gitea/pull/40771))。

### API 和 Webhook

- 通过 API 编辑 PR 标签时会发送标签通知 ([#40760](https://github.com/go-gitea/gitea/pull/40760))，PR 列表中会正确填充 `merged_by` 和 `requested_reviewers_teams` 字段 ([#40778](https://github.com/go-gitea/gitea/pull/40778))。
- 管理员创建组织时会保留邮箱和团队访问权限设置 ([#40915](https://github.com/go-gitea/gitea/pull/40915))。
- 聊天 Webhook 会在消息中描述已删除的 Issue 和 PR ([#40869](https://github.com/go-gitea/gitea/pull/40869))，MS Teams 消息会显示 Issue 编号 ([#40910](https://github.com/go-gitea/gitea/pull/40910))。

### 软件包、迁移和镜像

- 超出目录布局范围的 Maven 下载以及删除不存在的容器 blob 均返回 404 ([#40769](https://github.com/go-gitea/gitea/pull/40769)) ([#40911](https://github.com/go-gitea/gitea/pull/40911))，Arch 文件索引会包含链接和目录 ([#40663](https://github.com/go-gitea/gitea/pull/40663))。`blakesmith/ar` 已替换为仓库内置读取器 ([#40401](https://github.com/go-gitea/gitea/pull/40401))。
- 迁移流程会等待 GitHub 速率限制恢复并容错处理失败的补丁下载 ([#40012](https://github.com/go-gitea/gitea/pull/40012))，删除引用时会同步推送镜像 ([#40863](https://github.com/go-gitea/gitea/pull/40863))。

### 其他修复

- Glob 模式将转义字符以及字符类中开头的 `^` 视为字面量 ([#40516](https://github.com/go-gitea/gitea/pull/40516)) ([#40686](https://github.com/go-gitea/gitea/pull/40686))，`FormStrings` 可正确解析表单数据 ([#40558](https://github.com/go-gitea/gitea/pull/40558))，超出 int64 范围的时间预估会被拒绝 ([#40687](https://github.com/go-gitea/gitea/pull/40687))。
- 应用补丁后会重定向至目标分支 ([#40450](https://github.com/go-gitea/gitea/pull/40450))，子目录中大型 CSV 文件的“查看原始文件”链接可正常访问 ([#40851](https://github.com/go-gitea/gitea/pull/40851))，渲染端点中也能正确解析 LFS 文件 ([#40676](https://github.com/go-gitea/gitea/pull/40676))。
- 会移除被屏蔽用户的全部关联关系 ([#40781](https://github.com/go-gitea/gitea/pull/40781))，推送时的标签查询遵循数据库参数数量限制 ([#40747](https://github.com/go-gitea/gitea/pull/40747))，抓取的 URL 不再跟随重定向 ([#40757](https://github.com/go-gitea/gitea/pull/40757))。
- 提交状态摘要查询不再触发全表扫描 ([#40451](https://github.com/go-gitea/gitea/pull/40451))。
- 创建认证源时会正确保存“跳过本地 2FA”选项 ([#40627](https://github.com/go-gitea/gitea/pull/40627))，支持验证 OpenPGP v6 提交签名 ([#40631](https://github.com/go-gitea/gitea/pull/40631))，且标记后处理中的 panic 不再导致服务器崩溃 ([#40792](https://github.com/go-gitea/gitea/pull/40792))。

本版包含 [45 个已合并的 PR](https://github.com/go-gitea/gitea/compare/v28.4.0...v28.5.0)，感谢社区的出色贡献。

## 安装或更新

请从 [Gitea 下载页面](https://dl.gitea.com/gitea/28.5.0/)获取预构建的二进制文件，并确保选择与平台兼容的版本。安装或升级的详细步骤见[安装文档](https://docs.gitea.com/category/installation)。

## 特别致谢

感谢在 [Open Collective](https://opencollective.com/gitea) 上为我们提供资金支持的所有赞助者。

## 更新日志

## [28.5.0](https://github.com/go-gitea/gitea/releases/tag/v28.5.0) - 2026-12-17

### 性能改进

- 避免提交状态摘要查询触发全表扫描 ([#40451](https://github.com/go-gitea/gitea/pull/40451)) ([#40459](https://github.com/go-gitea/gitea/pull/40459))

### 问题修复

- *(packages)* 将 blakesmith/ar 替换为仓库内置读取器 ([#40401](https://github.com/go-gitea/gitea/pull/40401)) ([#40410](https://github.com/go-gitea/gitea/pull/40410))
- *(migrations)* 等待 GitHub 速率限制恢复并容错处理失败的补丁下载 ([#40012](https://github.com/go-gitea/gitea/pull/40012)) ([#40397](https://github.com/go-gitea/gitea/pull/40397))
- *(routing)* 移除 GetFuncInfo 中的非同步写入 ([#40409](https://github.com/go-gitea/gitea/pull/40409)) ([#40421](https://github.com/go-gitea/gitea/pull/40421))
- *(web)* 应用补丁后重定向至目标分支 ([#40450](https://github.com/go-gitea/gitea/pull/40450)) ([#40455](https://github.com/go-gitea/gitea/pull/40455))
- *(glob)* 将转义字符视为字面量 ([#40516](https://github.com/go-gitea/gitea/pull/40516)) ([#40561](https://github.com/go-gitea/gitea/pull/40561))
- 修复 FormStrings 解析表单数据不正确的问题 ([#40558](https://github.com/go-gitea/gitea/pull/40558)) ([#40560](https://github.com/go-gitea/gitea/pull/40560))
- *(gpg)* 验证 OpenPGP v6 提交签名 ([#40631](https://github.com/go-gitea/gitea/pull/40631)) ([#40646](https://github.com/go-gitea/gitea/pull/40646))
- *(repo)* 修复非协作者的 SSH 签名被错误显示为受信任的问题 ([#40655](https://github.com/go-gitea/gitea/pull/40655)) ([#40695](https://github.com/go-gitea/gitea/pull/40695))
- 在渲染端点中解析 LFS 文件 ([#40676](https://github.com/go-gitea/gitea/pull/40676)) ([#40693](https://github.com/go-gitea/gitea/pull/40693))
- *(glob)* 将字符类中开头的 ^ 视为字面量 ([#40686](https://github.com/go-gitea/gitea/pull/40686)) ([#40692](https://github.com/go-gitea/gitea/pull/40692))
- *(util)* 拒绝超出 int64 范围的时间预估 ([#40687](https://github.com/go-gitea/gitea/pull/40687)) ([#40691](https://github.com/go-gitea/gitea/pull/40691))
- *(packages)* 在 Arch 软件包文件索引中包含链接和目录 ([#40663](https://github.com/go-gitea/gitea/pull/40663)) ([#40694](https://github.com/go-gitea/gitea/pull/40694))
- *(pull)* 不再不必要地重复请求代码所有者 ([#40187](https://github.com/go-gitea/gitea/pull/40187)) ([#40609](https://github.com/go-gitea/gitea/pull/40609)) ([#40690](https://github.com/go-gitea/gitea/pull/40690))
- *(repo)* 修复向要求签名提交的分支推送未签名提交时返回 500 错误的问题 ([#40684](https://github.com/go-gitea/gitea/pull/40684)) ([#40698](https://github.com/go-gitea/gitea/pull/40698))
- *(pull)* 在 PR 同步完成前不将其标记为可合并 ([#40697](https://github.com/go-gitea/gitea/pull/40697)) ([#40742](https://github.com/go-gitea/gitea/pull/40742))
- *(admin)* 在创建和更新认证源时正确处理“跳过本地 2FA”选项 ([#40627](https://github.com/go-gitea/gitea/pull/40627)) ([#40754](https://github.com/go-gitea/gitea/pull/40754))
- *(user)* 移除被屏蔽用户的全部关联关系，而非隔页遗漏 ([#40781](https://github.com/go-gitea/gitea/pull/40781)) ([#40819](https://github.com/go-gitea/gitea/pull/40819))
- 推送时对标签查询进行分块，以遵守数据库参数数量限制 ([#40747](https://github.com/go-gitea/gitea/pull/40747)) ([#40816](https://github.com/go-gitea/gitea/pull/40816))
- *(auth)* 在更多位置强制执行 TOTP 一次性使用、change_full_name 限制以及已停用账户校验 ([#40786](https://github.com/go-gitea/gitea/pull/40786)) ([#40820](https://github.com/go-gitea/gitea/pull/40820))
- *(markdown)* 将脚注解析改为线性时间复杂度 ([#40787](https://github.com/go-gitea/gitea/pull/40787)) ([#40823](https://github.com/go-gitea/gitea/pull/40823))
- *(repo)* 修复首次推送至配置了受保护文件模式的空仓库时返回 500 错误的问题 ([#40817](https://github.com/go-gitea/gitea/pull/40817)) ([#40858](https://github.com/go-gitea/gitea/pull/40858))
- 对抓取的 URL 不再跟随重定向 ([#40757](https://github.com/go-gitea/gitea/pull/40757)) ([#40765](https://github.com/go-gitea/gitea/pull/40765))
- *(issues)* 拒绝 Issue 依赖自身 ([#40866](https://github.com/go-gitea/gitea/pull/40866)) ([#40876](https://github.com/go-gitea/gitea/pull/40876))
- *(mirror)* 删除引用时同步推送镜像 ([#40863](https://github.com/go-gitea/gitea/pull/40863)) ([#40874](https://github.com/go-gitea/gitea/pull/40874))
- *(packages)* 对超出目录布局范围的 Maven 下载请求返回 404 ([#40769](https://github.com/go-gitea/gitea/pull/40769)) ([#40877](https://github.com/go-gitea/gitea/pull/40877))
- *(markup)* 修复子目录中大型 CSV 文件的“查看原始文件”链接返回 404 的问题 ([#40851](https://github.com/go-gitea/gitea/pull/40851)) ([#40894](https://github.com/go-gitea/gitea/pull/40894))
- *(repo)* 重建分支或标签后显示正确的提交计数 ([#40771](https://github.com/go-gitea/gitea/pull/40771)) ([#40875](https://github.com/go-gitea/gitea/pull/40875))
- *(api)* 通过 API 编辑 PR 标签时发送标签通知 ([#40760](https://github.com/go-gitea/gitea/pull/40760)) ([#40873](https://github.com/go-gitea/gitea/pull/40873))
- *(feed)* 在活动订阅源中记录已驳回的 PR 评审 ([#40779](https://github.com/go-gitea/gitea/pull/40779)) ([#40865](https://github.com/go-gitea/gitea/pull/40865))
- *(pull)* 让 git merge-tree 在冲突检查中使用所有合并基 ([#40859](https://github.com/go-gitea/gitea/pull/40859)) ([#40898](https://github.com/go-gitea/gitea/pull/40898))
- *(packages)* 限制 npm dist-tags、README 与目录长度以及 NuGet 依赖输出 ([#40784](https://github.com/go-gitea/gitea/pull/40784)) ([#40920](https://github.com/go-gitea/gitea/pull/40920))
- *(markup)* 防止标记后处理中的 panic 导致服务器崩溃 ([#40792](https://github.com/go-gitea/gitea/pull/40792)) ([#40855](https://github.com/go-gitea/gitea/pull/40855))
- *(markup)* 对代码预览和提交消息强制实施显示大小限制 ([#40795](https://github.com/go-gitea/gitea/pull/40795)) ([#40933](https://github.com/go-gitea/gitea/pull/40933))
- *(actions)* 在运行视图中限制客户端传入的运行 ID 与日志游标数量 ([#40783](https://github.com/go-gitea/gitea/pull/40783)) ([#40934](https://github.com/go-gitea/gitea/pull/40934))
- *(issue)* 在 CommentList 中通过 OldMilestoneID 加载旧里程碑 ([#40704](https://github.com/go-gitea/gitea/pull/40704)) ([#40902](https://github.com/go-gitea/gitea/pull/40902))
- *(api)* 在 PR 列表中填充 merged_by 和 requested_reviewers_teams 字段 ([#40778](https://github.com/go-gitea/gitea/pull/40778)) ([#40903](https://github.com/go-gitea/gitea/pull/40903))
- *(packages)* 删除不存在的容器 blob 时返回 404 ([#40911](https://github.com/go-gitea/gitea/pull/40911)) ([#40959](https://github.com/go-gitea/gitea/pull/40959))
- *(api)* 管理员创建组织时保留邮箱和团队访问权限设置 ([#40915](https://github.com/go-gitea/gitea/pull/40915)) ([#40960](https://github.com/go-gitea/gitea/pull/40960))
- *(webhook)* 在聊天消息中描述已删除的 Issue 和 PR ([#40869](https://github.com/go-gitea/gitea/pull/40869)) ([#40928](https://github.com/go-gitea/gitea/pull/40928))
- *(webhook)* 在 MS Teams 消息中显示 Issue 编号 ([#40910](https://github.com/go-gitea/gitea/pull/40910)) ([#40937](https://github.com/go-gitea/gitea/pull/40937))
- *(repo)* 在渲染端点中检查 LFS 对象大小 ([#40812](https://github.com/go-gitea/gitea/pull/40812)) ([#40935](https://github.com/go-gitea/gitea/pull/40935))
- *(packages)* 不再仅凭所有者可见性授予 Terraform 状态访问权限 ([#40810](https://github.com/go-gitea/gitea/pull/40810)) ([#40926](https://github.com/go-gitea/gitea/pull/40926))

## 贡献者

* [@0pilatos0](https://github.com/0pilatos0)
* [@bircni](https://github.com/bircni)
* [@Doooo4love](https://github.com/Doooo4love)
* [@karnati-praveen](https://github.com/karnati-praveen)
* [@KO1231](https://github.com/KO1231)
* [@lazerg](https://github.com/lazerg)
* [@lunny](https://github.com/lunny)
* [@ohxorud-dev](https://github.com/ohxorud-dev)
* [@silverwind](https://github.com/silverwind)
* [@slvs26](https://github.com/slvs26)
* [@SudhanshuMatrix](https://github.com/SudhanshuMatrix)
* [@wangentong50-cmyk](https://github.com/wangentong50-cmyk)
* [@wxiaoguang](https://github.com/wxiaoguang)
* [@yuhongwei380](https://github.com/yuhongwei380)
* [@Zettat123](https://github.com/Zettat123)
