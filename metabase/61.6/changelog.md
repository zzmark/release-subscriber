# Metabase 61.6

[Official changelog](https://www.metabase.com/changelog/61#metabase-616)

## Upgrading | 61.6

### Metabase Open Source | 61.6

- Docker image: [`metabase/metabase:v0.61.6.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.61.6.x/metabase.jar)

### Metabase Enterprise | 61.6

- Docker image: [`metabase/metabase-enterprise:v1.61.6.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.61.6.x/metabase.jar)

## Bug fixes | 61.6

**Administration**

- OOM during database sync: set-default-table-permissions! loads the entire data_permissions table for the database ([#76077](https://github.com/metabase/metabase/issues/76077))

**Database**

- Custom column type is not persisted after saving question based on an SQLite DB ([#75604](https://github.com/metabase/metabase/issues/75604))
