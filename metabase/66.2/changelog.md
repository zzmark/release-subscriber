# Metabase 66.2

[Official changelog](https://www.metabase.com/changelog/66#metabase-662)

## Upgrading | 66.2

### Metabase Open Source | 66.2

- Docker image: [`metabase/metabase:v0.66.2.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.66.2.x/metabase.jar)

### Metabase Enterprise | 66.2

- Docker image: [`metabase/metabase-enterprise:v1.66.2.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.66.2.x/metabase.jar)

## Enhancements | 66.2

### Administration

- Security Center flags an advisory as impacting the instance when the current version is outside the affected ranges [#88719](https://github.com/metabase/metabase/issues/88719)
- Transforms UI now uses backend permission flags, so tabs, create menus, jobs, tags, Python library and table metadata links reflect what you can actually do. [#89710](https://github.com/metabase/metabase/pull/89710)
- Add admin-only API endpoints that convert a query to its external (serialized) form and back, usable by data apps. [#90136](https://github.com/metabase/metabase/pull/90136)
- Serialized entities without a creator now default to the importing user, and imports no longer change the creator of existing rows. [#90386](https://github.com/metabase/metabase/pull/90386)
- Serialization import refuses entity IDs that aren’t valid NanoIDs, and a new lint API checks export archives without loading them. [#90122](https://github.com/metabase/metabase/pull/90122)
- Add admin-write-public-read setting visibility and refuse disabled password login earlier [#89661](https://github.com/metabase/metabase/pull/89661)

### Embedding

- Data apps no longer crash on load when a CommonJS dependency requires React [#90254](https://github.com/metabase/metabase/pull/90254)

### Querying

- Add admin-only API endpoints that convert a query to its external (serialized) form and back, usable by data apps. [#90136](https://github.com/metabase/metabase/pull/90136)
- Formulas with auto-generated names now get renamed when a custom column or formula they refer to is renamed or edited. [#89619](https://github.com/metabase/metabase/pull/89619)

### Documents

- Keep document undo working after a save [#90563](https://github.com/metabase/metabase/pull/90563)

### Organization

- Metric dimension lists are computed on read and stored in a single column only after a user edits them; exports include curated_dimensions and imports ignore card_schema. [#90417](https://github.com/metabase/metabase/pull/90417)
- [1 of 2] Keep the root collections of always-synced namespaces read-only [#89867](https://github.com/metabase/metabase/pull/89867)

### Other

- Keep syncing the Library and transforms only where v65 did [#90453](https://github.com/metabase/metabase/pull/90453)
- Show test fixtures in Data Studio [#89558](https://github.com/metabase/metabase/pull/89558)
- Put data tests and test fixtures in the dependency graph [#89579](https://github.com/metabase/metabase/pull/89579)
- Data apps no longer crash when using UI libraries with keyboard accessibility, such as shadcn/ui selects, menus, and dialogs [#90198](https://github.com/metabase/metabase/pull/90198)

## Bug fixes | 66.2

### Administration

- Env var with alphanumeric segment gets mistranslated and shows as unset or reads wrong value [#83713](https://github.com/metabase/metabase/issues/83713)

### Database

- Remote Sync: a field first created by a pull gets no `has_field_values`, so its filters are stuck as a search box (and can’t be fixed on a read-only instance when the table is published) [#89711](https://github.com/metabase/metabase/issues/89711)
- Upgrade Snowflake JDBC thin to 4.4.1 for CVE-2026-114456 [#90112](https://github.com/metabase/metabase/pull/90112)

### Performance

- Query-execution log export loads a whole month into memory and OOM-kills pods [#90006](https://github.com/metabase/metabase/pull/90006)
