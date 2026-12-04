# Metabase 65.8

[Official changelog](https://www.metabase.com/changelog/65#metabase-658)

## Upgrading | 65.8

### Metabase Open Source | 65.8

- Docker image: [`metabase/metabase:v0.65.8.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.65.8.x/metabase.jar)

### Metabase Enterprise | 65.8

- Docker image: [`metabase/metabase-enterprise:v1.65.8.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.65.8.x/metabase.jar)

## Bug fixes | 65.8

### Administration

- Un-hiding a table breaks serialization imports [#77628](https://github.com/metabase/metabase/issues/77628)
- Security Center updates `last_checked_at` even if advisories failed to fetch, ignores failures [#86907](https://github.com/metabase/metabase/issues/86907)

### Performance

- Fix Postgres stage CTE regressions [#87946](https://github.com/metabase/metabase/pull/87946)

### Other

- v0.64: saving a question with legacy revisions creates no revision; GET /api/revision returns 500 (card_schema upgrade on revision snapshot) [#86251](https://github.com/metabase/metabase/issues/86251)
