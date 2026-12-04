# Version report format and publication checks

Read this together with `.release-monitor/style-guide.md` and the product's `.release-monitor/software/<slug>.yaml` (`glossary:` and `notes:`) when writing a version, after its source-specific reference. The software config may require additional files or Release Card props.

## Three required files

- `<slug>/<version>/changelog.md`: full original upstream text, except configured extraction/aggregation. Preserve headings, item order, links, code, commands, identifiers, and version strings.
- `<slug>/<version>/changelog.zh.md`: translate every source section and item into natural, domain-accurate Simplified Chinese using a high-capability model with product context and the YAML `glossary:`. Never use raw machine translation or low-capability models (including "MT then polish"). For huge changelogs (e.g. ClickHouse, major Metabase releases), translate by top-level section chunks and perform a cross-chunk terminology and structure audit. Keep the same structure and 100% of URLs, CommonMark inline code/fences, SQL, REST paths, CLI commands, OIDC claims, identifiers, version strings, package names, and PR/CVE/GHSA IDs. Follow `.release-monitor/style-guide.md` formatting rules: Simplified Chinese quotes `“...”` (never `「...」`), ASCII parens around PR numbers `(#123)` and bare URLs `(https://...)` (never glue `）` or `。` onto a bare URL), zero raw HTML entities (`&lt;`, `&gt;`, `&#95;`) in prose, and consistent `修复……` phrasing in bugfix sections. Do not replace detailed text with a summary.
- `<slug>/<version>/index.md`: frontmatter, ReleaseCard, `## 概览`, then only the applicable H2 categories in this exact order: `## Breaking Change`, `## New Feature`, `## Performance`, `## Bugfix / Security`. Omit any empty category entirely — never write placeholders (`本版本没有……`, `加入上游 Changelog 所列……`, or generic "see changelog" stubs). Match the concrete depth of repository benchmarks (`clickhouse/26.10/index.md`, `logto/1.46.0/index.md`, `gitea/28.3.0/index.md`): include real upgrade caveats in `## 概览`, and explicitly cover upstream Breaking Changes, Performance improvements, and Security/CVE/GHSA advisories (including CVEs disclosed in official Gitea/Runner release blogs) with concrete identifiers.

Use the repository’s existing benchmark pages as style examples. The minimum shape for `index.md` is:

~~~md
---
title: <软件名> <版本> 更新总结
description: <软件名> <版本> 的中文更新总结、原始 Changelog 与简体中文翻译。
---

<ReleaseCard
  software="<软件名>"
  version="<目录版本>"
  date="<UTC YYYY-MM-DD>"
  repository-url="<上游仓库 URL>"
  docs-url="<官方文档 URL>"
  release-url="<本次上游版本 URL>"
/>

## 概览

<主要变化、版本定位和必要的升级注意事项>

## <实际有内容的分类>

- <有来源依据的具体变化>
~~~

ReleaseCard renders the two local changelog links. ClickHouse adds presentation links, LTS and accent props as specified in its config. Do not assign an unconfigured accent.

## Integrate

1. Insert a row for the version in `<slug>/index.md`, newest first, using the verified UTC date and links to all three files. Include software-specific columns such as ClickHouse presentation/LTS or Gitea/Runner blog links.
2. Run `npm run releases:sync-home` and review the homepage diff. It updates only the latest-version cells.
3. Run `node scripts/release-check.mjs --slug <slug>` for fast per-product validation, then run full `npm run releases:check` (or `npm run releases:lint`) and `npm run docs:build`. Fix all metadata, structural parity, formatting, glossary, summary coverage, presentation HTML, navigation, or dead-link issues before finishing. CI runs `npm run releases:check` and `npm run docs:build` before deployment.
4. Independently review original and translation section by section for semantic accuracy, logical direction (especially security and negation), terminology consistency, and summary depth. Automated checks enforce structural and quality gates, but cannot replace human-level verification of domain meaning.

Temporary source downloads belong in `.release-work.local/`. Existing historical reports are immutable unless the user requested a correction or a product rule explicitly requires updating `index.md` on blog supplementation (Gitea / Gitea Runner).
