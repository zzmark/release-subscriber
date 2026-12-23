# Metabase 66.1

[Official changelog](https://www.metabase.com/changelog/66#metabase-661)

## What’s in the release? | 66.1

Metabase v66 adds the Motherduck driver, embedded data apps, remote sync worktrees, improved Metabot capabilities, new authentication options, more visualization configurations (you can hide legends now!), and more!

- [Breaking changes](https://www.metabase.com/changelog/66#breaking-changes--661)
- [AI updates](https://www.metabase.com/changelog/66#ai-updates--661)
- [Embedded analytics updates](https://www.metabase.com/changelog/66#embedded-analytics-updates--661)
- [New features](https://www.metabase.com/changelog/66#new-features--661)
- [Notable UI changes](https://www.metabase.com/changelog/66#notable-ui-changes--661)
- [Enhancements](https://www.metabase.com/changelog/66#enhancements--661)
- [Bug fixes](https://www.metabase.com/changelog/66#bug-fixes--661)

## Upgrading | 66.1

### Metabase Open Source | 66.1

- Docker image: [`metabase/metabase:v0.66.1.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.66.1.x/metabase.jar)

### Metabase Enterprise | 66.1

- Docker image: [`metabase/metabase-enterprise:v1.66.1.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.66.1.x/metabase.jar)

## Breaking changes | 66.1

- **Embedding SDK no longer supports React 18** as of v66. Please upgrade your app to React 19.2+, or use Metabase LTS version 64.
- **Agent API is disabled and deprecated** in v66 and will be removed in v67.
  - In v66, admins can still temporarily reenable Agent API in Admin > AI settings. In v67, this will be removed.
  - Please use the [Metabase official MCP server](https://www.metabase.com/docs/latest/ai/mcp) instead.
- **Serialization and remote sync format changes**
  - no `created_at` and a few other instance-specific timestamps; `serdes/meta` now only has a model entry, not other properties; `visibility_type` is replaced by `data_layer`
  - if you use remote sync or serialization in your workflows, you will get a one-time diff.
- `collection_preview` parameter has been removed.
  - `POST /api/card/:id/query` no longer treats `collection_preview: true` as a request to strip a metric’s saved breakouts.
  - APIs for Cards, collection items, and dashboard items no longer return `collection_preview`.
  - Serialization exports no longer include `collection_preview`.
- GET /api/card/:id no longer supports the `legacy-mbql` option; requests with `legacy-mbql=true` still succeed but always return `dataset_query` in MBQL 5. Update API clients that expect the legacy `dataset_query` format. [#87751](https://github.com/metabase/metabase/pull/87751)
- Transforms and transform jobs return `can_run` instead of `can_execute` in `/api/transform` and `/api/transform-job` responses. Update API clients that read `can_execute`. [#89540](https://github.com/metabase/metabase/pull/89540)

## AI updates | 66.1

**Agent API has been disabled and deprecated**

- Use the MCP server instead

**Metabot can create and edit dashboards**. [#68960](https://github.com/metabase/metabase/issues/68960)

- Add, edit, move, remove charts, headers, and links. Changes are saved right away.
- Work with dashboard filters and tabs
- To get started, just ask Metabot to create a dashboard.

**Prompt caching for Metabot**

- Metabot now reuses its cache much more often. Before, Metabot wrote the full history to the cache at the start of each turn. Now it reads the history from the cache.
- This means cheaper and faster replies, most noticeably in long conversations
- Metabot writes less than half as many tokens to the cache, and the run costs about 15% less.
- On Amazon Bedrock, Metabot now caches the conversation history too.

**New providers and models**

- Generic OpenAI-compatible provider.
  - Metabot can use any server that speaks OpenAI’s Chat Completions API with tool calling, including Grok.
  - Go to **Admin > AI** and select “OpenAI-compatible API” as the provider.
- New models: Claude Haiku 5.5 with reasoning (Anthropic, Azure, Bedrock and Google), Gemini 3.8 Flash (Google and OpenRouter), and GLM-5.3-Flash (Z.AI and OpenRouter).

**Improved error handling for Metabot**

- When a step fails, Metabot tries something else instead of stopping with “Something went wrong”.
- This includes bad SQL, missing tables, failed searches etc.
- Clearer reporting for errors like missing aggregations, full context, provider outage, subscription errors etc.

More AI updates

Add a JSON download to the AI auditing conversation page [#87490](https://github.com/metabase/metabase/pull/87490)
Metabot in the SQL editor can find and reuse your SQL snippets, and understands snippet references in your queries. [#86016](https://github.com/metabase/metabase/pull/86016)
Lower Metabot’s query time limit to 90 seconds [#87828](https://github.com/metabase/metabase/pull/87828)
Curated-only Metabot now lists uncurated metrics built on curated content in collection items, recents, dashboards and filter connections. [#86664](https://github.com/metabase/metabase/pull/86664)
Metabot no longer misreads query result and glossary tables when values contain pipes or line breaks, and search index update counts include every batch. [#86873](https://github.com/metabase/metabase/pull/86873)
Metabot can now take up to 20 steps per turn, up from 15, so complex requests are less likely to stop early. [#86898](https://github.com/metabase/metabase/pull/86898)
Metabot sees the columns of the unsaved notebook question you’re viewing, including model, custom and joined columns, so it can use them without asking. [#86194](https://github.com/metabase/metabase/pull/86194)
Metabot no longer opens the SQL editor when it writes a SQL query only to read results for your question. [#86474](https://github.com/metabase/metabase/pull/86474)
Metabot keeps the user’s edited SQL when it edits a chart built from that query [#86519](https://github.com/metabase/metabase/pull/86519)
Metabot answers a question across two databases with one query per database [#86652](https://github.com/metabase/metabase/pull/86652)
Metabot no longer claims a query is saved when it isn’t, and links to its queries and charts now open correctly. [#86444](https://github.com/metabase/metabase/pull/86444)
Run the edited SQL when Metabot edits and runs a query in one step [#86281](https://github.com/metabase/metabase/pull/86281)
Metabot answers requests to analyze a table or single number from the query already on screen, without building a new query [#86279](https://github.com/metabase/metabase/pull/86279)
Metabot now tells you it can’t combine data from two databases in one query, instead of trying workarounds in notebook or SQL. [#86121](https://github.com/metabase/metabase/pull/86121)
Metabot can edit the SQL of a saved model open in the model editor, showing edits as a proposal to accept or reject. [#86120](https://github.com/metabase/metabase/pull/86120)
Metabot now handles text columns that hold numbers by suggesting the right cast or a case bucket, instead of falling back to SQL. [#86192](https://github.com/metabase/metabase/pull/86192)
Metabot in Documents can list databases and read their tables, so it can build SQL and model charts without an @-mentioned database. [#86118](https://github.com/metabase/metabase/pull/86118)
Metabot in Documents can now build SQL charts without an @-mentioned database by choosing a suitable database itself, instead of ending its turn. [#85899](https://github.com/metabase/metabase/pull/85899)
Stop Metabot writing SQL for the Internal Metabase Database [#86123](https://github.com/metabase/metabase/pull/86123)
Show failed Metabot tool calls as failed in Slack [#85130](https://github.com/metabase/metabase/pull/85130)
Metabot search keeps partial results when one query fails and explains empty or truncated results. [#85174](https://github.com/metabase/metabase/pull/85174)
MCP dashboard responses now show a parameter’s default [#85801](https://github.com/metabase/metabase/pull/85801)
Toggle for Metabot to read the data in tables and questions [#76601](https://github.com/metabase/metabase/issues/76601)
Pace Metabot reasoning only while the user can see it [#84969](https://github.com/metabase/metabase/issues/84969)
Metabot’s SQL tools return cleaner syntax errors, report multiple statements as their own error, and suggest rewriting in standard SQL when needed. [#85049](https://github.com/metabase/metabase/pull/85049)
Keep SQL and stack traces out of MCP errors [#85087](https://github.com/metabase/metabase/pull/85087)
Metabot converts whole-day date bounds into ranges in CountIf, SumIf and DistinctIf aggregations instead of rejecting them [#84853](https://github.com/metabase/metabase/pull/84853)
Metabot recovers from unknown query or chart IDs and unsupported chart types [#85091](https://github.com/metabase/metabase/pull/85091)
Metabot reports failed alert, dashboard subscription and Slack chart requests as errors with recovery guidance [#84857](https://github.com/metabase/metabase/pull/84857)
Metabot’s X-ray links for queries and metrics now open working dashboards, with permission checks on queries, and unsaved SQL queries are refused with a clear error. [#84868](https://github.com/metabase/metabase/pull/84868)
Drop the upstream LLM connection when a Metabot stream closes [#85023](https://github.com/metabase/metabase/pull/85023)
MCP  no longer reports app database failures as mistakes in the query, and no longer leak raw database error text. [#84904](https://github.com/metabase/metabase/pull/84904)
Show the right clause positions in MCP’s validation errors [#84962](https://github.com/metabase/metabase/pull/84962)
Stop pacing Metabot text while the browser tab is hidden [#84859](https://github.com/metabase/metabase/pull/84859)
Check source permissions before Metabot returns X-ray links [#84624](https://github.com/metabase/metabase/pull/84624)
Metabot can run any saved question or model you can read by its ID, instead of only the one you’re viewing. [#84582](https://github.com/metabase/metabase/pull/84582)
Metabot can build a notebook query to read a value without showing the user a chart. [#84477](https://github.com/metabase/metabase/pull/84477)
Stop Metabot’s queries when canceled or after timeout [#84360](https://github.com/metabase/metabase/pull/84360)
Metabot shows a “full” notice with a New chat button when a conversation overflows the model’s context window, instead of failing repeatedly. [#83989](https://github.com/metabase/metabase/pull/83989)
Stop the inline SQL prompt from rethrowing generation errors [#84395](https://github.com/metabase/metabase/pull/84395)
The inline SQL prompt shows a “Working on it…” indicator while Metabot generates SQL. [#84385](https://github.com/metabase/metabase/pull/84385)
Metabot runs the SQL it writes when a question can’t be built in the notebook [#83623](https://github.com/metabase/metabase/pull/83623)
Metabot can run queries it builds and read the results [#83413](https://github.com/metabase/metabase/pull/83413)
Let users disconnect their Slack accounts from Metabot in Slack [#83918](https://github.com/metabase/metabase/pull/83918)
Classic Copilot Studio agents can send structured queries to the MCP server and see numeric results. [#89381](https://github.com/metabase/metabase/pull/89381)

## Embedded analytics updates | 66.1

**React 19.2+ is now required**

- Metabase v66 does not support apps on React 18. Please upgrade your app to React 19.2+, or use Metabase LTS version 64.

**Embedded data apps** (Pro/Enterprise only)

- Data apps (new in v65) can now be embedded using modular embedding with SSO auth.
- New `DataApp` and `metabase-data-app` components, new option in the embedding wizard
- Tenant groups can be given permissions to the data app
- Use `initialPath` and `onPathChange` to keep your app’s URL in sync with navigation inside the data app.
- Go to **Embedding hub > New embed** and select **Data app**.

**Metrics and semantic layer in modular embedding data picker** (Pro/Enterprise only)

- Data picker in embedded questions now supports metrics, and can be restricted to semantic layer
- Use `entityTypes={["semantic-layer"]}` or add `metric` entity type.

**Allow public and guest access to router database** [#73899](https://github.com/metabase/metabase/issues/73899) [#76242](https://github.com/metabase/metabase/issues/76242) (Pro/Enterprise only)

- When using database routing, admins can now turn on “Allow anonymous access” on the main DB connection
- This will allow viewers of guest and public embeds, as well as public links, to see the data on the main router DB when DB routing is enabled. Previously, when DB routing is enabled, guest embeds would silently use the main DB and public links/embeds would fail.
- Go to **Admin > Database** and configure the DB routing connection.

**Controlled parameters for click behavior dashboards** [#78556](https://github.com/metabase/metabase/issues/78556) (Pro/Enterprise only)

- Modular embedding dashboard components can now control the filters of the dashboards and SQL questions that the user opens with a click behavior
- Use `navigatedEntityParameters` and `onNavigatedEntityParametersChange`

**More updates**

- Support browsing to dashboard tabs and dashcards by entity ID [#84851](https://github.com/metabase/metabase/pull/84851)
- Wait for the SDK login before rendering metabase-browser [#84866](https://github.com/metabase/metabase/pull/84866)
- Add a prop to configure the donor iframe URL for custom viz in the Embedding React SDK [#79703](https://github.com/metabase/metabase/issues/79703)

## New features | 66.1

**Motherduck driver**

- Connect Metabase to your cloud Motherduck instance.
- Note: not a general DuckDB driver. Requires a Motherduck instance.
- For now, Motherduck doesn’t support actions, data editing, or model persistence. CSV uploads and transforms are supported.
- Go to **Admin > Databases** and add a new connection.

**Dynamic goals and ranges** [#6514](https://github.com/metabase/metabase/issues/6514)

- Use a column from another question as a goal value or range value for gauge or number chart.
- Supported for goal-based alerts.
- To get started, create a chart, enable a goal line in chart’s **Display** settings, and click the **hexagon** icon in the “Goal value” field.

**More visualization settings**

- Configure chart legend position [#8437](https://github.com/metabase/metabase/issues/8437)
- Shade alternating rows in tables [#13385](https://github.com/metabase/metabase/issues/13385)
- Choose color and style for trend lines
- Additional tooltip metrics on row charts
- Duration formatting [#8875](https://github.com/metabase/metabase/issues/8875)

**New Summarize sidebar and pivot builder**

- New experience for **Summarize** functionality when viewing a chart
- Add formulas for custom summaries without opening the query builder
- Use AI to generate formulas
- Switch from classic summarize/group by builder to a row/column/values spreadsheet-like pivot builder
- To start, open a table and click **Summarize** at the top, and type ”=” for a formula or a prompt to use AI.

**Worktrees for git integration** (Pro/Enterprise)

- Adds git worktrees to Metabase.
- Now admins can develop content in different branches in a shared Metabase instance.
- Previously, selected branch was a global state for the entire instance. Multiple people can work on the same worktree.
- Go to **Data studio > Worktrees** to create and check out a worktree.

**Git-synced content is official** (Pro/Enterprise)

- Content synced from git now counts as official: it shows in the **Official collections** section of the sidebar, and search and Metabot treat it as curated.
- Once git integration is enabled, you won’t be able to make new collections official or verify items. If you already use Official collections or verification, Metabase keeps them working after you upgrade.
- Go to **Git integration > Advanced** and use the **Mark synced content as official** switch.

**Instance health checks** (Pro/Enterprise)

- Automatic checks for security best practices for self-hosted instances.
- Includes checks like supported version, 2FA, encryption etc.
- Metabase shows failing checks in **Admin > Security Center > Health checks**.

**More database features**

- Database routing on Oracle (Pro/Enterprise)
- Pivot tables on MongoDB (set `MB_USE_NATIVE_PIVOT_TABLES=true`) [#15008](https://github.com/metabase/metabase/issues/15008)

**More database auth options**

- Bigquery support for Application Default Credentials
- IAM authentication for AWS Redshift [#66466](https://github.com/metabase/metabase/issues/66466)
- HTTP-based WIF for Databricks
- File based WIF for AWS and Azure
- Databricks WIF with generic OIDC token (file)
- External OAuth for Snowflake

## Notable UI changes | 66.1

- We are continuing to update our UI components. You will notice new colors, new looks for buttons and toggles, updated icons, things of that nature.
- New “Summarize” sidebar in chart view
- Default legend position is now at the bottom (but also legend position is adjustable now)
- Trend lines are now solid by default instead of dashed (but also you can customize the style now)
- The “Style” dropdown (Normal, Percent, Scientific, Currency) is now a “Format” control whose buttons show sample values
- The main navigation sidebar stays open until you toggle it off
- The admin databases list is now a grid of cards
- Info panels use one scrolling column instead of tabs
- “Remote sync” has been renamed to “Git integration”. Its settings are renamed from `remote-sync-*` to `git-sync-*` (for example, `MB_GIT_SYNC_URL`); the old names still work.

## Enhancements | 66.1

- Collapse filters on dashboards [#50157](https://github.com/metabase/metabase/pull/50157)
- Interactive “Others” Group in Row Chart Visualizations [#57035](https://github.com/metabase/metabase/issues/57035)
- Updated row charts with new ticks, label colors, legend behavior, and tooltip metrics
- Data apps can load from an isolated origin
- Add support for percentile in data apps
- Unfold ClickHouse JSON columns into nested field columns
- Sync field descriptions for Postgres materialized views
- Include extended query remarks
- Sync table and column descriptions from BigQuery
- Compile query builder stages into CTEs instead of subqueries
- Built-in transform jobs with no transforms start inactive, and serialization import/export no longer changes whether a transform job is active.
- Support the `number` type on Starburst/Trino
- Show questions in usage analytics collection in search
- Glossary: search, sorting, and inline editing
- Branch protection for git sync in read-write mode
- Git sync from a folder on the server instead of a git repository

More enhancements...
Administration | 66.1

Whitelist allowed settings pages for Settings Managers [#83775](https://github.com/metabase/metabase/pull/83775)
Make permission sets properly intersect [#87860](https://github.com/metabase/metabase/pull/87860)
Settings changes made on one Metabase instance now reach other instances sharing the same app DB, instead of staying stale. [#87699](https://github.com/metabase/metabase/pull/87699)
Always show in-app banner to admins when unacknowledged security advisories exist [#86771](https://github.com/metabase/metabase/issues/86771)
MCP CORS client names now ignore case and spaces, accept “vscode” and “cursor” for “cursor-vscode”, and reject unknown values [#87632](https://github.com/metabase/metabase/pull/87632)
Comma-separated settings now trim spaces and drop blank entries, and saving a malformed or multi-line value returns a 400 error. [#87640](https://github.com/metabase/metabase/pull/87640)
Enforce read-only mode during cloud migration [#85447](https://github.com/metabase/metabase/pull/85447)
Remote sync settings show in a card with a “Pull changes now” button on read-only instances, and the app bar shows the branch name with Push/Pull menu. [#86705](https://github.com/metabase/metabase/pull/86705)
Show a note on a transform’s tags when no enabled job runs them, with a link to the Jobs page. [#85731](https://github.com/metabase/metabase/pull/85731)
Admins can no longer reset or change the password of users who sign in with SSO [#84940](https://github.com/metabase/metabase/pull/84940)
Hosted instances using custom SMTP server are now treated as email-configured, so subscriptions can send; the email test endpoint returns an error when email isn’t configured. [#84449](https://github.com/metabase/metabase/pull/84449)
Email addresses containing ?, # or % are now correctly encoded in mailto links in invite-accepted and password reset emails. [#84388](https://github.com/metabase/metabase/pull/84388)
New git sync setups default to read-only, with a warning when the first pull would overwrite existing content, and saving the settings no longer creates the Library [#90021](https://github.com/metabase/metabase/pull/90021)
Stop the setup guide from overwriting another group’s sandbox [#87999](https://github.com/metabase/metabase/pull/87999)
Allow non-admin groups to access the Security Center through application permissions [#88163](https://github.com/metabase/metabase/issues/88163)
Operator allowlist for connection parameters [#89449](https://github.com/metabase/metabase/pull/89449)
Implicit actions (row create, update, delete) each get their own audit hash and Query row instead of sharing one per database. [#89119](https://github.com/metabase/metabase/pull/89119)
Add group and tenant filters to data app log in Monitor [#88619](https://github.com/metabase/metabase/pull/88619)

Database | 66.1

Sync tables without nested fields together for drivers with nested fields [#88126](https://github.com/metabase/metabase/pull/88126)
ClickHouse primary keys are now synced correctly for tables declared with ORDER BY (id), including quoted names with commas and expression keys. [#87848](https://github.com/metabase/metabase/pull/87848)
Fixes a deadlock on Postgres when deleting a transform while a run of it is writing to the transform row. [#86736](https://github.com/metabase/metabase/pull/86736)
Writable Connection is available on Pro and Enterprise plans without the Advanced Transforms add-on [#88848](https://github.com/metabase/metabase/pull/88848)

Performance | 66.1

Bundled fonts load faster: each font is split into latin and non-latin chunks, so pages download only the glyph ranges they render. [#82875](https://github.com/metabase/metabase/pull/82875)
Semantic search is faster because the permission check loads only the card columns it needs. [#86985](https://github.com/metabase/metabase/pull/86985)
Deleting many cards runs far fewer database statements, because search no longer takes redundant snapshots for card revisions, reviews, or deletes by primary key. [#82640](https://github.com/metabase/metabase/pull/82640)
Optimize permission checks for Explorations summary updates [#85167](https://github.com/metabase/metabase/pull/85167)
Pivot tables use much less browser memory and open faster by computing cell click-through metadata only when a cell is clicked. [#83055](https://github.com/metabase/metabase/pull/83055)
Pivot cards with a TTL cache strategy now correctly use their cached results. [#84718](https://github.com/metabase/metabase/pull/84718)
Speeds up native questions that reference other questions by compiling each referenced card and looking up impersonation once per query run, and adds Prometheus metrics for app DB statements and results-cache activity. [#89026](https://github.com/metabase/metabase/pull/89026)

Embedding | 66.1

Hardens embedded parameter handling, query error responses for sandboxed users, remap metadata, login attribute validation, and static-viz SVG rendering. [#89420](https://github.com/metabase/metabase/pull/89420)
Support PDF export in data apps [#87651](https://github.com/metabase/metabase/issues/87651)

Querying | 66.1

Delete transforms when deleting transform folders [#86528](https://github.com/metabase/metabase/pull/86528)
Deleting a model card, model index, or database now removes its actions and indexed entities from search results. [#78289](https://github.com/metabase/metabase/pull/78289)
ClickHouse UUID column filters now reject non-canonical UUID values [#86493](https://github.com/metabase/metabase/pull/86493)

Dashboards | 66.1

Transient dashboard saves now check create permission, timeline and goal references for all new cards, including cards with a non-existent positive ID. [#88589](https://github.com/metabase/metabase/pull/88589)

Visualizations | 66.1

Allow currency labels before or after amounts with column overrides [#8903](https://github.com/metabase/metabase/issues/8903)
Preserve table width when reordering columns [#84673](https://github.com/metabase/metabase/pull/84673)
Custom viz formatValue ignores number options without a column [#84605](https://github.com/metabase/metabase/issues/84605)
Number and trend card titles use more of the available card width, long Number titles wrap to a second line on wider cards, and descriptions show in the title tooltip. [#88399](https://github.com/metabase/metabase/pull/88399)

Organization | 66.1

Search results for dashboards and cards now update their last editor and edit time right after series edits and no-change reverts. [#87619](https://github.com/metabase/metabase/pull/87619)
Search index stays current when editing a dashboard or card property that search doesn’t read, such as dashboard width, updating the last editor and update time. [#87484](https://github.com/metabase/metabase/pull/87484)
Deleted cards, dashboards, collections and other items are removed from search results right away instead of lingering until the hourly reindex. [#78288](https://github.com/metabase/metabase/pull/78288)
“Other users’ personal collections” shows sorted users in rows instead of columns [#83318](https://github.com/metabase/metabase/issues/83318)
Add MySQL support to app db-based search; enabled by default [#87270](https://github.com/metabase/metabase/pull/87270)
Make data apps discoverable in the side nav with an in-app guide for admins [#88908](https://github.com/metabase/metabase/pull/88908)

Subscriptions and alerts | 66.1

Refine subscription unsubscribe behavior [#88864](https://github.com/metabase/metabase/pull/88864)

Other | 66.1

Add Git-synced content counts to the daily anonymous stats ping. [#84572](https://github.com/metabase/metabase/pull/84572)
Show that the data app is not found or disabled when a data app is not live instead of showing access error [#87820](https://github.com/metabase/metabase/pull/87820)
Add response schemas to API endpoints with fixed responses [#86442](https://github.com/metabase/metabase/pull/86442)
Keep a Postgres transform test usable after a failed expectation [#86718](https://github.com/metabase/metabase/pull/86718)

## Bug fixes | 66.1

### Administration

- Custom mapping is reset while editing unrelated settings in column metadata [#43382](https://github.com/metabase/metabase/issues/43382)
- Deactivated users can open the password-reset form with a valid token [#77560](https://github.com/metabase/metabase/issues/77560)
- If Security Center fails to notify about an advisory, no errors are logged [#86895](https://github.com/metabase/metabase/issues/86895)
- Missing permission for deep folders in a folder tree moved from personal collection to a shared collection [#79136](https://github.com/metabase/metabase/issues/79136)
- Deselecting fields on GUI questions will bust questions for users with row level security [#66617](https://github.com/metabase/metabase/issues/66617)
- Admin People page never shows the Deactivated tab, so deactivated users can’t be reactivated from the UI [#85503](https://github.com/metabase/metabase/issues/85503)
- Schema/Database permissions show as granular after sync makes tables inactive when all schemas/tables are Can View [#83913](https://github.com/metabase/metabase/issues/83913)
- Users defined in config file are logged out on instance startup [#73591](https://github.com/metabase/metabase/issues/73591)
- Usage analytics on an H2 app database: “Active dashboard subscriptions” fails with column not found [#87232](https://github.com/metabase/metabase/issues/87232)
- Remote Sync — an untrusted TLS cert leaves remote sync half-initialized [#75476](https://github.com/metabase/metabase/issues/75476)
- Remote Sync: push preview shows “Root” as deleted when a sub-folder is deleted [#81707](https://github.com/metabase/metabase/issues/81707)
- Remote Sync: “Pull complete” dialog shows inconsistent info, may report all items as changed [#83521](https://github.com/metabase/metabase/issues/83521)
- Remote Sync: Read-only “Pull changes now” says the pull succeeded before it has finished [#83524](https://github.com/metabase/metabase/issues/83524)
- Serialization export archive is truncated even with Accept-Encoding: identity (streaming response output stream not closed on success) [#80085](https://github.com/metabase/metabase/issues/80085)
- Env var with alphanumeric segment gets mistranslated and shows as unset or reads wrong value [#83713](https://github.com/metabase/metabase/issues/83713)
- Frontend does not refresh RLS settings after saving changes, causing errors [#81819](https://github.com/metabase/metabase/issues/81819)
- settings can’t be saved (class java.time.OffsetDateTime cannot be cast to class java.time.chrono.ChronoLocalDateTime - MySQL) [#65043](https://github.com/metabase/metabase/issues/65043)
- Harden OIDC redirect validation and state-cookie decoding [#81129](https://github.com/metabase/metabase/pull/81129)
- OIDC user provisioning does not reactivate user accounts, fails with a customer-facing stacktrace [#79412](https://github.com/metabase/metabase/issues/79412)
- `settings` in configuration file is order and state-dependent, causing some valid configs to fail [#72813](https://github.com/metabase/metabase/issues/72813)
- user_joined_notification email has mailto pointing to admin where the new user’s email should be [#83948](https://github.com/metabase/metabase/issues/83948)
- Column order on Viz Settings is not Respected on Serialization Import (if DB doesn’t Exist in Target Instance) [#46084](https://github.com/metabase/metabase/issues/46084)
- Setting `enable-query-caching` cannot be set via UI anymore [#59037](https://github.com/metabase/metabase/issues/59037)
- Can’t enable remote sync for a collection that contained any documents [#84697](https://github.com/metabase/metabase/pull/84697)
- Fix action updates that repeat the id in the body [#89413](https://github.com/metabase/metabase/pull/89413)
- Cancelling a Cloud migration stops the scheduler and never restarts it [#84138](https://github.com/metabase/metabase/issues/84138)
- Table search in Admin > Table Metadata doesn’t find hidden tables [#87330](https://github.com/metabase/metabase/issues/87330)
- Non-actionable message about “extra columns” is logged when sandboxing SQL returns hidden columns [#85688](https://github.com/metabase/metabase/issues/85688)
- LDAP fails after v0.64.1 upgrade - metabase not honoring javaOpts for cacerts. Only accepts outdated JKS (PKCS12 fails) [#84819](https://github.com/metabase/metabase/issues/84819)
- “Most Viewed Content” dashboard in Usage Analytics does not include Documents [#72037](https://github.com/metabase/metabase/issues/72037)
- Add a map dialog shows the previous map’s preview and region properties [#86884](https://github.com/metabase/metabase/issues/86884)
- Table Metadata and Data Studio do not use the new table URLs [#84745](https://github.com/metabase/metabase/issues/84745)
- JWT / OIDC / SAML - Identity Provide URI setting accepts schemeless URIs, resulting in failed redirect [#76232](https://github.com/metabase/metabase/issues/76232)
- Group detail page crashes on Remove member if memberships haven’t loaded (EE) [#86997](https://github.com/metabase/metabase/issues/86997)
- Remote Sync: saving any setting on a Read-only instance reloads all content from git [#83523](https://github.com/metabase/metabase/issues/83523)
- Remote Sync import error tells users to “pass continue_on_error,” but Remote Sync has no way to do that [#84616](https://github.com/metabase/metabase/issues/84616)
- Remote sync duplicates the Library if two instances do initial pushes to separate branches [#66319](https://github.com/metabase/metabase/issues/66319)
- Sandboxing permissions dialog not showing fields that is set to “Do not include” [#26385](https://github.com/metabase/metabase/issues/26385)
- Bar chart of “Most active people on this dashboard” is rendered incorrectly [#83007](https://github.com/metabase/metabase/issues/83007)
- Usage analytics can show raw encrypted columns, which are not readable [#86520](https://github.com/metabase/metabase/issues/86520)
- Add a map modal jumps when selecting region properties [#86761](https://github.com/metabase/metabase/issues/86761)
- Security Center: misaligned button [#87097](https://github.com/metabase/metabase/issues/87097)
- Security Center: inactive users not filtered out in Notification settings [#87176](https://github.com/metabase/metabase/issues/87176)
- Worktrees: branch names git refuses or misreads are created and / or fail with misleading errors [#88958](https://github.com/metabase/metabase/issues/88958)
- Archiving a question blocked by remote sync dependency fails silently — no error shown to user [#73831](https://github.com/metabase/metabase/issues/73831)
- Disabling Remote Sync or clearing git URL or token leaves artifacts in remote_sync_objects table [#81729](https://github.com/metabase/metabase/issues/81729)
- Model and metric insights don’t work on Usage Analytics because it directs to Question overview that filters type=question [#53601](https://github.com/metabase/metabase/issues/53601)
- Clicking “Distribution” on Usage Analytics Query Log >> Running Time Seconds leads to error [#74168](https://github.com/metabase/metabase/issues/74168)
- Erroring questions fail with “Query Processor store is not initialized” for non-admin users with Monitoring permission [#86747](https://github.com/metabase/metabase/issues/86747)

### Database

- A transform run orphaned by a killed process blocks the transform for good when the scheduler is disabled [#87998](https://github.com/metabase/metabase/issues/87998)
- Clickhouse causes long startup [#52188](https://github.com/metabase/metabase/issues/52188)
- Unable to Connect to Oracle with SSL Keystore and Truststore - java.io.IOException: Invalid keystore format [#28129](https://github.com/metabase/metabase/issues/28129)
- Error when connecting SparkSQL to apache hive [#51843](https://github.com/metabase/metabase/issues/51843)
- SQLite: ISO week number custom expression fails with “Sqlite doesn’t support extract isoweek” [#87843](https://github.com/metabase/metabase/issues/87843)
- The task fingerprint-fields fail if table doesn’t exist or query failed [#61069](https://github.com/metabase/metabase/issues/61069)
- java.lang.IllegalArgumentException: No implementation of method: :->temporal of protocol: #‘metabase.sync.analyze.fingerprint.fingerprinters/ITemporalCoerceable found for class: java.lang.Boolean when fingerprinting mongodb [#45722](https://github.com/metabase/metabase/issues/45722)
- Losing a connection during sync causes an enormous amount of logs [#65357](https://github.com/metabase/metabase/issues/65357)
- Unable to scan for filter values for multiple Bigquery databases [#86111](https://github.com/metabase/metabase/issues/86111)
- Public links return no data when database routing is active [#73899](https://github.com/metabase/metabase/issues/73899)
- A failed ClickHouse connection is repeatedly retried and floods the logs [#85504](https://github.com/metabase/metabase/issues/85504)
- BigQuery: `datetimeAdd(…, n, "month")` on a TIMESTAMP column returns a UTC DATETIME — grouping by month fails and results shift months [#84494](https://github.com/metabase/metabase/issues/84494)
- Deleting a database without routers fails when database routing is enabled [#89906](https://github.com/metabase/metabase/issues/89906)
- Unable to create `ObjectId` field filter with MongoDB native query [#38288](https://github.com/metabase/metabase/issues/38288)
- “SELECT privileges confirmed” logs are too verbose and not useful [#74779](https://github.com/metabase/metabase/issues/74779)
- “Requesting a resilient connection, but we’re not in a resilient context” on permission checks for snowflake [#76902](https://github.com/metabase/metabase/issues/76902)
- Database privileges checks for SQL databases does not support wildcards [#38701](https://github.com/metabase/metabase/issues/38701)
- SparkSQL fetch partitioned table metadata field failed because of Duplicate entry ‘dt-797-0’ for key ‘metabase_field.idx_unique_field’ [#67965](https://github.com/metabase/metabase/issues/67965)
- Rotated Snowflake auth key is not propagated to other Metabase nodes [#71308](https://github.com/metabase/metabase/issues/71308)
- Sample database keeps coming back after being deleted [#84370](https://github.com/metabase/metabase/issues/84370)
- Incorrect json type narrowing in the presence of lists [#59381](https://github.com/metabase/metabase/issues/59381)
- Transform jobs UI is wrong about timezones [#87686](https://github.com/metabase/metabase/issues/87686)
- Transform job fails with Could not convert [#t ”…”] to class java.time.Instant! when the app DB is MySQL and the job pulls in an upstream transform [#89483](https://github.com/metabase/metabase/issues/89483)
- Use window function versions of cumulative aggregations for Spark SQL [#40991](https://github.com/metabase/metabase/issues/40991)
- After the `/sync_schema` API encountered a “Connection is closed” error, many tables in Metabase were subsequently marked as inactive. [#61709](https://github.com/metabase/metabase/issues/61709)
- Sync Fails for SingleStore (using MySQL Driver) [#68309](https://github.com/metabase/metabase/issues/68309)
- SET SEARCH_PATH Transaction Hangs in Idle State in Postgres [#42862](https://github.com/metabase/metabase/issues/42862)
- MB_DB_QUERY_TIMEOUT_MINUTES on MySQL doesn’t stop queries [#59070](https://github.com/metabase/metabase/issues/59070)
- Custom column values not visible after joining and aggregating in MongoDB [#60404](https://github.com/metabase/metabase/issues/60404)
- Cannot Edit DB Settings for Connection with updated Engine types in some cases [#68629](https://github.com/metabase/metabase/issues/68629)
- Cannot delete database while transforms exist [#71657](https://github.com/metabase/metabase/issues/71657)
- DependencyEntityCheck fails for jobs that use database routing [#73438](https://github.com/metabase/metabase/issues/73438)
- BigQuery sync OOM: get-nested-columns-for-tables materializes millions of COLUMN_FIELD_PATHS rows when dataset has tables with dynamic-key nested STRUCTs [#74413](https://github.com/metabase/metabase/issues/74413)
- Trino (Starburst) partition filter error shows generic error instead of actual error message [#74699](https://github.com/metabase/metabase/issues/74699)
- Unable to sync mysql database 26.7.0 [#83703](https://github.com/metabase/metabase/issues/83703)
- Using DateTime in JSON Mysql - Unfold feature [#58869](https://github.com/metabase/metabase/issues/58869)
- No error indication when there is an error deleting a DB connection [#69309](https://github.com/metabase/metabase/issues/69309)
- MotherDuck: “Create index” is available on transforms even though indexes aren’t supported, no explantion [#88592](https://github.com/metabase/metabase/issues/88592)

### Performance

- metabase_sql_parsing_context_disposals_expired_total defined but not incremented [#87247](https://github.com/metabase/metabase/issues/87247)
- Refresh cache keeps re-running questions that were removed from the dashboard [#82575](https://github.com/metabase/metabase/issues/82575)
- we are constantly refreshing the settings cache [#68036](https://github.com/metabase/metabase/issues/68036)
- question pegs metabase CPU for 10 hours even though MB_DB_QUERY_TIMEOUT_MINUTES is default 20 minutes [#80261](https://github.com/metabase/metabase/issues/80261)
- Field values query doesn’t cancel when tab is closed [#66342](https://github.com/metabase/metabase/issues/66342)

### Operation

- HEAD requests for hashed static assets get no-cache headers [#83307](https://github.com/metabase/metabase/issues/83307)
- “Updated X entities of type Y” log is too verbose and not useful [#74767](https://github.com/metabase/metabase/issues/74767)
- Serialization with custom background image fails for large images with Error during serialization: The incoming YAML document exceeds the limit [#61165](https://github.com/metabase/metabase/issues/61165)
- Exporting files with spaces on Windows machines will break the export [#38319](https://github.com/metabase/metabase/issues/38319)
- .git in .dockerignore - Build an EE Metabase Uberjar in a containerized environment fails with fatal: not a git repository (or any of the parent directories): .git [#83153](https://github.com/metabase/metabase/issues/83153)
- Serialization export produces unusable archive with Accept-Encoding: gzip [#75165](https://github.com/metabase/metabase/issues/75165)
- Metabase fails to boot if any database defined via config file is unavailable [#79399](https://github.com/metabase/metabase/issues/79399)
- Serialization export with a collection parameter will use IN clauses with parameters leading to errors [#62033](https://github.com/metabase/metabase/issues/62033)
- Do not offer Revert to previous versions if structure is not supported [#16583](https://github.com/metabase/metabase/issues/16583)
- Errors about logins in customer instance [#74272](https://github.com/metabase/metabase/issues/74272)

### Embedding

- SDK bootstrap auth fires GET /auth/sso even when isGuest: true [#82687](https://github.com/metabase/metabase/issues/82687)
- Embedding a data app from data studio opens the wizard on the get code step [#87329](https://github.com/metabase/metabase/pull/87329)
- Staged data picker’s Models and Saved Questions back links should be reachable from the keyboard [#86375](https://github.com/metabase/metabase/issues/86375)
- Staged embedding data picker should open the Models list on “Our analytics”, not on whichever collection loads first [#85714](https://github.com/metabase/metabase/issues/85714)
- Staged data picker’s back links should be reachable from the keyboard [#86064](https://github.com/metabase/metabase/issues/86064)
- Missing AbortSignal.throwIfAborted blocks public reports on constrained manufacturing terminals [#84832](https://github.com/metabase/metabase/issues/84832)
- Theme preview enables modular embedding without showing usage terms [#83956](https://github.com/metabase/metabase/issues/83956)
- SDK and modular embedding show “status: 402” instead of the backend’s “embedding disabled” message when `jwtProviderUri` is set [#83434](https://github.com/metabase/metabase/issues/83434)
- Embedded analytics JS throws and skips usage analytics when embeds unmount within 1s [#86996](https://github.com/metabase/metabase/issues/86996)
- downloads for native queries don’t work in public/embed links when in dev mode on ee [#79779](https://github.com/metabase/metabase/issues/79779)

### AI

- Metabot message-count usage limit counts every LLM call, not user messages [#85340](https://github.com/metabase/metabase/issues/85340)
- MCP: tool descriptions reference tools that were stripped from the same tools/list response [#82383](https://github.com/metabase/metabase/issues/82383)
- Opening /metabot/new without a prompt (or without Metabot set up) crashes the top bar [#87252](https://github.com/metabase/metabase/issues/87252)
- Metabot message action buttons are invisible when focused [#85985](https://github.com/metabase/metabase/issues/85985)
- MCP dashboard reads show the name and field ids of an unreadable series card [#86866](https://github.com/metabase/metabase/pull/86866)
- Metabot `read_resource` fails with a bare “Not found” when the agent references a database by name — no corrective hint or name resolution, so the agent burns tool calls [#77040](https://github.com/metabase/metabase/issues/77040)
- Metabot fails with “Sorry, I ran into an error” when you ask from a question page [#85724](https://github.com/metabase/metabase/pull/85724)
- Metabot creates incorrect custom expression when updating filters [#73687](https://github.com/metabase/metabase/issues/73687)
- Semantic search: items with long descriptions fail to index (“index row size exceeds btree maximum”) and are retried forever [#86784](https://github.com/metabase/metabase/issues/86784)
- Show sad Metabot illustration when illustrations are disabled [#82759](https://github.com/metabase/metabase/issues/82759)
- Microsoft Azure AI provider uses undocumented Bearer auth fallback behavior [#84968](https://github.com/metabase/metabase/issues/84968)
- Metabot (AI exploration) breaks if there was an error / timeout when generating a message [#78450](https://github.com/metabase/metabase/issues/78450)
- Metabot references “Metabase” and docs even if whitelabeled or `show-metabase-links` is disabled [#84005](https://github.com/metabase/metabase/issues/84005)
- Metabot recent conversations dropdown: scrollbars inset and unwanted horizontal scroll [#87088](https://github.com/metabase/metabase/issues/87088)
- Metabot can be used to open the SQL editor for users without native question permissions [#80290](https://github.com/metabase/metabase/issues/80290)
- Oauth Silently Fails with Slack Connect if Slack Email Matches Inactive Metabase User [#76574](https://github.com/metabase/metabase/issues/76574)
- Generated query in AI usage auditing is broken [#76815](https://github.com/metabase/metabase/issues/76815)

### Querying

- Incorrect cumulative counts when aggregating by a custom date column [#62047](https://github.com/metabase/metabase/issues/62047)
- Query builder transform: preview cannot be rerun, and the ”⌘ + return” hint does nothing [#83979](https://github.com/metabase/metabase/issues/83979)
- Join data picker search hides all models and saved questions on the in-place search engine [#82060](https://github.com/metabase/metabase/issues/82060)
- Native SQL query with SELECT * on a table where a DOUBLE column has semantic type Percentage → click Explore Results → column renders as Currency [#78368](https://github.com/metabase/metabase/issues/78368)
- Cannot reference custom column that is called the same as source column in a custom expression [#39677](https://github.com/metabase/metabase/issues/39677)
- Fix invalid queries when a later stage references an implicit join hidden by a previous summarization stage [#89432](https://github.com/metabase/metabase/pull/89432)
- Metric with a filter and a count of a column counts null values when another query references it [#88988](https://github.com/metabase/metabase/issues/88988)
- Data analysts cannot create/edit/delete Segments or Measures [#86086](https://github.com/metabase/metabase/issues/86086)
- Can’t exit custom expression editor in filter if using a segment in expression [#71317](https://github.com/metabase/metabase/issues/71317)
- Replacing a model with a table produces invalid SQL when the model is a CTE body [#85527](https://github.com/metabase/metabase/issues/85527)
- Changing DB on SQL Model with Persistence Enabled does not update db_id for Model Persistence [#57348](https://github.com/metabase/metabase/issues/57348)
- Zoom-in on a binned bar fails with when a range filter on the binned column sits inside an OR [#85716](https://github.com/metabase/metabase/issues/85716)
- Model persistence does not work when the model is not the initial data source [#60505](https://github.com/metabase/metabase/issues/60505)
- “View details” on an FK cell throws uncaught error when the query has a compound (OR) filter [#85717](https://github.com/metabase/metabase/issues/85717)
- GET /api/card/:id/query_metadata 500s for a metric card with a native-only query [#82218](https://github.com/metabase/metabase/issues/82218)
- Cryptic error when join condition references a column that was renamed/removed in the source card [#78854](https://github.com/metabase/metabase/issues/78854)
- ClickHouse previous-month filter uses UTC boundaries despite Pacific session timezone [#87823](https://github.com/metabase/metabase/issues/87823)
- Markdown handling in snippet description is broken [#84143](https://github.com/metabase/metabase/issues/84143)
- Native editor expand/collapse toggle isn’t keyboard accessible and has no accessible name [#87208](https://github.com/metabase/metabase/issues/87208)
- `check-replace-source` fails with `missing-foreign-key` for model FK columns that have no target [#85529](https://github.com/metabase/metabase/issues/85529)
- Fix detection of columns from implicit joins when an earlier stage uses the same foreign key as an explicit join. [#89771](https://github.com/metabase/metabase/pull/89771)
- Can’t update a model’s settings if it has an error [#69928](https://github.com/metabase/metabase/issues/69928)
- XLSX download fails when a cell is longer than Excel’s 32,767-character limit [#80572](https://github.com/metabase/metabase/issues/80572)
- Run selection in SQL Editor context menu runs full query in some contexts [#85379](https://github.com/metabase/metabase/issues/85379)
- SQL Editor: Ctrl/Cmd+Enter does not cancel query consistently [#85710](https://github.com/metabase/metabase/issues/85710)
- Break out by… on a chart of a two-stage question writes a duplicate, unresolvable filter [#85718](https://github.com/metabase/metabase/issues/85718)
- Changing an existing join’s table to a saved question adds the new join’s alias [#86663](https://github.com/metabase/metabase/issues/86663)
- QP confuses column for table name on very large table names with offset [#64809](https://github.com/metabase/metabase/issues/64809)
- Not found when trying to select a table in a different schema when the original schema is inactive [#67491](https://github.com/metabase/metabase/issues/67491)
- Copy-pasting ad-hoc question URLs does not work [#83090](https://github.com/metabase/metabase/issues/83090)
- Re-editing a question saved while its query was still running opens the old version and saving again silently reverts the older change [#84490](https://github.com/metabase/metabase/issues/84490)
- Native SQL query fails if there is a comment line with no text and a field filter [#87105](https://github.com/metabase/metabase/issues/87105)
- Editing or removing dependent custom columns fails when a subset of fields is selected [#88598](https://github.com/metabase/metabase/issues/88598)
- Invalid XRay Generated if Join Column in Underlying Models is not also Selected [#46337](https://github.com/metabase/metabase/issues/46337)
- Formatted CSV outputs datetime as just time of day for some semantic types [#58361](https://github.com/metabase/metabase/issues/58361)
- Segments are not applied when first opened in the query builder [#67937](https://github.com/metabase/metabase/issues/67937)
- Dates written in (formatted) Excel extracts are incorrect [#70417](https://github.com/metabase/metabase/issues/70417)
- Mislaged headers in Xray -> Compare to Rest Dashboards [#70815](https://github.com/metabase/metabase/issues/70815)
- Custom expression operator takes optional argument as required [#72020](https://github.com/metabase/metabase/issues/72020)
- HighlightExpression renders unescaped HTML in expression text [#74389](https://github.com/metabase/metabase/issues/74389)
- Metric gets ghost-updated on view [#76969](https://github.com/metabase/metabase/issues/76969)
- Model viz settings not saved upon creation [#76998](https://github.com/metabase/metabase/issues/76998)
- Internal “pivot-grouping” table shown in UI [#79651](https://github.com/metabase/metabase/issues/79651)
- Legacy queries posted to `/api/dataset` lose some date filters [#85072](https://github.com/metabase/metabase/issues/85072)
- `notIn` function suggestion not shown when typing `not` [#85693](https://github.com/metabase/metabase/issues/85693)

### Dashboards

- Entity ID card in the dashboard info sidebar can’t be expanded with the keyboard [#85240](https://github.com/metabase/metabase/issues/85240)
- A question saved in a dashboard is moved to the trash when it’s only used as a visualizer layer [#84708](https://github.com/metabase/metabase/issues/84708)
- Undoing a tab deletion revives cards that were removed from the tab before it was deleted [#84302](https://github.com/metabase/metabase/issues/84302)
- Data Apps broken on firefox [#87566](https://github.com/metabase/metabase/issues/87566)
- Card-level filters are drawn on top of the value on Number cards since 64, and get clipped on narrow cards [#84521](https://github.com/metabase/metabase/issues/84521)
- Inline dashboard filters are not cleaned up when a tab is deleted [#78567](https://github.com/metabase/metabase/issues/78567)
- Enter does not submit custom click behavior URL form [#84843](https://github.com/metabase/metabase/issues/84843)
- Card parameter values endpoint returns has_more_values=false at the 1000-value cap, preventing server-side filter search [#76143](https://github.com/metabase/metabase/issues/76143)
- Changing the operator of a dashboard filter clears the selected field (native questions) [#86918](https://github.com/metabase/metabase/issues/86918)
- Dashboard “Export as PDF” doesn’t split a long table when it’s the last card on the dashboard [#83085](https://github.com/metabase/metabase/issues/83085)
- Remote Sync delete of content used as filter for dashboard not cleaned up in Dashboard when deleted (dashboard save failed) [#83382](https://github.com/metabase/metabase/issues/83382)
- PDF exports and subscriptions - blank dashcard title is rendered as saved question’s name [#82069](https://github.com/metabase/metabase/issues/82069)
- Links in dashcard dropdown are not HTML anchors [#84841](https://github.com/metabase/metabase/issues/84841)
- FieldValuesWidget clears value list when search input is emptied [#78096](https://github.com/metabase/metabase/issues/78096)
- Dashboard memory leak when using auto-refresh [#82660](https://github.com/metabase/metabase/issues/82660)
- Dashboard URL click behavior ignored on Detail (object) dashcards since v0.63.19.2 [#84760](https://github.com/metabase/metabase/issues/84760)
- Can’t tab to the “Visualize another way” button in the dashboard’s add-chart sidebar [#86780](https://github.com/metabase/metabase/issues/86780)
- Dashboard PDF export truncates table cell values with “…” even when they’re fully visible on screen [#87049](https://github.com/metabase/metabase/issues/87049)
- Missing columns when download data from dashboard (when columns have null values) [#52041](https://github.com/metabase/metabase/issues/52041)
- Removing a dashboard filter leaves the click behavior mapping referencing it behind [#84278](https://github.com/metabase/metabase/issues/84278)
- Changing filter from “is” to “contains” changes it from dropdown to input box [#84852](https://github.com/metabase/metabase/issues/84852)
- Dashboard filter list contains the drag-and-drop status message [#88154](https://github.com/metabase/metabase/issues/88154)
- Duplicating a tab fails after removing a card with an inline filter from it [#88616](https://github.com/metabase/metabase/issues/88616)

### Documents

- Documents: Chart drag&drop requires two undo operations [#87610](https://github.com/metabase/metabase/issues/87610)
- Documents SQL modal: cancelling a query shows “Query execution failed” [#85686](https://github.com/metabase/metabase/issues/85686)
- Documents: Charts can be collapsed into a broken state with Delete key [#87615](https://github.com/metabase/metabase/issues/87615)
- Documents: No select menu within code blocks [#87628](https://github.com/metabase/metabase/issues/87628)
- Documents: Images not width-constrained in the public view [#87635](https://github.com/metabase/metabase/issues/87635)

### Visualizations

- Model List view: tag icon fills the whole ID and foreign key pill [#87230](https://github.com/metabase/metabase/issues/87230)
- Gauge range with min greater than max shows a reversed range in the interactive chart [#86182](https://github.com/metabase/metabase/issues/86182)
- Timeseries x-axis skips daily labels unevenly (e.g. 27, 29, 31, 1, 2, 3, 5, 7, 9) even when there is room [#86750](https://github.com/metabase/metabase/issues/86750)
- Weird behaviour when creating Events due to non-UTC timezone [#24701](https://github.com/metabase/metabase/issues/24701)
- App crashes when opening visualizer for a dashcard that can’t be rendered [#83540](https://github.com/metabase/metabase/issues/83540)
- Custom viz template icon uses stroke=“black” [#85024](https://github.com/metabase/metabase/issues/85024)
- Unexpected nulls when auto binning numeric fields with remapped values [#58930](https://github.com/metabase/metabase/issues/58930)
- Cumulative Sum does not work in pivot tables with non-date aggregations [#52483](https://github.com/metabase/metabase/issues/52483)
- Editing a dashcard with “Visualize another way” removes its click behavior [#84706](https://github.com/metabase/metabase/issues/84706)
- Visualize another way showing grand total if use pivot table [#59656](https://github.com/metabase/metabase/issues/59656)
- Number card cuts date-time values off with ”…”, hiding the time, since v64 [#86266](https://github.com/metabase/metabase/issues/86266)
- Verified cards are not marked as such in the visualizer [#83403](https://github.com/metabase/metabase/issues/83403)
- Custom viz host does not always reject `column` or `column_settings` viz settings at runtime [#84848](https://github.com/metabase/metabase/issues/84848)
- Static funnel chart incorrectly filters out null dimension values [#45261](https://github.com/metabase/metabase/issues/45261)
- Honor line breaks when DB includes them in tooltips [#69157](https://github.com/metabase/metabase/issues/69157)
- CLS when toggling data in visualizer [#84840](https://github.com/metabase/metabase/issues/84840)
- Custom visualizations don’t shrink in height when the window gets smaller [#85538](https://github.com/metabase/metabase/issues/85538)
- Formatting not carrying over when switching to column header of old pivoted table [#13458](https://github.com/metabase/metabase/issues/13458)
- Non-ASCII characters are shown in bold [#22620](https://github.com/metabase/metabase/issues/22620)
- Grid map grid shifted on png export [#36648](https://github.com/metabase/metabase/issues/36648)
- Object details not loading [#51393](https://github.com/metabase/metabase/issues/51393)
- Easy to Accidentally Remove Axis Selection in Native Editor [#64475](https://github.com/metabase/metabase/issues/64475)
- Pivot viz - filtering out a previously-collapsed row group causes no records to appear at all [#68247](https://github.com/metabase/metabase/issues/68247)
- Stale columnValuesMapping causes opaque ‘Invalid query: query cannot be empty’ error [#69310](https://github.com/metabase/metabase/issues/69310)
- Be more defensive looking for settings in viz settings or we might break the viz [#69790](https://github.com/metabase/metabase/issues/69790)
- URL format changed by metabase when rendering field value as link [#77352](https://github.com/metabase/metabase/issues/77352)
- Null values in a pivot table can’t be highlighted using the ’ When Cell is Null’ custom formatting condition [#41708](https://github.com/metabase/metabase/issues/41708)
- Metrics visibility is reset after changing group field for aggregated metrics [#42540](https://github.com/metabase/metabase/issues/42540)
- Timeseries x-axis ignores convertTimezone, so axis labels disagree with tooltip and table [#86946](https://github.com/metabase/metabase/issues/86946)
- Table view: Custom link not honored on a PK column’s cells [#87195](https://github.com/metabase/metabase/issues/87195)
- Chart tooltips lose their colour dots when a series/slice uses a gray accent colour (marker CSS class built from a non-hex colour) [#87621](https://github.com/metabase/metabase/issues/87621)

### Organization

- Learn about my data is super slow on big databases [#40476](https://github.com/metabase/metabase/issues/40476)
- Pinned items in remote-synced collections do not persist after push/pull [#76825](https://github.com/metabase/metabase/issues/76825)
- Target collection overridden with a recently used dashboard [#51851](https://github.com/metabase/metabase/issues/51851)
- Data action move picker shows collections from other namespaces [#86193](https://github.com/metabase/metabase/issues/86193)
- Trash banner on a question is missing Restore and Delete permanently until the page is refreshed [#86249](https://github.com/metabase/metabase/issues/86249)
- Moving a question fails silently when the card update request errors [#84634](https://github.com/metabase/metabase/issues/84634)
- Long collection names without spaces push the collection header buttons off screen [#86195](https://github.com/metabase/metabase/issues/86195)
- Database path getting lost when accessing Question/Table from URL [#47715](https://github.com/metabase/metabase/issues/47715)
- The search results obtained through the search bar are different from the actual results [#59086](https://github.com/metabase/metabase/issues/59086)
- Links to `collection/:id/permissions` should not show modal for read-only users [#15354](https://github.com/metabase/metabase/issues/15354)
- Segments are not shown in search when filtering by creator [#37188](https://github.com/metabase/metabase/issues/37188)
- Collections that are children of collections that you don’t have access to show up in all ancestors when looking at collection items [#50598](https://github.com/metabase/metabase/issues/50598)
- Deleted published tables not removed from the Library [#71195](https://github.com/metabase/metabase/issues/71195)
- Examples content based on the sample database shows “undefined modified this” in revision history [#77942](https://github.com/metabase/metabase/issues/77942)
- Previous collection’s items stay visible after switching collections until the new items load [#85954](https://github.com/metabase/metabase/issues/85954)

### Subscriptions and alerts

- Unsubscribe/Manage your subscriptions links should not be included in emails from an unsaved alert [#83951](https://github.com/metabase/metabase/issues/83951)
- Notifications emails not showing inline images properly in some email clients [#56844](https://github.com/metabase/metabase/issues/56844)
- Subscription attachment filenames contain `:` (timestamp and UTC offset), breaking files on macOS and Windows [#86265](https://github.com/metabase/metabase/issues/86265)
- A dashboard subscription with several channels shows Success in Monitor › Runs when a later channel fails [#84656](https://github.com/metabase/metabase/pull/84656)
- Alert “Send now” gives no feedback when the send succeeds [#84431](https://github.com/metabase/metabase/issues/84431)
- Existing subscriptions stop sending to everyone if one recipient’s domain is removed from approved domains [#86858](https://github.com/metabase/metabase/issues/86858)
- notifications realize entire postgres resultset into memory [#74447](https://github.com/metabase/metabase/issues/74447)
- Dashboards: Subscriptions menu visible to users not permissioned to see it [#87692](https://github.com/metabase/metabase/issues/87692)
- Dashboard subscription: “reset to default” icon on a cleared filter does nothing [#84727](https://github.com/metabase/metabase/issues/84727)
- Slack channel not listed in alert dropdown, despite bot being in channel and API access confirmed [#58449](https://github.com/metabase/metabase/issues/58449)
- Subscriptions and alerts - temp files are deleted only on JVM exit, exhausting disk on long-running containers [#77153](https://github.com/metabase/metabase/issues/77153)
- Subscription output differs for trend chart with “Day of week” breakout [#55725](https://github.com/metabase/metabase/issues/55725)
- 56.4: Slack Question Preview is now center aligned instead of Left Aligned [#63392](https://github.com/metabase/metabase/issues/63392)
- static viz blows up when sending self joined table [#64480](https://github.com/metabase/metabase/issues/64480)
- Dash sub in a bad state after upgrade - does not send [#67572](https://github.com/metabase/metabase/issues/67572)
- Static viz: gauge charts fail to render in dashboard subscriptions — Unable to parse color from string: color-mix(…) [#77566](https://github.com/metabase/metabase/issues/77566)
- Dashboard subscription always renders empty tab headings [#57098](https://github.com/metabase/metabase/issues/57098)
- Funnels built in the visualizer are broken in subscriptions [#76922](https://github.com/metabase/metabase/issues/76922)
- Cyrillic/russian text values in PDF exported file of dashboard (email subscriptions) are incorrect [#78350](https://github.com/metabase/metabase/issues/78350)
- Dashboard subscription attachment picker shows question names instead of dashboard card titles [#85996](https://github.com/metabase/metabase/issues/85996)

More bug fixes...
UI polish

Cmd+click on New -> Question closes the sidebar [#88103](https://github.com/metabase/metabase/issues/88103)
Inconsistent MappedFieldPicker styling [#74404](https://github.com/metabase/metabase/issues/74404)
Redundant separator in notebook data picker [#76995](https://github.com/metabase/metabase/issues/76995)
Custom expression popover is always vertically scrollable [#83212](https://github.com/metabase/metabase/issues/83212)
UI Bug - Scheduling Caching on a question - Day picker has its arrow cut off [#84325](https://github.com/metabase/metabase/issues/84325)
Filter buttons on map have wrong hover state [#84723](https://github.com/metabase/metabase/issues/84723)
2 vertical scrollbars on model settings page [#76997](https://github.com/metabase/metabase/issues/76997)
Column picker items have no horizontal padding on the right [#83209](https://github.com/metabase/metabase/issues/83209)
Query stage preview is always vertically scrollable [#83327](https://github.com/metabase/metabase/issues/83327)
Input outline cut off in the corners of a dashcard [#84842](https://github.com/metabase/metabase/issues/84842)
Query builder back button tooltip is mispositioned and doesn’t show on hover [#85002](https://github.com/metabase/metabase/issues/85002)
[Audit V2] bookmarking Metabase analytics has a different icon [#36273](https://github.com/metabase/metabase/issues/36273)
Unable to x out days left in your trial warning [#79322](https://github.com/metabase/metabase/issues/79322)

Other

Some field X-rays do not work [#78686](https://github.com/metabase/metabase/issues/78686)
Default Lato font does not have some special latin characters [#63381](https://github.com/metabase/metabase/issues/63381)
When viewer’s language matches instance language built-in UI translations are included twice [#83314](https://github.com/metabase/metabase/issues/83314)
Deleting a card/dashboard through API doesn’t remove it from the AppDB index until next reindex [#66775](https://github.com/metabase/metabase/issues/66775)
Transform “History” does nothing: GET /api/revision?entity=transform returns 500 [#86577](https://github.com/metabase/metabase/issues/86577)
MCP: let Microsoft Copilot Studio connect again by defaulting the OAuth resource when it is omitted [#86891](https://github.com/metabase/metabase/issues/86891)
Building Metabase on a containerized environment does not work straight away [#58322](https://github.com/metabase/metabase/issues/58322)
Loading state forever shown when DB has no schemas [#79450](https://github.com/metabase/metabase/issues/79450)
Data export includes columns with “Only in detail views” visibility [#70909](https://github.com/metabase/metabase/issues/70909)
SQL transform editor: Cmd+Return only runs the query while the cursor is in the SQL text [#83982](https://github.com/metabase/metabase/issues/83982)
French localization: Quarter and Year filter shows “TT” for all quarters instead of T1, T2, T3, T4 [#83015](https://github.com/metabase/metabase/issues/83015)
Romanian locale is 100% translated but missing from v0.63.18 [#82554](https://github.com/metabase/metabase/issues/82554)
Bundled fonts fail to load when site URL sub-path contains uppercase letters [#82893](https://github.com/metabase/metabase/issues/82893)
Security Center: filters should not be visible on empty state [#87095](https://github.com/metabase/metabase/issues/87095)
Range inputs in chart settings only update the chart on blur [#83442](https://github.com/metabase/metabase/issues/83442)
Inconsistent padding in share popover [#80440](https://github.com/metabase/metabase/issues/80440)
Keyboard navigation problems on bookmarked items in the sidebar [#85912](https://github.com/metabase/metabase/issues/85912)
Number card title link on dashboards has no visible focus indicator [#85590](https://github.com/metabase/metabase/issues/85590)
Breadcrumbs hide short entries on narrow viewport when long entry is also present [#79984](https://github.com/metabase/metabase/issues/79984)
Summarize and Group by menus jump from above to below the trigger while searching [#83538](https://github.com/metabase/metabase/issues/83538)
Dashboard action button without an assigned action: wrong height and always gray [#85104](https://github.com/metabase/metabase/pull/85104)
Join source and conditions are horizontally centered in the Query Builder [#84728](https://github.com/metabase/metabase/issues/84728)
Inconsistent padding in row limit block in Query Builder [#84730](https://github.com/metabase/metabase/issues/84730)
Account pages jump horizontally when switching tabs [#84881](https://github.com/metabase/metabase/issues/84881)
Collection page shows no loading state while items are being fetched [#83399](https://github.com/metabase/metabase/issues/83399)
Authentication tab in account settings isn’t shown as active [#84880](https://github.com/metabase/metabase/issues/84880)
Tabs in Alerts management look different from the rest of tabs in the Monitor [#83646](https://github.com/metabase/metabase/issues/83646)
Links in dashcard legends are not HTML anchors [#83401](https://github.com/metabase/metabase/issues/83401)
Misaligned toggle label in question alert modal [#84732](https://github.com/metabase/metabase/issues/84732)
Dashboard filter popover is horizontally scrollable [#83008](https://github.com/metabase/metabase/issues/83008)
Admin settings pages jump horizontally when switching between them [#84548](https://github.com/metabase/metabase/issues/84548)
Dashboard modals can’t be closed with Esc or by clicking outside [#83368](https://github.com/metabase/metabase/issues/83368)
Events modal has 2 vertical scrollbars [#80408](https://github.com/metabase/metabase/issues/80408)
Incremental transforms: “Learn more” link opens the docs at the top of the page instead of the incremental section [#83978](https://github.com/metabase/metabase/issues/83978)
Alert errors overflow in Monitor [#85217](https://github.com/metabase/metabase/issues/85217)
”- Duplicate” suffix briefly shown in a question’s name input during duplication [#85248](https://github.com/metabase/metabase/pull/85248)
Dependency diagnostics false positive for CTE column [#75356](https://github.com/metabase/metabase/issues/75356)
All data apps tabs have the same title [#85497](https://github.com/metabase/metabase/issues/85497)
Descriptions in dependency graph are not rendered as markdown [#80491](https://github.com/metabase/metabase/issues/80491)
2 tooltips shown when copying missing column name in Dependency diagnostics [#76885](https://github.com/metabase/metabase/issues/76885)
Dependency diagnostics row shows as selected after deselecting [#76884](https://github.com/metabase/metabase/issues/76884)
Deleted table is not recognized a “broken dependency” [#71196](https://github.com/metabase/metabase/issues/71196)
Incorrect Czech localization displayed in saved date filter text (“Previous X months or this month”) [#66542](https://github.com/metabase/metabase/issues/66542)
Opening a metric from the Dependency Graph in Data Studio opens the metric’s home page in the main app [#84380](https://github.com/metabase/metabase/issues/84380)
