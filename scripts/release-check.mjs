import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { formatIssue, lintVersion, parseCliArgs } from './release-lint.mjs'

const { slugs, versions: versionFilter, root, syncHome } = parseCliArgs(process.argv.slice(2))
const read = (path) => readFileSync(resolve(root, path), 'utf8')
const versionPattern = /^\d+(?:\.(?:\d+|x)){0,2}(?:[-+].+)?$/
const compareVersions = (a, b) => b.localeCompare(a, undefined, { numeric: true, sensitivity: 'base' })
const parseVersionPart = (part) => (part === 'x' ? 0 : Number(part))
const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
const isMetabaseArchive = (version) => /^\d+\.x$/.test(version)
function isValidIsoDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false
  const [y, m, d] = value.split('-').map(Number)
  const dt = new Date(Date.UTC(y, m - 1, d))
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d
}
function isValidMetabaseEolCell(value, version, hasLts) {
  if (isValidIsoDate(value)) return true
  return isMetabaseArchive(version) && !hasLts && value === '已 EOL'
}
const metadataErrors = []
const lintIssues = []

function field(yaml, section, key) {
  const match = yaml.match(new RegExp(`^${section}:\\s*\\r?\\n((?:^[ \\t]+.*\\r?\\n?)*)`, 'm'))
  return match?.[1].match(new RegExp(`^  ${key}:\\s*(.+)$`, 'm'))?.[1]?.trim().replace(/^['"]|['"]$/g, '')
}

const catalog = read('.release-monitor/catalog.yaml')
const products = [...catalog.matchAll(/^  - slug: ([\w-]+)\r?\n    status: (active|planned)\r?\n    config: ([^\r\n]+)/gm)]
if (!products.length) metadataErrors.push({ severity: 'error', file: '.release-monitor/catalog.yaml', line: null, rule: 'catalog', message: 'catalog.yaml has no software entries' })

const validSlugs = new Set(products.map((p) => p[1]))
if (slugs) {
  for (const s of slugs) {
    if (!validSlugs.has(s)) {
      metadataErrors.push({ severity: 'error', file: '.release-monitor/catalog.yaml', line: null, rule: 'cli-slug', message: `unknown slug "${s}" (valid: ${[...validSlugs].join(', ')})` })
    }
  }
}

const homePath = 'index.md'
let home = read(homePath)
let checkedProducts = 0
let checkedReleases = 0
const latestBySlug = new Map()

for (const [, slug, status, configPath] of products) {
  if (slugs && !slugs.has(slug)) continue
  checkedProducts++
  const config = read(`.release-monitor/${configPath}`)
  const display = field(config, 'software', 'display_name')
  const output = field(config, 'software', 'output_directory')
  const configStatus = field(config, 'software', 'status')
  if (field(config, 'software', 'slug') !== slug || output !== slug || configStatus !== status) {
    metadataErrors.push({ severity: 'error', file: `.release-monitor/${configPath}`, line: null, rule: 'config-mismatch', message: `${slug}: catalog and software config disagree` })
  }
  if (!existsSync(resolve(root, slug, 'index.md'))) {
    metadataErrors.push({ severity: 'error', file: `${slug}/index.md`, line: null, rule: 'missing-landing', message: `${slug}: missing landing page` })
    continue
  }
  const versions = readdirSync(resolve(root, slug), { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && versionPattern.test(entry.name))
    .map((entry) => entry.name)
    .sort(compareVersions)
  if (status === 'active' && !versions.length) {
    metadataErrors.push({ severity: 'error', file: `${slug}/index.md`, line: null, rule: 'empty-active-product', message: `${slug}: active product has no releases` })
  }
  if (status === 'planned' && versions.length) {
    metadataErrors.push({ severity: 'error', file: `${slug}/index.md`, line: null, rule: 'planned-has-releases', message: `${slug}: planned product already has releases` })
  }

  const minimum = field(config, 'selection', 'minimum_version')
  const minParts = minimum?.split('.').map(parseVersionPart)
  const landing = read(`${slug}/index.md`)
  const nav = read('.vitepress/config.mts')
  if (!nav.includes(`link: '/${slug}/'`) || !nav.includes(`releaseItems('${slug}')`)) {
    metadataErrors.push({ severity: 'error', file: '.vitepress/config.mts', line: null, rule: 'vitepress-nav', message: `${slug}: missing VitePress navigation or sidebar` })
  }

  if (slug === 'metabase' && !versionFilter) {
    const versionSet = new Set(versions)
    const landingLines = landing.split(/\r\n|\r|\n/)
    let inTable = false
    for (let i = 0; i < landingLines.length; i++) {
      const line = landingLines[i]
      if (/^\|\s*版本\s*\|\s*发布时间（UTC）\s*\|\s*EOL 时间\s*\|/.test(line)) {
        inTable = true
        continue
      }
      if (!inTable) continue
      if (/^\|\s*---/.test(line)) continue
      if (!line.startsWith('|')) {
        inTable = false
        continue
      }
      const cells = line.split('|').slice(1, -1).map((cell) => cell.trim())
      const verMatch = cells[0]?.match(/^(\d+(?:\.(?:\d+|x)){0,2}(?:[-+].+)?)( \(LTS\))?$/)
      if (!verMatch) {
        metadataErrors.push({ severity: 'error', file: `${slug}/index.md`, line: i + 1, rule: 'metabase-landing-row', message: `metabase: unrecognized version cell "${cells[0] ?? ''}"` })
        continue
      }
      const hasLts = Boolean(verMatch[2])
      if (!versionSet.has(verMatch[1])) {
        metadataErrors.push({ severity: 'error', file: `${slug}/index.md`, line: i + 1, rule: 'metabase-landing-row', message: `metabase: landing table row "${verMatch[1]}" has no matching version directory` })
      }
      if (!isValidMetabaseEolCell(cells[2] ?? '', verMatch[1], hasLts)) {
        metadataErrors.push({ severity: 'error', file: `${slug}/index.md`, line: i + 1, rule: 'metabase-eol-date', message: `metabase/${verMatch[1]}: invalid or missing EOL date "${cells[2] ?? ''}" (expected YYYY-MM-DD, or "已 EOL" for unlisted *.x EOL archives)` })
      }
    }
  }

  for (const version of versions) {
    if (versionFilter && !versionFilter.has(version)) continue
    checkedReleases++
    const base = `${slug}/${version}`
    if (minParts) {
      const parts = version.split(/[-+]/, 1)[0].split('.').map(parseVersionPart)
      const firstDifference = Array.from({ length: Math.max(parts.length, minParts.length) }, (_, index) => (parts[index] ?? 0) - (minParts[index] ?? 0)).find((difference) => difference !== 0)
      if (firstDifference < 0) {
        metadataErrors.push({ severity: 'error', file: base, line: null, rule: 'minimum-version', message: `${base}: below configured minimum ${minimum}` })
      }
    }
    const files = ['index.md', 'changelog.md', 'changelog.zh.md']
    for (const file of files) {
      const path = `${base}/${file}`
      if (!existsSync(resolve(root, path)) || !read(path).trim()) {
        metadataErrors.push({ severity: 'error', file: path, line: null, rule: 'missing-file', message: `${base}: missing or empty ${file}` })
      }
    }
    if (!files.every((file) => existsSync(resolve(root, base, file)))) continue

    const page = read(`${base}/index.md`)
    const blogZhUrl = page.match(/release-blog-zh-url="([^"]+)"/)?.[1]
    if (blogZhUrl || (page.includes('release-blog-url=') && field(config, 'processing', 'release_blog_mode') === 'translate_matching_official_post_when_available')) {
      const blogPath = `${base}/blog.zh.md`
      if (blogZhUrl !== './blog.zh' || !existsSync(resolve(root, blogPath)) || !read(blogPath).trim()) {
        metadataErrors.push({ severity: 'error', file: `${base}/index.md`, line: null, rule: 'missing-blog', message: `${base}: missing blog translation or incorrect card link` })
      }
      if (!landing.includes(`./${version}/blog.zh.md`)) {
        metadataErrors.push({ severity: 'error', file: `${slug}/index.md`, line: null, rule: 'missing-landing-blog-link', message: `${base}: missing landing blog translation link` })
      }
    }
    const date = page.match(/\bdate="(\d{4}-\d{2}-\d{2})"/)?.[1]
    const releaseLabel = page.match(/\brelease-label="([^"]+)"/)?.[1] ?? null
    if (!page.includes('<ReleaseCard') || !page.includes(`version="${version}"`) || !page.includes(`software="${display}"`) || !date || !page.includes('release-url="')) {
      metadataErrors.push({ severity: 'error', file: `${base}/index.md`, line: null, rule: 'incomplete-release-card', message: `${base}: incomplete Release Card` })
    }
    if (slug === 'metabase') {
      const rowRe = new RegExp(`^\\| ${escapeRegExp(version)}( \\(LTS\\))? \\| (\\d{4}-\\d{2}-\\d{2}) \\| (\\d{4}-\\d{2}-\\d{2}|已 EOL) \\|`, 'm')
      const rowMatch = landing.match(rowRe)
      const hasLandingLts = Boolean(rowMatch?.[1])
      const isArchive = isMetabaseArchive(version)
      if (!rowMatch || (date && rowMatch[2] !== date) || !isValidMetabaseEolCell(rowMatch[3], version, hasLandingLts)) {
        metadataErrors.push({
          severity: 'error',
          file: `${slug}/index.md`,
          line: null,
          rule: 'landing-row-mismatch',
          message: `${base}: missing landing row, date mismatch, or invalid EOL date column`,
        })
      } else if (isArchive) {
        if (hasLandingLts) {
          if (releaseLabel !== 'LTS') {
            metadataErrors.push({ severity: 'error', file: `${base}/index.md`, line: null, rule: 'metabase-lts-label', message: `${base}: active consolidated LTS archive must set release-label="LTS" in ReleaseCard` })
          }
        } else if (releaseLabel !== 'EOL') {
          metadataErrors.push({ severity: 'error', file: `${base}/index.md`, line: null, rule: 'metabase-eol-label', message: `${base}: consolidated EOL archive must set release-label="EOL" in ReleaseCard` })
        }
      } else {
        if (releaseLabel === 'EOL') {
          metadataErrors.push({ severity: 'error', file: `${base}/index.md`, line: null, rule: 'metabase-eol-label', message: `${base}: non-archive release should not set release-label="EOL"` })
        }
        if (hasLandingLts && releaseLabel !== 'LTS') {
          metadataErrors.push({ severity: 'error', file: `${base}/index.md`, line: null, rule: 'metabase-lts-label', message: `${base}: landing row has "(LTS)" but ReleaseCard is missing release-label="LTS"` })
        }
        if (!hasLandingLts && releaseLabel === 'LTS') {
          metadataErrors.push({ severity: 'error', file: `${slug}/index.md`, line: null, rule: 'metabase-lts-label', message: `${base}: ReleaseCard has release-label="LTS" but landing row is missing " (LTS)" suffix` })
        }
      }
    } else if (!landing.includes(`| ${version} |`) || (date && !landing.includes(`| ${version} | ${date} |`) && !landing.includes(`| ${version} | LTS | ${date} |`) && !landing.includes(`| ${version} | 常规 | ${date} |`))) {
      metadataErrors.push({ severity: 'error', file: `${slug}/index.md`, line: null, rule: 'landing-row-mismatch', message: `${base}: missing landing row or date mismatch` })
    }

    // Content quality lint checks
    lintIssues.push(...lintVersion({ root, slug, version }))
  }

  if (versions.length) {
    const latest = versions[0]
    latestBySlug.set(slug, latest)
    const row = new RegExp(`^(\\| ${display.replace(/[.*+?^${}()|[\\]\\]/g, '\\$&')} \\| )([^|]+)( \\| \\[查看\\]\\(\\./${slug}/\\) \\|)$`, 'm')
    if (!row.test(home)) {
      metadataErrors.push({ severity: 'error', file: homePath, line: null, rule: 'homepage-row', message: `${slug}: missing homepage row` })
    } else if (syncHome) {
      home = home.replace(row, (_, start, _old, end) => `${start}${latest}${end}`)
    } else if (!home.includes(`| ${display} | ${latest} | [查看](./${slug}/) |`)) {
      metadataErrors.push({ severity: 'error', file: homePath, line: null, rule: 'homepage-latest', message: `${slug}: homepage latest version should be ${latest}` })
    }
  }
}

// Guard root homepage hero links from pointing at stale version paths
const homeLines = home.split(/\r\n|\r|\n/)
for (let i = 0; i < homeLines.length; i++) {
  const m = homeLines[i].match(/^(\s*link:\s*)\/([\w-]+)\/(\d+(?:\.(?:\d+|x)){0,2}(?:[-+][^/\s]+)?)\/?\s*$/)
  if (!m) continue
  const [, prefix, heroSlug, heroVer] = m
  const latest = latestBySlug.get(heroSlug)
  if (latest && heroVer !== latest) {
    if (syncHome) {
      homeLines[i] = `${prefix}/${heroSlug}/`
      home = homeLines.join('\n')
    } else {
      metadataErrors.push({
        severity: 'error',
        file: homePath,
        line: i + 1,
        rule: 'homepage-stale-hero-link',
        message: `stale hero link "/${heroSlug}/${heroVer}/" (latest is ${latest}; link to "/${heroSlug}/" instead)`,
      })
    }
  }
}

if (syncHome && !metadataErrors.length && home !== read(homePath)) {
  writeFileSync(resolve(root, homePath), home)
  console.log('Updated homepage latest versions')
}

const allIssues = [...metadataErrors, ...lintIssues]
const errors = allIssues.filter((i) => i.severity === 'error')
const warnings = allIssues.filter((i) => i.severity === 'warning')

for (const issue of allIssues) {
  const out = issue.severity === 'error' ? console.error : console.warn
  out(formatIssue(issue))
}

if (errors.length) {
  console.error(`Checked ${checkedProducts} product(s), ${checkedReleases} release(s): ${errors.length} error(s), ${warnings.length} warning(s)`)
  process.exitCode = 1
} else {
  console.log(`Checked ${checkedProducts} product(s), ${checkedReleases} release(s): 0 errors, ${warnings.length} warning(s)`)
}
