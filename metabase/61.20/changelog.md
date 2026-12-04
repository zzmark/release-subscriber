# Metabase 61.20

[Official changelog](https://www.metabase.com/changelog/61#metabase-6120)

## Upgrading | 61.20

### Metabase Open Source | 61.20

- Docker image: [`metabase/metabase:v0.61.20.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.61.20.x/metabase.jar)

### Metabase Enterprise | 61.20

- Docker image: [`metabase/metabase-enterprise:v1.61.20.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.61.20.x/metabase.jar)

## Enhancements | 61.20

### Administration

- Require native query permission to author native query actions through API [#80612](https://github.com/metabase/metabase/pull/80612)
- Add a setting to sign session keys with a server-side secret [#80046](https://github.com/metabase/metabase/pull/80046)
- Adds an additional permission check on test subscription endpoint [#80136](https://github.com/metabase/metabase/pull/80136)
- Require write permission to send notifications and to use inline channels [#80069](https://github.com/metabase/metabase/pull/80069)

### Database

- Reject impersonation role equal to the driver default-role sentinel [#80616](https://github.com/metabase/metabase/pull/80616)

### Embedding

- Embedding now supports specifying multiple fallback fonts, not just a single font [#80442](https://github.com/metabase/metabase/pull/80442)

## Bug fixes | 61.20

### Administration

- Metabot access permissions for “All tenant users” not cleared when switching to group-level permissions [#80394](https://github.com/metabase/metabase/issues/80394)

### Database

- Error saving query execution info: String value is misquoted as identifier [#74468](https://github.com/metabase/metabase/issues/74468)

### Querying

- Fix Mongo native query preview sidebar after default row limit was removed [#80395](https://github.com/metabase/metabase/pull/80395)
