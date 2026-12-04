# Metabase 65.3

Source: [Official changelog](https://www.metabase.com/changelog/65#metabase-653)

## Upgrading | 65.3

### Metabase Open Source | 65.3

- Docker image: [`metabase/metabase:v0.65.3.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.65.3.x/metabase.jar)

### Metabase Enterprise | 65.3

- Docker image: [`metabase/metabase-enterprise:v1.65.3.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.65.3.x/metabase.jar)

## Enhancements | 65.3

### Administration

- Adds the MB_SQL_PARSING_TIMEOUT_MS environment variable to configure the SQL parsing timeout (default 30000 ms). [#86085](https://github.com/metabase/metabase/pull/86085)
- Password reset now rejects the user’s current password and requires a new, different one. [#86023](https://github.com/metabase/metabase/pull/86023)
- Self-hosted and OSS instances send anonymous analytics to Metabase Track by default, still controlled by the anonymous tracking setting. [#84252](https://github.com/metabase/metabase/pull/84252)
- Impersonated native queries are now validated consistently, including join-source stages. Literal lists over 2,000 items are rejected with a message asking to shorten them. [#84202](https://github.com/metabase/metabase/pull/84202)
- Fixes several API issues: bulk table updates now accept collection and field order, and some errors return correct status codes instead of 500s. [#85311](https://github.com/metabase/metabase/pull/85311)

### Database

- Database connection details used to build JDBC URLs (host, port, db, catalog, account) are now validated, rejecting the characters ? & ; # in them. [#85741](https://github.com/metabase/metabase/pull/85741)
- Disables tokenless Snowflake workload identity federation (WIF) on Metabase Cloud so instances can’t access each other’s data. [#85631](https://github.com/metabase/metabase/pull/85631)

### Embedding

- Shows an upsell for Data Apps in the Data Studio for the open source edition. [#85821](https://github.com/metabase/metabase/pull/85821)

### AI

- Stricter validation of the MB_PGVECTOR_DB_URL setting rejects malformed URLs and no longer quotes rejected values in error messages. [#85900](https://github.com/metabase/metabase/pull/85900)
- Metabot’s read-only SQL check now refuses Snowflake function calls made through IDENTIFIER(…), while still allowing IDENTIFIER(‘t’) as a table or column name. [#85605](https://github.com/metabase/metabase/pull/85605)
- MCP search accepts source_card_id, source_card_name and source_unavailable in fields, and no longer returns the source card’s entity ID for metrics. [#85509](https://github.com/metabase/metabase/pull/85509)
- Renames the Metabot query execution toggle in the AI admin settings to clarify that it lets Metabot run queries and read results. [#85594](https://github.com/metabase/metabase/pull/85594)
- Metabot can run queries and read their results, on by default; admins can turn this off in Metabot settings. [#84568](https://github.com/metabase/metabase/pull/84568)

### Querying

- The native editor no longer auto-selects the first database when several are available, so you can choose one yourself. [#86171](https://github.com/metabase/metabase/pull/86171)

### Dashboards

- Dashboard cards get a new interface for card-level filters, including an updated date filter popover. [#85576](https://github.com/metabase/metabase/pull/85576)

### Visualizations

- Updates vite in the custom visualization project template to 8.1.6 to address security alerts. [#85837](https://github.com/metabase/metabase/pull/85837)

### UI polish

- Data apps in the Data Studio sidebar now show a Beta badge. [#85812](https://github.com/metabase/metabase/pull/85812)
- Improves Explorations page styling with better alignment, no background overlap on past research buttons, top-aligned textbox text, and a refined Research button shadow. [#85132](https://github.com/metabase/metabase/pull/85132)

### Other

- Data app generate endpoints reject invalid query and action definitions with a 400, and unsupported bulk implicit action kinds are removed. [#86020](https://github.com/metabase/metabase/pull/86020)

## Bug fixes | 65.3

### Administration

- MB_TRACING_ENABLED won’t work on 63.21.1 [#85691](https://github.com/metabase/metabase/issues/85691)
- Setting not respected: Notify admins of new users provisioned from SSO (MB_SEND_NEW_SSO_USER_ADMIN_EMAIL) - no emails sent if enabled [#85094](https://github.com/metabase/metabase/issues/85094)

### Database

- ClickHouse: read-only connections fail after the 0.64.4 patch (`Cannot modify 'max_execution_time' setting in readonly mode`) [#85850](https://github.com/metabase/metabase/issues/85850)
- Impersonation query validation adds 10–40s per query [#85833](https://github.com/metabase/metabase/issues/85833)

### Embedding

- Hide the React 18 warning in served data apps [#85678](https://github.com/metabase/metabase/pull/85678)

### AI

- Metabot stops with a blank response after `construct_notebook_query` rejects a reference to a grouped join’s column (`:lib/uuid` missing required key [#83294](https://github.com/metabase/metabase/issues/83294)
- AI Exploration is appearing under “New +” for users who don’t access to AI features [#85780](https://github.com/metabase/metabase/issues/85780)
- Metabot no longer offers SQL tools to users who can’t run native queries, such as sandboxed users with leftover native grants. [#85609](https://github.com/metabase/metabase/pull/85609)

### Other

- Remote sync doesn’t mark an existing Library as synced [#85723](https://github.com/metabase/metabase/issues/85723)
