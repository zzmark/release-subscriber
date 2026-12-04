# Metabase 64.9

[Official changelog](https://www.metabase.com/changelog/64#metabase-649)

## Upgrading | 64.9

### Metabase Open Source | 64.9

- Docker image: [`metabase/metabase:v0.64.9.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.64.9.x/metabase.jar)

### Metabase Enterprise | 64.9

- Docker image: [`metabase/metabase-enterprise:v1.64.9.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.64.9.x/metabase.jar)

## Enhancements | 64.9

### Embedding

- Enforce domain boundaries in allowed iframe host matching [#87466](https://github.com/metabase/metabase/pull/87466)

## Bug fixes | 64.9

### Administration

- Custom maps can’t load GeoJSON from internal hosts since 63.19 and 64.1 [#87819](https://github.com/metabase/metabase/issues/87819)
- enable-encryption fails on a never-encrypted DB [#82786](https://github.com/metabase/metabase/issues/82786)
- SSO users with a password are still blocked from resetting it if they haven’t logged in with it since v58 [#87226](https://github.com/metabase/metabase/issues/87226)

### Database

- sync_schema requests are not coalesced, and run concurrently across instances/pods that share an app DB [#87018](https://github.com/metabase/metabase/issues/87018)
