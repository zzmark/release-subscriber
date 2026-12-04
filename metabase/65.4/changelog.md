# Metabase 65.4

Source: [Official changelog](https://www.metabase.com/changelog/65#metabase-654)

## Upgrading | 65.4

### Metabase Open Source | 65.4

- Docker image: [`metabase/metabase:v0.65.4.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.65.4.x/metabase.jar)

### Metabase Enterprise | 65.4

- Docker image: [`metabase/metabase-enterprise:v1.65.4.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.65.4.x/metabase.jar)

## Enhancements | 65.4

### Administration

- Improves the remote sync admin setup experience and the Data Studio remote sync modal. [#86397](https://github.com/metabase/metabase/pull/86397)
- Improves the remote sync admin setup experience and the Data Studio remote sync modal. [#86397](https://github.com/metabase/metabase/pull/86397)
- Importing a Library collection exported in another language no longer fails with “Cannot update properties on a semantic layer collection”. [#86276](https://github.com/metabase/metabase/pull/86276)

### Embedding

- Grant least access to newly added databases for all tenant users group [#86277](https://github.com/metabase/metabase/pull/86277)
- Add data app creation guidance and repository links [#86082](https://github.com/metabase/metabase/pull/86082)

### AI

- Metabot answers appear promptly instead of minutes later; keyboard shortcuts run the latest callback and `r` cancels a running query. [#86703](https://github.com/metabase/metabase/pull/86703)

### Querying

- Auto-select a database only when it is the only enabled one [#86171](https://github.com/metabase/metabase/pull/86171)

### Visualizations

- Number and Trend card values that don’t fit the card are truncated, and dashboard cards no longer change their shadow on hover. [#84599](https://github.com/metabase/metabase/pull/84599)

### Organization

- Drop Dashboards from the Library [#86523](https://github.com/metabase/metabase/pull/86523)

### UI polish

- Transforms in the dependency graph panel no longer show an empty “0 fields” section. [#86219](https://github.com/metabase/metabase/pull/86219)

### Other

- Security Center: support patch versions in advisories [#86349](https://github.com/metabase/metabase/pull/86349)

## Bug fixes | 65.4

### Administration

- `security-advisory-match` audit events contain no information [#86303](https://github.com/metabase/metabase/issues/86303)
- Email scanning services with URL scanning unsubscribe users from Metabase email subscriptions/alerts/notifications [#83690](https://github.com/metabase/metabase/issues/83690)
- Joining SQL-sandboxed tables that share field names fails [#74173](https://github.com/metabase/metabase/issues/74173)
- Users that log in with email+password and later use modular embedding or SSO can no longer reset passwords [#86197](https://github.com/metabase/metabase/issues/86197)
- Moving or creating cards, documents, collections in the root collection now requires write permission on the root collection. [#86225](https://github.com/metabase/metabase/pull/86225)
- Custom column order set in Table Metadata is reverted to database order on the next sync [#86100](https://github.com/metabase/metabase/issues/86100)

### Database

- Oracle driver configuration: comma-separated hosts (host1,host2) are rejected since v64, breaking failover setups [#86190](https://github.com/metabase/metabase/issues/86190)

### AI

- Verified content still allows Metabot to use raw tables [#75242](https://github.com/metabase/metabase/issues/75242)

### Querying

- Frontend crashes on autocomplete search for card as data source in Native SQL Question [#86298](https://github.com/metabase/metabase/issues/86298)

### Dashboards

- String visualization cut in the Dashboard [#85061](https://github.com/metabase/metabase/issues/85061)
- Linked filter values use the wrong FK when two FKs point to the same table [#85225](https://github.com/metabase/metabase/issues/85225)
- Metric dimension picker omits base-type for model-calculated boolean field, causing HTTP 400 (v1.64.3.4) [#85634](https://github.com/metabase/metabase/issues/85634)

### Documents

- Linking to a document from a dashboard breaks remote sync and serialization imports [#86232](https://github.com/metabase/metabase/issues/86232)

### Visualizations

- Table cards with “Pivot table” on and more than 3 result columns render flat on v64 [#84401](https://github.com/metabase/metabase/issues/84401)

### UI polish

- In v65 some Whitelabelling elements (color branding) gets different colors than in v64 [#84368](https://github.com/metabase/metabase/issues/84368)
