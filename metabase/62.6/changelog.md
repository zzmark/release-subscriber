# Metabase 62.6

[Official changelog](https://www.metabase.com/changelog/62#metabase-626)

## Upgrading | 62.6

### Metabase Open Source | 62.6

- Docker image: [`metabase/metabase:v0.62.6.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.62.6.x/metabase.jar)

### Metabase Enterprise | 62.6

- Docker image: [`metabase/metabase-enterprise:v1.62.6.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.62.6.x/metabase.jar)

## Enhancements | 62.6

**Embedding**

- Remove the `latest` tag for SDK v62 release workflow ([#77976](https://github.com/metabase/metabase/issues/77976))
- feat: simplify SDK release process and checklist maintenance ([#77537](https://github.com/metabase/metabase/issues/77537))

**Other**

- Backport “Better destination-db errors” ([#77892](https://github.com/metabase/metabase/issues/77892))
- Set enablePutGet as a Snowflake connection property ([#77731](https://github.com/metabase/metabase/issues/77731))
- [BOT-1840] Drop visualizer bespoke search index cols ([#77684](https://github.com/metabase/metabase/issues/77684))
- Truncate data_type in BigQuery describe-fields SQL to prevent sync OOM ([#78069](https://github.com/metabase/metabase/issues/78069))
- Reset undecryptable rows to an empty value instead of aborting the entire decryption process ([#78383](https://github.com/metabase/metabase/issues/78383))

## Bug fixes | 62.6

**Other**

- Subscriptions Fail to Send after Default Filter Value is Removed from String Filters ([#76854](https://github.com/metabase/metabase/issues/76854))
