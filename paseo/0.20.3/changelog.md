## 0.20.3 - 2026-12-09

### Added

- Added pinning for usage balances such as Claude extra usage, Codex credits and OpenRouter spend, with the sidebar usage summary wrapping onto a second line when they do not fit ([#12518](https://github.com/getpaseo/paseo/pull/12518))
- Added the MCP server and tool name to MCP tool calls and approval cards for Claude, Codex, OpenCode, Pi, OMP and ACP providers such as Antigravity ([#12492](https://github.com/getpaseo/paseo/pull/12492))

### Improved

- Improved Android dictation transcripts by recording in speech-recognition mode instead of voice-call mode ([#12660](https://github.com/getpaseo/paseo/pull/12660))
- Sped up opening and reloading long Claude sessions with many tool calls ([#12467](https://github.com/getpaseo/paseo/pull/12467) by @SirisZheng)
- Sped up Pi and OMP session listing in Import session by skipping session files from other workspaces ([#12507](https://github.com/getpaseo/paseo/pull/12507) by @royenheart)
- Kept the last usage reading on screen instead of an error while a usage source is briefly rate limited, and polled Claude usage less often ([#12346](https://github.com/getpaseo/paseo/pull/12346))

### Changed

- Changed the docked sidebar to open a workspace when you press the mouse button instead of when you release it ([#12323](https://github.com/getpaseo/paseo/pull/12323))
- Changed the `list_agents` and `list_workspaces` MCP tools to return short, searchable results from the whole host, with full workspace details in the new `inspect_workspace` tool ([#12224](https://github.com/getpaseo/paseo/pull/12224))

### Plugins

- Added `client.addChatFooterItem` so plugins can render items at the bottom of an agent chat ([#12336](https://github.com/getpaseo/paseo/pull/12336) by @RRD-dev, @luoph)
- Fixed parent agents waking for a child's permission request that a plugin already answered ([#12625](https://github.com/getpaseo/paseo/pull/12625) by @revitteth)
- Fixed one agent's plugin notifications deduplicating or rate limiting another agent's notifications ([#12565](https://github.com/getpaseo/paseo/pull/12565))
- Fixed plugins restarting after browser Back or Forward navigation on web ([#11916](https://github.com/getpaseo/paseo/pull/11916) by @tomgrin10)

### Fixed

- Fixed Codex agents refusing new prompts after a Stop that Codex did not finish, and made a second Stop end the stuck Codex process ([#12505](https://github.com/getpaseo/paseo/pull/12505) by @michaelmwu, @thomasvan)
- Fixed the app ignoring OS light and dark changes on web and desktop after switching back to the System theme ([#12563](https://github.com/getpaseo/paseo/pull/12563))
- Fixed opening a workspace from History or New workspace on web and desktop jumping back to the previous workspace ([#12521](https://github.com/getpaseo/paseo/pull/12521))
- Fixed display math rendering as raw TeX split into headings and lists when a line in the formula is `=` or starts with `+` ([#12556](https://github.com/getpaseo/paseo/pull/12556) by @sj58320)
- Fixed the Context window hover card staying on screen after switching tabs ([#11264](https://github.com/getpaseo/paseo/pull/11264) by @Kel077)
- Fixed long commit lists in Changes overflowing the panel instead of scrolling ([#11176](https://github.com/getpaseo/paseo/pull/11176) by @HuyNong)
- Fixed the review `+` appearing on a pinned file header in the Changes diff ([#12272](https://github.com/getpaseo/paseo/pull/12272) by @ykakade)
- Fixed dragging a tab over a browser page in Desktop losing the drag, so dropping it there now splits the pane ([#12378](https://github.com/getpaseo/paseo/pull/12378))
- Fixed the file explorer listing symlinked folders, such as `/tmp` on macOS, as files ([#12503](https://github.com/getpaseo/paseo/pull/12503) by @2214962083)
- Fixed Add project search returning nothing until timeout when it reaches a folder whose read never returns, such as a dead network mount ([#11690](https://github.com/getpaseo/paseo/pull/11690))
- Fixed OpenCode v2 agents running Paseo tools without asking when an `ask` permission rule applies ([#12447](https://github.com/getpaseo/paseo/pull/12447))
- Fixed Codex commands that exit with a nonzero code showing `Tool call failed` instead of the exit code ([#8537](https://github.com/getpaseo/paseo/pull/8537) by @3ae3ae)
- Fixed a denied Codex command or patch showing two failed rows in the chat ([#12374](https://github.com/getpaseo/paseo/pull/12374) by @ragokan)
- Fixed Codex offering a reasoning effort that the selected model does not support ([#12406](https://github.com/getpaseo/paseo/pull/12406) by @pumpkinzomb)
- Fixed reloading a Codex agent failing before its first prompt ([#12401](https://github.com/getpaseo/paseo/pull/12401) by @Ben-Daming)
- Fixed archived Codex agents showing thinking `auto` instead of their saved level after their history is read ([#12459](https://github.com/getpaseo/paseo/pull/12459) by @camerontaylor)
- Fixed Thinking panels growing by a blank line before the next paragraph streams in ([#12385](https://github.com/getpaseo/paseo/pull/12385) by @squizzi)
- Fixed voice playback running slow and low when an OpenAI-compatible TTS server returns PCM audio at a sample rate other than 24 kHz ([#12627](https://github.com/getpaseo/paseo/pull/12627) by @attacco)
- Fixed Create MR reporting a failure on self-managed GitLab instances that return merge request URLs without `/-/` ([#12597](https://github.com/getpaseo/paseo/pull/12597))
- Fixed failed worktree setup commands with large output writing huge lines to the daemon log ([#12525](https://github.com/getpaseo/paseo/pull/12525))
- Fixed archiving a worktree leaving its empty folder behind after a Git error ([#12476](https://github.com/getpaseo/paseo/pull/12476))
- Fixed February 29 schedules failing to save when the next leap day is more than a year away ([#12420](https://github.com/getpaseo/paseo/pull/12420) by @Mar-garet)
- Fixed archived background and internal agents appearing in Import session ([#12352](https://github.com/getpaseo/paseo/pull/12352) by @xluos)
- Fixed Import session requesting the previous page size after the search or folder changes ([#12416](https://github.com/getpaseo/paseo/pull/12416) by @royenheart)
- Fixed retired `paseo-loop` skill copies staying installed by offering to remove them when you save Choose skills ([#12475](https://github.com/getpaseo/paseo/pull/12475) by @ragokan)
- Fixed untranslated launch options, daemon stop warning and settings strings in Korean ([#12371](https://github.com/getpaseo/paseo/pull/12371) by @abruption)
- Fixed failed agent creation reporting error code `unknown` instead of the specific error code ([#12485](https://github.com/getpaseo/paseo/pull/12485))
