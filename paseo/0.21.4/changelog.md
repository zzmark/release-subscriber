## 0.21.4 - 2026-12-14

### Improved

- Started MCP-enabled Pi sessions in a single launch without a throwaway pre-probe process ([#13301](https://github.com/getpaseo/paseo/pull/13301) by @VladimirGVP)
- Stopped re-reading unchanged schedule files on every scheduler tick ([#13287](https://github.com/getpaseo/paseo/pull/13287))

### Plugins

- Fixed the model picker in plugin `<AgentChat>` views staying stuck on **Loading...** after the provider catalog loads ([#13198](https://github.com/getpaseo/paseo/pull/13198) by @NightWatcher314)
- Fixed plugins failing with `Unknown agent` when appending timeline items to an unloaded agent after a daemon restart ([#13273](https://github.com/getpaseo/paseo/pull/13273) by @zwmmm)
- Fixed plugin update checks offering older registry pins or older Git default branches instead of keeping a newer installed version ([#13342](https://github.com/getpaseo/paseo/pull/13342) by @sobamemil)
- Fixed plugin installs and updates on Windows failing with file-lock errors when moving staged plugin folders into place ([#13182](https://github.com/getpaseo/paseo/pull/13182))

### Fixed

- Fixed **Model** and other settings row summaries truncating early on Android and iOS ([#13226](https://github.com/getpaseo/paseo/pull/13226))
- Fixed cleared or stale saved provider options blocking provider switches in existing chats ([#13199](https://github.com/getpaseo/paseo/pull/13199))
- Fixed **Copy resume command** failing for custom providers that extend a built-in provider ([#13181](https://github.com/getpaseo/paseo/pull/13181) by @liho00)
- Fixed web and desktop chats jumping upward when returning to a hidden tab after message history updates ([#13212](https://github.com/getpaseo/paseo/pull/13212) by @chanhopk)
- Fixed multi-paragraph blockquotes losing their paragraph spacing while replies stream on web and desktop ([#13280](https://github.com/getpaseo/paseo/pull/13280))
- Fixed closing a tab in a split pane moving focus to another pane when the split still has other tabs ([#13274](https://github.com/getpaseo/paseo/pull/13274))
- Fixed a newly opened Paseo Desktop browser tab being overwritten when saved tabs finish loading ([#13192](https://github.com/getpaseo/paseo/pull/13192))
- Fixed the Windows installer failing to detect and close a single running Paseo process during updates ([#13299](https://github.com/getpaseo/paseo/pull/13299))
- Fixed daemon stops and updates leaving live terminal worker processes running when their socket refuses connections ([#13300](https://github.com/getpaseo/paseo/pull/13300))
- Fixed multi-second stalls when sending prompts to agents with long histories ([#13341](https://github.com/getpaseo/paseo/pull/13341) by @sobamemil)
- Fixed resumed Claude Code sessions opting out of Claude Code's recorded system prompt when the appended prompt is unchanged ([#13170](https://github.com/getpaseo/paseo/pull/13170) by @sj58320)
- Fixed Codex omitting models returned after the first page when listing available models ([#13204](https://github.com/getpaseo/paseo/pull/13204) by @chanhopk)
- Fixed Codex profiles sharing the same Codex home importing the same session twice or archiving it while another profile still uses it ([#13225](https://github.com/getpaseo/paseo/pull/13225) by @chanhopk)
- Fixed Pi dropping prompts sent during `/compact` when a Pi extension adds a message as compaction ends ([#13265](https://github.com/getpaseo/paseo/pull/13265) by @itssimon)
- Fixed the Antigravity provider staying unavailable after a failed version check until the daemon restarts ([#13197](https://github.com/getpaseo/paseo/pull/13197))
- Fixed restored Antigravity sessions using CLI 1.5.15 or later dropping or merging live updates that arrive right after restore ([#10868](https://github.com/getpaseo/paseo/pull/10868) by @luoph, @RRD-dev)
- Fixed GitHub pull request watches never reporting passing checks when an earlier superseded run was cancelled ([#13321](https://github.com/getpaseo/paseo/pull/13321) by @itssimon)
- Fixed GitHub pull request watches failing to notify the agent when a pull request is removed from the merge queue ([#13322](https://github.com/getpaseo/paseo/pull/13322) by @itssimon)
- Fixed queued `send_agent_prompt` callers never receiving a closed notification when the recipient is archived or deleted before delivery ([#13284](https://github.com/getpaseo/paseo/pull/13284))
- Fixed retrying an idempotent agent creation without a prompt failing when a daemon restart interrupted creation after the agent was saved ([#13262](https://github.com/getpaseo/paseo/pull/13262))
- Fixed deleted workspace labels surviving client catch-up sync after being recolored or renamed only by case ([#13368](https://github.com/getpaseo/paseo/pull/13368) by @Tong-bit-art)
