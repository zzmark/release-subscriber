## 0.21.0 - 2026-12-11

- **Redesigned mobile sidebar:** The mobile sidebar scrolls as one list with bigger floating capsule controls at the bottom for Search, Settings, More, and long-press `+` recent projects. A calmer top header puts the Paseo lockup alongside one-tap Display and Hosts controls, and native phones get a full-screen Command Center and snappier Settings transitions. ([#12668](https://github.com/getpaseo/paseo/pull/12668), [#12855](https://github.com/getpaseo/paseo/pull/12855), [#12870](https://github.com/getpaseo/paseo/pull/12870), [#12872](https://github.com/getpaseo/paseo/pull/12872), [#12897](https://github.com/getpaseo/paseo/pull/12897), [#12959](https://github.com/getpaseo/paseo/pull/12959), [#12772](https://github.com/getpaseo/paseo/pull/12772))
- **Calmer desktop sidebar and layout:** Core Paseo actions step into a quiet top bar for Search and New workspace with Schedules in the footer, freeing vertical space for your workspaces and plugins. Every built-in theme uses softer three-step borders, and resizes, folds, and Explorer toggles settle in a single frame. ([#12832](https://github.com/getpaseo/paseo/pull/12832), [#12852](https://github.com/getpaseo/paseo/pull/12852), [#12885](https://github.com/getpaseo/paseo/pull/12885), [#12670](https://github.com/getpaseo/paseo/pull/12670))
- **Waiting status and heartbeats:** Agents waiting on background tasks, subagents, or pull request watches now show a Waiting state and count across the sidebar, tabs, and subagent pills. Workspace rows show quiet heartbeat counts, and an in-chat Heartbeats pill shows when the next check will run. ([#12252](https://github.com/getpaseo/paseo/pull/12252), [#12654](https://github.com/getpaseo/paseo/pull/12654), [#12611](https://github.com/getpaseo/paseo/pull/12611) by @mb-dev)
- **Cross-workspace subagent status:** Subagent rows for agents running in another workspace or host now show their workspace, host, pull request, CI checks, and diff stats in place so you can track multi-worktree work without jumping around. ([#12705](https://github.com/getpaseo/paseo/pull/12705))
- **Archived workspaces and agents:** Recover archived workspaces straight from the docked Archived bar at the bottom of the sidebar, and reopen archived agents from each workspace menu or Command Center instead of the retired History page. ([#12569](https://github.com/getpaseo/paseo/pull/12569), [#12572](https://github.com/getpaseo/paseo/pull/12572), [#12583](https://github.com/getpaseo/paseo/pull/12583))
- **Collapsible and flat sidebar views:** Fold Pinned, Workspaces, and Archived sections, or set grouping to None for a flat workspace list sorted by Status or Status change. ([#12255](https://github.com/getpaseo/paseo/pull/12255), [#12560](https://github.com/getpaseo/paseo/pull/12560))
- **Direct New workspace launch:** Opening Paseo or a host with no active workspace now lands directly on New workspace instead of the retired four-card home screen. ([#12873](https://github.com/getpaseo/paseo/pull/12873))
- **Tool policies on every provider:** Preapprove MCP or provider tools and optionally reject unmatched prompts on every agent provider, including Pi, Antigravity, and plugin providers. ([#12531](https://github.com/getpaseo/paseo/pull/12531))
- **Required daemon plugins:** Mark critical plugins as required so the daemon refuses to start or stops cleanly if one fails to load or exits. ([#12701](https://github.com/getpaseo/paseo/pull/12701) by @clkao)
- **Plugin SDK additions:** Plugins can now switch their own sidebar views, read host font scales, render project icons, send notifications from agent tools, and return cleanup functions from subscriptions. ([#12882](https://github.com/getpaseo/paseo/pull/12882), [#12883](https://github.com/getpaseo/paseo/pull/12883), [#12587](https://github.com/getpaseo/paseo/pull/12587), [#12585](https://github.com/getpaseo/paseo/pull/12585))
- **Nikus dark theme:** Bundled from a calm theme @nikuscs shared in Discord `#showcase`, Nikus brings warm charcoal surfaces, cream text, and muted gold accents as a built-in dark theme. ([#12813](https://github.com/getpaseo/paseo/pull/12813) by @nikuscs)

<details>
<summary>All changes</summary>

### Security

- Restricted local-credential authentication to direct loopback and local IPC connections, rejecting local credentials on relay, Hub and non-loopback connections ([#12823](https://github.com/getpaseo/paseo/pull/12823) by @muyeyy)
- Authenticated agent MCP requests with per-agent capability tokens instead of a shared daemon token and query parameter ([#12599](https://github.com/getpaseo/paseo/pull/12599))
- Enforced caller permission ceilings and serialized updates when connecting or updating Hub relationship permissions ([#12826](https://github.com/getpaseo/paseo/pull/12826) by @Brandon168, @DXlaboratory)
- Sent a SHA-256 key fingerprint instead of the raw daemon pairing public key during Hub enrollment ([#12825](https://github.com/getpaseo/paseo/pull/12825) by @denis-spirin, @DogukanK)
- Applied daemon-state path guards to automatic and on-demand project icon lookups ([#12818](https://github.com/getpaseo/paseo/pull/12818) by @muyeyy)
- Preserved untrusted-source provenance across retained fork pull request branches so checking out or branching off them keeps the setup approval gate active ([#12819](https://github.com/getpaseo/paseo/pull/12819) by @freedom2132)
- Resolved bare command names on Windows strictly from `PATH` and restricted `cmd.exe` fallbacks to built-in shell commands ([#12820](https://github.com/getpaseo/paseo/pull/12820) by @freedom2132, @Brandon168)
- Rejected invalid upload frame sequences and verified the final uploaded file size and regular-file type on disk before confirming success ([#12711](https://github.com/getpaseo/paseo/pull/12711) by @jasonhnd)

### Added

- Added **Remove project** in Project settings ([#12897](https://github.com/getpaseo/paseo/pull/12897))

### Improved

- Reduced redundant Git, provider and usage subprocess calls in the daemon and bounded long-lived server caches ([#12835](https://github.com/getpaseo/paseo/pull/12835))
- Accelerated opening image-heavy chats on Android by decoding binary WebSocket payloads natively, deduplicating cached previews and reading image dimensions without full bitmap decodes on the UI thread ([#12714](https://github.com/getpaseo/paseo/pull/12714))
- Reduced background UI updates in the app shell and sidebar by isolating overlay subscriptions, lazy-mounting closed sheets and skipping sidebar work while the drawer is closed ([#12869](https://github.com/getpaseo/paseo/pull/12869), [#12867](https://github.com/getpaseo/paseo/pull/12867), [#12863](https://github.com/getpaseo/paseo/pull/12863))
- Replaced bordered sidebar empty-state cards with borderless action rows aligned to workspace rows ([#12853](https://github.com/getpaseo/paseo/pull/12853))
- Rendered the desktop sidebar Usage row at its settled height from the first frame using a skeleton placeholder while connecting, and offered Usage once in the footer ([#12598](https://github.com/getpaseo/paseo/pull/12598))
- Matched sidebar section title font weight to sidebar navigation items ([#12651](https://github.com/getpaseo/paseo/pull/12651))
- Spaced workspace row badges evenly without separator dots ([#12577](https://github.com/getpaseo/paseo/pull/12577))

### Changed

- Removed the global **History** page in favor of the sidebar **Archived** section and workspace-scoped **Archived agents**, redirecting legacy `/sessions` links to the host or workspace view ([#12583](https://github.com/getpaseo/paseo/pull/12583))

### Plugins

- Returned `{ status: "suppressed", reason: "focused" }` from `server.notifications.send` without consuming the deduplication key when the user is already viewing that agent ([#12586](https://github.com/getpaseo/paseo/pull/12586))
- Added `@types/node` to `paseo plugin init` scaffolds and a `--server-only` flag for daemon-only plugins ([#12566](https://github.com/getpaseo/paseo/pull/12566))
- Made plugin schemas and client contribution validation forward-compatible so unrecognized future fields or contributions warn and skip only the affected item ([#12874](https://github.com/getpaseo/paseo/pull/12874))
- Preserved `requirements.app` and Git `artifact.tag` in plugin registry listings, displayed `requirements.app` in the app gallery and resolved registry categories dynamically ([#12881](https://github.com/getpaseo/paseo/pull/12881))
- Anchored client plugin lifetimes, queries and active subscriptions to the host ID so plugins stay mounted across connection failovers and swaps ([#12827](https://github.com/getpaseo/paseo/pull/12827))
- Fixed the selected plugin theme falling back to the System theme on app start and disconnects while plugin catalogs load ([#6524](https://github.com/getpaseo/paseo/pull/6524) by @truelecter)
- Fixed plugin ACP providers keeping a permission request pending after the agent marks its tool call `completed` or `failed` ([#12720](https://github.com/getpaseo/paseo/pull/12720) by @KYN4)
- Fixed `Cmd+L` failing to focus an embedded `<AgentChat>` composer on a plugin screen before clicking inside it ([#12709](https://github.com/getpaseo/paseo/pull/12709) by @omercnet)

### Fixed

- Fixed **Reload agent** reporting history divergence and skipping external turns on Claude Code sessions after switching models through Paseo ([#12896](https://github.com/getpaseo/paseo/pull/12896))
- Fixed finished Claude Code background subagents ending on `SubagentHandback` staying marked as **Running** after session replay when the parent transcript has no completion notice ([#12802](https://github.com/getpaseo/paseo/pull/12802))
- Fixed Claude Code sessions forked in Claude Desktop being hidden from **Import session** or opening the parent transcript instead of their own turns ([#12773](https://github.com/getpaseo/paseo/pull/12773))
- Fixed re-importing an archived foreground session skipping newer turns added externally on disk ([#12774](https://github.com/getpaseo/paseo/pull/12774))
- Fixed `AbortSignal` listener leaks, redundant subagent HTTP polling and daemon worker out-of-memory crashes on OpenCode v2 sessions with multiple active or historical subagents ([#12828](https://github.com/getpaseo/paseo/pull/12828))
- Fixed idle runtime cleanup failing to collect settled `error`-state agents and blocking cleanup of their idle parent sessions ([#12842](https://github.com/getpaseo/paseo/pull/12842) by @sheng143998)
- Fixed idle agents with active pull request or merge request watches appearing finished instead of showing **Waiting** status ([#12652](https://github.com/getpaseo/paseo/pull/12652))
- Fixed queued message promotions causing chat layout jumps, idle flashes and attaching the first queued message's images to later text-only messages in the same batch ([#12571](https://github.com/getpaseo/paseo/pull/12571))
- Fixed clicking a `paseo://` link to an archived agent failing to keep its tab open ([#12661](https://github.com/getpaseo/paseo/pull/12661))
- Fixed `daemon-worker` spinning at ~100% of one CPU core on Windows after a watched workspace or project directory is deleted ([#12786](https://github.com/getpaseo/paseo/pull/12786) by @matchy233)
- Fixed large working trees exceeding 250,000 entries on Windows and macOS permanently falling back to Git polling and rescanning repeatedly ([#11399](https://github.com/getpaseo/paseo/pull/11399) by @alchemyyy, @jamescordrey-ops)
- Fixed Windows repositories getting duplicate `.git` metadata watchers when workspace paths differ only in letter case ([#12286](https://github.com/getpaseo/paseo/pull/12286) by @stv1024)
- Fixed `paseo daemon start` and worker restarts opening a visible console window on Windows ([#12418](https://github.com/getpaseo/paseo/pull/12418) by @ArcticLampyrid, @vrckstr)
- Fixed the **Files** panel hiding readable sibling entries when one item in a directory returns `EACCES` or `EPERM` ([#12388](https://github.com/getpaseo/paseo/pull/12388))
- Fixed launching Paseo Desktop with a folder path dropping or misrouting the folder before host startup and connection completed ([#12663](https://github.com/getpaseo/paseo/pull/12663) by @matchy233)
- Fixed clicking an agent's Markdown link to a file or folder path containing spaces doing nothing ([#12784](https://github.com/getpaseo/paseo/pull/12784) by @sj58320)
- Fixed clicking an image inside a Markdown table header or cell failing to open the image viewer on web and desktop ([#12808](https://github.com/getpaseo/paseo/pull/12808))
- Fixed tapping a diff line on touch web immediately dismissing the newly opened review comment sheet ([#12910](https://github.com/getpaseo/paseo/pull/12910))
- Fixed swiping left to close the mobile sidebar scrolling the sidebar list on the same touch on Android and iOS ([#12958](https://github.com/getpaseo/paseo/pull/12958))
- Fixed the tool call sheet's error output sitting behind the Android navigation bar ([#12936](https://github.com/getpaseo/paseo/pull/12936))
- Fixed question forms overwriting answers when two questions share the same header ([#12907](https://github.com/getpaseo/paseo/pull/12907) by @puchkoff)
- Fixed settings rows crushing labels or wrapping controls prematurely on narrow mobile and desktop split-pane widths ([#12830](https://github.com/getpaseo/paseo/pull/12830))
- Fixed opening the sidebar drawer over **Settings** on compact layouts navigating back to the underlying workspace ([#12858](https://github.com/getpaseo/paseo/pull/12858))
- Fixed sidebar archive Undo toasts and selection bars jumping downward on the first frame of fade-out on Android ([#12812](https://github.com/getpaseo/paseo/pull/12812))
- Fixed the bundled `paseo` skill naming `featureValues` instead of `options` and omitting `systemPrompt` for `list_profiles` profile fields ([#12076](https://github.com/getpaseo/paseo/pull/12076) by @puchkoff)

</details>
