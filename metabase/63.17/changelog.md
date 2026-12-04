# Metabase 63.17

[Official changelog](https://www.metabase.com/changelog/63#metabase-6317)

## Upgrading | 63.17

### Metabase Open Source | 63.17

- Docker image: [`metabase/metabase:v0.63.17.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.63.17.x/metabase.jar)

### Metabase Enterprise | 63.17

- Docker image: [`metabase/metabase-enterprise:v1.63.17.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.63.17.x/metabase.jar)

## Enhancements | 63.17

### Administration

- Add MB_DISABLE_LEGACY_STARTUP_ENCRYPTION to refuse startup instead of encrypting legacy plaintext [#82097](https://github.com/metabase/metabase/pull/82097)
- Read-check the transform in GET /api/transform/run/:run-id [#81761](https://github.com/metabase/metabase/pull/81761)
- Warn when startup encrypts legacy plaintext, and make migrations leave none behind [#81898](https://github.com/metabase/metabase/pull/81898)
- Store setting values encrypted under the setting’s name [#81751](https://github.com/metabase/metabase/pull/81751)
- only derive site-url from authenticated superuser requests [#81130](https://github.com/metabase/metabase/pull/81130)

### Database

- Show an error when attempting to change transform’s target table to one of its source tables [#81676](https://github.com/metabase/metabase/pull/81676)

### Performance

- Optimize fix-sql-params regex [#81893](https://github.com/metabase/metabase/pull/81893)
- Don’t hit DWH server when no parameters are being set [#81727](https://github.com/metabase/metabase/pull/81727)

### Operation

- Show errors from the body of http 500 responses to users [#74693](https://github.com/metabase/metabase/pull/74693)
- Migrate H2 -> SQLite sample db even when we’re in new-install mode [#81596](https://github.com/metabase/metabase/pull/81596)
- Escape LIKE metacharacters in user-supplied search strings [#81161](https://github.com/metabase/metabase/pull/81161)

### Embedding

- Clean up embedding settings [#81452](https://github.com/metabase/metabase/pull/81452)

### AI

- Respect sandboxing, impersonation, and routing in Metabot metadata [#81769](https://github.com/metabase/metabase/pull/81769)

## Bug fixes | 63.17

### Administration

- JWT admin settings page Crashes Group Sync has many mappings [#81838](https://github.com/metabase/metabase/issues/81838)
- Validate LDAP server certificates and normalize synced attributes [#81039](https://github.com/metabase/metabase/pull/81039)

### Database

- Invalid mapping (`$project`) of nested fields in joined (`$lookup`) collection in MongoDB [#81546](https://github.com/metabase/metabase/issues/81546)
- Enforce single-statement impersonated queries on all sql-jdbc drivers [#81653](https://github.com/metabase/metabase/pull/81653)
- BigQuery CSV exports of wide results are ~2.3x slower in v0.60.12 than v0.53.9.5 [#79273](https://github.com/metabase/metabase/issues/79273)
- MongoDB table not pre-selected after converting to native query [#80725](https://github.com/metabase/metabase/issues/80725)
- SQL Server driver always sends instanceName, breaking connections to Microsoft Fabric / Synapse serverless [#81270](https://github.com/metabase/metabase/issues/81270)

### Operation

- Metabase Initialization Fails when Jar is in a path that Contains a Space [#81733](https://github.com/metabase/metabase/issues/81733)

### Embedding

- Stale session cookie overrides valid embed session header [#81132](https://github.com/metabase/metabase/issues/81132)

### AI

- Metabot can be used to open the SQL editor for users without native question permissions [#80290](https://github.com/metabase/metabase/issues/80290)

### Querying

- Filter linking not available for field with FK relationship in MongoDB after upgrade to v1.63.13/v1.63.14 [#80557](https://github.com/metabase/metabase/issues/80557)
- Time Grouping Filter on Dashboard matches to wrong field on Question if field used in join and summary [#80098](https://github.com/metabase/metabase/issues/80098)
- Missing desired-alias->escaped when joining two sandboxed tables with shared column name [#70233](https://github.com/metabase/metabase/issues/70233)
- Using :: to cast values in postgres native queries generates an error on SQLGlot parsing [#81373](https://github.com/metabase/metabase/issues/81373)
- Redshift: ‘true’ treated as boolean and fails on character varying comparison (operator does not exist: character varying = boolean) [#80004](https://github.com/metabase/metabase/issues/80004)
- Model custom column name does not persist in saved questions [#65532](https://github.com/metabase/metabase/issues/65532)
