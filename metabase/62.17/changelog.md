# Metabase 62.17

[Official changelog](https://www.metabase.com/changelog/62#metabase-6217)

## Upgrading | 62.17

### Metabase Open Source | 62.17

- Docker image: [`metabase/metabase:v0.62.17.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.62.17.x/metabase.jar)

### Metabase Enterprise | 62.17

- Docker image: [`metabase/metabase-enterprise:v1.62.17.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.62.17.x/metabase.jar)

## Release information | 62.17

This release is focused on hardening Metabase security. Many of these changes have already been included in minor releases that we published only as JAR and Docker images.

Some security measures required us to introduce breaking changes to Metabase.

**Breaking changes** include:

- We no longer support using Metabase API in undocumented ways, or in ways that aren’t strictly required by our frontend
  - One of the more notable API changes is that `/api/card/{card-id}/query/{export-format}` endpoint now requires a non-blank `id` for every parameter in `parameters` array. The parameter’s id can be taken from the card’s parameter array entry: GET /api/card/{card-id}` returns a parameters array where each entry has an id (a UUID), plus slug and target , so you can map your filter names to ids once and reuse them.
- Users now need “View” collection permissions to everything a question depends on, including models, metrics, and other questions, all the way down the dependency chain.
  - If any dependency in that chain is in a collection that the user lacks View access to, the card will now fail with a permissions error referencing an item they cannot access.
- Database secrets are no longer exported with serialization. Imports will still work.

## Bug fixes | 62.17

### Administration

- False Positive Notification for SC-2026-015 in v1.58 [#79404](https://github.com/metabase/metabase/issues/79404)

### Database

- SQL Server: “Today” (relative date) filter on a `datetimeoffset` column returns the wrong rows when the report timezone is not UTC [#78612](https://github.com/metabase/metabase/issues/78612)
- Add warehouse-allowed-hosts setting to control networks Metabase may connect to [#79181](https://github.com/metabase/metabase/pull/79181)
- Large-scale Databricks with multiple catalogs enabled: IN tuple comparison slows down field sync and takes ~3.5 minutes per schema [#79504](https://github.com/metabase/metabase/issues/79504)
- /browse/databases/:id freezes for schema-less databases (Mongo/MariaDB), “Maximum update depth exceeded” [#73928](https://github.com/metabase/metabase/issues/73928)
- BigQuery: queries over the 1 MB length limit surface a raw, technical DB error instead of a friendly one [#79019](https://github.com/metabase/metabase/issues/79019)

### Embedding

- Allow copying to clipboard in embedded apps [#80067](https://github.com/metabase/metabase/issues/80067)
- Embedding SDK: resizing a table column in a dashboard crashes the card — “Maximum update depth exceeded” (ResizeObserver → setState loop) [#78557](https://github.com/metabase/metabase/issues/78557)

### Operation

- v1.63 dependency-backfill task OOM-crashes large instances hourly [#79362](https://github.com/metabase/metabase/issues/79362)

### Querying

- Query timeouts result in opaque metabase error “query_processor.middleware.cache Error processing query: Assert failed: (some? %)” [#66655](https://github.com/metabase/metabase/issues/66655)
- Metrics don’t work for users in a Customer RCLS Permission Group [#76044](https://github.com/metabase/metabase/issues/76044)
- Fixed an issue where query caching stopped serving cached results after a card update. [#78689](https://github.com/metabase/metabase/pull/78689)
