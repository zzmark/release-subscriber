# Metabase 64.11

[Official changelog](https://www.metabase.com/changelog/64#metabase-6411)

## Upgrading | 64.11

### Metabase Open Source | 64.11

- Docker image: [`metabase/metabase:v0.64.11.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.64.11.x/metabase.jar)

### Metabase Enterprise | 64.11

- Docker image: [`metabase/metabase-enterprise:v1.64.11.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.64.11.x/metabase.jar)

## Enhancements | 64.11

### Other

- Refine subscription unsubscribe behavior [#88864](https://github.com/metabase/metabase/pull/88864)

## Bug fixes | 64.11

### Administration

- Stop the setup guide from overwriting another group’s sandbox [#87999](https://github.com/metabase/metabase/pull/87999)
- Security Center tells admins to “Update to X or later” right after they upgrade to X [#85765](https://github.com/metabase/metabase/issues/85765)

### AI

- MCP: every tool argument is declared “required” (optional ones as oneOf [T, null]) though omitting them works, so Claude Code cannot call the tools (64.3) [#85089](https://github.com/metabase/metabase/issues/85089)

### Querying

- Nested fields that come from a join or an earlier stage can compile to a column that does not exist [#88106](https://github.com/metabase/metabase/pull/88106)

### Other

- v0.64: saving a question with legacy revisions creates no revision; GET /api/revision returns 500 (card_schema upgrade on revision snapshot) [#86251](https://github.com/metabase/metabase/issues/86251)
