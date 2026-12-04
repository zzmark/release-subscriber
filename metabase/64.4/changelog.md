# Metabase 64.4

[Official changelog](https://www.metabase.com/changelog/64#metabase-644)

## Upgrading | 64.4

### Metabase Open Source | 64.4

- Docker image: [`metabase/metabase:v0.64.4.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.64.4.x/metabase.jar)

### Metabase Enterprise | 64.4

- Docker image: [`metabase/metabase-enterprise:v1.64.4.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.64.4.x/metabase.jar)

## Enhancements | 64.4

### Administration

- Data model controls for read-only tables are now disabled instead of read-only, and the FK target picker shows “Loading…” while keys load. [#85093](https://github.com/metabase/metabase/pull/85093)
- Read-only remote-synced tables now appear as read-only on the data model pages, with table and field settings disabled. [#84934](https://github.com/metabase/metabase/pull/84934)
- Unauthenticated requests with the premium features cookie no longer clear the shared license cache in the application database. [#82514](https://github.com/metabase/metabase/pull/82514)

### Database

- Metabase can launch with plain `java -jar metabase.jar` without `--add-opens`, so the Snowflake driver works without extra JVM flags. [#85226](https://github.com/metabase/metabase/pull/85226)
- Athena syncs run faster for databases whose names contain underscores, avoiding repeated catalog scans. [#84583](https://github.com/metabase/metabase/pull/84583)

### Performance

- Dashboard filter value queries with linked filters or locked embedding parameters run faster and use less temporary storage by avoiding row multiplication in one-to-many joins. [#83955](https://github.com/metabase/metabase/pull/83955)

### Operation

- Docker images no longer trust the emSign ECC Root CA - G3 and block its compromised intermediate certificates. [#85066](https://github.com/metabase/metabase/pull/85066)

### Embedding

- Admins see a warning when host apps are using the Embedding SDK with React 18, including a dismissable card on Admin pages. [#84752](https://github.com/metabase/metabase/pull/84752)

### Querying

- Improve snippet reference checking to prevent circular or exponentially nested snippets from exhausting server memory [#83685](https://github.com/metabase/metabase/pull/83685)

## Bug fixes | 64.4

### Administration

- Adding RCLS to another table reverses the RCLS on a table already set [#85440](https://github.com/metabase/metabase/issues/85440)
- Oversized request headers no longer cause query execution audit rows to be lost [#82509](https://github.com/metabase/metabase/pull/82509)
- `query_execution` partition lookup isn’t schema-scoped, so instances sharing a Postgres database schemas stop creating partitions [#83842](https://github.com/metabase/metabase/issues/83842)
- Opening tables in the library under certain schemas shows permission errors [#84910](https://github.com/metabase/metabase/pull/84910)

### Database

- ClickHouse driver is incompatible with ClickHouse 26.9 [#82869](https://github.com/metabase/metabase/issues/82869)
- DataBricks on Azure getting 403 for large downloads - Cloud Fetch [#79840](https://github.com/metabase/metabase/issues/79840)
- After query fails with bad credentials, the pool keeps trying creation every 75s with no backoff or timeout [#84206](https://github.com/metabase/metabase/issues/84206)
- Snowflake - can’t switch db connection from user-password to RSA key; RSA auth setting not respected [#84817](https://github.com/metabase/metabase/issues/84817)

### AI

- SDK MetabotQuestion attempts to create Native SQL Question and drafts SQL, tells user to copy and paste [#78149](https://github.com/metabase/metabase/issues/78149)

### Querying

- SQL questions having required variables without a default drop their column metadata on save [#83734](https://github.com/metabase/metabase/issues/83734)
- Native pivot tables (MB_USE_NATIVE_PIVOT_TABLES): pivots over 10,000 rows stop rendering, and a limit blanks the grand total [#83885](https://github.com/metabase/metabase/issues/83885)

### Organization

- Authorizing MCP clients can fail with 431 [#76305](https://github.com/metabase/metabase/issues/76305)

### Other

- Metabot question links silently drop date filters (during / between absolute-datetime), showing wrong totals [#83113](https://github.com/metabase/metabase/issues/83113)
