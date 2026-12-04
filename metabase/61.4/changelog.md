# Metabase 61.4

[Official changelog](https://www.metabase.com/changelog/61#metabase-614)

## Upgrading | 61.4

### Metabase Open Source | 61.4

- Docker image: [`metabase/metabase:v0.61.4.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.61.4.x/metabase.jar)

### Metabase Enterprise | 61.4

- Docker image: [`metabase/metabase-enterprise:v1.61.4.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.61.4.x/metabase.jar)

## Enhancements | 61.4

- Remove `setup-token` from `/api/session/properties` response ([#72908](https://github.com/metabase/metabase/issues/72908))
- Check for VolumeOperationAllowedLocalPaths connecting to databricks. ([#74375](https://github.com/metabase/metabase/issues/74375))
- Data reference should respect sandboxing ([#74902](https://github.com/metabase/metabase/issues/74902))
- Permission checks for create_query MCP server tool ([#74869](https://github.com/metabase/metabase/issues/74869))
- Performance improvements ([#74326](https://github.com/metabase/metabase/issues/74326), [#74406](https://github.com/metabase/metabase/issues/74406), [#74706](https://github.com/metabase/metabase/issues/74706), [#74325](https://github.com/metabase/metabase/issues/74325))

## Bug fixes | 61.4

**Querying**

- `between` custom expression for timestamp columns does not include upper bounds ([#74860](https://github.com/metabase/metabase/issues/74860))
- Some Japanese names in Custom Expression break when used as sorting in GUI question - Only happens to Bigquery so fat ([#75117](https://github.com/metabase/metabase/issues/75117))
- POST /api/card fails with HTTP 500 when native query template-tag dimension uses pMBQL field reference format ([#74615](https://github.com/metabase/metabase/issues/74615))

**Visualization**

- Upgrading from 55 to 57 messed up Pivot settings ([#74950](https://github.com/metabase/metabase/issues/74950))

**Other**

- MCP server struggles to handle questions with joins ([#73781](https://github.com/metabase/metabase/issues/73781))
- A dashboard’s .xlsx emailed Subscription is unable to include $ currency symbol into currency columns ([#73610](https://github.com/metabase/metabase/issues/73610))
