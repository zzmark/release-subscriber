# Metabase 55.x

- [Official changelog](https://www.metabase.com/changelog/55)
- [Version support](https://www.metabase.com/version-support)
- Release date: `2025-06-02` | End of life (EOL): `2026-05-31`
- Consolidated releases (26, newest first): `55.24`, `55.23`, `55.22`, `55.21`, `55.20`, `55.19`, `55.18`, `55.17`, `55.16`, `55.15`, `55.14`, `55.13`, `55.12`, `55.11`, `55.10`, `55.9`, `55.8.4`, `55.8.3`, `55.8`, `55.7`, `55.6`, `55.5`, `55.4`, `55.3`, `55.2`, `55.1`

## Metabase 55.24

[Official changelog](https://www.metabase.com/changelog/55#metabase-5524)

### Upgrading | 55.24

#### Metabase Open Source | 55.24

- Docker image: [`metabase/metabase:v0.55.24.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.55.24.x/metabase.jar)

#### Metabase Enterprise | 55.24

- Docker image: [`metabase/metabase-enterprise:v1.55.24.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.55.24.x/metabase.jar)

### Enhancements | 55.24

- Backport 55: Flatten drivers into uberjar + fix non-AOT driver packaging ([#73602](https://github.com/metabase/metabase/issues/73602))

## Metabase 55.23

[Official changelog](https://www.metabase.com/changelog/55#metabase-5523)

### Upgrading | 55.23

#### Metabase Open Source | 55.23

- Docker image: [`metabase/metabase:v0.55.23.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.55.23.x/metabase.jar)

#### Metabase Enterprise | 55.23

- Docker image: [`metabase/metabase-enterprise:v1.55.23.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.55.23.x/metabase.jar)

### Enhancements | 55.23

**Other**

- [55] Sanitize database details during serialization import ([#71311](https://github.com/metabase/metabase/issues/71311)) ([#71326](https://github.com/metabase/metabase/issues/71326))
- Sanitize database details during serialization import ([#71311](https://github.com/metabase/metabase/issues/71311))

## Metabase 55.22

[Official changelog](https://www.metabase.com/changelog/55#metabase-5522)

### Upgrading | 55.22

#### Metabase Open Source | 55.22

- Docker image: [`metabase/metabase:v0.55.22.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.55.22.x/metabase.jar)

#### Metabase Enterprise | 55.22

- Docker image: [`metabase/metabase-enterprise:v1.55.22.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.55.22.x/metabase.jar)

### Enhancements | 55.22

- [Backport 55] Parameterize runners ([#71255](https://github.com/metabase/metabase/issues/71255))
- Sanitize database details during serialization import ([#71311](https://github.com/metabase/metabase/issues/71311))

## Metabase 55.21

[Official changelog](https://www.metabase.com/changelog/55#metabase-5521)

### Upgrading | 55.21

#### Metabase Open Source | 55.21

- Docker image: [`metabase/metabase:v0.55.21.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.55.21.x/metabase.jar)

#### Metabase Enterprise | 55.21

- Docker image: [`metabase/metabase-enterprise:v1.55.21.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.55.21.x/metabase.jar)

### Enhancements | 55.21

- Ring middleware for public sharing endpoints ([#70153](https://github.com/metabase/metabase/issues/70153))

## Metabase 55.20

[Official changelog](https://www.metabase.com/changelog/55#metabase-5520)

**If you are running a v55 point version prior to 55.20, please upgrade your Metabase to the latest version immediately**. Metabase point versions 55.20, 56.20, 57.13, and 58.7 **fix a [critical security issue](https://github.com/metabase/metabase/security/advisories/GHSA-vcj8-rcm8-gfj9)**. For more details, see our post on the [Security update](https://www.metabase.com/blog/security-vulnerability).

### Upgrading | 55.20

#### Metabase Open Source | 55.20

- Docker image: [`metabase/metabase:v0.55.20.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.55.20.x/metabase.jar)

#### Metabase Enterprise | 55.20

- Docker image: [`metabase/metabase-enterprise:v1.55.20.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.55.20.x/metabase.jar)

### Enhancements | 55.20

- Avoid DDL races in redshift sync (relation does not exist error) ([#65546](https://github.com/metabase/metabase/issues/65546))
- Add flag to skip search reindexing on import ([#65537](https://github.com/metabase/metabase/issues/65537))
- Don’t count app-db not setup errors in circuit breaker ([#65302](https://github.com/metabase/metabase/issues/65302))
- manual backport of grace period ([#65173](https://github.com/metabase/metabase/issues/65173)) ([#65247](https://github.com/metabase/metabase/issues/65247))
- Create search index table in own connection ([#65166](https://github.com/metabase/metabase/issues/65166))
- Fix the hard coded store api url in billing ([#65135](https://github.com/metabase/metabase/issues/65135))
- Additional error handling in appdb reindexing ([#65013](https://github.com/metabase/metabase/issues/65013))
- Fix devcontainer deprecated apt-keys call ([#64879](https://github.com/metabase/metabase/issues/64879))
- Fix some indexing race conditions ([#64783](https://github.com/metabase/metabase/issues/64783))

### Bug fixes | 55.20

**Organization**

- Getting search_index__ errors in logs which seem to have also broke an instance on the cloud from starting ([#64872](https://github.com/metabase/metabase/issues/64872))
- Startup fails during analytics load on v56 upgrade ([#63830](https://github.com/metabase/metabase/issues/63830))

**Visualization**

- Event not shown on chart ([#56290](https://github.com/metabase/metabase/issues/56290))

## Metabase 55.19

[Official changelog](https://www.metabase.com/changelog/55#metabase-5519)

### Upgrading | 55.19

#### Metabase Open Source | 55.19

- Docker image: [`metabase/metabase:v0.55.19.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.55.19.x/metabase.jar)

#### Metabase Enterprise | 55.19

- Docker image: [`metabase/metabase-enterprise:v1.55.19.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.55.19.x/metabase.jar)

### Bug fixes | 55.19

- Can’t use card actions on very small dashboard cards ([#64492](https://github.com/metabase/metabase/issues/64492))
- Text between two variables in dashboard text boxes is only shown when the variable has a value ([#63866](https://github.com/metabase/metabase/issues/63866))

## Metabase 55.18

[Official changelog](https://www.metabase.com/changelog/55#metabase-5518)

### Upgrading | 55.18

#### Metabase Open Source | 55.18

- Docker image: [`metabase/metabase:v0.55.18.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.55.18.x/metabase.jar)

#### Metabase Enterprise | 55.18

- Docker image: [`metabase/metabase-enterprise:v1.55.18.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.55.18.x/metabase.jar)

### Enhancements | 55.18

- Fix can’t drill SQL questions in embedding SDK ([#64083](https://github.com/metabase/metabase/issues/64083))
- fix: validate ldap server email before save ([#62616](https://github.com/metabase/metabase/issues/62616))

## Metabase 55.17

[Official changelog](https://www.metabase.com/changelog/55#metabase-5517)

### Upgrading | 55.17

#### Metabase Open Source | 55.17

- Docker image: [`metabase/metabase:v0.55.17.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.55.17.x/metabase.jar)

#### Metabase Enterprise | 55.17

- Docker image: [`metabase/metabase-enterprise:v1.55.17.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.55.17.x/metabase.jar)

### Enhancements | 55.17

**Embedding**

- Reset colors when passing undefined to theme ([#63957](https://github.com/metabase/metabase/issues/63957))
- Don’t send new user login for SDK or Embedded Analytics JS ([#63883](https://github.com/metabase/metabase/issues/63883))

**Other**

- fix: correct filtering for internal collections ([#64065](https://github.com/metabase/metabase/issues/64065))
- Auto set template tags ([#63691](https://github.com/metabase/metabase/issues/63691))

### Bug fixes | 55.17

**Administration**

- Okta SCIM 2.0 user deactivation via PATCH fails with (path: null) error ([#64038](https://github.com/metabase/metabase/issues/64038))
- Clickhouse Sync Database Schema runs the same query for every table ([#63644](https://github.com/metabase/metabase/issues/63644))

**Database**

- Query cancellation fails for Trino with UnsupportedOperationException: isClosed in Starburst Driver ([#63731](https://github.com/metabase/metabase/issues/63731))
- Field filters don’t work on postgres enums ([#63537](https://github.com/metabase/metabase/issues/63537))

**Embedding**

- Static embedding does not load pin map tiles: unauthorized error ([#63687](https://github.com/metabase/metabase/issues/63687))
- SDK: wrong URL for Map tiles ([#63638](https://github.com/metabase/metabase/issues/63638))
- Static-embedded and publicly shared dashboards attempt to call /api/database and /api/query_metadata ([#63310](https://github.com/metabase/metabase/issues/63310))

**Operation**

- Error during deserialization: Failed to read file for NativeQuerySnippet ([#51901](https://github.com/metabase/metabase/issues/51901))

## Metabase 55.16

[Official changelog](https://www.metabase.com/changelog/55#metabase-5516)

### Upgrading | 55.16

#### Metabase Open Source | 55.16

- Docker image: [`metabase/metabase:v0.55.16.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.55.16.x/metabase.jar)

#### Metabase Enterprise | 55.16

- Docker image: [`metabase/metabase-enterprise:v1.55.16.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.55.16.x/metabase.jar)

### Enhancements | 55.16

**Embedding**

- feat(sdk): native questions should hide filter and summarize from toolbar ([#63082](https://github.com/metabase/metabase/issues/63082))
- fix(sdk): prevent double scrollbars in sdk dashboards ([#62962](https://github.com/metabase/metabase/issues/62962))

**Other**

- update Metabot AI terms link ([#63370](https://github.com/metabase/metabase/issues/63370)))
- [Metabot] Add `available_actions` to metabot context ([#62464](https://github.com/metabase/metabase/issues/62464))

### Bug fixes | 55.16

- Usage Analytics, Metabase Metrics collection questions fail with MySQL:8.0.28 ([#61331](https://github.com/metabase/metabase/issues/61331))
- Select component scrollbar issues ([#61189](https://github.com/metabase/metabase/issues/61189))

## Metabase 55.15

[Official changelog](https://www.metabase.com/changelog/55#metabase-5515)

### Upgrading | 55.15

#### Metabase Open Source | 55.15

- Docker image: [`metabase/metabase:v0.55.15.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.55.15.x/metabase.jar)

#### Metabase Enterprise | 55.15

- Docker image: [`metabase/metabase-enterprise:v1.55.15.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.55.15.x/metabase.jar)

### Enhancements | 55.15

- Ignore case when offering metabot purchase ([#62808](https://github.com/metabase/metabase/issues/62808))

## Metabase 55.14

[Official changelog](https://www.metabase.com/changelog/55#metabase-5514)

### Upgrading | 55.14

#### Metabase Open Source | 55.14

- Docker image: [`metabase/metabase:v0.55.14.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.55.14.x/metabase.jar)

#### Metabase Enterprise | 55.14

- Docker image: [`metabase/metabase-enterprise:v1.55.14.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.55.14.x/metabase.jar)

### Enhancements | 55.14

- Button in Metabase Admin section to purchase Metabot AI add-on ([#62513](https://github.com/metabase/metabase/issues/62513))

### Bug fixes | 55.14

**Database**

- Postgres Downloads Fail for Native SQL that Contains Functions with DDL Statements ([#61892](https://github.com/metabase/metabase/issues/61892))

**Embedding**

- The `save` button is not shown in some cases for the Interactive Question ([#62396](https://github.com/metabase/metabase/issues/62396))

## Metabase 55.13

[Official changelog](https://www.metabase.com/changelog/55#metabase-5513)

### Upgrading | 55.13

#### Metabase Open Source | 55.13

- Docker image: [`metabase/metabase:v0.55.13.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.55.13.x/metabase.jar)

#### Metabase Enterprise | 55.13

- Docker image: [`metabase/metabase-enterprise:v1.55.13.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.55.13.x/metabase.jar)

### Enhancements | 55.13

**Reporting**

- Send dashboard subscription with attachments only ([#61784](https://github.com/metabase/metabase/issues/61784))

**Metabot**

*Currently only available in private beta*

- [Metabot] User feedback ([#62048](https://github.com/metabase/metabase/issues/62048))

### Bug fixes | 55.13

**Embedding**

- Public dashboard embedding does not respect `background=false` setting ([#62391](https://github.com/metabase/metabase/issues/62391))
- Navigating away on embed before cards load freezes tab in Safari ([#62302](https://github.com/metabase/metabase/issues/62302))

**Other**

- Serialization load does a blocking search reindex ([#62308](https://github.com/metabase/metabase/issues/62308))
- Migration Error from 55.11 to 56.2 ([#62104](https://github.com/metabase/metabase/issues/62104))

### Under the Hood | 55.13

- Add an API endpoint to delete collections ([#61684](https://github.com/metabase/metabase/issues/61684))
- Skip running vertica tests entirely ([#62452](https://github.com/metabase/metabase/issues/62452))
- Test concurrent cluster lock creation, fix it for Postgres ([#62204](https://github.com/metabase/metabase/issues/62204))
- Docs - update generated docs script ([#62190](https://github.com/metabase/metabase/issues/62190))
- Update env var doc gen script ([#62068](https://github.com/metabase/metabase/issues/62068))
- Update channel test permission model ([#62015](https://github.com/metabase/metabase/issues/62015))

## Metabase 55.12

[Official changelog](https://www.metabase.com/changelog/55#metabase-5512)

### Upgrading | 55.12

#### Metabase Open Source | 55.12

- Docker image: [`metabase/metabase:v0.55.12.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.55.12.x/metabase.jar)

#### Metabase Enterprise | 55.12

- Docker image: [`metabase/metabase-enterprise:v1.55.12.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.55.12.x/metabase.jar)

### Enhancements | 55.12

- add snowflake csid as Metabase_Metabase ([#61866](https://github.com/metabase/metabase/issues/61866))

**Metabot**

*Currently only available in private beta*

- [Metabot] Remove non-streaming metabot code ([#61988](https://github.com/metabase/metabase/issues/61988))
- Check data permissions of result metadata columns ([#61740](https://github.com/metabase/metabase/issues/61740))
- Support markdown links in Metabot response ([#61732](https://github.com/metabase/metabase/issues/61732))

### Bug fixes | 55.12

**Embedding**

- Pivot Tables aren’t Styled Correctly in Dark Mode (Static Embedding) ([#61741](https://github.com/metabase/metabase/issues/61741))

**Organization**

- Revision history broken ([#61555](https://github.com/metabase/metabase/issues/61555))

**Reporting**

- SQL question missing new columns when downloading results ([#61337](https://github.com/metabase/metabase/issues/61337))

## Metabase 55.11

[Official changelog](https://www.metabase.com/changelog/55#metabase-5511)

### Upgrading | 55.11

#### Metabase Open Source | 55.11

- Docker image: [`metabase/metabase:v0.55.11.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.55.11.x/metabase.jar)

#### Metabase Enterprise | 55.11

- Docker image: [`metabase/metabase-enterprise:v1.55.11.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.55.11.x/metabase.jar)

### Enhancements | 55.11

- update snowflake’s commons-lang3 to clear out security issue ([#61656](https://github.com/metabase/metabase/issues/61656))
- /api/dashboard/save should use the submitter’s id as creator_id ([#61524](https://github.com/metabase/metabase/issues/61524))
- Created prototype API for dev work ([#61473](https://github.com/metabase/metabase/issues/61473))
- Download button should be always show instead of hovering to show ([#60478](https://github.com/metabase/metabase/issues/60478))

### Bug fixes | 55.11

**Administration**

- 403 thrown for non-admins when viewing question re: non-table-chart-generated ([#59050](https://github.com/metabase/metabase/issues/59050))
- Cannot create new collection in Metabase analytics / Custom reports ([#40138](https://github.com/metabase/metabase/issues/40138))

**Database**

- Querying array type column in SparkSQL broken ([#61588](https://github.com/metabase/metabase/issues/61588))
- Metabase can’t sync more than ~2500 tables in snowflake ([#60240](https://github.com/metabase/metabase/issues/60240))

**Organization**

- Can’t save a question with a whitespace-only description ([#58534](https://github.com/metabase/metabase/issues/58534))

**Reporting**

- Alerts on progress bars are being disabled automatically ([#61491](https://github.com/metabase/metabase/issues/61491))

**Visualization**

- “HTTP ERROR 400 Ambiguous URI empty” on /api/tiles request from dashboard created from xray ([#59984](https://github.com/metabase/metabase/issues/59984))
- Quotation marks appear around UUIDs in .xlsx downloads ([#57719](https://github.com/metabase/metabase/issues/57719))

## Metabase 55.10

[Official changelog](https://www.metabase.com/changelog/55#metabase-5510)

### Upgrading | 55.10

#### Metabase Open Source | 55.10

- Docker image: [`metabase/metabase:v0.55.10.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.55.10.x/metabase.jar)

#### Metabase Enterprise | 55.10

- Docker image: [`metabase/metabase-enterprise:v1.55.10.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.55.10.x/metabase.jar)

### Enhancements | 55.10

- Database Routing: BigQuery support ([#60025](https://github.com/metabase/metabase/issues/60025))
- Allow a width param for preview_card_png API endpoint ([#61348](https://github.com/metabase/metabase/issues/61348))

### Bug fixes | 55.10

**Database**

- Updating a private key for Snowflake results in an old key still being used ([#60441](https://github.com/metabase/metabase/issues/60441))

**Organization**

- Metabase tips box is unattractive (wrong font?) ([#59704](https://github.com/metabase/metabase/issues/59704))
- Questions in Dashboards Inaccessible from Notebook Editor until a Question is Saved to a Collection ([#56887](https://github.com/metabase/metabase/issues/56887))

**Querying**

- SQL editor suggestions clash with the query text due to transparent background ([#61087](https://github.com/metabase/metabase/issues/61087))

**Reporting**

- Hide this card if there are no results - option not available in visualizer ([#60757](https://github.com/metabase/metabase/issues/60757))

**Visualization**

- Formatting of time values is incorrect ([#57071](https://github.com/metabase/metabase/issues/57071))
- Hiding a series raises error: null is not an object (evaluating ‘e.removeChild’) in Safari ([#56249](https://github.com/metabase/metabase/issues/56249))

**Other**

- Missing `responses` field in OpenAPI spec, causes error in Scalar docs ([#61303](https://github.com/metabase/metabase/issues/61303))

## Metabase 55.9

[Official changelog](https://www.metabase.com/changelog/55#metabase-559)

### Upgrading | 55.9

#### Metabase Open Source | 55.9

- Docker image: [`metabase/metabase:v0.55.9.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.55.9.x/metabase.jar)

#### Metabase Enterprise | 55.9

- Docker image: [`metabase/metabase-enterprise:v1.55.9.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.55.9.x/metabase.jar)

### Enhancements | 55.9

**Administration**

- Sort currency options by name in table metadata ([#60794](https://github.com/metabase/metabase/issues/60794))

**Querying**

- Disable :case and :coalesce type-compatibility checks ([#61279](https://github.com/metabase/metabase/issues/61279))
- Allow supression of case and coalesce arg typechecks ([#61264](https://github.com/metabase/metabase/issues/61264))

**Dashboards**

- The “settings” button in the dashboard card editing interface should be pressed when the settings sidebar is open ([#61101](https://github.com/metabase/metabase/issues/61101))

**Other**

- Update translations 2025-07-17 ([#61144](https://github.com/metabase/metabase/issues/61144))
- Show Application Permission Saving Errors ([#61038](https://github.com/metabase/metabase/issues/61038))
- Revert “fix crashing chart due to invalid dimension viz setting computation ([#60892](https://github.com/metabase/metabase/issues/60892)) ([#60952](https://github.com/metabase/metabase/issues/60952))” ([#60994](https://github.com/metabase/metabase/issues/60994))

**Metabot**

*Currently only available in private beta*

- [Metabot] Ensure state is saved on streamed responses ([#61282](https://github.com/metabase/metabase/issues/61282))
- [Metabot] Fix horizontal scrollbar when response contains code ([#61174](https://github.com/metabase/metabase/issues/61174))
- [Metabot] Improve loading experience logic ([#61173](https://github.com/metabase/metabase/issues/61173))
- [Metabot] Add text for docs search tool when being called ([#61099](https://github.com/metabase/metabase/issues/61099))

### Bug fixes | 55.9

**Administration**

- Increase in OOM errors from dictionary with batching of union fields instead of subset ([#61196](https://github.com/metabase/metabase/issues/61196))
- Number format settings incorrectly show for remapped columns ([#17427](https://github.com/metabase/metabase/issues/17427))
- Models coming from serialization don’t show up in search or the Model Section ([#60437](https://github.com/metabase/metabase/issues/60437))

**Querying**

- CSS issues in native query editor on smaller screen widths ([#58995](https://github.com/metabase/metabase/issues/58995))

**Dashboards**

- Dashboard card changed order of breakouts unexpectedly ([#60985](https://github.com/metabase/metabase/issues/60985))
- Visualize another way (visualizer) displaying “cannot read properties of undefined (reading ‘column’)” when trying to edit card created in earlier version of Metabase ([#61112](https://github.com/metabase/metabase/issues/61112))
- Dashboard date filter label does not change when `include-current: true` ([#60605](https://github.com/metabase/metabase/issues/60605))
- Visualize in another way uses the Card Definition rather than the Dashboard Card ([#61072](https://github.com/metabase/metabase/issues/61072))
- Cannot read properties of undefined (reading ‘column’) ([#59830](https://github.com/metabase/metabase/issues/59830))
- Adding a card to a dashboard with an empty first tab from the query builder causes invalid state ([#61013](https://github.com/metabase/metabase/issues/61013))

**Reporting**

- Incorrect currency symbol in formatted CSV export (Default ccy instead of the column metadata) ([#59545](https://github.com/metabase/metabase/issues/59545))

**Visualization**

- Events are grouped in line chart even though there is plenty of space ([#55592](https://github.com/metabase/metabase/issues/55592))

**Other**

- Notification cron syntax from our docs (Quartz cron syntax) throws error with / (slash) in v_alerts (breaking Usage Analytics > Alerts model ([#60427](https://github.com/metabase/metabase/issues/60427))

## Metabase 55.8.4

[Official changelog](https://www.metabase.com/changelog/55#metabase-5584)

### Upgrading | 55.8.4

#### Metabase Open Source | 55.8.4

- Docker image: [`metabase/metabase:v0.55.8.4`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.55.8.4/metabase.jar)

#### Metabase Enterprise | 55.8.4

- Docker image: [`metabase/metabase-enterprise:v1.55.8.4`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.55.8.4/metabase.jar)

### Enhancements | 55.8.5

- Sort currency options by name in formatting options [(#60794)](https://github.com/metabase/metabase/issues/60794)

### Bug Fixes | 55.8.4

**Querying**

- Increase in OOM errors from dictionary with batching of union fields instead of subset [(#61196)](https://github.com/metabase/metabase/issues/61196)

**Dashboards**

- Dashboard date filter label does not change when toggling “Include today” [(#60605)](https://github.com/metabase/metabase/issues/60605)

**Metabot**

*Currently only available in private beta*

- Metabot - Fix horizontal scrollbar when response contains code [(#61174)](https://github.com/metabase/metabase/issues/61174) [(#61177)](https://github.com/metabase/metabase/issues/61177)

## Metabase 55.8.3

[Official changelog](https://www.metabase.com/changelog/55#metabase-5583)

### Upgrading | 55.8.3

#### Metabase Open Source | 55.8.3

- Docker image: [`metabase/metabase:v0.55.8.3`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.55.8.3/metabase.jar)

#### Metabase Enterprise | 55.8.3

- Docker image: [`metabase/metabase-enterprise:v1.55.8.3`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.55.8.3/metabase.jar)

### Bug Fixes | 55.8.3

- Models coming from serialization don’t show up in search or the Model Section [(#60437)](https://github.com/metabase/metabase/issues/60437)

**Metabot**

*Currently only available in private beta*

- [Metabot] Add text for search tool when being called [(#61099)](https://github.com/metabase/metabase/issues/61099) [(#61109)](https://github.com/metabase/metabase/issues/61109)

## Metabase 55.8

[Official changelog](https://www.metabase.com/changelog/55#metabase-558)

### Upgrading | 55.8

#### Metabase Open Source | 55.8

- Docker image: [`metabase/metabase:v0.55.8.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.55.8.x/metabase.jar)

#### Metabase Enterprise | 55.8

- Docker image: [`metabase/metabase-enterprise:v1.55.8.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.55.8.x/metabase.jar)

### Enhancements | 55.8

**Querying**

- Improve error messages in the Custom Expression editor ([#60825](https://github.com/metabase/metabase/issues/60825))

**Visualization**

- Change ‘Inner Ring’ label to ‘Breakout’ for single dimension pie charts ([#58723](https://github.com/metabase/metabase/issues/58723))

**Dashboards**

- Fix issue where “official” icon is incorrectly small in dash cards ([#60853](https://github.com/metabase/metabase/issues/60853))
- Fix overflow when editing dashboard cards ([#60695](https://github.com/metabase/metabase/issues/60695))
- More space for column labels when editing a pie chart on a dashboard ([#60637](https://github.com/metabase/metabase/issues/60637))
- Improve error handling when removing columns and switching viz when editing dashboard cards ([#60543](https://github.com/metabase/metabase/issues/60543))
- Change button label from “visualize another way” to “Edit visualization” ([#60325](https://github.com/metabase/metabase/issues/60325))

**Reporting**

- Stop unfurling links in Slack notifications ([#60277](https://github.com/metabase/metabase/issues/60277))

**Other**

- Add message for data source search ([#60926](https://github.com/metabase/metabase/issues/60926))
- Fix “Card not found” error for SQL actions acting on DB other than the the models’ source DB ([#60705](https://github.com/metabase/metabase/issues/60705))
- Add schema to PUT settings/api/{key} ([#60645](https://github.com/metabase/metabase/issues/60645))
- Reduce memory pressure during BigQuery sync ([#59683](https://github.com/metabase/metabase/issues/59683))

### Bug fixes | 55.8

**Administration**

- CSV uploads in the UI only mention postgres and mysql, but we also support redshift and clickhouse according to docs ([#60229](https://github.com/metabase/metabase/issues/60229))
- Schema sync should not add multiple columns with the Entity Name type ([#49783](https://github.com/metabase/metabase/issues/49783))

**Embedding**

- Field filters in embedded questions and dashboards are case-sensitive ([#29371](https://github.com/metabase/metabase/issues/29371))

**Organization**

- You Can Turn Off CSV Uploads for “Metabase Cloud Storage” and Cannot Re-enable It ([#50109](https://github.com/metabase/metabase/issues/50109))

**Querying**

- Circular nested questions cause OOM doesn’t matter how much memory you have ([#60719](https://github.com/metabase/metabase/issues/60719))
- No validation for mixed data types custom expression ([#57674](https://github.com/metabase/metabase/issues/57674))
- New question modal - text in name input is not bold ([#54481](https://github.com/metabase/metabase/issues/54481))
- Inconsistent row count formatting ([#48295](https://github.com/metabase/metabase/issues/48295))
- Custom column of convertTimezone dissapears if the timezone is entered incorrectly ([#38498](https://github.com/metabase/metabase/issues/38498))
- Validate date/datetime arguments to custom expressions ([#26512](https://github.com/metabase/metabase/issues/26512))

**Reporting**

- Gauge Visualisation color is different when sent via subscription ([#60324](https://github.com/metabase/metabase/issues/60324))
- PDF Exports of Pivot Tables contain Ugly Grey Blocks that overlap the Visualization ([#57799](https://github.com/metabase/metabase/issues/57799))

**Visualization**

- Redundant PUT request when blurring Formatting > Link text input ([#60841](https://github.com/metabase/metabase/issues/60841))
- Max download size subcopy is incorrect for CSV ([#60769](https://github.com/metabase/metabase/issues/60769))
- Cannot read properties of undefined (reading ‘column’) ([#59830](https://github.com/metabase/metabase/issues/59830))
- Column Formatting: The number 1e-18 cannot be converted to a BigInt because it is not an integer ([#57884](https://github.com/metabase/metabase/issues/57884))
- Remove all in chart settings acts weird while filtering columns ([#57327](https://github.com/metabase/metabase/issues/57327))
- We render [object Object] on the chart series when the make a chart of a nested json ([#52684](https://github.com/metabase/metabase/issues/52684))

**Other**

- MS SQL Server Connection Fails if DB User and Login User Don’t Share the Same Name ([#60665](https://github.com/metabase/metabase/issues/60665))
- Bar chart data labels jump 1px on hover ([#48846](https://github.com/metabase/metabase/issues/48846))

## Metabase 55.7

[Official changelog](https://www.metabase.com/changelog/55#metabase-557)

### Upgrading | 55.7

#### Metabase Open Source | 55.7

- Docker image: [`metabase/metabase:v0.55.7.x`](https://hub.docker.com/r/metabase/metabase/tags)
- JAR download: [https://downloads.metabase.com/v0.55.7.x/metabase.jar](https://downloads.metabase.com/v0.55.7.x/metabase.jar)

#### Metabase Enterprise | 55.7

- Docker image: [`metabase/metabase-enterprise:v1.55.7.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- JAR download: [https://downloads.metabase.com/enterprise/v1.55.7.x/metabase.jar](https://downloads.metabase.com/enterprise/v1.55.7.x/metabase.jar)

### Enhancements | 55.7

**Querying**

- Do not show custom expression error when the help snippet is active ([#60445](https://github.com/metabase/metabase/issues/60445))

**Dashboards**

- Improve visual style for bubble size field selection in dashboard viz editor ([#60380](https://github.com/metabase/metabase/issues/60380))
- Smarter detection of selected columns in dashboard viz editor ([#60338](https://github.com/metabase/metabase/issues/60338))
- Better visual indication of areas where columns can be dragged onto in dashboard viz editor ([#60281](https://github.com/metabase/metabase/issues/60281))
- Adds a “reset” button on data source picker in dashboard viz editor ([#60123](https://github.com/metabase/metabase/issues/60123))

**Other**

- perf: Optimize pivot tables a bit ([#60461](https://github.com/metabase/metabase/issues/60461))
- Show success messages when database is connected during Metabase setup ([#60301](https://github.com/metabase/metabase/issues/60301))
- Clarify database routing UI text ([#60216](https://github.com/metabase/metabase/issues/60216))
- Add translation for dashboard error string ([#60178](https://github.com/metabase/metabase/issues/60178))

**Metabot**

*Currently only available in private beta*

- [Metabot] Only use visible timeline events when sending chart configs ([#60467](https://github.com/metabase/metabase/issues/60467))
- [Metabot] Make streaming the default ([#60311](https://github.com/metabase/metabase/issues/60311))
- [Metabot] Better text streaming ([#60226](https://github.com/metabase/metabase/issues/60226))
- [Metabot] Thinking + error style iteration ([#60095](https://github.com/metabase/metabase/issues/60095))

### Bug fixes | 55.7

**Querying**

- I should be able to see the query preview if it has snippets ([#60534](https://github.com/metabase/metabase/issues/60534))
- Summarize Sidebar Becomes Blank When Adding Certain Filters ([#57573](https://github.com/metabase/metabase/issues/57573))

**Reporting**

- Can’t send Slack alerts as a non-admin user when ema il isn’t configured([#59266](https://github.com/metabase/metabase/issues/59266))

**Dashboards**

- Adding Click Behavior to a Column with a Prefix Causes Strange Formatting ([#57803](https://github.com/metabase/metabase/issues/57803))
- Some settings are not preserved when changing to funnel on dashboard cards ([#60438](https://github.com/metabase/metabase/issues/60438))
- Browser stalls when too many series in on dashboard cards ([#60385](https://github.com/metabase/metabase/issues/60385))
- Drill thru with multi-series dashcards uses wrong field when filters are connected to different columns ([#60572](https://github.com/metabase/metabase/issues/60572))
- Binned Data does not get passed to between filter in click behavior ([#52861](https://github.com/metabase/metabase/issues/52861))
- Title fonts are cut off when exporting a card as png from a dashboard ([#45499](https://github.com/metabase/metabase/issues/45499))

**Visualization**

- Inconsistancy between SQL and GUI query for date display of Trend chart ([#40949](https://github.com/metabase/metabase/issues/40949))
- Show grid lines for right y-axis on two y-axes charts when a series associated with the right y-axis is hovered ([#48847](https://github.com/metabase/metabase/issues/48847))

**Other**

- Editor buttons inconsistencies ([#53829](https://github.com/metabase/metabase/issues/53829))

## Metabase 55.6

[Official changelog](https://www.metabase.com/changelog/55#metabase-556)

### Upgrading | 55.6

#### Metabase Open Source | 55.6

- Docker image: [`metabase/metabase:v0.55.6.x`](https://hub.docker.com/r/metabase/metabase/tags)
- JAR download: [https://downloads.metabase.com/v0.55.6.x/metabase.jar](https://downloads.metabase.com/v0.55.6.x/metabase.jar)

#### Metabase Enterprise | 55.6

- Docker image: [`metabase/metabase-enterprise:v1.55.6.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- JAR download: [https://downloads.metabase.com/enterprise/v1.55.6.x/metabase.jar](https://downloads.metabase.com/enterprise/v1.55.6.x/metabase.jar)

### Enhancements | 55.6

**Dashboards**

- Correctly handle default colors when editing dashboard cards ([#60115](https://github.com/metabase/metabase/issues/60115))
- New icons for editing visualizations on dashboards ([#60040](https://github.com/metabase/metabase/issues/60040))
- Nicer error state for missing columns in dashboard cards([#60003](https://github.com/metabase/metabase/issues/60003))
- Better labels for undo/redo buttons when editing a card ([#59990](https://github.com/metabase/metabase/issues/59990))
- Restore ‘edit question’ for cards that aren’t using the new editing interface ([#59982](https://github.com/metabase/metabase/issues/59982))

**Embedding**

- Remove beta badge from the sdk on the embedding homepage ([#59857](https://github.com/metabase/metabase/issues/59857))
- Add ready event handler for new iframe embedding ([#59714](https://github.com/metabase/metabase/issues/59714))

**Other**

- Fix downloads from development environments in Firefox ([#59880](https://github.com/metabase/metabase/issues/59880))
- Update translations 2025-06-26 ([#60156](https://github.com/metabase/metabase/issues/60156))
- Reduce setting label size to reduce accidental clicks ([#59818](https://github.com/metabase/metabase/issues/59818))
- Improve error state for settings admins who don’t have permissions to the homepage dashboard ([#59817](https://github.com/metabase/metabase/issues/59817))
- Add unique keys to new menu items to fix console error ([#60117](https://github.com/metabase/metabase/issues/60117))
- Clean up x-rays sidebar visual bug ([#59739](https://github.com/metabase/metabase/issues/59739))
- Distinguish external remapping from explicit join ([#60029](https://github.com/metabase/metabase/issues/60029))
- Stop asserting requests are not canceled ([#59962](https://github.com/metabase/metabase/issues/59962))

### Bug fixes | 55.6

**Administration**

- Unreadable text for “Additional terms apply” pop up when uploading to sample DB ([#60230](https://github.com/metabase/metabase/issues/60230))
- Permissions for a subcollection are not set if the admin frontend does not see the newly created subcollection ([#41498](https://github.com/metabase/metabase/issues/41498))

**Database**

- Postgres JSONB ”?” operator not compatible with field filter ([#49373](https://github.com/metabase/metabase/issues/49373))

**Embedding**

- SDK: opening a color picker from visualizer settings opens it under the visualizer modal ([#60116](https://github.com/metabase/metabase/issues/60116))
- titled=false will also disable PDF export on dashboards with filters and no tabs ([#59503](https://github.com/metabase/metabase/issues/59503))

**Organization**

- N+1 in `POST /api/cards/dashboards` ([#59906](https://github.com/metabase/metabase/issues/59906))

**Querying**

- Time component of a dashboard date filter has no effect on the results ([#59778](https://github.com/metabase/metabase/issues/59778))
- Invalid query: {:stages [{:collection [“should be a string” “non-blank string”]}]} ([#59675](https://github.com/metabase/metabase/issues/59675))
- Dashboard filter input overflows while typing ([#59306](https://github.com/metabase/metabase/issues/59306))
- X-ray of “Day of week”, “Minute of hour” causes nil exception if “No semantic type” is set ([#23820](https://github.com/metabase/metabase/issues/23820))

**Reporting**

- Dashboard edit mode on small screen widths doesn’t allow dragging cards, but cursor still changes to a drag icon ([#56495](https://github.com/metabase/metabase/issues/56495))

**Visualization**

- Series formatting set in the Question is Lost When you Make any Dashboard Level Change via the Visualizer ([#59580](https://github.com/metabase/metabase/issues/59580))
- Show values of data points on row charts doesn’t show the value of the max ([#59507](https://github.com/metabase/metabase/issues/59507))
- Redundant API requests fired in object detail viz ([#56830](https://github.com/metabase/metabase/issues/56830))

**Other**

- Clicking on +New button should shift focus into dropdown menu ([#56304](https://github.com/metabase/metabase/issues/56304))
- Changing visualization types after drilling a line chart throws an error ([#55484](https://github.com/metabase/metabase/issues/55484))

## Metabase 55.5

[Official changelog](https://www.metabase.com/changelog/55#metabase-555)

### Upgrading | 55.5

#### Metabase Open Source | 55.5

- Docker image: [`metabase/metabase:v0.55.5.x`](https://hub.docker.com/r/metabase/metabase/tags)
- JAR download: [https://downloads.metabase.com/v0.55.5.x/metabase.jar](https://downloads.metabase.com/v0.55.5.x/metabase.jar)

#### Metabase Enterprise | 55.5

- Docker image: [`metabase/metabase-enterprise:v1.55.5.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- JAR download: [https://downloads.metabase.com/enterprise/v1.55.5.x/metabase.jar](https://downloads.metabase.com/enterprise/v1.55.5.x/metabase.jar)

### Enhancements | 55.5

**Embedding**

- Polish embedding-specific onboarding flow ([#59854](https://github.com/metabase/metabase/issues/59854), [#59850](https://github.com/metabase/metabase/issues/59850), [#59825](https://github.com/metabase/metabase/issues/59825), [#59784](https://github.com/metabase/metabase/issues/59784), [#59712](https://github.com/metabase/metabase/issues/59712), [#59694](https://github.com/metabase/metabase/issues/59694))
- Option to use existing user session in new iframe embedding ([#59701](https://github.com/metabase/metabase/issues/59701))
- fix(sdk): Fix flickered “Question new not found error” ([#59696](https://github.com/metabase/metabase/issues/59696))
- Allow more settings to be updated in new iframe embedding ([#59487](https://github.com/metabase/metabase/issues/59487))

**Other**

- Shortcut for formatting Shift + Command + f ([#59534](https://github.com/metabase/metabase/issues/59534))
- Hide db routing for unsupported DB engines ([#59934](https://github.com/metabase/metabase/issues/59934), [#59849](https://github.com/metabase/metabase/issues/59849), [#59806](https://github.com/metabase/metabase/issues/59806))
- Make “Add data” widget keyboard friendly ([#59468](https://github.com/metabase/metabase/issues/59468))
- Resolve a circular dependency in collections ([#59685](https://github.com/metabase/metabase/issues/59685))

### Bug fixes | 55.5

**Administration**

- Bottom padding missing in scrollable dropdowns ([#54974](https://github.com/metabase/metabase/issues/54974))

**Operation**

- Serialisation breaks with (Filename too long) when questions/dashboards have a long name ([#59233](https://github.com/metabase/metabase/issues/59233))

**Organization**

- Trash collection doesn’t respect user’s selected language ([#59260](https://github.com/metabase/metabase/issues/59260))
- Error modal is displayed a second time after an unrelated action ([#55382](https://github.com/metabase/metabase/issues/55382))
- Safari: text got overlayed on full search app ([#52013](https://github.com/metabase/metabase/issues/52013))
- Incorrect ”…” button visual focus state when sidebar is open ([#51898](https://github.com/metabase/metabase/issues/51898))

**Querying**

- `most-specific-common-ancestor` calculates wrong common ancestor depending on order of arguments ([#59366](https://github.com/metabase/metabase/issues/59366))
- drag the divider between the native query editor & the visualization ([#59110](https://github.com/metabase/metabase/issues/59110))
- Table Metadata having 2 FKs from the same table pointing to another table will implicitly show the 1st FK in the UI ([#40676](https://github.com/metabase/metabase/issues/40676))
- [MLv2] - Removing field from multistage query with implicit breakout causes error ([#35067](https://github.com/metabase/metabase/issues/35067))

**Reporting**

- dragging a chart to top of dashboard takes too long ([#59645](https://github.com/metabase/metabase/issues/59645))

**Visualization**

- Column info popover appears behind the column settings popover ([#55637](https://github.com/metabase/metabase/issues/55637))
- Grid map broken with native queries when binning long/lat by <1 ([#49462](https://github.com/metabase/metabase/issues/49462))
- Stacked bar chart with mixed negative and positive values creates nonsensical percentage breakdowns in tooltips ([#47596](https://github.com/metabase/metabase/issues/47596))

**Other**

- Error starting v54 after downgrading from v55 ([#59566](https://github.com/metabase/metabase/issues/59566))

## Metabase 55.4

[Official changelog](https://www.metabase.com/changelog/55#metabase-554)

### Upgrading | 55.4

#### Metabase Open Source | 55.4

- Docker image: [`metabase/metabase:v0.55.4.x`](https://hub.docker.com/r/metabase/metabase/tags)
- JAR download: [https://downloads.metabase.com/v0.55.4.x/metabase.jar](https://downloads.metabase.com/v0.55.4.x/metabase.jar)

#### Metabase Enterprise | 55.4

- Docker image: [`metabase/metabase-enterprise:v1.55.4.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- JAR download: [https://downloads.metabase.com/enterprise/v1.55.4.x/metabase.jar](https://downloads.metabase.com/enterprise/v1.55.4.x/metabase.jar)

### Enhancements | 55.4

- Option to disable saving the last used dashboard parameter values ([#48055](https://github.com/metabase/metabase/issues/48055))
- Update the SDK version for the `latest` npm tag ([#59532](https://github.com/metabase/metabase/issues/59532))
- Embedding-specific onboarding flow ([#58853](https://github.com/metabase/metabase/issues/58853), [#59612](https://github.com/metabase/metabase/issues/59612), [#59476](https://github.com/metabase/metabase/issues/59476))
- fix: card before-update to not always force update ([#59559](https://github.com/metabase/metabase/issues/59559))

### Bug fixes | 55.4

**Administration**

- JWT SSO URI field not enforced as required, SSO with SDK and iframe fails ([#59307](https://github.com/metabase/metabase/issues/59307))
- Field values search endpoint not returning some field values for FK field referencing a UUID ([#59020](https://github.com/metabase/metabase/issues/59020))
- We should validate what gets added in the Admin -> Setting `From Name` ([#58037](https://github.com/metabase/metabase/issues/58037))

**Embedding**

- static embedded questions can’t download their results when `?locale` is passed in the URL ([#53037](https://github.com/metabase/metabase/issues/53037))

**Querying**

- Rearranging Columns in the Aggregate Block of a Question Modifies Custom Expressions in Later Stages of Query ([#59273](https://github.com/metabase/metabase/issues/59273))
- Filter and chart are broken when multiple breakouts of the same field are re-ordered ([#48306](https://github.com/metabase/metabase/issues/48306))

**Reporting**

- Example dashboard here has broken cut off text on a fresh instance ([#58308](https://github.com/metabase/metabase/issues/58308))

**Visualization**

- Area chart shows data point values twice when graphing only one series ([#57370](https://github.com/metabase/metabase/issues/57370))
- Metabase 0.54.2.4 The spacing between columns is too large to adjust and cannot be maintained after adjustment ([#56639](https://github.com/metabase/metabase/issues/56639))

**Other**

- Shortcut Keys for Native Editor no Longer work After v54 Upgrade ([#59284](https://github.com/metabase/metabase/issues/59284))

## Metabase 55.3

[Official changelog](https://www.metabase.com/changelog/55#metabase-553)

### Upgrading | 55.3

#### Metabase Open Source | 55.3

- Docker image: [`metabase/metabase:v0.55.3.x`](https://hub.docker.com/r/metabase/metabase/tags)
- JAR download: [https://downloads.metabase.com/v0.55.3.x/metabase.jar](https://downloads.metabase.com/v0.55.3.x/metabase.jar)

#### Metabase Enterprise | 55.3

- Docker image: [`metabase/metabase-enterprise:v1.55.3.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- JAR download: [https://downloads.metabase.com/enterprise/v1.55.3.x/metabase.jar](https://downloads.metabase.com/enterprise/v1.55.3.x/metabase.jar)

### Enhancements | 55.3

- Linked Filters should warn or not allow linking unless it will work ([#14595](https://github.com/metabase/metabase/issues/14595))
- Allow to define a string column with “Contains” default filter operator ([#56921](https://github.com/metabase/metabase/issues/56921))
- Show user a friendly error if entity names are too long to save ([#5030](https://github.com/metabase/metabase/issues/5030))

**Other**

- Fix the settings button color ([#59347](https://github.com/metabase/metabase/issues/59347))
- Polish for “Number of tick marks” of intervals setting ([#59254](https://github.com/metabase/metabase/issues/59254), [#59299](https://github.com/metabase/metabase/issues/59299))
- feat: add parameter card dashboard api tests ([#59205](https://github.com/metabase/metabase/issues/59205))

### Bug fixes | 55.3

**Databases**

- Sync can unintentionally use role when determining if can sync table ([#59499](https://github.com/metabase/metabase/issues/59499))
- Fix the stale database cache when we enable or disable uploads for a certain database ([#59184](https://github.com/metabase/metabase/issues/59184))

**Querying**

- Can’t change variables after selecting Field Filter ([#51679](https://github.com/metabase/metabase/issues/51679))
- Fix single and multi-value string filter widget for non-string columns ([#59352](https://github.com/metabase/metabase/issues/59352))
- Longer filter values overrun the screen when a single value is selected ([#44090](https://github.com/metabase/metabase/issues/44090))

**Other**

- Visualizer dashcard chevron on title should be hidden in edit mode ([#59280](https://github.com/metabase/metabase/issues/59280))
- `:alias/escaped->original` should be exempt from normalization and be a key of string => string ([#42307](https://github.com/metabase/metabase/issues/42307))

## Metabase 55.2

[Official changelog](https://www.metabase.com/changelog/55#metabase-552)

### Upgrading | 55.2

#### Metabase Open Source

- Docker image: [`metabase/metabase:v0.55.2.x`](https://hub.docker.com/r/metabase/metabase/tags)
- JAR download: [https://downloads.metabase.com/v0.55.2.x/metabase.jar](https://downloads.metabase.com/v0.55.2.x/metabase.jar)

#### Metabase Enterprise | 55.2

- Docker image: [`metabase/metabase-enterprise:v1.55.2.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- JAR download: [https://downloads.metabase.com/enterprise/v1.55.2.x/metabase.jar](https://downloads.metabase.com/enterprise/v1.55.2.x/metabase.jar)

### Enhancements | 55.2

- Make new search engine the default starting with v55 ([#58718](https://github.com/metabase/metabase/issues/58718))
- Dashboard card title to directly navigate to the question instead of showing a menu with a single item ([#58797](https://github.com/metabase/metabase/issues/58797))
- Remove data-editing API ([#58955](https://github.com/metabase/metabase/issues/58955))
- Success status shown when nothing changed while editing metadata ([#58946](https://github.com/metabase/metabase/issues/58946))
- fix(sdk): omit jwt token response from error messages ([#59108](https://github.com/metabase/metabase/issues/59108))
- fix typo in authcard ([#59101](https://github.com/metabase/metabase/issues/59101))
- fix incorrect keyset not exists logging during metabase_metadata sync ([#59032](https://github.com/metabase/metabase/issues/59032))
- Add community translations notice ([#58789](https://github.com/metabase/metabase/issues/58789))

**Embedding**

- refactor(sdk): rename authMethod to preferredAuthMethod ([#59099](https://github.com/metabase/metabase/issues/59099))
- Remove the workaround for embedding SDK test ([#59097](https://github.com/metabase/metabase/issues/59097))
- Unskip skipped embedding SDK test ([#59029](https://github.com/metabase/metabase/issues/59029))
- Remove package prerelease identifier after 55 gold ([#59017](https://github.com/metabase/metabase/issues/59017))
- Update SDK release workflow after 55 gold ([#59016](https://github.com/metabase/metabase/issues/59016))
- End-to-end tests for SSO authentication for new iframe embedding ([#58939](https://github.com/metabase/metabase/issues/58939))
- SSO authentication for new iframe embedding ([#58567](https://github.com/metabase/metabase/issues/58567))
- refactor(sdk): move auth functions to the auth-common module ([#58557](https://github.com/metabase/metabase/issues/58557))
- static size for watermark background, changing source url ([#58647](https://github.com/metabase/metabase/issues/58647))
- Rename “mirror” to “destination” databases([#58438](https://github.com/metabase/metabase/issues/58438))

### Bug fixes | 55.2

**Administration**

- “Sign in with Google” button no longer 100% wide ([#58928](https://github.com/metabase/metabase/issues/58928))
- Warnings during sync generate a lot of log messages ([#16838](https://github.com/metabase/metabase/issues/16838))

**Database**

- Metabase Does Not Work on Oracle (sync fails when trying to sync tables without privileges) ([#58304](https://github.com/metabase/metabase/issues/58304))

**Organization**

- Save question modal does not autofocus ([#54708](https://github.com/metabase/metabase/issues/54708))

**Querying**

- Drill Through Fails on Custom Columns ([#59005](https://github.com/metabase/metabase/issues/59005))
- New viz empty states don’t make sense for native queries ([#58806](https://github.com/metabase/metabase/issues/58806))
- No field values for parameters mapped to multi-series dashcards ([#58328](https://github.com/metabase/metabase/issues/58328))
- No validation in the custom expression editor when using an aggregation function in the custom column ([#58230](https://github.com/metabase/metabase/issues/58230))
- database selector blinking on new sql question with a single db ([#57644](https://github.com/metabase/metabase/issues/57644))
- Models shouldn’t be represented by the sigma icon ([#54400](https://github.com/metabase/metabase/issues/54400))
- In questions using table joins, zooming on ids of joined tables shows incorrect data ([#28095](https://github.com/metabase/metabase/issues/28095))

**Visualization**

- Goal line tooltip formatting does not match ticks formatting ([#48473](https://github.com/metabase/metabase/issues/48473))
- Negative values overlap with x-axis labels, making them unreadable ([#48130](https://github.com/metabase/metabase/issues/48130))

## Metabase 55.1

[Official changelog](https://www.metabase.com/changelog/55#metabase-551)

### Upgrading | 55.1

#### Metabase Open Source | 55.1

- Docker image: [`metabase/metabase:v0.55.1.x`](https://hub.docker.com/r/metabase/metabase/tags)
- JAR download: [https://downloads.metabase.com/v0.55.1.x/metabase.jar](https://downloads.metabase.com/v0.55.1.x/metabase.jar)

#### Metabase Enterprise | 55.1

- Docker image: [`metabase/metabase-enterprise:v1.55.1.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- JAR download: [https://downloads.metabase.com/enterprise/v1.55.1.x/metabase.jar](https://downloads.metabase.com/enterprise/v1.55.1.x/metabase.jar)

### Breaking changes | 55.1

- XLSX exports of pivot tables now export data into a plain XLSX file instead of Excel-native PivotTable format ([#56622](https://github.com/metabase/metabase/issues/56622), [#58313](https://github.com/metabase/metabase/issues/58313))
  - The data is still exported as pivoted (when the appropriate option is selected during export), but the XLSX file will no longer use the Excel PivotTable interface.
  - This change is due to the fact that Excel PivotTable doesn’t natively support all the Metabase aggregation functions, which lead to correctness issues in XLSX exports.
  - If you require the use of Excel PivotTable, export unaggragated data instead and pivot it in Excel directly.
- Updated JWT SSO flow for embedding SDK
  - If you’re using JWT Auth with SDK, you’ll need to make changes to how you handle JWT tokens. See [Upgrade guide for JWT SSO setups on SDK version 54 or below](https://www.metabase.com/docs/latest/embedding/authentication#upgrade-guide-for-jwt-sso-setups-on-sdk-version-54-or-below) for more details
- Remove support for deprecated `hide_download_button` hash parameter in static embedding ([#58401](https://github.com/metabase/metabase/issues/58401))
  - Deprecated since v51. Use the [`downloads` parameter](https://www.metabase.com/docs/v0.55/embedding/static-embedding-parameters#customizing-the-appearance-of-a-static-embed) instead.

### New features | 55.1

**Databases**

- Support multi-catalog connections in Databricks ([#55732](https://github.com/metabase/metabase/issues/55732), [#57148](https://github.com/metabase/metabase/issues/57148), [#57484](https://github.com/metabase/metabase/issues/57484))
- [Database Routing](https://www.metabase.com/docs/v0.55/permissions/database-routing) ([#54648](https://github.com/metabase/metabase/issues/54648), [#57117](https://github.com/metabase/metabase/issues/57117), [#57070](https://github.com/metabase/metabase/issues/57070), [#56931](https://github.com/metabase/metabase/issues/56931), [#56901](https://github.com/metabase/metabase/issues/56901), [#56853](https://github.com/metabase/metabase/issues/56853))
  - Build a question using a template database, and choose a database to actually run the query based on user attributes
- [Basic Sandboxing](https://www.metabase.com/docs/v0.55/permissions/data-sandboxes#basic-data-sandboxes-filter-by-a-column-in-the-table) for MongoDB ([#49303](https://github.com/metabase/metabase/issues/49303))
  - Use user attributes to enforce row-level security
  - Note: Advanced sandboxing with SQL questions is not supported on MongoDB
- [Connection impersonation](https://www.metabase.com/docs/v0.55/permissions/impersonation) for MySQL and SQLServer ([#57622](https://github.com/metabase/metabase/issues/57622))
  - Use database roles for View data permissions in Metabase

**Visualizations**

- New interface for editing dashboard cards ([#48280](https://github.com/metabase/metabase/issues/48280), [#58106](https://github.com/metabase/metabase/issues/58106), [#57560](https://github.com/metabase/metabase/issues/57560), [#58525](https://github.com/metabase/metabase/issues/58525), [#58484](https://github.com/metabase/metabase/issues/58484), [#58437](https://github.com/metabase/metabase/issues/58437), [#58399](https://github.com/metabase/metabase/issues/58399), [#58311](https://github.com/metabase/metabase/issues/58311), [#57833](https://github.com/metabase/metabase/issues/57833), [#57830](https://github.com/metabase/metabase/issues/57830), [#57829](https://github.com/metabase/metabase/issues/57829), [#58274](https://github.com/metabase/metabase/issues/58274), [#58237](https://github.com/metabase/metabase/issues/58237), [#58228](https://github.com/metabase/metabase/issues/58228), [#58243](https://github.com/metabase/metabase/issues/58243), [#57957](https://github.com/metabase/metabase/issues/57957),[#57919](https://github.com/metabase/metabase/issues/57919), [#57806](https://github.com/metabase/metabase/issues/57806), [#57805](https://github.com/metabase/metabase/issues/57805), [#58933](https://github.com/metabase/metabase/issues/58933))
  - Reuse queries to visualize results in different ways
  - Add/remove breakouts without editing the query
  - Drag and drop measures and dimensions and combine series
  - Build funnels from individual pieces
  - ..and a lot more!
- Adjust the number of gridlines on bar and line charts ([#56910](https://github.com/metabase/metabase/issues/56910))

**Administration**

- Development instances ([#56579](https://github.com/metabase/metabase/issues/56579), [#57620](https://github.com/metabase/metabase/issues/57620), [#57553](https://github.com/metabase/metabase/issues/57553), [#57746](https://github.com/metabase/metabase/issues/57746))
  - Set up dev or staging Metabase instances for a flat fee. Previously this required creating another subscription.
- Customizable log levels ([#57524](https://github.com/metabase/metabase/issues/57524), [#57205](https://github.com/metabase/metabase/issues/57205), [#57022](https://github.com/metabase/metabase/issues/57022), [#56973](https://github.com/metabase/metabase/issues/56973), [#56772](https://github.com/metabase/metabase/issues/56772), [#57667](https://github.com/metabase/metabase/issues/57667))
  - Choose logging level in Admin interface
  - Log presets for common troubleshooting cases, like serialization or linked filters
- New type coercion strategies in Table Metadata
  - Cast String->Integer, String->Float, Float->Integer, Datetime->Date in Table Metadata. Previously, only casting to temporal types were available.
  - See also new custom expression to cast columns in the query builder below.

**Querying**

- Add boolean filter types to dashboards and SQL field filters ([#57435](https://github.com/metabase/metabase/issues/57435))

**Custom expressions**

- `date()`, `text()`, and `integer()` casting expressions are now supported on all SQL databases (except date() on Oracle) and MongoDB ([#55774](https://github.com/metabase/metabase/issues/55774), [#57653](https://github.com/metabase/metabase/issues/57653), [#56180](https://github.com/metabase/metabase/issues/56180),[#56177](https://github.com/metabase/metabase/issues/56177), [#55704](https://github.com/metabase/metabase/issues/55704), [#56178](https://github.com/metabase/metabase/issues/56178)).
- `splitPart()` expression to split a string is now supported on Postgres, MySQL/MariaDB, BigQuery, Redshift, Clickhouse, and Snowflake ([#55935](https://github.com/metabase/metabase/issues/55935), [#55938](https://github.com/metabase/metabase/issues/55938), [#55918](https://github.com/metabase/metabase/issues/55918), [#55914](https://github.com/metabase/metabase/issues/55914), [#55691](https://github.com/metabase/metabase/issues/55691))
- `date()` custom expression can now truncate datetimes to date (in addition to converting a string to a date) ([#57448](https://github.com/metabase/metabase/issues/57448), [#57523](https://github.com/metabase/metabase/issues/57523))
- `integer()` custom expression can now round floats (in addition to converting a string to an integer) ([#56817](https://github.com/metabase/metabase/issues/56817))
- New custom expressions:
  - `datetime()` to convert a string to datetime ([#58048](https://github.com/metabase/metabase/issues/58048))
  - `float()` to convert a string to float ([#56814](https://github.com/metabase/metabase/issues/56814), [#56982](https://github.com/metabase/metabase/issues/56982))
  - Both are supported on Postgres, MySQL/MariaDB, BigQuery, Redshift, Clickhouse, and Snowflake.
- Use constants as standalone custom expressions (not supported on MongoDB) ([#56534](https://github.com/metabase/metabase/issues/56534), [#56533](https://github.com/metabase/metabase/issues/56533), [#56334](https://github.com/metabase/metabase/issues/56334), [#56254](https://github.com/metabase/metabase/issues/56254), [#56942](https://github.com/metabase/metabase/issues/56942))

**Embedding**

- Support SAML for Embedded Analytics SDK auth ([#56869](https://github.com/metabase/metabase/issues/56869), [#58641](https://github.com/metabase/metabase/issues/58641))
- Disable PDF and result downloads for individual entities in static and public embedding ([#56131](https://github.com/metabase/metabase/issues/56131),[#56211](https://github.com/metabase/metabase/issues/56211),[#56541](https://github.com/metabase/metabase/issues/56541))
  - The `downloads` url param now accepts values `results` and `pdf` in addition to `true` and `false`.

**Other**

- Keyboard shortcuts ([#57212](https://github.com/metabase/metabase/issues/57212), [#57116](https://github.com/metabase/metabase/issues/57116), [#56812](https://github.com/metabase/metabase/issues/56812), [#56806](https://github.com/metabase/metabase/issues/56806), [#56798](https://github.com/metabase/metabase/issues/56798), [#56610](https://github.com/metabase/metabase/issues/56610), [#56457](https://github.com/metabase/metabase/issues/56457), [#55945](https://github.com/metabase/metabase/issues/55945))
  - Contextual shortcuts for common actions like creating a question or bookmarking a dashboard. Press ? to see the list of shortcuts.

### Enhancements | 55.1

**Reporting**

- Users using free OSS version of Metabase will see “Powered by Metabase” logo in pdf exports in subscriptions ([#58096](https://github.com/metabase/metabase/issues/58096), [#57501](https://github.com/metabase/metabase/issues/57501), [#57266](https://github.com/metabase/metabase/issues/57266), [#57088](https://github.com/metabase/metabase/issues/57088))
- Remember the last download format for the user ([#50651](https://github.com/metabase/metabase/issues/50651))
- Limit available intervals for ‘by the minute’ schedule option ([#56068](https://github.com/metabase/metabase/issues/56068))

**Querying**

- Use parentheses for custom expressions with no parameters ([#56835](https://github.com/metabase/metabase/issues/56835))
  - From now on, type `Count()` instead of `Count`. Existing queries are not affected.
- Use results of another question as a source for filter values for numeric dropdown filters ([#56825](https://github.com/metabase/metabase/issues/56825))
- Use “Enter” to submit a value in dashboard filter widgets ([#57388](https://github.com/metabase/metabase/issues/57388))
- Rename date picker labels: “Specific dates” to “Fixed date range”, “Relative dates” to “Relative date range” ([#56699](https://github.com/metabase/metabase/issues/56699))
- Search by remapped field values in search box filters in query builder ([#56621](https://github.com/metabase/metabase/issues/56621))
- More precise error messages in custom expression editor ([#57332](https://github.com/metabase/metabase/issues/57332), [#57199](https://github.com/metabase/metabase/issues/57199), [#57170](https://github.com/metabase/metabase/issues/57170), [#56984](https://github.com/metabase/metabase/issues/56984),[#56962](https://github.com/metabase/metabase/issues/56962), [#55737](https://github.com/metabase/metabase/issues/55737))

**Data modeling**

- Streamline editing Table Metadata ([#57518](https://github.com/metabase/metabase/issues/57518),[#56374](https://github.com/metabase/metabase/issues/56374), [#56289](https://github.com/metabase/metabase/issues/56289), [#36956](https://github.com/metabase/metabase/issues/36956),[#56060](https://github.com/metabase/metabase/issues/56060), [#58434](https://github.com/metabase/metabase/issues/58434))
  - Only show semantic types compatible with the database field type
  - Better interface for sorting columns
- Segments are easier to view and edit ([#56213](https://github.com/metabase/metabase/issues/56213), [#56151](https://github.com/metabase/metabase/issues/56151), [#56146](https://github.com/metabase/metabase/issues/56146))

**UI**

- Clean up ”+ New” menu and add new “Add entity” buttons ([#57649](https://github.com/metabase/metabase/issues/57649), [#57647](https://github.com/metabase/metabase/issues/57647), [#57641](https://github.com/metabase/metabase/issues/57641), [#57605](https://github.com/metabase/metabase/issues/57605), [#57616](https://github.com/metabase/metabase/issues/57616), [#57555](https://github.com/metabase/metabase/issues/57555), [#57496](https://github.com/metabase/metabase/issues/57496))
  - Remove Collection, Model, and Metric from ”+ New” menu.
  - Collections, models, and metrics can be created from the corresponding “Browse..” pages
  - Collections can also be created from the navigation sidebar
- Improved Admin tasks page ([#56791](https://github.com/metabase/metabase/issues/56791), [#56664](https://github.com/metabase/metabase/issues/56664), [#56491](https://github.com/metabase/metabase/issues/56491), [#56383](https://github.com/metabase/metabase/issues/56383))
  - Support sorting, filtering, and pagination of tasks
  - Add Download, Copy and See logs actions to task details
- Add helper text to empty visualizations to explain how to create a viz ([#55706](https://github.com/metabase/metabase/issues/55706))

**Other**

- Remove zh from the list of supported translations (use a specific `zh-*` locale instead) ([#57672](https://github.com/metabase/metabase/issues/57672))
- Allow “Sync Now” for Google Sheets instead of waiting for next scheduled time ([#54940](https://github.com/metabase/metabase/issues/54940))

<details>
<summary>Read more...</summary>

- Optimize version info fetching ([#58000](https://github.com/metabase/metabase/issues/58000))
- Don’t show schemas for destination databases ([#58409](https://github.com/metabase/metabase/issues/58409))
- feat: move native query sidebar icons to the header ([#58501](https://github.com/metabase/metabase/issues/58501))
- add logging for table filtering during sync ([#58777](https://github.com/metabase/metabase/issues/58777))
- Vertically center radio labels ([#58389](https://github.com/metabase/metabase/issues/58389))
- Use more informative icons in Filter popover ([#58377](https://github.com/metabase/metabase/issues/58377))
- Fix timeline event tooltip date text color for SDK ([#58122](https://github.com/metabase/metabase/issues/58122))
- Remove footer from SDK-embedded dashboards ([#57779](https://github.com/metabase/metabase/issues/57779))
- Remove entity_id on databases, tables, fields ([#58236](https://github.com/metabase/metabase/issues/58236))
- Fix checking location dashboard filter type ([#57677](https://github.com/metabase/metabase/issues/57677))
- Rename regexextract to regexExtract ([#57013](https://github.com/metabase/metabase/issues/57013))
- Check for Category axis type instead of semantic type Category ([#57128](https://github.com/metabase/metabase/issues/57128))
- Replace `Category` with `has_field_values` check when computing columns compatible with a parameter ([#56825](https://github.com/metabase/metabase/issues/56825))
- Fix the filter input placeholder for remapped fields ([#56691](https://github.com/metabase/metabase/issues/56691))
- Close search results dropdown on Esc in filters in query builder ([#56562](https://github.com/metabase/metabase/issues/56562))
- Fix “Cannot SELECT a Card without including :card_schema” error when viewing history for an old card ([#56394](https://github.com/metabase/metabase/issues/56394))
- Ensure we buffer the output stream for CSV downloads ([#58238](https://github.com/metabase/metabase/issues/58238))
- Update explanation of cron syntax in alert scheduling ([#58518](https://github.com/metabase/metabase/issues/58518))
- Make “Doing science” sentence case instead of all caps ([#58404](https://github.com/metabase/metabase/issues/58404))
- Add field-values endpoint ([#58403](https://github.com/metabase/metabase/issues/58403))
- Clean up settings menu ([#58365](https://github.com/metabase/metabase/issues/58365))
- Standardize form input font size to md (14px) and improve spacing ([#58258](https://github.com/metabase/metabase/issues/58258))
- Fix 401 versus 403 for dataset routes ([#57871](https://github.com/metabase/metabase/issues/57871))
- standardize on ToolbarButton for main view header actions ([#57791](https://github.com/metabase/metabase/issues/57791))
- Fix Python newline in Embedding code templates ([#57350](https://github.com/metabase/metabase/issues/57350))
- Add clarity to the subscription filter copy ([#57299](https://github.com/metabase/metabase/issues/57299))
- Renamed /api/ee/gsheets/folder to /api/ee/gsheets/connection ([#57239](https://github.com/metabase/metabase/issues/57239))
- Prevent non-admins from calling admin-only gsheets endpoints ([#57186](https://github.com/metabase/metabase/issues/57186))
- Hide entity ids from sidebar for embedded entities ([#57052](https://github.com/metabase/metabase/issues/57052))
- Add sorting capabilities to GET /task/ endpoint ([#56795](https://github.com/metabase/metabase/issues/56795))
- Fix flickering when reordering columns in a table ([#56543](https://github.com/metabase/metabase/issues/56543))
- Add filtering capabilities to `/task/` endpoint and add`/task/unique_tasks` endpoint ([#56451](https://github.com/metabase/metabase/issues/56451))
- Only show Goggle Sheets sync status to Admin who started the sync ([#55587](https://github.com/metabase/metabase/issues/55587))

</details>

### API changes

See [API changelog](https://www.metabase.com/docs/v0.55/developers-guide/api-changelog)

### Bug fixes

**Administration**

- Deleting a database with more than 65535 fields will fail ([#58491](https://github.com/metabase/metabase/issues/58491))
- Same table/schema names with different capitalization breaks sync ([#56949](https://github.com/metabase/metabase/issues/56949))
- No error handling when creating, editing, or removing groups ([#52886](https://github.com/metabase/metabase/issues/52886))
- SSO does not respect MAX_SESSION_AGE and MB_SESSION_COOKIES ([#51889](https://github.com/metabase/metabase/issues/51889))
- sync_schema endpoint is synchronous when it should be asynchronous (only snowflake?) ([#41964](https://github.com/metabase/metabase/issues/41964))
- Integer columns in Redshift external tables aren’t receiving valid metadata ([#41788](https://github.com/metabase/metabase/issues/41788))

**Querying**

- Text comparison with ClickHouse UUIDs does not work ([#58579](https://github.com/metabase/metabase/issues/58579))
- Binning information is duplicated in summarization sidebar ([#57697](https://github.com/metabase/metabase/issues/57697))
- Cannot use browser navigation to navigate the Models Editor ([#55486](https://github.com/metabase/metabase/issues/55486))
- Duplicating a model prompts the user to add the model to a dashboard ([#54452](https://github.com/metabase/metabase/issues/54452))
- Default filter name does not respect `include-current` parameter ([#50139](https://github.com/metabase/metabase/issues/50139))
- Users with “Create Queries” Disabled are Prompted to Ask a New Question on empty Dashboards ([#44937](https://github.com/metabase/metabase/issues/44937))
- When x-raying a table, the collection tree in the navigation sidebar does not show the newly created collections ([#57493](https://github.com/metabase/metabase/issues/57493))
- In the search value picker, some values can’t be picked ([#56210](https://github.com/metabase/metabase/issues/56210))
- `Offset(CumulativeSum(...), 1)` does not work ([#55720](https://github.com/metabase/metabase/issues/55720))
- Custom Expression having a date function between 2 aggregation functions returning dates doesn’t work ([#55622](https://github.com/metabase/metabase/issues/55622))
- Column named Count is mishandled in aggregation expression editor when creating new metric ([#55300](https://github.com/metabase/metabase/issues/55300))
- MB_DB_QUERY_TIMEOUT_MINUTES ignored if MB_JDBC_DATA_WAREHOUSE_UNRETURNED_CONNECTION_TIMEOUT_SECONDS value is higher ([#54739](https://github.com/metabase/metabase/issues/54739))
- Public download urls can reach the limit of url length ([#51813](https://github.com/metabase/metabase/issues/51813))
- Implicitly joinable column groups cannot be distinguished ([#46845](https://github.com/metabase/metabase/issues/46845))
- Metrics calculated with filters end up in having conflicts among them ([#25455](https://github.com/metabase/metabase/issues/25455))
- Clicking column name when dropdown menu is open should close menu ([#16789](https://github.com/metabase/metabase/issues/16789))

**Visualization**

- Error message is ugly & unhelpful when rendering a map visualization where the custom geojson has been deleted ([#39134](https://github.com/metabase/metabase/issues/39134))
- Currency label options text not displayed ([#58727](https://github.com/metabase/metabase/issues/58727))
- Visualization’s row count wraps needlessly when the view port is <~1060px wide ([#55518](https://github.com/metabase/metabase/issues/55518))
- Pivot tables don’t show the totals for series that have a unique value ([#52333](https://github.com/metabase/metabase/issues/52333))
- Conditional formatting won’t display on subscriptions when it is applied to multiple columns ([#58234](https://github.com/metabase/metabase/issues/58234))
- Gauge visualization is nonsensical when using a time unit breakout ([#55728](https://github.com/metabase/metabase/issues/55728))
- Changing decimal values of a measure directly impacts the y-axis scale values ([#35046](https://github.com/metabase/metabase/issues/35046))
- “Save as default view” in map visualization does not save card ([#20263](https://github.com/metabase/metabase/issues/20263))

**Reporting**

- Subscription filter values displays technical values for date, which can be difficult to read for humans ([#24651](https://github.com/metabase/metabase/issues/24651))
- Formatting issues in the xlsx export ([#54498](https://github.com/metabase/metabase/issues/54498))
- Min, Max, Average, Distinct values are aggregated as Sum for subtotals and grand total in the xlsx export ([#54497](https://github.com/metabase/metabase/issues/54497))
- Columns with the “Avatar IMG URL” Semantic type will display the url instead of an image when sent out in Subscriptions ([#40189](https://github.com/metabase/metabase/issues/40189))
- Columns are sorted in JSON export, when there more than 8 columns ([#12247](https://github.com/metabase/metabase/issues/12247))

<details>
<summary>Read more...</summary>

**Other**

- Field Values must short circuit on sync ending errors ([#51683](https://github.com/metabase/metabase/issues/51683))
- Fingerprints need to respect effective_type ([#15937](https://github.com/metabase/metabase/issues/15937))
- Padding disappears after changing operator in string filter picker ([#58923](https://github.com/metabase/metabase/issues/58923))
- Metabase should not set the Category semantic type for interger fields ([#33888](https://github.com/metabase/metabase/issues/33888))
- Font doesn’t get updated in the first try ([#45486](https://github.com/metabase/metabase/issues/45486))
- In some circumstances the type dropdown is not visible in full on table metadata page ([#56428](https://github.com/metabase/metabase/issues/56428))
- Field order sidesheet loading state breaks metadata page layout ([#56371](https://github.com/metabase/metabase/issues/56371))
- List of Mongo tables shrinks when editing permissions ([#56823](https://github.com/metabase/metabase/issues/56823))
- Inconsistent question toolbar button background colors when hovered ([#55520](https://github.com/metabase/metabase/issues/55520))
- Switch from card.entity_id to card.id in visualizer entities ([#58285](https://github.com/metabase/metabase/issues/58285))
- Exclude Current collection from recents when moving items ([#57057](https://github.com/metabase/metabase/issues/57057))
- type/Category is missing non-semantic type ancestors ([#56504](https://github.com/metabase/metabase/issues/56504))
- Column sorting does not work well with predefined column orders ([#56482](https://github.com/metabase/metabase/issues/56482))
- Cannot change field’s FK type mapping in data reference ([#55618](https://github.com/metabase/metabase/issues/55618))
- Cannot change field’s semantic type in field detail view in data reference ([#55617](https://github.com/metabase/metabase/issues/55617))
- `lang` attribute doesn’t respect user locale, uses instance locale instead. ([#49538](https://github.com/metabase/metabase/issues/49538))

</details>
