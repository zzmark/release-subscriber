# Metabase 62.x

- [Official changelog](https://www.metabase.com/changelog/62)
- [Version support](https://www.metabase.com/version-support)
- Release date: `2026-06-01` | End of life (EOL): `2026-09-01`
- Consolidated releases (10, newest first): `62.19`, `62.18`, `62.17`, `62.7`, `62.6`, `62.5`, `62.4`, `62.3`, `62.2`, `62.1`

## Metabase 62.19

[Official changelog](https://www.metabase.com/changelog/62#metabase-6219)

### Upgrading | 62.19

#### Metabase Open Source | 62.19

- Docker image: [`metabase/metabase:v0.62.19.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.62.19.x/metabase.jar)

#### Metabase Enterprise | 62.19

- Docker image: [`metabase/metabase-enterprise:v1.62.19.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.62.19.x/metabase.jar)

### Enhancements | 62.19

#### Administration

- Encrypt only settings that are secret or integrity-critical [#81506](https://github.com/metabase/metabase/pull/81506)
- Encrypt plaintext values of encrypted-at-rest columns on startup [#81498](https://github.com/metabase/metabase/pull/81498)
- Never encrypt the app DB on startup when there is existing data; add `enable-encryption` command [#81237](https://github.com/metabase/metabase/pull/81237)
- Encrypt subscription/alert recipient details; enforce allow-list on send [#81227](https://github.com/metabase/metabase/pull/81227)
- Store passwords and reset tokens in auth_identity [#80718](https://github.com/metabase/metabase/pull/80718)

#### Embedding

- Allow embedding SDK target for SAML popups [#80479](https://github.com/metabase/metabase/pull/80479)

#### Operation

- Skip extra server round-trips when loading data [#80958](https://github.com/metabase/metabase/pull/80958)
- Include full log output in profiling bundle [#80848](https://github.com/metabase/metabase/pull/80848)

#### Querying

- Auth-check transform source [#80328](https://github.com/metabase/metabase/pull/80328)
- Filter server-side when all target schemas are exactly named [#81250](https://github.com/metabase/metabase/pull/81250)

### Bug fixes | 62.19

#### Administration

- Fix per-table permission queries in db metadata endpoint [#81397](https://github.com/metabase/metabase/pull/81397)
- Don’t use app DB pool to probe for initial connectivity [#81232](https://github.com/metabase/metabase/issues/81232)
- Return an actionable error when an export target ID does not exist [#80809](https://github.com/metabase/metabase/pull/80809)
- Check revision revert perms against the table of the restored definition [#80553](https://github.com/metabase/metabase/pull/80553)
- Gate Slack bug reports on bug-reporting-enabled and enforce attribution to session user when non-anon [#80467](https://github.com/metabase/metabase/pull/80467)
- Check the email_verified claim in the generic OIDC provider [#80269](https://github.com/metabase/metabase/pull/80269)
- Fix quadratic :is_personal hydration in GET /api/collection [#79073](https://github.com/metabase/metabase/pull/79073)
- Match SSO group names by exact string value when syncing memberships [#80615](https://github.com/metabase/metabase/pull/80615)
- Restrict notification markdown link schemes and diff pulse recipients by email [#80597](https://github.com/metabase/metabase/pull/80597)

#### Database

- Properly set the report timezone for ClickHouse [#79671](https://github.com/metabase/metabase/issues/79671)
- Take ClickHouse’s date bucketing into account [#79648](https://github.com/metabase/metabase/issues/79648)
- BigQuery: map java.math.BigInteger to INT64 in query parameters [#78844](https://github.com/metabase/metabase/pull/78844)

#### Embedding

- Refresh MCP Apps UI credentials before expiry [#80853](https://github.com/metabase/metabase/issues/80853)
- Restrict :param_fields in public/embed endpoints to public Field columns and enabled parameters [#81383](https://github.com/metabase/metabase/pull/81383)
- Check embedding SAML popup source [#80494](https://github.com/metabase/metabase/pull/80494)

#### Operation

- Adhere to HTTP PUT spec for notification API [#79821](https://github.com/metabase/metabase/pull/79821)

#### Querying

- Escape LIKE metacharacters in user-supplied search strings [#81161](https://github.com/metabase/metabase/pull/81161)
- Compile current time in filters in the converted timezone for Postgres [#80155](https://github.com/metabase/metabase/issues/80155)

#### Reporting

- Fix tenant collections showing up as unknown in the dashboard question picker [#80726](https://github.com/metabase/metabase/issues/80726)

## Metabase 62.18

[Official changelog](https://www.metabase.com/changelog/62#metabase-6218)

### Upgrading | 62.18

#### Metabase Open Source | 62.18

- Docker image: [`metabase/metabase:v0.62.18.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.62.18.x/metabase.jar)

#### Metabase Enterprise | 62.18

- Docker image: [`metabase/metabase-enterprise:v1.62.18.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.62.18.x/metabase.jar)

### Enhancements | 62.18

#### Administration

- Require native query permission to author native query actions through API [#80612](https://github.com/metabase/metabase/pull/80612)
- Adds an additional permission check on test subscription endpoint [#80136](https://github.com/metabase/metabase/pull/80136)

#### Database

- Reject impersonation role equal to the driver default-role sentinel [#80616](https://github.com/metabase/metabase/pull/80616)

#### Embedding

- Embedding now supports specifying multiple fallback fonts, not just a single font [#80442](https://github.com/metabase/metabase/pull/80442)

### Bug fixes | 62.18

#### Administration

- Require write permission to send notifications and to use inline channels [#80069](https://github.com/metabase/metabase/pull/80069)

#### Database

- Error saving query execution info: String value is misquoted as identifier [#74468](https://github.com/metabase/metabase/issues/74468)

#### Operation

- Serialization imports to an older Metabase version can break content with no warning [#78849](https://github.com/metabase/metabase/issues/78849)

#### Querying

- Fix Mongo native query preview sidebar after removal of default row limit [#80395](https://github.com/metabase/metabase/pull/80395)

#### Uncategorized

- Metabot access permissions for “All tenant users” not cleared when switching to group-level permissions [#80394](https://github.com/metabase/metabase/issues/80394)

## Metabase 62.17

[Official changelog](https://www.metabase.com/changelog/62#metabase-6217)

### Upgrading | 62.17

#### Metabase Open Source | 62.17

- Docker image: [`metabase/metabase:v0.62.17.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.62.17.x/metabase.jar)

#### Metabase Enterprise | 62.17

- Docker image: [`metabase/metabase-enterprise:v1.62.17.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.62.17.x/metabase.jar)

### Release information | 62.17

This release is focused on hardening Metabase security. Many of these changes have already been included in minor releases that we published only as JAR and Docker images.

Some security measures required us to introduce breaking changes to Metabase.

**Breaking changes** include:

- We no longer support using Metabase API in undocumented ways, or in ways that aren’t strictly required by our frontend
  - One of the more notable API changes is that `/api/card/{card-id}/query/{export-format}` endpoint now requires a non-blank `id` for every parameter in `parameters` array. The parameter’s id can be taken from the card’s parameter array entry: GET /api/card/{card-id}` returns a parameters array where each entry has an id (a UUID), plus slug and target , so you can map your filter names to ids once and reuse them.
- Users now need “View” collection permissions to everything a question depends on, including models, metrics, and other questions, all the way down the dependency chain.
  - If any dependency in that chain is in a collection that the user lacks View access to, the card will now fail with a permissions error referencing an item they cannot access.
- Database secrets are no longer exported with serialization. Imports will still work.

### Bug fixes | 62.17

#### Administration

- False Positive Notification for SC-2026-015 in v1.58 [#79404](https://github.com/metabase/metabase/issues/79404)

#### Database

- SQL Server: “Today” (relative date) filter on a `datetimeoffset` column returns the wrong rows when the report timezone is not UTC [#78612](https://github.com/metabase/metabase/issues/78612)
- Add warehouse-allowed-hosts setting to control networks Metabase may connect to [#79181](https://github.com/metabase/metabase/pull/79181)
- Large-scale Databricks with multiple catalogs enabled: IN tuple comparison slows down field sync and takes ~3.5 minutes per schema [#79504](https://github.com/metabase/metabase/issues/79504)
- /browse/databases/:id freezes for schema-less databases (Mongo/MariaDB), “Maximum update depth exceeded” [#73928](https://github.com/metabase/metabase/issues/73928)
- BigQuery: queries over the 1 MB length limit surface a raw, technical DB error instead of a friendly one [#79019](https://github.com/metabase/metabase/issues/79019)

#### Embedding

- Allow copying to clipboard in embedded apps [#80067](https://github.com/metabase/metabase/issues/80067)
- Embedding SDK: resizing a table column in a dashboard crashes the card — “Maximum update depth exceeded” (ResizeObserver → setState loop) [#78557](https://github.com/metabase/metabase/issues/78557)

#### Operation

- v1.63 dependency-backfill task OOM-crashes large instances hourly [#79362](https://github.com/metabase/metabase/issues/79362)

#### Querying

- Query timeouts result in opaque metabase error “query_processor.middleware.cache Error processing query: Assert failed: (some? %)” [#66655](https://github.com/metabase/metabase/issues/66655)
- Metrics don’t work for users in a Customer RCLS Permission Group [#76044](https://github.com/metabase/metabase/issues/76044)
- Fixed an issue where query caching stopped serving cached results after a card update. [#78689](https://github.com/metabase/metabase/pull/78689)

## Metabase 62.7

[Official changelog](https://www.metabase.com/changelog/62#metabase-627)

### Upgrading | 62.7

#### Metabase Open Source | 62.7

- Docker image: [`metabase/metabase:v0.62.7.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.62.7.x/metabase.jar)

#### Metabase Enterprise | 62.7

- Docker image: [`metabase/metabase-enterprise:v1.62.7.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.62.7.x/metabase.jar)

### Enhancements | 62.7

- Improve memory performance for permission requests ([#78723](https://github.com/metabase/metabase/issues/78723))
- Improve permissions processing ([#78811](https://github.com/metabase/metabase/issues/78811))
- Reduce total number of health checks per database ([#78813](https://github.com/metabase/metabase/issues/78813))

### Bug fixes | 62.7

- Metabot YoY growth query fails with error: expects a number in aggregation ([#78494](https://github.com/metabase/metabase/issues/78494))

## Metabase 62.6

[Official changelog](https://www.metabase.com/changelog/62#metabase-626)

### Upgrading | 62.6

#### Metabase Open Source | 62.6

- Docker image: [`metabase/metabase:v0.62.6.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.62.6.x/metabase.jar)

#### Metabase Enterprise | 62.6

- Docker image: [`metabase/metabase-enterprise:v1.62.6.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.62.6.x/metabase.jar)

### Enhancements | 62.6

**Embedding**

- Remove the `latest` tag for SDK v62 release workflow ([#77976](https://github.com/metabase/metabase/issues/77976))
- feat: simplify SDK release process and checklist maintenance ([#77537](https://github.com/metabase/metabase/issues/77537))

**Other**

- Backport “Better destination-db errors” ([#77892](https://github.com/metabase/metabase/issues/77892))
- Set enablePutGet as a Snowflake connection property ([#77731](https://github.com/metabase/metabase/issues/77731))
- [BOT-1840] Drop visualizer bespoke search index cols ([#77684](https://github.com/metabase/metabase/issues/77684))
- Truncate data_type in BigQuery describe-fields SQL to prevent sync OOM ([#78069](https://github.com/metabase/metabase/issues/78069))
- Reset undecryptable rows to an empty value instead of aborting the entire decryption process ([#78383](https://github.com/metabase/metabase/issues/78383))

### Bug fixes | 62.6

**Other**

- Subscriptions Fail to Send after Default Filter Value is Removed from String Filters ([#76854](https://github.com/metabase/metabase/issues/76854))

## Metabase 62.5

[Official changelog](https://www.metabase.com/changelog/62#metabase-625)

### Upgrading | 62.5

#### Metabase Open Source | 62.5

- Docker image: [`metabase/metabase:v0.62.5.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.62.5.x/metabase.jar)

#### Metabase Enterprise | 62.5

- Docker image: [`metabase/metabase-enterprise:v1.62.5.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.62.5.x/metabase.jar)

### Enhancements | 62.5

- Improvemeents to static generation ([#77225](https://github.com/metabase/metabase/issues/77225))

### Bug fixes | 62.5

**Administration**

- Creating a database connection can OOM with a large permission graph ([#76644](https://github.com/metabase/metabase/issues/76644))

**Reporting**

- Visualizer — change to dashcard’s visualization settings fail to persist (reverts on reload) ([#76819](https://github.com/metabase/metabase/issues/76819))

## Metabase 62.4

[Official changelog](https://www.metabase.com/changelog/62#metabase-624)

### Upgrading | 62.4

#### Metabase Open Source | 62.4

- Docker image: [`metabase/metabase:v0.62.4.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.62.4.x/metabase.jar)

#### Metabase Enterprise | 62.4

- Docker image: [`metabase/metabase-enterprise:v1.62.4.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.62.4.x/metabase.jar)

### Enhancements | 62.4

**AI**

- Show cached tokens in AI usage analytics ([#76847](https://github.com/metabase/metabase/issues/76847))
- Metabot no longer renders images in its markdown responses ([#76280](https://github.com/metabase/metabase/issues/76280))
- Improve the `read_resource` tool description so AI agents use it more reliably ([#76609](https://github.com/metabase/metabase/issues/76609))

**Other**

- Authenticate the Metabase CLI with OAuth ([#75451](https://github.com/metabase/metabase/issues/75451))

### Bug fixes | 62.4

**Database**

- v0.62.3.x migration `task_run_notification_id` fails on MySQL with “Truncated incorrect INTEGER value: ‘null’” ([#76465](https://github.com/metabase/metabase/issues/76465))
- v0.62.3 (and v0.62.2) doesn’t migrate successfully with MySQL 8.4 (revisited) ([#76510](https://github.com/metabase/metabase/issues/76510))

**Embedding**

- SDK: controlled `parameters` prop leaks into drill-through target dashboard, discarding click-behavior filter values ([#76511](https://github.com/metabase/metabase/issues/76511))
- Fatal error when editing the column title of a native SQL-based question rendered by the Modular Embedding SDK for React ([#76455](https://github.com/metabase/metabase/issues/76455))

**AI**

- Metabot generates invalid notebook queries ([#73676](https://github.com/metabase/metabase/issues/73676))

## Metabase 62.3

[Official changelog](https://www.metabase.com/changelog/62#metabase-623)

### Upgrading | 62.3

#### Metabase Open Source | 62.3

- Docker image: [`metabase/metabase:v0.62.3.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.62.3.x/metabase.jar)

#### Metabase Enterprise | 62.3

- Docker image: [`metabase/metabase-enterprise:v1.62.3.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.62.3.x/metabase.jar)

### Enhancements | 62.3

**AI**

- Fix sensible visualization options in MCP Apps visualization selector ([#75876](https://github.com/metabase/metabase/issues/75876))
- Rename switch for MCP inline charts in admin settings ([#75859](https://github.com/metabase/metabase/issues/75859))
- Make SQL guardrail skills always-on to avoid redundant tool calls ([#76176](https://github.com/metabase/metabase/issues/76176))
- Respect explicit null collection_id in MCP creation ([#75727](https://github.com/metabase/metabase/issues/75727))

**Other**

- Add search debug API to explain why an entity is missing from results ([#76233](https://github.com/metabase/metabase/issues/76233))
- Admin notifications group by notification id not card id ([#75928](https://github.com/metabase/metabase/issues/75928))
- Update misleading copy on transforms upsell page ([#74938](https://github.com/metabase/metabase/issues/74938))

### Bug fixes | 62.3

**Administration**

- MySQL/PlanetScale — upgrading to 1.62 marks all tables inactive; GUI questions fail ([#75929](https://github.com/metabase/metabase/issues/75929))
- Creating and browsing tenant sub-collections is broken on 62 ([#75968](https://github.com/metabase/metabase/issues/75968))

**Organization**

- Search results sorting degradation after recent changes ([#76174](https://github.com/metabase/metabase/issues/76174))

## Metabase 62.2

[Official changelog](https://www.metabase.com/changelog/62#metabase-622)

### Upgrading | 62.2

#### Metabase Open Source | 62.2

- Docker image: [`metabase/metabase:v0.62.2.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.62.2.x/metabase.jar)

#### Metabase Enterprise | 62.2

- Docker image: [`metabase/metabase-enterprise:v1.62.2.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.62.2.x/metabase.jar)

### Enhancements | 62.2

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

### Bug fixes | 62.2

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

## Metabase 62.1

[Official changelog](https://www.metabase.com/changelog/62#metabase-621)

### What’s in the release? | 62.1

- [Breaking changes](https://www.metabase.com/changelog/62#breaking-changes--621)
- [AI updates](https://www.metabase.com/changelog/62#ai-updates--621)
- [Embedded analytics updates](https://www.metabase.com/changelog/62#embedded-analytics-updates--621)
- [New features](https://www.metabase.com/changelog/62#new-features--621)
- [Enhancements](https://www.metabase.com/changelog/62#enhancements--621)
- [Bug fixes](https://www.metabase.com/changelog/62#bug-fixes--621)

### Upgrading | 62.1

#### Metabase Open Source | 62.1

- Docker image: [`metabase/metabase:v0.62.1.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.62.1.x/metabase.jar)

#### Metabase Enterprise | 62.1

- Docker image: [`metabase/metabase-enterprise:v1.62.1.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.62.1.x/metabase.jar)

### Breaking changes | 62.1

We [marked the legacy Druid driver as deprecated](https://github.com/metabase/metabase/pull/75142). Use the Druid JDBC connector instead.

### AI updates | 62.1

- Use Metabase connector in your favorite AI tool: official Metabase plugins/connectors for OpenAI Codex and Claude.
  - Head over to Codex or Claude marketplace and search for “Metabase”.
  - Note: Official Claude connector currently only works for Metabase instances with URL ending with `metabaseapp.com`. Alternatively, you can add a custom Claude connector pointing to your Metabase MCP server url.
- New tools for Metabase MCP server: read any metabase entity (e.g., a dashboard), create collections, execute SQL.
  - You might need to disconnect, reconnect, and re-authenticate your MCP server to see the new tools
- Display Metabase charts in your AI client
  - If you’re using Metabase MCP server (or official connector) in a tool like Claude or ChatGPT, you’ll now see the results rendered as interactive Metabase charts.
  - Ask your AI something like “Show me my customers in Metabase”, and the connected MCP server will generate a chart and display it in your client. You can change visualization, drill-through, change time range etc - all from your AI client.

### Embedded analytics updates | 62.1

- Modular embedding passes JWT via POST instead of GET to avoid exposing JWT in the browser and avoid query length limits.
- Interact with embedded dashboard/question filters programmatically ([#68086](https://github.com/metabase/metabase/issues/68086))
  - New `parameters` prop that allows passing the displayed filters/parameters from your app
  - Previously, only initial parameters were passed
- More streamlined embedding wizard
  - Default to authenticated embeds when SSO is configured
  - Select which entity to embed at the same time as selecting the type
  - ..and more
  - Open the command palette and type “New embed” to try out

### New features | 62.1

- **Custom visualizations** (Pro/Enterprise only) ([#2318](https://github.com/metabase/metabase/issues/2318))
  - Develop new custom visualizations and add them to your Metabase for use as any other visualization (heatmaps, anyone?)
  - Define your own viz settings
  - Integrate with Metabase drills, tooltips, and other chart tools
  - Start with an [example](https://github.com/metabase/custom-viz-thumbs)
- **Schema viewer** (Pro/Enterprise only) ([#25956](https://github.com/metabase/metabase/issues/25956))
  - Display an entity-relationship diagram (ERD) for each schema in your database
  - Show foreign table relationships, fields, and types; focus on specific tables
  - Go to **Data Studio > Schema viewer to try out**
- **Metabase CLI**
  - Command-line interface to Metabase, built on top of Metabase API
  - Work with any Metabase entity: create dashboards, transforms, metrics, anything
  - Designed to work with AI agents
  - Check it out on NPM: [Metabase CLI](https://www.npmjs.com/package/@metabase/cli)
- **Centralized alert management**
  - New place to manage all alerts across your instance: find orphaned or erroring alerts, do bulk-editing or deletion
  - Alerts only for now; Subscriptions coming soon!
  - Head over to **Admin > Tools > Alerts management**
- **Content security policy for images**
  - New admin setting to configure allowed URLs for images on dashboards, record displays, tooltips etc
  - Previously, any URL was allowed
  - CSP for images is required if using custom visualization
- **Subcollections in the Library** (Pro/enterprise only)
  - Have tables and metrics organized into subcollections like “Marketing”, “Sales” etc
  - Collection permissions apply

### Notable UI changes | 62.1

- Custom homepage and Landing page admin settings have been unified into a single Homepage setting
- Caching configuration for Metrics tab into the **…** menu

### Enhancements | 62.1

- Labels for dropdowns that use a question to source the list
- Dropdown/search inputs for ID filters
- Show a warning when removing a dashboard filter with an active subscription
- Require only transform read permissions to run a transform
- Boost library-collection items in search ranking
- Add a filter for documents to full search page
- Don’t email admin users who haven’t accepted invite

<details>
<summary>More enhancements...</summary>

**Metabot**

- Seed suggested prompts for each enabled built-in Metabot ([#74951](https://github.com/metabase/metabase/issues/74951))
- Reduce and converge Metabot system prompts on objective-based style ([#74758](https://github.com/metabase/metabase/issues/74758))
- Always show “have metabot fix it” button ([#74531](https://github.com/metabase/metabase/issues/74531))
- Hide Metabot logo on AI exploration page when illustrations are disabled ([#73464](https://github.com/metabase/metabase/issues/73464))
- Save Metabot system prompts when clicked outside the text area ([#73766](https://github.com/metabase/metabase/issues/73766))
- Make metabot system prompt textareas fill the viewport ([#73908](https://github.com/metabase/metabase/issues/73908))
- Redirect Metabot admin sub-pages to the index until AI is configured ([#73775](https://github.com/metabase/metabase/issues/73775))

**Querying**

- Mark legacy Druid driver as deprecated ([#75142](https://github.com/metabase/metabase/issues/75142))

**Transforms and Data Studio**

- Dispatch transforms within a job run in parallel ([#73098](https://github.com/metabase/metabase/issues/73098))
- Clarify labels in incremental transforms ([#74139](https://github.com/metabase/metabase/issues/74139))
- Update the incremental transform label to “Only process new data” ([#75049](https://github.com/metabase/metabase/issues/75049))
- Add sorting by duration to the transform runs list ([#75102](https://github.com/metabase/metabase/issues/75102))
- Allow collection creation when publishing tables ([#75261](https://github.com/metabase/metabase/issues/75261))
- Add observability to transform timeout system ([#73539](https://github.com/metabase/metabase/issues/73539))
- Add observability to transform cancellations ([#73157](https://github.com/metabase/metabase/issues/73157))

**Administration**

- Log resolved email recipients when sending an email ([#74816](https://github.com/metabase/metabase/issues/74816))
- Create inactive tables and fields when deserializing non-existent references ([#73741](https://github.com/metabase/metabase/issues/73741))
- Heal and prevent effective_type drift without coercion ([#72591](https://github.com/metabase/metabase/issues/72591))
- Replace the caching strategy picker radios with a dropdown ([#74948](https://github.com/metabase/metabase/issues/74948))
- Enable all admin users to activate a trial up to Pro ([#75056](https://github.com/metabase/metabase/issues/75056))
- Add a new “strong-enough” password type ([#75104](https://github.com/metabase/metabase/issues/75104))
- Only show the trial warning banner when 7 or fewer days remain ([#74971](https://github.com/metabase/metabase/issues/74971))

**Other**

- Move Explore button into the chart card (UXW-4237) ([#74810](https://github.com/metabase/metabase/issues/74810))
- Updates to the metrics homepage side panel ([#74809](https://github.com/metabase/metabase/issues/74809))
- Add dev instance upsell ([#74117](https://github.com/metabase/metabase/issues/74117))
- Add Tenants Upsell ([#74188](https://github.com/metabase/metabase/issues/74188))
- Return 204 No Content from CSV append/replace endpoints ([#74945](https://github.com/metabase/metabase/issues/74945))
- Return empty body as null instead of the empty string ([#74895](https://github.com/metabase/metabase/issues/74895))
- Table API field order shape ([#74890](https://github.com/metabase/metabase/issues/74890))
- Gdgt 2495 workaround unsafe eval near membrane requirement ([#74717](https://github.com/metabase/metabase/issues/74717))
- Compile-time asset compression and Brotli compression ([#72221](https://github.com/metabase/metabase/issues/72221))
- Clean up input labels in AI usage limits ([#73606](https://github.com/metabase/metabase/issues/73606))
- Tighten spacing below Group limits heading (UXW-3956) ([#73604](https://github.com/metabase/metabase/issues/73604))
- Remove unnecessary scrollbar in sources used ([#74354](https://github.com/metabase/metabase/issues/74354))
- Use generic AI chat empty-state copy when Metabot illustrations are off ([#73607](https://github.com/metabase/metabase/issues/73607))
- Show upsell for embedded Metabot ([#74109](https://github.com/metabase/metabase/issues/74109))
- Localize last updated at value in Data Studio Table Metadata ([#74001](https://github.com/metabase/metabase/issues/74001))
- Exclude current day from Task Runs date filters ([#73994](https://github.com/metabase/metabase/issues/73994))
- Add description to auto sync toggle in remote sync setup ([#74507](https://github.com/metabase/metabase/issues/74507))
- Fix Field Filter when there are no search results ([#74832](https://github.com/metabase/metabase/issues/74832))
- Add hover border for default Mantine Input and Select across the app ([#73945](https://github.com/metabase/metabase/issues/73945))

</details>

### Bug fixes | 62.1

**Administration**

- Deleting a metric permanently from the homepage puts the app into an unfriendly state ([#74462](https://github.com/metabase/metabase/issues/74462))
- Can’t Permanently Delete Tenant Collections ([#74461](https://github.com/metabase/metabase/issues/74461))
- MongoDB X.509 authentication ignored (even when using additional-options): always falls back to SCRAM-SHA-1 ([#73748](https://github.com/metabase/metabase/issues/73748))
- Usage Analytics activity log entries related to remote sync always have a null version ([#73329](https://github.com/metabase/metabase/issues/73329))
- Editing field visibility settings can freeze the page ([#72916](https://github.com/metabase/metabase/issues/72916))
- Saving Remote Sync Settings without Access Token Prevents Editing of Selected Collections ([#72745](https://github.com/metabase/metabase/issues/72745))
- UI bug when enabling SCIM via config file and not having generated a token ([#72236](https://github.com/metabase/metabase/issues/72236))
- Remote sync - there is no way to test the PAT or rotate it without full reconfiguration ([#71149](https://github.com/metabase/metabase/issues/71149))
- Editing group permissions fails after deleting a database in the same session ([#68793](https://github.com/metabase/metabase/issues/68793))
- Incorrect translation on “Loading message” on Appearance > Branding admin settings ([#67513](https://github.com/metabase/metabase/issues/67513))
- Fingerprinting a slow view in MySQL doesn’t time out and retries on each sync ([#65912](https://github.com/metabase/metabase/issues/65912))
- We’re updating the updated_at field in metabase_table on every field even though there’s no change ([#44946](https://github.com/metabase/metabase/issues/44946))

**Database**

- mongo driver spams logs in CI ([#73514](https://github.com/metabase/metabase/issues/73514))
- MySQL editable tables check fails with partial_revokes ([#73276](https://github.com/metabase/metabase/issues/73276))
- Datediff not working ([#62148](https://github.com/metabase/metabase/issues/62148))
- Problem with Complex Regex Expression Handling in Metabase with Athena ([#33878](https://github.com/metabase/metabase/issues/33878))
- Metabase generated SQL with ORDER BY clause is not supported by Apache Hive. ([#10973](https://github.com/metabase/metabase/issues/10973))

**Embedding**

- `useExistingSession` auth error links to wrong docs page ([#74341](https://github.com/metabase/metabase/issues/74341))
- Embed wizard preview never loads with misconfigured site URL ([#74340](https://github.com/metabase/metabase/issues/74340))
- Warn when converting embedded dashboard questions to SQL ([#74171](https://github.com/metabase/metabase/issues/74171))
- SDK dev mode logs React setState-in-render warning ([#73943](https://github.com/metabase/metabase/issues/73943))

**Operation**

- Login request logs do not say who logged in ([#74017](https://github.com/metabase/metabase/issues/74017))
- Trying to push remote sync changes can fail with “No remote-syncable content available” ([#73880](https://github.com/metabase/metabase/issues/73880))

**Organization**

- Table tooltip overflows in Browse Databases ([#74433](https://github.com/metabase/metabase/issues/74433))
- Restoring documents from Trash does nothing ([#74243](https://github.com/metabase/metabase/issues/74243))
- After searching and clicking on “view and filter results” you can’t change the search words ([#71248](https://github.com/metabase/metabase/issues/71248))
- CSV number detection has issues ([#57145](https://github.com/metabase/metabase/issues/57145))
- Breadcrumbs aren’t shown in collections when sidebar is closed ([#46512](https://github.com/metabase/metabase/issues/46512))
- Surface errors on FE when reverting cards/dashboards ([#45070](https://github.com/metabase/metabase/issues/45070))
- Overflow menus in Events modal should close when you click outside of them ([#41617](https://github.com/metabase/metabase/issues/41617))

**Querying**

- “Persist model data” toggle does not update when clicked ([#74449](https://github.com/metabase/metabase/issues/74449))
- Improve contrast of SQL editor autocomplete suggestions ([#74313](https://github.com/metabase/metabase/issues/74313))
- Oracle: “SQL for this question” outputs incorrect SQL when multiple contains filters are applied ([#74086](https://github.com/metabase/metabase/issues/74086))
- sql-parsing timeouts don’t register in prometheus ([#73180](https://github.com/metabase/metabase/issues/73180))
- Pivot table drill-through incorrectly filters the previous date period ([#71147](https://github.com/metabase/metabase/issues/71147))
- Summarization on model column doesn’t respect its formatting metadata ([#68692](https://github.com/metabase/metabase/issues/68692))
- Grid map zoom in feature is broken ([#46916](https://github.com/metabase/metabase/issues/46916))

**Reporting**

- Double vertical scrollbar in filter dropdown ([#74394](https://github.com/metabase/metabase/issues/74394))
- Browser console flooded with “Error getting setting graph.tooltip_columns” TypeError when rendering dashcards on master ([#74132](https://github.com/metabase/metabase/issues/74132))
- Timeline event tooltips don’t work with stacked series ([#74005](https://github.com/metabase/metabase/issues/74005))
- Selected items in Move filter dropdown have wrong text color ([#73932](https://github.com/metabase/metabase/issues/73932))
- [0.56.6] Bar chart “Update a dashboard filter” click behavior ignored — cross-filter drill-through triggered instead ([#73448](https://github.com/metabase/metabase/issues/73448))
- Sankey click filter cannot be mapped to columns other than source/target/value ([#72932](https://github.com/metabase/metabase/issues/72932))
- Replacing sources doesn’t update parameter value source card_id ([#72280](https://github.com/metabase/metabase/issues/72280))
- Brush to filter is broken in some scatter charts ([#71073](https://github.com/metabase/metabase/issues/71073))
- MYSQL Table with a DATE column blocks Editable tables from adding a new row ([#70647](https://github.com/metabase/metabase/issues/70647))

**Visualization**

- Bottom border radius broken on table cards in dashboards ([#74639](https://github.com/metabase/metabase/issues/74639))
- “Formatting” section of Y-axis settings has scroll but it shouldn’t ([#74530](https://github.com/metabase/metabase/issues/74530))
- Pivoted hour-of-day table headers include the current date ([#74525](https://github.com/metabase/metabase/issues/74525))
- Images do not load in MCP Apps in Cursor ([#74493](https://github.com/metabase/metabase/issues/74493))
- Event tooltip text is dark in light mode ([#73664](https://github.com/metabase/metabase/issues/73664))
- Tooltip for total bar in waterfall charts shows transformed value ([#72696](https://github.com/metabase/metabase/issues/72696))
- Trend Card - Subscript text is cut off from main amount ([#72443](https://github.com/metabase/metabase/issues/72443))
- Stacked bar chart with lines + bars shows “zero” on horizontal axis overlapping with bar labels ([#71396](https://github.com/metabase/metabase/issues/71396))
- Custom row limit resets provided value when enabled ([#71276](https://github.com/metabase/metabase/issues/71276))
- Row chart with split series shows wrong formatting ([#70230](https://github.com/metabase/metabase/issues/70230))
- Display as Link does not apply correct formatting for numbers ([#56876](https://github.com/metabase/metabase/issues/56876))
- Visual glitch when updating the data for pivot table visualization ([#56235](https://github.com/metabase/metabase/issues/56235))

**Other**

<details>
<summary>See other bug fixes</summary>

- Unable to get MCP working with Claude Web or Claude Code ([#75084](https://github.com/metabase/metabase/issues/75084))
- MCP: agent fabricates link for create_dashboard responses ([#74385](https://github.com/metabase/metabase/issues/74385))
- Upgrade to 61 beta from 60 Fails (again) ([#74124](https://github.com/metabase/metabase/issues/74124))
- Stats query builder requires clicking Data twice ([#74115](https://github.com/metabase/metabase/issues/74115))
- 500ms delay on first search results in command palette for static actions ([#73856](https://github.com/metabase/metabase/issues/73856))
- Show collection IDs instead of `null` in revision history ([#73681](https://github.com/metabase/metabase/issues/73681))
- Type-ahead selection doesn’t work on generic Select component ([#73546](https://github.com/metabase/metabase/issues/73546))
- Font fallback looks bad on languages using extended latin alphabets ([#73544](https://github.com/metabase/metabase/issues/73544))
- Scheduler component can get misaligned with “custom” setting ([#73343](https://github.com/metabase/metabase/issues/73343))
- UI bug in python transforms - overlap of components ([#73290](https://github.com/metabase/metabase/issues/73290))
- CLS when editing a saved question ([#72599](https://github.com/metabase/metabase/issues/72599))
- Changing DB clears drafted inline SQL prompt ([#72372](https://github.com/metabase/metabase/issues/72372))
- Unsaved changes warning does not work while save transform modal is open ([#68355](https://github.com/metabase/metabase/issues/68355))
- Incomplete Translation on “Delete Subscription” Confirmation Modal ([#59667](https://github.com/metabase/metabase/issues/59667))
- Question settings modal breaks navigation ([#53826](https://github.com/metabase/metabase/issues/53826))

</details>
