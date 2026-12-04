# Metabase 61.2

[Official changelog](https://www.metabase.com/changelog/61#metabase-612)

## Upgrading | 61.2

### Metabase Open Source | 61.2

- Docker image: [`metabase/metabase:v0.61.2.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.61.2.x/metabase.jar)

### Metabase Enterprise | 61.2

- Docker image: [`metabase/metabase-enterprise:v1.61.2.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.61.2.x/metabase.jar)

## Enhancements | 61.2

**Metabot**

- Show Metabot chat even when Metabot is not configures, and prompt the user to configure ([#72298](https://github.com/metabase/metabase/issues/72298))
- Show correct path for models in data source widget in Metabot chats ([#74185](https://github.com/metabase/metabase/issues/74185))
- Don’t shrink the button in query section of AI chats overview page ([#74159](https://github.com/metabase/metabase/issues/74159))

**Other**

- Hide empty Usage tracking section on Cloud Starter ([#74262](https://github.com/metabase/metabase/issues/74262))
- Improve Usage Analytics upsell in question/dashboard sidesheet ([#73933](https://github.com/metabase/metabase/issues/73933))

## Bug fixes | 61.2

**Administration**

- Cannot setup sandboxing with a SQL question via the UI ([#74290](https://github.com/metabase/metabase/issues/74290))
- Install in Cursor toggles switch instead of installing ([#74258](https://github.com/metabase/metabase/issues/74258))

**Embedding**

- Save button is left-aligned in notebook editor ([#73835](https://github.com/metabase/metabase/issues/73835))
