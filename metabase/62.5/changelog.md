# Metabase 62.5

[Official changelog](https://www.metabase.com/changelog/62#metabase-625)

## Upgrading | 62.5

### Metabase Open Source | 62.5

- Docker image: [`metabase/metabase:v0.62.5.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.62.5.x/metabase.jar)

### Metabase Enterprise | 62.5

- Docker image: [`metabase/metabase-enterprise:v1.62.5.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.62.5.x/metabase.jar)

## Enhancements | 62.5

- Improvemeents to static generation ([#77225](https://github.com/metabase/metabase/issues/77225))

## Bug fixes | 62.5

**Administration**

- Creating a database connection can OOM with a large permission graph ([#76644](https://github.com/metabase/metabase/issues/76644))

**Reporting**

- Visualizer — change to dashcard’s visualization settings fail to persist (reverts on reload) ([#76819](https://github.com/metabase/metabase/issues/76819))
