# Metabase 65.11

[Official changelog](https://www.metabase.com/changelog/65#metabase-6511)

## Upgrading | 65.11

### Metabase Open Source | 65.11

- Docker image: [`metabase/metabase:v0.65.11.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.65.11.x/metabase.jar)

### Metabase Enterprise | 65.11

- Docker image: [`metabase/metabase-enterprise:v1.65.11.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.65.11.x/metabase.jar)

## Enhancements | 65.11

### Administration

- Saved SMTP passwords are reused only when the host, port, security mode and username are unchanged. [#90658](https://github.com/metabase/metabase/pull/90658)
- Security Center is now available on trial subscriptions. [#90322](https://github.com/metabase/metabase/pull/90322)
- Add admin-write-public-read setting visibility and refuse disabled password login earlier [#89661](https://github.com/metabase/metabase/pull/89661)

### Database

- Upgrades the Snowflake JDBC driver to 4.4.1 to address a security vulnerability, and validates the workload identity host against network policy. [#90112](https://github.com/metabase/metabase/pull/90112)

### Embedding

- Data apps no longer crash on load when CommonJS dependencies, such as Base UI, SWR, react-redux or recharts, require React. [#90254](https://github.com/metabase/metabase/pull/90254)
- Data apps no longer crash when using UI libraries like shadcn/ui that rely on keyboard handling, such as selects, menus, dialogs and comboboxes. [#90198](https://github.com/metabase/metabase/pull/90198)

### AI

- Metabot now separates saved metadata, sample values, and SQL from user instructions, reducing the risk of prompt injection through data. [#90075](https://github.com/metabase/metabase/pull/90075)

## Bug fixes | 65.11

### Administration

- Env var with alphanumeric segment gets mistranslated and shows as unset or reads wrong value [#83713](https://github.com/metabase/metabase/issues/83713)

### Performance

- Query-execution log export loads a whole month into memory and OOM-kills pods [#90006](https://github.com/metabase/metabase/pull/90006)
