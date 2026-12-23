# Metabase 64.12

[Official changelog](https://www.metabase.com/changelog/64#metabase-6412)

## Upgrading | 64.12

### Metabase Open Source | 64.12

- Docker image: [`metabase/metabase:v0.64.12.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.64.12.x/metabase.jar)

### Metabase Enterprise | 64.12

- Docker image: [`metabase/metabase-enterprise:v1.64.12.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.64.12.x/metabase.jar)

## Enhancements | 64.12

### Administration

- Admins can re-allow restricted database connection parameters, such as Athena’s ConnectionProvider, with the MB_ALLOW_CONNECTION_PARAMETERS environment variable or system property. [#89449](https://github.com/metabase/metabase/pull/89449)

### Performance

- Speeds up native questions that reference other questions by compiling each referenced card and looking up impersonation once per query run, and adds Prometheus metrics for app DB statements and results-cache activity. [#89026](https://github.com/metabase/metabase/pull/89026)

### Embedding

- Hardens embedded parameter handling, query error responses for sandboxed users, remap metadata, login attribute validation, and static-viz SVG rendering. [#89420](https://github.com/metabase/metabase/pull/89420)
- Warn SDK host apps running React below 19.2 in the SDK banner, console warning, admin notice, and embedding settings alert. [#89512](https://github.com/metabase/metabase/pull/89512)

### AI

- Metabot conversation history is not cached on Bedrock, so long conversations use too many tokens [#89399](https://github.com/metabase/metabase/pull/89399)
- Metabot supports Claude Opus 5.5 and Sonnet 5.5 across Anthropic, Bedrock, Azure, and Google Cloud, including structured output from JSON text replies. [#89519](https://github.com/metabase/metabase/pull/89519)
- Copilot Studio’s newer agents now receive standard MCP schemas, so execute_query accepts native query objects and optional arguments. [#89382](https://github.com/metabase/metabase/pull/89382)

### Querying

- Fix detection of columns from implicit joins when an earlier stage uses the same foreign key as an explicit join. [#89771](https://github.com/metabase/metabase/pull/89771)

## Bug fixes | 64.12

### Administration

- Metabase keeps booting when a database defined in the config file is unreachable [#89636](https://github.com/metabase/metabase/pull/89636)
- Cancelling a Cloud migration stops the scheduler and never restarts it [#84138](https://github.com/metabase/metabase/issues/84138)

### AI

- MCP: tool descriptions reference tools that were stripped from the same tools/list response [#82383](https://github.com/metabase/metabase/issues/82383)

### Querying

- Native editor database picker auto-selects the first database and closes when there are several databases [#86171](https://github.com/metabase/metabase/pull/86171)

### Visualizations

- Number and trend card titles use more of the available card width, long Number titles wrap to a second line on wider cards, and descriptions show in the title tooltip. [#88399](https://github.com/metabase/metabase/pull/88399)

### Other

- Transform job fails with Could not convert [#t ”…”] to class java.time.Instant! when the app DB is MySQL and the job pulls in an upstream transform [#89483](https://github.com/metabase/metabase/issues/89483)
