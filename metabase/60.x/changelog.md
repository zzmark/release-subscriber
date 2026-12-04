# Metabase 60.x

- [Official changelog](https://www.metabase.com/changelog/60)
- [Version support](https://www.metabase.com/version-support)
- Release date: `2026-03-26` | End of life (EOL): `2026-09-01`
- Consolidated releases (18 public releases + 1 private security range `60.16–60.24`, newest first): `60.27`, `60.26`, `60.25`, `60.16–60.24`, `60.15`, `60.14`, `60.13`, `60.12`, `60.11`, `60.10`, `60.9`, `60.8`, `60.7`, `60.6`, `60.5`, `60.4`, `60.3`, `60.2`, `60.1`

## Metabase v60.27

[Official changelog](https://www.metabase.com/changelog/60#metabase-v6027)

### Upgrading | 60.27

#### Metabase Open Source | 60.27

- Docker image: [`metabase/metabase:v0.60.27.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.60.27.x/metabase.jar)

#### Metabase Enterprise | 60.27

- Docker image: [`metabase/metabase-enterprise:v1.60.27.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.60.27.x/metabase.jar)

### Enhancements | 60.27

#### Administration

- Metabase now automatically encrypts any plaintext sensitive column values at startup when encryption is enabled. [#81498](https://github.com/metabase/metabase/pull/81498)
- Metabase no longer auto-encrypts the app database on startup if it already has data; use the new `enable-encryption` command instead. [#81237](https://github.com/metabase/metabase/pull/81237)
- Subscription and alert recipient details are now encrypted, and sending enforces the allowed email domain list for extra security. [#81227](https://github.com/metabase/metabase/pull/81227)
- Reject impersonation role equal to the driver default-role sentinel [#80616](https://github.com/metabase/metabase/pull/80616)
- Require native query permission to author native query actions through API [#80612](https://github.com/metabase/metabase/pull/80612)

#### Database

- Improve performance by filtering schemas on the server when all target schemas are named exactly. [#81250](https://github.com/metabase/metabase/pull/81250)

#### Embedding

- Embedding SDK now supports opening SAML login popups with a custom target. [#80479](https://github.com/metabase/metabase/pull/80479)

#### Operation

- Profiling bundle now includes the full application log output. [#80848](https://github.com/metabase/metabase/pull/80848)

#### Querying

- Improves data loading performance by reducing unnecessary server round-trips. [#80958](https://github.com/metabase/metabase/pull/80958)

### Fixes | 60.27

#### Administration

- Fixes GET /api/database/:id/metadata failing for non-admin users with table-level permissions. [#81397](https://github.com/metabase/metabase/pull/81397)
- Serialization export now returns a clear, actionable error when the specified target collection ID doesn’t exist. [#80809](https://github.com/metabase/metabase/pull/80809)
- Fix permission check when reverting a revision to correctly validate against the restored table’s definition. [#80553](https://github.com/metabase/metabase/pull/80553)
- Fixes a security issue where generic OIDC login didn’t verify the email_verified claim, risking account takeover. [#80269](https://github.com/metabase/metabase/pull/80269)
- Fixes a security issue where JWT SSO group sync could allow arbitrary SQL execution via crafted group names during login. [#80615](https://github.com/metabase/metabase/pull/80615)

#### Database

- Fixed ClickHouse queries not applying the report timezone, which caused date filters to be evaluated incorrectly. [#79671](https://github.com/metabase/metabase/issues/79671)
- Fix ClickHouse regression causing week/month/quarter/year bucketing to fail on nested source queries. [#79648](https://github.com/metabase/metabase/issues/79648)
- Fixed a Postgres SQL-generation bug where “current time” filters used the wrong timezone. [#80155](https://github.com/metabase/metabase/issues/80155)
- Disabled the Databricks JDBC driver’s automatic retry behavior to prevent connection issues. [#81231](https://github.com/metabase/metabase/pull/81231)

#### Embedding

- Fixes public/embed endpoints to only expose param_fields for public Field columns and enabled parameters [#81383](https://github.com/metabase/metabase/pull/81383)
- Fix tenant collections showing as “Unknown” in the dashboard question picker breadcrumbs. [#80726](https://github.com/metabase/metabase/issues/80726)

#### Operation

- Show the underlying error message when Metabase fails to connect to the application database at startup. [#81232](https://github.com/metabase/metabase/issues/81232)

#### Organization

- Fixed a bug where updating a notification without including its :id in the request body would delete it and return a 404 error. [#79821](https://github.com/metabase/metabase/pull/79821)
- Fix slow GET /api/collection endpoint caused by inefficient personal-collection lookups. [#79073](https://github.com/metabase/metabase/pull/79073)

#### Reporting

- Fix notification emails so parameter and heading text is properly escaped instead of rendered as raw HTML. [#80055](https://github.com/metabase/metabase/pull/80055)
- Fixes a security issue allowing unsafe link schemes and HTML injection in dashboard/notification emails via heading cards. [#80597](https://github.com/metabase/metabase/pull/80597)

## Metabase v60.26

[Official changelog](https://www.metabase.com/changelog/60#metabase-v6026)

### Upgrading | 60.26

#### Metabase Open Source | 60.26

- Docker image: [`metabase/metabase:v0.60.26.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.60.26.x/metabase.jar)

#### Metabase Enterprise | 60.26

- Docker image: [`metabase/metabase-enterprise:v1.60.26.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.60.26.x/metabase.jar)

### Enhancements | 60.26

#### Administration

- Require native query permission to author native query actions through API [#80612](https://github.com/metabase/metabase/pull/80612)
- Add a setting to sign session keys with a server-side secret [#80046](https://github.com/metabase/metabase/pull/80046)
- Adds an additional permission check on test subscription endpoint [#80136](https://github.com/metabase/metabase/pull/80136)
- Require write permission to send notifications and to use inline channels [#80069](https://github.com/metabase/metabase/pull/80069)

#### Database

- Reject impersonation role equal to the driver default-role sentinel [#80616](https://github.com/metabase/metabase/pull/80616)

#### Embedding

- Embedding now supports specifying multiple fallback fonts, not just a single font [#80442](https://github.com/metabase/metabase/pull/80442)

### Bug fixes | 60.26

#### Database

- Error saving query execution info: String value is misquoted as identifier [#74468](https://github.com/metabase/metabase/issues/74468)

#### Organization

- Add access and visibility checks to comments and mentions [#80142](https://github.com/metabase/metabase/pull/80142)

## Metabase 60.25

[Official changelog](https://www.metabase.com/changelog/60#metabase-6025)

### Upgrading | 60.25

#### Metabase Open Source | 60.25

- Docker image: [`metabase/metabase:v0.60.25.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.60.25.x/metabase.jar)

#### Metabase Enterprise | 60.25

- Docker image: [`metabase/metabase-enterprise:v1.60.25.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.60.25.x/metabase.jar)

### Release information | 60.25

This release is focused on hardening Metabase security. Many of these changes have already been included in minor releases that we published only as JAR and Docker images.

Some security measures required us to introduce breaking changes to Metabase.

**Breaking changes** include:

- We no longer support using Metabase API in undocumented ways, or in ways that aren’t strictly required by our frontend
  - One of the more notable API changes is that `/api/card/{card-id}/query/{export-format}` endpoint now requires a non-blank `id` for every parameter in `parameters` array. The parameter’s id can be taken from the card’s parameter array entry: `GET /api/card/{card-id}` returns a parameters array where each entry has an id (a UUID), plus slug and target , so you can map your filter names to ids once and reuse them.
- Users now need “View” collection permissions to everything a question depends on, including models, metrics, and other questions, all the way down the dependency chain.
  - If any dependency in that chain is in a collection that the user lacks View access to, the card will now fail with a permissions error referencing an item they cannot access.
- Database secrets are no longer exported with serialization. Imports will still work.

### Other enhancements | 60.25

- Improve display of affected version ranges for security advisories [#78649](https://github.com/metabase/metabase/pull/78649)
- Add warehouse-allowed-hosts setting to control networks Metabase may connect to [#79181](https://github.com/metabase/metabase/pull/79181)

### Bug fixes | 60.25

#### Administration

- False Positive Notification for SC-2026-015 in v1.58 [#79404](https://github.com/metabase/metabase/issues/79404)
- Metrics don’t work for users in a Customer RCLS Permission Group [#76044](https://github.com/metabase/metabase/issues/76044)

#### Database

- Large-scale Databricks with multiple catalogs enabled: IN tuple comparison slows down field sync and takes ~3.5 minutes per schema [#79504](https://github.com/metabase/metabase/issues/79504)
- Ambiguous URI path separator Error [#59984](https://github.com/metabase/metabase/issues/59984)

#### Embedding

- Allow copy to clipboard in embedded apps [#80067](https://github.com/metabase/metabase/issues/80067)
- Embedding SDK: resizing a table column in a dashboard crashes the card — “Maximum update depth exceeded” (ResizeObserver → setState loop) [#78557](https://github.com/metabase/metabase/issues/78557)

#### Operation

- v1.63 dependency-backfill task OOM-crashes large instances hourly [#79362](https://github.com/metabase/metabase/issues/79362)
- Caching - stale-while-revalidate may serve arbitrarily old cached result to whoever loses the refresh lease [#78339](https://github.com/metabase/metabase/issues/78339)

#### Querying

- SQL Server: “Today” (relative date) filter on a `datetimeoffset` column returns the wrong rows when the report timezone is not UTC [#78612](https://github.com/metabase/metabase/issues/78612)
- Query timeouts result in opaque metabase error “query_processor.middleware.cache Error processing query: Assert failed: (some? %)” [#66655](https://github.com/metabase/metabase/issues/66655)

## Metabase 60.16 - Metabase 60.24

[Official changelog](https://www.metabase.com/changelog/60#metabase-6016---metabase-6024)

Metabase releases 60.16-60.24 were private releases focused on hardening Metabase security. All changes from 60.16-60.24 were incorporated into the public release Metabase 60.25.

## Metabase 60.15

[Official changelog](https://www.metabase.com/changelog/60#metabase-6015)

### Upgrading | 60.15

#### Metabase Open Source | 60.15

- Docker image: [`metabase/metabase:v0.60.15.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.60.15.x/metabase.jar)

#### Metabase Enterprise | 60.15

- Docker image: [`metabase/metabase-enterprise:v1.60.15.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.60.15.x/metabase.jar)

### Bug fixes | 60.15

- Serialization - Native questions referencing other questions become “dirty” after import ([#77516](https://github.com/metabase/metabase/issues/77516))

## Metabase 60.14

[Official changelog](https://www.metabase.com/changelog/60#metabase-6014)

### Upgrading | 60.14

#### Metabase Open Source | 60.14

- Docker image: [`metabase/metabase:v0.60.14.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.60.14.x/metabase.jar)

#### Metabase Enterprise | 60.14

- Docker image: [`metabase/metabase-enterprise:v1.60.14.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.60.14.x/metabase.jar)

### Enhancements | 60.14

- Static viz imports optimization ([#77658](https://github.com/metabase/metabase/issues/77658))

## Metabase 60.13

[Official changelog](https://www.metabase.com/changelog/60#metabase-6013)

### Upgrading | 60.13

#### Metabase Open Source | 60.13

- Docker image: [`metabase/metabase:v0.60.13.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.60.13.x/metabase.jar)

#### Metabase Enterprise | 60.13

- Docker image: [`metabase/metabase-enterprise:v1.60.13.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.60.13.x/metabase.jar)

## Metabase 60.12

[Official changelog](https://www.metabase.com/changelog/60#metabase-6012)

### Upgrading | 60.12

#### Metabase Open Source | 60.12

- Docker image: [`metabase/metabase:v0.60.12.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.60.12.x/metabase.jar)

#### Metabase Enterprise | 60.12

- Docker image: [`metabase/metabase-enterprise:v1.60.12.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.60.12.x/metabase.jar)

### Enhancements | 60.12

**Administration**

- New `jdbc-data-warehouse-connection-pool-checkout-timeout-ms` setting to control how long Metabase waits for a free connection to a database before giving up ([#76941](https://github.com/metabase/metabase/issues/76941))
- New `jdbc-data-warehouse-connection-pool-max-pending-checkouts` setting to cap how many queries can queue up waiting for a database connection ([#77004](https://github.com/metabase/metabase/issues/77004))
- Return a clearer error when a query can’t get a database connection, instead of failing with a generic pool error ([#77212](https://github.com/metabase/metabase/issues/77212))

**Database**

- BigQuery: return an error instead of silently returning partial results when a page of results can’t be fetched ([#76709](https://github.com/metabase/metabase/issues/76709)) BigQuery: reduce memory used when syncing fields and querying `information_schema` ([#76459](https://github.com/metabase/metabase/issues/76459), [#76441](https://github.com/metabase/metabase/issues/76441))

**AI**

- Support for Claude Sonnet 5 ([#76756](https://github.com/metabase/metabase/issues/76756))

**Other**

- Performance and memory usage improvements to permissions, syncing, dashboard subscriptions, chart rendering, and Python transforms ([#77180](https://github.com/metabase/metabase/issues/77180), [#76678](https://github.com/metabase/metabase/issues/76678), [#76645](https://github.com/metabase/metabase/issues/76645), [#76504](https://github.com/metabase/metabase/issues/76504), [#76463](https://github.com/metabase/metabase/issues/76463), [#76355](https://github.com/metabase/metabase/issues/76355), [#76330](https://github.com/metabase/metabase/issues/76330))
- Log only the error message for failed queries, rather than the full stack trace ([#77223](https://github.com/metabase/metabase/issues/77223))
- Quiet noisy field values sync logging ([#76443](https://github.com/metabase/metabase/issues/76443))

### Bug fixes | 60.12

**Administration**

- Query cache extends cache if refresh is interrupted before completion ([#76856](https://github.com/metabase/metabase/issues/76856))
- Fix saving admin and writable connection details when editing a database ([#76696](https://github.com/metabase/metabase/issues/76696))

**Databases**

- BigQuery: fix pagination when fetching query results ([#76396](https://github.com/metabase/metabase/issues/76396))
- BigQuery: fix syncing of nested fields ([#76389](https://github.com/metabase/metabase/issues/76389))

**Querying**

- ClickHouse: Day bucketing ignores the report timezone for model / nested-source columns (off-by-one day) ([#76585](https://github.com/metabase/metabase/issues/76585))

**Reporting**

- Improve PDF export performance ([#60460](https://github.com/metabase/metabase/issues/60460))

## Metabase 60.11

[Official changelog](https://www.metabase.com/changelog/60#metabase-6011)

### Upgrading | 60.11

#### Metabase Open Source | 60.11

- Docker image: [`metabase/metabase:v0.60.11.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.60.11.x/metabase.jar)

#### Metabase Enterprise | 60.11

- Docker image: [`metabase/metabase-enterprise:v1.60.11.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.60.11.x/metabase.jar)

### Enhancements | 60.11

**Other**

- Performance and memory usage improvements ([#76276](https://github.com/metabase/metabase/issues/76276), [#76221](https://github.com/metabase/metabase/issues/76221), [#76218](https://github.com/metabase/metabase/issues/76218), [#76145](https://github.com/metabase/metabase/issues/76145), [#75982](https://github.com/metabase/metabase/issues/75982), [#75888](https://github.com/metabase/metabase/issues/75888), [#76214](https://github.com/metabase/metabase/issues/76214),[#76307](https://github.com/metabase/metabase/issues/76307), [#76104](https://github.com/metabase/metabase/issues/76104), [#76026](https://github.com/metabase/metabase/issues/76026), [#76068](https://github.com/metabase/metabase/issues/76068), [#75978](https://github.com/metabase/metabase/issues/75978))
- BigQuery - ignore tables and fields with names above the character limit instead of aborting sync ([#76074](https://github.com/metabase/metabase/issues/76074))
- Introduce multi-process stale-while-revalidate behavior with query caching ([#75949](https://github.com/metabase/metabase/issues/75949))
- Cache empty query results ([#75946](https://github.com/metabase/metabase/issues/75946))

### Bug fixes | 60.11

**Administration**

- OIDC “Check connection” always fails for Microsoft Entra ID ([#75302](https://github.com/metabase/metabase/issues/75302))
- fingerprinting wide tables OOMs because of metadata provider ([#74427](https://github.com/metabase/metabase/issues/74427))

**Embedding**

- MCP Inspector fails to connect using CORS ([#75837](https://github.com/metabase/metabase/issues/75837))

## Metabase 60.10

[Official changelog](https://www.metabase.com/changelog/60#metabase-6010)

### Upgrading | 60.10

#### Metabase Open Source | 60.10

- Docker image: [`metabase/metabase:v0.60.10.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.60.10.x/metabase.jar)

#### Metabase Enterprise | 60.10

- Docker image: [`metabase/metabase-enterprise:v1.60.10.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.60.10.x/metabase.jar)

### Enhancements | 60.10

**Other**

- Improve CPU performance and diagnostics ([#75552](https://github.com/metabase/metabase/issues/75552), [#75532](https://github.com/metabase/metabase/issues/75532), [#75547](https://github.com/metabase/metabase/issues/75547))
- Missed spots with deprecating /mcp route ([#75500](https://github.com/metabase/metabase/issues/75500))
- MCP canonical URL + OAuth proxy discovery to v60 (#75025, #75110) ([#75495](https://github.com/metabase/metabase/issues/75495))
- Support query_handle consistently across MCP tools ([#75403](https://github.com/metabase/metabase/issues/75403))
- Set oauth dynamic registration to false when MCP is disabled ([#74923](https://github.com/metabase/metabase/issues/74923))
- Handle deleted source database for transforms ([#74829](https://github.com/metabase/metabase/issues/74829))
- Fix metric viewer for metrics based on native sql cards ([#72404](https://github.com/metabase/metabase/issues/72404))

### Bug fixes | 60.10

**Administration**

- Investigate customer instance restarts due to app DB connection exhaustion ([#75752](https://github.com/metabase/metabase/issues/75752))
- Non-admins can see Security Center setup prompt ([#75678](https://github.com/metabase/metabase/issues/75678))

**Embedding**

- history.back in the browser will go to a 404 when metabase lives in a sub-path (probably only on interactive embedding?) ([#45186](https://github.com/metabase/metabase/issues/45186))

**Querying**

- TIME column grouped by sub-day unit in a nested query is cast to `timestamp` and fails on Postgres ([#75193](https://github.com/metabase/metabase/issues/75193))

## Metabase 60.9

[Official changelog](https://www.metabase.com/changelog/60#metabase-609)

### Upgrading | 60.9

#### Metabase Open Source | 60.9

- Docker image: [`metabase/metabase:v0.60.9.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.60.9.x/metabase.jar)

#### Metabase Enterprise | 60.9

- Docker image: [`metabase/metabase-enterprise:v1.60.9.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.60.9.x/metabase.jar)

### Enhancements | 60.9

**Other**

- Require superuser for remote-sync current-task endpoints ([#75276](https://github.com/metabase/metabase/issues/75276))

### Bug fixes | 60.9

- Serialization (Remote Sync) - Result Metadata is not extracted for Native Queries which can break their use in Joins ([#75230](https://github.com/metabase/metabase/issues/75230))
- API serialization export.log is always empty ([#75187](https://github.com/metabase/metabase/issues/75187))
- Instance hangs indefinitely on SearchIndexReindex job - no crash, health check green, Quartz misfires ([#74954](https://github.com/metabase/metabase/issues/74954))

## Metabase 60.8

[Official changelog](https://www.metabase.com/changelog/60#metabase-608)

### Upgrading | 60.8

#### Metabase Open Source | 60.8

- Docker image: [`metabase/metabase:v0.60.8.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.60.8.x/metabase.jar)

#### Metabase Enterprise | 60.8

- Docker image: [`metabase/metabase-enterprise:v1.60.8.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.60.8.x/metabase.jar)

### Enhancements | 60.8

- Fix remapping with custom values ([#74698](https://github.com/metabase/metabase/issues/74698))
- Allow custom source for ID params ([#74650](https://github.com/metabase/metabase/issues/74650))
- Pass label_field for parameter card dropdown sources ([#74597](https://github.com/metabase/metabase/issues/74597))
- Surface upstream body in LLM provider error logs and messages ([#74359](https://github.com/metabase/metabase/issues/74359))
- Corrects transform inspector upsell ([#74227](https://github.com/metabase/metabase/issues/74227))
- Enable SMTP debug logs with mail.debug JVM property ([#67519](https://github.com/metabase/metabase/issues/67519))

### Bug fixes | 60.8

**Administration**

- SAML SSO popup never closes when Metabase and embedding application are on different domains ([#73853](https://github.com/metabase/metabase/issues/73853))
- BigQuery - dashboard cards intermittently fail ([#73736](https://github.com/metabase/metabase/issues/73736))
- A table configured with CLS can result in Invalid SQL Generation ([#73339](https://github.com/metabase/metabase/issues/73339))

**Operation**

- Serialization import always prints version mismatch warning ([#74444](https://github.com/metabase/metabase/issues/74444))

**Querying**

- Model persistence breaks with impersonation ([#74289](https://github.com/metabase/metabase/issues/74289))

## Metabase 60.7

[Official changelog](https://www.metabase.com/changelog/60#metabase-607)

### Upgrading | 60.7

#### Metabase Open Source | 60.7

- Docker image: [`metabase/metabase:v0.60.7.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.60.7.x/metabase.jar)

#### Metabase Enterprise | 60.7

- Docker image: [`metabase/metabase-enterprise:v1.60.7.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.60.7.x/metabase.jar)

### Enhancements | 60.7

- better error message for java object error ([#74315](https://github.com/metabase/metabase/issues/74315))
- Prevent captured-branch race in remote-sync (GHY-3505) ([#73796](https://github.com/metabase/metabase/issues/73796))

### Bug fixes | 60.7

**Embedding**

- Same-dashboard click behavior tab navigation broken in SDK ([#73882](https://github.com/metabase/metabase/issues/73882))

## Metabase 60.6

[Official changelog](https://www.metabase.com/changelog/60#metabase-606)

### Upgrading | 60.6

#### Metabase Open Source | 60.6

- Docker image: [`metabase/metabase:v0.60.6.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.60.6.x/metabase.jar)

#### Metabase Enterprise | 60.6

- Docker image: [`metabase/metabase-enterprise:v1.60.6.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.60.6.x/metabase.jar)

### Enhancements | 60.6

- Swap join order when doing remapping field values ([#74192](https://github.com/metabase/metabase/issues/74192))
- Cap dependency backfill trigger queue at one pending ([#74121](https://github.com/metabase/metabase/issues/74121))
- Don’t show AI provider as connected if API key is invalid ([#73761](https://github.com/metabase/metabase/issues/73761))

### Bug fixes | 60.6

**Administration**

- Search index reindex job throws duplicate upsert error ([#72427](https://github.com/metabase/metabase/issues/72427))

**Other**

- dependency analysis doesn’t turn off db routing ([#74084](https://github.com/metabase/metabase/issues/74084))
- search missing questions until i click on them since upgrading from 59 to 60.3 ([#73792](https://github.com/metabase/metabase/issues/73792))
- Upgrade to 61 beta from 60 Fails (again) ([#74124](https://github.com/metabase/metabase/issues/74124))

## Metabase 60.5

[Official changelog](https://www.metabase.com/changelog/60#metabase-605)

### Upgrading | 60.5

#### Metabase Open Source | 60.5

- Docker image: [`metabase/metabase:v0.60.5.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.60.5.x/metabase.jar)

#### Metabase Enterprise | 60.5

- Docker image: [`metabase/metabase-enterprise:v1.60.5.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.60.5.x/metabase.jar)

### Enhancements | 60.5

**Administration**

- Allow impersonated set operations like union, intersect, and except ([#73873](https://github.com/metabase/metabase/issues/73873))
- Permissions Update Fails with Cluster Lock Error ([#73249](https://github.com/metabase/metabase/issues/73249))

**Querying**

- Allow impersonated writes for custom actions ([#73396](https://github.com/metabase/metabase/issues/73396))

**AI**

- Add environment variables to set LLM api key and model ([#73881](https://github.com/metabase/metabase/issues/73881))
- Add a widget to provide feedback on the data sources that Metabot picks ([#73497](https://github.com/metabase/metabase/issues/73497))
- Remove `/metabot` Slack command (use `@Metabot`) ([#74009](https://github.com/metabase/metabase/issues/74009))
- Add clear per-model slots for json-based serialization ([#73851](https://github.com/metabase/metabase/issues/73851))
- Don’t show “Connected” state if anthropic API key is invalid. ([#73761](https://github.com/metabase/metabase/issues/73761))

### Bug fixes | 60.5

**Administration**

- Impersonation in Snowflake fails if role name contains `-` (dash) ([#73788](https://github.com/metabase/metabase/issues/73788))
- BigQuery - dashboard cards intermittently fail ([#73736](https://github.com/metabase/metabase/issues/73736))
- databases/schemas with all tables blocked showing as granular in database/schema view ([#73520](https://github.com/metabase/metabase/issues/73520))
- No confirmation to disconnect AI provider ([#73298](https://github.com/metabase/metabase/issues/73298))
- Allow overriding c3p0 app-db pool settings + support dynamic DB credentials (AWS RDS IAM auth) ([#72705](https://github.com/metabase/metabase/issues/72705))
- Native question with variables show generic server error instead of syntax error ([#71637](https://github.com/metabase/metabase/issues/71637))

**Embedding**

- SDK CLI Express snippet uses pre-55 auth method ([#73500](https://github.com/metabase/metabase/issues/73500))
- Guest embed shows unhelpful error for invalid param ([#73360](https://github.com/metabase/metabase/issues/73360))
- Content translation does not work for multi-line markdown cards ([#73305](https://github.com/metabase/metabase/issues/73305))
- Guest-embedded native SQL question downloads do not honor editable filter state ([#72090](https://github.com/metabase/metabase/issues/72090))

**Organization**

- Cannot create a chart using Metabot in a document ([#73690](https://github.com/metabase/metabase/issues/73690))

**Querying**

- Dashboard ID filter crashes on Postgres UUID field filter ([#73758](https://github.com/metabase/metabase/issues/73758))
- Adding contains filter on column causes server error ([#73721](https://github.com/metabase/metabase/issues/73721))
- We show the “server issues” screen when the problem is on que query processor (maybe others) ([#71558](https://github.com/metabase/metabase/issues/71558))

**Reporting**

- Setting visualization options on dashboard cards breaks error messages ([#72984](https://github.com/metabase/metabase/issues/72984))

**Other**

- Transforms failures are not reported consistently ([#73081](https://github.com/metabase/metabase/issues/73081))

## Metabase 60.4

[Official changelog](https://www.metabase.com/changelog/60#metabase-604)

### Upgrading | 60.4

#### Metabase Open Source | 60.4

- Docker image: [`metabase/metabase:v0.60.4.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.60.4.x/metabase.jar)

#### Metabase Enterprise | 60.4

- Docker image: [`metabase/metabase-enterprise:v1.60.4.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.60.4.x/metabase.jar)

### Enhancements | 60.4

- Adds POST /api/ee/serialization/metadata/export endpoint that exports metadata in serdes-compatible format ([#73612](https://github.com/metabase/metabase/issues/73612))
- Sort keys in serialization exports to minimize diff size ([#72192](https://github.com/metabase/metabase/issues/72192)) ([#73467](https://github.com/metabase/metabase/issues/73467))
- Google sheets shouldn’t show duplicate data during sync ([#73437](https://github.com/metabase/metabase/issues/73437))
- Hide Usage Analytics content from “Unreferenced items” ([#73348](https://github.com/metabase/metabase/issues/73348))
- Improve memory usage during SQL parsing ([#73314](https://github.com/metabase/metabase/issues/73314))
- Use STS model for synonym detection ([#73165](https://github.com/metabase/metabase/issues/73165))
- Fix missing synced/official icons on collection bookmarks ([#72988](https://github.com/metabase/metabase/issues/72988))
- Make segment icons consistent ([#72893](https://github.com/metabase/metabase/issues/72893))
- Remove indicator for events ([#71788](https://github.com/metabase/metabase/issues/71788))
- Show transform inspector as upsell when feature is not enabled ([#71341](https://github.com/metabase/metabase/issues/71341))
- Fix issue with closed filesystem for python sources ([#73562](https://github.com/metabase/metabase/issues/73562))
- Drivers on classpath ([#73519](https://github.com/metabase/metabase/issues/73519))

### Bug fixes | 60.4

**Administration**

- PermissionError in GraalVM Python breaking impersonated native queries ([#73541](https://github.com/metabase/metabase/issues/73541))

**Database**

- Aurora MYSQL version without 60 ([#73297](https://github.com/metabase/metabase/issues/73297))

**Embedding**

- Content translation never runs when embed locale is `en` ([#73540](https://github.com/metabase/metabase/issues/73540))
- Guest embed: filter change bar ignores theme.preset: “dark” — data-mantine-color-scheme stays “light” ([#72360](https://github.com/metabase/metabase/issues/72360))
- Admins can’t browse shared collections in question picker ([#71936](https://github.com/metabase/metabase/issues/71936))
- SDK Loader position shift during a Question loading ([#61539](https://github.com/metabase/metabase/issues/61539))

**Operation**

- Remote Sync Env Vars will Stop working in V58 ([#68307](https://github.com/metabase/metabase/issues/68307))

**Querying**

- Empty column Names break the SQL Editor ([#57685](https://github.com/metabase/metabase/issues/57685))

**Visualization**

- Data truncation in XLSX export (Decimal rounding issue) ([#71299](https://github.com/metabase/metabase/issues/71299))

**Other**

- Search endpoint pegs app DB CPU to 100% ([#73389](https://github.com/metabase/metabase/issues/73389))
- Search index `re-init` fails with `column "temporal_info" does not exist`; missing questions not recoverable ([#73351](https://github.com/metabase/metabase/issues/73351))
- Verified content Metabot setting not working ([#72868](https://github.com/metabase/metabase/issues/72868))

## Metabase 60.3

[Official changelog](https://www.metabase.com/changelog/60#metabase-603)

### Upgrading | 60.3

#### Metabase Open Source | 60.3

- Docker image: [`metabase/metabase:v0.60.3.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.60.3.x/metabase.jar)

#### Metabase Enterprise | 60.3

- Docker image: [`metabase/metabase-enterprise:v1.60.3.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.60.3.x/metabase.jar)

### Enhancements | 60.3

- Render tables in AI markdown ([#73125](https://github.com/metabase/metabase/issues/73125))
- Clean up buttons in Admin UI ([#73010](https://github.com/metabase/metabase/issues/73010))
- Open Metric Viewer in the same tab ([#73009](https://github.com/metabase/metabase/issues/73009))
- fix: enabling metabase ai requires multiple clicks ([#72974](https://github.com/metabase/metabase/issues/72974))
- Add spacing above buttons in new collection modal ([#72927](https://github.com/metabase/metabase/issues/72927))
- BOT-1368 Drop metabase-enterprise.metabot.task.ai-usage-trimmer ([#72926](https://github.com/metabase/metabase/issues/72926))
- Fix darker background behind disabled source input in table overview ([#72915](https://github.com/metabase/metabase/issues/72915))
- Add a step to show fk tables in publish flow from Library ([#72875](https://github.com/metabase/metabase/issues/72875))
- Rename remaining ‘library’ reference to ‘synced collection’ ([#72821](https://github.com/metabase/metabase/issues/72821))
- Fix db filter in metadata endpoint ([#72791](https://github.com/metabase/metabase/issues/72791))
- Fix issues with Codex MCP search + query pagination/row limit semantics ([#72741](https://github.com/metabase/metabase/issues/72741))
- Fix metabot button overlap on transform screen ([#72727](https://github.com/metabase/metabase/issues/72727))
- Data Complexity Score ([#72681](https://github.com/metabase/metabase/issues/72681))
- Show Python Library even when we have 0 transforms ([#72638](https://github.com/metabase/metabase/issues/72638))
- update copy in Enable Transforms Page based on plan ([#72625](https://github.com/metabase/metabase/issues/72625))
- Fix metrics on models with custom column dims ([#72164](https://github.com/metabase/metabase/issues/72164))
- feat: i18n workspace permission error msgs ([#72152](https://github.com/metabase/metabase/issues/72152))
- Guard transform runner from being poisoned by unrunable transforms ([#72149](https://github.com/metabase/metabase/issues/72149))
- Suppress New Login emails after first X sent ([#30242](https://github.com/metabase/metabase/issues/30242))

### Bug fixes | 60.3

**Administration**

- Invite someone modal shows up with an error state ([#72356](https://github.com/metabase/metabase/issues/72356))
- OAuth consent page breaks custom logo when `application-logo-url` is a data URI ([#71772](https://github.com/metabase/metabase/issues/71772))

**Reporting**

- Columns sometimes missing from Dashboard Subscription ([#72922](https://github.com/metabase/metabase/issues/72922))
- Add spacing above buttons in new dashboard modal ([#72497](https://github.com/metabase/metabase/issues/72497))

**Other**

- Join analysis lens in transform inspector doesn’t work ([#73074](https://github.com/metabase/metabase/issues/73074))

### Already Fixed | 60.3

Issues confirmed to have been fixed in a previous release.

### Under the Hood | 60.3

**Other**

- Turn off Cypress video compression ([#73199](https://github.com/metabase/metabase/issues/73199))
- Pin `follow-redirects` to a patched version ([#73033](https://github.com/metabase/metabase/issues/73033))

## Metabase 60.2

[Official changelog](https://www.metabase.com/changelog/60#metabase-602)

### Upgrading | 60.2

#### Metabase Open Source | 60.2

- Docker image: [`metabase/metabase:v0.60.2.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.60.2.x/metabase.jar)

#### Metabase Enterprise | 60.2

- Docker image: [`metabase/metabase-enterprise:v1.60.2.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.60.2.x/metabase.jar)

### Enhancements | 60.2

**Visualization**

- Goal lines on waterfall charts ([#70429](https://github.com/metabase/metabase/issues/70429))
- Metrics Viewer design improvements ([#72252](https://github.com/metabase/metabase/issues/72252))

**Other**

- Add streaming endpoint for bulk metadata retrieval `GET /api/database/metadata endpoint` ([#72683](https://github.com/metabase/metabase/issues/72683))
- Hide process UUID in log viewer if there is only one process ([#67152](https://github.com/metabase/metabase/issues/67152))
- Implement current-user-table-privileges for Oracle and SQL Server to fix N+1 query ([#72656](https://github.com/metabase/metabase/issues/72656))

**AI**

- Show the MCP URL in the admin panel ([#72737](https://github.com/metabase/metabase/issues/72737))
- Do not disable agent api and mcp when not configured ([#72730](https://github.com/metabase/metabase/issues/72730))
- Align embedding Metabot profile with NLQ profile tools and system prompt ([#72448](https://github.com/metabase/metabase/issues/72448))
- Allow use of legacy metabase AI ([#72568](https://github.com/metabase/metabase/issues/72568))

### Bug fixes | 60.2

**Administration**

- Buttons on metric homepage should be the same height ([#71624](https://github.com/metabase/metabase/issues/71624))
- Oracle DB with locale specific start of week breaks “first day of week” setting ([#57794](https://github.com/metabase/metabase/issues/57794))

**Database**

- TIMESTAMP_TRUNC doesnt work for joins using calculated columns ([#59614](https://github.com/metabase/metabase/issues/59614))

**Embedding**

- [SDK] Crash due to OSS hook turning into EE hook when ComponentProvider mounts late ([#70763](https://github.com/metabase/metabase/issues/70763))

**Operation**

- Remote Sync produces phantom YAML changes in PRs ([#72270](https://github.com/metabase/metabase/issues/72270))

**Organization**

- H2 sample data runs out April 2026 which affects Example collection ([#72551](https://github.com/metabase/metabase/issues/72551))

**Querying**

- Row Chart Drilldowns on empty values return no results. ([#67079](https://github.com/metabase/metabase/issues/67079))

**Other**

- [Bug] Transforms crash on OSS edition: db-routing-enabled? tries to load Enterprise-only model DatabaseRouter ([#72764](https://github.com/metabase/metabase/issues/72764))
- Don’t show Open in Data Studio action if the user doesn’t have DS permission ([#71625](https://github.com/metabase/metabase/issues/71625))
- Metabot creates malformed chart URL ([#72566](https://github.com/metabase/metabase/issues/72566))
- Metabot doesn’t see column names in saved questions ([#72469](https://github.com/metabase/metabase/issues/72469))

## Metabase 60.1

[Official changelog](https://www.metabase.com/changelog/60#metabase-601)

### What’s in the release? | 60.1

- [New features](https://www.metabase.com/changelog/60#new-features--601)
- [Embedded analytics](https://www.metabase.com/changelog/60#embedded-analytics-updates--601)
- [Enhancements](https://www.metabase.com/changelog/60#enhancements--601)
- [Bug fixes](https://www.metabase.com/changelog/60#bug-fixes--601)

### Upgrading | 60.1

#### Metabase Open Source | 60.1

- Docker image: [`metabase/metabase:v0.60.1.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.60.1.x/metabase.jar)

#### Metabase Enterprise | 60.1

- Docker image: [`metabase/metabase-enterprise:v1.60.1.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.60.1.x/metabase.jar)

### New features | 60.1

**AI**

- [Metabot](https://www.metabase.com/docs/v0.60/ai/settings#bring-your-own-api-key) and [Agent API](https://www.metabase.com/docs/v0.60/ai/agent-api) for everyone!
  - Metabot and Agent API are now available in all versions, including Open Source, and on both Cloud and self-hosted Metabases.
- [Bring Your Own Key for Metabot.](https://www.metabase.com/docs/v0.60/ai/settings#bring-your-own-api-key)
  - Bring your own API key and specify which model you want to use for Metabot. Anthropic only for now (stay tuned!). Both Metabase Cloud and self-hosted.
- [Metabase MCP server](https://www.metabase.com/docs/v0.60/ai/mcp).
  - Official way for you to connect Claude, Cursor, etc to Metabase.
- [Metabot in Slack](https://www.metabase.com/docs/v0.60/ai/metabot-slack)
  - Ask questions like “`@Metabot` hey what’s our revenue” directly from Slack
- [File-based development](https://www.metabase.com/docs/v0.60/ai/file-based-development)
  - Metabase content like questions and dashboards can be serialized as YAML files. You can edit those YAML files directly, but the most productive workflow is to let an agent do the editing for you.

**Querying and visualization**

- [Metrics explorer](https://www.metabase.com/docs/v0.60/questions/metrics-explorer) and new metrics home page.
  - Metrics get a new home page to edit the metric’s definition and configure its settings.
  - Metrics explorer lets you compare different measures and metrics across dimensions, add filters, and specify breakouts
  - Visit a metric to see the home page, and click on **Explore** (or append `/explore` to your instance URL) to check it out;
- Replace data sources (Pro/enterprise only)
  - Swap all occurrences of a data source X to the data source Y.
  - To try out, go to **Data Studio > Dependencies**, search for data source to replace, and click on
- [Stacked bar/line/area/scatter graphs.](https://www.metabase.com/docs/v0.60/questions/visualizations/line-bar-and-area-charts#stack-series)
  - Visualize multiple series as facets/trellis/stacked charts, instead of stacking the series themselves.
  - in visualization settings, toggle on “Split series into panels”.
- [Freeze columns and rows in table visualization](https://www.metabase.com/docs/v0.60/questions/visualizations/table#freeze-columns-or-rows)
  - Exactly what you think it is: pick the number of columns or rows to freeze in a table viz, and they’ll stay on the screen while you scroll.

**Transforms**

- [Transform inspector](https://www.metabase.com/docs/v0.60/data-studio/transforms/transform-inspector) (Requires the Advanced transforms add-on)
  - Diagnostic view for your transforms, where you can check things like column stats, unmatched rows for joins, value distributions etc.
  - Reminder: transforms were introduced in v59 and let you, well, *transform* your data inside Metabase and write the results back into your data warehouse.
  - Go to Data Studio > transforms, select a transform, and switch to “Inspect” tab.
- [Replace models with transforms](https://www.metabase.com/docs/v0.60/data-studio/transforms/transform-inspector) (Pro/enterprise only)
  - One-click way to swap a model for a transform in your questions.
  - Use this to swap your persisted models for transforms. Transforms are more performant and are supported for the majority of drivers.
  - Go to **Data studio > Transforms** and click on “Tools”

**Administration and Operation**

- Auth: OpenID authentication ([#3101](https://github.com/metabase/metabase/issues/3101))
- Support for Git Providers Beyond GitHub in Metabase Remote Sync ([#65880](https://github.com/metabase/metabase/issues/65880))

### Embedded analytics updates | 60.1

- Embedding startup guide
  - Step-by-step wizard to set up Metabase embedded in your app
  - Go to Admin settings > Embedding > Setup guide.
- OSS users can now configure CORS settings for Embedding
- Add “New embed” to command palette in OSS
- [SDK] Support staged data picker for questions based on questions
- [SDK] Specify targetCollection for dashboards
- [SDK] Speed up the embedding sdk loading time: do auth flow in parallel with bundle loading and split the bundle in chunks

### Notable UI changes | 60.1

- New experience for metric exploration and editing.
  - When visiting a metric, you’ll now see a new metric home page where you can edit the metric’s definition, configure caching, see history etc.
- “Data Structure” section of Data Studio has been renamed to “Tables”

### Enhancements | 60.1

**New serialization format**

- We simplified the YAML format for serialized content: removed unnecessary fields, used human-readable file structure etc.
- Your exports/imports will still work, but you might see a large diff on first export after this change.

**Administration and operation**

- Disallow adding new classpath resources as geojson paths ([#70745](https://github.com/metabase/metabase/issues/70745))
- Introduce config option to specify known hosts for SSH tunnels ([#71194](https://github.com/metabase/metabase/issues/71194))
- Fail early if unsupported appdb version is detected ([#36848](https://github.com/metabase/metabase/issues/36848))

**Data studio**

- Make it clearer why transforms can’t be created in read-only mode ([#71051](https://github.com/metabase/metabase/issues/71051))
- Transform tables should not be editable ([#70441](https://github.com/metabase/metabase/issues/70441))
- Enable native entity validation for dependencies ([#69784](https://github.com/metabase/metabase/issues/69784))
- Implement improved illustration for in-app Library upsell ([#69760](https://github.com/metabase/metabase/issues/69760))

**Other**

<details>
<summary>Read more...</summary>

- Improve Accessibility In Dashboards [#70540](https://github.com/metabase/metabase/issues/70540)
- Update copy and styling of table variable alias toggle ([#71101](https://github.com/metabase/metabase/issues/71101))
- Validate FK target and dimension remap fields belong to the same database ([#70879](https://github.com/metabase/metabase/issues/70879))
- Update minimum supported App DB versions: Postgres 14, MySQL 8.4, MariaDB 10.6 ([#70446](https://github.com/metabase/metabase/issues/70446))
- Semantic search speedup ([#70317](https://github.com/metabase/metabase/issues/70317))
- remove task logs from usage analytics ([#69739](https://github.com/metabase/metabase/issues/69739))
- Add keyboard shortcut (`g s`) to navigate to Data Studio ([#71328](https://github.com/metabase/metabase/issues/71328))
- Reject multi statement queries ([#71573](https://github.com/metabase/metabase/issues/71573))
- Version slack secret and expire linked accounts on rotation ([#72559](https://github.com/metabase/metabase/issues/72559))
- Fix OIDC SSRF: validate all discovery-document URLs before HTTP requests ([#72534](https://github.com/metabase/metabase/issues/72534))
- Migrate hive-like driver from hive-jdbc$standalone to hive-jdbc ([#72379](https://github.com/metabase/metabase/issues/72379))
- Re-export usage analytics collection with new serialization format ([#72063](https://github.com/metabase/metabase/issues/72063))
- Speed up table sync process for SQLite. ([#71950](https://github.com/metabase/metabase/issues/71950))
- Add Agent API endpoints to fetch metadata ([#71852](https://github.com/metabase/metabase/issues/71852))
- Fix empty string content blocks in anthropic API ([#71765](https://github.com/metabase/metabase/issues/71765))
- Let Metabot write a brief response after building an x-ray ([#71758](https://github.com/metabase/metabase/issues/71758))
- Remove stale archived_message instructions ([#71715](https://github.com/metabase/metabase/issues/71715))
- metabot: ability to make requests via ai proxy w/o having api key configured ([#71714](https://github.com/metabase/metabase/issues/71714))
- [BOT-1233] Fix `get-table-details` arg flag typos ([#71679](https://github.com/metabase/metabase/issues/71679))
- BOT-1226 Only run metabot internal tasks when the llm-metabot-provider-lite is configured ([#71667](https://github.com/metabase/metabase/issues/71667))
- [metabot] add repr for measures and segments ([#71656](https://github.com/metabase/metabase/issues/71656))
- feat: metabase as an AI provider ([#71655](https://github.com/metabase/metabase/issues/71655))
- Fix typo in transform database validation messages ([#71596](https://github.com/metabase/metabase/issues/71596))
- [Metabot] Hide embedded settings if embedding is not available ([#71594](https://github.com/metabase/metabase/issues/71594))
- adjust styling on parameter placeholders ([#71577](https://github.com/metabase/metabase/issues/71577))
- Adjust search schemas ([#71572](https://github.com/metabase/metabase/issues/71572))
- Native query context formatting ([#71566](https://github.com/metabase/metabase/issues/71566))
- metabot llm calls: tools are optional/maybe ([#71555](https://github.com/metabase/metabase/issues/71555))
- Improve model encapsulation with serialization bypass ([#71553](https://github.com/metabase/metabase/issues/71553))
- BOT-1199 ORDERS table link points to an invalid path ([#71543](https://github.com/metabase/metabase/issues/71543))
- [Metabot] Temporary removal of analyze chart button on dashboard page ([#71540](https://github.com/metabase/metabase/issues/71540))
- [Metabot] Hide metabot feedback buttons on non-hosted instances ([#71539](https://github.com/metabase/metabase/issues/71539))
- [backport 60] Inject context in user message ([#71045](https://github.com/metabase/metabase/issues/71045)) ([#71503](https://github.com/metabase/metabase/issues/71503))
- Optimize transform target table backfill migrations ([#71487](https://github.com/metabase/metabase/issues/71487))
- Add db fallback for renamed settings ([#71470](https://github.com/metabase/metabase/issues/71470))
- Inject context in user message ([#71045](https://github.com/metabase/metabase/issues/71045))
- Make dependency graph calculation async on entity updates ([#71037](https://github.com/metabase/metabase/issues/71037))
- Safer conversion of the Data Analysts group ([#71032](https://github.com/metabase/metabase/issues/71032))
- Increase debounce delay to 500ms ([#70083](https://github.com/metabase/metabase/issues/70083))
- Skip cache auto-refresh attempts for routed dbs ([#70082](https://github.com/metabase/metabase/issues/70082))
- Scroll to top on page change in admin settings ([#71369](https://github.com/metabase/metabase/issues/71369))
- feat: redesign AI settings ([#72041](https://github.com/metabase/metabase/issues/72041))
- Update Measure Icon in Data Studio and Metric Explorer ([#71924](https://github.com/metabase/metabase/issues/71924))
- Adding Details tab to table section ([#71722](https://github.com/metabase/metabase/issues/71722))

</details>

### Bug fixes | 60.1

**Administration**

- Row and column security through SQL on table with number casted to datetime shows incorrect values ([#69867](https://github.com/metabase/metabase/issues/69867))
- Output of fk-metadata does not match schema ([#28060](https://github.com/metabase/metabase/issues/28060))
- When a transform fails and an email is sent, a link to the failing transform is hard to spot ([#68360](https://github.com/metabase/metabase/issues/68360))
- Inconsistent Sidebar Behavior in Database-Reference UI (Version 1.59.4) ([#72001](https://github.com/metabase/metabase/issues/72001))
- Header briefly stays light when switching themes ([#71992](https://github.com/metabase/metabase/issues/71992))
- MB_SESSION_TIMEOUT is not enforced server-side — sessions survive tab closure ([#71796](https://github.com/metabase/metabase/issues/71796))
- Don’t show a divider in metric right-click menu if there’s only one item ([#71626](https://github.com/metabase/metabase/issues/71626))
- Metric viewer and homepage should respect row level security ([#71576](https://github.com/metabase/metabase/issues/71576))
- Metrics viewer errors on metrics with joins ([#71455](https://github.com/metabase/metabase/issues/71455))
- Metrics viewer doesn’t work well with Boolean types ([#71377](https://github.com/metabase/metabase/issues/71377))
- database routing modal cuts the buttons at the bottom ([#71297](https://github.com/metabase/metabase/issues/71297))
- Data picker doesn’t surface tables for tenant user even though they have table access ([#71251](https://github.com/metabase/metabase/issues/71251))
- “Regenerate key” does nothing if MB_JWT_SHARED_SECRET is set ([#70327](https://github.com/metabase/metabase/issues/70327))
- Confusing UX in Admin Panel when Configuring JWT Auth via Env Var ([#66533](https://github.com/metabase/metabase/issues/66533))
- Textarea auto-resizes but remains scrollable ([#55103](https://github.com/metabase/metabase/issues/55103))

**Database**

- Sometimes BQ Connection Fails on Cloud Instances ([#70908](https://github.com/metabase/metabase/issues/70908))
- Query error in Athena/Trino/Presto if Column name “source” is selected from Nested Question ([#70224](https://github.com/metabase/metabase/issues/70224))
- Snowflake uses an old AWS package leading to warnings on our logs ([#68079](https://github.com/metabase/metabase/issues/68079))
- Boolean expression in a custom column is accepted but does not not work on SQL Server ([#53805](https://github.com/metabase/metabase/issues/53805))
- 500 error on /api/dataset on sqlite ([#71205](https://github.com/metabase/metabase/issues/71205))
- Query Preview applies formatting, which breaks GoogleSQL Pipe Operators ([#70447](https://github.com/metabase/metabase/issues/70447))
- TIMESTAMP_TRUNC doesnt work for joins using calculated columns ([#59614](https://github.com/metabase/metabase/issues/59614))

**Embedding**

- Modular Embedding: Table column widths don’t respect themed font size ([#71054](https://github.com/metabase/metabase/issues/71054))
- Drill through shows duplicate events due to URL changing twice. ([#68856](https://github.com/metabase/metabase/issues/68856))
- Make Anthropic API errors and SSE parsing more explicit ([#72471](https://github.com/metabase/metabase/issues/72471))
- Drilling in `MetabotQuestion` hides question results ([#72207](https://github.com/metabase/metabase/issues/72207))
- `<metabase-question>` in Guest embed calls `pulse/form_input` endpoint that does not exist ([#71738](https://github.com/metabase/metabase/issues/71738))
- Inconsistent terminology between “exploration” and “question” in embedded experience ([#71612](https://github.com/metabase/metabase/issues/71612))
- 59 broke funnel visualization with different locale in Static embedding ([#71488](https://github.com/metabase/metabase/issues/71488))
- Modular Embedding: Table column widths don’t respect themed font size ([#71054](https://github.com/metabase/metabase/issues/71054))
- React SDK throws invalid unhandled rejection errors when non-critical requests fail ([#65536](https://github.com/metabase/metabase/issues/65536))
- Variable/Parameter odering is not kept on published questions ([#62079](https://github.com/metabase/metabase/issues/62079))

**Operation**

- Remote Sync does not show a UI error when Git authentication fails ([#71148](https://github.com/metabase/metabase/issues/71148))

**Organization**

- Sidebar gets automatically closed twice when navigating bookmarked entities ([#44602](https://github.com/metabase/metabase/issues/44602))

**Querying**

- Bins are mislabeled when custom field labels are in use ([#57978](https://github.com/metabase/metabase/issues/57978))
- Can’t differentiate between multiple joins to the same table ([#37025](https://github.com/metabase/metabase/issues/37025))
- Models Metadata changes does not work for aggregation metrics ([#26755](https://github.com/metabase/metabase/issues/26755))
- Fields won’t get remapped on native models even if the metadata says so ([#35842](https://github.com/metabase/metabase/issues/35842))

**Reporting**

- It’s possible to drag placeholder cards from the entity picker modal ([#71273](https://github.com/metabase/metabase/issues/71273))
- Bad optimization on dashboard chart re-sizing - dependent on FPS ([#70451](https://github.com/metabase/metabase/issues/70451))
- Buttons in alert modal aren’t vertically aligned ([#71945](https://github.com/metabase/metabase/issues/71945))
- Restore New Dashboard button in save question picker ([#71873](https://github.com/metabase/metabase/issues/71873))
- Viz icon uses background color when hovering a question item ([#71649](https://github.com/metabase/metabase/issues/71649))
- Page titles not in sync with data studio tabs ([#71214](https://github.com/metabase/metabase/issues/71214))
- Alerts Continue to be Sent to Deactivated Users ([#70686](https://github.com/metabase/metabase/issues/70686))

**Visualization**

- Bar/line chart with time and boolean breakouts shows no data when time breakout is removed in viz settings ([#70835](https://github.com/metabase/metabase/issues/70835))
- List of available charts changes when pivot is selected ([#70013](https://github.com/metabase/metabase/issues/70013))
- Spacing on x-axis of time-series charts is inconsistent starting on v57 ([#69943](https://github.com/metabase/metabase/issues/69943))
- Broken font family on downloaded results as PNG ([#66416](https://github.com/metabase/metabase/issues/66416))
- Date labels on x-axis for bar/line chart are leaving large gaps when there is room for labels, makes charts harder to read ([#63103](https://github.com/metabase/metabase/issues/63103))

**Other**

- Remote sync fails switching back from test branch ([#72284](https://github.com/metabase/metabase/issues/72284))
- Checkbox misaligned when error is shown ([#72224](https://github.com/metabase/metabase/issues/72224))
- to_session endpoint triggers the “Login from new device” email every time ([#68220](https://github.com/metabase/metabase/issues/68220))
- Pivot table - misalignment of rows / columns when a scroll bar is present ([#57986](https://github.com/metabase/metabase/issues/57986))
- data_model-only export will always fail if there is a card in a personal collection used by anything in normal collections ([#71940](https://github.com/metabase/metabase/issues/71940))

**Metabot**

- Metabot can’t update or create transforms ([#71100](https://github.com/metabase/metabase/issues/71100))
- “Have Metabot fix it” - fixed question is treated as new on Save ([#68992](https://github.com/metabase/metabase/issues/68992))
