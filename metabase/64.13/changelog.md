# Metabase 64.13

[Official changelog](https://www.metabase.com/changelog/64#metabase-6413)

## Upgrading | 64.13

### Metabase Open Source | 64.13

- Docker image: [`metabase/metabase:v0.64.13.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.64.13.x/metabase.jar)

### Metabase Enterprise | 64.13

- Docker image: [`metabase/metabase-enterprise:v1.64.13.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.64.13.x/metabase.jar)

## Enhancements | 64.13

### Administration

- Saved SMTP passwords are reused only when the host, port, security mode and username are unchanged. [#90659](https://github.com/metabase/metabase/pull/90659)
- Security Center is now available on trial subscriptions. [#90322](https://github.com/metabase/metabase/pull/90322)
- Add admin-write-public-read setting visibility and refuse disabled password login earlier [#89661](https://github.com/metabase/metabase/pull/89661)

## Bug fixes | 64.13

### Administration

- Env var with alphanumeric segment gets mistranslated and shows as unset or reads wrong value [#83713](https://github.com/metabase/metabase/issues/83713)

### Performance

- Query-execution log export loads a whole month into memory and OOM-kills pods [#90006](https://github.com/metabase/metabase/pull/90006)

### Querying

- question pegs metabase CPU for 10 hours even though MB_DB_QUERY_TIMEOUT_MINUTES is default 20 minutes [#80261](https://github.com/metabase/metabase/issues/80261)
