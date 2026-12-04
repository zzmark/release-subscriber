# Metabase 61.5

[Official changelog](https://www.metabase.com/changelog/61#metabase-615)

## Upgrading | 61.5

### Metabase Open Source | 61.5

- Docker image: [`metabase/metabase:v0.61.5.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.61.5.x/metabase.jar)

### Metabase Enterprise | 61.5

- Docker image: [`metabase/metabase-enterprise:v1.61.5.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.61.5.x/metabase.jar)

## Enhancements | 61.5

- CPU performance improvements ([#75553](https://github.com/metabase/metabase/issues/75553), [#75533](https://github.com/metabase/metabase/issues/75533))
- MCP canonical URL + OAuth proxy discovery to v61 (#75025, #75110) ([#75494](https://github.com/metabase/metabase/issues/75494))
- Report where MCP saves questions; default to personal collection ([#75491](https://github.com/metabase/metabase/issues/75491))
- Show clearer permission state on inaccessible metric pages ([#75068](https://github.com/metabase/metabase/issues/75068))

## Bug fixes | 61.5

**Administration**

- Password login can’t be disabled when OIDC is the only SSO provider ([#75252](https://github.com/metabase/metabase/issues/75252))

**Querying**

- Native SQL editor search ignores selected database ([#75757](https://github.com/metabase/metabase/issues/75757))
