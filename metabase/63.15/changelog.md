# Metabase 63.15

[Official changelog](https://www.metabase.com/changelog/63#metabase-6315)

## Upgrading | 63.15

### Metabase Open Source | 63.15

- Docker image: [`metabase/metabase:v0.63.15.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.63.15.x/metabase.jar)

### Metabase Enterprise | 63.15

- Docker image: [`metabase/metabase-enterprise:v1.63.15.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.63.15.x/metabase.jar)

## Enhancements | 63.15

### Administration

- Require native query permission to author native query actions through API [#80612](https://github.com/metabase/metabase/pull/80612)
- Add a setting to sign session keys with a server-side secret [#80046](https://github.com/metabase/metabase/pull/80046)
- Adds an additional permission check on test subscription endpoint [#80136](https://github.com/metabase/metabase/pull/80136)

### Embedding

- Allow embedding sdk target for saml popups [#80479](https://github.com/metabase/metabase/pull/80479)
- Embedding now supports specifying multiple fallback fonts, not just a single font [#80442](https://github.com/metabase/metabase/pull/80442)

## Bug Fixes | 63.15

### Administration

- Metabot access permissions for “All tenant users” not cleared when switching to group-level permissions [#80394](https://github.com/metabase/metabase/issues/80394)
- Reject impersonation role equal to the driver default-role sentinel [#80616](https://github.com/metabase/metabase/pull/80616)
- Require write permission to send notifications and to use inline channels [#80069](https://github.com/metabase/metabase/pull/80069)

### Database

- Fix Mongo native query preview sidebar after removal of default row limit [#80395](https://github.com/metabase/metabase/pull/80395)

### Operation

- Error saving query execution info: String value is misquoted as identifier [#74468](https://github.com/metabase/metabase/issues/74468)
- Serialization imports to an older Metabase version can break content with no warning [#78849](https://github.com/metabase/metabase/issues/78849)
