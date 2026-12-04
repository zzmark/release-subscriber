# Metabase 62.19

[Official changelog](https://www.metabase.com/changelog/62#metabase-6219)

## Upgrading | 62.19

### Metabase Open Source | 62.19

- Docker image: [`metabase/metabase:v0.62.19.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.62.19.x/metabase.jar)

### Metabase Enterprise | 62.19

- Docker image: [`metabase/metabase-enterprise:v1.62.19.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.62.19.x/metabase.jar)

## Enhancements | 62.19

### Administration

- Encrypt only settings that are secret or integrity-critical [#81506](https://github.com/metabase/metabase/pull/81506)
- Encrypt plaintext values of encrypted-at-rest columns on startup [#81498](https://github.com/metabase/metabase/pull/81498)
- Never encrypt the app DB on startup when there is existing data; add `enable-encryption` command [#81237](https://github.com/metabase/metabase/pull/81237)
- Encrypt subscription/alert recipient details; enforce allow-list on send [#81227](https://github.com/metabase/metabase/pull/81227)
- Store passwords and reset tokens in auth_identity [#80718](https://github.com/metabase/metabase/pull/80718)

### Embedding

- Allow embedding SDK target for SAML popups [#80479](https://github.com/metabase/metabase/pull/80479)

### Operation

- Skip extra server round-trips when loading data [#80958](https://github.com/metabase/metabase/pull/80958)
- Include full log output in profiling bundle [#80848](https://github.com/metabase/metabase/pull/80848)

### Querying

- Auth-check transform source [#80328](https://github.com/metabase/metabase/pull/80328)
- Filter server-side when all target schemas are exactly named [#81250](https://github.com/metabase/metabase/pull/81250)

## Bug fixes | 62.19

### Administration

- Fix per-table permission queries in db metadata endpoint [#81397](https://github.com/metabase/metabase/pull/81397)
- Don’t use app DB pool to probe for initial connectivity [#81232](https://github.com/metabase/metabase/issues/81232)
- Return an actionable error when an export target ID does not exist [#80809](https://github.com/metabase/metabase/pull/80809)
- Check revision revert perms against the table of the restored definition [#80553](https://github.com/metabase/metabase/pull/80553)
- Gate Slack bug reports on bug-reporting-enabled and enforce attribution to session user when non-anon [#80467](https://github.com/metabase/metabase/pull/80467)
- Check the email_verified claim in the generic OIDC provider [#80269](https://github.com/metabase/metabase/pull/80269)
- Fix quadratic :is_personal hydration in GET /api/collection [#79073](https://github.com/metabase/metabase/pull/79073)
- Match SSO group names by exact string value when syncing memberships [#80615](https://github.com/metabase/metabase/pull/80615)
- Restrict notification markdown link schemes and diff pulse recipients by email [#80597](https://github.com/metabase/metabase/pull/80597)

### Database

- Properly set the report timezone for ClickHouse [#79671](https://github.com/metabase/metabase/issues/79671)
- Take ClickHouse’s date bucketing into account [#79648](https://github.com/metabase/metabase/issues/79648)
- BigQuery: map java.math.BigInteger to INT64 in query parameters [#78844](https://github.com/metabase/metabase/pull/78844)

### Embedding

- Refresh MCP Apps UI credentials before expiry [#80853](https://github.com/metabase/metabase/issues/80853)
- Restrict :param_fields in public/embed endpoints to public Field columns and enabled parameters [#81383](https://github.com/metabase/metabase/pull/81383)
- Check embedding SAML popup source [#80494](https://github.com/metabase/metabase/pull/80494)

### Operation

- Adhere to HTTP PUT spec for notification API [#79821](https://github.com/metabase/metabase/pull/79821)

### Querying

- Escape LIKE metacharacters in user-supplied search strings [#81161](https://github.com/metabase/metabase/pull/81161)
- Compile current time in filters in the converted timezone for Postgres [#80155](https://github.com/metabase/metabase/issues/80155)

### Reporting

- Fix tenant collections showing up as unknown in the dashboard question picker [#80726](https://github.com/metabase/metabase/issues/80726)
