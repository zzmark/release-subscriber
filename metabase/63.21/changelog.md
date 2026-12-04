# Metabase 63.21

[Official changelog](https://www.metabase.com/changelog/63#metabase-6321)

## Upgrading | 63.21

### Metabase Open Source | 63.21

- Docker image: [`metabase/metabase:v0.63.21.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.63.21.x/metabase.jar)

### Metabase Enterprise | 63.21

- Docker image: [`metabase/metabase-enterprise:v1.63.21.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.63.21.x/metabase.jar)

## Enhancements | 63.21

### Administration

- Add EOL banners to the Updates settings page and Security Center [#83276](https://github.com/metabase/metabase/pull/83276)
- Allow configuring readable/writable paths [#81794](https://github.com/metabase/metabase/pull/81794)
- Redesigned the SAML and OIDC settings pages [#81833](https://github.com/metabase/metabase/issues/81833)

### Database

- Apply the configured path settings to SQLite database files [#83497](https://github.com/metabase/metabase/pull/83497)

## Bug fixes | 63.21

### Administration

- Better sandbox config validation [#84315](https://github.com/metabase/metabase/pull/84315)
- Track ex-info API data better [#83774](https://github.com/metabase/metabase/pull/83774)
- Stop copying sessions in load-from-h2 and dump-to-h2 [#83914](https://github.com/metabase/metabase/pull/83914)
- Better sqlite serialization validation [#83791](https://github.com/metabase/metabase/pull/83791)
- Improve result_metadata handling [#84195](https://github.com/metabase/metabase/pull/84195)
- Report sandboxing and impersonation policies regardless of feature availability [#83788](https://github.com/metabase/metabase/pull/83788)
- After uploading a CSV on a specific granted schema, permissions to upload CSVs are then lost [#70292](https://github.com/metabase/metabase/issues/70292)

### Database

- Exclude routed users from indexed-entity search results [#82702](https://github.com/metabase/metabase/pull/82702)

### Querying

- Be selective about metadata flowing from columns into aggregations [#83416](https://github.com/metabase/metabase/issues/83416)
- Improve query error responses and logs [#84585](https://github.com/metabase/metabase/pull/84585)
- Make returned-columns ignore :fields when summary exists [#83820](https://github.com/metabase/metabase/issues/83820)
- Track sensitive columns in query middleware [#83593](https://github.com/metabase/metabase/pull/83593)
- Strip native_form from query responses when unneeded [#83807](https://github.com/metabase/metabase/pull/83807)
- Limit pivot breakout combinations [#83882](https://github.com/metabase/metabase/pull/83882)

### Visualizations

- Gdgt-3328 importing a collection breaks active custom visualizations [#83808](https://github.com/metabase/metabase/issues/83808)
