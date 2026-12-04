# Metabase 63.19

[Official changelog](https://www.metabase.com/changelog/63#metabase-6319)

## Upgrading | 63.19

### Metabase Open Source | 63.19

- Docker image: [`metabase/metabase:v0.63.19.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.63.19.x/metabase.jar)

### Metabase Enterprise | 63.19

- Docker image: [`metabase/metabase-enterprise:v1.63.19.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.63.19.x/metabase.jar)

## Enhancements | 63.19

### Administration

- Adds an ‘Upgrade now’ banner warning self-hosted admins when running a critically vulnerable Metabase version. [#82214](https://github.com/metabase/metabase/pull/82214)
- Add Action execution to Usage Analytics [#82257](https://github.com/metabase/metabase/pull/82257)

### Embedding

- Embedding SDK warns host apps still using React 18, since React 19 will soon be required [#82432](https://github.com/metabase/metabase/pull/82432)

## Bug fixes | 63.19

### Administration

- Fix Remote Sync so renaming or moving a synced collection updates repo paths for all its contents, not just the collection file [#82865](https://github.com/metabase/metabase/pull/82865)
- Fixes a permission bypass where a nested card’s parameter values_source_config.card_id could leak data from a private card the user couldn’t read [#82600](https://github.com/metabase/metabase/pull/82600)
- Fixes an issue that prevented non-admin users from creating alerts [#78101](https://github.com/metabase/metabase/issues/78101)
- Fixes SAML single logout for Auth0 by including `SessionIndex` in logout requests [#77837](https://github.com/metabase/metabase/issues/77837)

### Database

- Snowflake driver HTTP pool leak - blocks all queries until restart [#83093](https://github.com/metabase/metabase/issues/83093)
- Metabase incorrectly parses user-defined data type aliases, uses alias name instead of underlying type [#62335](https://github.com/metabase/metabase/issues/62335)
- Deleted and archived tables leave orphaned foreign key relationships which block Data Studio find and replace [#82615](https://github.com/metabase/metabase/issues/82615)

### Operation

- Adaptive caching strategy - “Minimum query duration” is ignored and every query gets cached [#78340](https://github.com/metabase/metabase/issues/78340)
- Caching - preemptive refresh re-warms the all-time most popular parameter variants, not the recent ones [#78341](https://github.com/metabase/metabase/issues/78341)

### Embedding

- Fixed custom actions from the mapQuestionClickActions plugin not appearing in EditableDashboard click action popover [#82832](https://github.com/metabase/metabase/pull/82832)
- Fixed InteractiveQuestion and StaticQuestion briefly showing the “run your code” empty state instead of a loader while the query is still resolving [#82693](https://github.com/metabase/metabase/pull/82693)
- Fix security issue where embedded dashboards could still serve data from archived (trashed) cards [#82529](https://github.com/metabase/metabase/pull/82529)
- Fixes SDK entity navigation dropping the click behavior filter when the target is a GUI (MBQL) question [#82409](https://github.com/metabase/metabase/pull/82409)

### AI

- Fixes a security issue where pgvector/semantic-search database credentials could be leaked in plain text in application logs. [#82930](https://github.com/metabase/metabase/pull/82930)

### Querying

- Fix blocked table’s ID being formatted with thousands separators in error messages, now shown as a plain number [#82772](https://github.com/metabase/metabase/pull/82772)
- SQL editor keystrokes ~2x slower than pre-54 (Ace) editor with large schemas; worse while results are displayed [#77377](https://github.com/metabase/metabase/issues/77377)

### Visualizations

- Fixes “Display as” dropdown options being cropped/cut off in chart settings popover [#79319](https://github.com/metabase/metabase/pull/79319)
- Subscription row charts fail with “Series not found” after category mappings are processed twice [#82654](https://github.com/metabase/metabase/issues/82654)

### Organization

- Fix 500 error from GET /api/collection on fresh instances with no Personal Collections yet [#83130](https://github.com/metabase/metabase/pull/83130)

### Uncategorized

- Fix docs sidebar link for “Agent-driven development” so it no longer redirects and highlights correctly [#82910](https://github.com/metabase/metabase/pull/82910)
