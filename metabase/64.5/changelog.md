# Metabase 64.5

[Official changelog](https://www.metabase.com/changelog/64#metabase-645)

## Upgrading | 64.5

### Metabase Open Source | 64.5

- Docker image: [`metabase/metabase:v0.64.5.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.64.5.x/metabase.jar)

### Metabase Enterprise | 64.5

- Docker image: [`metabase/metabase-enterprise:v1.64.5.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.64.5.x/metabase.jar)

## Enhancements | 64.5

### Administration

- Adds the MB_SQL_PARSING_TIMEOUT_MS environment setting to configure the SQL parsing timeout (default 30 seconds). [#86085](https://github.com/metabase/metabase/pull/86085)
- Impersonated native queries are now validated as written, so hidden extra statements in oversized lists are refused, and every native stage, including join sources, is checked. [#84202](https://github.com/metabase/metabase/pull/84202)
- Self-hosted and OSS instances send anonymous analytics to Metabase Track by default, respecting the anonymous tracking setting. [#84252](https://github.com/metabase/metabase/pull/84252)

### Database

- Database connection details used to build JDBC URLs (host, port, db, catalog, account) are validated and reject the characters ? & ; #. [#85741](https://github.com/metabase/metabase/pull/85741)
- Disables Snowflake workload identity federation (WIF) without a token on Metabase Cloud, so instances can’t access each other’s data. [#85631](https://github.com/metabase/metabase/pull/85631)

### Embedding

- Hides the React 18 warning in served data apps, which run on Metabase’s own React; the dev preview still shows it. [#85679](https://github.com/metabase/metabase/pull/85679)

### AI

- Stricter validation of the pgvector database URL (MB_PGVECTOR_DB_URL) rejects malformed hosts and unencoded characters, and error messages no longer quote rejected values. [#85900](https://github.com/metabase/metabase/pull/85900)
- Metabot no longer offers SQL tools to users who can’t run native queries, such as sandboxed users with leftover SQL grants. [#85609](https://github.com/metabase/metabase/pull/85609)

### Dashboards

- Dashboard cards get a redesigned interface for card-level filters. [#85577](https://github.com/metabase/metabase/pull/85577)

### Visualizations

- Truncate Number and Trend card values that don’t fit the card, and remove the hover shadow effect on dashboard cards. [#84599](https://github.com/metabase/metabase/pull/84599)

## Bug fixes | 64.5

### Administration

- Remote sync no longer treats a conflicted sync as the last sync, so remote changes are still detected and merged on retry. [#83684](https://github.com/metabase/metabase/pull/83684)
- MB_TRACING_ENABLED won’t work on 63.21.1 [#85691](https://github.com/metabase/metabase/issues/85691)

### Database

- ClickHouse: read-only connections fail after the 0.64.4 patch (`Cannot modify 'max_execution_time' setting in readonly mode`) [#85850](https://github.com/metabase/metabase/issues/85850)
- Impersonation query validation adds 10–40s per query [#85833](https://github.com/metabase/metabase/issues/85833)

### AI

- Metabot stops with a blank response after `construct_notebook_query` rejects a reference to a grouped join’s column (`:lib/uuid` missing required key [#83294](https://github.com/metabase/metabase/issues/83294)
