# Metabase 63.22

[Official changelog](https://www.metabase.com/changelog/63#metabase-6322)

## Upgrading | 63.22

### Metabase Open Source | 63.22

- Docker image: [`metabase/metabase:v0.63.22.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.63.22.x/metabase.jar)

### Metabase Enterprise | 63.22

- Docker image: [`metabase/metabase-enterprise:v1.63.22.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.63.22.x/metabase.jar)

## Bug fixes | 63.22

### Administration

- Drop fingerprint from sandboxed responses [#83366](https://github.com/metabase/metabase/pull/83366)
- Address DWH and RLCS corner case [#85440](https://github.com/metabase/metabase/issues/85440)
- Distrust emSign ECC Root CA - G3 in Docker images [#85066](https://github.com/metabase/metabase/pull/85066)
- Improve header validation [#82509](https://github.com/metabase/metabase/pull/82509)
- Improve metabase.PREMIUM_FEATURES_LAST_UPDATED cookie handling [#82514](https://github.com/metabase/metabase/pull/82514)

### Database

- Bump clickhouse versions to 26.9 / 0.11.0 [#82869](https://github.com/metabase/metabase/issues/82869)
- Add Add-Opens to the jar manifest [#85226](https://github.com/metabase/metabase/pull/85226)
- Close empty pool after failed connection [#84206](https://github.com/metabase/metabase/issues/84206)
- Allow using thrift client in databricks driver if specified. [#79840](https://github.com/metabase/metabase/issues/79840)

### Querying

- Better snippet reference checking [#83685](https://github.com/metabase/metabase/pull/83685)

### Dashboards

- Apply chain filter constraints behind one-to-many joins as semi-joins [#83955](https://github.com/metabase/metabase/pull/83955)

### Organization

- Don’t send Referer header on POST /oauth/authorize/decision [#76305](https://github.com/metabase/metabase/issues/76305)

### Other

- Send Metabot’s structured queries to the frontend as MBQL 5 [#83113](https://github.com/metabase/metabase/issues/83113)
