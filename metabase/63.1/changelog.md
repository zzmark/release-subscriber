# Metabase 63.1

[Official changelog](https://www.metabase.com/changelog/63#metabase-631)

## What’s in the release? | 63.1

- [Breaking changes](https://www.metabase.com/changelog/63#breaking-changes--631)
- [AI updates](https://www.metabase.com/changelog/63#ai-updates--631)
- [Embedded analytics updates](https://www.metabase.com/changelog/63#embedded-analytics-updates--631)
- [New features](https://www.metabase.com/changelog/63#new-features--631)
- [Enhancements](https://www.metabase.com/changelog/63#enhancements--631)
- [Bug fixes](https://www.metabase.com/changelog/63#bug-fixes--631)

## Upgrading | 63.1

### Metabase Open Source | 63.1

- Docker image: [`metabase/metabase:v0.63.1.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.63.1.x/metabase.jar)

### Metabase Enterprise | 63.1

- Docker image: [`metabase/metabase-enterprise:v1.63.1.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.63.1.x/metabase.jar)

## Breaking changes | 63.1

We updated the Sample Database that ships with Metabase. The Sample Database used to be an H2 database. It’s now a SQLite database. If you’ve created questions based on data in the Sample Database, those questions will be deleted.

For BigQuery and Starburst (Trino), the comment added by the “Include User ID and query hash in queries” database option now goes at the end of the SQL that Metabase sends, not at the top. This makes the line numbers in warehouse error messages match the line numbers in the native query editor. If you parse that comment from the first line of the query, for example in your warehouse’s query logs, read it from the last line instead. Other databases are unchanged. [#76462](https://github.com/metabase/metabase/pull/76462)

## AI updates | 63.1

- **More AI providers**

  We’ve added support for more vendors to power Metabase’s in-app AI features. Bring an API key, plug it into Metabase, and start building stuff with AI. Vendors now include:
  - Metabase AI service (Cloud only)
  - Anthropic
  - AWS Bedrock (new in 63)
  - Microsoft Azure (new in 63)
  - OpenAI (new in 63)

  Set up AI for your Metabase in **Admin > AI > AI settings > Connect to a provider**.

- **MCP improvements**

  The MCP server now supports:
  - Inline charts in MCP clients ([#75550](https://github.com/metabase/metabase/pull/75550)). Ask your AI to show a bar chart. See [MCP docs](https://www.metabase.com/docs/v0.63/ai/mcp#using-the-mcp-server)
  - [Metric](https://www.metabase.com/docs/v0.63/data-modeling/metrics) creation ([#76690](https://github.com/metabase/metabase/pull/76690))
  - Saving native SQL as questions ([#76170](https://github.com/metabase/metabase/pull/76170))
  - Searching questions, dashboards, and collections ([#76316](https://github.com/metabase/metabase/pull/76316))
  - Auditing: a new tab in **Admin > AI > MCP > Authorizations** to track OAuth Dynamic Client registrations and approval/denials.

## Embedded analytics updates | 63.1

- **Custom visualizations in the React SDK** (Pro/Enterprise)

  Enable specific custom visualizations in your embeds with the new `allowedCustomVisualizations` prop on `MetabaseProvider`.

- **SDK `use-action` hook**

  With the `useAction` hook, you can trigger an action when someone clicks a button or submits a form in your app. See [SDK actions](https://www.metabase.com/docs/v0.63/embedding/sdk/actions).

## New features | 63.1

- **Two-factor authentication (2FA)** (Pro/Enterprise)

  Adds the ability to set up two-factor authentication through an authenticator app (with email 2FA as a fallback). Enable in **Admin settings > Authentication**, then configure for your user in **Account settings**.

- **Treemap Visualization**

  Adds a new Treemap chart type for visualizing hierarchical / part-to-whole breakdowns.

  Try it out: create a question with single metrics in the Summarize section, and two groupings in the group by section. Then visualize as a treemap.

- **PDF attachments in subscriptions**

  Adds a “attach PDF of the dashboard” toggle for dashboard subscriptions (email + Slack). Generates the PDF server-side. Try it out by setting up a new [dashboard subscription](https://www.metabase.com/docs/v0.63/dashboards/subscriptions).

  PDFs sent from OSS/Starter Metabases will include watermarks.

- **CSV uploads support for Snowflake** ([#35069](https://github.com/metabase/metabase/issues/35069))
- **Dimension picker for the metrics explorer**

  A new sidebar picker makes it easier to select dimensions when viewing one or more metrics in the [metrics explorer](https://www.metabase.com/docs/v0.63/questions/metrics-explorer).

## Enhancements | 63.1

- Admins can now invite people to your Metabase from a question or dashboard.
- Maps and detail charts now render in static visualizations, including PDF exports and dashboard subscriptions.
- Pivot tables now appear as pivot tables (not plain tables) in subscriptions.
- Documents now have a description field.
- Sync column and table descriptions from Trino, Presto, and Athena.
- The Sample Database now uses SQLite (previously shipped as an H2 database).
- Filter for published tables in Data Studio.

<details>

<summary>See more...</summary>

**Administration**

- Add a way to hide “Ask your admin to create a public link” when working with sensitive data ([#60022](https://github.com/metabase/metabase/issues/60022))
- Improve sync field-values performance for Athena ([#45335](https://github.com/metabase/metabase/issues/45335))
- Don’t destroy the database during a creation failure for cloud databases ([#76363](https://github.com/metabase/metabase/issues/76363))
- Stop retrying permanently-failed fingerprinting on every sync ([#75640](https://github.com/metabase/metabase/issues/75640))
- Split oversized email recipient lists to avoid SMTP provider rejection ([#74825](https://github.com/metabase/metabase/issues/74825))
- Update the API keys admin page UI ([#75170](https://github.com/metabase/metabase/issues/75170))

**Querying**

- Allow running saved questions by ID ([#71688](https://github.com/metabase/metabase/issues/71688))
- Omit the case-sensitive option when the database doesn’t support it ([#75665](https://github.com/metabase/metabase/issues/75665))
- Don’t escape comments inside quoted strings when generating nestable SQL ([#39401](https://github.com/metabase/metabase/issues/39401))

**Dashboards**

- Edit visualization / “Visualize another way” now works from a card after a dashboard filter ([#70839](https://github.com/metabase/metabase/issues/70839))

**Visualization**

- Handle null x-axis values in time series charts ([#75962](https://github.com/metabase/metabase/issues/75962))
- Fix axis labels being cut off when rotated 45 degrees ([#75815](https://github.com/metabase/metabase/issues/75815))
- Display column labels below split map charts ([#74774](https://github.com/metabase/metabase/issues/74774))
- Apply column formatting to the map legend in static exports (PDFs, subscriptions) ([#76024](https://github.com/metabase/metabase/issues/76024))
- Detail views now render in static exports (PDFs, subscriptions) ([#75386](https://github.com/metabase/metabase/issues/75386))
- Fix tooltips rendering under popovers and menus ([#75373](https://github.com/metabase/metabase/issues/75373))

**Organization**

- Filter for published tables in Data Studio ([#74702](https://github.com/metabase/metabase/issues/74702))

**Embedding**

- Gate SDK query-builder controls on the create-queries permission ([#76862](https://github.com/metabase/metabase/issues/76862))
- Adds telemetry for the modular embedding SDK ([#75785](https://github.com/metabase/metabase/issues/75785)). This is part of the opt-in anonymous usage tracking, which you can turn on/off in **Admin > Settings > Usage tracking**.
- Don’t show the `sdk-disabled` usage problem on localhost ([#75930](https://github.com/metabase/metabase/issues/75930))
- Remove branding on PDF exports for white-labeling customers ([#76426](https://github.com/metabase/metabase/issues/76426))

**Operation**

- Remove the deprecated `X-XSS-Protection` HTTP header ([#11444](https://github.com/metabase/metabase/issues/11444))

**Other**

- Add CFP Franc (XPF) to the currency list ([#75906](https://github.com/metabase/metabase/issues/75906))
- Support emoji, Markdown text alignment, and Visualizer name overrides in PDF exports ([#77034](https://github.com/metabase/metabase/issues/77034), [#77031](https://github.com/metabase/metabase/issues/77031), [#77033](https://github.com/metabase/metabase/issues/77033))
- Improve pivot table and object detail PDF renders ([#76728](https://github.com/metabase/metabase/issues/76728))
- Fix the run-query button icon being too small on large screens ([#76223](https://github.com/metabase/metabase/issues/76223))
- Performance: lazy-load heavy front-end modules (ECharts, Leaflet, react-virtualized) for faster initial loads

</details>

## Bug fixes | 63.1

**Administration**

- Incorrect tooltip for `@tenant.slug` on create tenant user form ([#76318](https://github.com/metabase/metabase/issues/76318))
- Table has no Fields associated with it (MySql) ([#76222](https://github.com/metabase/metabase/issues/76222))
- Name input border cut off on hover ([#75922](https://github.com/metabase/metabase/issues/75922))
- MCP CORS allowlist is incorrectly sensitive to trailing slashes ([#75839](https://github.com/metabase/metabase/issues/75839))
- Permissions table shows warning icon when it shouldn’t ([#75750](https://github.com/metabase/metabase/issues/75750))
- User provisioning control turns to “disabled” once you add a new group mapping ([#75352](https://github.com/metabase/metabase/issues/75352))
- Errors when archiving a collection are silent and the success toast is still shown ([#75180](https://github.com/metabase/metabase/issues/75180))
- Field name truncated in UI, cannot differentiate ([#75000](https://github.com/metabase/metabase/issues/75000))
- Enabling impersonation prevents `SHOW` Redshift queries from running, even as admin ([#74538](https://github.com/metabase/metabase/issues/74538))
- Table Metadata placeholder/skeleton loads forever if database has no synced tables ([#74508](https://github.com/metabase/metabase/issues/74508))
- Athena sync never completes if user does not have `glue:GetDatabases` permission ([#74092](https://github.com/metabase/metabase/issues/74092))
- Background sync jobs not tracked in Usage Analytics ([#73335](https://github.com/metabase/metabase/issues/73335))
- Permissions conflict when “All Users” set to None ([#71300](https://github.com/metabase/metabase/issues/71300))
- Cache invalidation endpoint returns 404 ([#66499](https://github.com/metabase/metabase/issues/66499))

**Database**

- EnableArrow=0 is ignored now, and there might be problems (databricks) ([#76536](https://github.com/metabase/metabase/issues/76536))
- Grouping with embedded fields does not show the full field path ([#33698](https://github.com/metabase/metabase/issues/33698))

**Embedding**

- Theme acceptance text lacks link to usage terms ([#76727](https://github.com/metabase/metabase/issues/76727))

**Operation**

- Serialization export reports success (exit code 0 / HTTP 200) when warnings produce empty output ([#75176](https://github.com/metabase/metabase/issues/75176))
- continue_on_error and full_stacktrace are ignored on serialization ([#74622](https://github.com/metabase/metabase/issues/74622))
- Cards with self-referencing filters are incorrectly marked as a circular dependency, breaking remote sync imports ([#73133](https://github.com/metabase/metabase/issues/73133))
- Frontend crashes when notification payload is null ([#73073](https://github.com/metabase/metabase/issues/73073))
- Questions with deeply nested MBQL can be exported, but not imported using remote sync ([#71590](https://github.com/metabase/metabase/issues/71590))
- Serialization of instances with a massive amount of fields leads to OOM crashes ([#57737](https://github.com/metabase/metabase/issues/57737))

**Organization**

- Schema breadcrumb missing after refreshing table opened in the Query Builder ([#75393](https://github.com/metabase/metabase/issues/75393))
- Removing a chart with supporting text at the beginning of a document causes the document to crash ([#75137](https://github.com/metabase/metabase/issues/75137))
- Unable to restore items from synced collection ([#73449](https://github.com/metabase/metabase/issues/73449))
- Shift+scroll does not work in the data picker ([#66456](https://github.com/metabase/metabase/issues/66456))

**Querying**

- Escape doesn’t close “Discard your changes?” warning in Model’s New Action modal ([#75562](https://github.com/metabase/metabase/issues/75562))
- API-created filters open Custom Expression editor ([#75144](https://github.com/metabase/metabase/issues/75144))
- Switching the database on SQL models will make dependant cards not to find the source ([#74561](https://github.com/metabase/metabase/issues/74561))
- We duplicate the columns on column pickers when table has remapped fields ([#74177](https://github.com/metabase/metabase/issues/74177))
- ClickHouse boolean SETTINGS values (true/false) not handled correctly in native queries ([#73431](https://github.com/metabase/metabase/issues/73431))
- WITH RECURSIVE no longer functioning with Clickhouse… ([#73161](https://github.com/metabase/metabase/issues/73161))
- Notebook editor shows wrong table with multiple joins ([#72823](https://github.com/metabase/metabase/issues/72823))
- Dependency graph hides hidden upstream tables ([#71630](https://github.com/metabase/metabase/issues/71630))
- Column selection lost after doing drill-through ([#69105](https://github.com/metabase/metabase/issues/69105))
- Saving changes to sql question shows the “these changes will break some other things” popup with the question that I’m saving ([#67973](https://github.com/metabase/metabase/issues/67973))
- Self-joined column not being remapped ([#67808](https://github.com/metabase/metabase/issues/67808))
- Inactionable Error Message when Using Custom Expressions in Unsupported Ways ([#65218](https://github.com/metabase/metabase/issues/65218))
- Cannot Select Columns in the Query Builder After Joining a Native SQL Model ([#64779](https://github.com/metabase/metabase/issues/64779))
- Query error line numbers do not match lines in SQL editor ([#64133](https://github.com/metabase/metabase/issues/64133))
- Incorrect model metadata overrides after changing the query and removing a column with the same name ([#60930](https://github.com/metabase/metabase/issues/60930))
- Metric name wrong when first added to Summarize step ([#58307](https://github.com/metabase/metabase/issues/58307))
- Row count differs when question is connected to an empty dashboard filter ([#48439](https://github.com/metabase/metabase/issues/48439))
- Column filters on binned columns not working as expected ([#15334](https://github.com/metabase/metabase/issues/15334))
- Drill through menu doesn’t show up on `Other` pie slices ([#5334](https://github.com/metabase/metabase/issues/5334))
- SQL Filters get randomly reordered without any possible modification ([#5136](https://github.com/metabase/metabase/issues/5136))

**Reporting**

- Breadcrumbs for saved questions located within dashboards look broken ([#76202](https://github.com/metabase/metabase/issues/76202))
- Cannot search for Documents in Link dashcards ([#75485](https://github.com/metabase/metabase/issues/75485))
- Stale dashboard name shown after renaming ([#75184](https://github.com/metabase/metabase/issues/75184))
- Key prop violation in SectionLayoutPreview ([#75112](https://github.com/metabase/metabase/issues/75112))
- Dashboard filter bypasses cached FieldValues when FK remapping exists, generating an expensive JOIN that can OOM on large tables - Clickhouse specific ([#74154](https://github.com/metabase/metabase/issues/74154))
- “Save” button remains disabled when editing axis configurations in Dashboards ([#73152](https://github.com/metabase/metabase/issues/73152))
- Can’t Make Use of Visualizer if Underlying Questions Returns “No Results” by Default ([#64468](https://github.com/metabase/metabase/issues/64468))

**Visualization**

- Toast crashes because color operations fail on colors defined using `color-mix` ([#77124](https://github.com/metabase/metabase/issues/77124))
- Drag, options, and remove buttons in Data tab of chart settings look wrong ([#76201](https://github.com/metabase/metabase/issues/76201))
- Select components in chart settings look wrong ([#76200](https://github.com/metabase/metabase/issues/76200))
- Non-overlapping conditional formatting color ranges on the same column are not applied ([#75933](https://github.com/metabase/metabase/issues/75933))
- Misaligned chevron in Progress chart “Goal” setting ([#75782](https://github.com/metabase/metabase/issues/75782))
- Y-axis auto positions lines incorrectly in charts ([#75701](https://github.com/metabase/metabase/issues/75701))
- Conditional formatting does not work if the mini bar chart is enabled ([#75095](https://github.com/metabase/metabase/issues/75095))
- Tick labels may be clipped and missing the currency symbol when there are both compact and full-notation labels ([#74568](https://github.com/metabase/metabase/issues/74568))
- Pivot Tables no longer Return “No Results” ([#74387](https://github.com/metabase/metabase/issues/74387))
- Time offset wrong in dashcard viz in 0.59.10 ([#73972](https://github.com/metabase/metabase/issues/73972))
- Line chart zero-fill skips the week across DST spring-forward ([#71811](https://github.com/metabase/metabase/issues/71811))
- Bars overlap on monthly time series chart ([#71634](https://github.com/metabase/metabase/issues/71634))
- Select overflows viz settings popover ([#71493](https://github.com/metabase/metabase/issues/71493))
- xlsx download delivers JSON ([#70365](https://github.com/metabase/metabase/issues/70365))
- Loss of Date Granularity on Trend Viz in Native Questions ([#69525](https://github.com/metabase/metabase/issues/69525))
- Time grouping with native questions - period names are incorrectly formatted when using Ordinal for X-axis scale ([#68179](https://github.com/metabase/metabase/issues/68179))

**Other**

- Upgrade from v62 to v63 fails when actions exist on the Sample Database ([#77818](https://github.com/metabase/metabase/issues/77818))
- Wrong colors in dark mode in getTextColorForBackground function ([#76593](https://github.com/metabase/metabase/issues/76593))
- unable to render this card on pdf subscription ([#76542](https://github.com/metabase/metabase/issues/76542))
- MCP `search` docs claim it finds cards/dashboards/collections, but it only returns tables/metrics/models ([#76317](https://github.com/metabase/metabase/issues/76317))
- Command palette actions search gives undesired results ([#76055](https://github.com/metabase/metabase/issues/76055))
- CSV exports opened in Excel don’t respect the GBP symbol ([#75875](https://github.com/metabase/metabase/issues/75875))
- Middle click does not work on search results ([#75596](https://github.com/metabase/metabase/issues/75596))
- Public Links for Pivot Tables: Download does not preserve pivot formatting ([#75545](https://github.com/metabase/metabase/issues/75545))
- Investigate High CPU Utilization for Cloud Customer ([#75524](https://github.com/metabase/metabase/issues/75524))
- Some icons have wrong color in the question’s info panel ([#75469](https://github.com/metabase/metabase/issues/75469))
- Metabot analysis fails on valid multi-series row charts ([#74862](https://github.com/metabase/metabase/issues/74862))
- Dependent transforms can run before upstream table stats are ready ([#74478](https://github.com/metabase/metabase/issues/74478))
- MCP server unreliably paginates large datasets, may tell pagination is not supported ([#74369](https://github.com/metabase/metabase/issues/74369))
- Timeseries charts shows incorrect Date Ranges on hover when it detects “Weekly” data ([#73005](https://github.com/metabase/metabase/issues/73005))
- Deadlock updating dashboard last_viewed_at in multi-master setup ([#72929](https://github.com/metabase/metabase/issues/72929))
- Agent API and MCP `search` tools/endpoints cannot search for models ([#72886](https://github.com/metabase/metabase/issues/72886))
- Remote sync gets stuck on a deleted remote branch ([#72778](https://github.com/metabase/metabase/issues/72778))
- Tables created by deleted transforms can’t be accessed in Data Studio ([#72542](https://github.com/metabase/metabase/issues/72542))
- Remote sync fails if temp directory is deleted, until instance restart ([#71364](https://github.com/metabase/metabase/issues/71364))
- Permission graph error if there are more than 65K collections ([#70596](https://github.com/metabase/metabase/issues/70596))
- Opening a non existant transform from Data Structure folder breaks the ui ([#69904](https://github.com/metabase/metabase/issues/69904))
- Incorrect binning options provided ([#48932](https://github.com/metabase/metabase/issues/48932))
- Caching a model with columns with repeated names will generate invalid queries ([#25014](https://github.com/metabase/metabase/issues/25014))
- Truncated date options in summarize menu don’t group by truncated data for custom columns ([#27808](https://github.com/metabase/metabase/issues/27808))
