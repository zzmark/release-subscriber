# Metabase 64.10

[Official changelog](https://www.metabase.com/changelog/64#metabase-6410)

## Upgrading | 64.10

### Metabase Open Source | 64.10

- Docker image: [`metabase/metabase:v0.64.10.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.64.10.x/metabase.jar)

### Metabase Enterprise | 64.10

- Docker image: [`metabase/metabase-enterprise:v1.64.10.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.64.10.x/metabase.jar)

## Bug fixes | 64.10

### Administration

- Un-hiding a table breaks serialization imports [#77628](https://github.com/metabase/metabase/issues/77628)
- Security Center updates `last_checked_at` even if advisories failed to fetch, ignores failures [#86907](https://github.com/metabase/metabase/issues/86907)

### AI

- MCP `tools/list`: optional tool arguments are declared `required` and typed as `oneOf: [T, null]`, which makes `execute_sql` impossible to run from clients that omit falsy values [#87066](https://github.com/metabase/metabase/issues/87066)

### Other

- v0.64: saving a question with legacy revisions creates no revision; GET /api/revision returns 500 (card_schema upgrade on revision snapshot) [#86251](https://github.com/metabase/metabase/issues/86251)
- Data Studio find & replace breaks SQL Question by leaving references to old table name as-is [#83275](https://github.com/metabase/metabase/issues/83275)
