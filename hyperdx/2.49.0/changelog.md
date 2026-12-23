## @hyperdx/app@2.49.0

### Minor Changes

- 255b441e4: feat: Edit search SELECT and ORDER BY from Columns and Sort popovers on the results table, and tidy the table controls row
- c0e00548f: feat: add a "Compatibility mode for seeking" setting to session sources. When on, the replay player seeks without rrweb's virtual DOM, which keeps pages styled with CSS-in-JS libraries such as Emotion from losing their styles after a forward jump.

### Patch Changes

- a8d9e7265: Show the Service map Beta badge on the page instead of in the sidebar
- e4bd7fa19: fix: load careers page job listings from the ClickHouse Ashby job board instead of Greenhouse
- 15efc0595: Escape values and field names in generated Lucene filters
- 934b0b62a: Quote table and field identifiers and escape filter values in generated queries
- 9b96252b2: Add Service map, Saved searches, Dashboards, Dashboard templates, Import dashboard, and the LLM preset dashboard to the Cmd+K menu, and hide Alerts there in local mode
- Updated dependencies [616d0ef1d]
- Updated dependencies [b61b04f05]
- Updated dependencies [15efc0595]
- Updated dependencies [a45061e64]
- Updated dependencies [1d607a0f8]
- Updated dependencies [fe3729518]
- Updated dependencies [934b0b62a]
- Updated dependencies [c0e00548f]
  - @hyperdx/api@2.49.0
  - @hyperdx/common-utils@0.38.0

## @hyperdx/otel-collector@2.49.0

## @hyperdx/common-utils@0.38.0

### Minor Changes

- c0e00548f: feat: add a "Compatibility mode for seeking" setting to session sources. When on, the replay player seeks without rrweb's virtual DOM, which keeps pages styled with CSS-in-JS libraries such as Emotion from losing their styles after a forward jump.

### Patch Changes

- b61b04f05: fix: clickstack_describe_source returns column value samples (`lowCardinalityValues`) for sources with a KV rollup table, and reports `samplingWarnings` when sampling returns nothing instead of claiming the values are real. `tcFromSource` now rejects hydrated Mongoose documents at compile time.
- 15efc0595: Escape values and field names in generated Lucene filters
- 934b0b62a: Quote table and field identifiers and escape filter values in generated queries

## @hyperdx/api@2.49.0

### Minor Changes

- a45061e64: feat: Add `clickstack_delete_alert` and `clickstack_delete_saved_search` MCP tools so agents can delete alerts and saved searches without calling the REST API
- c0e00548f: feat: add a "Compatibility mode for seeking" setting to session sources. When on, the replay player seeks without rrweb's virtual DOM, which keeps pages styled with CSS-in-JS libraries such as Emotion from losing their styles after a forward jump.

### Patch Changes

- 616d0ef1d: fix(mcp): return column comments and materialized expressions from clickstack_describe_source, and steer raw SQL toward materialized columns instead of map keys
- b61b04f05: fix: clickstack_describe_source returns column value samples (`lowCardinalityValues`) for sources with a KV rollup table, and reports `samplingWarnings` when sampling returns nothing instead of claiming the values are real. `tcFromSource` now rejects hydrated Mongoose documents at compile time.
- 1d607a0f8: fix(mcp): keep PromQL results with many series under the response size limit

  `clickstack_promql` and `clickstack_query_tile` on a PromQL tile kept the labels of every series after cutting the rows, so a query matching a few thousand series returned several MB instead of about 50,000 chars. The result now keeps the rows that fit together with the labels of the series they name, notes when the last series is cut partway, and suggests aggregating with `sum by ()` and ranking with `topk()` to see the series that matter.

- fe3729518: fix(mcp): apply the top-level `where` of `clickstack_table` and `clickstack_timeseries` to every select item, even when an item's own `where` uses a different language. Previously that item silently counted rows from every service, and the response carried a `warnings` array saying so; that array is no longer returned.
- 934b0b62a: Quote table and field identifiers and escape filter values in generated queries
- Updated dependencies [b61b04f05]
- Updated dependencies [15efc0595]
- Updated dependencies [934b0b62a]
- Updated dependencies [c0e00548f]
  - @hyperdx/common-utils@0.38.0
