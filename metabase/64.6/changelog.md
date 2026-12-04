# Metabase 64.6

[Official changelog](https://www.metabase.com/changelog/64#metabase-646)

## Upgrading | 64.6

### Metabase Open Source | 64.6

- Docker image: [`metabase/metabase:v0.64.6.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.64.6.x/metabase.jar)

### Metabase Enterprise | 64.6

- Docker image: [`metabase/metabase-enterprise:v1.64.6.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.64.6.x/metabase.jar)

## Enhancements | 64.6

### Administration

- Password reset now requires a new password that differs from the current one. [#86023](https://github.com/metabase/metabase/pull/86023)
- Importing a Library collection exported in another language no longer fails with “Cannot update properties on a semantic layer collection”. [#86276](https://github.com/metabase/metabase/pull/86276)
- Bulk table updates now respect collection and field order settings, and some API errors return correct 4xx status codes instead of 500s. [#85311](https://github.com/metabase/metabase/pull/85311)

### Embedding

- Grant least access to newly added databases for all tenant users group [#86277](https://github.com/metabase/metabase/pull/86277)

### Other

- Security Center: support patch versions in advisories [#86349](https://github.com/metabase/metabase/pull/86349)

## Bug fixes | 64.6

### Administration

- `security-advisory-match` audit events contain no information [#86303](https://github.com/metabase/metabase/issues/86303)
- Email scanning services with URL scanning unsubscribe users from Metabase email subscriptions/alerts/notifications [#83690](https://github.com/metabase/metabase/issues/83690)
- Joining SQL-sandboxed tables that share field names fails [#74173](https://github.com/metabase/metabase/issues/74173)
- Users that log in with email+password and later use modular embedding or SSO can no longer reset passwords [#86197](https://github.com/metabase/metabase/issues/86197)
- Custom column order set in Table Metadata is reverted to database order on the next sync [#86100](https://github.com/metabase/metabase/issues/86100)

### Database

- Oracle driver configuration: comma-separated hosts (host1,host2) are rejected since v64, breaking failover setups [#86190](https://github.com/metabase/metabase/issues/86190)

### AI

- Verified content still allows Metabot to use raw tables [#75242](https://github.com/metabase/metabase/issues/75242)

### Querying

- Frontend crashes on autocomplete search for card as data source in Native SQL Question [#86298](https://github.com/metabase/metabase/issues/86298)

### Dashboards

- Linked filter values use the wrong FK when two FKs point to the same table [#85225](https://github.com/metabase/metabase/issues/85225)
- String visualization cut in the Dashboard [#85061](https://github.com/metabase/metabase/issues/85061)
- Metric dimension picker omits base-type for model-calculated boolean field, causing HTTP 400 (v1.64.3.4) [#85634](https://github.com/metabase/metabase/issues/85634)

### Documents

- Linking to a document from a dashboard breaks remote sync and serialization imports [#86232](https://github.com/metabase/metabase/issues/86232)

### Visualizations

- Table cards with “Pivot table” on and more than 3 result columns render flat on v64 [#84401](https://github.com/metabase/metabase/issues/84401)
