# Metabase 62.3

[Official changelog](https://www.metabase.com/changelog/62#metabase-623)

## Upgrading | 62.3

### Metabase Open Source | 62.3

- Docker image: [`metabase/metabase:v0.62.3.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.62.3.x/metabase.jar)

### Metabase Enterprise | 62.3

- Docker image: [`metabase/metabase-enterprise:v1.62.3.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.62.3.x/metabase.jar)

## Enhancements | 62.3

**AI**

- Fix sensible visualization options in MCP Apps visualization selector ([#75876](https://github.com/metabase/metabase/issues/75876))
- Rename switch for MCP inline charts in admin settings ([#75859](https://github.com/metabase/metabase/issues/75859))
- Make SQL guardrail skills always-on to avoid redundant tool calls ([#76176](https://github.com/metabase/metabase/issues/76176))
- Respect explicit null collection_id in MCP creation ([#75727](https://github.com/metabase/metabase/issues/75727))

**Other**

- Add search debug API to explain why an entity is missing from results ([#76233](https://github.com/metabase/metabase/issues/76233))
- Admin notifications group by notification id not card id ([#75928](https://github.com/metabase/metabase/issues/75928))
- Update misleading copy on transforms upsell page ([#74938](https://github.com/metabase/metabase/issues/74938))

## Bug fixes | 62.3

**Administration**

- MySQL/PlanetScale — upgrading to 1.62 marks all tables inactive; GUI questions fail ([#75929](https://github.com/metabase/metabase/issues/75929))
- Creating and browsing tenant sub-collections is broken on 62 ([#75968](https://github.com/metabase/metabase/issues/75968))

**Organization**

- Search results sorting degradation after recent changes ([#76174](https://github.com/metabase/metabase/issues/76174))
