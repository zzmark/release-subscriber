## 0.20.2 - 2026-12-08

### Fixed

- Fixed agents in supervised modes (such as Claude `auto`, `default`, or `acceptEdits`) being blocked from creating Pi or cross-provider agents through MCP tools, leaving cross-agent approval to the caller's harness while keeping self-escalation blocked ([#12446](https://github.com/getpaseo/paseo/pull/12446))
