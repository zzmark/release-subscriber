# Metabase 65.10

[Official changelog](https://www.metabase.com/changelog/65#metabase-6510)

## Upgrading | 65.10

### Metabase Open Source | 65.10

- Docker image: [`metabase/metabase:v0.65.10.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.65.10.x/metabase.jar)

### Metabase Enterprise | 65.10

- Docker image: [`metabase/metabase-enterprise:v1.65.10.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.65.10.x/metabase.jar)

## Enhancements | 65.10

### Administration

- Stop the setup guide from overwriting another group’s sandbox [#87999](https://github.com/metabase/metabase/pull/87999)
- Admins can re-allow restricted database connection parameters, such as Athena’s ConnectionProvider, using the MB_ALLOW_CONNECTION_PARAMETERS environment variable or system property. [#89449](https://github.com/metabase/metabase/pull/89449)

### Performance

- Speeds up native questions that reference other questions by compiling each referenced card and looking up impersonation once per query run, and adds Prometheus metrics for app DB statements and results-cache activity. [#89026](https://github.com/metabase/metabase/pull/89026)

### Embedding

- Hardens embedded parameter handling, query error responses for sandboxed users, remap metadata, login attribute validation, and static-viz SVG rendering. [#89420](https://github.com/metabase/metabase/pull/89420)
- [v65] Warn SDK hosts on React below 19.2 (GRO-1236) [#89506](https://github.com/metabase/metabase/pull/89506)

### AI

- Metabot caches the conversation history on Amazon Bedrock, so long conversations use far fewer uncached input tokens [#89399](https://github.com/metabase/metabase/pull/89399)

### Querying

- Fix detection of columns from implicit joins when an earlier stage uses the same foreign key as an explicit join. [#89771](https://github.com/metabase/metabase/pull/89771)

### Visualizations

- Number and trend card titles use more of the available card width, long Number titles wrap to a second line on wider cards, and descriptions show in the title tooltip. [#88399](https://github.com/metabase/metabase/pull/88399)

## Bug fixes | 65.10

### Querying

- Fix invalid queries when a later stage references an implicit join hidden by a previous summarization stage [#89432](https://github.com/metabase/metabase/pull/89432)

### Other

- Transform job fails with Could not convert [#t ”…”] to class java.time.Instant! when the app DB is MySQL and the job pulls in an upstream transform [#89483](https://github.com/metabase/metabase/issues/89483)
