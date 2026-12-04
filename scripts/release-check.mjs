import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { formatIssue, lintVersion, parseCliArgs } from './release-lint.mjs'

const { slugs, versions: versionFilter, root, syncHome } = parseCliArgs(process.argv.slice(2))
const read = (path) => readFileSync(resolve(root, path), 'utf8')
const versionPattern = /^\d+(?:\.\d+){0,2}(?:[-+].+)?$/
const compareVersions = (a, b) => b.localeCompare(a, undefined, { numeric: true, sensitivity: 'base' })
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
  const minParts = minimum?.split('.').map(Number)
  const landing = read(`${slug}/index.md`)
  const nav = read('.vitepress/config.mts')
  if (!nav.includes(`link: '/${slug}/'`) || !nav.includes(`releaseItems('${slug}')`)) {
    metadataErrors.push({ severity: 'error', file: '.vitepress/config.mts', line: null, rule: 'vitepress-nav', message: `${slug}: missing VitePress navigation or sidebar` })
  }

  for (const version of versions) {
    if (versionFilter && !versionFilter.has(version)) continue
    checkedReleases++
    const base = `${slug}/${version}`
    if (minParts) {
      const parts = version.split(/[-+]/, 1)[0].split('.').map(Number)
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
    if (!page.includes('<ReleaseCard') || !page.includes(`version="${version}"`) || !page.includes(`software="${display}"`) || !date || !page.includes('release-url="')) {
      metadataErrors.push({ severity: 'error', file: `${base}/index.md`, line: null, rule: 'incomplete-release-card', message: `${base}: incomplete Release Card` })
    }
    if (!landing.includes(`| ${version} |`) || (date && !landing.includes(`| ${version} | ${date} |`) && !landing.includes(`| ${version} | LTS | ${date} |`) && !landing.includes(`| ${version} | 常规 | ${date} |`))) {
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
  const m = homeLines[i].match(/^(\s*link:\s*)\/([\w-]+)\/(\d+(?:\.\d+){0,2}(?:[-+][^/\s]+)?)\/?\s*$/)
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
