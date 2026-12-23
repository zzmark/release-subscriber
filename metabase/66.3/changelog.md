# Metabase 66.3

[Official changelog](https://www.metabase.com/changelog/66#metabase-663)

## Upgrading | 66.3

### Metabase Open Source | 66.3

- Docker image: [`metabase/metabase:v0.66.3.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.66.3.x/metabase.jar)

### Metabase Enterprise | 66.3

- Docker image: [`metabase/metabase-enterprise:v1.66.3.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.66.3.x/metabase.jar)

## Enhancements | 66.3

### AI

- Metabot no longer spends a step loading the read-resource skill outside the SQL editor, and read_resource’s description now includes the reading tips. [#89623](https://github.com/metabase/metabase/pull/89623)
- Metabot tool results no longer repeat the same instructions on every call, which reduces token use in long conversations. [#90264](https://github.com/metabase/metabase/pull/90264)
- Metabot no longer reads a field’s sample values before a plain group-by, saving an LLM call. It still reads them before filters. [#89630](https://github.com/metabase/metabase/pull/89630)
- Metabot sends shorter tool definitions with each LLM call, reducing token usage and cost. [#89486](https://github.com/metabase/metabase/pull/89486)

### Other

- Data test pages no longer show the previous transform or test while the next one loads. [#90317](https://github.com/metabase/metabase/pull/90317)

## Bug fixes | 66.3

### Database

- Editing a Basic (implicit) model action breaks serialization export and Git sync for its collection [#90778](https://github.com/metabase/metabase/issues/90778)

### Querying

- Deselect/selecting unfolded json columns doesn’t work on joined tables [#90629](https://github.com/metabase/metabase/issues/90629)
