# Metabase 63.16

[Official changelog](https://www.metabase.com/changelog/63#metabase-6316)

## Upgrading | 63.16

### Metabase Open Source | 63.16

- Docker image: [`metabase/metabase:v0.63.16.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.63.16.x/metabase.jar)

### Metabase Enterprise | 63.16

- Docker image: [`metabase/metabase-enterprise:v1.63.16.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.63.16.x/metabase.jar)

## Enhancements | 63.16

### Administration

- Encrypts subscription and alert recipient details, and enforces the email allow-list when sending. [#81227](https://github.com/metabase/metabase/pull/81227)
- Require native query permission to author native query actions through API [#80612](https://github.com/metabase/metabase/pull/80612)

### Database

- Improve performance by filtering database schemas server-side when all target schemas are exactly named. [#81250](https://github.com/metabase/metabase/pull/81250)

### Operation

- Profiling bundles now include the full log output for easier troubleshooting. [#80848](https://github.com/metabase/metabase/pull/80848)

### Querying

- Improved performance by reducing unnecessary server round-trips when loading data. [#80958](https://github.com/metabase/metabase/pull/80958)

## Fixes | 63.16

### Administration

- Serialization export now returns a clear, actionable error when the specified target collection ID doesn’t exist. [#80809](https://github.com/metabase/metabase/pull/80809)
- Metabase no longer auto-encrypts an existing app DB on startup; use the new `enable-encryption` command to encrypt it explicitly. [#81237](https://github.com/metabase/metabase/pull/81237)
- Fix GET /api/database/:id/metadata failing for non-admin users with table-level permissions [#81397](https://github.com/metabase/metabase/pull/81397)
- Fix permission check when reverting a revision to correctly validate against the restored table’s definition. [#80553](https://github.com/metabase/metabase/pull/80553)
- Fixed a security issue where the Slack bug-report API ignored its feature flag setting and trusted caller-supplied identity instead of the actual session user. [#80467](https://github.com/metabase/metabase/pull/80467)
- Fixes a security issue where JWT SSO group sync could allow SQL injection via crafted group claims during login. [#80615](https://github.com/metabase/metabase/pull/80615)
- Fixes a security issue where generic OIDC login didn’t verify the email_verified claim, which could allow account takeover. [#80269](https://github.com/metabase/metabase/pull/80269)
- Metabot access permissions for “All tenant users” not cleared when switching to group-level permissions [#80394](https://github.com/metabase/metabase/issues/80394)

### Database

- Fixed ClickHouse driver to properly send session_timezone, so date filters now respect the report timezone. [#79671](https://github.com/metabase/metabase/issues/79671)
- Fixed a regression causing ClickHouse queries with week/month/quarter/year bucketing on nested source queries to fail with an “Illegal type” error. [#79648](https://github.com/metabase/metabase/issues/79648)

### Embedding

- MCP Apps UI credentials now refresh automatically before they expire, preventing cached resources from losing access. [#80853](https://github.com/metabase/metabase/issues/80853)
- Public and embedded dashboards/questions now only expose parameter fields that are public Field columns and enabled parameters. [#81383](https://github.com/metabase/metabase/pull/81383)
- Fixes concurrent guest embeds sharing the same JWT/guest token, so multiple embedded questions now work correctly. [#81021](https://github.com/metabase/metabase/issues/81021)
- Fixed tenant-specific collections showing as “Unknown” in the dashboard question picker breadcrumbs. [#80726](https://github.com/metabase/metabase/issues/80726)
- Fixes a security issue by validating the source of the SAML popup window used for embedding authentication. [#80494](https://github.com/metabase/metabase/pull/80494)

### Operation

- Show underlying connection errors when Metabase fails to connect to the application database at startup [#81232](https://github.com/metabase/metabase/issues/81232)

### Organization

- Fixed a bug where updating a notification without including its ID in the request body deleted the notification and returned a 404 error. [#79821](https://github.com/metabase/metabase/pull/79821)

### Reporting

- Fixes a security issue allowing unsafe HTML/script injection via Dashboard Heading cards in email notifications, and restricts markdown links to safe schemes. [#80597](https://github.com/metabase/metabase/pull/80597)

### Visualization

- Fixed blank/collapsed visualization preview when creating a new question in the dashboard query builder. [#79893](https://github.com/metabase/metabase/issues/79893)
