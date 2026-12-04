# Metabase 61.x

- [Official changelog](https://www.metabase.com/changelog/61)
- [Version support](https://www.metabase.com/version-support)
- Release date: `2026-04-30` | End of life (EOL): `2026-09-01`
- Consolidated releases (12, newest first): `61.21`, `61.20`, `61.19`, `61.9`, `61.8`, `61.7`, `61.6`, `61.5`, `61.4`, `61.3`, `61.2`, `61.1`

## Metabase 61.21

[Official changelog](https://www.metabase.com/changelog/61#metabase-6121)

### Upgrading | 61.21

#### Metabase Open Source | 61.21

- Docker image: [`metabase/metabase:v0.61.21.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.61.21.x/metabase.jar)

#### Metabase Enterprise | 61.21

- Docker image: [`metabase/metabase-enterprise:v1.61.21.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.61.21.x/metabase.jar)

### Enhancements | 61.21

#### Administration

- Encrypt plaintext values of encrypted-at-rest columns on startup [#81498](https://github.com/metabase/metabase/pull/81498)
- Never encrypt the app DB on startup when there is existing data; add `enable-encryption` command [#81237](https://github.com/metabase/metabase/pull/81237)
- Encrypt subscription/alert recipient details; enforce allow-list on send [#81227](https://github.com/metabase/metabase/pull/81227)
- Health check per engine [#78813](https://github.com/metabase/metabase/pull/78813)
- Store passwords and reset tokens in auth_identity [#80718](https://github.com/metabase/metabase/pull/80718)
- Document additional Metabot environment variables [#79662](https://github.com/metabase/metabase/pull/79662)

#### Embedding

- Allow embedding sdk target for saml popups [#80479](https://github.com/metabase/metabase/pull/80479)

#### Operation

- Skip extra server round-trips when loading data [#80958](https://github.com/metabase/metabase/pull/80958)

#### Querying

- Filter server-side when all target schemas are exactly named [#81250](https://github.com/metabase/metabase/pull/81250)

### Bug fixes | 61.21

#### Administration

- Fix per-table permission queries in db metadata endpoint [#81397](https://github.com/metabase/metabase/pull/81397)
- Don’t use app DB pool to probe for initial connectivity [#81232](https://github.com/metabase/metabase/issues/81232)
- Check revision revert perms against the table of the restored definition [#80553](https://github.com/metabase/metabase/pull/80553)
- Gate slack bug reports on bug-reporting-enabled and enforce attribution to session user when non-anon [#80467](https://github.com/metabase/metabase/pull/80467)
- Match SSO group names by exact string value when syncing memberships [#80615](https://github.com/metabase/metabase/pull/80615)

#### Database

- Take ClickHouse’s date bucketing into account [#79648](https://github.com/metabase/metabase/issues/79648)
- BigQuery: map java.math.BigInteger to INT64 in query parameters [#78844](https://github.com/metabase/metabase/pull/78844)

#### Embedding

- Restrict :param_fields in public/embed endpoints to public Field columns and enabled parameters [#81383](https://github.com/metabase/metabase/pull/81383)
- Check embedding saml popup source [#80494](https://github.com/metabase/metabase/pull/80494)

#### Operation

- Escape parameter & heading text when rendering notification emails [#80055](https://github.com/metabase/metabase/pull/80055)
- Return an actionable error when an export target id does not exist [#80809](https://github.com/metabase/metabase/pull/80809)
- Adhere to HTTP put spec for notification API [#79821](https://github.com/metabase/metabase/pull/79821)

#### Organization

- Restrict notification markdown link schemes and diff pulse recipients by email [#80597](https://github.com/metabase/metabase/pull/80597)

#### Querying

- Compile current time in filters the converted timezone for Postgres [#80155](https://github.com/metabase/metabase/issues/80155)
- Skip fields when browsing tables of a schema-less database [#79101](https://github.com/metabase/metabase/pull/79101)

#### Reporting

- Fix tenant collections showing up as unknown in the dashboard question picker [#80726](https://github.com/metabase/metabase/issues/80726)

## Metabase 61.20

[Official changelog](https://www.metabase.com/changelog/61#metabase-6120)

### Upgrading | 61.20

#### Metabase Open Source | 61.20

- Docker image: [`metabase/metabase:v0.61.20.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.61.20.x/metabase.jar)

#### Metabase Enterprise | 61.20

- Docker image: [`metabase/metabase-enterprise:v1.61.20.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.61.20.x/metabase.jar)

### Enhancements | 61.20

#### Administration

- Require native query permission to author native query actions through API [#80612](https://github.com/metabase/metabase/pull/80612)
- Add a setting to sign session keys with a server-side secret [#80046](https://github.com/metabase/metabase/pull/80046)
- Adds an additional permission check on test subscription endpoint [#80136](https://github.com/metabase/metabase/pull/80136)
- Require write permission to send notifications and to use inline channels [#80069](https://github.com/metabase/metabase/pull/80069)

#### Database

- Reject impersonation role equal to the driver default-role sentinel [#80616](https://github.com/metabase/metabase/pull/80616)

#### Embedding

- Embedding now supports specifying multiple fallback fonts, not just a single font [#80442](https://github.com/metabase/metabase/pull/80442)

### Bug fixes | 61.20

#### Administration

- Metabot access permissions for “All tenant users” not cleared when switching to group-level permissions [#80394](https://github.com/metabase/metabase/issues/80394)

#### Database

- Error saving query execution info: String value is misquoted as identifier [#74468](https://github.com/metabase/metabase/issues/74468)

#### Querying

- Fix Mongo native query preview sidebar after default row limit was removed [#80395](https://github.com/metabase/metabase/pull/80395)

## Metabase 61.19

[Official changelog](https://www.metabase.com/changelog/61#metabase-6119)

### Upgrading | 61.19

#### Metabase Open Source | 61.19

- Docker image: [`metabase/metabase:v0.61.19.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.61.19.x/metabase.jar)

#### Metabase Enterprise | 61.19

- Docker image: [`metabase/metabase-enterprise:v1.61.19.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.61.19.x/metabase.jar)

### Release information | 61.19

This release is focused on hardening Metabase security. Many of these changes have already been included in minor releases that we published only as JAR and Docker images.

Some security measures required us to introduce breaking changes to Metabase.

**Breaking changes** include:

- We no longer support using Metabase API in undocumented ways, or in ways that aren’t strictly required by our frontend
  - One of the more notable API changes is that `/api/card/{card-id}/query/{export-format}` endpoint now requires a non-blank `id` for every parameter in `parameters` array. The parameter’s id can be taken from the card’s parameter array entry: GET /api/card/{card-id}` returns a parameters array where each entry has an id (a UUID), plus slug and target , so you can map your filter names to ids once and reuse them.
- Users now need “View” collection permissions to everything a question depends on, including models, metrics, and other questions, all the way down the dependency chain.
  - If any dependency in that chain is in a collection that the user lacks View access to, the card will now fail with a permissions error referencing an item they cannot access.
- Database secrets are no longer exported with serialization. Imports will still work.

### Other enhancements | 61.19

#### Administration

- Security advisories now display the affected version range more clearly [#78649](https://github.com/metabase/metabase/pull/78649)

#### Database

- Add warehouse-allowed-hosts setting to control networks Metabase may connect to [#79181](https://github.com/metabase/metabase/pull/79181)

#### Organization

- Improve performance of GET /api/collection [#79073](https://github.com/metabase/metabase/pull/79073)

### Bug fixes | 61.19

#### Administration

- False Positive Notification for SC-2026-015 in v1.58 [#79404](https://github.com/metabase/metabase/issues/79404)
- Metrics don’t work for users in a Customer RCLS Permission Group [#76044](https://github.com/metabase/metabase/issues/76044)
- Removing Create queries permission on 1 Table in MYSQL removes permission to the whole DB [#74956](https://github.com/metabase/metabase/issues/74956)
- User provisioning control turns to “disabled” once you add a new group mapping [#75352](https://github.com/metabase/metabase/issues/75352)

#### Database

- Large-scale Databricks with multiple catalogs enabled: IN tuple comparison slows down field sync and takes ~3.5 minutes per schema [#79504](https://github.com/metabase/metabase/issues/79504)
- BigQuery: queries over the 1 MB length limit surface a raw, technical DB error instead of a friendly one [#79019](https://github.com/metabase/metabase/issues/79019)
- Ambiguous URI path separator Error [#59984](https://github.com/metabase/metabase/issues/59984)

#### Embedding

- Allow copying to clipboard in embedded apps [#80067](https://github.com/metabase/metabase/issues/80067)
- Embedding SDK: resizing a table column in a dashboard crashes the card — “Maximum update depth exceeded” (ResizeObserver → setState loop) [#78557](https://github.com/metabase/metabase/issues/78557)

#### Operation

- v1.63 dependency-backfill task OOM-crashes large instances hourly [#79362](https://github.com/metabase/metabase/issues/79362)
- Caching - stale-while-revalidate may serve arbitrarily old cached result to whoever loses the refresh lease [#78339](https://github.com/metabase/metabase/issues/78339)

#### Querying

- Query timeouts result in opaque metabase error “query_processor.middleware.cache Error processing query: Assert failed: (some? %)” [#66655](https://github.com/metabase/metabase/issues/66655)
- SQL Server: “Today” (relative date) filter on a `datetimeoffset` column returns the wrong rows when the report timezone is not UTC [#78612](https://github.com/metabase/metabase/issues/78612)

## Metabase 61.9

[Official changelog](https://www.metabase.com/changelog/61#metabase-619)

### Upgrading | 61.9

#### Metabase Open Source | 61.9

- Docker image: [`metabase/metabase:v0.61.9.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.61.9.x/metabase.jar)

#### Metabase Enterprise | 61.9

- Docker image: [`metabase/metabase-enterprise:v1.61.9.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.61.9.x/metabase.jar)

### Enhancements | 61.9

- Backport “Better destination-db errors” ([#77893](https://github.com/metabase/metabase/issues/77893))
- Automatically focus new Key field when adding user attributes ([#77715](https://github.com/metabase/metabase/issues/77715))
- Browse directly from row and column security settings to saved questions ([#77614](https://github.com/metabase/metabase/issues/77614))

### Bug fixes | 61.9

**Querying**

- Remapping won’t work if you do advanced RLS w/ questions that cherry pick fields ([#78187](https://github.com/metabase/metabase/issues/78187))

## Metabase 61.8

[Official changelog](https://www.metabase.com/changelog/61#metabase-618)

### Upgrading | 61.8

#### Metabase Open Source | 61.8

- Docker image: [`metabase/metabase:v0.61.8.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.61.8.x/metabase.jar)

#### Metabase Enterprise | 61.8

- Docker image: [`metabase/metabase-enterprise:v1.61.8.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.61.8.x/metabase.jar)

## Metabase 61.7

[Official changelog](https://www.metabase.com/changelog/61#metabase-617)

### Upgrading | 61.7

#### Metabase Open Source | 61.7

- Docker image: [`metabase/metabase:v0.61.7.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.61.7.x/metabase.jar)

#### Metabase Enterprise | 61.7

- Docker image: [`metabase/metabase-enterprise:v1.61.7.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.61.7.x/metabase.jar)

### Enhancements | 61.7

**AI**

- Performance improvements for Metabot when working with large databases ([#76944](https://github.com/metabase/metabase/issues/76944), [#76588](https://github.com/metabase/metabase/issues/76588))
- The MCP server’s `create_question` and `create_dashboard` tools can now save to the root collection when given an explicit null collection, instead of silently saving to your personal collection ([#75727](https://github.com/metabase/metabase/issues/75727))

**Other**

- Updated bundled dependencies to pick up upstream security fixes, including the Apache HTTP client libraries, c3p0, Jackson, Netty, OpenTelemetry, and the dompurify, js-yaml, and markdown-it frontend libraries ([#77204](https://github.com/metabase/metabase/issues/77204), [#77000](https://github.com/metabase/metabase/issues/77000), [#76980](https://github.com/metabase/metabase/issues/76980), [#76899](https://github.com/metabase/metabase/issues/76899), [#76533](https://github.com/metabase/metabase/issues/76533), [#76531](https://github.com/metabase/metabase/issues/76531), [#76530](https://github.com/metabase/metabase/issues/76530), [#76529](https://github.com/metabase/metabase/issues/76529))

### Bug fixes | 61.7

**Administration**

- Usage Analytics may break after upgrade ([#76421](https://github.com/metabase/metabase/issues/76421))

**Organization**

- Can’t add comment to a document when mentioning another chart ([#70536](https://github.com/metabase/metabase/issues/70536))

## Metabase 61.6

[Official changelog](https://www.metabase.com/changelog/61#metabase-616)

### Upgrading | 61.6

#### Metabase Open Source | 61.6

- Docker image: [`metabase/metabase:v0.61.6.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.61.6.x/metabase.jar)

#### Metabase Enterprise | 61.6

- Docker image: [`metabase/metabase-enterprise:v1.61.6.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.61.6.x/metabase.jar)

### Bug fixes | 61.6

**Administration**

- OOM during database sync: set-default-table-permissions! loads the entire data_permissions table for the database ([#76077](https://github.com/metabase/metabase/issues/76077))

**Database**

- Custom column type is not persisted after saving question based on an SQLite DB ([#75604](https://github.com/metabase/metabase/issues/75604))

## Metabase 61.5

[Official changelog](https://www.metabase.com/changelog/61#metabase-615)

### Upgrading | 61.5

#### Metabase Open Source | 61.5

- Docker image: [`metabase/metabase:v0.61.5.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.61.5.x/metabase.jar)

#### Metabase Enterprise | 61.5

- Docker image: [`metabase/metabase-enterprise:v1.61.5.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.61.5.x/metabase.jar)

### Enhancements | 61.5

- CPU performance improvements ([#75553](https://github.com/metabase/metabase/issues/75553), [#75533](https://github.com/metabase/metabase/issues/75533))
- MCP canonical URL + OAuth proxy discovery to v61 (#75025, #75110) ([#75494](https://github.com/metabase/metabase/issues/75494))
- Report where MCP saves questions; default to personal collection ([#75491](https://github.com/metabase/metabase/issues/75491))
- Show clearer permission state on inaccessible metric pages ([#75068](https://github.com/metabase/metabase/issues/75068))

### Bug fixes | 61.5

**Administration**

- Password login can’t be disabled when OIDC is the only SSO provider ([#75252](https://github.com/metabase/metabase/issues/75252))

**Querying**

- Native SQL editor search ignores selected database ([#75757](https://github.com/metabase/metabase/issues/75757))

## Metabase 61.4

[Official changelog](https://www.metabase.com/changelog/61#metabase-614)

### Upgrading | 61.4

#### Metabase Open Source | 61.4

- Docker image: [`metabase/metabase:v0.61.4.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.61.4.x/metabase.jar)

#### Metabase Enterprise | 61.4

- Docker image: [`metabase/metabase-enterprise:v1.61.4.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.61.4.x/metabase.jar)

### Enhancements | 61.4

- Remove `setup-token` from `/api/session/properties` response ([#72908](https://github.com/metabase/metabase/issues/72908))
- Check for VolumeOperationAllowedLocalPaths connecting to databricks. ([#74375](https://github.com/metabase/metabase/issues/74375))
- Data reference should respect sandboxing ([#74902](https://github.com/metabase/metabase/issues/74902))
- Permission checks for create_query MCP server tool ([#74869](https://github.com/metabase/metabase/issues/74869))
- Performance improvements ([#74326](https://github.com/metabase/metabase/issues/74326), [#74406](https://github.com/metabase/metabase/issues/74406), [#74706](https://github.com/metabase/metabase/issues/74706), [#74325](https://github.com/metabase/metabase/issues/74325))

### Bug fixes | 61.4

**Querying**

- `between` custom expression for timestamp columns does not include upper bounds ([#74860](https://github.com/metabase/metabase/issues/74860))
- Some Japanese names in Custom Expression break when used as sorting in GUI question - Only happens to Bigquery so fat ([#75117](https://github.com/metabase/metabase/issues/75117))
- POST /api/card fails with HTTP 500 when native query template-tag dimension uses pMBQL field reference format ([#74615](https://github.com/metabase/metabase/issues/74615))

**Visualization**

- Upgrading from 55 to 57 messed up Pivot settings ([#74950](https://github.com/metabase/metabase/issues/74950))

**Other**

- MCP server struggles to handle questions with joins ([#73781](https://github.com/metabase/metabase/issues/73781))
- A dashboard’s .xlsx emailed Subscription is unable to include $ currency symbol into currency columns ([#73610](https://github.com/metabase/metabase/issues/73610))

## Metabase 61.3

[Official changelog](https://www.metabase.com/changelog/61#metabase-613)

### Upgrading | 61.3

#### Metabase Open Source | 61.3

- Docker image: [`metabase/metabase:v0.61.3.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.61.3.x/metabase.jar)

#### Metabase Enterprise | 61.3

- Docker image: [`metabase/metabase-enterprise:v1.61.3.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.61.3.x/metabase.jar)

### Enhancements | 61.3

**AI**

- Allow Admins to purchase Metabot AI ([#74602](https://github.com/metabase/metabase/issues/74602))
- Prepare the MCP for ChatGPT app ([#74435](https://github.com/metabase/metabase/issues/74435))
- MCP: signal tool-list changes to clients (GHY-3661) ([#74679](https://github.com/metabase/metabase/issues/74679))
- Collect Metabot feedback on self-hosted instances ([#74555](https://github.com/metabase/metabase/issues/74555))
- [AI Analytics] Trim all metabot tables to MB_AI_USAGE_MAX_RETENTION_DAYS ([#74035](https://github.com/metabase/metabase/issues/74035))
- [AI Analytics] Date filters respect retention period ([#74441](https://github.com/metabase/metabase/issues/74441))
- [AI Analytics] Add sorting conversation by profile, user name, and ip address. ([#74380](https://github.com/metabase/metabase/issues/74380))

**Other**

- Add upsell for Remote sync in Admin settings ([#73948](https://github.com/metabase/metabase/issues/73948))
- Add no writable databases state to transforms pages ([#72880](https://github.com/metabase/metabase/issues/72880))
- Use transform timeout for queries inside transforms ([#72522](https://github.com/metabase/metabase/issues/72522))
- Strip redundant card fields from serdes output ([#72055](https://github.com/metabase/metabase/issues/72055))

### Bug fixes | 61.3

**Administration**

- Test notifications from security center are sent to invalid addresses ([#73693](https://github.com/metabase/metabase/issues/73693))
- AI settings flicker as they auto-reload, losing focus ([#73489](https://github.com/metabase/metabase/issues/73489))

**Embedding**

- Frontend errors are always posted to an invalid endpoint ([#74599](https://github.com/metabase/metabase/issues/74599))
- Embed wizard SSO step 3 has extra padding ([#74342](https://github.com/metabase/metabase/issues/74342))
- Navigating to another dashboard from InteractiveDashboard breaks styling ([#74312](https://github.com/metabase/metabase/issues/74312))
- Modular Embedding: Inconsistency Between Save options for New Question & New Dashboard in Metabase-Browser Component ([#72917](https://github.com/metabase/metabase/issues/72917))

**Querying**

- Search box filter 500 error with UUID column type and value-label remapping at filter config level ([#74766](https://github.com/metabase/metabase/issues/74766))
- Direct upgrade from v59 to v61 fails migration ([#74443](https://github.com/metabase/metabase/issues/74443))

**Other**

- NullPointerException in render-minibar crashes Slack/email notifications ([#74007](https://github.com/metabase/metabase/issues/74007))

## Metabase 61.2

[Official changelog](https://www.metabase.com/changelog/61#metabase-612)

### Upgrading | 61.2

#### Metabase Open Source | 61.2

- Docker image: [`metabase/metabase:v0.61.2.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.61.2.x/metabase.jar)

#### Metabase Enterprise | 61.2

- Docker image: [`metabase/metabase-enterprise:v1.61.2.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.61.2.x/metabase.jar)

### Enhancements | 61.2

**Metabot**

- Show Metabot chat even when Metabot is not configures, and prompt the user to configure ([#72298](https://github.com/metabase/metabase/issues/72298))
- Show correct path for models in data source widget in Metabot chats ([#74185](https://github.com/metabase/metabase/issues/74185))
- Don’t shrink the button in query section of AI chats overview page ([#74159](https://github.com/metabase/metabase/issues/74159))

**Other**

- Hide empty Usage tracking section on Cloud Starter ([#74262](https://github.com/metabase/metabase/issues/74262))
- Improve Usage Analytics upsell in question/dashboard sidesheet ([#73933](https://github.com/metabase/metabase/issues/73933))

### Bug fixes | 61.2

**Administration**

- Cannot setup sandboxing with a SQL question via the UI ([#74290](https://github.com/metabase/metabase/issues/74290))
- Install in Cursor toggles switch instead of installing ([#74258](https://github.com/metabase/metabase/issues/74258))

**Embedding**

- Save button is left-aligned in notebook editor ([#73835](https://github.com/metabase/metabase/issues/73835))

## Metabase 61.1

[Official changelog](https://www.metabase.com/changelog/61#metabase-611)

### What’s in the release? | 61.1

- [Embedded analytics updates](https://www.metabase.com/changelog/61#embedded-analytics-updates--611)
- [AI updates](https://www.metabase.com/changelog/61#ai-updates--611)
- [New features](https://www.metabase.com/changelog/61#new-features--611)
- [Enhancements](https://www.metabase.com/changelog/61#enhancements--611)
- [Bug fixes](https://www.metabase.com/changelog/61#bug-fixes--611)

### Upgrading | 61.1

#### Metabase Open Source | 61.1

- Docker image: [`metabase/metabase:v0.61.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.61.x/metabase.jar)

#### Metabase Enterprise | 61.1

- Docker image: [`metabase/metabase-enterprise:v1.61.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.61.x/metabase.jar)

### Embedded analytics updates | 61.1

- **Detailed usage analytics for embeds** (Pro/Enterprise)
  - A new dashboard in [Usage analytics](https://www.metabase.com/docs/latest/usage-and-performance-tools/usage-analytics) collection shwoing a breakdown of embedding views and users by the embed, auth type, tenant etc.
  - Turn on PII identification to also record analytics by host, user agent, IP etc.
  - New columns in the query log analytics indicating whether the DB routing or impersonation was used.
- **Themes for modular embedding** (Pro/Enterprise)
  - Create and save preset appearance themes for your embeds (fonts, colors..), and apply them with one click.
  - Go to **Admin > Embedding > Themes** to create and save a theme, and then use it in the embed wizard (Ctrl+k > New Embed).
- **Mobile experience for modular embeds**
  - We improved touch interactions for charts, viz settings, query builder, and collection browser for embedded components on mobile.
- **Add token renewal mechanism for guest JWT based embeds** ([#69010](https://github.com/metabase/metabase/issues/69010))
  - Previously, JWT tokens for guest embeds were not regenerated automatically, which caused issues for users like resetting filters
  - Now you can provide `guestEmbedProviderUri` in the main config to point to the endpoint fetching refreshed JWT
- **Other embedded analytics updates**
  - Embedding onboarding improvements: get back to the guide after connecting a database and creating a dashboard, hide sample database from RLS setup
  - Add upsells for Pro features in modular analytics setup wizard
  - Introduce `useMetabot` hook to customize layouts of embedded AI chat
  - Support trusted publisher on the Embedding SDK npm package release workflow

### AI updates | 61.1

- **Permission controls and usage limits for AI** (Pro/Enterprise)
  - Configure what AI tools each user group can use (if any) - like AI chat, SQL generation etc
  - Configure global and per-group token or message limit
  - Go to **Admin > AI > Usage access** to get started
- **AI usage analytics** (Pro/Enterprise)
  - Monitor token usage by date, user group
- **Metabot AI customization** (Pro/Enterprise)
  - Configure the name and icon for Metabase’s built-in AI agent
  - Go to **Admin > AI > Customization** to get started
- **Add your own system prompts** (Pro/Enterprise)
  - Add preset instructions for each of Metabot’s main tools: general chat, natural language queries, and SQL generation that work like a system prompt
  - Go to **Admin > AI > System prompts** to get started
- **Smarter Metabot**
  - We greatly expanded what Metabot can do in the query builder: now it can use custom expressions, create custom columns, use joins, build multi-step queries etc.

### New features | 61.1

- See **[AI updates](https://www.metabase.com/changelog/61#ai-updates--610-beta)** and **[Embedded analytics updates](https://www.metabase.com/changelog/61#embedded-analytics-updates--610-beta)**
- **Consumption-based transform pricing**
  - Pay per transform run, rather than in bulk
  - Your first 1000 transforms are free!
- **Do math with metrics**
  - In Metrics explorer, you can do math operations with Metrics, even if they’re coming from different tables and databases, e.g. you can compute `Revenue Per User` as `Revenue / Daily Active Users` regardless of which data sources those metrics are associated with
  - To get started, visit a metric and start typing expressions in the top bar

### Notable UI changes | 61.1

- When viewing a metric in the metric explorer, use *left click* to bring up a breakout menu, rather than *right click*
- When adding multiple metrics in the metric explorer’s top bar, you need to type a comma, add a new metric, and press Enter - instead of selecting a metric from a list

### Enhancements | 61.1

- Disable transform jobs without deleting them
- Add segments to Metric Explorer filters
- Add “Totals” tab to Metrics explorer with, well, the total of the metric (without breakouts)
- Parameters in the body of JWT ([#47486](https://github.com/metabase/metabase/issues/47486))

<details>
<summary>More enhancements...</summary>

**Metrics**

- Show “No results” empty state in Metric Viewer ([#73705](https://github.com/metabase/metabase/issues/73705))
- Use Mini Picker and Entity Picker in Metrics Viewer ([#73137](https://github.com/metabase/metabase/issues/73137))
- Fix Metrics Viewer “No compatible dimensions” error ([#72731](https://github.com/metabase/metabase/issues/72731))
- Fix duplicated dimensions in Metrics Viewer tab picker and incorrect ‘Multiple dimensions’ label ([#72637](https://github.com/metabase/metabase/issues/72637))
- Dimension and chart interestiningness calculation functions ([#72630](https://github.com/metabase/metabase/issues/72630))
- allow metrics with numeric names ([#71870](https://github.com/metabase/metabase/issues/71870))
- GDGT-2089: Adjust viz settings sidebar styling ([#71472](https://github.com/metabase/metabase/issues/71472))

**Remote sync and serialization**

- Serdes fixes for python transforms ([#71735](https://github.com/metabase/metabase/issues/71735))
- Serdes file and folder human readable names ([#71583](https://github.com/metabase/metabase/issues/71583))
- Serdes skip default values ([#71544](https://github.com/metabase/metabase/issues/71544))
- Fix serdes breaking on IDs for db/table/fields for non-existent entities ([#72399](https://github.com/metabase/metabase/issues/72399))
- Fix git sync to remove stale YAML files from managed export directories ([#71739](https://github.com/metabase/metabase/issues/71739))
- Use partial settings update when switching branches during Remote Sync conflict ([#69874](https://github.com/metabase/metabase/issues/69874))

**Transforms**

- Show transform inspector as upsell when feature is not enabled ([#71341](https://github.com/metabase/metabase/issues/71341))
- Show tooltip on disabled databases when creating transforms ([#70987](https://github.com/metabase/metabase/issues/70987))

**AI**

- Add prompt caching for Anthropic models ([#72851](https://github.com/metabase/metabase/issues/72851))
- Upsells for AI analytics, controls, customization, and prompts sections ([#73515](https://github.com/metabase/metabase/issues/73515))
- Move mcp and agent api to their own settings page ([#73838](https://github.com/metabase/metabase/issues/73838))
- Add titles to tools in API to match Claude Connector requirements ([#73725](https://github.com/metabase/metabase/issues/73725))
- Misc AI search and querying tool improvements ([#73304](https://github.com/metabase/metabase/issues/73304))
- Add cursor deeplink button in admin UI for MCP setup ([#72890](https://github.com/metabase/metabase/issues/72890))
- Add create_question and create_dashboard MCP tools ([#72742](https://github.com/metabase/metabase/issues/72742))
- endpoint for exposing field values ([#73003](https://github.com/metabase/metabase/issues/73003))

**Administration**

- Implement current-user-table-privileges for Oracle and SQL Server to fix N+1 query ([#72043](https://github.com/metabase/metabase/issues/72043))

**Other**

- Use square and octagonal color harmonies in embedding themes ([#73535](https://github.com/metabase/metabase/issues/73535))
- Parameters in the body rather than on the body of the JWT ([#47486](https://github.com/metabase/metabase/issues/47486))

</details>

### Bug fixes | 61.1

**Administration**

- Remote sync document load fails revision event ([#72293](https://github.com/metabase/metabase/issues/72293))
- databases/schemas with all tables blocked showing as granular in database/schema view ([#73520](https://github.com/metabase/metabase/issues/73520))
- Snowflake tables with UUID columns fail to sync: “no Fields associated with it” ([#71595](https://github.com/metabase/metabase/issues/71595))
- Foreign key relationships sync does not work on sqlite ([#45788](https://github.com/metabase/metabase/issues/45788))

**Database**

- There was a field matching error when using the field filter of Metabase to query Athena’s data ([#47003](https://github.com/metabase/metabase/issues/47003))
- function floor(money) does not exist ([#32068](https://github.com/metabase/metabase/issues/32068))

**Embedding**

- Auth embed race prevents EE translation endpoint setup ([#73927](https://github.com/metabase/metabase/issues/73927))
- Embedding SDK auth status hook stays null after initial load and only updates after route changes ([#73608](https://github.com/metabase/metabase/issues/73608))
- Confusing Messaging when selecting “New Exploration” from Breadcrumbs in Modular Embed ([#72918](https://github.com/metabase/metabase/issues/72918))
- Modular Embedding - No Progress Indicator for PDF Exports ([#72771](https://github.com/metabase/metabase/issues/72771))
- Content translation endpoint is set wrong on Guest embeds on EE instances ([#71279](https://github.com/metabase/metabase/issues/71279))
- Linked drop-down filter does not work for static embedded views based on the “filter operator -> contains” ([#57028](https://github.com/metabase/metabase/issues/57028))
- SDK styles leak to the host app ([#72956](https://github.com/metabase/metabase/issues/72956))
- Modular Embedding - No Progress Indicator for PDF Exports ([#72771](https://github.com/metabase/metabase/issues/72771))
- Admins can’t browse shared collections in question picker ([#71936](https://github.com/metabase/metabase/issues/71936))

**Organization**

- /browse/databases/:id freezes for schema-less databases (Mongo/MariaDB), “Maximum update depth exceeded” ([#73928](https://github.com/metabase/metabase/issues/73928))
- Save document modal defaults to disabled Library ([#73538](https://github.com/metabase/metabase/issues/73538))
- Document loading state is not centered ([#73442](https://github.com/metabase/metabase/issues/73442))
- Recently created question not on the recents list until opened again ([#70014](https://github.com/metabase/metabase/issues/70014))
- Flicker when clicking on expanded collection in sidebar ([#73291](https://github.com/metabase/metabase/issues/73291))

**Querying**

- Metabase builds the wrong query on nested questions with JSON fields ([#73776](https://github.com/metabase/metabase/issues/73776))
- Bug: Invalid SQL syntax generated for SQL Server 2019 (TOP combined with OFFSET/FETCH) using MCP ([#73483](https://github.com/metabase/metabase/issues/73483))
- Between field filter widget sends null parameter value when empty, causing persistent run-button overlay ([#70311](https://github.com/metabase/metabase/issues/70311))
- `drill-thru/distribution` gets returned for aggregated query metric ([#34341](https://github.com/metabase/metabase/issues/34341))

**Reporting**

- When trying to edit a title of a Number card on the dashboard, the title is in “Conditional Colors” ([#73070](https://github.com/metabase/metabase/issues/73070))
- Can’t save a question living in a dashboard in the same collection the dashboard lives in ([#71047](https://github.com/metabase/metabase/issues/71047))
- Query Unexpectedly Re-Executes on Tab Navigation in Some Cases ([#70534](https://github.com/metabase/metabase/issues/70534))

**Other**

- Upgrade to 61 beta from 60 Fails ([#74047](https://github.com/metabase/metabase/issues/74047))
- “Sign with SSO” shown on login screen when Metabot in Slack is enabled([#73672](https://github.com/metabase/metabase/issues/73672))
- Dark mode flashes light mode when opening Data Studio ([#72487](https://github.com/metabase/metabase/issues/72487))
- “Have Metabot fix it” resets SQL variable configuration ([#68991](https://github.com/metabase/metabase/issues/68991))
- Dashboard subscription should still work if Slack channel is renamed ([#19496](https://github.com/metabase/metabase/issues/19496))
