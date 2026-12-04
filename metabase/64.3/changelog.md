# Metabase 64.3

[Official changelog](https://www.metabase.com/changelog/64#metabase-643)

## Upgrading | 64.3

### Metabase Open Source | 64.3

- Docker image: [`metabase/metabase:v0.64.3.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.64.3.x/metabase.jar)

### Metabase Enterprise | 64.3

- Docker image: [`metabase/metabase-enterprise:v1.64.3.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.64.3.x/metabase.jar)

## Enhancements | 64.3

### Administration

- Shows end-of-life banners on the Updates settings page and in the Security Center when your Metabase version is, or will soon be, unsupported. [#83276](https://github.com/metabase/metabase/pull/83276)
- MCP OAuth tokens can no longer access REST endpoints such as the agent read-resource endpoint; the MCP fields catalog uses the content read scope. [#84248](https://github.com/metabase/metabase/pull/84248)
- Serialization import no longer trusts an archive’s sample database flag and refuses to import SQLite databases on hosted instances. [#83791](https://github.com/metabase/metabase/pull/83791)

### Database

- SQLite database file paths are validated against the configured readable-paths setting when adding or testing a database. [#83497](https://github.com/metabase/metabase/pull/83497)

### Performance

- Pivot tables limit the number of breakout combinations to 4096, preventing excessive memory use from queries with many breakouts. [#83882](https://github.com/metabase/metabase/pull/83882)

### AI

- Metabot and MCP search now boost Library content, rank metrics, measures, segments and final-layer tables above models, and return measures and segments. [#82337](https://github.com/metabase/metabase/pull/82337)
- Claude Opus 4.1 is no longer offered in the Anthropic and OpenRouter AI model pickers. [#83949](https://github.com/metabase/metabase/pull/83949)

### Querying

- Query error responses no longer include internal exception data such as compiled SQL, and errors can log selected safe context. [#84585](https://github.com/metabase/metabase/pull/84585)

### Visualizations

- Honor line breaks when DB includes them in table view [#6178](https://github.com/metabase/metabase/issues/6178)

## Bug fixes | 64.3

### Administration

- API error responses no longer leak internal data, such as private card query definitions, when a request is denied. [#83774](https://github.com/metabase/metabase/pull/83774)
- The permissions API rejects granting native query access to groups that have sandboxes on the same database, and sandboxed users can no longer run native SQL. [#84315](https://github.com/metabase/metabase/pull/84315)
- Search no longer shows indexed-entity values from the router database to users routed to a destination database. [#82702](https://github.com/metabase/metabase/pull/82702)
- Cloud migration fails on orphaned login_history.session_id FK (fk_login_history_session_id) [#83914](https://github.com/metabase/metabase/pull/83914)
- OIDC with Entra ID cannot be set up due to AADSTS1002012 [#82685](https://github.com/metabase/metabase/issues/82685)
- Sandboxed and impersonated users are still detected as such when the premium token check fails, so they can’t see the full user directory or upload CSVs. [#83788](https://github.com/metabase/metabase/pull/83788)
- Query responses no longer include compiled SQL (native_form) for users without native query permissions. [#83807](https://github.com/metabase/metabase/pull/83807)
- Editing the saved question behind a data sandbox rewrites a group’s row-level security policy, letting a non-admin (including a sandboxed user) remove their own row filter [#84195](https://github.com/metabase/metabase/pull/84195)
- After uploading a CSV on a specific granted schema, permissions to upload CSVs are then lost [#70292](https://github.com/metabase/metabase/issues/70292)

### Performance

- Pivot table fails with “Don’t know how to create ISeq from: java.lang.Integer” when an aggregation contains if()/case() with a literal else value [#84452](https://github.com/metabase/metabase/issues/84452)

### AI

- Metabot stops with a blank response after `construct_notebook_query` rejects a reference to a grouped join’s column (`:lib/uuid` missing required key [#83294](https://github.com/metabase/metabase/issues/83294)
- Proposal: Mark write and email tools as destructive and open-world (SafetyCard review) [#84324](https://github.com/metabase/metabase/issues/84324)
- MCP v2: offer the whole scope surface on first consent now that optional scopes are opt-in [#83210](https://github.com/metabase/metabase/issues/83210)

### Querying

- Invalid query created with dashboard filter if custom column selected and some fields in base table unselected ([SQLITE_ERROR] SQL error or missing database (no such column: __mb_source.Column Name) [#83820](https://github.com/metabase/metabase/issues/83820)
- Summarized column gets autorenamed and causes empty cells in table view [#83416](https://github.com/metabase/metabase/issues/83416)
- Queries referencing columns marked “Do not include” (sensitive) are now rejected, so query builder users can’t read hidden columns via hand-written MBQL. [#83593](https://github.com/metabase/metabase/pull/83593)

### Dashboards

- Number card title is hidden on small cards since 64, with no way to keep it visible [#84334](https://github.com/metabase/metabase/issues/84334)
- Trend cards with multiple trends only show one trend on dashboards no matter how tall the card is [#84105](https://github.com/metabase/metabase/issues/84105)
- “Send Now” option for subscriptions older than v64 don’t work anymore [#84377](https://github.com/metabase/metabase/issues/84377)
- v64: Metric cards on a dashboard render as a one-row table when a dashboard filter is connected [#84409](https://github.com/metabase/metabase/issues/84409)

### Visualizations

- Importing a collection breaks active custom visualizations (serialization) [#83808](https://github.com/metabase/metabase/issues/83808)
