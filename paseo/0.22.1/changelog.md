## 0.22.1 - 2026-12-19

### Fixed

- Fixed the Antigravity provider connection closing, which interrupted every Antigravity agent, when resuming a session with nested subagents ([#14026](https://github.com/getpaseo/paseo/pull/14026))
- Fixed the Antigravity provider connection closing when a subagent is closed while its own subagent is still being discovered ([#14063](https://github.com/getpaseo/paseo/pull/14063))
- Fixed Markdown text in iOS and Android chat messages briefly rendering blank when messages first appear ([#13974](https://github.com/getpaseo/paseo/pull/13974))
- Fixed iOS and Android chats flashing a blank viewport when switching to a cached chat that is behind ([#14005](https://github.com/getpaseo/paseo/pull/14005))
- Fixed chats jumping to an older turn before showing the latest messages when switching to a cached chat that is more than one page behind ([#14005](https://github.com/getpaseo/paseo/pull/14005))
- Fixed `Cannot find module 'zod-aot'` type errors when type-checking plugins that use `@getpaseo/plugin` or `@getpaseo/protocol` 0.22.0 ([#14061](https://github.com/getpaseo/paseo/pull/14061))
