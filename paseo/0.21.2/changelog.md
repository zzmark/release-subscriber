## 0.21.2 - 2026-12-13

- **Archived tab in Command Center:** Archived workspaces and agents now share one Command Center tab, opened from the Archived button in the sidebar footer. ([#13053](https://github.com/getpaseo/paseo/pull/13053), [#13117](https://github.com/getpaseo/paseo/pull/13117))
- **Link destinations on hover:** On desktop and web, hovering or tabbing to a chat link shows where it goes. ([#13047](https://github.com/getpaseo/paseo/pull/13047))
- **Outline for long chats:** On desktop and web, chats with more than 24 prompts get a compact outline rail with a scrollable list of prompts. ([#12895](https://github.com/getpaseo/paseo/pull/12895))

<details>
<summary>All changes</summary>

### Security

- Updated Paseo Desktop to Electron 44.12.2 for upstream security fixes and current timezone data, which also corrects times shown one hour early in America/Vancouver ([#12622](https://github.com/getpaseo/paseo/pull/12622))
- Updated `ws` to 8.23.2, `undici` to 7.30.5 and `body-parser` to 1.20.9, and moved the Docker image to Node 22.24.0 ([#12976](https://github.com/getpaseo/paseo/pull/12976))
- Updated `@modelcontextprotocol/sdk` to 1.32.2, which follows HTTP and SSE MCP redirects only within the same origin ([#12976](https://github.com/getpaseo/paseo/pull/12976))
- Built the Docker image's daemon dependencies from the repository lockfile instead of resolving them from the npm registry at build time ([#13084](https://github.com/getpaseo/paseo/pull/13084))
- Pinned the dependencies of the published `@getpaseo/*` packages to exact versions ([#12967](https://github.com/getpaseo/paseo/pull/12967))
- Required fork details from GitHub, GitLab and Gitea before checking out a pull or merge request, and looked up Gitea pull requests correctly on instances served under a sub-path ([#13068](https://github.com/getpaseo/paseo/pull/13068))
- Stopped writing OpenCode runtime setting values, including provider environment values, to the daemon log when requested settings differ from the running OpenCode server ([#13067](https://github.com/getpaseo/paseo/pull/13067))
- Stopped the daemon from starting when `PASEO_RELAY_USE_TLS` or `PASEO_RELAY_PUBLIC_USE_TLS` has an unrecognized value or `PASEO_PASSWORD` is only whitespace ([#13069](https://github.com/getpaseo/paseo/pull/13069))
- Removed the unused `/public` static file route from the daemon ([#13070](https://github.com/getpaseo/paseo/pull/13070))

### Added

- Added the usage summary to the mobile sidebar ([#13045](https://github.com/getpaseo/paseo/pull/13045))
- Added the `queue` option to `send_agent_prompt` calls from top-level MCP clients ([#12431](https://github.com/getpaseo/paseo/pull/12431) by @djbclark)

### Improved

- Showed a running turn's work in an expanded summary under the prompt, so tool call rows no longer regroup while the agent works ([#12983](https://github.com/getpaseo/paseo/pull/12983))
- Stopped re-downloading unchanged images when switching tabs, reloading the app or reopening chats and file previews ([#13005](https://github.com/getpaseo/paseo/pull/13005))

### Plugins

- Moved the exact `zod` peer dependency of `@getpaseo/plugin` from 4.4.3 to 4.6.7, the version npm installs of Paseo already run ([#9260](https://github.com/getpaseo/paseo/pull/9260) by @Brandon168)
- Fixed plugin sidebar views on phones extending under the floating Search, Settings, More and `+` controls ([#13046](https://github.com/getpaseo/paseo/pull/13046))
- Fixed the desktop and web app freezing when a plugin's modal opens while a Paseo sheet, menu or Command Center is open ([#13076](https://github.com/getpaseo/paseo/pull/13076) by @cat0825)

### Fixed

- Fixed **Remove project** and **Archive workspace** stopping running agents without a confirmation that says so ([#13043](https://github.com/getpaseo/paseo/pull/13043))
- Fixed Enter not sending messages in narrow desktop and web windows ([#12055](https://github.com/getpaseo/paseo/pull/12055) by @palagm)
- Fixed Command Center search flashing results or showing **No matches** while archived workspaces are still loading ([#12973](https://github.com/getpaseo/paseo/pull/12973))
- Fixed the chat jumping when a follow-up sent during a running turn starts a new turn ([#13058](https://github.com/getpaseo/paseo/pull/13058))
- Fixed the model button in narrow composers on iPad and desktop split panes opening a clipped model picker without Thinking or Mode controls ([#13113](https://github.com/getpaseo/paseo/pull/13113))
- Fixed agent records being left zero-filled after an OS crash or power loss, which hid those agents from the list ([#13042](https://github.com/getpaseo/paseo/pull/13042))
- Fixed Changes file actions and forge links using wrong paths in workspaces opened from a repository subdirectory or through a symlink ([#8574](https://github.com/getpaseo/paseo/pull/8574) by @3ae3ae)
- Fixed Codex sleep steps missing from the chat timeline ([#13088](https://github.com/getpaseo/paseo/pull/13088))
- Fixed agents keeping the voice mode prompt and tool policy after voice mode was turned off while their provider session had closed ([#13006](https://github.com/getpaseo/paseo/pull/13006) by @hellozhangran)
- Fixed Pi agents in voice mode failing to call the `speak` tool ([#13037](https://github.com/getpaseo/paseo/pull/13037))
- Fixed worktree creation failing when a worktree manager such as GitButler already copied symlinks listed in `.worktreeinclude` ([#13024](https://github.com/getpaseo/paseo/pull/13024) by @Abulkosim)
- Fixed the Android app crashing at random while the screen updates ([#13116](https://github.com/getpaseo/paseo/pull/13116))
- Fixed the Android app crashing when folding, unfolding or rotating the device or changing theme ([#12348](https://github.com/getpaseo/paseo/pull/12348) by @Frostbyrne)
- Fixed the Android app crashing on a theme change after closing a terminal or file tab that was still loading ([#13090](https://github.com/getpaseo/paseo/pull/13090))
- Fixed the Android app crashing when sent to the background with a large workspace open ([#13092](https://github.com/getpaseo/paseo/pull/13092))
- Fixed the Android app crashing on malformed multi-touch events while scrolling a chat ([#13089](https://github.com/getpaseo/paseo/pull/13089))
- Fixed the Android app closing when a project, site or provider icon contains an invalid SVG length or path ([#12644](https://github.com/getpaseo/paseo/pull/12644))
- Fixed iOS and iPadOS direct connections to a bracketed IPv6 daemon address failing with HTTP 403 ([#12995](https://github.com/getpaseo/paseo/pull/12995) by @Kh05ifr4nD)
- Fixed every remote workspace browser tab failing on macOS when another `lsof` comes before `/usr/sbin/lsof` on `PATH` ([#12993](https://github.com/getpaseo/paseo/pull/12993) by @Abulkosim)
- Fixed some sites blocking the Desktop browser tab because its user agent named Paseo and Electron ([#12914](https://github.com/getpaseo/paseo/pull/12914) by @drzfan)

</details>
