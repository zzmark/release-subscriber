# Metabase 65.7

Source: [Official changelog](https://www.metabase.com/changelog/65#metabase-657)

## Upgrading | 65.7

### Metabase Open Source | 65.7

- Docker image: [`metabase/metabase:v0.65.7.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.65.7.x/metabase.jar)

### Metabase Enterprise | 65.7

- Docker image: [`metabase/metabase-enterprise:v1.65.7.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.65.7.x/metabase.jar)

## Enhancements | 65.7

### Embedding

- Enforce domain boundaries in allowed iframe host matching [#87466](https://github.com/metabase/metabase/pull/87466)

## Bug fixes | 65.7

### Administration

- Custom maps can’t load GeoJSON from internal hosts since 63.19 and 64.1 [#87819](https://github.com/metabase/metabase/issues/87819)
- enable-encryption fails on a never-encrypted DB [#82786](https://github.com/metabase/metabase/issues/82786)
- SSO users with a password are still blocked from resetting it if they haven’t logged in with it since v58 [#87226](https://github.com/metabase/metabase/issues/87226)

### Database

- sync_schema requests are not coalesced, and run concurrently across instances/pods that share an app DB [#87018](https://github.com/metabase/metabase/issues/87018)
- Upgrade the MongoDB Java driver to 5.12+ for full MongoDB 9.0 compatibility [#87472](https://github.com/metabase/metabase/issues/87472)

### AI

- MCP `tools/list`: optional tool arguments are declared `required` and typed as `oneOf: [T, null]`, which makes `execute_sql` impossible to run from clients that omit falsy values [#87066](https://github.com/metabase/metabase/issues/87066)
- Narrow OAuth refresh scope like authorize; answer invalid_scope on rejection [#84704](https://github.com/metabase/metabase/pull/84704)

### Querying

- Questions built on a model that joins multi-stage saved questions are 1,000x+ slower in v1.65 [#87571](https://github.com/metabase/metabase/issues/87571)

### Other

- Bind the MCP resource on refreshes without scope [#87719](https://github.com/metabase/metabase/pull/87719)
