# Metabase 65.9

[Official changelog](https://www.metabase.com/changelog/65#metabase-659)

## Upgrading | 65.9

### Metabase Open Source | 65.9

- Docker image: [`metabase/metabase:v0.65.9.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.65.9.x/metabase.jar)

### Metabase Enterprise | 65.9

- Docker image: [`metabase/metabase-enterprise:v1.65.9.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.65.9.x/metabase.jar)

## Enhancements | 65.9

### Other

- Refine subscription unsubscribe behavior [#88864](https://github.com/metabase/metabase/pull/88864)

## Bug fixes | 65.9

### Administration

- Cancelling a Cloud migration stops the scheduler and never restarts it [#84138](https://github.com/metabase/metabase/issues/84138)
- Security Center tells admins to “Update to X or later” right after they upgrade to X [#85765](https://github.com/metabase/metabase/issues/85765)

### AI

- v65 backported “Fix classic Copilot Studio MCP query handling” [#89380](https://github.com/metabase/metabase/pull/89380)
- MCP: tool descriptions reference tools that were stripped from the same tools/list response [#82383](https://github.com/metabase/metabase/issues/82383)
- MCP: every tool argument is declared “required” (optional ones as oneOf [T, null]) though omitting them works, so Claude Code cannot call the tools (64.3) [#85089](https://github.com/metabase/metabase/issues/85089)

### Querying

- Nested fields that come from a join or an earlier stage can compile to a column that does not exist [#88106](https://github.com/metabase/metabase/pull/88106)
