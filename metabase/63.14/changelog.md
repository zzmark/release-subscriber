# Metabase 63.14

[Official changelog](https://www.metabase.com/changelog/63#metabase-6314)

## Upgrading | 63.14

### Metabase Open Source | 63.14

- Docker image: [`metabase/metabase:v0.63.14.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.63.14.x/metabase.jar)

### Metabase Enterprise | 63.14

- Docker image: [`metabase/metabase-enterprise:v1.63.14.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.63.14.x/metabase.jar)

## Release information | 63.14

This release is focused on hardening Metabase security. Many of these changes have already been included in minor releases that we published only as JAR and Docker images.

Some security measures required us to introduce breaking changes to Metabase.

**Breaking changes** include:

- We no longer support using Metabase API in undocumented ways, or in ways that aren’t strictly required by our frontend
  - One of the more notable API changes is that `/api/card/{card-id}/query/{export-format}` endpoint now requires a non-blank `id` for every parameter in `parameters` array. The parameter’s id can be taken from the card’s parameter array entry: GET /api/card/{card-id}` returns a parameters array where each entry has an id (a UUID), plus slug and target , so you can map your filter names to ids once and reuse them.
- Users now need “View” collection permissions to everything a question depends on, including models, metrics, and other questions, all the way down the dependency chain.
  - If any dependency in that chain is in a collection that the user lacks View access to, the card will now fail with a permissions error referencing an item they cannot access.
- Database secrets are no longer exported with serialization. Imports will still work.

## Other enhancements | 63.14

### Administration

- Security advisory now displays affected version ranges clearly. [#78649](https://github.com/metabase/metabase/pull/78649)

### Database

- Add warehouse-allowed-hosts setting to control networks Metabase may connect to [#79181](https://github.com/metabase/metabase/pull/79181)
- Optimize metadata endpoint payload for schema-less databases [#73928](https://github.com/metabase/metabase/issues/73928)
- BigQuery: reject oversized queries client-side with a humanized error - #79020 [#79019](https://github.com/metabase/metabase/issues/79019)

### Embedding

- Allow copying to clipboard embedded apps [#80067](https://github.com/metabase/metabase/issues/80067)

### Organization

- Filter creator fields returned in card API [#79065](https://github.com/metabase/metabase/pull/79065)
- Improve performance of GET /api/collection [#79073](https://github.com/metabase/metabase/pull/79073)

### Querying

- Improving performance of field values [#79132](https://github.com/metabase/metabase/pull/79132)

### Reporting

- Dashboard new-question flow query builder now uses available screen space instead of appearing cramped. [#77270](https://github.com/metabase/metabase/pull/77270)

### Other

- Enable Kimi K3 and Deepseek V4 Flash 0731 via OpenRouter [#79207](https://github.com/metabase/metabase/pull/79207)
- Adds support for Mistral as a Metabot AI provider option. [#78521](https://github.com/metabase/metabase/pull/78521)
- Add Z.AI metabot provider [#78253](https://github.com/metabase/metabase/pull/78253)
- Add Mistral Medium 3.5 model to OpenRouter AI provider [#78644](https://github.com/metabase/metabase/pull/78644)
- Adds support for GLM-5.2 and DeepSeek V4 Pro AI models via OpenRouter. [#78253](https://github.com/metabase/metabase/pull/78253)

## Bug fixes | 63.14

### Administration

- False Positive Notification for SC-2026-015 in v1.58 [#79404](https://github.com/metabase/metabase/issues/79404)
- Metrics don’t work for users in a Customer RCLS Permission Group [#76044](https://github.com/metabase/metabase/issues/76044)

### Database

- Large-scale Databricks with multiple catalogs enabled: IN tuple comparison slows down field sync and takes ~3.5 minutes per schema [#79504](https://github.com/metabase/metabase/issues/79504)
- [Snowflake] Sync floods logs with “Failed to check if table is dynamic” stack traces for any schema whose name contains an underscore [#78541](https://github.com/metabase/metabase/issues/78541)

### Embedding

- Embedding SDK: resizing a table column in a dashboard crashes the card — “Maximum update depth exceeded” (ResizeObserver → setState loop) [#78557](https://github.com/metabase/metabase/issues/78557)
- SDK: saving with targetCollection=“tenant” silently targets “Our Analytics”. Tenant users can’t save at all. [#77709](https://github.com/metabase/metabase/issues/77709)
- Embedded editableDashboard loses back navigation after “Edit Question” [#76796](https://github.com/metabase/metabase/issues/76796)

### Querying

- SQL Server: “Today” (relative date) filter on a `datetimeoffset` column returns the wrong rows when the report timezone is not UTC [#78612](https://github.com/metabase/metabase/issues/78612)
- Query timeouts result in opaque metabase error “query_processor.middleware.cache Error processing query: Assert failed: (some? %)” [#66655](https://github.com/metabase/metabase/issues/66655)
- SQL queries with large IN/ARRAY literal lists could be incorrectly rewritten (e.g. null values altered) during query parsing. [#74284](https://github.com/metabase/metabase/issues/74284)
