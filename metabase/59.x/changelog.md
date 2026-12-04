# Metabase 59.x

- [Official changelog](https://www.metabase.com/changelog/59)
- [Version support](https://www.metabase.com/version-support)
- Release date: `2026-02-12` | End of life (EOL): `2026-09-01`
- Consolidated releases (21 public releases + 1 private security range `59.20–59.28`, newest first): `59.31`, `59.30`, `59.29`, `59.20–59.28`, `59.19`, `59.18`, `59.17`, `59.16`, `59.15`, `59.14`, `59.12`, `59.11`, `59.10`, `59.9`, `59.8`, `59.7`, `59.6`, `59.5`, `59.4`, `59.3`, `59.2`, `59.1`

## Metabase 59.31

[Official changelog](https://www.metabase.com/changelog/59#metabase-5931)

### Upgrading | 59.31

#### Metabase Open Source | 59.31

- Docker image: [`metabase/metabase:v0.59.31.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.59.31.x/metabase.jar)

#### Metabase Enterprise | 59.31

- Docker image: [`metabase/metabase-enterprise:v1.59.31.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.59.31.x/metabase.jar)

### Enhancements | 59.31

#### Administration

- Metabase now encrypts any plaintext values in encrypted-at-rest database columns automatically on startup. [#81498](https://github.com/metabase/metabase/pull/81498)
- Subscription and alert recipient details are now encrypted, and sending enforces the email allow-list for added security. [#81227](https://github.com/metabase/metabase/pull/81227)
- Reject impersonation role equal to the driver default-role sentinel [#80616](https://github.com/metabase/metabase/pull/80616)
- Require native query permission to author native query actions through API [#80612](https://github.com/metabase/metabase/pull/80612)

#### Database

- Improved performance by filtering schemas server-side when all target schemas are named exactly. [#81250](https://github.com/metabase/metabase/pull/81250)

#### Embedding

- SAML login popups now work correctly when embedded via the Embedding SDK. [#80479](https://github.com/metabase/metabase/pull/80479)

#### Operation

- Profiling bundles now include the full log output for easier troubleshooting. [#80848](https://github.com/metabase/metabase/pull/80848)

#### Querying

- Reduce unnecessary server round-trips when loading data, improving load performance. [#80958](https://github.com/metabase/metabase/pull/80958)

### Fixes | 59.31

#### Administration

- Serialization export now shows a clear, actionable error when the specified collection ID doesn’t exist. [#80809](https://github.com/metabase/metabase/pull/80809)
- Metabase no longer encrypts an existing app database automatically on startup; use the new `enable-encryption` command instead. [#81237](https://github.com/metabase/metabase/pull/81237)
- Fix database metadata endpoint failing for non-admin users with table-level permissions. [#81397](https://github.com/metabase/metabase/pull/81397)
- Fixed Slack bug report API to respect the bug-reporting feature flag and correctly attribute reports to the authenticated user. [#80467](https://github.com/metabase/metabase/pull/80467)
- Fix permission check when reverting a table/model revision to properly validate against the restored definition’s table. [#80553](https://github.com/metabase/metabase/pull/80553)
- Generic OIDC login now requires the email_verified claim, preventing account takeover via unverified emails. [#80269](https://github.com/metabase/metabase/pull/80269)
- Fixed a security issue where JWT SSO group sync could allow arbitrary SQL execution via crafted group name claims. [#80615](https://github.com/metabase/metabase/pull/80615)

#### Database

- Fixed Postgres filters using current time to correctly compile with the converted timezone. [#80155](https://github.com/metabase/metabase/issues/80155)
- Fixed ClickHouse queries not applying the report timezone, causing date filters to be off. [#79671](https://github.com/metabase/metabase/issues/79671)

#### Embedding

- Public/embed endpoints now only expose param_fields for public Field columns and enabled parameters, improving security. [#81383](https://github.com/metabase/metabase/pull/81383)
- Improve security by verifying the source of SAML popup messages during embedded SSO login. [#80494](https://github.com/metabase/metabase/pull/80494)

#### Organization

- Fixes PUT /api/notification/:id incorrectly deleting and recreating notifications, causing a 404 when the request body omitted the id. [#79821](https://github.com/metabase/metabase/pull/79821)

#### Reporting

- Fix parameter and heading text not being escaped properly in notification emails. [#80055](https://github.com/metabase/metabase/pull/80055)
- Fixes a security issue allowing unsafe links/scripts in dashboard heading cards in email notifications. [#80597](https://github.com/metabase/metabase/pull/80597)

## Metabase v59.30

[Official changelog](https://www.metabase.com/changelog/59#metabase-v5930)

### Upgrading | 59.30

#### Metabase Open Source | 59.30

- Docker image: [`metabase/metabase:v0.59.30.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.59.30.x/metabase.jar)

#### Metabase Enterprise | 59.30

- Docker image: [`metabase/metabase-enterprise:v1.59.30.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.59.30.x/metabase.jar)

### Enhancements | 59.30

#### Administration

- Reject impersonation role equal to the driver default-role sentinel [#80616](https://github.com/metabase/metabase/pull/80616)
- Require native query permission to author native query actions through API [#80612](https://github.com/metabase/metabase/pull/80612)
- Add a setting to sign session keys with a server-side secret [#80046](https://github.com/metabase/metabase/pull/80046)
- Adds an additional permission check on test subscription endpoint. [#80136](https://github.com/metabase/metabase/pull/80136)
- Require write permission to send notifications and to use inline channels [#80069](https://github.com/metabase/metabase/pull/80069)

#### Embedding

- Embedding now supports specifying multiple fallback fonts, not just a single font. [#80442](https://github.com/metabase/metabase/pull/80442)

#### Organization

- Add access and visibility checks to comments and mentions [#80142](https://github.com/metabase/metabase/pull/80142)

### Bug fixes | 59.30

#### Database

- Error saving query execution info: String value is misquoted as identifier [#74468](https://github.com/metabase/metabase/issues/74468)

#### Querying

- Query timeouts result in opaque metabase error “query_processor.middleware.cache Error processing query: Assert failed: (some? %)” [#66655](https://github.com/metabase/metabase/issues/66655)
- Fix Mongo native query preview sidebar after removing default row limit [#80395](https://github.com/metabase/metabase/pull/80395)

## Metabase 59.29

[Official changelog](https://www.metabase.com/changelog/59#metabase-5929)

### Upgrading | 59.29

#### Metabase Open Source | 59.29

- Docker image: [`metabase/metabase:v0.59.29.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.59.29.x/metabase.jar)

#### Metabase Enterprise | 59.29

- Docker image: [`metabase/metabase-enterprise:v1.59.29.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.59.29.x/metabase.jar)

### Release information | 59.29

This release is focused on hardening Metabase security. Many of these changes have already been included in minor releases that we published only as JAR and Docker images.

Some security measures required us to introduce breaking changes to Metabase.

**Breaking changes** include:

- We no longer support using Metabase API in undocumented ways, or in ways that aren’t strictly required by our frontend
  - One of the more notable API changes is that `/api/card/{card-id}/query/{export-format}` endpoint now requires a non-blank `id` for every parameter in `parameters` array. The parameter’s id can be taken from the card’s parameter array entry: `GET /api/card/{card-id}` returns a parameters array where each entry has an id (a UUID), plus slug and target , so you can map your filter names to ids once and reuse them.
- Users now need “View” collection permissions to everything a question depends on, including models, metrics, and other questions, all the way down the dependency chain.
  - If any dependency in that chain is in a collection that the user lacks View access to, the card will now fail with a permissions error referencing an item they cannot access.
- Database secrets are no longer exported with serialization. Imports will still work.

### Other enhancements | 59.29

- Security advisory version range display [#78649](https://github.com/metabase/metabase/pull/78649)
- Add warehouse-allowed-hosts setting to control networks Metabase may connect to [#79181](https://github.com/metabase/metabase/pull/79181)

### Bug fixes | 59.29

#### Administration

- False Positive Notification for SC-2026-015 in v1.58 [#79404](https://github.com/metabase/metabase/issues/79404)
- JWT SSO + tenancy: a JWT carrying a valid `@tenant` for an existing tenant intermittently creates a non-tenant (internal) user [#78413](https://github.com/metabase/metabase/issues/78413)

#### Database

- Large-scale Databricks with multiple catalogs enabled: IN tuple comparison slows down field sync and takes ~3.5 minutes per schema [#79504](https://github.com/metabase/metabase/issues/79504)
- Ambiguous URI path separator Error [#59984](https://github.com/metabase/metabase/issues/59984)

#### Embedding

- Allow copy to clipboard in embedded apps [#80067](https://github.com/metabase/metabase/issues/80067)
- Embedding SDK: resizing a table column in a dashboard crashes the card — “Maximum update depth exceeded” (ResizeObserver → setState loop) [#78557](https://github.com/metabase/metabase/issues/78557)

#### Operation

- Improve performance of GET /api/collection endpoint [#79073](https://github.com/metabase/metabase/pull/79073)

#### Querying

- SQL Server: “Today” (relative date) filter on a `datetimeoffset` column returns the wrong rows when the report timezone is not UTC [#78612](https://github.com/metabase/metabase/issues/78612)
- Metrics don’t work for users in a Customer RCLS Permission Group [#76044](https://github.com/metabase/metabase/issues/76044)

## Metabase 59.20 - Metabase 59.28

[Official changelog](https://www.metabase.com/changelog/59#metabase-5920---metabase-5928)

Metabase releases 59.20-59.28 were private releases focused on hardening Metabase security. All changes from 59.20-59.28 were incorporated into the public release Metabase 59.29.

## Metabase 59.19

[Official changelog](https://www.metabase.com/changelog/59#metabase-5919)

### Upgrading | 59.19

#### Metabase Open Source | 59.19

- Docker image: [`metabase/metabase:v0.59.19.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.59.19.x/metabase.jar)

#### Metabase Enterprise | 59.19

- Docker image: [`metabase/metabase-enterprise:v1.59.19.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.59.19.x/metabase.jar)

### Bug fixes | 59.19

- v1.62.5 blocks updating dashboards having a dashcard whose question is internal to another dashboard ([#78131](https://github.com/metabase/metabase/issues/78131))
- Guest Embedding Filter Dropdown doesn’t work when DB routing is enabled ([#78224](https://github.com/metabase/metabase/issues/78224))

## Metabase 59.18

[Official changelog](https://www.metabase.com/changelog/59#metabase-5918)

### Upgrading | 59.18

#### Metabase Open Source | 59.18

- Docker image: [`metabase/metabase:v0.59.18.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.59.18.x/metabase.jar)

#### Metabase Enterprise | 59.18

- Docker image: [`metabase/metabase-enterprise:v1.59.18.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.59.18.x/metabase.jar)

### Enhancements | 59.18

- fix incremental transforms on clickhouse ([#77921](https://github.com/metabase/metabase/issues/77921))
- Resolve the default search engine from capability precedence ([#77418](https://github.com/metabase/metabase/issues/77418))

### Bug fixes | 59.18

**Other**

- Native transform editor crashes when using variables ([#78037](https://github.com/metabase/metabase/issues/78037))

## Metabase 59.17

[Official changelog](https://www.metabase.com/changelog/59#metabase-5917)

### Upgrading | 59.17

#### Metabase Open Source | 59.17

- Docker image: [`metabase/metabase:v0.59.17.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.59.17.x/metabase.jar)

#### Metabase Enterprise | 59.17

- Docker image: [`metabase/metabase-enterprise:v1.59.17.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.59.17.x/metabase.jar)

## Metabase 59.16

[Official changelog](https://www.metabase.com/changelog/59#metabase-5916)

### Upgrading | 59.16

#### Metabase Open Source | 59.16

- Docker image: [`metabase/metabase:v0.59.16.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.59.16.x/metabase.jar)

#### Metabase Enterprise | 59.16

- Docker image: [`metabase/metabase-enterprise:v1.59.16.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.59.16.x/metabase.jar)

### Bug fixes | 59.16

**Embedding**

- Embedding SDK: `MetabotQuestion` intermittently does not show the SQL editor when Metabot opens one — only the result window is visible ([#76702](https://github.com/metabase/metabase/issues/76702))

## Metabase 59.15

[Official changelog](https://www.metabase.com/changelog/59#metabase-5915)

### Upgrading | 59.15

#### Metabase Open Source | 59.15

- Docker image: [`metabase/metabase:v0.59.15.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.59.15.x/metabase.jar)

#### Metabase Enterprise | 59.15

- Docker image: [`metabase/metabase-enterprise:v1.59.15.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.59.15.x/metabase.jar)

### Enhancements | 59.15

- Fix appdb reindex misdirecting writes to the live index ([#76199](https://github.com/metabase/metabase/issues/76199))

### Bug fixes | 59.15

**Querying**

- COALESCE in dates grouped by day of week hides null values ([#76107](https://github.com/metabase/metabase/issues/76107))
- TIME column grouped by sub-day unit in a nested query is cast to `timestamp` and fails on Postgres ([#75193](https://github.com/metabase/metabase/issues/75193))
- Dashboard drill-through omits Question filter after aggregation (works only for the table chart) ([#75089](https://github.com/metabase/metabase/issues/75089))

**Other**

- Download diagnostics — dashboard definition never included ([#75602](https://github.com/metabase/metabase/issues/75602))

## Metabase 59.14

[Official changelog](https://www.metabase.com/changelog/59#metabase-5914)

### Upgrading | 59.14

#### Metabase Open Source | 59.14

- Docker image: [`metabase/metabase:v0.59.14.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.59.14.x/metabase.jar)

#### Metabase Enterprise | 59.14

- Docker image: [`metabase/metabase-enterprise:v1.59.14.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.59.14.x/metabase.jar)

### Enhancements | 59.14

- Further improvements for HTTPS detection ([#75531](https://github.com/metabase/metabase/issues/75531))

## Metabase 59.12

[Official changelog](https://www.metabase.com/changelog/59#metabase-5912)

### Upgrading | 59.12

#### Metabase Open Source | 59.12

- Docker image: [`metabase/metabase:v0.59.12.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.59.12.x/metabase.jar)

#### Metabase Enterprise | 59.12

- Docker image: [`metabase/metabase-enterprise:v1.59.12.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.59.12.x/metabase.jar)

### Enhancements | 59.12

- Avoid invalid chars from keeping appdb reindex to complete ([#73759](https://github.com/metabase/metabase/issues/73759))

### Bug fixes | 59.12

**Administration**

- Allow overriding c3p0 app-db pool settings + support dynamic DB credentials (AWS RDS IAM auth) ([#72705](https://github.com/metabase/metabase/issues/72705))
- Native question with variables show generic server error instead of syntax error ([#71637](https://github.com/metabase/metabase/issues/71637))

**Querying**

- We show the “server issues” screen when the problem is on que query processor (maybe others) ([#71558](https://github.com/metabase/metabase/issues/71558))

## Metabase 59.11

[Official changelog](https://www.metabase.com/changelog/59#metabase-5911)

### Upgrading | 59.11

#### Metabase Open Source | 59.11

- Docker image: [`metabase/metabase:v0.59.11.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.59.11.x/metabase.jar)

#### Metabase Enterprise | 59.11

- Docker image: [`metabase/metabase-enterprise:v1.59.11.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.59.11.x/metabase.jar)

### Enhancements | 59.11

- Allow impersonated writes for custom actions ([#73580](https://github.com/metabase/metabase/issues/73580))
- Ensure Snowflake driver blocks GET and PUT commands. ([#73578](https://github.com/metabase/metabase/issues/73578))

### Bug fixes | 59.11

**Database**

- MySQL database settings stopped working on upgrade to v0.60.3.8 ([#73804](https://github.com/metabase/metabase/issues/73804))

**Querying**

- Scatterplot drill-through omits categorical breakout filter on dashboards (regression) ([#73803](https://github.com/metabase/metabase/issues/73803))

## Metabase 59.10

[Official changelog](https://www.metabase.com/changelog/59#metabase-5910)

### Upgrading | 59.10

#### Metabase Open Source | 59.10

- Docker image: [`metabase/metabase:v0.59.10.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.59.10.x/metabase.jar)

#### Metabase Enterprise | 59.10

- Docker image: [`metabase/metabase-enterprise:v1.59.10.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.59.10.x/metabase.jar)

### Enhancements | 59.10

- Check Mysql connection params for unsafe options ([#73510](https://github.com/metabase/metabase/issues/73510))
- Escape quotes in identifiers in set role statements ([#73248](https://github.com/metabase/metabase/issues/73248))
- fix: cloud migration error should allow restart ([#73231](https://github.com/metabase/metabase/issues/73231))

### Bug fixes | 59.10

**Database**

- ClickHouse connections fail when DB name contains a comma ([#73175](https://github.com/metabase/metabase/issues/73175))

**Querying**

- Incorrect date filter on second drill-through after double summarize ([#72937](https://github.com/metabase/metabase/issues/72937))
- Models + JSON unfolding: grouping by unfolded field fails with missing FROM clause error ([#70445](https://github.com/metabase/metabase/issues/70445))

## Metabase 59.9

[Official changelog](https://www.metabase.com/changelog/59#metabase-599)

### Upgrading | 59.9

#### Metabase Open Source | 59.9

- Docker image: [`metabase/metabase:v0.59.9.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.59.9.x/metabase.jar)

#### Metabase Enterprise | 59.9

- Docker image: [`metabase/metabase-enterprise:v1.59.9.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.59.9.x/metabase.jar)

### Enhancements | 59.9

- Do hold onto appdb transaction during database sync ([#73246](https://github.com/metabase/metabase/issues/73246))
- Materialize describe-fields values rather than leaving postgres connections open ([#73121](https://github.com/metabase/metabase/issues/73121))
- Fix admin > people pagination race conditions ([#72888](https://github.com/metabase/metabase/issues/72888))

### Bug fixes | 59.9

**Querying**

- Wrong query compiled when joining models in one order ([#73198](https://github.com/metabase/metabase/issues/73198))
- I get an “Encountered unexpected token:`<eof>`” when running a query which makes the page crash ([#72858](https://github.com/metabase/metabase/issues/72858))
- Statement cancellation failed ([#72428](https://github.com/metabase/metabase/issues/72428))

## Metabase 59.8

[Official changelog](https://www.metabase.com/changelog/59#metabase-598)

### Upgrading | 59.8

#### Metabase Open Source | 59.8

- Docker image: [`metabase/metabase:v0.59.8.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.59.8.x/metabase.jar)

#### Metabase Enterprise | 59.8

- Docker image: [`metabase/metabase-enterprise:v1.59.8.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.59.8.x/metabase.jar)

### Enhancements | 59.8

- Add Security Center to notify admins about security issues ([#72346](https://github.com/metabase/metabase/issues/72346)) ([#72687](https://github.com/metabase/metabase/issues/72687))
- Add installation of Astral ([#72645](https://github.com/metabase/metabase/issues/72645))

### Bug fixes | 59.8

**Administration**

- effective_type is null for sample database fields ([#72282](https://github.com/metabase/metabase/issues/72282))

**Database**

- Query error in Athena/Trino/Presto if Column name “source” is selected from Nested Question ([#70224](https://github.com/metabase/metabase/issues/70224))

**Operation**

- Remote sync load errors masked by app DB transaction aborted when reporting fails ([#72724](https://github.com/metabase/metabase/issues/72724))
- Remote sync fails switching back from test branch ([#72284](https://github.com/metabase/metabase/issues/72284))

**Querying**

- Pivot table returns 500 error when MB_UNAGGREGATED_QUERY_ROW_LIMIT exceeds new pivot row limit ([#72157](https://github.com/metabase/metabase/issues/72157))

## Metabase 59.7

[Official changelog](https://www.metabase.com/changelog/59#metabase-597)

### Upgrading | 59.7

#### Metabase Open Source | 59.7

- Docker image: [`metabase/metabase:v0.59.7.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.59.7.x/metabase.jar)

#### Metabase Enterprise | 59.7

- Docker image: [`metabase/metabase-enterprise:v1.59.7.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.59.7.x/metabase.jar)

### Enhancements | 59.7

**Other**

- Grant admin access to Helping Hand support user ([#72478](https://github.com/metabase/metabase/issues/72478))
- Fix validation in public dashboard action endpoint ([#72088](https://github.com/metabase/metabase/issues/72088))

### Bug fixes | 59.7

**Database**

- Athena Datasource Error - v0.59.6.4 ([#72532](https://github.com/metabase/metabase/issues/72532))

**Querying**

- Datetimediff gives wrong results ([#71551](https://github.com/metabase/metabase/issues/71551))
- Time column cast breaks query in v57 due to lost field metadata from nested query ([#68065](https://github.com/metabase/metabase/issues/68065))
- Find and Replace panel closes automatically after single replacement in SQL editor ([#67716](https://github.com/metabase/metabase/issues/67716))

**Other**

- We stopped sending the attachments on subscriptions ([#71696](https://github.com/metabase/metabase/issues/71696))

## Metabase 59.6

[Official changelog](https://www.metabase.com/changelog/59#metabase-596)

### Upgrading | 59.6

#### Metabase Open Source | 59.6

- Docker image: [`metabase/metabase:v0.59.6.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.59.6.x/metabase.jar)

#### Metabase Enterprise | 59.6

- Docker image: [`metabase/metabase-enterprise:v1.59.6.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.59.6.x/metabase.jar)

### Enhancements | 59.6

- Fix support access grant password reset failing for deactivated users ([#71598](https://github.com/metabase/metabase/issues/71598))

### Bug fixes | 59.6

- Row and column security through SQL on table with number casted to datetime shows incorrect values ([#69867](https://github.com/metabase/metabase/issues/69867))
- Models Metadata changes does not work for aggregation metrics ([#26755](https://github.com/metabase/metabase/issues/26755))
- No way to update Model Metadata for Aggregate Columns when there are joins in the definition ([#71481](https://github.com/metabase/metabase/issues/71481))

## Metabase 59.5

[Official changelog](https://www.metabase.com/changelog/59#metabase-595)

### Upgrading | 59.5

#### Metabase Open Source | 59.5

- Docker image: [`metabase/metabase:v0.59.5.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.59.5.x/metabase.jar)

#### Metabase Enterprise | 59.5

- Docker image: [`metabase/metabase-enterprise:v1.59.5.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.59.5.x/metabase.jar)

### Enhancements | 59.5

- Hide ‘New metric’ and ‘Publish a table’ actions on Data Studio Library empty state when in read-only mode ([#71112](https://github.com/metabase/metabase/issues/71112))

### Bug fixes | 59.5

**Administration**

- startup fails in 1.59.2.6 from stack overflow in loading analytics ([#70952](https://github.com/metabase/metabase/issues/70952))

**Database**

- Migration failure on large metabase_table during upgrade to v59 ([#70972](https://github.com/metabase/metabase/issues/70972))
- Question with self-join on Redshift cluster throws an error ([#27887](https://github.com/metabase/metabase/issues/27887))

**Embedding**

- Downloading pivot tables created in the SDK results in blank CSVs when you keep the data pivoted ([#70757](https://github.com/metabase/metabase/issues/70757))
- Dancing full-width dashboard embed due to scrollbar show-hide loop ([#70704](https://github.com/metabase/metabase/issues/70704))

**Querying**

- Query editor self-join on table with display name matching DB table name generates invalid SQL ([#71231](https://github.com/metabase/metabase/issues/71231))
- Self-joining table with unfolded JSON columns fails due to duplicate join alias ([#70438](https://github.com/metabase/metabase/issues/70438))
- Reordering native filter widgets is unreliable when variables are inside a snippet ([#69160](https://github.com/metabase/metabase/issues/69160))
- Incremental transforms are failing on BigQuery because BigQuery is stricter about temporal types ([#71291](https://github.com/metabase/metabase/issues/71291))

**Visualization**

- Pivot tables can show incorrect numbers ([#70963](https://github.com/metabase/metabase/issues/70963))
- Pivot table with offset expression in Redshift fails when grouping by two columns ([#70888](https://github.com/metabase/metabase/issues/70888))
- ‘details’ vizualisation smashed to left side .design ([#70028](https://github.com/metabase/metabase/issues/70028))
- Hovering on points on scatter plot triggers a rerender ([#60654](https://github.com/metabase/metabase/issues/60654))

### Already Fixed | 59.5

Issues confirmed to have been fixed in a previous release.

### Under the Hood | 59.5

**Embedding**

- Fixes a loki flaky ([#71225](https://github.com/metabase/metabase/issues/71225))

**Other**

- Use env var indirection in Loki stress-test workflow ([#71349](https://github.com/metabase/metabase/issues/71349))
- Revive and merge PR #67694: disable sync_schema side-effect in db-operations-test ([#71201](https://github.com/metabase/metabase/issues/71201))
- Use official images ([#71121](https://github.com/metabase/metabase/issues/71121))
- Delete Claude bug fix workflow ([#70993](https://github.com/metabase/metabase/issues/70993))

## Metabase 59.4

[Official changelog](https://www.metabase.com/changelog/59#metabase-594)

### Upgrading | 59.4

#### Metabase Open Source | 59.4

- Docker image: [`metabase/metabase:v0.59.4.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.59.4.x/metabase.jar)

#### Metabase Enterprise | 59.4

- Docker image: [`metabase/metabase-enterprise:v1.59.4.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.59.4.x/metabase.jar)

### Enhancements | 59.4

- “Sanitize database details during serialization import” ([#71311](https://github.com/metabase/metabase/issues/71311)) ([#71320](https://github.com/metabase/metabase/issues/71320))
- List dependencies for incremental transforms ([#71316](https://github.com/metabase/metabase/issues/71316))
- Server-side rendering for comment emails ([#70938](https://github.com/metabase/metabase/issues/70938))

### Bug fixes | 59.4

**Administration**

- Search endpoint degradation on v59 when there are a lot of permissions setup ([#70962](https://github.com/metabase/metabase/issues/70962))

**Database**

- Expression editor shows ‘Types are incompatible’ for contains() on Snowflake VARIANT columns ([#70221](https://github.com/metabase/metabase/issues/70221))

**Embedding**

- Static/guest embed doesn’t translate series custom tooltips ([#70434](https://github.com/metabase/metabase/issues/70434))

**Operation**

- Serialization does not stop when the request is cancelled ([#46727](https://github.com/metabase/metabase/issues/46727))

**Visualization**

- Icon dropdown in “new event timeline” menu doesn’t display the icons ([#70766](https://github.com/metabase/metabase/issues/70766))
- Bubble size input keeps value after clearing ([#70709](https://github.com/metabase/metabase/issues/70709))

## Metabase 59.3

[Official changelog](https://www.metabase.com/changelog/59#metabase-593)

### Upgrading | 59.3

#### Metabase Open Source | 59.3

- Docker image: [`metabase/metabase:v0.59.3.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.59.3.x/metabase.jar)

#### Metabase Enterprise | 59.3

- Docker image: [`metabase/metabase-enterprise:v1.59.3.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.59.3.x/metabase.jar)

### Breaking changes | 59.3

- If you are using **incremental SQL transforms**, you’ll need to change your query to use table variable tags, or your transforms will stop working in 59.3. See [Use table tags in SQL incremental transforms](https://www.metabase.com/docs/latest/data-modeling/transforms/query#make-a-query-transform-incremental) for more detail.
  - If you are not using SQL transforms, or your SQL transforms aren’t incremental, you are not affected.

### Enhancements | 59.3

**Administration**

- When the instance already has a “Data Analysts” group, use a different name for Metabase’s built-in data analysts group ([#70594](https://github.com/metabase/metabase/issues/70594))
- When an instance is in read-only mode due to payment issues, show “Read only” warning to everyone, not just admins ([#50593](https://github.com/metabase/metabase/issues/50593))
- Update Athena parameter suggestions to JDBC v3 driver ([#62689](https://github.com/metabase/metabase/issues/62689))

**Data studio**

- Incremental transforms with should use table tags ([#70573](https://github.com/metabase/metabase/issues/70573))
- Don’t run transform jobs if there are no transforms to run ([#70926](https://github.com/metabase/metabase/issues/70926))
- Add info side-panel to Tables and Metrics in the Library ([#69673](https://github.com/metabase/metabase/issues/69673))

**Querying**

- Add the ability to specify alias behavior for table variables ([#70893](https://github.com/metabase/metabase/issues/70893))

**Visualization**

- Fix broken pie chart colors for some strings in static-viz ([#70640](https://github.com/metabase/metabase/issues/70640))
- Use lowest cardinality dimension as default for boxplot ([#70569](https://github.com/metabase/metabase/issues/70569))

**Embedding**

- Fixed color flickering for sdk question titles ([#70842](https://github.com/metabase/metabase/issues/70842))
- Fix nested button DOM nesting in StepperWithCards ([#70667](https://github.com/metabase/metabase/issues/70667))
- Fixed extraneous item in filter popover in embeds ([#70634](https://github.com/metabase/metabase/issues/70634))
- Embedding upsells now open data studio modal in cloud ([#70565](https://github.com/metabase/metabase/issues/70565))

### Bug fixes | 59.3

**Administration**

- Disabling Internal Metabot makes the Metabot component disappear from the embed wizard ([#70818](https://github.com/metabase/metabase/issues/70818))
- Most of the groups have disappeared from /admin/people/groups after upgrading to v0.59.1.6 ([#70629](https://github.com/metabase/metabase/issues/70629))
- Intermittent Styling issue (Overlapping Table Names on Table Metadata Page) ([#70093](https://github.com/metabase/metabase/issues/70093))
- Original homepage shown for a brief moment before showing the custom homepage dashboard ([#69917](https://github.com/metabase/metabase/issues/69917))
- Currency section of Localization settings sometimes fails to load ([#69777](https://github.com/metabase/metabase/issues/69777))
- Password Generator in Admin Panel doesn’t always Generate Passwords that meet the Complexity Requirements ([#68620](https://github.com/metabase/metabase/issues/68620))

**Database**

- New Clickhouse driver v9.7.0 breaks connection with Invalid URL when Enable multiple databases is enabled - 59.2 ([#70798](https://github.com/metabase/metabase/issues/70798))
- New Clickhouse driver v9.7.0 breaks connection when Additional JDBC connection are passed ([#70777](https://github.com/metabase/metabase/issues/70777))
- v59 seems to have broken database connection when ports are left blank ([#70696](https://github.com/metabase/metabase/issues/70696))
- Clickhouse field filter on casted timestamp generates invalid SQL ([#70901](https://github.com/metabase/metabase/issues/70901))

**Embedding**

- Translated guest/static embed doesn’t translate selected filter option for filters connected to custom columns ([#70433](https://github.com/metabase/metabase/issues/70433))

**Reporting**

- We wait for questions to load to make filters searchable ([#70148](https://github.com/metabase/metabase/issues/70148))

**Visualization**

- Trend Viz breaks After Upgrade from 56 ([#70613](https://github.com/metabase/metabase/issues/70613))
- Pivot Table always bins DateTime by Day causing Drill Through to fail ([#70358](https://github.com/metabase/metabase/issues/70358))
- Pie chart percentages not visible/unreadable with multiple breakouts ([#68802](https://github.com/metabase/metabase/issues/68802))
- Native SQL having the first column as numeric breaks funnel chart when send via email/slack ([#28568](https://github.com/metabase/metabase/issues/28568))

**Other**

- Broken dependencies are not surfaced for some mbql queries ([#69927](https://github.com/metabase/metabase/issues/69927))

### Already Fixed | 59.3

Issues confirmed to have been fixed in a previous release.

### Under the Hood | 59.3

**Other**

- Reduce number of tests kept in memory for embedding SDK component tests ([#70928](https://github.com/metabase/metabase/issues/70928))
- Add 403 error handling to rerun-workflows.yml ([#70916](https://github.com/metabase/metabase/issues/70916))
- Add retry + checksum to Clojure install, remove continue-on-error ([#70700](https://github.com/metabase/metabase/issues/70700))

## Metabase 59.2

[Official changelog](https://www.metabase.com/changelog/59#metabase-592)

### Upgrading | 59.2

#### Metabase Open Source | 59.2

- Docker image: [`metabase/metabase:v0.59.2.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.59.2.x/metabase.jar)

#### Metabase Enterprise | 59.2

- Docker image: [`metabase/metabase-enterprise:v1.59.2.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.59.2.x/metabase.jar)

### Breaking changes

- ClickHouse: Additional connection string options must be prefixed with `clickhouse_settings_`, otherwise they won’t take effect. See [ClickHouse docs](https://www.metabase.com/docs/latest/databases/connections/clickhouse).

### Enhancements | 59.2

**Transforms**

- Remove superfluous settings in transform variables ([#70095](https://github.com/metabase/metabase/issues/70095))
- Change transform metering to tier-based keys ([#70366](https://github.com/metabase/metabase/issues/70366))

**Metabot AI**

- Metabot should receive transform errors ([#70462](https://github.com/metabase/metabase/issues/70462))
- Filter out inactive tables for Metabot ([#70440](https://github.com/metabase/metabase/issues/70440))
- Improve appearance of `@`-mention menu in Metabot ([#69650](https://github.com/metabase/metabase/issues/69650))

**Other**

- Allow loading of tables serialized in v58 into in v59+ ([#70486](https://github.com/metabase/metabase/issues/70486))
- Use the default Metabot conversation profile in SQL editor ([#70436](https://github.com/metabase/metabase/issues/70436))
- Fix incomplete URL substring sanitization in LeafletMap ([#70428](https://github.com/metabase/metabase/issues/70428))
- Update jspdf to fix security issues ([#70393](https://github.com/metabase/metabase/issues/70393))
- Don’t call trial check EE endpoint in OSS for Remote Sync upsell ([#70349](https://github.com/metabase/metabase/issues/70349))

### Bug fixes | 59.2

**Administration**

- Remote sync - cannot update dashboard caching policy on a read-only instance ([#70481](https://github.com/metabase/metabase/issues/70481))
- Hashed alias in model becomes unresolvable after upgrade when model uses date-transformed joined field with sandboxing ([#70231](https://github.com/metabase/metabase/issues/70231))
- SSO users locked out after subscription downgrade removes SSO capability ([#70171](https://github.com/metabase/metabase/issues/70171))
- Models from csv uploads to Metabase Cloud Storage disappear ([#69667](https://github.com/metabase/metabase/issues/69667))
- log lines about semantic search don’t mean anything ([#70032](https://github.com/metabase/metabase/issues/70032))

**Database**

- Upgrade ClickHouse JDBC driver to 0.9.6+ to fix Nested column reading ([#70432](https://github.com/metabase/metabase/issues/70432))
- ClickHouse driver incorrectly marks tables inactive and truncates database name with hyphens (e.g. cs-backend-prod) — AWS Cloud ClickHouse ([#58691](https://github.com/metabase/metabase/issues/58691))

**Embedding**

- StaticQuestion layout has empty space when TopBar has no children ([#70391](https://github.com/metabase/metabase/issues/70391))
- Table viz guest embeds don’t span the whole width of the component (but static embeds did) ([#69831](https://github.com/metabase/metabase/issues/69831))

**Querying**

- Nil expression key when model custom column is a direct field reference ([#70232](https://github.com/metabase/metabase/issues/70232))
- Pivot table with offset expressions fails on Redshift: constant PARTITION BY ([#70088](https://github.com/metabase/metabase/issues/70088))
- Generate same SQL for queries that use dashboard parameters or question filters (“exclude date” filters) ([#68479](https://github.com/metabase/metabase/issues/68479))
- Model custom column name does not persist in saved questions ([#65532](https://github.com/metabase/metabase/issues/65532))
- Columns Renamed in Model Metadata aren’t Propagated to Downstream Questions in Some Cases ([#64490](https://github.com/metabase/metabase/issues/64490))
- Filter/Summarize/Editor buttons don’t collapse or wrap on smaller screen widths ([#62784](https://github.com/metabase/metabase/issues/62784))

**Visualization**

- Pivot Table shows a blank card when rendered on a dashboard ([#70019](https://github.com/metabase/metabase/issues/70019))
- Pie chart represents only a single series when there should be more ([#52686](https://github.com/metabase/metabase/issues/52686))

**Other**

- Transforms are enabled for self-hosted pro licences in v57 and v58 ([#70430](https://github.com/metabase/metabase/issues/70430))

## Metabase 59.1

[Official changelog](https://www.metabase.com/changelog/59#metabase-591)

### What’s in the release? | 59.1

- [New features](https://www.metabase.com/changelog/59#new-features--591)
- [Embedded analytics updates](https://www.metabase.com/changelog/59#embedded-analytics-updates--591)
- [Enhancements](https://www.metabase.com/changelog/59#enhancements--591)
- [Notable UI changes](https://www.metabase.com/changelog/59#notable-ui-changes--591)
- [Bug fixes](https://www.metabase.com/changelog/59#bug-fixes--591)

### Upgrading | 59.1

#### Metabase Open Source | 59.1

- Docker image: [`metabase/metabase:v0.59.1.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.59.1.x/metabase.jar)

#### Metabase Enterprise | 59.1

- Docker image: [`metabase/metabase-enterprise:v1.59.1.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.59.1.x/metabase.jar)

### New features | 59.1

#### Data Studio

[Data Studio](https://www.metabase.com/docs/v0.59/data-studio/overview) provides tools to shape and track your data so everyone can trust the numbers.

- **Create an easy-to-understand semantic layer** to match how people think about your business.
- **Speed up queries** by transforming tables to anticipate usage patterns.
- **View dependency graphs** to identify and fix problems before they impact reports.

What’s in Data Studio:

- [**Library***](https://www.metabase.com/docs/v0.59/data-studio/library). A curated space for your organization’s most trusted analytics content—tables, metrics, and SQL snippets that your data team recommends.
- [**Data structure**](https://www.metabase.com/docs/v0.59/data-studio/data-structure). Add table metadata to make tables easier to work with.
- [**Glossary**](https://www.metabase.com/docs/v0.59/exploration-and-organization/data-model-reference#glossary). Define terms relevant to your business, both for people and agents trying to understand your data.
- [**Dependency graph***](https://www.metabase.com/docs/v0.59/data-studio/dependency-graph). A visual map of how your content connects, so you can understand the impact of changes before you make them.
- [**Dependency diagnostics***](https://www.metabase.com/docs/v0.59/data-studio/dependency-diagnostics). See which items have broken dependencies, or that aren’t used.
- [**Transforms**](https://www.metabase.com/docs/v0.59/data-studio/transforms/transforms-overview). Wrangle your data in Metabase, write the query results back to your database, and reuse them in Metabase as sources for new queries.

Data studio comes with [new permissions](https://www.metabase.com/docs/v0.59/people-and-groups/managing#data-analysts)*, [git sync](https://www.metabase.com/docs/v0.59/installation-and-operation/remote-sync)*, and an option to add a [separate connection](https://www.metabase.com/docs/v0.59/databases/writeable-connection)* for write operations.

* Available on [Pro and Enterprise plans](https://www.metabase.com/pricing).

#### Visualizations

- [Box and whisker](https://www.metabase.com/docs/v0.59/questions/visualizations/box-plot) visualization ([#10783](https://github.com/metabase/metabase/issues/10783)).
  - Our second-most requested viz type is here!
  - To build a box plot, build a query with a numeric column and one or two grouping dimensions, then select “Box plot” in visualization settings.
- [Conditional colors](https://www.metabase.com/docs/v0.59/questions/visualizations/numbers#conditional-colors) for the “Big number” visualization type.
  - You can choose to display the number a certain color based on condition, for example green for <10, red for >10.

#### AI

- [Single-shot text-to-SQL generation](https://www.metabase.com/docs/v0.59/ai/sql-generation) for Metabase Open Source
  - AI for everyone! Open source self-hosted users can now BYO Anthropic key to generate SQL code.
  - Go to the *Admin Settings > AI* to enable, and then try it in SQL editor with Ctrl/Cmd+Shift+I.
- [Agent API](https://www.metabase.com/docs/v0.59/ai/agent-api) (Pro/Enterprise)
  - Programmatic API for LLM agents and external tools to query Metabase’s semantic layer (tables, metrics, segments, measures). Includes streaming response support and authenticated endpoints.
- Configure embedded and internal Metabot separately.

### Embedded analytics updates | 59.1

#### Modular embedding

- [Content translations](https://www.metabase.com/docs/v0.59/embedding/translations) in modular embedding and the SDK ([#63395](https://github.com/metabase/metabase/issues/63395)) (Pro/Enterprise).
  - Translate chart titles, column names, and even data itself. Upload a dictionary and pass a locale parameter to your embed.
  - Previously only available for static/guest embedding. Now in v59expanded to authenticated modular embeds.
- [Alerts in modular embedding](https://www.metabase.com/docs/v0.59/embedding/components#attributes-1) (Pro/Enterprise).
  - Both `StaticQuestion` and `InteractiveQuestion` components in modular embedding now have the option to enable email [alerts](https://www.metabase.com/docs/v0.59/questions/alerts).
  - Reminder: dashboards subscriptions were already added to modular embedding in v58.
- [SQL editor component](https://www.metabase.com/docs/v0.59/embedding/components#question) in modular embedding [#67295](https://github.com/metabase/metabase/issues/67295) (Pro/Enterprise)
  - You can now embed the SQL editor by using the interactive question component with `question-id = new-native`.
  - Keep in mind that there’s a lot of nuance to how Metabase permissions work with SQL! Make sure to thoroughly review docs for your permission setup if you’re planning to enable SQL editor for your embedding users.
- Auto-refresh support for modular embedding([#68195](https://github.com/metabase/metabase/issues/68195)) (Pro/Enterprise).
- [`handleLink` function](https://www.metabase.com/docs/v0.59/embedding/sdk/plugins#handlelink) for modular embedding (Pro/Enterprise).
  - Customize what happens when links are clicked in your embedded components
  - Previously only available in the React SDK (since v57). Now available in any modular embedding setup.
- [Support saving and editing questions created with Metabot](https://www.metabase.com/docs/v0.59/embedding/sdk/ai-chat#props) in modular embedding ([#66073](https://github.com/metabase/metabase/issues/66073))
  - Previously, embedded Metabot could create a question/chart, but users did not have the option to save it
  - In v59, you can pass a parameter to control whether you want to enable saving questions generated by Metabot.
- Guest embedding can now be used when database routing is enabled. Metabase will use the primary database.
  - Guest embedding doesn’t have a logged-in Metabase user, so there’s no way to actually “route” the queries. This update just ensures that the guest embedding functionality is not blocked when DB routing is enabled. All queries from guest embeds will be routed through the primary database.

#### Tenants

[Tenant](https://www.metabase.com/docs/v0.59/embedding/tenants) (Pro/Enterprise only) were released in v58. They simplify content and permission management in multi-tenant Metabases. In v59, we released a couple of improvements:

- [Create tenant attributes with JWT](https://www.metabase.com/docs/v0.59/embedding/tenants#setting-tenant-attributes-using-tenant-claims).
  - Pass `@tenant.attribute` in your JWT to create a tenant attribute. Tenant attributes can be used to configure data permissions.
  - In v58, you could only create tenant attributes through the Metabase UI. In v59, the setup can be automated via JWT.
- Configure access to tenant collections
  - In v58, only admins had access to tenant collections. In v59, you can grant access to tenant collections to other groups of internal users

### Enhancements | 59.1

- Toggle to [enable/disable Metabot](https://www.metabase.com/docs/v0.59/ai/metabot).
- Redesigned [item picker](https://www.metabase.com/docs/v0.59/questions/query-builder/editor#pick-data): context-aware, single unified list with model filtering, and first-class search by name and type.
- Duplicate [documents](https://www.metabase.com/docs/v0.59/documents/introduction) through three-dots menu.
- Support [SQL snippets](https://www.metabase.com/docs/v0.59/questions/native-editor/snippets) in [Remote Sync](https://www.metabase.com/docs/v0.59/installation-and-operation/remote-sync).
- Allow setting custom Y-axis range that cuts off data points ([#10434](https://github.com/metabase/metabase/issues/10434)).
- Support for [measures and segments](https://www.metabase.com/docs/v0.59/data-modeling/segments) in Metabot.
- Allow creating [measures and segments](https://www.metabase.com/docs/v0.59/data-modeling/segments) for hidden tables.

<details>
<summary>See more...</summary>

**Metabot**

- Always run Metabot-triggered refingerprinting in admin context to match sync behavior ([#70087](https://github.com/metabase/metabase/issues/70087))
- Update v59 sample Examples visualizations and dashboard. ([#70075](https://github.com/metabase/metabase/issues/70075))
- [59] Security fix ([#69923](https://github.com/metabase/metabase/issues/69923))
- Adding an event to a synced collection should put collection in dirty state ([#69768](https://github.com/metabase/metabase/issues/69768))
- Show default pie/map charts for queries with multiple metrics ([#69664](https://github.com/metabase/metabase/issues/69664))
- Correct function for fetching field values in Metabot tools ([#69589](https://github.com/metabase/metabase/issues/69589)
- Add loading state to “Pull changes” remote sync dropdown ([#69380](https://github.com/metabase/metabase/issues/69380))
- Implement DB-level caching of premium features ([#69241](https://github.com/metabase/metabase/issues/69241))
- Unify table visibility with can-query semantics ([#69199](https://github.com/metabase/metabase/issues/69199))
- Prevent editing snippets from question editor when remote sync is read-only ([#69147](https://github.com/metabase/metabase/issues/69147))
- fix: cancelling remote sync tasks dismisses modal ([#67613](https://github.com/metabase/metabase/issues/67613))
- `MB_MONITOR_PERFORMANCE` configuration option ([#69298](https://github.com/metabase/metabase/issues/69298))
- Resolved CVE-2026-25639 ([#69340](https://github.com/metabase/metabase/issues/69340))
- Security dependency bump for brace-expansion ([#67401](https://github.com/metabase/metabase/issues/67401))
- Glossary deduplication UX fix ([#68243](https://github.com/metabase/metabase/issues/68243))

**UI polish**

- feat(dashboard): move subscriptions to action menu ([#64950](https://github.com/metabase/metabase/issues/64950))
- Do not automatically open data reference sidebar for new SQL questions when Metabot sidebar is active ([#70120](https://github.com/metabase/metabase/issues/70120))
- Close @-mention popup in Metabot when pressing esc ([#69485](https://github.com/metabase/metabase/issues/69485))
- Don’t show hosting upsell in “Updates” to pro self hosted users ([#69522](https://github.com/metabase/metabase/issues/69522))
- Preserve new lines when pasting text into Metabot chat ([#69493](https://github.com/metabase/metabase/issues/69493))
- Line height of placeholder text in metabot side panel should be 20px ([#69377](https://github.com/metabase/metabase/issues/69377))
- Do not select query text while resizing code editor ([#68970](https://github.com/metabase/metabase/issues/68970))
- Better error message for unauthenticated requests in Metabot chat ([#69352](https://github.com/metabase/metabase/issues/69352))
- Add tooltips for Metabot message action buttons ([#69369](https://github.com/metabase/metabase/issues/69369))
- Group SSL/SSH settings together in database connection UI ([#67682](https://github.com/metabase/metabase/issues/67682))
- Filter counter chip text color update ([#68958](https://github.com/metabase/metabase/issues/68958))

</details>

### Notable UI changes | 59.1

- The data picker in the query builder has been streamlined and will only show relevant content by default (e.g. the current database). Click on “Browse all” to get the full data picker. Bonus: you can now search for data inline by just typing in the **Data** field without opening the full data picker.
- “Subscription” button on dashboard has moved to the **three-dots** menu (out of the **Sharing** menu)

### Bug fixes | 59.1

**Administration**

- Email subscriptions are unreadable in Outlook dark mode ([#68165](https://github.com/metabase/metabase/issues/68165))
- Group membership removal from custom groups is not recorded in activity log ([#66905](https://github.com/metabase/metabase/issues/66905))
- Application fails to load if token check endpoint is unroutable ([#67697](https://github.com/metabase/metabase/issues/67697))
- Non-admins can’t see segments in data reference ([#63782](https://github.com/metabase/metabase/issues/63782))
- `TIMESTAMP_NTZ` columns aren’t syncable with Databricks JDBC ([#47359](https://github.com/metabase/metabase/issues/47359))
- Data models don’t update to reflect fields that have been removed from the parent table ([#45919](https://github.com/metabase/metabase/issues/45919))

**Database**

- Can’t add filters on boolean MySQL columns when the data source is a model ([#65826](https://github.com/metabase/metabase/issues/65826))
- Redshift external tables have unknown types for string/enum columns on sync ([#63025](https://github.com/metabase/metabase/issues/63025))
- Druid: can’t use count aggregation while grouping on a field named “count” ([#10670](https://github.com/metabase/metabase/issues/10670))

**Embedding**

- [SDK] View details button on row index doesn’t work ([#68975](https://github.com/metabase/metabase/issues/68975))
- IsSticky CSS applied to Parameter/Filter Panel upon scroll, not when panel sticks ([#66742](https://github.com/metabase/metabase/issues/66742))
- [SDK] After drilling a question from a dashboard, the “Return to” link doesn’t do anything ([#68555](https://github.com/metabase/metabase/issues/68555))
- Back button on eajs browser component doesn’t work ([#69273](https://github.com/metabase/metabase/issues/69273))
- Broken Metabase icon in SDK banner when using EE with license ([#69215](https://github.com/metabase/metabase/issues/69215))

**Documents**

- viewing a document adds a revision (which errored) ([#69293](https://github.com/metabase/metabase/issues/69293))
- Can’t copy/paste a chart in Documents ([#66504](https://github.com/metabase/metabase/issues/66504))
- Ctrl-clicking on a link doesn’t open in a new window in Documents ([#66448](https://github.com/metabase/metabase/issues/66448))
- Limited choice of tables and dashboards to link in Documents ([#62727](https://github.com/metabase/metabase/issues/62727))
- Document printing fix ([#66972](https://github.com/metabase/metabase/issues/66972))

**Querying**

- The breakpoint for making the view-the-sql side panel 100% wide is too aggressive ([#67767](https://github.com/metabase/metabase/issues/67767))
- Empty schema isn’t visible after running “Sync database schema” ([#68378](https://github.com/metabase/metabase/issues/68378))
- Filters in dashboards stick to old tables when switching the data source of a model ([#67679](https://github.com/metabase/metabase/issues/67679))
- Filtering for a backslash on a text field with “contains” doesn’t show results ([#67075](https://github.com/metabase/metabase/issues/67075))
- Update filter click behavior grouped by hour doesn’t respect the hour part ([#58556](https://github.com/metabase/metabase/issues/58556))
- Custom columns in models show in the column selector and the query ([#50178](https://github.com/metabase/metabase/issues/50178))

**Visualization**

- Conditional Formatting affected rows with dark colors are unreadable in Subscriptions ([#66833](https://github.com/metabase/metabase/issues/66833))
- Export errors should be reported to the frontend rather than resulting in invalid exports ([#21937](https://github.com/metabase/metabase/issues/21937))
- Clicking on detail view for a map pin resets zoom if there’s a filter applied ([#65076](https://github.com/metabase/metabase/issues/65076))
- Row chart tooltip doesn’t reflect column rename ([#68137](https://github.com/metabase/metabase/issues/68137))

**Other**

- CSV and XLSX downloads broken with “Local symbol ($)” currency format ([#69779](https://github.com/metabase/metabase/issues/69779))
- OpenAPI Spec Doc does not follow OpenAPI 3.1.0 spec ([#67748](https://github.com/metabase/metabase/issues/67748))
- Python transforms not enabled after adding to the trial ([#70109](https://github.com/metabase/metabase/issues/70109))
- Bookmark list isn’t updated when you archive a collection containing a bookmarked item ([#44499](https://github.com/metabase/metabase/issues/44499))
- Add error state for incorrect CSV/TSV file upload type ([#40589](https://github.com/metabase/metabase/issues/40589))
- Non-string column names crash the Python data editor ([#67892](https://github.com/metabase/metabase/issues/67892))
