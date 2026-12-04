# Metabase 62.18

[Official changelog](https://www.metabase.com/changelog/62#metabase-6218)

## Upgrading | 62.18

### Metabase Open Source | 62.18

- Docker image: [`metabase/metabase:v0.62.18.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.62.18.x/metabase.jar)

### Metabase Enterprise | 62.18

- Docker image: [`metabase/metabase-enterprise:v1.62.18.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.62.18.x/metabase.jar)

## Enhancements | 62.18

### Administration

- Require native query permission to author native query actions through API [#80612](https://github.com/metabase/metabase/pull/80612)
- Adds an additional permission check on test subscription endpoint [#80136](https://github.com/metabase/metabase/pull/80136)

### Database

- Reject impersonation role equal to the driver default-role sentinel [#80616](https://github.com/metabase/metabase/pull/80616)

### Embedding

- Embedding now supports specifying multiple fallback fonts, not just a single font [#80442](https://github.com/metabase/metabase/pull/80442)

## Bug fixes | 62.18

### Administration

- Require write permission to send notifications and to use inline channels [#80069](https://github.com/metabase/metabase/pull/80069)

### Database

- Error saving query execution info: String value is misquoted as identifier [#74468](https://github.com/metabase/metabase/issues/74468)

### Operation

- Serialization imports to an older Metabase version can break content with no warning [#78849](https://github.com/metabase/metabase/issues/78849)

### Querying

- Fix Mongo native query preview sidebar after removal of default row limit [#80395](https://github.com/metabase/metabase/pull/80395)

### Uncategorized

- Metabot access permissions for “All tenant users” not cleared when switching to group-level permissions [#80394](https://github.com/metabase/metabase/issues/80394)
