# Metabase 61.7

[Official changelog](https://www.metabase.com/changelog/61#metabase-617)

## Upgrading | 61.7

### Metabase Open Source | 61.7

- Docker image: [`metabase/metabase:v0.61.7.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.61.7.x/metabase.jar)

### Metabase Enterprise | 61.7

- Docker image: [`metabase/metabase-enterprise:v1.61.7.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.61.7.x/metabase.jar)

## Enhancements | 61.7

**AI**

- Performance improvements for Metabot when working with large databases ([#76944](https://github.com/metabase/metabase/issues/76944), [#76588](https://github.com/metabase/metabase/issues/76588))
- The MCP server’s `create_question` and `create_dashboard` tools can now save to the root collection when given an explicit null collection, instead of silently saving to your personal collection ([#75727](https://github.com/metabase/metabase/issues/75727))

**Other**

- Updated bundled dependencies to pick up upstream security fixes, including the Apache HTTP client libraries, c3p0, Jackson, Netty, OpenTelemetry, and the dompurify, js-yaml, and markdown-it frontend libraries ([#77204](https://github.com/metabase/metabase/issues/77204), [#77000](https://github.com/metabase/metabase/issues/77000), [#76980](https://github.com/metabase/metabase/issues/76980), [#76899](https://github.com/metabase/metabase/issues/76899), [#76533](https://github.com/metabase/metabase/issues/76533), [#76531](https://github.com/metabase/metabase/issues/76531), [#76530](https://github.com/metabase/metabase/issues/76530), [#76529](https://github.com/metabase/metabase/issues/76529))

## Bug fixes | 61.7

**Administration**

- Usage Analytics may break after upgrade ([#76421](https://github.com/metabase/metabase/issues/76421))

**Organization**

- Can’t add comment to a document when mentioning another chart ([#70536](https://github.com/metabase/metabase/issues/70536))
