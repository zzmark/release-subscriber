# Metabase 61.3

[Official changelog](https://www.metabase.com/changelog/61#metabase-613)

## Upgrading | 61.3

### Metabase Open Source | 61.3

- Docker image: [`metabase/metabase:v0.61.3.x`](https://hub.docker.com/r/metabase/metabase/tags)
- [JAR download](https://downloads.metabase.com/v0.61.3.x/metabase.jar)

### Metabase Enterprise | 61.3

- Docker image: [`metabase/metabase-enterprise:v1.61.3.x`](https://hub.docker.com/r/metabase/metabase-enterprise/tags)
- [JAR download](https://downloads.metabase.com/enterprise/v1.61.3.x/metabase.jar)

## Enhancements | 61.3

**AI**

- Allow Admins to purchase Metabot AI ([#74602](https://github.com/metabase/metabase/issues/74602))
- Prepare the MCP for ChatGPT app ([#74435](https://github.com/metabase/metabase/issues/74435))
- MCP: signal tool-list changes to clients (GHY-3661) ([#74679](https://github.com/metabase/metabase/issues/74679))
- Collect Metabot feedback on self-hosted instances ([#74555](https://github.com/metabase/metabase/issues/74555))
- [AI Analytics] Trim all metabot tables to MB_AI_USAGE_MAX_RETENTION_DAYS ([#74035](https://github.com/metabase/metabase/issues/74035))
- [AI Analytics] Date filters respect retention period ([#74441](https://github.com/metabase/metabase/issues/74441))
- [AI Analytics] Add sorting conversation by profile, user name, and ip address. ([#74380](https://github.com/metabase/metabase/issues/74380))

**Other**

- Add upsell for Remote sync in Admin settings ([#73948](https://github.com/metabase/metabase/issues/73948))
- Add no writable databases state to transforms pages ([#72880](https://github.com/metabase/metabase/issues/72880))
- Use transform timeout for queries inside transforms ([#72522](https://github.com/metabase/metabase/issues/72522))
- Strip redundant card fields from serdes output ([#72055](https://github.com/metabase/metabase/issues/72055))

## Bug fixes | 61.3

**Administration**

- Test notifications from security center are sent to invalid addresses ([#73693](https://github.com/metabase/metabase/issues/73693))
- AI settings flicker as they auto-reload, losing focus ([#73489](https://github.com/metabase/metabase/issues/73489))

**Embedding**

- Frontend errors are always posted to an invalid endpoint ([#74599](https://github.com/metabase/metabase/issues/74599))
- Embed wizard SSO step 3 has extra padding ([#74342](https://github.com/metabase/metabase/issues/74342))
- Navigating to another dashboard from InteractiveDashboard breaks styling ([#74312](https://github.com/metabase/metabase/issues/74312))
- Modular Embedding: Inconsistency Between Save options for New Question & New Dashboard in Metabase-Browser Component ([#72917](https://github.com/metabase/metabase/issues/72917))

**Querying**

- Search box filter 500 error with UUID column type and value-label remapping at filter config level ([#74766](https://github.com/metabase/metabase/issues/74766))
- Direct upgrade from v59 to v61 fails migration ([#74443](https://github.com/metabase/metabase/issues/74443))

**Other**

- NullPointerException in render-minibar crashes Slack/email notifications ([#74007](https://github.com/metabase/metabase/issues/74007))
