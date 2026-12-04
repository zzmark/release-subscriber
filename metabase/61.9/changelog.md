# Metabase 61.9

[Official changelog](https://www.metabase.com/changelog/61#metabase-619)

## Upgrading | 61.9

### Metabase Open Source | 61.9

- Docker image: [`metabase/metabase:v0.61.9.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.61.9.x/metabase.jar)

### Metabase Enterprise | 61.9

- Docker image: [`metabase/metabase-enterprise:v1.61.9.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.61.9.x/metabase.jar)

## Enhancements | 61.9

- Backport “Better destination-db errors” ([#77893](https://github.com/metabase/metabase/issues/77893))
- Automatically focus new Key field when adding user attributes ([#77715](https://github.com/metabase/metabase/issues/77715))
- Browse directly from row and column security settings to saved questions ([#77614](https://github.com/metabase/metabase/issues/77614))

## Bug fixes | 61.9

**Querying**

- Remapping won’t work if you do advanced RLS w/ questions that cherry pick fields ([#78187](https://github.com/metabase/metabase/issues/78187))
