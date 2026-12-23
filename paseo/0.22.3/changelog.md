## 0.22.3 - 2026-12-22

### Added

- Added Claude Opus 5.6 (default, with fast mode) and Claude Sonnet 5.6 to the built-in Claude catalog on Claude Code 2.1.354 or later, marking Opus 5.5 and Sonnet 5.5 as previous releases ([#14389](https://github.com/getpaseo/paseo/pull/14389))

### Changed

- Updated `@anthropic-ai/claude-agent-sdk` from `0.3.326` to `0.3.354`

### Fixed

- Fixed custom Claude models with unrecognized minor versions (such as `claude-opus-5-6`) reverting to the matching major model label in the composer selector after a turn ([#14380](https://github.com/getpaseo/paseo/pull/14380))
- Fixed Mistral Vibe 3.2.7 accounts signed in with OIDC missing from Usage on macOS, Linux, and Windows when using `VIBE_TOKEN_STORE=file` ([#14349](https://github.com/getpaseo/paseo/pull/14349))
