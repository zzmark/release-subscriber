# Metabase 58.x

- [Official changelog](https://www.metabase.com/changelog/58)
- [Version support](https://www.metabase.com/version-support)
- Release date: `2025-12-17` | Support status: Active Long-Term Support (LTS) | End of life (EOL): `2027-02-17`
- Consolidated releases (37 public releases + 1 private security range `58.23–58.30`, newest first): `58.47`, `58.46`, `58.45`, `58.44`, `58.43`, `58.42`, `58.41`, `58.40`, `58.39`, `58.38`, `58.37`, `58.35`, `58.34`, `58.33`, `58.32`, `58.31`, `58.23–58.30`, `58.22`, `58.21`, `58.20`, `58.19`, `58.18`, `58.17`, `58.16`, `58.15`, `58.13`, `58.12`, `58.11`, `58.10`, `58.9`, `58.8`, `58.7`, `58.6`, `58.5`, `58.4`, `58.3`, `58.2`, `58.1`

## Metabase 58.47

[Official changelog](https://www.metabase.com/changelog/58#metabase-5847)

### Upgrading | 58.47

#### Metabase Open Source | 58.47

- Docker image: [`metabase/metabase:v0.58.47.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.58.47.x/metabase.jar)

#### Metabase Enterprise | 58.47

- Docker image: [`metabase/metabase-enterprise:v1.58.47.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.58.47.x/metabase.jar)

### Enhancements | 58.47

#### Administration

- Saved SMTP passwords are reused only when the host, port, security mode and username are unchanged. [#90660](https://github.com/metabase/metabase/pull/90660)
- Add admin-write-public-read setting visibility and refuse disabled password login earlier [#89661](https://github.com/metabase/metabase/pull/89661)
- Security Center is now available on trial subscriptions. [#90322](https://github.com/metabase/metabase/pull/90322)

### Bug fixes | 58.47

#### Administration

- Env var with alphanumeric segment gets mistranslated and shows as unset or reads wrong value [#83713](https://github.com/metabase/metabase/issues/83713)

## Metabase 58.46

[Official changelog](https://www.metabase.com/changelog/58#metabase-5846)

### Upgrading | 58.46

#### Metabase Open Source | 58.46

- Docker image: [`metabase/metabase:v0.58.46.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.58.46.x/metabase.jar)

#### Metabase Enterprise | 58.46

- Docker image: [`metabase/metabase-enterprise:v1.58.46.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.58.46.x/metabase.jar)

### Enhancements | 58.46

#### Administration

- Admins can re-allow restricted database connection parameters, such as Athena’s ConnectionProvider, via the MB_ALLOW_CONNECTION_PARAMETERS environment variable or mb.allow.connection.parameters system property. [#89449](https://github.com/metabase/metabase/pull/89449)

#### Querying

- Fix detection of columns from implicit joins when an earlier stage uses the same foreign key as an explicit join. [#89771](https://github.com/metabase/metabase/pull/89771)

### Bug fixes | 58.46

#### Administration

- Cancelling a Cloud migration stops the scheduler and never restarts it [#84138](https://github.com/metabase/metabase/issues/84138)
- Custom actions on impersonated databases fail with “Must be a single select statement” [#73396](https://github.com/metabase/metabase/pull/73396)

## Metabase 58.45

[Official changelog](https://www.metabase.com/changelog/58#metabase-5845)

### Upgrading | 58.45

#### Metabase Open Source | 58.45

- Docker image: [`metabase/metabase:v0.58.45.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.58.45.x/metabase.jar)

#### Metabase Enterprise | 58.45

- Docker image: [`metabase/metabase-enterprise:v1.58.45.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.58.45.x/metabase.jar)

### Enhancements | 58.45

#### Other

- Refine subscription unsubscribe behavior [#88864](https://github.com/metabase/metabase/pull/88864)

### Bug fixes | 58.45

#### Administration

- Security Center tells admins to “Update to X or later” right after they upgrade to X [#85765](https://github.com/metabase/metabase/issues/85765)
- Un-hiding a table breaks serialization imports [#77628](https://github.com/metabase/metabase/issues/77628)

## Metabase 58.44

[Official changelog](https://www.metabase.com/changelog/58#metabase-5844)

### Upgrading | 58.44

#### Metabase Open Source | 58.44

- Docker image: [`metabase/metabase:v0.58.44.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.58.44.x/metabase.jar)

#### Metabase Enterprise | 58.44

- Docker image: [`metabase/metabase-enterprise:v1.58.44.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.58.44.x/metabase.jar)

### Bug fixes | 58.44

#### Administration

- Un-hiding a table breaks serialization imports [#77628](https://github.com/metabase/metabase/issues/77628)
- Security Center updates `last_checked_at` even if advisories failed to fetch, ignores failures [#86907](https://github.com/metabase/metabase/issues/86907)

## Metabase 58.43

[Official changelog](https://www.metabase.com/changelog/58#metabase-5843)

### Upgrading | 58.43

#### Metabase Open Source | 58.43

- Docker image: [`metabase/metabase:v0.58.43.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.58.43.x/metabase.jar)

#### Metabase Enterprise | 58.43

- Docker image: [`metabase/metabase-enterprise:v1.58.43.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.58.43.x/metabase.jar)

### Enhancements | 58.43

#### Administration

- Password reset now requires a new password that differs from the current one. [#86023](https://github.com/metabase/metabase/pull/86023)

#### Embedding

- Enforce domain boundaries in allowed iframe host matching [#87466](https://github.com/metabase/metabase/pull/87466)

### Bug fixes | 58.43

#### Administration

- Custom maps can’t load GeoJSON from internal hosts since 63.19 and 64.1 [#87819](https://github.com/metabase/metabase/issues/87819)
- enable-encryption fails on a never-encrypted DB [#82786](https://github.com/metabase/metabase/issues/82786)

#### Database

- sync_schema requests are not coalesced, and run concurrently across instances/pods that share an app DB [#87018](https://github.com/metabase/metabase/issues/87018)

## Metabase 58.42

[Official changelog](https://www.metabase.com/changelog/58#metabase-5842)

### Upgrading | 58.42

#### Metabase Open Source | 58.42

- Docker image: [`metabase/metabase:v0.58.42.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.58.42.x/metabase.jar)

#### Metabase Enterprise | 58.42

- Docker image: [`metabase/metabase-enterprise:v1.58.42.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.58.42.x/metabase.jar)

### Enhancements | 58.42

- CVE-2026-114938 mitigation [#87462](https://github.com/metabase/metabase/pull/87462)
- Upgrade the MongoDB Java driver to 5.12+ for full MongoDB 9.0 compatibility [#87472](https://github.com/metabase/metabase/issues/87472)

## Metabase 58.41

[Official changelog](https://www.metabase.com/changelog/58#metabase-5841)

### Upgrading | 58.41

#### Metabase Open Source | 58.41

- Docker image: [`metabase/metabase:v0.58.41.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.58.41.x/metabase.jar)

#### Metabase Enterprise | 58.41

- Docker image: [`metabase/metabase-enterprise:v1.58.41.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.58.41.x/metabase.jar)

### Enhancements | 58.41

- Moving or creating cards, documents, collections in the root collection now requires write permission on the root collection. [#86225](https://github.com/metabase/metabase/pull/86225)
- Grant least access to newly added databases for all tenant users group [#86277](https://github.com/metabase/metabase/pull/86277)

### Bug fixes | 58.41

#### Administration

- JWT group sync toggle shows OFF when MB_JWT_GROUP_SYNC=true [#82849](https://github.com/metabase/metabase/issues/82849)
- `security-advisory-match` audit events contain no information [#86303](https://github.com/metabase/metabase/issues/86303)
- Email scanning services with URL scanning unsubscribe users from Metabase email subscriptions/alerts/notifications [#83690](https://github.com/metabase/metabase/issues/83690)

#### Embedding

- Backport (v58): Clear the token cache before validating a newly set token [#85058](https://github.com/metabase/metabase/pull/85058)

#### Dashboards

- Linked filter values query may join every card’s source table, multiplying rows until it times out [#87098](https://github.com/metabase/metabase/issues/87098)
- Linked filter values use the wrong FK when two FKs point to the same table [#85225](https://github.com/metabase/metabase/issues/85225)

## Metabase 58.40

[Official changelog](https://www.metabase.com/changelog/58#metabase-5840)

### Upgrading | 58.40

#### Metabase Open Source | 58.40

- Docker image: [`metabase/metabase:v0.58.40.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.58.40.x/metabase.jar)

#### Metabase Enterprise | 58.40

- Docker image: [`metabase/metabase-enterprise:v1.58.40.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.58.40.x/metabase.jar)

### Enhancements | 58.40

#### Administration

- Importing a Library collection exported in another language no longer fails with “Cannot update properties on a semantic layer collection”. [#86276](https://github.com/metabase/metabase/pull/86276)

#### Other

- Security Center: support patch versions in advisories [#86349](https://github.com/metabase/metabase/pull/86349)

### Bug fixes | 58.40

#### Administration

- Email scanning services with URL scanning unsubscribe users from Metabase email subscriptions/alerts/notifications [#83690](https://github.com/metabase/metabase/issues/83690)
- Joining SQL-sandboxed tables that share field names fails [#74173](https://github.com/metabase/metabase/issues/74173)

#### Querying

- Compile /api/dataset/native without the default row limit (release-x.58.x) [#86252](https://github.com/metabase/metabase/pull/86252)

#### Dashboards

- Linked filter values use the wrong FK when two FKs point to the same table [#85225](https://github.com/metabase/metabase/issues/85225)

#### Documents

- Linking to a document from a dashboard breaks remote sync and serialization imports [#86232](https://github.com/metabase/metabase/issues/86232)

## Metabase 58.39

[Official changelog](https://www.metabase.com/changelog/58#metabase-5839)

### Upgrading | 58.39

#### Metabase Open Source | 58.39

- Docker image: [`metabase/metabase:v0.58.39.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.58.39.x/metabase.jar)

#### Metabase Enterprise | 58.39

- Docker image: [`metabase/metabase-enterprise:v1.58.39.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.58.39.x/metabase.jar)

### Enhancements | 58.39

#### Administration

- Bulk table updates now honor collection_id and field_order, and several API errors return the correct status code instead of 500. [#85311](https://github.com/metabase/metabase/pull/85311)
- Validate MB_PGVECTOR_DB_URL more strictly, rejecting malformed URLs and no longer echoing rejected values in parse errors. [#85900](https://github.com/metabase/metabase/pull/85900)
- Connection impersonation now validates every native stage, including native queries used as join sources, and refuses native queries when a driver lacks a validator. [#84202](https://github.com/metabase/metabase/pull/84202)

#### Database

- Database connection details used to build JDBC URLs (host, port, db, catalog, account) now reject the characters ? & ; #, raw or percent-encoded. [#85741](https://github.com/metabase/metabase/pull/85741)

### Bug fixes | 58.39

#### Administration

- Tenant attributes and member counts are only served to superusers, and subscription recipients and the Slack directory are scoped by tenancy. [#81765](https://github.com/metabase/metabase/pull/81765)
- Adding RCLS to another table reverses the RCLS on a table already set kitten [#85440](https://github.com/metabase/metabase/issues/85440)

#### Database

- Impersonation query validation adds 10–40s per query [#85833](https://github.com/metabase/metabase/issues/85833)
- ClickHouse driver is incompatible with ClickHouse 26.9 [#82869](https://github.com/metabase/metabase/issues/82869)

#### AI

- A row-sandboxed user receives the unfiltered column fingerprint of hidden rows in every `/api/dataset` response [#83366](https://github.com/metabase/metabase/pull/83366)

#### Querying

- SQL questions having required variables without a default drop their column metadata on save [#83734](https://github.com/metabase/metabase/issues/83734)

## Metabase 58.38

[Official changelog](https://www.metabase.com/changelog/58#metabase-5838)

### Upgrading | 58.38

#### Metabase Open Source | 58.38

- Docker image: [`metabase/metabase:v0.58.38.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.58.38.x/metabase.jar)

#### Metabase Enterprise | 58.38

- Docker image: [`metabase/metabase-enterprise:v1.58.38.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.58.38.x/metabase.jar)

### Enhancements | 58.38

### Bug fixes | 58.38

#### Administration

- Address DWH and RLCS corner case [#85440](https://github.com/metabase/metabase/issues/85440)
- Drop fingerprint from sandboxed responses [#83366](https://github.com/metabase/metabase/pull/83366)
- Distrust emSign ECC Root CA - G3 in Docker images [#85066](https://github.com/metabase/metabase/pull/85066)
- Improve header validation [#82509](https://github.com/metabase/metabase/pull/82509)

#### Database

- Bump clickhouse versions to 26.9 / 0.11.0 [#82869](https://github.com/metabase/metabase/issues/82869)
- Add Add-Opens to the jar manifest [#85226](https://github.com/metabase/metabase/pull/85226)
- Close empty pool after failed connection [#84206](https://github.com/metabase/metabase/issues/84206)
- Fix slow Athena syncs for database names with underscores [#84583](https://github.com/metabase/metabase/pull/84583)

#### Querying

- Better snippet reference checking [#83685](https://github.com/metabase/metabase/pull/83685)
- Be selective about metadata flowing from columns into aggregations [#83416](https://github.com/metabase/metabase/issues/83416)
- Make returned-columns ignore :fields when summary exists [#83820](https://github.com/metabase/metabase/issues/83820)

## Metabase 58.37

[Official changelog](https://www.metabase.com/changelog/58#metabase-5837)

### Upgrading | 58.37

#### Metabase Open Source | 58.37

- Docker image: [`metabase/metabase:v0.58.37.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.58.37.x/metabase.jar)

#### Metabase Enterprise | 58.37

- Docker image: [`metabase/metabase-enterprise:v1.58.37.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.58.37.x/metabase.jar)

### Enhancements | 58.37

#### Administration

- Add EOL banners to the Updates settings page and Security Center [#83276](https://github.com/metabase/metabase/pull/83276)
- Allow configuring readable/writable paths [#81794](https://github.com/metabase/metabase/pull/81794)

#### Database

- Apply the configured path settings to SQLite database files [#83497](https://github.com/metabase/metabase/pull/83497)

### Bug fixes | 58.37

#### Administration

- Track ex-info API data better [#83774](https://github.com/metabase/metabase/pull/83774)
- Stop copying sessions in load-from-h2 and dump-to-h2 [#83914](https://github.com/metabase/metabase/pull/83914)
- Better sqlite serialization validation [#83791](https://github.com/metabase/metabase/pull/83791)
- Improve result_metadata handling [#84195](https://github.com/metabase/metabase/pull/84195)
- Report sandboxing and impersonation policies regardless of feature availability [#83788](https://github.com/metabase/metabase/pull/83788)
- Don’t use persisted Model cache for non-standard requests [#82579](https://github.com/metabase/metabase/pull/82579)

#### Database

- Only unfold JSON columns the sync user can read [#83790](https://github.com/metabase/metabase/issues/83790)
- Exclude routed users from indexed-entity search results [#82702](https://github.com/metabase/metabase/pull/82702)
- Improve SQLite loading [#83285](https://github.com/metabase/metabase/pull/83285)
- Content controlled file access [#83156](https://github.com/metabase/metabase/pull/83156)
- Additional Snowflake and Databricks config validation [#83126](https://github.com/metabase/metabase/pull/83126)

#### Querying

- Improve query error responses and logs [#84585](https://github.com/metabase/metabase/pull/84585)
- Track sensitive columns in query middleware [#83593](https://github.com/metabase/metabase/pull/83593)
- Strip native_form from query responses when unneeded [#83807](https://github.com/metabase/metabase/pull/83807)
- Limit pivot breakout combinations [#83882](https://github.com/metabase/metabase/pull/83882)

## Metabase 58.35

[Official changelog](https://www.metabase.com/changelog/58#metabase-5835)

### Upgrading | 58.35

#### Metabase Open Source | 58.35

- Docker image: [`metabase/metabase:v0.58.35.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.58.35.x/metabase.jar)

#### Metabase Enterprise | 58.35

- Docker image: [`metabase/metabase-enterprise:v1.58.35.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.58.35.x/metabase.jar)

### Enhancements | 58.35

#### Administration

- Adds an undismissible ‘Upgrade now’ banner warning self-hosted admins when running a critically vulnerable Metabase version [#82214](https://github.com/metabase/metabase/pull/82214)
- Add Action execution to Usage Analytics [#82257](https://github.com/metabase/metabase/pull/82257)

#### Embedding

- SDK warns when the host app runs React 18, since a future release will require React 19 [#82432](https://github.com/metabase/metabase/pull/82432)

### Bug fixes | 58.35

#### Administration

- Fixes a security issue where pgvector/semantic-search database credentials could be exposed in clear text in application logs [#82930](https://github.com/metabase/metabase/pull/82930)
- Fixes a permission bypass where a readable card nesting a private card could leak the private card’s values via parameter value-source configuration. [#82600](https://github.com/metabase/metabase/pull/82600)
- Fix blocked table’s ID being formatted with thousands separators in permission error messages [#82772](https://github.com/metabase/metabase/pull/82772)
- Non admin users unable to create alerts [#78101](https://github.com/metabase/metabase/issues/78101)
- SLO Fails for Auth0; need to Include `SessionIndex` in SAML single logout requests [#77837](https://github.com/metabase/metabase/issues/77837)

#### Database

- Metabase incorrectly parses user-defined data type aliases, uses alias name instead of underlying type [#62335](https://github.com/metabase/metabase/issues/62335)

#### Operation

- Adaptive caching strategy - “Minimum query duration” is ignored and every query gets cached [#78340](https://github.com/metabase/metabase/issues/78340)

#### Embedding

- Fix security issue where embedded dashboards could still serve data from archived (trashed) cards [#82529](https://github.com/metabase/metabase/pull/82529)

#### Querying

- SQL editor keystrokes ~2x slower than pre-54 (Ace) editor with large schemas; worse while results are displayed [#77377](https://github.com/metabase/metabase/issues/77377)

#### Visualizations

- Subscription row charts fail with “Series not found” after category mappings are processed twice [#82654](https://github.com/metabase/metabase/issues/82654)

#### Organization

- Fix 500 error from GET /api/collection on fresh instances with no Personal Collections yet (e.g. API-key-only setups) [#83130](https://github.com/metabase/metabase/pull/83130)

## Metabase 58.34

[Official changelog](https://www.metabase.com/changelog/58#metabase-5834)

### Upgrading | 58.34

#### Metabase Open Source | 58.34

- Docker image: [`metabase/metabase:v0.58.34.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.58.34.x/metabase.jar)

#### Metabase Enterprise | 58.34

- Docker image: [`metabase/metabase-enterprise:v1.58.34.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.58.34.x/metabase.jar)

### Enhancements | 58.34

#### Administration

- Add MB_DISABLE_LEGACY_STARTUP_ENCRYPTION to refuse startup instead of encrypting legacy plaintext [#82097](https://github.com/metabase/metabase/pull/82097)
- Encrypt subscription/alert recipient details; enforce allow-list on send [#81227](https://github.com/metabase/metabase/pull/81227)

#### Performance

- Optimize fix-sql-params regex [#81893](https://github.com/metabase/metabase/pull/81893)

### Bug fixes | 58.34

#### Administration

- Simple RCLS fails open when column value and user attribute cannot be compared, exposing all rows [#81821](https://github.com/metabase/metabase/issues/81821)

#### Operation

- load-from-h2 fails with fk_metabase_table_transform_id violation — transform table is missing from the dump/load copy list [#78704](https://github.com/metabase/metabase/issues/78704)
- Metabase Initialization Fails when Jar is in a path that Contains a Space [#81733](https://github.com/metabase/metabase/issues/81733)

#### Querying

- Pivot Table fails when a question has some columns unselected [#81203](https://github.com/metabase/metabase/issues/81203)
- Missing desired-alias->escaped when joining two sandboxed tables with shared column name [#70233](https://github.com/metabase/metabase/issues/70233)

## Metabase 58.33

[Official changelog](https://www.metabase.com/changelog/58#metabase-5833)

### Upgrading | 58.33

#### Metabase Open Source | 58.33

- Docker image: [`metabase/metabase:v0.58.33.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.58.33.x/metabase.jar)

#### Metabase Enterprise | 58.33

- Docker image: [`metabase/metabase-enterprise:v1.58.33.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.58.33.x/metabase.jar)

### Enhancements | 58.33

#### Administration

- Add MB_DISABLE_LEGACY_STARTUP_ENCRYPTION to refuse startup instead of encrypting legacy plaintext [#82097](https://github.com/metabase/metabase/pull/82097)
- Encrypt subscription/alert recipient details; enforce allow-list on send [#81227](https://github.com/metabase/metabase/pull/81227)
- Warn when startup encrypts legacy plaintext, and make migrations leave none behind [#81898](https://github.com/metabase/metabase/pull/81898)
- Store setting values encrypted under the setting’s name [#81751](https://github.com/metabase/metabase/pull/81751)
- only derive site-url from authenticated superuser requests [#81130](https://github.com/metabase/metabase/pull/81130)

#### Database

- Show an error when attempting to change transform’s target table to one of its source tables [#81676](https://github.com/metabase/metabase/pull/81676)

#### Performance

- Optimize fix-sql-params regex [#81893](https://github.com/metabase/metabase/pull/81893)
- Don’t hit DWH server when no parameters are being set [#81727](https://github.com/metabase/metabase/pull/81727)

#### Operation

- Show errors from the body of http 500 responses to users [#74693](https://github.com/metabase/metabase/pull/74693)
- Escape LIKE metacharacters in user-supplied search strings [#81161](https://github.com/metabase/metabase/pull/81161)

#### Embedding

- Check embedding saml popup source [#80494](https://github.com/metabase/metabase/pull/80494)
- Clean up embedding settings [#81452](https://github.com/metabase/metabase/pull/81452)

### Bug fixes | 58.33

#### Database

- Invalid mapping (`$project`) of nested fields in joined (`$lookup`) collection in MongoDB [#81546](https://github.com/metabase/metabase/issues/81546)
- Enforce single-statement impersonated queries on all sql-jdbc drivers [#81653](https://github.com/metabase/metabase/pull/81653)
- SQL Server driver always sends instanceName, breaking connections to Microsoft Fabric / Synapse serverless [#81270](https://github.com/metabase/metabase/issues/81270)

#### Embedding

- Stale session cookie overrides valid embed session header [#81132](https://github.com/metabase/metabase/issues/81132)

#### Querying

- Model custom column name does not persist in saved questions [#65532](https://github.com/metabase/metabase/issues/65532)
- Redshift: ‘true’ treated as boolean and fails on character varying comparison (operator does not exist: character varying = boolean) [#80004](https://github.com/metabase/metabase/issues/80004)
- Time Grouping Filter on Dashboard matches to wrong field on Question if field used in join and summary [#80098](https://github.com/metabase/metabase/issues/80098)
- Return mongodb’s collection in /native API response [#80918](https://github.com/metabase/metabase/pull/80918)

## Metabase 58.32

[Official changelog](https://www.metabase.com/changelog/58#metabase-5832)

### Upgrading | 58.32

#### Metabase Open Source | 58.32

- Docker image: [`metabase/metabase:v0.58.32.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.58.32.x/metabase.jar)

#### Metabase Enterprise | 58.32

- Docker image: [`metabase/metabase-enterprise:v1.58.32.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.58.32.x/metabase.jar)

### Enhancements | 58.32

#### Administration

- App database is no longer auto-encrypted on startup if it already has data; use the new `enable-encryption` command instead. [#81237](https://github.com/metabase/metabase/pull/81237)

#### Database

- Improve performance by filtering schemas server-side when all target schemas are exactly named. [#81250](https://github.com/metabase/metabase/pull/81250)
- Improve MongoDB query performance and reliability by refining value compilation [#80509](https://github.com/metabase/metabase/pull/80509)

#### Embedding

- Embedding now supports specifying multiple fallback fonts. [#80442](https://github.com/metabase/metabase/pull/80442)

#### Operation

- Metabase now automatically encrypts any plaintext values in encrypted-at-rest columns on startup. [#81498](https://github.com/metabase/metabase/pull/81498)
- Profiling bundle now includes the full log output for easier troubleshooting. [#80848](https://github.com/metabase/metabase/pull/80848)

#### Querying

- Reduce unnecessary server round-trips when loading data, improving performance. [#80958](https://github.com/metabase/metabase/pull/80958)

### Fixes | 58.32

#### Administration

- Fixes an error in the database metadata endpoint for non-admin users with table-level permissions. [#81397](https://github.com/metabase/metabase/pull/81397)
- Serialization export now returns a clear, actionable error when the specified target collection ID doesn’t exist. [#80809](https://github.com/metabase/metabase/pull/80809)
- Fixes a security issue where bug reports could be sent via Slack even when bug reporting was disabled, and identity wasn’t properly verified. [#80467](https://github.com/metabase/metabase/pull/80467)
- Fixes permission check so restoring a data model revision validates access against the table being restored. [#80553](https://github.com/metabase/metabase/pull/80553)
- Fixes a security issue where JWT SSO group sync could allow arbitrary SQL execution via crafted group claims during login. [#80615](https://github.com/metabase/metabase/pull/80615)
- Test-sending a pulse/subscription now requires the subscription application permission. [#80136](https://github.com/metabase/metabase/pull/80136)
- Fixes a security issue where setting an impersonation role to the driver’s default-role sentinel could reset the connection to admin-level access. [#80616](https://github.com/metabase/metabase/pull/80616)
- Fixed a security issue allowing notification updates to overwrite or delete email templates without proper permission checks. [#80469](https://github.com/metabase/metabase/pull/80469)
- Fixes a security issue: users without native query permission could no longer create or run native SQL query actions. [#80612](https://github.com/metabase/metabase/pull/80612)
- Fixed a data leak where newly synced tables could bypass row-level security/sandboxing when all existing tables had it enabled. [#78735](https://github.com/metabase/metabase/pull/78735)
- Fix multiple security issues: enforce permission checks and validation on content endpoints to prevent unauthorized SQL access and dashboard corruption. [#80277](https://github.com/metabase/metabase/pull/80277)
- Fixes an issue where transform revision history could expose past source queries and database IDs to unauthorized users. [#80088](https://github.com/metabase/metabase/pull/80088)
- Sending notifications or using inline channels now requires write permission, preventing unauthorized access to card data. [#80069](https://github.com/metabase/metabase/pull/80069)

#### Database

- Fixes ClickHouse error when bucketing by week/month/quarter/year on a nested source query. [#79648](https://github.com/metabase/metabase/issues/79648)
- Fixed a bug where Postgres queries with current-time filters didn’t correctly account for the converted timezone. [#80155](https://github.com/metabase/metabase/issues/80155)
- Fixed ClickHouse date filters ignoring the report timezone by properly sending the session_timezone setting. [#79671](https://github.com/metabase/metabase/issues/79671)
- Disable the Databricks JDBC driver’s automatic retry to prevent unexpected query failures. [#81231](https://github.com/metabase/metabase/pull/81231)
- Improve performance when browsing tables in a schema-less database by skipping unnecessary field loading. [#79101](https://github.com/metabase/metabase/pull/79101)
- Improved server-side handling of database metadata to prevent SSRF-related security issues when adding databases. [#79181](https://github.com/metabase/metabase/pull/79181)
- Fixed BigQuery query parameters so BigInteger values are correctly mapped to INT64. [#78844](https://github.com/metabase/metabase/pull/78844)
- Fix a deadlock that could occur during remote database sync. [#80212](https://github.com/metabase/metabase/pull/80212)
- Fix SQL Server relative date filters (e.g. “Today”) on datetimeoffset columns to correctly honor the report timezone. [#78612](https://github.com/metabase/metabase/issues/78612)

#### Embedding

- Public and embedded endpoints now only return param_fields for public Field columns with enabled parameters. [#81383](https://github.com/metabase/metabase/pull/81383)
- SAML login popups now support the embedding SDK target, fixing SSO in SDK-based embeds. [#80479](https://github.com/metabase/metabase/pull/80479)

#### Organization

- Fixed a bug where updating a notification via PUT /api/notification/:id without an :id in the body would delete and recreate it, causing a 404. [#79821](https://github.com/metabase/metabase/pull/79821)
- Fixes security issues where comments and @mentions could bypass permission checks, exposing user or document info across access boundaries. [#80142](https://github.com/metabase/metabase/pull/80142)

#### Querying

- Fixed an error where query execution info failed to save due to a misquoted identifier. [#74468](https://github.com/metabase/metabase/issues/74468)
- Fix Mongo native query preview sidebar after removal of default row limit [#80395](https://github.com/metabase/metabase/pull/80395)

#### Reporting

- Fixes parameter and heading text not being properly escaped in notification emails. [#80055](https://github.com/metabase/metabase/pull/80055)
- Fixes a security issue allowing unsafe link schemes and improperly scoped recipients in email notifications and dashboard subscriptions. [#80597](https://github.com/metabase/metabase/pull/80597)

## Metabase 58.31

[Official changelog](https://www.metabase.com/changelog/58#metabase-5831)

### Upgrading | 58.31

#### Metabase Open Source | 58.31

- Docker image: [`metabase/metabase:v0.58.31.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.58.31.x/metabase.jar)

#### Metabase Enterprise | 58.31

- Docker image: [`metabase/metabase-enterprise:v1.58.31.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.58.31.x/metabase.jar)

### Release information | 58.31

This release is focused on hardening Metabase security. Many of these changes have already been included in minor releases that we published only as JAR and Docker images.

Some security measures required us to introduce breaking changes to Metabase.

**Breaking changes** include:

- We no longer support using Metabase API in undocumented ways, or in ways that aren’t strictly required by our frontend
  - One of the more notable API changes is that `/api/card/{card-id}/query/{export-format}` endpoint now requires a non-blank `id` for every parameter in `parameters` array. The parameter’s id can be taken from the card’s parameter array entry: `GET /api/card/{card-id}` returns a parameters array where each entry has an id (a UUID), plus slug and target , so you can map your filter names to ids once and reuse them.
- Users now need “View” collection permissions to everything a question depends on, including models, metrics, and other questions, all the way down the dependency chain.
  - If any dependency in that chain is in a collection that the user lacks View access to, the card will now fail with a permissions error referencing an item they cannot access.
- Database secrets are no longer exported with serialization. Imports will still work.

### Other enhancements | 58.31

- Improved display of version ranges in security advisory notices. [#78649](https://github.com/metabase/metabase/pull/78649)

### Bug fixes | 58.31

#### Administration

- False Positive Notification for SC-2026-015 in v1.58 [#79404](https://github.com/metabase/metabase/issues/79404)

#### Database

- Large-scale Databricks with multiple catalogs enabled: IN tuple comparison slows down field sync and takes ~3.5 minutes per schema [#79504](https://github.com/metabase/metabase/issues/79504)

#### Embedding

- Allow copy to clipboard in embedded apps [#80067](https://github.com/metabase/metabase/issues/80067)
- Embedding SDK: resizing a table column in a dashboard crashes the card — “Maximum update depth exceeded” (ResizeObserver → setState loop) [#78557](https://github.com/metabase/metabase/issues/78557)

#### Operation

- Query timeouts result in opaque metabase error “query_processor.middleware.cache Error processing query: Assert failed: (some? %)” [#66655](https://github.com/metabase/metabase/issues/66655)
- Improve performance of /api/collection endpoint [#79073](https://github.com/metabase/metabase/pull/79073)

#### Querying

- Metrics don’t work for users in a Customer RCLS Permission Group [#76044](https://github.com/metabase/metabase/issues/76044)

## Metabase 58.23 - 58.30

[Official changelog](https://www.metabase.com/changelog/58#metabase-5823---5830)

Metabase releases 58.23-58.30 were private releases focused on hardening Metabase security. All changes from 58.23-58.30 were incorporated into the public release Metabase 58.31.

## Metabase 58.22

[Official changelog](https://www.metabase.com/changelog/58#metabase-5822)

### Upgrading | 58.22

#### Metabase Open Source | 58.22

- Docker image: [`metabase/metabase:v0.58.22.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.58.22.x/metabase.jar)

#### Metabase Enterprise | 58.22

- Docker image: [`metabase/metabase-enterprise:v1.58.22.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.58.22.x/metabase.jar)

### Bug fixes | 58.22

**Database**

- Ambiguous URI path separator Error ([#77353](https://github.com/metabase/metabase/issues/77353))

**Reporting**

- Dashboard subscriptions: “Send only attachments (no charts)” still runs every card, not just the attached ones ([#77081](https://github.com/metabase/metabase/issues/77081))
- Dashboard subscriptions — cards shown only in the email body still run to the ~1M attachment row limit instead of the interactive display limit ([#77082](https://github.com/metabase/metabase/issues/77082))

**Other**

- JWT SSO + tenancy: a JWT carrying a valid `@tenant` for an existing tenant intermittently creates a non-tenant (internal) user ([#78413](https://github.com/metabase/metabase/issues/78413))

## Metabase 58.21

[Official changelog](https://www.metabase.com/changelog/58#metabase-5821)

### Upgrading | 58.21

#### Metabase Open Source | 58.21

- Docker image: [`metabase/metabase:v0.58.21.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.58.21.x/metabase.jar)

#### Metabase Enterprise | 58.21

- Docker image: [`metabase/metabase-enterprise:v1.58.21.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.58.21.x/metabase.jar)

### Enhancements | 58.21

- Better human validation of notification schemas ([#77922](https://github.com/metabase/metabase/issues/77922))

### Bug fixes | 58.21

**Organization**

- “Search Metabase documentation” link incorrectly has underline on hover ([#77645](https://github.com/metabase/metabase/issues/77645))

**Other**

- Failed cache refresh (e.g. result too large) leaves refresh lease held and keeps serving stale cache ([#78075](https://github.com/metabase/metabase/issues/78075))
- Detail about the content that failed to import on remote sync errors missing from error message ([#68706](https://github.com/metabase/metabase/issues/68706))

## Metabase 58.20

[Official changelog](https://www.metabase.com/changelog/58#metabase-5820)

### Upgrading | 58.20

#### Metabase Open Source | 58.20

- Docker image: [`metabase/metabase:v0.58.20.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.58.20.x/metabase.jar)

#### Metabase Enterprise | 58.20

- Docker image: [`metabase/metabase-enterprise:v1.58.20.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.58.20.x/metabase.jar)

## Metabase 58.19

[Official changelog](https://www.metabase.com/changelog/58#metabase-5819)

### Upgrading | 58.19

#### Metabase Open Source | 58.19

- Docker image: [`metabase/metabase:v0.58.19.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.58.19.x/metabase.jar)

#### Metabase Enterprise | 58.19

- Docker image: [`metabase/metabase-enterprise:v1.58.19.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.58.19.x/metabase.jar)

### Enhancements | 58.19

**Databases**

- Metabase now validates the additional connection options you enter when setting up a SQL Server database, so typos surface right away instead of causing a confusing connection failure ([#76293](https://github.com/metabase/metabase/issues/76293))
- Upgraded the PostgreSQL driver to 42.7.12 ([#77181](https://github.com/metabase/metabase/issues/77181))

**Other**

- The “Request canceled before finishing” log entry now includes the HTTP method, path, and IP address, which makes it easier to track down which request was canceled ([#76758](https://github.com/metabase/metabase/issues/76758))
- Upgraded the Handlebars library to 4.5.3 ([#77134](https://github.com/metabase/metabase/issues/77134))

### Bug fixes | 58.19

**Administration**

- Querying a table fails when that table has a foreign key to a second table and the user lacks “Create queries” permissions on that second table ([#76710](https://github.com/metabase/metabase/issues/76710))
- Metrics don’t work for users in a group restricted by row and column-level security ([#76044](https://github.com/metabase/metabase/issues/76044))
- Instance hangs indefinitely on the search index reindex job — no crash, health check green, scheduled jobs misfire ([#74954](https://github.com/metabase/metabase/issues/74954))

**Databases**

- Queries with two joins on MongoDB fail with “invalid character for a variable name: ’:’” ([#76722](https://github.com/metabase/metabase/issues/76722))

**Dashboards**

- Dashboard filter not showing dropdown on a remote synced collection ([#76249](https://github.com/metabase/metabase/issues/76249))
- Hiding a table column via a dashboard card’s visualization options does not persist after clicking Done ([#76136](https://github.com/metabase/metabase/issues/76136))

**Other**

- Metabot runs out of memory when building context on databases with very large table counts ([#76493](https://github.com/metabase/metabase/issues/76493))

## Metabase 58.18

[Official changelog](https://www.metabase.com/changelog/58#metabase-5818)

### Upgrading | 58.18

#### Metabase Open Source | 58.18

- Docker image: [`metabase/metabase:v0.58.18.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.58.18.x/metabase.jar)

#### Metabase Enterprise | 58.18

- Docker image: [`metabase/metabase-enterprise:v1.58.18.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.58.18.x/metabase.jar)

### Enhancements | 58.18

- Fix appdb reindex misdirecting writes to the live index ([#76199](https://github.com/metabase/metabase/issues/76199))

### Bug fixes | 58.18

**Querying**

- COALESCE in dates grouped by day of week hides null values ([#76107](https://github.com/metabase/metabase/issues/76107))
- TIME column grouped by sub-day unit in a nested query is cast to `timestamp` and fails on Postgres ([#75193](https://github.com/metabase/metabase/issues/75193))
- Dashboard drill-through omits Question filter after aggregation (works only for the table chart) ([#75089](https://github.com/metabase/metabase/issues/75089))

**Other**

- Download diagnostics — dashboard definition never included ([#75602](https://github.com/metabase/metabase/issues/75602))

## Metabase 58.17

[Official changelog](https://www.metabase.com/changelog/58#metabase-5817)

### Upgrading | 58.17

#### Metabase Open Source | 58.17

- Docker image: [`metabase/metabase:v0.58.17.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.58.17.x/metabase.jar)

#### Metabase Enterprise | 58.17

- Docker image: [`metabase/metabase-enterprise:v1.58.17.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.58.17.x/metabase.jar)

### Bug fixes | 58.17

**Administration**

- Athena Driver fails to sync fields for partitioned tables ([#75579](https://github.com/metabase/metabase/issues/75579))
- Mongo RLS users lose access to view Object Type columns ([#75305](https://github.com/metabase/metabase/issues/75305))

**Other**

- Filter not respected when downloading visualizer-affected card from dashboard ([#71638](https://github.com/metabase/metabase/issues/71638))

## Metabase 58.16

[Official changelog](https://www.metabase.com/changelog/58#metabase-5816)

### Upgrading | 58.16

#### Metabase Open Source | 58.16

- Docker image: [`metabase/metabase:v0.58.16.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.58.16.x/metabase.jar)

#### Metabase Enterprise | 58.16

- Docker image: [`metabase/metabase-enterprise:v1.58.16.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.58.16.x/metabase.jar)

### Enhancements | 58.16

- Improve error messages for unsupported H2 functions ([#75149](https://github.com/metabase/metabase/issues/75149))
- Collapse view permissions when apropriate([#73675](https://github.com/metabase/metabase/issues/73675))

## Metabase 58.15

[Official changelog](https://www.metabase.com/changelog/58#metabase-5815)

### Upgrading | 58.15

#### Metabase Open Source | 58.15

- Docker image: [`metabase/metabase:v0.58.15.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.58.15.x/metabase.jar)

#### Metabase Enterprise | 58.15

- Docker image: [`metabase/metabase-enterprise:v1.58.15.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.58.15.x/metabase.jar)

### Enhancements | 58.15

- Check Mysql connection params for unsafe options” ([#73956](https://github.com/metabase/metabase/issues/73956))

### Bug fixes | 58.15

**Querying**

- I get an “Encountered unexpected token:`<eof>`” when running a query which makes the page crash ([#72858](https://github.com/metabase/metabase/issues/72858))

## Metabase 58.13

[Official changelog](https://www.metabase.com/changelog/58#metabase-5813)

### Upgrading | 58.13

#### Metabase Open Source | 58.13

- Docker image: [`metabase/metabase:v0.58.13.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.58.13.x/metabase.jar)

#### Metabase Enterprise | 58.13

- Docker image: [`metabase/metabase-enterprise:v1.58.13.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.58.13.x/metabase.jar)

### Enhancements | 58.13

- Require authentication for eid-translation API endpoints ([#72174](https://github.com/metabase/metabase/issues/72174))
- Fix dashboard PUT response ([#72173](https://github.com/metabase/metabase/issues/72173))
- Don’t trigger result-metadata write based on non-default parameters ([#72007](https://github.com/metabase/metabase/issues/72007))

### Bug fixes | 58.13

**Querying**

- Block database routing when transforms already exist ([#71891](https://github.com/metabase/metabase/issues/71891))

## Metabase 58.12

[Official changelog](https://www.metabase.com/changelog/58#metabase-5812)

### Upgrading | 58.12

#### Metabase Open Source | 58.12

- Docker image: [`metabase/metabase:v0.58.12.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.58.12.x/metabase.jar)

#### Metabase Enterprise | 58.12

- Docker image: [`metabase/metabase-enterprise:v1.58.12.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.58.12.x/metabase.jar)

### Enhancements | 58.12

- Include lock name in cluster lock log and error messages ([#71677](https://github.com/metabase/metabase/issues/71677))

### Bug fixes | 58.12

- Stackoverflow on search indexes ([#71647](https://github.com/metabase/metabase/issues/71647))
- startup fails in 1.59.2.6 from stack overflow in loading analytics ([#70952](https://github.com/metabase/metabase/issues/70952))

## Metabase 58.11

[Official changelog](https://www.metabase.com/changelog/58#metabase-5811)

### Upgrading | 58.11

#### Metabase Open Source | 58.11

- Docker image: [`metabase/metabase:v0.58.11.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.58.11.x/metabase.jar)

#### Metabase Enterprise | 58.11

- Docker image: [`metabase/metabase-enterprise:v1.58.11.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.58.11.x/metabase.jar)

### Enhancements | 58.11

- Sanitize database details during serialization import ([#71311](https://github.com/metabase/metabase/issues/71311))
- Add an option to have admin generate a password reset link for users ([#70464](https://github.com/metabase/metabase/issues/70464))

### Bug fixes | 58.11

**Other**

- Backfill job throws a bad app-db query ([#69193](https://github.com/metabase/metabase/issues/69193))

## Metabase 58.10

[Official changelog](https://www.metabase.com/changelog/58#metabase-5810)

### Upgrading | 58.10

#### Metabase Open Source | 58.10

- Docker image: [`metabase/metabase:v0.58.10.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.58.10.x/metabase.jar)

#### Metabase Enterprise | 58.10

- Docker image: [`metabase/metabase-enterprise:v1.58.10.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.58.10.x/metabase.jar)

### Enhancements | 58.10

**Embedding**

- Fix broken Metabase icon in SDK banner when using EE with license ([#69215](https://github.com/metabase/metabase/issues/69215))

**Other**

- Sanitize database details during serialization import ([#71311](https://github.com/metabase/metabase/issues/71311))
- Prefer SQL DML for insert-from-source! to fix bigquery metadata consistency ([#69753](https://github.com/metabase/metabase/issues/69753))
- Support MB_MONITOR_PERFORMANCE to write as files to a directory ([#69582](https://github.com/metabase/metabase/issues/69582))

### Bug fixes | 58.10

**Administration**

- NPE on the permissions graph ([#70966](https://github.com/metabase/metabase/issues/70966))
- Loading and Interacting with Data Permissions for a Group is Excruciatingly Slow at Scale ([#69987](https://github.com/metabase/metabase/issues/69987))

**Embedding**

- Modular SDK on a Dev instance - Metabase SDK banner display issues ([#70639](https://github.com/metabase/metabase/issues/70639))
- Subscriptions in the SDK crash when changing the time it will be sent ([#70586](https://github.com/metabase/metabase/issues/70586))

## Metabase 58.9

[Official changelog](https://www.metabase.com/changelog/58#metabase-589)

### Upgrading | 58.9

#### Metabase Open Source | 58.9

- Docker image: [`metabase/metabase:v0.58.9.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.58.9.x/metabase.jar)

#### Metabase Enterprise | 58.9

- Docker image: [`metabase/metabase-enterprise:v1.58.9.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.58.9.x/metabase.jar)

### Enhancements | 58.9

- Stop releasing older major versions of Embedding SDK as latest on npm ([#70353](https://github.com/metabase/metabase/issues/70353))
- Make 58 resilient to 59 data_layer values, to avoid mid-upgrade crashes ([#70485](https://github.com/metabase/metabase/issues/70485))
- Handle pasting entity references in Metabot ([#70388](https://github.com/metabase/metabase/issues/70388))
- Use the search cluster lock for both initial seach indexing and re-indexing ([#70272](https://github.com/metabase/metabase/issues/70272))
- Don’t open the data reference sidebar by default when generating SQL code ([#70120](https://github.com/metabase/metabase/issues/70120))
- Cancelling remote sync tasks dismisses modal ([#67613](https://github.com/metabase/metabase/issues/67613))

### Bug fixes | 58.9

**Administration**

- Hashed alias in model becomes unresolvable after upgrade when model uses date-transformed joined field with sandboxing ([#70231](https://github.com/metabase/metabase/issues/70231))
- Models from csv uploads to Metabase Cloud Storage disappear ([#69667](https://github.com/metabase/metabase/issues/69667))
- Group membership removal from custom groups is not recorded in activity log ([#66905](https://github.com/metabase/metabase/issues/66905))
- Unclear/confusing error message when trying to import remote sync content on an instance with missing databases ([#68705](https://github.com/metabase/metabase/issues/68705))

**Embedding**

- Embedding Tooltip Directs you to read “License Text Linked Above” - No Link is Provided ([#69302](https://github.com/metabase/metabase/issues/69302))

**Querying**

- Can’t save changes to existing question (click behavior is set to drill through to another tab of the dashboard + pass through values) ([#70452](https://github.com/metabase/metabase/issues/70452))
- Nil expression key when model custom column is a direct field reference ([#70232](https://github.com/metabase/metabase/issues/70232))

**Visualization**

- Pivot Table shows a blank card when rendered on a dashboard ([#70019](https://github.com/metabase/metabase/issues/70019))

**Other**

- LDAP Error (OSS): “Unknown setting: :ldap-group-membership-filter” ([#70262](https://github.com/metabase/metabase/issues/70262))
- Alerts/subscriptions are firing repeatedly in multi-pod clusters ([#70474](https://github.com/metabase/metabase/issues/70474))

## Metabase 58.8

[Official changelog](https://www.metabase.com/changelog/58#metabase-588)

**If you are running a v58 point version prior to 58.7, please upgrade your Metabase to the latest version immediately**.

### Upgrading | 58.8

#### Metabase Open Source | 58.8

- Docker image: [`metabase/metabase:v0.58.8.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.58.8.x/metabase.jar)

#### Metabase Enterprise | 58.8

- Docker image: [`metabase/metabase-enterprise:v1.58.8.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.58.8.x/metabase.jar)

### Enhancements | 58.8

- Always run Metabot-triggered refingerprinting in admin context to match sync behavior ([#70127](https://github.com/metabase/metabase/issues/70127))
- AI exploration in full-app embedding should navigate to tables ([#69761](https://github.com/metabase/metabase/issues/69761))
- Add hint about @mention to Metabot placeholders ([#69374](https://github.com/metabase/metabase/issues/69374))
- Ensure “field to select” has a section in settings for number visualization type ([#69179](https://github.com/metabase/metabase/issues/69179))
- Use actual parameter name in log warnings about no values ([#68200](https://github.com/metabase/metabase/issues/68200))
- Simplify notification result data flow ([#70115](https://github.com/metabase/metabase/issues/70115))
- [58] Security Fix ([#69920](https://github.com/metabase/metabase/issues/69920))

### Bug fixes | 58.8

**Databases**

- In SQL Server BigInt Identity Columns Sync as “type/*” ([#68631](https://github.com/metabase/metabase/issues/68631))
- Snowflake: Cannot Cast Snowflake Number type to UNIX timestamps ([#63600](https://github.com/metabase/metabase/issues/63600))

**Embedding**

- Downloads Fail on Guest Embedded Questions ([#69949](https://github.com/metabase/metabase/issues/69949))

**Operation**

- Serialization doesn’t respect filter order for dashboards as of 58.7 ([#70030](https://github.com/metabase/metabase/issues/70030))
- Remote sync cannot be enabled or switched to read-only mode when tenant shared collections exist ([#69964](https://github.com/metabase/metabase/issues/69964))

**Dashboards**

- Card loses viz settings when added to dashboard ([#69882](https://github.com/metabase/metabase/issues/69882))
- Dashboard category filter not correctly populated when using multiple datasources in one graph ([#68998](https://github.com/metabase/metabase/issues/68998))
- Extra “(empty)” bucket appears when combining questions with duplicate dimension values using ordinal x-axis ([#65304](https://github.com/metabase/metabase/issues/65304))
- Visualizer - option to set trend line is missing, and setting is not preserved on editing ([#61197](https://github.com/metabase/metabase/issues/61197))
- Adding a series on the Visualizer causes dashboard subscription to send with wrong legend ([#64453](https://github.com/metabase/metabase/issues/64453))

## Metabase 58.7

[Official changelog](https://www.metabase.com/changelog/58#metabase-587)

**If you are running a v58 point version prior to 58.7, please upgrade your Metabase to the latest version immediately**.

Metabase 58.7 **fixes a [critical security issue](https://github.com/metabase/metabase/security/advisories/GHSA-vcj8-rcm8-gfj9)**. For more details, see our post on the [Security update](https://www.metabase.com/blog/security-vulnerability).

### Upgrading | 58.7

#### Metabase Open Source | 58.7

- Docker image: [`metabase/metabase:v0.58.7.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.58.7.x/metabase.jar)

#### Metabase Enterprise | 58.7

- Docker image: [`metabase/metabase-enterprise:v1.58.7.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.58.7.x/metabase.jar)

### Enhancements | 58.7

- Correct function for fetching field values in Metabot tools ([#69593](https://github.com/metabase/metabase/issues/69593))

### Bug fixes | 58.7

**Administration**

- Questions timeout after 60 sec on Bigquery for External Tables due to large metadata ([#69221](https://github.com/metabase/metabase/issues/69221))

**Operation**

- Remote sync throws :malli.core/invalid-schema on invalid visualization settings ([#69626](https://github.com/metabase/metabase/issues/69626))
- Stable order of serialization and git remote sync for arrays of objects ([#69234](https://github.com/metabase/metabase/issues/69234))

**Querying**

- Native model run query button gets hidden when native query editor contents gets too long ([#69722](https://github.com/metabase/metabase/issues/69722))
- Missing cast in join condition between custom expression and enum ([#63910](https://github.com/metabase/metabase/issues/63910))

## Metabase 58.6

[Official changelog](https://www.metabase.com/changelog/58#metabase-586)

### Upgrading | 58.6

#### Metabase Open Source | 58.6

- Docker image: [`metabase/metabase:v0.58.6.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.58.6.x/metabase.jar)

#### Metabase Enterprise | 58.6

- Docker image: [`metabase/metabase-enterprise:v1.58.6.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.58.6.x/metabase.jar)

### Enhancements | 58.6

**Embedding**

- feat(modular): support relative paths for jwtProviderUri ([#69119](https://github.com/metabase/metabase/issues/69119))

**Administration**

- Added MB_MONITOR_PERFORMANCE option ([#69298](https://github.com/metabase/metabase/issues/69298))

### Bug fixes | 58.6

**Administration**

- `TIMESTAMP_NTZ` columns are not syncable with Databricks JDBC ([#47359](https://github.com/metabase/metabase/issues/47359))
- Fix formatting and spacing in quartz.properties. Add check in intervals to clusters ([#68983](https://github.com/metabase/metabase/issues/68983))

**Embedding**

- Embedded metabot preview doesn’t scroll independently of query results ([#67399](https://github.com/metabase/metabase/issues/67399))

**Metabot**

- fix: prompt suggestions should left-align with the input box ([#69227](https://github.com/metabase/metabase/issues/69227))
- fix: the timing of the shimmer loading indicator effect should be 2x as fast ([#69239](https://github.com/metabase/metabase/issues/69239))

**Querying**

- Custom expression with nested if throws error ([#68388](https://github.com/metabase/metabase/issues/68388))
- fix: mini picker loader style ([#69027](https://github.com/metabase/metabase/issues/69027))

**Reporting**

- Funnel viz - dashboard card becomes uneditable after reordering funnel steps via Visualize another way ([#67980](https://github.com/metabase/metabase/issues/67980))
- Grid Map Pins Offset in PDF Export ([#64768](https://github.com/metabase/metabase/issues/64768))

**Visualization**

- Dark Theme Hides values in Gauge Chart ([#69223](https://github.com/metabase/metabase/issues/69223))
- Selecting drop down in conditional formatting settings causes Metabase to hang ([#69106](https://github.com/metabase/metabase/issues/69106))
- “View as a Table” in the Visualizer Doesn’t Work ([#69038](https://github.com/metabase/metabase/issues/69038))

### Under the Hood | 58.6

- module test runner ([#69124](https://github.com/metabase/metabase/issues/69124))
- updating color for .SecondaryCTALink ([#68001](https://github.com/metabase/metabase/issues/68001))
- Enable fake-sync for Snowflake driver tests ([#68322](https://github.com/metabase/metabase/issues/68322))
- Upgrade jspdf ([#69113](https://github.com/metabase/metabase/issues/69113))
- ci: add H2 OSS driver tests to catch OSS-only failures ([#68649](https://github.com/metabase/metabase/issues/68649))
- update check milestone github action ([#69507](https://github.com/metabase/metabase/issues/69507))

## Metabase 58.5

[Official changelog](https://www.metabase.com/changelog/58#metabase-585)

### Upgrading | 58.5

#### Metabase Open Source | 58.5

- Docker image: [`metabase/metabase:v0.58.5.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.58.5.x/metabase.jar)

#### Metabase Enterprise | 58.5

- Docker image: [`metabase/metabase-enterprise:v1.58.5.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.58.5.x/metabase.jar)

### Enhancements | 58.5

- Make sure y-axis is always shown when it fits into the viz ([#68861](https://github.com/metabase/metabase/issues/68861))
- Fix empty tooltips in permissions and xrays ([#68925](https://github.com/metabase/metabase/issues/68925))
- Ensure we catch semantic search errors with failover and prometheus metrics ([#68639](https://github.com/metabase/metabase/issues/68639))
- Add loading state to mini data picker search results ([#68365](https://github.com/metabase/metabase/issues/68365))
- Speed up rendering resized charts in documents ([#68204](https://github.com/metabase/metabase/issues/68204))
- Add a warning when y axis limits hides all data ([#68156](https://github.com/metabase/metabase/issues/68156))
- Remove Security and Appearance from embedding settings related links on OSS ([#68151](https://github.com/metabase/metabase/issues/68151))
- Reenable deactivated tenants when autoprovisioning ([#67947](https://github.com/metabase/metabase/issues/67947))

### Bug fixes | 58.5

**Administration**

- Connection to ClickHouse breaks with `Code: 511. DB::Exception` and `ClientException: Invalid LZ4 magic byte: '120'` ([#68674](https://github.com/metabase/metabase/issues/68674))
- Dashboard and question caching section in tools errors in /api/search if there are too many entities with custom caching ([#68096](https://github.com/metabase/metabase/issues/68096))
- Sync Fails with Duplicate Key Constraint ([#67275](https://github.com/metabase/metabase/issues/67275))
- Reactive old admin account is not possible ([#59776](https://github.com/metabase/metabase/issues/59776))

**Embedding**

- If guest embedding is disabled, the `publish` toolbar is still visible and the `publish` button does nothing ([#68835](https://github.com/metabase/metabase/issues/68835))
- Full app embedding doesn’t have a documentation link, but the other embedding types do ([#68152](https://github.com/metabase/metabase/issues/68152))
- Date range parameter widget can overflow in embed flow’s sidebar ([#64183](https://github.com/metabase/metabase/issues/64183))

**Operation**

- Ambiguous Error Messages when moving Content to Remote Synced Collections ([#66446](https://github.com/metabase/metabase/issues/66446))

**Organization**

- CSV Uploads to Cloud Storage Fail after Some Time (Presumably after Sync) ([#68298](https://github.com/metabase/metabase/issues/68298))
- Docs ignore base path when linking to dashboards ([#68238](https://github.com/metabase/metabase/issues/68238))
- Keyboard navigation annoyance in command palette ([#59106](https://github.com/metabase/metabase/issues/59106))

**Reporting**

- Cannot save dashboard or change filter value source any longer after deleting original value-source question ([#66670](https://github.com/metabase/metabase/issues/66670))
- Alert Notification Cron Syntax is misleading ([#66422](https://github.com/metabase/metabase/issues/66422))

**Visualization**

- Stacked bar chart crashes after upgrade when card has multiple same-type aggregations ([#68819](https://github.com/metabase/metabase/issues/68819))
- Sunburst Charts show Random Colors not the one you setup in the Appearance Tab ([#68343](https://github.com/metabase/metabase/issues/68343))
- Gauge chart breaks when sent via email/slack ([#68668](https://github.com/metabase/metabase/issues/68668))

## Metabase 58.4

[Official changelog](https://www.metabase.com/changelog/58#metabase-584)

### Upgrading | 58.4

#### Metabase Open Source | 58.4

- Docker image: [`metabase/metabase:v0.58.4.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.58.4.x/metabase.jar)

#### Metabase Enterprise | 58.4

- Docker image: [`metabase/metabase-enterprise:v1.58.4.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.58.4.x/metabase.jar)

### Notable changes | 58.4

- [Modular embedding] Properly apply background color for embedded dashboards with custom theme ([#68539](https://github.com/metabase/metabase/issues/68539))
  - This fixes an issue where dashboard background color in custom theme was overridden by the global background color below the dashboard header
  - If your theme relied on using the global background color on dashboards below the header, you might need to update your theme settings to maintain previous behavior.

### Enhancements | 58.4

- Rename static embed to guest embed on embedding startup screen ([#68338](https://github.com/metabase/metabase/issues/68338))
- Allow [::1] and 127.0.0.1 origins by default for cross-origin requests + support IPv6 origins ([#68697](https://github.com/metabase/metabase/issues/68697))
- Put the Run SQL button back to the right side of the editor ([#68638](https://github.com/metabase/metabase/issues/68638))
- Nicer error message when pulling Tenant collections with Tenants turned off ([#67948](https://github.com/metabase/metabase/issues/67948))

### Bug fixes | 58.4

**Administration**

- Custom Logo isn’t loaded properly on User Invite Email ([#68452](https://github.com/metabase/metabase/issues/68452))
- Clickhouse Driver 0.9.5 parser doesn’t recognize some table names and break SQL ([#68423](https://github.com/metabase/metabase/issues/68423))
- [Custom-map] Impossible to modify or add new geojson map if one existing map is not reacheable ([#44353](https://github.com/metabase/metabase/issues/44353))
- Custom brand color not consistently applied on Enterprise UI elements ([#62516](https://github.com/metabase/metabase/issues/62516))

**Embedding**

- Dashboards are missing their background color ([#68647](https://github.com/metabase/metabase/issues/68647))
- 58 release: SDK/Modular embedding CORS input is visible in OSS/Starter ([#68559](https://github.com/metabase/metabase/issues/68559))
- Visualization Drop in Embedding Preview overflows the popover ([#67209](https://github.com/metabase/metabase/issues/67209))

**Querying**

- Date field formatting incorrect/broken in 58 ([#68574](https://github.com/metabase/metabase/issues/68574))
- You can drag the divider below the native query editor off the bottom of the page ([#59075](https://github.com/metabase/metabase/issues/59075))

**Visualization**

- Word wrap overflows row when reordering in dashboard table card ([#61164](https://github.com/metabase/metabase/issues/61164))

## Metabase 58.3

[Official changelog](https://www.metabase.com/changelog/58#metabase-583)

### Upgrading | 58.3

#### Metabase Open Source | 58.3

- Docker image: [`metabase/metabase:v0.58.3.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.58.3.x/metabase.jar)

#### Metabase Enterprise | 58.3

- Docker image: [`metabase/metabase-enterprise:v1.58.3.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.58.3.x/metabase.jar)

### Enhancements | 58.3

- Disable dependency validation of SQL questions ([#68148](https://github.com/metabase/metabase/issues/68148))
- Show a Loading indicator for dashboard PNG + PDF Exports ([#68385](https://github.com/metabase/metabase/issues/68385))

**Tenants**

- Do not mark subcollections of shared collections as official([#67537](https://github.com/metabase/metabase/issues/67537))
- Add “External users’ personal collection” special folder for admins when tenants are enabled ([#67949](https://github.com/metabase/metabase/issues/67949))
- Nicer error message when trying to pull Tenant collections with Tenants turned off([#67948](https://github.com/metabase/metabase/issues/67948))

**Metabot**

- Require free text for ui-bug and other feedback types ([#68234](https://github.com/metabase/metabase/issues/68234))
- Fix animation color for AI exploration in dark mode ([#68149](https://github.com/metabase/metabase/issues/68149))
- Improve Metabot input and message scrolling UX ([#68117](https://github.com/metabase/metabase/issues/68117))

**Other**

- Fix public powered by metabase footer link ([#68069](https://github.com/metabase/metabase/issues/68069))
- Fix background of dropdown menu in create/edit record on database table ([#67807](https://github.com/metabase/metabase/issues/67807))
- Fix permission checks for unarchiving collections ([#67729](https://github.com/metabase/metabase/issues/67729))
- Don’t unset remote-sync settings on api req ([#67605](https://github.com/metabase/metabase/issues/67605))

### Bug fixes | 58.3

**Administration**

- “Enable guest embeds” is on even when appearing off after v58 upgrade ([#68222](https://github.com/metabase/metabase/issues/68222))
- “Connect to Slack” CTA remains visible after Slack is configured ([#67989](https://github.com/metabase/metabase/issues/67989))
- Instance restored from a H2 snapshot is missing API keys ([#67976](https://github.com/metabase/metabase/issues/67976))
- Table metadata permission does not allow to sync table schema ([#67838](https://github.com/metabase/metabase/issues/67838))
- Connection Impersonation doesn’t work with ClickHouse and roles with at least two consecutive hyphens ([#57016](https://github.com/metabase/metabase/issues/57016))
- sandbox UI doesn’t show hidden columns ([#53378](https://github.com/metabase/metabase/issues/53378))
- Actions attached to models inside of synced collection break remote sync [#68215](https://github.com/metabase/metabase/issues/68215)
- dump-to-h2 fails if copying an entity type takes longer than 5 minutes ([#67470](https://github.com/metabase/metabase/issues/67470))

**Embedding**

- Modular embedding analytics never track charts as using default settings when nothing is changed ([#68285](https://github.com/metabase/metabase/issues/68285))
- Modular embedding wizard: resets experience type when switching to the guest embed on options step ([#68271](https://github.com/metabase/metabase/issues/68271))
- ESLint custom rule `no-literal-metabase-strings` doesn’t ignore `export *` ([#68230](https://github.com/metabase/metabase/issues/68230))
- Starter Edition: Embedding admin UI should look the same as in OSS ([#68224](https://github.com/metabase/metabase/issues/68224))
- Modular embedding OSS footer banner is visible only after scroll for Dashboard components ([#68118](https://github.com/metabase/metabase/issues/68118))

**Querying**

- Questions converted in SQL should not be deleted when the previous parent model gets deleted ([#68080](https://github.com/metabase/metabase/issues/68080))
- “Something went wrong” when interacting with a question when redirected from a Dashboard ([#68012](https://github.com/metabase/metabase/issues/68012))
- Preview table header overlaps SQL editor on smaller screens ([#67903](https://github.com/metabase/metabase/issues/67903))

**Visualization**

- Row Chart Tooltip doesn’t reflect Column Rename ([#67778](https://github.com/metabase/metabase/issues/67778))
- Copy cells from table on dashboard after you sort re-orders rows on paste ([#67432](https://github.com/metabase/metabase/issues/67432))
- In Safari, Reducing the Tile Size of a Number viz Might Result in the Number Being truncated like a String Rather than Rounded ([#51082](https://github.com/metabase/metabase/issues/51082))
- Post-aggregation filters mess up histograms where x-axis is a binned number ([#10493](https://github.com/metabase/metabase/issues/10493))
- X-axis labels missing in subscription emails for categorical bar charts at some widths ([#68048](https://github.com/metabase/metabase/issues/68048))

**Other**

- Untranslated webhook channel in alert modal ([#68174](https://github.com/metabase/metabase/issues/68174))

## Metabase 58.2

[Official changelog](https://www.metabase.com/changelog/58#metabase-582)

### Upgrading | 58.2

#### Metabase Open Source | 58.2

- Docker image: [`metabase/metabase:v0.58.2.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.58.2.x/metabase.jar)

#### Metabase Enterprise | 58.2

- Docker image: [`metabase/metabase-enterprise:v1.58.2.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.58.2.x/metabase.jar)

### Enhancements | 58.2

**Embedding**

- Modular embedding: Use multiple values as initialSqlParameters ([#64673](https://github.com/metabase/metabase/issues/64673))
- Modular embedding: Hide Static Question topbar from DOM when no children rendered ([#67852](https://github.com/metabase/metabase/issues/67852))

**Visualization**

- Fill line series symbol with appropriate color in dark mode ([#67811](https://github.com/metabase/metabase/issues/67811))

**Other**

- Rename `MB_JDBC_NETWORKOUT_TIMEOUT_MS` to `MB_JDBC_NETWORK_TIMEOUT_MS` ([#67863](https://github.com/metabase/metabase/issues/67863))
- Update color for text on dark verification tooltip in light mode ([#67799](https://github.com/metabase/metabase/issues/67799))
- Update background color of ellipsis breadcrumb in Dark Mode ([#67805](https://github.com/metabase/metabase/issues/67805))
- Block from adding a user that would be over the user limit in an airgapped Metabase (instead of failing the app)([#66770](https://github.com/metabase/metabase/issues/66770))
- Better logging messages for field values updates ([#66767](https://github.com/metabase/metabase/issues/66767))
- Highlight people tab on admin tenant pages ([#67869](https://github.com/metabase/metabase/issues/67869))
- Improve performance of collection list view for tenants ([#67958](https://github.com/metabase/metabase/issues/67958))
- Change `guest embeds disabled` tooltip to display a link to admin settings ([#67925](https://github.com/metabase/metabase/issues/67925))
- Add documentation button to tenants list page ([#67884](https://github.com/metabase/metabase/issues/67884))

### Bug fixes | 58.2

**Administration**

- Switching model source leaves stale result metadata which blocks normal users from using those models if old tables are blocked ([#67680](https://github.com/metabase/metabase/issues/67680))
- Add Implicit Join error when filtering Content by Made Public By User -> Full Name ([#67676](https://github.com/metabase/metabase/issues/67676))
- Serialization breaks when there’s an x-ray of a model of internal analytics ([#41946](https://github.com/metabase/metabase/issues/41946))

**Querying**

- In Some Cases Metabase Generates Incorrect SQL join that results in a Cartesian Product ([#67667](https://github.com/metabase/metabase/issues/67667))
- Questions with joined models fail with invalid SQL after v57 upgrade ([#67002](https://github.com/metabase/metabase/issues/67002))
- No useful warning when SQL question filters become invalid after database change (save and run buttons disabled) ([#66844](https://github.com/metabase/metabase/issues/66844))
- Date range filter does not respect date format settings ([#65462](https://github.com/metabase/metabase/issues/65462))
- When deselecting all time grouping options, selecting any option also auto-selects ‘Minute’ ([#64735](https://github.com/metabase/metabase/issues/64735))

**Reporting**

- Dashboard titles get extremely squashed when Metabot is open ([#65362](https://github.com/metabase/metabase/issues/65362))
- All text on a Document chart is highlighted when clicking anywhere on the chart in Firefox ([#66902](https://github.com/metabase/metabase/issues/66902))

**Visualization**

- Stacked Row Chart Tooltips do not Display the “Renamed” Series Names ([#66574](https://github.com/metabase/metabase/issues/66574))
- Confusing UX: Sankey charts and any other non-visualizer chart changes into a bar chart or other chart by default in Visualizer mode ([#65317](https://github.com/metabase/metabase/issues/65317))
- Log axis showing wrong values for decimal in `[0,1]`([#48659](https://github.com/metabase/metabase/issues/48659))

**Other**

- Broken Segment Search Links ([#67860](https://github.com/metabase/metabase/issues/67860))

## Metabase 58.1

[Official changelog](https://www.metabase.com/changelog/58#metabase-581)

### What’s in the release? | 58.1

- [Breaking changes](https://www.metabase.com/changelog/58#breaking-changes--581)
- [Embedded Analytics updates](https://www.metabase.com/changelog/58#embedded-analytics-updates--581)
- [New features](https://www.metabase.com/changelog/58#new-features--581)
- [Enhancements](https://www.metabase.com/changelog/58#enhancements--581)
- [Notable UI changes](https://www.metabase.com/changelog/58#notable-ui-changes--581)
- [Bug fixes](https://www.metabase.com/changelog/58#bug-fixes--581)

### Upgrading | 58.1

#### Metabase Open Source | 58.1

- Docker image: [`metabase/metabase:v0.58.1.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.58.1.x/metabase.jar)

#### Metabase Enterprise | 58.1

- Docker image: [`metabase/metabase-enterprise:v1.58.1.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.58.1.x/metabase.jar)

### Breaking changes | 58.1

- Metabase now respects custom y-axis limits even if they cut off data points, which might change how your existing charts behave.
  - For example, let’s say the range of your data is from 30 to 60. You can set custom y-axis limits to be from 45 to 55. Before v58, in this case Metabase didn’t show an error, but would also just ignore those custom 45-55 limits and show full range of data whenever it detected that some data points might get left out.
  - Starting v58, Metabase will respect y-axis limits regardless of the data range.
  - This means that if you have existing visualizations with custom y-axis limits in visualization settings that were previously ignored, those limits will now be applied. So you might see data “missing” from the chart because Metabase is no longer ignoring y-axis limits that hide data. You can edit the chart’s visualization settings to set appropriate y-axis limits.
- If you are using JWT auth with claims starting with `@` in your JWT, those claims will now be ignored and dropped, and will not be persisted as user attributes.
  - This is due to the new Tenants feature which relies on special syntax `@tenants` in JWT claims. If you already have a `@tenant` claim in your JWT, and you aren’t using the new Tenants feature, your SSO will fail.
  - If you aren’t currently using JWT with claims with `@` prefix, you are not affected.

### Embedded analytics updates | 58.1

- [Tenants](https://www.metabase.com/docs/v0.58/embedding/tenants) (Pro/Enterprise)
  - Simplify permission management for multi-tenant setups by configuring permissions on tenant level;
  - Create groups shared between tenants (e.g. every tenant can have “premium users”) for advanced permissions management;
  - Create collections shared between tenants to avoid duplicating assets, as well as tenant-specific collections for more tailored analytics;
  - Use Remote Sync for git management of shared tenant collections;
  - Automatically create and assign tenants with JWT `@tenants` claim;
  - To get started, go to Admin settings > People > Gear icon and pick “Multi-tenant strategy”.
- [Guest embedding](https://www.metabase.com/docs/v0.58/embedding/guest-embedding) (Basic version available on all plans. Some customization options are only available on Pro/Enterprise plans)
  - A new implementation of Static Embedding that uses our SDK components behind the scenes;
  - Same features as the old Static Embedding but in addition, unlocks deeper theming and adds a WYSIWYG wizard to create your embeds;
  - Dramatically simpler migration path to Modular embedding (formerly known as Embedded Analytics JS, see [Notable UI changes](https://www.metabase.com/changelog/58#notable-ui-changes--580-beta) );
  - If you are currently using static embedding, your static embeds will continue to work as before, no worries there! But now you’ll get access to more theming options;
  - To get started, go to Admin settings > Embedding > Guest embed, enable guest embedding, and click “New embed”.
- [Dashboard subscription support for modular embedding](https://www.metabase.com/docs/v0.58/embedding/components#dashboard) (formerly known as Embedded Analytics JS/SDK, see [Notable UI changes](https://www.metabase.com/changelog/58#notable-ui-changes--580-beta) ).

### New features | 58.1

**Metabot AI**

- Metabase [Metabot AI](https://www.metabase.com/docs/v0.58/ai/metabot) is generally available as a paid add-on (Metabase Cloud only).
  - Head to [store.metabase.com](https://store.metabase.com) to enable Metabase AI on your instance.
- New “AI exploration” page optimized for natural language querying (also available in v57.8).
  - Once you enable the Metabot add-on, you’ll get a new option in the +New menu: **+ New > AI exploration**.
  - AI on this page is especially optimized for answering real questions about data. Just type something like “How many orders did we have last quarter?”
- [AI-driven SQL generation](https://www.metabase.com/docs/v0.58/ai/metabot#inline-sql-editing) (also available in v57.8)
  - Once you enable the Metabot add-on, you can head over to the SQL editor and use `Ctrl/CMD + Shift + i` to tell Metabot what SQL it should generate.
  - You can continue working with Metabase to continuously edit your SQL, and you’ll get an option to accept or reject Metabot’s changes.

**Documents**

- [Documents](https://www.metabase.com/docs/v0.58/documents/introduction) are now available **for free** on all Metabase plans.
  - in v57, Documents were released for people on Pro/Enterprise plans. In v58, we’re making them available to everyone.
  - Click on **+ New > Document** to get started.
- [Supporting text for Documents](https://www.metabase.com/docs/v0.58/documents/introduction#adding-supporting-text-to-charts)
  - You can now add supporting text to display side-by-side with a chart in documents to provide additional context;
  - To add supporting text, click on three dots on the chart > Add supporting text.

**Administration**

- [AWS IAM Authentication Support](https://www.metabase.com/docs/v0.58/databases/connections/aws-rds#iam-authentication) for RDS PostgreSQL and MySQL (Pro/Enterprise self-hosted).

**Embedding**

See [Embedded Analytics updates](https://www.metabase.com/changelog/58#embedded-analytics-updates--581).

### Enhancements | 58.1

- Metabase Cloud hosting is [now available in Australia](https://www.metabase.com/docs/latest/cloud/change-region#select-a-region).
- Metabase now respects custom y-axis limits on charts even when this causes some data to be cut off.
- Surface documents in a [dependency check](https://www.metabase.com/docs/v0.58/questions/introduction#checking-for-breaking-changes) when an entity update breaks them.
  - Note: Dependency checks, including checking for dependent documents, remains a Pro/Enterprise feature.
- Add recent views info to Metabot user context to provide more relevant results.
- Include headers when selecting and copying multiple table cells.
  - Reminder: since v56 you can drag to select and Ctrl/Cmd+C to copy multiple table cells; cells are copied in a spreadsheet-friendly way. Starting v58, this will also copy/paste headers.
  - Add an [environment variable](https://www.metabase.com/docs/v0.58/configuring-metabase/environment-variables#mb_jdbc_network_timeout_ms) to configure JDBC network timeout
- Include email in “forgot password” links to avoid asking for email in expired links ([#63146](https://github.com/metabase/metabase/issues/63146)).

<details>
<summary>More...</summary>

- Fixes background color of some UI Alerts ([#66964](https://github.com/metabase/metabase/issues/66964))
- Improvements to pro-self-hosted to cloud migration flow ([#66806](https://github.com/metabase/metabase/issues/66806))
- Redact Mongo connection URI ([#65178](https://github.com/metabase/metabase/issues/65178))
- Fix race conditions when updating data permissions ([#67201](https://github.com/metabase/metabase/issues/67201), [#66960](https://github.com/metabase/metabase/issues/66960))
- Convert the “View SQL” to an icon only ([#67159](https://github.com/metabase/metabase/issues/67159))
- Fix dashboard question picker collection icons ([#67139](https://github.com/metabase/metabase/issues/67139))
- Numerous improvements to semantic search ([#66286](https://github.com/metabase/metabase/issues/66286), [#65654](https://github.com/metabase/metabase/issues/65654),[#65592](https://github.com/metabase/metabase/issues/65592), [#65442](https://github.com/metabase/metabase/issues/65442), [#65348](https://github.com/metabase/metabase/issues/65348), [#66528](https://github.com/metabase/metabase/issues/66528))
- Collect customer consent to grant instance access to Metabase success engineers ([#65701](https://github.com/metabase/metabase/issues/65701))
- Change the order of steps in the embedding wizard: select auth method on the first step first; allow for use of current session on the last step if SSO is enabled. ([#66548](https://github.com/metabase/metabase/issues/66548))
- [Static embedding] Fix Static embedding styles ([#65796](https://github.com/metabase/metabase/issues/65796))
- [Modular embedding, SDK] Update screen reader description for “Move to trash” button in CollectionBrowser component ([#65747](https://github.com/metabase/metabase/issues/65747))
- [Modular embedding, SDK] Expose the item description as a visible column in CollectionBrowser instead of only showing it in a tooltip ([#65702](https://github.com/metabase/metabase/issues/65702))
- Update our Table icon ([#66900](https://github.com/metabase/metabase/issues/66900))
- [Dark Mode] Update Metabot illustration ([#65185](https://github.com/metabase/metabase/issues/65185))
- fix: remote-sync icons matching non-collections ([#66558](https://github.com/metabase/metabase/issues/66558))

</details>

### Notable UI changes | 58.1

- New look for the data picker:
  - When starting a new question in the query builder, you can now use inline search to find tables and other entities
  - Quickly browse selected database/collection, or click on “Browse all” to open full entity browser
  - Doesn’t apply to the data picker in embedding contexts
- New names for [embedding implementations](https://www.metabase.com/docs/v0.58/embedding/introduction):
  - Embedded Analytics JS > [Modular embedding](https://www.metabase.com/docs/v0.58/embedding/modular-embedding)
  - Embedded Analytics SDK > [Modular embedding SDK](https://www.metabase.com/docs/v0.58/embedding/sdk/introduction)
  - Interactive embedding > [Full-app embedding](https://www.metabase.com/docs/v0.58/embedding/full-app-embedding)
  - [Guest embedding](https://www.metabase.com/docs/v0.58/embedding/guest-embedding) is a new implementation of static embedding, and replaces the old Static Embedding type.
- SQL Snippets “Top folder” renamed to [“SQL Snippets”](https://www.metabase.com/docs/v0.58/permissions/snippets#folders).
- [Remote sync modes](https://www.metabase.com/docs/v0.58/installation-and-operation/remote-sync#key-concepts) renamed from “Development” and “production” to “Read/write” and “Read-only” respectively.
- [Remote sync branch and push/pull controls](https://www.metabase.com/docs/v0.58/installation-and-operation/remote-sync#branch-management) are now at the top of the screen instead of next to the Synced Collection.

### Bug fixes | 58.1

**Administration**

- “Queries in flight” are slowly being leaked until metabase feels very slow ([#66656](https://github.com/metabase/metabase/issues/66656))
- Remote sync doesn’t recognize dirty state when an item is permanently deleted right after being soft-deleted from a synced collection ([#65977](https://github.com/metabase/metabase/issues/65977))
- Search results for admin no longer include other users’ personal collections ([#61219](https://github.com/metabase/metabase/issues/61219))
- Clicking on entity qualified id on the content model takes nowhere and spins forever ([#38747](https://github.com/metabase/metabase/issues/38747))
- Toggling advanced options section on database connection details always marks dialog as dirty ([#65988](https://github.com/metabase/metabase/issues/65988))
- “Also change sub-collections” in the collection permission modal doesn’t stick ([#56567](https://github.com/metabase/metabase/issues/56567))
- Inactive table still shows in connected sidebar ([#28241](https://github.com/metabase/metabase/issues/28241))
- CORS setting popover is white-on-white when in dark mode ([#66881](https://github.com/metabase/metabase/issues/66881))
- app cannot startup with config file that sets sso settings ([#65294](https://github.com/metabase/metabase/issues/65294))
- Remote-Sync has a weird cancel effect when setup isn’t supplied but still saved ([#65653](https://github.com/metabase/metabase/issues/65653))
- UI Overlap: Database sync icons block Personal Collections pagination controls when adding a new database ([#66011](https://github.com/metabase/metabase/issues/66011))
- API tree endpoint ignoring collection-id ([#60968](https://github.com/metabase/metabase/issues/60968))

**Database**

- Invalid BigQuery syntax `No matching signature for function TIMESTAMP Argument types: TIMESTAMP, STRING` ([#66880](https://github.com/metabase/metabase/issues/66880))
- Field filter alias doesn’t work on MongoDB ([#66888](https://github.com/metabase/metabase/issues/66888))
- Postgres arrays break when cached ([#55301](https://github.com/metabase/metabase/issues/55301))

**Embedding**

- SDK interactive question always shows results when you set the first filter ([#66461](https://github.com/metabase/metabase/issues/66461))
- SDK interactive dashboard shows 3 different loaders and only one can be customized ([#65979](https://github.com/metabase/metabase/issues/65979))

**Querying**

- “Break out” drillthrough fails on questions with group by implicitly joined column and filter after aggregation ([#67228](https://github.com/metabase/metabase/issues/67228))
- Filter bar disappears when Details view is open ([#66957](https://github.com/metabase/metabase/issues/66957))
- Metrics should not be a valid join target for joins in the entity picker ([#66210](https://github.com/metabase/metabase/issues/66210))
- We lose the metadata of a column after using it on a filter ([#64353](https://github.com/metabase/metabase/issues/64353))
- Cannot Change Lookback Window for Datetime Filters if Date Comes from Custom Column ([#63966](https://github.com/metabase/metabase/issues/63966))
- When using the Detail view of an item, adding custom column requires a refresh for them to become visible ([#63181](https://github.com/metabase/metabase/issues/63181))
- Mapping a field as foreign key in Metabase model doesn’t work unless the field in the underlying table is already marked as a foreign key to the target table ([#48427](https://github.com/metabase/metabase/issues/48427))
- UX regression on dropdown list/search with multiple values ([#64409](https://github.com/metabase/metabase/issues/64409))

**Dashboards**

- Click behavior doesn’t pass time component for dates to questions ([#66277](https://github.com/metabase/metabase/issues/66277))
- Update Filter Click Behaviour on by Hour Group doesn’t respect the Hour part ([#58556](https://github.com/metabase/metabase/issues/58556))
- Click behavior on a dashboard question does not respect default filters ([#64368](https://github.com/metabase/metabase/issues/64368))
- PDF export doesn’t wait for dashboard questions to finish loading ([#33263](https://github.com/metabase/metabase/issues/33263))
- Dashcard visualization settings should not persist non-dashboard settings ([#61224](https://github.com/metabase/metabase/issues/61224))

**Visualization**

- Tooltips break on row charts when using two columns on Y axis but leaving one out ([#67110](https://github.com/metabase/metabase/issues/67110))
- PDF Exports of Gauge Chart Contain Oversized Text (Chrome) ([#65322](https://github.com/metabase/metabase/issues/65322))
- Heavy Row Charts are able to break the browser ([#64086](https://github.com/metabase/metabase/issues/64086))
- The x-axis of a time series may skip ticks even though they could reasonably fit ([#60475](https://github.com/metabase/metabase/issues/60475))
- very low percentages can collide with the y-axis when there are lots of decimals ([#55853](https://github.com/metabase/metabase/issues/55853))
- pie chart flickers when toggling legend ([#48124](https://github.com/metabase/metabase/issues/48124))
- When “Auto y-axis range” is disabled, if the lower limit is higher than the min value, lower limit for y-axis is set to 0 ([#47944](https://github.com/metabase/metabase/issues/47944))
- Pin Map zoom is reset when hovering pins when wide data sets are used ([#11211](https://github.com/metabase/metabase/issues/11211))
- When you hide a segment in a 100% stacked bar chart, the bars are not still 100% stacked ([#66149](https://github.com/metabase/metabase/issues/66149))

**Other**

- When creating a new event, the dropdown to choose an event timeline doesn’t tell you what it is ([#66428](https://github.com/metabase/metabase/issues/66428))
- Can’t open info sidebar in the native editor when the Variables sidebar is opened ([#51717](https://github.com/metabase/metabase/issues/51717))
- Wrong breadcrumbs for questions based on questions ([#47005](https://github.com/metabase/metabase/issues/47005))
- SQL preview panel shouldn’t automatically disappear when I’m resizing my viewport ([#67143](https://github.com/metabase/metabase/issues/67143))
- “View SQL” panel should not “remember” its opened/closed state ([#65818](https://github.com/metabase/metabase/issues/65818))
- Report an issue actually doesn’t report an issue in app or tell customers what to do ([#64631](https://github.com/metabase/metabase/issues/64631))
- Question is no longer verified after changing its name ([#64025](https://github.com/metabase/metabase/issues/64025))
- Saved question information modal has a scrollbar ([#67703](https://github.com/metabase/metabase/issues/67703))
- The font size for the word “Attribute” on the invite user screen seems off ([#65297](https://github.com/metabase/metabase/issues/65297))
- Heading for Groups when inviting a user is in a weird place ([#65296](https://github.com/metabase/metabase/issues/65296))
- Permissions table is not respecting the frozen column in the UI ([#66772](https://github.com/metabase/metabase/issues/66772))
- Contextual In Product Help with Starter/OSS showing docs for permissions not available to Starter/OSS ([#61324](https://github.com/metabase/metabase/issues/61324))
- Sidebar item outline has different shape than the item ([#44674](https://github.com/metabase/metabase/issues/44674))
- Unable to close some modals without browser history ([#57113](https://github.com/metabase/metabase/issues/57113))
- Deactivating users can be very misleading ([#66599](https://github.com/metabase/metabase/issues/66599))
