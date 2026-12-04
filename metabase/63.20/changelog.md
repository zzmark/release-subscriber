# Metabase 63.20

[Official changelog](https://www.metabase.com/changelog/63#metabase-6320)

## Upgrading | 63.20

### Metabase Open Source | 63.20

- Docker image: [`metabase/metabase:v0.63.20.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.63.20.x/metabase.jar)

### Metabase Enterprise | 63.20

- Docker image: [`metabase/metabase-enterprise:v1.63.20.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.63.20.x/metabase.jar)

## Enhancements | 63.20

### Administration

- Restrict which link and image URL types are allowed when rendering dashboards and questions to PDF and PNG. [#82755](https://github.com/metabase/metabase/pull/82755)

### Database

- Snowflake and Databricks connections now validate additional host-bearing parameters against allowed networks, including percent-encoded Snowflake parameters. [#83126](https://github.com/metabase/metabase/pull/83126)
- Adds stricter validation of JDBC connection options for databases like Snowflake and Vertica, blocking properties that can reach arbitrary URLs or local files. [#83156](https://github.com/metabase/metabase/pull/83156)
- Improves validation of SQLite database connection details. [#83285](https://github.com/metabase/metabase/pull/83285)
- Database connection validation rejects additional unsafe JDBC connection properties that could instantiate arbitrary Java classes. [#82785](https://github.com/metabase/metabase/pull/82785)
- Druid connections now reject host and port values containing semicolons, quotes, or whitespace. [#83286](https://github.com/metabase/metabase/pull/83286)

### Embedding

- Public pivot query endpoints no longer expose the card’s SQL, name, stack trace or column fingerprints in error responses. [#82531](https://github.com/metabase/metabase/pull/82531)
- Removes the feedback form from the embedding homepage; “I ran into issues” now simply dismisses the homepage. [#83930](https://github.com/metabase/metabase/pull/83930)
- Let embedded questions rerun on demand when automatic reruns are off [#83595](https://github.com/metabase/metabase/issues/83595)

## Bug fixes | 63.20

### Administration

- Persisted Model cache is no longer used for sandboxed, impersonated, or database-routed users, preventing sandbox bypass via referenced model cards. [#82579](https://github.com/metabase/metabase/pull/82579)
- mb git-sync export conflict: Remote sync no longer treats a conflicted task as the last sync, so remote changes are still detected and merged on retry [#83683](https://github.com/metabase/metabase/pull/83683)

### Database

- Postgres: JSON unfolding hits “permission denied” on columns the connection user can’t SELECT, and the whole table’s field sync is skipped [#83790](https://github.com/metabase/metabase/issues/83790)
- Restrict which properties the _metabase_metadata table can set during sync to descriptive metadata only [#83886](https://github.com/metabase/metabase/pull/83886)

### Operation

- Deleting a Dashboard Permanently Deletes Subscriptions [#81667](https://github.com/metabase/metabase/issues/81667)
- Email alert/subscription: remove link from table summary (whole table is link) [#34165](https://github.com/metabase/metabase/issues/34165)
- Remote Sync: creating a public link doesn’t mark the dashboard as changed [#83004](https://github.com/metabase/metabase/issues/83004)

### Querying

- Error 500 on api/card/:card-id/query/export-format after upgrading from 0.55 [#81323](https://github.com/metabase/metabase/issues/81323)

### Dashboards

- Attempting to update a Question shows user error about moving a question which is confusing [#82617](https://github.com/metabase/metabase/issues/82617)
- Click behavior of Update dashboard filter affects all rows of table and not just selected column; prevents drill-down/breakout on other columns [#82956](https://github.com/metabase/metabase/issues/82956)

### Documents

- Creating a new chart in an existing document without curate access to root collection fails to save [#81837](https://github.com/metabase/metabase/issues/81837)

### UI polish

- Fix top spacing in the cache invalidation policy box [#83884](https://github.com/metabase/metabase/issues/83884)
