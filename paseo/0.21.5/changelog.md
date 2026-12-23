## 0.21.5 - 2026-12-15

### Fixed

- Fixed tall agent question cards scrolling the question text out of view by making the card scroll internally with **Dismiss** and **Submit** pinned ([#13461](https://github.com/getpaseo/paseo/pull/13461))
- Fixed notices or plugin items arriving mid-stream splitting a streamed assistant reply into separate messages ([#13453](https://github.com/getpaseo/paseo/pull/13453) by @Tong-bit-art)
- Fixed Claude Code sessions failing to start on older or org-managed Claude Code binaries (< 2.1.326) by running Paseo's built-in tools in-process and skipping configured external MCP servers with a warning ([#13361](https://github.com/getpaseo/paseo/pull/13361), [#13427](https://github.com/getpaseo/paseo/pull/13427))
- Fixed OMP agents exiting mid-turn during long streamed replies by requesting delta-only message updates ([#13400](https://github.com/getpaseo/paseo/pull/13400) by @LiebeLee)
- Fixed closing an idle OMP session stopping the shared OMP daemon and breaking transcript persistence for other OMP sessions ([#13404](https://github.com/getpaseo/paseo/pull/13404) by @LiebeLee)
- Fixed plugin copy buttons failing on web UIs served over plain HTTP without the Clipboard API ([#13440](https://github.com/getpaseo/paseo/pull/13440) by @superlikex)
- Fixed the **Installed** plugins tab showing English manifest descriptions instead of localized descriptions and ignoring localized text in search ([#13344](https://github.com/getpaseo/paseo/pull/13344) by @sobamemil)
- Removed the withdrawn Agoragentic entry from **Add provider** ([#13429](https://github.com/getpaseo/paseo/pull/13429))
