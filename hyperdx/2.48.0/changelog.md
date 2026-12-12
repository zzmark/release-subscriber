## @hyperdx/app@2.48.0

### Minor Changes

- 4d26b57a6: feat: alerts get an opt-in "Re-notify every N minutes" setting (`renotifyIntervalMinutes`). While an alert keeps firing it notifies at most once per interval; unset keeps today's behaviour of notifying on every evaluation. Resolve notifications are unchanged.
- b1f431b6d: feat: "All" on a SQL query filter now gives other filters' options queries every option too, as it does for tiles, and they wait for the options to load. Filters whose options queries reference each other in a loop that includes an "All" filter are disabled, with an error on the filters and their tiles; the filter editor won't save such a loop, and MCP warns on save and fails tile runs.
- eff671655: feat: add an "All" option to SQL query dashboard filters. Turn on "Include "All" option" in the filter's settings, and "All" selects every option the query returns, up to 1,000; tiles show an error above that, so add a `LIMIT` if the query can return more. Tiles wait for the options to load before running. When the options query hits its 30 s time limit, the filter, tiles that use its "All", and MCP tile runs show a warning that the list may be incomplete. The external API and MCP accept `allowAll` on SQL query filters, and MCP tile runs with "All" run the filter's query to fill in its options.
- e60b350cc: feat: add an "All" option to static list dashboard filters. Turn on "Include "All" option" in the filter's settings, and its dropdown offers "All", which selects every option. With "All" selected, `$variable` and `$__filter` use every option and `$__conditionalAll` expands to `1=1`, matching Grafana. The external API and MCP accept `allowAll` on static list filters and `all: true` on saved filter values.
- 0eafee27e: feat: enable the alert details page (`/alerts/:id`) in all deployments. Removes
  the `NEXT_PUBLIC_ENABLE_ALERT_DETAILS` flag that previously gated it, so private,
  OSS, and LogHouse environments now get the same alert details page already
  enabled in cloud.
- 4188b80fe: feat: exemplar overlay for metric and PromQL time charts

  Time charts on metric and PromQL sources can overlay exemplars — individual
  trace-linked data points — via the "Show exemplars" toggle in the chart
  editor's display settings. Hovering a marker shows the exemplar's own value and time plus trace metadata
  from a configurable trace source, with a button to open the trace.

  Off by default for the whole deployment behind `NEXT_PUBLIC_ENABLE_EXEMPLARS`,
  and per-chart behind the toggle. How many markers a chart draws is a team
  setting, Max Exemplars per Chart.

  Markers are sampled the way Grafana samples them: bucketed at the chart's
  granularity, keeping the slowest trace in each bucket plus any further trace more
  than 2σ below it. The overlay shows the shape of the latency distribution rather
  than tracing the top of the chart.

  A marker sits at the trace's own measurement, so it is only shown where that is
  honest: a single non-ratio histogram series with no group by, aggregated in a way
  that leaves the axis on the observation scale, and for PromQL an expression that
  plots a duration. Markers outside the rendered window, or below a fitted y-axis
  floor, are dropped rather than moved — and the count is surfaced on the chart.

- 2c0e20fe5: feat: saved searches remember the selected time range (e.g. past 1 day or a live tail interval) and open with it instead of live tail
- bf8b8cde2: feat: keep the fullscreen dashboard tile in the URL, so a single tile can be
  shared by link. `fullscreenTileId` holds the tile, and `fullscreenFrom`,
  `fullscreenTo` and `fullscreenGranularity` hold the range and granularity
  picked inside the fullscreen view, separate from the dashboard's own. Opening
  the link lands on that tile in fullscreen, browser back/forward steps through
  the view, and the other dashboard URL params are kept.
- f6d716cb6: feat: Add the sqlidentifier variable format and field references to data source and connection variables
- e9b9e5082: feat: Block alerts on tiles whose text references a data source or connection variable
- 6a9755cf6: feat: Reference DATA_SOURCE and CONNECTION dashboard variables in text

### Patch Changes

- 785784977: feat: Filter pie chart slices and bar chart bars into adhoc dashboard filters
- d6280844a: fix: use the Map KV items index for ad hoc and dashboard filters on Map keys.
  These filters render `toString(Map['k']) = 'v'`, which the `has(<items>, ...)`
  rewrite previously skipped, so the query decoded the whole Map for every row.
- 6569e326d: Use Claude Sonnet 5.5 by default for the Anthropic assistant and include its rates in LLM cost estimates.
- b0a980331: fix: give the collapsed side nav's Help button an accessible name. With the nav
  collapsed to icons, screen readers announced it only as "button" (or as "New
  updates available" when a release was unseen). The Help label now stays in
  the page, visually hidden.
- 4fce2f616: fix: give the collapsed side nav's links an accessible name. With the nav
  collapsed to icons, the page links and the logo link had no text, so screen
  readers announced them only as "link". The labels now stay in the page,
  visually hidden.
- 96dedb14f: feat: double-click a column's resize handle in search results to fit the column
  to its content. A fitted column stops at 600px or half the visible table width,
  and the last column goes back to filling the table.
- c64f40386: fix: the "discard unsaved changes" confirm no longer opens behind the edit alert modal, which left the modal impossible to close
- b362d339a: fix: show the date on every x-axis tick of time charts at daily granularity or
  coarser, instead of repeating the time (e.g. `00:00:00`) after the first tick.
  When a daily bucket doesn't start at midnight in the display time zone, the tick
  shows the date and time.
- 4bd3cf51d: fix: refetch the options of SQL query filters set to "All" on every dashboard refresh, so "All" picks up new values even when the filter's query ignores the time range.
- db34d7981: feat: let users reorder dashboard filters and variables. The edit filters modal
  now shows up/down controls on each filter, and that order drives both the modal
  list and the filter bar.
- dceb21d14: feat: more global vars for dashboard links

  - Row-click link templates can use `{{__from}}`, `{{__to}}`, `{{__timezone}}`,
    `{{__url_time_range}}`, `{{__all_variables}}`, and a
    `{{formatDate <value> "iso"|"seconds"|"ms"}}` helper. External links now carry
    the time range this way.
  - Dashboard links can set a destination filter by variable name
    (`kind: "variableTemplate"`), so static list filters can be prefilled.
  - Dashboard links can carry the current dashboard's filters over
    (`includeCurrentFilters`).
  - Markdown tiles expand `$__from`, `$__to`, `$__timezone`,
    `$__url_time_range` and `$__all_variables`, and a new `${var:url}` format
    URL-encodes variable values.

- 5581b950f: feat: Pick the dashboard live mode refresh interval, from 30s up to the time
  range's default
- dd3e6de37: feat: include each connection's ClickHouse server version in the "Copy debug info" report
- 192c58323: Collapse selected values past the first three behind a "+N more" toggle for all
  dashboard filter types, matching ad hoc filters. Keeps the filters bar from
  growing tall when a filter has many selections.
- f36e6788f: fix: Don't refetch the search histogram when a table column is added or removed
- 5bd07d54b: fix: run `apk upgrade` in the HyperDX image so it picks up Alpine security fixes
  (OpenSSL, zlib) released after the Node and ClickHouse base images were built,
  and bump Node from 22.23.4 to 22.23.5 in the image and `.nvmrc`.
- 325ae6315: fix: run at most four filter value text index reads at once per connection in
  each browser tab or API process. The search filter panel used to start every
  batch together, so on a slow service one page load held about ten proxy requests
  open per Map column.
- 2c9d09ecf: fix: in local mode, keep ClickHouse credentials in the `Authorization` header
  when ClickHouse is on the same origin as the UI (as with the ClickStack UI
  served by ClickHouse at `/clickstack`). Before, the username and password were
  always put in the query string, where proxy and load balancer access logs
  recorded them.
- e4fe80a6d: fix: limit failed password logins to 10 per email every 2 minutes
- b51ddb9d5: fix: apply source query settings to metric explorer, metric name, attribute, and Kubernetes facet lookups
- 92aa9c362: fix: show the date on every x-axis tick of time charts below daily granularity
  when the range spans more than a day (e.g. last 7 days at 12 hour granularity).
  Those ticks repeated only the time of day after the first one; they now show the
  date and time.
- 3bdf617a3: fix: raise the contrast of the onboarding checklist's step circles and stop
  highlighting the first incomplete step, since users can start any step.
- 73ec0d573: feat: let organization API keys be restricted to the MCP server or the
  External API. A key created without a restriction keeps working on both, as
  does a personal access key. This closes the bypass where an MCP-only key could
  call `/api/v2` and read connections hidden from agents.
- 247b3db9d: Percent-encode Chart Explorer and temporary dashboard URL state so shared links survive Slack, Teams, and terminals.
- 9bfa73046: fix: Don't bucket search queries by time when the leading sort key isn't the timestamp
- 57baeaff3: fix: use the Map KV items index for SQL filters expanded by `$__filters` in raw
  SQL tiles and SQL query dashboard filters, as Lucene filters already do. When
  `$__filters` sits where the items column is out of scope, such as above a
  `SELECT *` subquery, the query is retried with the previous Map subscript form.
- 2a5652c50: feat: add a "Remove ignored values from URL" button to the dashboard warning banner
- 37e7be075: perf: row lookups read from the ClickHouse filesystem cache when the data is
  already there, without filling the cache with data nothing else is likely to
  read.
- b8f82d376: fix: filter correctly on a search column with a dotted alias such as "user.id"
- 29d2af048: fix: tighten the search results row. Group by now comes first, followed by the
  result count and a shorter `2,895 rows scanned · 216ms` summary, with the
  actions on the right. Copy is now sentence case.
- a4b270b02: feat: show the full values query in the SQL query filter's generated SQL, and group the "All" option with the other selection options
- 3bdbf7f20: feat: show the generated SQL, with variables and macros filled in, in the SQL query filter preview
- a69125459: perf: stacked bar charts draw only as many series as fit in 1,500 bars by default, and the hidden-series warning counts series past the draw limit
- c3928c77d: fix: Fix table sorting for formula, group by, and multi-series metric aliases
- c04a7786f: feat: team settings now has a sidebar with one page per setting and a search
  box that also finds individual settings, such as "Parallelize queries when
  possible", and jumps to them. API keys and organization API keys share one page.
  Old `?tab=` links redirect to the new pages.
- 25af11238: fix: the alert button on a dashboard tile opens the tile editor with the alert
  panel showing, on the tile's alert or on a new one, instead of an editor where
  "Add alert" had to be clicked again
- 5e6978f62: fix: close the time picker on a click outside it or on Escape. It stayed open,
  including above the row side panel opened by clicking a search result.
- 5f8d22df0: fix: drill down correctly from a time chart point with a value of 0

  Clicking a point with a value of 0 searched every event in that time bucket. It
  now filters to events with a value of 0, as it already did for any other value.

- 210f3e2c4: chore: move to the zod 4 package (^4.6.6) while keeping the zod 3 API through
  `zod/v3` imports. Schemas and validation behavior are unchanged.
- Updated dependencies [d6280844a]
- Updated dependencies [c3c0f6bbc]
- Updated dependencies [4d26b57a6]
- Updated dependencies [6569e326d]
- Updated dependencies [f874e3414]
- Updated dependencies [b362d339a]
- Updated dependencies [b1f431b6d]
- Updated dependencies [eff671655]
- Updated dependencies [e60b350cc]
- Updated dependencies [dceb21d14]
- Updated dependencies [a1a5eacde]
- Updated dependencies [4188b80fe]
- Updated dependencies [2e233f768]
- Updated dependencies [f36e6788f]
- Updated dependencies [5bd07d54b]
- Updated dependencies [c499769a3]
- Updated dependencies [325ae6315]
- Updated dependencies [2c9d09ecf]
- Updated dependencies [e4fe80a6d]
- Updated dependencies [acc706a2b]
- Updated dependencies [0e99abaf9]
- Updated dependencies [210ba59a7]
- Updated dependencies [7c67187d5]
- Updated dependencies [ed8520119]
- Updated dependencies [b51ddb9d5]
- Updated dependencies [73ec0d573]
- Updated dependencies [48fcaf5ba]
- Updated dependencies [6a7164c9c]
- Updated dependencies [3be2ea1ba]
- Updated dependencies [74c9e0659]
- Updated dependencies [58a59e366]
- Updated dependencies [9bfa73046]
- Updated dependencies [57baeaff3]
- Updated dependencies [c6e7cf608]
- Updated dependencies [2c0e20fe5]
- Updated dependencies [1d17024cf]
- Updated dependencies [f6d716cb6]
- Updated dependencies [e9b9e5082]
- Updated dependencies [3ffcbcb0e]
- Updated dependencies [a4b270b02]
- Updated dependencies [3bdbf7f20]
- Updated dependencies [c3928c77d]
- Updated dependencies [099aa089e]
- Updated dependencies [272a46101]
- Updated dependencies [210f3e2c4]
  - @hyperdx/common-utils@0.37.0
  - @hyperdx/api@2.48.0

## @hyperdx/otel-collector@2.48.0

## @hyperdx/common-utils@0.37.0

### Minor Changes

- 4d26b57a6: feat: alerts get an opt-in "Re-notify every N minutes" setting (`renotifyIntervalMinutes`). While an alert keeps firing it notifies at most once per interval; unset keeps today's behaviour of notifying on every evaluation. Resolve notifications are unchanged.
- b1f431b6d: feat: "All" on a SQL query filter now gives other filters' options queries every option too, as it does for tiles, and they wait for the options to load. Filters whose options queries reference each other in a loop that includes an "All" filter are disabled, with an error on the filters and their tiles; the filter editor won't save such a loop, and MCP warns on save and fails tile runs.
- eff671655: feat: add an "All" option to SQL query dashboard filters. Turn on "Include "All" option" in the filter's settings, and "All" selects every option the query returns, up to 1,000; tiles show an error above that, so add a `LIMIT` if the query can return more. Tiles wait for the options to load before running. When the options query hits its 30 s time limit, the filter, tiles that use its "All", and MCP tile runs show a warning that the list may be incomplete. The external API and MCP accept `allowAll` on SQL query filters, and MCP tile runs with "All" run the filter's query to fill in its options.
- e60b350cc: feat: add an "All" option to static list dashboard filters. Turn on "Include "All" option" in the filter's settings, and its dropdown offers "All", which selects every option. With "All" selected, `$variable` and `$__filter` use every option and `$__conditionalAll` expands to `1=1`, matching Grafana. The external API and MCP accept `allowAll` on static list filters and `all: true` on saved filter values.
- 4188b80fe: feat: exemplar overlay for metric and PromQL time charts

  Time charts on metric and PromQL sources can overlay exemplars — individual
  trace-linked data points — via the "Show exemplars" toggle in the chart
  editor's display settings. Hovering a marker shows the exemplar's own value and time plus trace metadata
  from a configurable trace source, with a button to open the trace.

  Off by default for the whole deployment behind `NEXT_PUBLIC_ENABLE_EXEMPLARS`,
  and per-chart behind the toggle. How many markers a chart draws is a team
  setting, Max Exemplars per Chart.

  Markers are sampled the way Grafana samples them: bucketed at the chart's
  granularity, keeping the slowest trace in each bucket plus any further trace more
  than 2σ below it. The overlay shows the shape of the latency distribution rather
  than tracing the top of the chart.

  A marker sits at the trace's own measurement, so it is only shown where that is
  honest: a single non-ratio histogram series with no group by, aggregated in a way
  that leaves the axis on the observation scale, and for PromQL an expression that
  plots a duration. Markers outside the rendered window, or below a fitted y-axis
  floor, are dropped rather than moved — and the count is surfaced on the chart.

- 2c0e20fe5: feat: saved searches remember the selected time range (e.g. past 1 day or a live tail interval) and open with it instead of live tail
- f6d716cb6: feat: Add the sqlidentifier variable format and field references to data source and connection variables
- e9b9e5082: feat: Block alerts on tiles whose text references a data source or connection variable

### Patch Changes

- d6280844a: fix: use the Map KV items index for ad hoc and dashboard filters on Map keys.
  These filters render `toString(Map['k']) = 'v'`, which the `has(<items>, ...)`
  rewrite previously skipped, so the query decoded the whole Map for every row.
- b362d339a: fix: show the date on every x-axis tick of time charts at daily granularity or
  coarser, instead of repeating the time (e.g. `00:00:00`) after the first tick.
  When a daily bucket doesn't start at midnight in the display time zone, the tick
  shows the date and time.
- dceb21d14: feat: more global vars for dashboard links

  - Row-click link templates can use `{{__from}}`, `{{__to}}`, `{{__timezone}}`,
    `{{__url_time_range}}`, `{{__all_variables}}`, and a
    `{{formatDate <value> "iso"|"seconds"|"ms"}}` helper. External links now carry
    the time range this way.
  - Dashboard links can set a destination filter by variable name
    (`kind: "variableTemplate"`), so static list filters can be prefilled.
  - Dashboard links can carry the current dashboard's filters over
    (`includeCurrentFilters`).
  - Markdown tiles expand `$__from`, `$__to`, `$__timezone`,
    `$__url_time_range` and `$__all_variables`, and a new `${var:url}` format
    URL-encodes variable values.

- a1a5eacde: fix: MCP `emerging_signals` mines both windows in one Drain tree, in a fixed
  order (baseline first), and compares them by cluster, so a token that is
  constant in one window and varies in the other no longer splits a pattern into
  one "new" and one "gone". New messages that Drain merges into a baseline pattern
  are reported as `new_variant`, so they aren't hidden by the merge, and baseline
  messages that stop while the rest of their pattern goes on are reported as
  `gone_variant`. The baseline window excludes its end, so a row at the boundary
  is counted once.
- f36e6788f: fix: Don't refetch the search histogram when a table column is added or removed
- 325ae6315: fix: run at most four filter value text index reads at once per connection in
  each browser tab or API process. The search filter panel used to start every
  batch together, so on a slow service one page load held about ten proxy requests
  open per Map column.
- 2c9d09ecf: fix: in local mode, keep ClickHouse credentials in the `Authorization` header
  when ClickHouse is on the same origin as the UI (as with the ClickStack UI
  served by ClickHouse at `/clickstack`). Before, the username and password were
  always put in the query string, where proxy and load balancer access logs
  recorded them.
- acc706a2b: fix: search with a quoted value after `>`, `>=`, `<` or `<=`

  `Duration:>"100"` and `Timestamp:>"2024-01-01 10:00:00"` built `Duration > ''` plus a free-text search for the value. They now build the same SQL as the unquoted form.

  Saved searches, dashboard tiles, and alerts on either that use the quoted form return different results after this change. They compared the field to an empty string: on number, `Date` and `DateTime` columns that failed with a ClickHouse error, and elsewhere it matched the wrong rows (`<"…"` matched nothing, `>="…"` matched any row whose body contained the value). They now compare the field to the value.

- 210ba59a7: feat(mcp): `clickstack_event_patterns`, `clickstack_emerging_signals` and
  `clickstack_describe_source` return `statistics` (`elapsed`, `rows_read`,
  `bytes_read`, `queries`), summed over the ClickHouse queries of the call. A
  query cost meter in the node ClickHouse client (`withQueryCost`) adds up the
  statistics of each JSON result.
- b51ddb9d5: fix: apply source query settings to metric explorer, metric name, attribute, and Kubernetes facet lookups
- 73ec0d573: feat: let organization API keys be restricted to the MCP server or the
  External API. A key created without a restriction keeps working on both, as
  does a personal access key. This closes the bypass where an MCP-only key could
  call `/api/v2` and read connections hidden from agents.
- 9bfa73046: fix: Don't bucket search queries by time when the leading sort key isn't the timestamp
- 57baeaff3: fix: use the Map KV items index for SQL filters expanded by `$__filters` in raw
  SQL tiles and SQL query dashboard filters, as Lucene filters already do. When
  `$__filters` sits where the items column is out of scope, such as above a
  `SELECT *` subquery, the query is retried with the previous Map subscript form.
- a4b270b02: feat: show the full values query in the SQL query filter's generated SQL, and group the "All" option with the other selection options
- 3bdbf7f20: feat: show the generated SQL, with variables and macros filled in, in the SQL query filter preview
- c3928c77d: fix: Fix table sorting for formula, group by, and multi-series metric aliases
- 099aa089e: fix: PromQL label lookups with `match[]` work on ClickHouse 26.11, which
  requires the `return_columns` argument of `timeSeriesSelector()`
- 210f3e2c4: chore: move to the zod 4 package (^4.6.6) while keeping the zod 3 API through
  `zod/v3` imports. Schemas and validation behavior are unchanged.

## @hyperdx/api@2.48.0

### Minor Changes

- 4d26b57a6: feat: alerts get an opt-in "Re-notify every N minutes" setting (`renotifyIntervalMinutes`). While an alert keeps firing it notifies at most once per interval; unset keeps today's behaviour of notifying on every evaluation. Resolve notifications are unchanged.
- b1f431b6d: feat: "All" on a SQL query filter now gives other filters' options queries every option too, as it does for tiles, and they wait for the options to load. Filters whose options queries reference each other in a loop that includes an "All" filter are disabled, with an error on the filters and their tiles; the filter editor won't save such a loop, and MCP warns on save and fails tile runs.
- eff671655: feat: add an "All" option to SQL query dashboard filters. Turn on "Include "All" option" in the filter's settings, and "All" selects every option the query returns, up to 1,000; tiles show an error above that, so add a `LIMIT` if the query can return more. Tiles wait for the options to load before running. When the options query hits its 30 s time limit, the filter, tiles that use its "All", and MCP tile runs show a warning that the list may be incomplete. The external API and MCP accept `allowAll` on SQL query filters, and MCP tile runs with "All" run the filter's query to fill in its options.
- e60b350cc: feat: add an "All" option to static list dashboard filters. Turn on "Include "All" option" in the filter's settings, and its dropdown offers "All", which selects every option. With "All" selected, `$variable` and `$__filter` use every option and `$__conditionalAll` expands to `1=1`, matching Grafana. The external API and MCP accept `allowAll` on static list filters and `all: true` on saved filter values.
- 2e233f768: feat: accept exemplar settings on API- and agent-authored dashboard tiles

  `enableExemplars` and `exemplarTraceSourceId` are now accepted on line and
  stacked-bar tiles through the external v2 API and the MCP dashboard tools,
  survive the tile conversion in both directions, and are documented in the
  OpenAPI spec. Previously they validated on write and were dropped before
  persistence, so they could not be set through any surface.

  `exemplarTraceSourceId` is checked three ways, because a marker's "view trace"
  link is only as good as the source behind it: an ObjectId on both surfaces, the
  source must exist for the team, and it must actually be a Trace source. The
  existence and kind checks mirror the heatmap gate. Without them a well-formed id
  for a metric source saved cleanly and left every marker linking nowhere.

- 2c0e20fe5: feat: saved searches remember the selected time range (e.g. past 1 day or a live tail interval) and open with it instead of live tail
- e9b9e5082: feat: Block alerts on tiles whose text references a data source or connection variable
- 3ffcbcb0e: feat(mcp): Expand data source and connection variable references in tile text

### Patch Changes

- c3c0f6bbc: perf(api): a due grouped alert that a value of 0 does not breach reads only its
  last evaluation's history rows, one per group, instead of every row in the
  lookback window
- 6569e326d: Use Claude Sonnet 5.5 by default for the Anthropic assistant and include its rates in LLM cost estimates.
- f874e3414: feat: record the ClickHouse server version on ClickHouse proxy spans, as
  `hyperdx.clickhouse_proxy.clickhouse.version`, so query errors and latency can
  be compared across ClickHouse upgrades.
- dceb21d14: feat: more global vars for dashboard links

  - Row-click link templates can use `{{__from}}`, `{{__to}}`, `{{__timezone}}`,
    `{{__url_time_range}}`, `{{__all_variables}}`, and a
    `{{formatDate <value> "iso"|"seconds"|"ms"}}` helper. External links now carry
    the time range this way.
  - Dashboard links can set a destination filter by variable name
    (`kind: "variableTemplate"`), so static list filters can be prefilled.
  - Dashboard links can carry the current dashboard's filters over
    (`includeCurrentFilters`).
  - Markdown tiles expand `$__from`, `$__to`, `$__timezone`,
    `$__url_time_range` and `$__all_variables`, and a new `${var:url}` format
    URL-encodes variable values.

- a1a5eacde: fix: MCP `emerging_signals` mines both windows in one Drain tree, in a fixed
  order (baseline first), and compares them by cluster, so a token that is
  constant in one window and varies in the other no longer splits a pattern into
  one "new" and one "gone". New messages that Drain merges into a baseline pattern
  are reported as `new_variant`, so they aren't hidden by the merge, and baseline
  messages that stop while the rest of their pattern goes on are reported as
  `gone_variant`. The baseline window excludes its end, so a row at the boundary
  is counted once.
- 4188b80fe: feat: exemplar overlay for metric and PromQL time charts

  Time charts on metric and PromQL sources can overlay exemplars — individual
  trace-linked data points — via the "Show exemplars" toggle in the chart
  editor's display settings. Hovering a marker shows the exemplar's own value and time plus trace metadata
  from a configurable trace source, with a button to open the trace.

  Off by default for the whole deployment behind `NEXT_PUBLIC_ENABLE_EXEMPLARS`,
  and per-chart behind the toggle. How many markers a chart draws is a team
  setting, Max Exemplars per Chart.

  Markers are sampled the way Grafana samples them: bucketed at the chart's
  granularity, keeping the slowest trace in each bucket plus any further trace more
  than 2σ below it. The overlay shows the shape of the latency distribution rather
  than tracing the top of the chart.

  A marker sits at the trace's own measurement, so it is only shown where that is
  honest: a single non-ratio histogram series with no group by, aggregated in a way
  that leaves the axis on the observation scale, and for PromQL an expression that
  plots a duration. Markers outside the rendered window, or below a fitted y-axis
  floor, are dropped rather than moved — and the count is surfaced on the chart.

- 5bd07d54b: fix: run `apk upgrade` in the HyperDX image so it picks up Alpine security fixes
  (OpenSSL, zlib) released after the Node and ClickHouse base images were built,
  and bump Node from 22.23.4 to 22.23.5 in the image and `.nvmrc`.
- c499769a3: fix: require `INGESTION_API_KEY` on the app image before any team exists

  With `ENABLE_INGESTION_API_KEY` set and no team created yet, the collector's OTLP
  receiver accepted data without authentication. It now requires the preset key.

- 325ae6315: fix: run at most four filter value text index reads at once per connection in
  each browser tab or API process. The search filter panel used to start every
  batch together, so on a slow service one page load held about ten proxy requests
  open per Map column.
- e4fe80a6d: fix: limit failed password logins to 10 per email every 2 minutes
- 0e99abaf9: fix(mcp): share one time budget across chained queries in trace waterfall, service health, and search denoise

  These MCP tools run their queries one after another, and each query got the full per-query time limit. Trace waterfall and service health could take up to four times that limit, and outlast an MCP client's request timeout (60s by default in the MCP SDK). Each later query now gets only the time left, and any query still running when the budget runs out is aborted.

- 210ba59a7: feat(mcp): `clickstack_event_patterns`, `clickstack_emerging_signals` and
  `clickstack_describe_source` return `statistics` (`elapsed`, `rows_read`,
  `bytes_read`, `queries`), summed over the ClickHouse queries of the call. A
  query cost meter in the node ClickHouse client (`withQueryCost`) adds up the
  statistics of each JSON result.
- 7c67187d5: fix: MCP dashboard filters and tiles from `clickstack_get_dashboard` and `clickstack_get_dashboard_tile` can be passed back unchanged to `clickstack_save_dashboard` and `clickstack_patch_dashboard`. MCP output now leaves out the filter fields a filter type fixes to one value, which the save schema rejects, and `clickstack_patch_dashboard` accepts an optional `tile.id` that must match `tileId`.
- ed8520119: fix(mcp): reject unknown tool arguments instead of silently ignoring them
- 73ec0d573: feat: let organization API keys be restricted to the MCP server or the
  External API. A key created without a restriction keeps working on both, as
  does a personal access key. This closes the bypass where an MCP-only key could
  call `/api/v2` and read connections hidden from agents.
- 48fcaf5ba: fix: read request bodies only after the caller is authenticated. An anonymous
  request could make the API parse up to 32 MB before answering 401. Public
  routes such as login and register now accept bodies up to 100 KB; signed-in
  users and API keys keep the 32 MB limit.
- 6a7164c9c: feat(mcp): `maxBodyChars` on `clickstack_event_patterns` and
  `clickstack_emerging_signals` mines only the start of each body, so long stack
  traces and dumps are cut in the query and their patterns can be drilled into
- 3be2ea1ba: fix(mcp): `clickstack_describe_source` on a PromQL source over a ClickHouse TimeSeries table reads metric names from the tags table without a time window, so it no longer runs out of memory on large tables. Label names are listed per metric with the new `metricName` argument.
- 74c9e0659: fix: cap the result size of PromQL queries on the `table-function` backend with
  `max_result_bytes` (8 MB). Each row is a whole series, so `max_result_rows`
  alone let one wide range query return a body large enough to run the API out of
  memory. Such a query now fails with "Limit for result exceeded".
- 58a59e366: feat(mcp): `clickstack_query_tiles` reports each tile's wall time (`elapsedMs`),
  and rows and bytes read for builder and SQL tiles; PromQL results from
  `clickstack_promql` and `clickstack_query_tile` carry `elapsedMs`
- c6e7cf608: fix: keep the re-notify interval when a firing alert with consecutive windows
  drops to PENDING. One missed evaluation (a failed query, a restarted check, a
  run longer than the interval) leaves fewer breaching rows in the lookback, so
  the group went PENDING, lost its last notification time, and notified again as
  soon as it was ALERT again, before the interval ended.
  A PENDING row also no longer takes `fired` from a resolved row, so a new
  incident that never reaches ALERT doesn't send a resolve notification.
  A catch-up run that covers an OK window and then a new breach now counts as one
  incident, as it already did with a single window: a repeat inside the interval
  stays quiet, and the resolve still goes out when the group recovers.
- 1d17024cf: fix(api): prevent Slack notification failures when alert message exceeds 3000 chars
- f6d716cb6: feat: Add the sqlidentifier variable format and field references to data source and connection variables
- 099aa089e: fix: PromQL label lookups with `match[]` work on ClickHouse 26.11, which
  requires the `return_columns` argument of `timeSeriesSelector()`
- 272a46101: fix: send a ClickStack User-Agent on generic alert webhooks

  Generic and incident.io alert webhooks sent `User-Agent: undici`, which some
  receivers' firewalls block with a 403. They now send
  `ClickStack-Alerts/<version>`. A User-Agent set in the webhook's headers still
  takes precedence.

- 210f3e2c4: chore: move to the zod 4 package (^4.6.6) while keeping the zod 3 API through
  `zod/v3` imports. Schemas and validation behavior are unchanged.
- Updated dependencies [d6280844a]
- Updated dependencies [4d26b57a6]
- Updated dependencies [b362d339a]
- Updated dependencies [b1f431b6d]
- Updated dependencies [eff671655]
- Updated dependencies [e60b350cc]
- Updated dependencies [dceb21d14]
- Updated dependencies [a1a5eacde]
- Updated dependencies [4188b80fe]
- Updated dependencies [f36e6788f]
- Updated dependencies [325ae6315]
- Updated dependencies [2c9d09ecf]
- Updated dependencies [acc706a2b]
- Updated dependencies [210ba59a7]
- Updated dependencies [b51ddb9d5]
- Updated dependencies [73ec0d573]
- Updated dependencies [9bfa73046]
- Updated dependencies [57baeaff3]
- Updated dependencies [2c0e20fe5]
- Updated dependencies [f6d716cb6]
- Updated dependencies [e9b9e5082]
- Updated dependencies [a4b270b02]
- Updated dependencies [3bdbf7f20]
- Updated dependencies [c3928c77d]
- Updated dependencies [099aa089e]
- Updated dependencies [210f3e2c4]
  - @hyperdx/common-utils@0.37.0
