# Metabase 62.4

[Official changelog](https://www.metabase.com/changelog/62#metabase-624)

## Upgrading | 62.4

### Metabase Open Source | 62.4

- Docker image: [`metabase/metabase:v0.62.4.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.62.4.x/metabase.jar)

### Metabase Enterprise | 62.4

- Docker image: [`metabase/metabase-enterprise:v1.62.4.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.62.4.x/metabase.jar)

## Enhancements | 62.4

**AI**

- Show cached tokens in AI usage analytics ([#76847](https://github.com/metabase/metabase/issues/76847))
- Metabot no longer renders images in its markdown responses ([#76280](https://github.com/metabase/metabase/issues/76280))
- Improve the `read_resource` tool description so AI agents use it more reliably ([#76609](https://github.com/metabase/metabase/issues/76609))

**Other**

- Authenticate the Metabase CLI with OAuth ([#75451](https://github.com/metabase/metabase/issues/75451))

## Bug fixes | 62.4

**Database**

- v0.62.3.x migration `task_run_notification_id` fails on MySQL with “Truncated incorrect INTEGER value: ‘null’” ([#76465](https://github.com/metabase/metabase/issues/76465))
- v0.62.3 (and v0.62.2) doesn’t migrate successfully with MySQL 8.4 (revisited) ([#76510](https://github.com/metabase/metabase/issues/76510))

**Embedding**

- SDK: controlled `parameters` prop leaks into drill-through target dashboard, discarding click-behavior filter values ([#76511](https://github.com/metabase/metabase/issues/76511))
- Fatal error when editing the column title of a native SQL-based question rendered by the Modular Embedding SDK for React ([#76455](https://github.com/metabase/metabase/issues/76455))

**AI**

- Metabot generates invalid notebook queries ([#73676](https://github.com/metabase/metabase/issues/73676))
