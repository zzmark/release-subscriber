# Metabase 61.1

[Official changelog](https://www.metabase.com/changelog/61#metabase-611)

## What’s in the release? | 61.1

- [Embedded analytics updates](https://www.metabase.com/changelog/61#embedded-analytics-updates--611)
- [AI updates](https://www.metabase.com/changelog/61#ai-updates--611)
- [New features](https://www.metabase.com/changelog/61#new-features--611)
- [Enhancements](https://www.metabase.com/changelog/61#enhancements--611)
- [Bug fixes](https://www.metabase.com/changelog/61#bug-fixes--611)

## Upgrading | 61.1

### Metabase Open Source | 61.1

- Docker image: [`metabase/metabase:v0.61.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.61.x/metabase.jar)

### Metabase Enterprise | 61.1

- Docker image: [`metabase/metabase-enterprise:v1.61.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.61.x/metabase.jar)

## Embedded analytics updates | 61.1

- **Detailed usage analytics for embeds** (Pro/Enterprise)
  - A new dashboard in [Usage analytics](https://www.metabase.com/docs/latest/usage-and-performance-tools/usage-analytics) collection shwoing a breakdown of embedding views and users by the embed, auth type, tenant etc.
  - Turn on PII identification to also record analytics by host, user agent, IP etc.
  - New columns in the query log analytics indicating whether the DB routing or impersonation was used.
- **Themes for modular embedding** (Pro/Enterprise)
  - Create and save preset appearance themes for your embeds (fonts, colors..), and apply them with one click.
  - Go to **Admin > Embedding > Themes** to create and save a theme, and then use it in the embed wizard (Ctrl+k > New Embed).
- **Mobile experience for modular embeds**
  - We improved touch interactions for charts, viz settings, query builder, and collection browser for embedded components on mobile.
- **Add token renewal mechanism for guest JWT based embeds** ([#69010](https://github.com/metabase/metabase/issues/69010))
  - Previously, JWT tokens for guest embeds were not regenerated automatically, which caused issues for users like resetting filters
  - Now you can provide `guestEmbedProviderUri` in the main config to point to the endpoint fetching refreshed JWT
- **Other embedded analytics updates**
  - Embedding onboarding improvements: get back to the guide after connecting a database and creating a dashboard, hide sample database from RLS setup
  - Add upsells for Pro features in modular analytics setup wizard
  - Introduce `useMetabot` hook to customize layouts of embedded AI chat
  - Support trusted publisher on the Embedding SDK npm package release workflow

## AI updates | 61.1

- **Permission controls and usage limits for AI** (Pro/Enterprise)
  - Configure what AI tools each user group can use (if any) - like AI chat, SQL generation etc
  - Configure global and per-group token or message limit
  - Go to **Admin > AI > Usage access** to get started
- **AI usage analytics** (Pro/Enterprise)
  - Monitor token usage by date, user group
- **Metabot AI customization** (Pro/Enterprise)
  - Configure the name and icon for Metabase’s built-in AI agent
  - Go to **Admin > AI > Customization** to get started
- **Add your own system prompts** (Pro/Enterprise)
  - Add preset instructions for each of Metabot’s main tools: general chat, natural language queries, and SQL generation that work like a system prompt
  - Go to **Admin > AI > System prompts** to get started
- **Smarter Metabot**
  - We greatly expanded what Metabot can do in the query builder: now it can use custom expressions, create custom columns, use joins, build multi-step queries etc.

## New features | 61.1

- See **[AI updates](https://www.metabase.com/changelog/61#ai-updates--610-beta)** and **[Embedded analytics updates](https://www.metabase.com/changelog/61#embedded-analytics-updates--610-beta)**
- **Consumption-based transform pricing**
  - Pay per transform run, rather than in bulk
  - Your first 1000 transforms are free!
- **Do math with metrics**
  - In Metrics explorer, you can do math operations with Metrics, even if they’re coming from different tables and databases, e.g. you can compute `Revenue Per User` as `Revenue / Daily Active Users` regardless of which data sources those metrics are associated with
  - To get started, visit a metric and start typing expressions in the top bar

## Notable UI changes | 61.1

- When viewing a metric in the metric explorer, use *left click* to bring up a breakout menu, rather than *right click*
- When adding multiple metrics in the metric explorer’s top bar, you need to type a comma, add a new metric, and press Enter - instead of selecting a metric from a list

## Enhancements | 61.1

- Disable transform jobs without deleting them
- Add segments to Metric Explorer filters
- Add “Totals” tab to Metrics explorer with, well, the total of the metric (without breakouts)
- Parameters in the body of JWT ([#47486](https://github.com/metabase/metabase/issues/47486))

<details>
<summary>More enhancements...</summary>

**Metrics**

- Show “No results” empty state in Metric Viewer ([#73705](https://github.com/metabase/metabase/issues/73705))
- Use Mini Picker and Entity Picker in Metrics Viewer ([#73137](https://github.com/metabase/metabase/issues/73137))
- Fix Metrics Viewer “No compatible dimensions” error ([#72731](https://github.com/metabase/metabase/issues/72731))
- Fix duplicated dimensions in Metrics Viewer tab picker and incorrect ‘Multiple dimensions’ label ([#72637](https://github.com/metabase/metabase/issues/72637))
- Dimension and chart interestiningness calculation functions ([#72630](https://github.com/metabase/metabase/issues/72630))
- allow metrics with numeric names ([#71870](https://github.com/metabase/metabase/issues/71870))
- GDGT-2089: Adjust viz settings sidebar styling ([#71472](https://github.com/metabase/metabase/issues/71472))

**Remote sync and serialization**

- Serdes fixes for python transforms ([#71735](https://github.com/metabase/metabase/issues/71735))
- Serdes file and folder human readable names ([#71583](https://github.com/metabase/metabase/issues/71583))
- Serdes skip default values ([#71544](https://github.com/metabase/metabase/issues/71544))
- Fix serdes breaking on IDs for db/table/fields for non-existent entities ([#72399](https://github.com/metabase/metabase/issues/72399))
- Fix git sync to remove stale YAML files from managed export directories ([#71739](https://github.com/metabase/metabase/issues/71739))
- Use partial settings update when switching branches during Remote Sync conflict ([#69874](https://github.com/metabase/metabase/issues/69874))

**Transforms**

- Show transform inspector as upsell when feature is not enabled ([#71341](https://github.com/metabase/metabase/issues/71341))
- Show tooltip on disabled databases when creating transforms ([#70987](https://github.com/metabase/metabase/issues/70987))

**AI**

- Add prompt caching for Anthropic models ([#72851](https://github.com/metabase/metabase/issues/72851))
- Upsells for AI analytics, controls, customization, and prompts sections ([#73515](https://github.com/metabase/metabase/issues/73515))
- Move mcp and agent api to their own settings page ([#73838](https://github.com/metabase/metabase/issues/73838))
- Add titles to tools in API to match Claude Connector requirements ([#73725](https://github.com/metabase/metabase/issues/73725))
- Misc AI search and querying tool improvements ([#73304](https://github.com/metabase/metabase/issues/73304))
- Add cursor deeplink button in admin UI for MCP setup ([#72890](https://github.com/metabase/metabase/issues/72890))
- Add create_question and create_dashboard MCP tools ([#72742](https://github.com/metabase/metabase/issues/72742))
- endpoint for exposing field values ([#73003](https://github.com/metabase/metabase/issues/73003))

**Administration**

- Implement current-user-table-privileges for Oracle and SQL Server to fix N+1 query ([#72043](https://github.com/metabase/metabase/issues/72043))

**Other**

- Use square and octagonal color harmonies in embedding themes ([#73535](https://github.com/metabase/metabase/issues/73535))
- Parameters in the body rather than on the body of the JWT ([#47486](https://github.com/metabase/metabase/issues/47486))

</details>

## Bug fixes | 61.1

**Administration**

- Remote sync document load fails revision event ([#72293](https://github.com/metabase/metabase/issues/72293))
- databases/schemas with all tables blocked showing as granular in database/schema view ([#73520](https://github.com/metabase/metabase/issues/73520))
- Snowflake tables with UUID columns fail to sync: “no Fields associated with it” ([#71595](https://github.com/metabase/metabase/issues/71595))
- Foreign key relationships sync does not work on sqlite ([#45788](https://github.com/metabase/metabase/issues/45788))

**Database**

- There was a field matching error when using the field filter of Metabase to query Athena’s data ([#47003](https://github.com/metabase/metabase/issues/47003))
- function floor(money) does not exist ([#32068](https://github.com/metabase/metabase/issues/32068))

**Embedding**

- Auth embed race prevents EE translation endpoint setup ([#73927](https://github.com/metabase/metabase/issues/73927))
- Embedding SDK auth status hook stays null after initial load and only updates after route changes ([#73608](https://github.com/metabase/metabase/issues/73608))
- Confusing Messaging when selecting “New Exploration” from Breadcrumbs in Modular Embed ([#72918](https://github.com/metabase/metabase/issues/72918))
- Modular Embedding - No Progress Indicator for PDF Exports ([#72771](https://github.com/metabase/metabase/issues/72771))
- Content translation endpoint is set wrong on Guest embeds on EE instances ([#71279](https://github.com/metabase/metabase/issues/71279))
- Linked drop-down filter does not work for static embedded views based on the “filter operator -> contains” ([#57028](https://github.com/metabase/metabase/issues/57028))
- SDK styles leak to the host app ([#72956](https://github.com/metabase/metabase/issues/72956))
- Modular Embedding - No Progress Indicator for PDF Exports ([#72771](https://github.com/metabase/metabase/issues/72771))
- Admins can’t browse shared collections in question picker ([#71936](https://github.com/metabase/metabase/issues/71936))

**Organization**

- /browse/databases/:id freezes for schema-less databases (Mongo/MariaDB), “Maximum update depth exceeded” ([#73928](https://github.com/metabase/metabase/issues/73928))
- Save document modal defaults to disabled Library ([#73538](https://github.com/metabase/metabase/issues/73538))
- Document loading state is not centered ([#73442](https://github.com/metabase/metabase/issues/73442))
- Recently created question not on the recents list until opened again ([#70014](https://github.com/metabase/metabase/issues/70014))
- Flicker when clicking on expanded collection in sidebar ([#73291](https://github.com/metabase/metabase/issues/73291))

**Querying**

- Metabase builds the wrong query on nested questions with JSON fields ([#73776](https://github.com/metabase/metabase/issues/73776))
- Bug: Invalid SQL syntax generated for SQL Server 2019 (TOP combined with OFFSET/FETCH) using MCP ([#73483](https://github.com/metabase/metabase/issues/73483))
- Between field filter widget sends null parameter value when empty, causing persistent run-button overlay ([#70311](https://github.com/metabase/metabase/issues/70311))
- `drill-thru/distribution` gets returned for aggregated query metric ([#34341](https://github.com/metabase/metabase/issues/34341))

**Reporting**

- When trying to edit a title of a Number card on the dashboard, the title is in “Conditional Colors” ([#73070](https://github.com/metabase/metabase/issues/73070))
- Can’t save a question living in a dashboard in the same collection the dashboard lives in ([#71047](https://github.com/metabase/metabase/issues/71047))
- Query Unexpectedly Re-Executes on Tab Navigation in Some Cases ([#70534](https://github.com/metabase/metabase/issues/70534))

**Other**

- Upgrade to 61 beta from 60 Fails ([#74047](https://github.com/metabase/metabase/issues/74047))
- “Sign with SSO” shown on login screen when Metabot in Slack is enabled([#73672](https://github.com/metabase/metabase/issues/73672))
- Dark mode flashes light mode when opening Data Studio ([#72487](https://github.com/metabase/metabase/issues/72487))
- “Have Metabot fix it” resets SQL variable configuration ([#68991](https://github.com/metabase/metabase/issues/68991))
- Dashboard subscription should still work if Slack channel is renamed ([#19496](https://github.com/metabase/metabase/issues/19496))
