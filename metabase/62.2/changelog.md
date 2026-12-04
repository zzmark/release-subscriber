# Metabase 62.2

[Official changelog](https://www.metabase.com/changelog/62#metabase-622)

## Upgrading | 62.2

### Metabase Open Source | 62.2

- Docker image: [`metabase/metabase:v0.62.2.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.62.2.x/metabase.jar)

### Metabase Enterprise | 62.2

- Docker image: [`metabase/metabase-enterprise:v1.62.2.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.62.2.x/metabase.jar)

## Enhancements | 62.2

**Admin**

- Count webhook channels in alert management ([#75379](https://github.com/metabase/metabase/issues/75379))
- Add admin endpoints for OAuth clients and tokens ([#74933](https://github.com/metabase/metabase/issues/74933))

**Visualization**

- Fix timeline events intermittently not rendered ([#75566](https://github.com/metabase/metabase/issues/75566))
- Show value preview for metrics defined on a model ([#75169](https://github.com/metabase/metabase/issues/75169))

**Data studio**

- Order Schema Viewer fields to match the table metadata view ([#75716](https://github.com/metabase/metabase/issues/75716))
- Schema Viewer should show the database name for schema-less DBs (MongoDB, MySQL, …) ([#75616](https://github.com/metabase/metabase/issues/75616))
- Send expandedIds when clicking on a table collection in table view of Data Studio ([#75404](https://github.com/metabase/metabase/issues/75404))
- Hide collection CTA if user doesn’t have publish permissions ([#75275](https://github.com/metabase/metabase/issues/75275))
- Move table actions to a three-dots menu in Tables view in Data Studio ([#75202](https://github.com/metabase/metabase/issues/75202))

**AI**

- Improve token consumption by loading Metabot skills on-demand ([#75249](https://github.com/metabase/metabase/issues/75249))
- Look up load_skill ids by string instead of keywordizing ([#75587](https://github.com/metabase/metabase/issues/75587))
- Fix MCP OAuth discovery behind a TLS-terminating proxy ([#75110](https://github.com/metabase/metabase/issues/75110))
- Support MCP server URL aliases ([#75025](https://github.com/metabase/metabase/issues/75025))

**Other**

- Fix formatDurationLong rounding at unit boundaries ([#75474](https://github.com/metabase/metabase/issues/75474))
- Make default params optional in OpenAPI ([#75406](https://github.com/metabase/metabase/issues/75406))
- CPU performance improvements ([#75554](https://github.com/metabase/metabase/issues/75554), [#75534](https://github.com/metabase/metabase/issues/75534)))

## Bug fixes | 62.2

**Administration**

- Removing Create queries permission on 1 Table in MYSQL removes permission to the whole DB ([#74956](https://github.com/metabase/metabase/issues/74956))

**Database**

- Apache Druid transient errors ([#75310](https://github.com/metabase/metabase/issues/75310))

**Embedding**

- Guest embed option stays disabled until SSO terms are accepted ([#75793](https://github.com/metabase/metabase/issues/75793))

**Organization**

- CSV Upload: Normalized Column Name Collisions Cause Data Written to Wrong Columns ([#72421](https://github.com/metabase/metabase/issues/72421))

**Querying**

- Field Filters Broken for BigQuery ([#75570](https://github.com/metabase/metabase/issues/75570))
- Filter crashing with “Missing field-ids for parameter” ([#75407](https://github.com/metabase/metabase/issues/75407))
- Relative dates in SQL field filters use UTC date boundaries, not the report timezone ([#74542](https://github.com/metabase/metabase/issues/74542))

**Other**

- Investigate OOMs on Dependency Checks ([#75748](https://github.com/metabase/metabase/issues/75748))
- 62.x won’t work with MariaDB (upgrade or new instance) ([#75458](https://github.com/metabase/metabase/issues/75458))
- Metabot uses ~100K tokens on the first interaction ([#75069](https://github.com/metabase/metabase/issues/75069))
