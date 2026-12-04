# Metabase 61.21

[Official changelog](https://www.metabase.com/changelog/61#metabase-6121)

## Upgrading | 61.21

### Metabase Open Source | 61.21

- Docker image: [`metabase/metabase:v0.61.21.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.61.21.x/metabase.jar)

### Metabase Enterprise | 61.21

- Docker image: [`metabase/metabase-enterprise:v1.61.21.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.61.21.x/metabase.jar)

## Enhancements | 61.21

### Administration

- Encrypt plaintext values of encrypted-at-rest columns on startup [#81498](https://github.com/metabase/metabase/pull/81498)
- Never encrypt the app DB on startup when there is existing data; add `enable-encryption` command [#81237](https://github.com/metabase/metabase/pull/81237)
- Encrypt subscription/alert recipient details; enforce allow-list on send [#81227](https://github.com/metabase/metabase/pull/81227)
- Health check per engine [#78813](https://github.com/metabase/metabase/pull/78813)
- Store passwords and reset tokens in auth_identity [#80718](https://github.com/metabase/metabase/pull/80718)
- Document additional Metabot environment variables [#79662](https://github.com/metabase/metabase/pull/79662)

### Embedding

- Allow embedding sdk target for saml popups [#80479](https://github.com/metabase/metabase/pull/80479)

### Operation

- Skip extra server round-trips when loading data [#80958](https://github.com/metabase/metabase/pull/80958)

### Querying

- Filter server-side when all target schemas are exactly named [#81250](https://github.com/metabase/metabase/pull/81250)

## Bug fixes | 61.21

### Administration

- Fix per-table permission queries in db metadata endpoint [#81397](https://github.com/metabase/metabase/pull/81397)
- Don’t use app DB pool to probe for initial connectivity [#81232](https://github.com/metabase/metabase/issues/81232)
- Check revision revert perms against the table of the restored definition [#80553](https://github.com/metabase/metabase/pull/80553)
- Gate slack bug reports on bug-reporting-enabled and enforce attribution to session user when non-anon [#80467](https://github.com/metabase/metabase/pull/80467)
- Match SSO group names by exact string value when syncing memberships [#80615](https://github.com/metabase/metabase/pull/80615)

### Database

- Take ClickHouse’s date bucketing into account [#79648](https://github.com/metabase/metabase/issues/79648)
- BigQuery: map java.math.BigInteger to INT64 in query parameters [#78844](https://github.com/metabase/metabase/pull/78844)

### Embedding

- Restrict :param_fields in public/embed endpoints to public Field columns and enabled parameters [#81383](https://github.com/metabase/metabase/pull/81383)
- Check embedding saml popup source [#80494](https://github.com/metabase/metabase/pull/80494)

### Operation

- Escape parameter & heading text when rendering notification emails [#80055](https://github.com/metabase/metabase/pull/80055)
- Return an actionable error when an export target id does not exist [#80809](https://github.com/metabase/metabase/pull/80809)
- Adhere to HTTP put spec for notification API [#79821](https://github.com/metabase/metabase/pull/79821)

### Organization

- Restrict notification markdown link schemes and diff pulse recipients by email [#80597](https://github.com/metabase/metabase/pull/80597)

### Querying

- Compile current time in filters the converted timezone for Postgres [#80155](https://github.com/metabase/metabase/issues/80155)
- Skip fields when browsing tables of a schema-less database [#79101](https://github.com/metabase/metabase/pull/79101)

### Reporting

- Fix tenant collections showing up as unknown in the dashboard question picker [#80726](https://github.com/metabase/metabase/issues/80726)
