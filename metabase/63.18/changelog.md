# Metabase 63.18

[Official changelog](https://www.metabase.com/changelog/63#metabase-6318)

## Upgrading | 63.18

### Metabase Open Source | 63.18

- Docker image: [`metabase/metabase:v0.63.18.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.63.18.x/metabase.jar)

### Metabase Enterprise | 63.18

- Docker image: [`metabase/metabase-enterprise:v1.63.18.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.63.18.x/metabase.jar)

## Enhancements | 63.18

### Embedding

- Allow passing `dataPicker` to `EditableDashboard` [#82259](https://github.com/metabase/metabase/pull/82259)

## Bug fixes | 63.18

### Administration

- Simple RCLS fails open when column value and user attribute cannot be compared, exposing all rows [#81821](https://github.com/metabase/metabase/issues/81821)

### Operation

- Remote Sync: push always fails on Windows hosts (all git providers) [#74095](https://github.com/metabase/metabase/issues/74095)
- load-from-h2 fails with fk_metabase_table_transform_id violation — transform table is missing from the dump/load copy list [#78704](https://github.com/metabase/metabase/issues/78704)

### AI

- Fixed MCP search response schema validation [#82202](https://github.com/metabase/metabase/issues/82202)
- MCP OAuth consent form posts to wrong path when Metabase is hosted under a subpath [#77723](https://github.com/metabase/metabase/issues/77723)

### Querying

- Pivot Table fails when a question has some columns unselected [#81203](https://github.com/metabase/metabase/issues/81203)
- MCP queries on SQL Server (MSSQL) generating invalid queries (OFFSET without ORDER BY) [#81988](https://github.com/metabase/metabase/issues/81988)
