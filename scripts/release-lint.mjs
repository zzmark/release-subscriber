import { existsSync, readFileSync, readdirSync, realpathSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ALLOWED_INDEX_H2 = [
  '概览',
  'Breaking Change',
  'New Feature',
  'Performance',
  'Bugfix / Security',
]

const RAW_MT_PATTERNS = [
  { regex: /壮举[：:]/g, label: 'raw MT "壮举："' },
  { regex: /杂务[：:]/g, label: 'raw MT "杂务："' },
  { regex: /补助金/g, label: 'raw MT "补助金" (should be 授权)' },
  { regex: /作曲家药丸/g, label: 'raw MT "作曲家药丸"' },
  { regex: /\balterdeploy\b/gi, label: 'corrupted CLI command "alterdeploy"' },
  { regex: /建筑工桌瓷砖/g, label: 'raw MT "建筑工桌瓷砖"' },
  { regex: /主动转弯转向/g, label: 'raw MT "主动转弯转向"' },
  { regex: /克劳德寓言/g, label: 'raw MT "克劳德寓言"' },
  { regex: /宽地图列/g, label: 'raw MT "宽地图列"' },
  { regex: /公制\/对数\/跟踪/g, label: 'raw MT "公制/对数/跟踪"' },
  { regex: /来源试用/g, label: 'inconsistent term "来源试用" (use Origin Trial / 源试用)' },
  { regex: /条件调解/g, label: 'mistranslation "条件调解" (keep Conditional Mediation)' },
  { regex: /无固定模式数据库/g, label: 'mistranslation "无固定模式数据库" (use 无 Schema 层级的数据库)' },
  { regex: /嵌入结账向导/g, label: 'mistranslation "嵌入结账向导" (use 嵌入配置向导)' },
  { regex: /实验性功能s/g, label: 'heading typo "实验性功能s"' },
  {
    regex: /\(user-visible misbehavior in (?:an )?official stable(?: or prestable)? release\)/gi,
    label: 'untranslated ClickHouse Bug Fix subtitle',
  },
]

const INDEX_PLACEHOLDER_PATTERNS = [
  { regex: /本版本(?:没有|无|未(?:单独)?(?:披露|包含|涉及|列出|引入))/, label: 'placeholder empty-section text ("本版本没有/未...")' },
  { regex: /(?:加入|包含)上游(?:\s*Changelog\s*)?所?列出?的?/, label: 'generic stub summary ("加入/包含上游所列...")' },
  { regex: /升级包含上游列出的破坏性变化/, label: 'generic stub Breaking Change ("升级包含上游列出的破坏性变化")' },
  { regex: /没有(?:新增功能|性能优化|破坏性变更|安全修复)/, label: 'placeholder empty-section text ("没有...")' },
]

const ENGLISH_PROSE_SKIP_RE = /^(?:\s*$|[-*+]?\s*(?:Full Changelog|New Contributors|Updated dependencies|Thanks to|Credit|Co-authored-by|License|Copyright|Creative Commons|Apache License|MIT License|See also|Source:|Original:|@[\w-]+)|#{1,6}\s+[\w.@/-]+\s*$|\s*\|.*\|\s*$|\s*<!--.*-->\s*$)/i

const ENGLISH_PROSE_WORDS = new Set([
  'the', 'and', 'for', 'with', 'that', 'this', 'from', 'have', 'has', 'was',
  'were', 'are', 'not', 'but', 'you', 'your', 'when', 'where', 'will', 'can',
  'should', 'must', 'into', 'also', 'only', 'more', 'than', 'been', 'being',
  'does', 'did', 'about', 'after', 'before', 'between', 'through', 'without',
  'instead', 'fixed', 'fixes', 'added', 'removed', 'updated', 'changed',
  'improved', 'warning', 'caveat', 'please', 'note', 'issue', 'error',
  'behavior', 'misbehavior', 'official', 'stable', 'release', 'upgrade',
  'upgrading', 'prevent', 'preventing', 'allow', 'allowing', 'support',
  'supporting', 'crash', 'crashing', 'fail', 'failing', 'in', 'an', 'of',
  'to', 'is', 'be', 'or', 'by', 'on', 'as', 'if',
])

function isFenceLine(line) {
  const match = line.match(/^(\s*)(`{3,}|~{3,})(.*)$/)
  if (!match) return null
  return { indent: match[1], char: match[2][0], len: match[2].length, rest: match[3] }
}

/**
 * Scan Markdown into line metadata: fenced code blocks, CommonMark multi-backtick
 * inline code spans, unclosed backticks, 4-backtick fences, and prose-only lines.
 */
export function scanMarkdown(md) {
  const lines = md.split(/\r\n|\r|\n/)
  let inFence = false
  let fenceChar = ''
  let fenceLen = 0
  let fenceStartLine = 0

  const nonFenceLines = []
  const proseLines = []
  const codeSpans = []
  const unclosedBackticks = []
  const fourBacktickFences = []
  const headings = []

  for (let i = 0; i < lines.length; i++) {
    const lineNo = i + 1
    const line = lines[i]
    const fm = isFenceLine(line)
    if (fm) {
      if (!inFence) {
        // CommonMark: backtick fence info strings cannot contain backticks
        if (!(fm.char === '`' && fm.rest.includes('`'))) {
          if (fm.char === '`' && fm.len >= 4) {
            fourBacktickFences.push({ line: lineNo, text: line.trim() })
          }
          inFence = true
          fenceChar = fm.char
          fenceLen = fm.len
          fenceStartLine = lineNo
          nonFenceLines.push('')
          proseLines.push('')
          continue
        }
      } else if (fm.char === fenceChar && fm.len >= fenceLen && /^\s*$/.test(fm.rest)) {
        inFence = false
        nonFenceLines.push('')
        proseLines.push('')
        continue
      }
    }

    if (inFence) {
      nonFenceLines.push('')
      proseLines.push('')
      continue
    }

    nonFenceLines.push(line)

    const mdH = line.match(/^(#{1,6})\s+(\S.*)$/)
    if (mdH) {
      headings.push({ line: lineNo, level: mdH[1].length, text: mdH[2].trim() })
    } else {
      const htmlH = line.match(/^\s*<h([1-6])\b[^>]*>(.*?)(?:<\/h\1>)?\s*$/i)
      if (htmlH) {
        headings.push({ line: lineNo, level: Number(htmlH[1]), text: htmlH[2].replace(/<[^>]+>/g, '').trim() })
      }
    }

    // Parse CommonMark inline code spans on this line
    let pos = 0
    let prose = ''
    while (pos < line.length) {
      const idx = line.indexOf('`', pos)
      if (idx === -1) {
        prose += line.slice(pos)
        break
      }
      prose += line.slice(pos, idx)
      let endTicks = idx
      while (endTicks < line.length && line[endTicks] === '`') endTicks++
      const tickCount = endTicks - idx

      let search = endTicks
      let found = -1
      while (search < line.length) {
        const nextIdx = line.indexOf('`', search)
        if (nextIdx === -1) break
        let nextEnd = nextIdx
        while (nextEnd < line.length && line[nextEnd] === '`') nextEnd++
        if (nextEnd - nextIdx === tickCount) {
          found = nextIdx
          break
        }
        search = nextEnd
      }

      if (found === -1) {
        unclosedBackticks.push({
          line: lineNo,
          snippet: line.slice(Math.max(0, idx - 20), Math.min(line.length, idx + 45)).trim(),
        })
        prose += line.slice(idx, endTicks)
        pos = endTicks
      } else {
        let content = line.slice(endTicks, found)
        if (content.length >= 2 && content.startsWith(' ') && content.endsWith(' ') && /[^ ]/.test(content)) {
          content = content.slice(1, -1)
        }
        codeSpans.push({ line: lineNo, content })
        prose += ' '
        pos = found + tickCount
      }
    }
    proseLines.push(prose)
  }

  return {
    lines,
    nonFenceLines,
    proseLines,
    codeSpans,
    unclosedBackticks,
    fourBacktickFences,
    unclosedFenceLine: inFence ? fenceStartLine : 0,
    headings,
  }
}

function extractUrls(text) {
  const urls = new Set()
  const regex = /https?:\/\/[^\s<>"'`)\]}\u3000-\u303f\uff00-\uffef\u4e00-\u9fff“”‘’]+/g
  for (const m of text.matchAll(regex)) {
    const cleaned = m[0].replace(/[.,;:!?]+$/, '')
    if (cleaned.length > 8) urls.add(cleaned)
  }
  return urls
}

function extractSecurityIds(text) {
  const cves = new Set([...text.matchAll(/\bCVE-\d{4}-\d{4,7}\b/gi)].map((m) => m[0].toUpperCase()))
  const ghsas = new Set([...text.matchAll(/\bGHSA-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}\b/gi)].map((m) => m[0].toUpperCase()))
  return { cves, ghsas }
}

function extractPrNumbers(text) {
  return new Set([...text.matchAll(/(?:#(\d{2,7})\b|\/pulls?\/(\d{2,7})\b)/g)].map((m) => m[1] || m[2]))
}

function isTranslatedCodeSpan(spanText) {
  if (!/[\u4e00-\u9fff]/.test(spanText)) return false
  return /(?:^(?:GET|POST|PUT|PATCH|DELETE|HEAD|OPTIONS|获取|发布|删除|更新)\s*\/|\/api\/|^\s*(?:SELECT|INSERT|UPDATE|DELETE|CREATE|ALTER|DROP|FROM|WHERE|if\s*\()|\b(?:SeverityText|npm\s+run|logto\s+db)\b|<[^>]*[\u4e00-\u9fff][^>]*>)/i.test(
    spanText,
  )
}

function addBatchDiagnostics(issues, severity, file, rule, hits, formatSingle, formatSummary) {
  if (!hits.length) return
  if (hits.length <= 5) {
    for (const hit of hits) {
      issues.push({ severity, file, line: hit.line, rule, message: formatSingle(hit) })
    }
    return
  }
  for (const hit of hits.slice(0, 3)) {
    issues.push({ severity, file, line: hit.line, rule, message: formatSingle(hit) })
  }
  const restLines = hits.slice(3, 8).map((h) => h.line).join(', ')
  const suffix = hits.length > 8 ? ', ...' : ''
  issues.push({
    severity,
    file,
    line: hits[3].line,
    rule,
    message: formatSummary(hits.length - 3, `${restLines}${suffix}`),
  })
}

function lintCommonMarkdownFile(issues, file, scan, { enScan = null, isBlog = false } = {}) {
  if (scan.unclosedFenceLine) {
    issues.push({
      severity: 'error',
      file,
      line: scan.unclosedFenceLine,
      rule: 'unclosed-fence',
      message: 'unclosed fenced code block',
    })
  }

  const enFourCount = enScan ? enScan.fourBacktickFences.length : 0
  if (scan.fourBacktickFences.length > enFourCount) {
    for (const f of scan.fourBacktickFences) {
      issues.push({
        severity: 'error',
        file,
        line: f.line,
        rule: 'broken-4-backtick-fence',
        message: `4+ backtick fence may break Markdown rendering: ${f.text.slice(0, 50)}`,
      })
    }
  }

  const enUnclosedCount = enScan ? enScan.unclosedBackticks.length : 0
  if (scan.unclosedBackticks.length > enUnclosedCount) {
    addBatchDiagnostics(
      issues,
      'error',
      file,
      'unclosed-backtick',
      scan.unclosedBackticks,
      (h) => `unclosed inline backtick near: ${h.snippet}`,
      (rem, lines) => `${rem} more lines with unclosed inline backticks (lines ${lines})`,
    )
  }

  // Per-line checks on prose (outside fenced code blocks and inline code spans)
  const mtHits = []
  const entityHits = []
  const cornerHits = []
  const gluedUrlHits = []
  const brokenRefHits = []
  const hugoMoreHits = []

  for (let i = 0; i < scan.proseLines.length; i++) {
    const lineNo = i + 1
    const rawLine = scan.nonFenceLines[i]
    const prose = scan.proseLines[i]
    if (!rawLine) continue

    if (rawLine.includes('<!--more-->')) {
      hugoMoreHits.push({ line: lineNo })
    }

    for (const { regex, label } of RAW_MT_PATTERNS) {
      regex.lastIndex = 0
      if (regex.test(prose)) {
        mtHits.push({ line: lineNo, label })
      }
    }

    const entMatch = prose.match(/&(lt|gt|#95|#x5f);/i)
    if (entMatch) {
      entityHits.push({ line: lineNo, token: entMatch[0] })
    }

    const cornerMatch = prose.match(/[「」『』]/)
    if (cornerMatch) {
      cornerHits.push({ line: lineNo, char: cornerMatch[0] })
    }

    const gluedMatch =
      prose.match(/https?:\/\/[^\s<>"'`)\]]+[）。，；：！？“”]/) ||
      prose.match(/（https?:\/\/[^\s<>"'`)\]]+/)
    if (gluedMatch) {
      gluedUrlHits.push({ line: lineNo, sample: gluedMatch[0].slice(0, 70) })
    }

    const brokenRef = rawLine.match(/\[\d+\]\[https?:\/\/[^\]]+\]\(https?:\/\/[^)]+\)/)
    if (brokenRef) {
      brokenRefHits.push({ line: lineNo, sample: brokenRef[0].slice(0, 70) })
    }
  }

  addBatchDiagnostics(
    issues,
    'error',
    file,
    'hugo-more-marker',
    hugoMoreHits,
    () => (isBlog ? 'leftover Hugo <!--more--> marker in blog.zh.md' : 'leftover Hugo <!--more--> marker'),
    (rem, lines) => `${rem} more Hugo <!--more--> markers (lines ${lines})`,
  )
  addBatchDiagnostics(
    issues,
    'error',
    file,
    'raw-mt-fingerprint',
    mtHits,
    (h) => h.label,
    (rem, lines) => `${rem} more raw MT / domain mistranslation hits (lines ${lines})`,
  )
  addBatchDiagnostics(
    issues,
    'error',
    file,
    'leaked-html-entity',
    entityHits,
    (h) => `leaked raw HTML entity "${h.token}" in prose (wrap tags/generics in backticks or use plain >)`,
    (rem, lines) => `${rem} more lines with leaked HTML entities (lines ${lines})`,
  )
  addBatchDiagnostics(
    issues,
    'error',
    file,
    'corner-quotes',
    cornerHits,
    (h) => `disallowed corner quote "${h.char}" (use Simplified Chinese “...” quotes)`,
    (rem, lines) => `${rem} more lines with disallowed corner quotes (lines ${lines})`,
  )
  addBatchDiagnostics(
    issues,
    'error',
    file,
    'glued-bare-url',
    gluedUrlHits,
    (h) => `bare URL glued to CJK punctuation/parens: ${h.sample}`,
    (rem, lines) => `${rem} more lines with bare URLs glued to CJK punctuation (lines ${lines})`,
  )
  addBatchDiagnostics(
    issues,
    'error',
    file,
    'broken-ref-link',
    brokenRefHits,
    (h) => `broken reference link syntax: ${h.sample}`,
    (rem, lines) => `${rem} more broken reference links (lines ${lines})`,
  )
}

function scopeBlogToVersion(blogText, version) {
  const lines = blogText.split(/\r\n|\r|\n/)
  const kept = []
  let inOtherVersion = false
  for (const line of lines) {
    const vm = line.match(/^#{2,3}\s+(?:\[)?v?(\d+\.\d+\.\d+)(?:\])?\b/)
    if (vm) {
      inOtherVersion = vm[1] !== version
    }
    if (!inOtherVersion) kept.push(line)
  }
  return kept.join('\n')
}

function lintClickHousePresentation(issues, root, slug, version, enText) {
  const presDirRel = `${slug}/${version}/presentation.zh`
  const presFileRel = `${presDirRel}/index.html`
  const presDirAbs = resolve(root, presDirRel)
  const presFileAbs = resolve(root, presFileRel)

  if (!existsSync(presFileAbs)) {
    issues.push({
      severity: 'error',
      file: presFileRel,
      line: null,
      rule: 'presentation-missing',
      message: 'missing required ClickHouse presentation.zh/index.html',
    })
    return
  }

  // Zero local pictures/ directory or extra local asset copies
  if (existsSync(resolve(presDirAbs, 'pictures'))) {
    issues.push({
      severity: 'error',
      file: `${presDirRel}/pictures`,
      line: null,
      rule: 'presentation-local-pictures',
      message: 'local presentation.zh/pictures/ copy committed; must reference official absolute URLs',
    })
  } else {
    const extraEntries = readdirSync(presDirAbs, { withFileTypes: true }).filter((e) => e.name !== 'index.html')
    for (const entry of extraEntries) {
      issues.push({
        severity: 'error',
        file: `${presDirRel}/${entry.name}`,
        line: null,
        rule: 'presentation-local-pictures',
        message: `unexpected local asset "${entry.name}" in presentation.zh/; use official absolute URLs`,
      })
    }
  }

  const html = readFileSync(presFileAbs, 'utf8')
  if (!html.trim()) {
    issues.push({
      severity: 'error',
      file: presFileRel,
      line: null,
      rule: 'presentation-missing',
      message: 'empty presentation.zh/index.html',
    })
    return
  }

  const lines = html.split(/\r\n|\r|\n/)
  const relHits = []
  const mimeHits = []
  const partShardHits = []
  const enHasDataShard = /\bdata\s+shards?\b/i.test(enText)

  for (let i = 0; i < lines.length; i++) {
    const lineNo = i + 1
    const line = lines[i]

    for (const m of line.matchAll(/(?:src|href)=["'](?!https?:\/\/|#|data:|mailto:|javascript:)([^"']+)["']/gi)) {
      relHits.push({ line: lineNo, path: m[1] })
    }
    for (const m of line.matchAll(/url\(["']?(?!https?:\/\/|data:|#)([^"')]+)["']?\)/gi)) {
      relHits.push({ line: lineNo, path: m[1] })
    }
    for (const m of line.matchAll(/<source\b[^>]*\btype=["']([^"']+)["']/gi)) {
      const mime = m[1].trim()
      if (/^https?:\/\//i.test(mime) || !/^[a-z0-9.+-]+\/[a-z0-9.+-]+(?:\s*;.*)?$/i.test(mime)) {
        mimeHits.push({ line: lineNo, mime })
      }
    }
    if (!enHasDataShard && /数据分片/.test(line)) {
      partShardHits.push({ line: lineNo })
    }
  }

  addBatchDiagnostics(
    issues,
    'error',
    presFileRel,
    'presentation-relative-asset',
    relHits,
    (h) => `relative asset URL "${h.path}" will 404 on GitHub Pages; rewrite to official absolute URL`,
    (rem, ls) => `${rem} more relative asset URLs in presentation HTML (lines ${ls})`,
  )
  addBatchDiagnostics(
    issues,
    'error',
    presFileRel,
    'presentation-invalid-mime',
    mimeHits,
    (h) => `invalid <source type="${h.mime}"> MIME type (likely corrupted by URL rewriter)`,
    (rem, ls) => `${rem} more invalid <source type> attributes (lines ${ls})`,
  )
  addBatchDiagnostics(
    issues,
    'error',
    presFileRel,
    'clickhouse-part-as-shard',
    partShardHits,
    () => 'ClickHouse MergeTree "data part" mistranslated as "数据分片" (use "数据片段"; "分片" is only for shard)',
    (rem, ls) => `${rem} more "数据分片" occurrences in presentation HTML (lines ${ls})`,
  )

  const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i)
  if (!titleMatch) {
    issues.push({
      severity: 'error',
      file: presFileRel,
      line: 1,
      rule: 'presentation-title-untranslated',
      message: 'missing <title> tag in presentation.zh/index.html',
    })
  } else {
    const title = titleMatch[1].trim()
    if (!/[\u4e00-\u9fff]/.test(title)) {
      const titleLine = html.slice(0, titleMatch.index).split(/\r\n|\r|\n/).length
      issues.push({
        severity: 'error',
        file: presFileRel,
        line: titleLine,
        rule: 'presentation-title-untranslated',
        message: `untranslated presentation <title>: "${title}"`,
      })
    }
  }
}

export function lintVersion({ root, slug, version }) {
  const issues = []
  const base = `${slug}/${version}`
  const enRel = `${base}/changelog.md`
  const zhRel = `${base}/changelog.zh.md`
  const idxRel = `${base}/index.md`
  const blogRel = `${base}/blog.zh.md`

  const enAbs = resolve(root, enRel)
  const zhAbs = resolve(root, zhRel)
  const idxAbs = resolve(root, idxRel)
  const blogAbs = resolve(root, blogRel)

  if (!existsSync(enAbs) || !existsSync(zhAbs) || !existsSync(idxAbs)) {
    return issues
  }

  const enText = readFileSync(enAbs, 'utf8')
  const zhText = readFileSync(zhAbs, 'utf8')
  const idxText = readFileSync(idxAbs, 'utf8')
  const blogText = existsSync(blogAbs) ? readFileSync(blogAbs, 'utf8') : ''

  const enScan = scanMarkdown(enText)
  const zhScan = scanMarkdown(zhText)
  const idxScan = scanMarkdown(idxText)
  const blogScan = blogText ? scanMarkdown(blogText) : null

  // 1. Structural parity: heading level sequence
  const enLevels = enScan.headings.map((h) => h.level)
  const zhLevels = zhScan.headings.map((h) => h.level)
  if (enLevels.join(',') !== zhLevels.join(',')) {
    let mismatchLine = null
    for (let i = 0; i < Math.max(enScan.headings.length, zhScan.headings.length); i++) {
      if (enScan.headings[i]?.level !== zhScan.headings[i]?.level) {
        mismatchLine = zhScan.headings[i]?.line ?? enScan.headings[i]?.line ?? 1
        break
      }
    }
    issues.push({
      severity: 'error',
      file: zhRel,
      line: mismatchLine,
      rule: 'heading-parity',
      message: `heading level sequence mismatch (en: ${enLevels.length} headings vs zh: ${zhLevels.length} headings)`,
    })
  }

  // 2. Structural parity: bullet count tolerance
  const countBullets = (lines) => lines.filter((l) => /^\s*(?:[-*+]|\d+\.)\s+/.test(l)).length
  const enBullets = countBullets(enScan.nonFenceLines)
  const zhBullets = countBullets(zhScan.nonFenceLines)
  const bulletTol = Math.max(1, Math.floor(enBullets * 0.02))
  if (Math.abs(enBullets - zhBullets) > bulletTol) {
    issues.push({
      severity: 'error',
      file: zhRel,
      line: null,
      rule: 'bullet-parity',
      message: `list item count mismatch (en: ${enBullets}, zh: ${zhBullets}, tolerance: ±${bulletTol})`,
    })
  }

  // 3. Structural parity: URL set (CJK-boundary aware, missing & altered/extra)
  const enUrls = extractUrls(enText)
  const zhUrls = extractUrls(zhText)
  const chPresUrl = slug === 'clickhouse' && /^\d{2}\.\d+$/.test(version)
    ? `https://presentations.clickhouse.com/20${version.split('.')[0]}-release-${version}/`
    : null
  const missingUrls = [...enUrls].filter((u) => {
    if (zhUrls.has(u)) return false
    if (chPresUrl && u === 'https://presentations.clickhouse.com/' && zhUrls.has(chPresUrl)) return false
    return true
  })
  const extraUrls = [...zhUrls].filter((u) => {
    if (enUrls.has(u)) return false
    if (chPresUrl && u === chPresUrl && enUrls.has('https://presentations.clickhouse.com/')) return false
    return true
  })
  if (missingUrls.length) {
    issues.push({
      severity: 'error',
      file: zhRel,
      line: null,
      rule: 'url-parity',
      message: `missing ${missingUrls.length} upstream URL(s): ${missingUrls.slice(0, 3).join(', ')}`,
    })
  }
  if (extraUrls.length) {
    issues.push({
      severity: 'error',
      file: zhRel,
      line: null,
      rule: 'url-parity',
      message: `altered/unexpected ${extraUrls.length} URL(s) in translation: ${extraUrls.slice(0, 3).join(', ')}`,
    })
  }

  // 4. Structural parity: PR / CVE / GHSA inventory
  const enSec = extractSecurityIds(enText)
  const zhSec = extractSecurityIds(zhText)
  const missingCvesInZh = [...enSec.cves].filter((id) => !zhSec.cves.has(id))
  const missingGhsasInZh = [...enSec.ghsas].filter((id) => !zhSec.ghsas.has(id))
  if (missingCvesInZh.length || missingGhsasInZh.length) {
    const missing = [...missingCvesInZh, ...missingGhsasInZh]
    issues.push({
      severity: 'error',
      file: zhRel,
      line: null,
      rule: 'pr-cve-parity',
      message: `missing security ID(s) in changelog.zh.md: ${missing.slice(0, 5).join(', ')}`,
    })
  }
  const enPrs = extractPrNumbers(enScan.nonFenceLines.join('\n'))
  const zhPrs = extractPrNumbers(zhScan.nonFenceLines.join('\n'))
  const missingPrs = [...enPrs].filter((pr) => !zhPrs.has(pr))
  if (missingPrs.length) {
    issues.push({
      severity: 'error',
      file: zhRel,
      line: null,
      rule: 'pr-cve-parity',
      message: `missing ${missingPrs.length} PR/issue ref(s) in changelog.zh.md: #${missingPrs.slice(0, 5).join(', #')}`,
    })
  }

  // 5. Code-span parity (CommonMark multi-backtick aware)
  const enSpanCount = enScan.codeSpans.length
  const zhSpanCount = zhScan.codeSpans.length
  const droppedSpans = enSpanCount - zhSpanCount
  const spanRatio = enSpanCount > 0 ? zhSpanCount / enSpanCount : 1
  if ((enSpanCount >= 15 && spanRatio < 0.92) || droppedSpans >= 30) {
    issues.push({
      severity: 'error',
      file: zhRel,
      line: null,
      rule: 'code-span-parity',
      message: `inline code spans dropped sharply (zh: ${zhSpanCount}/${enSpanCount}, ${(spanRatio * 100).toFixed(1)}%, dropped: ${droppedSpans})`,
    })
  }

  // 6. Chinese text inside REST/SQL/CLI/placeholder backtick code spans
  const enSpanSet = new Set(enScan.codeSpans.map((s) => s.content))
  const badCodeSpans = zhScan.codeSpans.filter((s) => isTranslatedCodeSpan(s.content) && !enSpanSet.has(s.content))
  addBatchDiagnostics(
    issues,
    'error',
    zhRel,
    'translated-code-span',
    badCodeSpans,
    (h) => `Chinese text inside code span: \`${h.content.slice(0, 60)}\``,
    (rem, ls) => `${rem} more code spans with translated Chinese text (lines ${ls})`,
  )

  // 7. Common hard quality gates across changelog.zh.md, index.md, blog.zh.md
  lintCommonMarkdownFile(issues, zhRel, zhScan, { enScan })
  lintCommonMarkdownFile(issues, idxRel, idxScan)
  if (blogScan) {
    lintCommonMarkdownFile(issues, blogRel, blogScan, { isBlog: true })
  }

  // 8. Paseo untranslated "by @user"
  if (slug === 'paseo') {
    const byAtHits = []
    for (let i = 0; i < zhScan.proseLines.length; i++) {
      const m = zhScan.proseLines[i].match(/\bby\s+@[A-Za-z0-9_-]+/)
      if (m) byAtHits.push({ line: i + 1, sample: m[0] })
    }
    addBatchDiagnostics(
      issues,
      'error',
      zhRel,
      'paseo-untranslated-by-at',
      byAtHits,
      (h) => `untranslated Paseo contributor attribution "${h.sample}" (use （由 @user 贡献）)`,
      (rem, ls) => `${rem} more untranslated "by @" attributions (lines ${ls})`,
    )
  }

  // 9. ClickHouse MergeTree "data part" mistranslated as "数据分片"
  if (slug === 'clickhouse') {
    const enHasPart = /\bparts?\b/i.test(enText)
    const enHasDataShard = /\bdata\s+shards?\b/i.test(enText)
    if (enHasPart) {
      // Map PR number -> English line for precise line-level verification
      const prToEnLine = new Map()
      for (const line of enScan.nonFenceLines) {
        for (const m of line.matchAll(/#(\d{3,7})\b/g)) {
          if (!prToEnLine.has(m[1])) prToEnLine.set(m[1], line)
        }
      }
      const chZhHits = []
      for (let i = 0; i < zhScan.proseLines.length; i++) {
        if (!/数据分片/.test(zhScan.proseLines[i])) continue
        const prMatch = zhScan.nonFenceLines[i].match(/#(\d{3,7})\b/)
        const enLine = prMatch ? prToEnLine.get(prMatch[1]) : null
        if (enLine && /\bdata\s+shards?\b/i.test(enLine)) continue
        if (!enLine && enHasDataShard) continue
        chZhHits.push({ line: i + 1 })
      }
      addBatchDiagnostics(
        issues,
        'error',
        zhRel,
        'clickhouse-part-as-shard',
        chZhHits,
        () => 'ClickHouse MergeTree "data part" mistranslated as "数据分片" (use "数据片段"; "分片" is only for shard)',
        (rem, ls) => `${rem} more lines with "数据分片" in changelog.zh.md (lines ${ls})`,
      )

      if (!enHasDataShard) {
        const chIdxHits = []
        for (let i = 0; i < idxScan.proseLines.length; i++) {
          if (/数据分片/.test(idxScan.proseLines[i])) chIdxHits.push({ line: i + 1 })
        }
        addBatchDiagnostics(
          issues,
          'error',
          idxRel,
          'clickhouse-part-as-shard',
          chIdxHits,
          () => 'ClickHouse MergeTree "data part" mistranslated as "数据分片" in index.md (use "数据片段")',
          (rem, ls) => `${rem} more lines with "数据分片" in index.md (lines ${ls})`,
        )
      }
    }
  }

  // 10. Untranslated large English prose blocks in changelog.zh.md
  const enProseHits = []
  for (let i = 0; i < zhScan.proseLines.length; i++) {
    const cleaned = zhScan.proseLines[i]
      .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
      .replace(/https?:\/\/\S+/g, ' ')
      .replace(/<[^>]+>/g, ' ')
      .trim()
    if (!cleaned || ENGLISH_PROSE_SKIP_RE.test(cleaned)) continue
    if (/[\u4e00-\u9fff]/.test(cleaned)) continue
    const words = cleaned.match(/\b[A-Za-z]{2,}\b/g) || []
    const proseWords = words.filter((w) => ENGLISH_PROSE_WORDS.has(w.toLowerCase()))
    if (words.length >= 7 && proseWords.length >= 3) {
      enProseHits.push({ line: i + 1, snippet: cleaned.slice(0, 75) })
    }
  }
  addBatchDiagnostics(
    issues,
    'error',
    zhRel,
    'untranslated-english-prose',
    enProseHits,
    (h) => `untranslated English prose: "${h.snippet}"`,
    (rem, ls) => `${rem} more untranslated English prose lines (lines ${ls})`,
  )

  // 11. index.md H2 heading whitelist & canonical order
  const idxH2s = idxScan.headings.filter((h) => h.level === 2)
  let lastOrder = -1
  const seenH2 = new Set()
  if (!idxH2s.length || idxH2s[0].text !== '概览') {
    issues.push({
      severity: 'error',
      file: idxRel,
      line: idxH2s[0]?.line ?? 1,
      rule: 'index-h2-headings',
      message: 'index.md must start with "## 概览"',
    })
  }
  for (const h of idxH2s) {
    const order = ALLOWED_INDEX_H2.indexOf(h.text)
    if (order === -1) {
      issues.push({
        severity: 'error',
        file: idxRel,
        line: h.line,
        rule: 'index-h2-headings',
        message: `disallowed H2 heading "## ${h.text}" (allowed: ${ALLOWED_INDEX_H2.join(', ')})`,
      })
    } else if (seenH2.has(h.text)) {
      issues.push({
        severity: 'error',
        file: idxRel,
        line: h.line,
        rule: 'index-h2-headings',
        message: `duplicate H2 heading "## ${h.text}"`,
      })
    } else if (order < lastOrder) {
      issues.push({
        severity: 'error',
        file: idxRel,
        line: h.line,
        rule: 'index-h2-headings',
        message: `H2 heading "## ${h.text}" is out of canonical order (${ALLOWED_INDEX_H2.join(' -> ')})`,
      })
    } else {
      seenH2.add(h.text)
      lastOrder = order
    }
  }

  // 12. index.md forbidden placeholders & stubs
  for (let i = 0; i < idxScan.proseLines.length; i++) {
    const line = idxScan.proseLines[i]
    for (const { regex, label } of INDEX_PLACEHOLDER_PATTERNS) {
      if (regex.test(line)) {
        issues.push({
          severity: 'error',
          file: idxRel,
          line: i + 1,
          rule: 'index-placeholder',
          message: label,
        })
      }
    }
  }

  // 13. HyperDX hallucinated package check (otel-collector absent from changelog.md)
  if (slug === 'hyperdx' && /otel-collector/i.test(idxText) && !/otel-collector/i.test(enText)) {
    const idxLine = idxText.split(/\r\n|\r|\n/).findIndex((l) => /otel-collector/i.test(l)) + 1
    issues.push({
      severity: 'error',
      file: idxRel,
      line: idxLine || 1,
      rule: 'hyperdx-hallucinated-package',
      message: 'index.md mentions "otel-collector" which is absent from changelog.md',
    })
  }

  // 14. Summary coverage: CVEs & GHSAs (from changelog.md AND current-version blog.zh.md)
  const idxSec = extractSecurityIds(idxText)
  if (enSec.cves.size > 0) {
    const missing = [...enSec.cves].filter((id) => !idxSec.cves.has(id))
    if (enSec.cves.size <= 12 && missing.length > 0) {
      issues.push({
        severity: 'error',
        file: idxRel,
        line: null,
        rule: 'summary-cve-coverage',
        message: `index.md missing ${missing.length}/${enSec.cves.size} changelog CVE(s): ${missing.slice(0, 5).join(', ')}`,
      })
    } else if (enSec.cves.size > 12 && idxSec.cves.size === 0) {
      issues.push({
        severity: 'error',
        file: idxRel,
        line: null,
        rule: 'summary-cve-coverage',
        message: `index.md cites 0/${enSec.cves.size} changelog CVEs`,
      })
    }
  } else if (enSec.ghsas.size > 0) {
    const missing = [...enSec.ghsas].filter((id) => !idxSec.ghsas.has(id))
    if (enSec.ghsas.size <= 12 && missing.length > 0) {
      issues.push({
        severity: 'error',
        file: idxRel,
        line: null,
        rule: 'summary-cve-coverage',
        message: `index.md missing ${missing.length}/${enSec.ghsas.size} changelog GHSA(s): ${missing.slice(0, 5).join(', ')}`,
      })
    } else if (enSec.ghsas.size > 12 && idxSec.ghsas.size === 0) {
      issues.push({
        severity: 'error',
        file: idxRel,
        line: null,
        rule: 'summary-cve-coverage',
        message: `index.md cites 0/${enSec.ghsas.size} changelog GHSAs`,
      })
    }
  }

  let blogCurrentCves = new Set()
  if (blogText) {
    const scopedBlog = slug === 'gitea' || slug === 'gitea-runner'
      ? scopeBlogToVersion(blogText, version)
      : blogText
    blogCurrentCves = extractSecurityIds(scopedBlog).cves
    if (blogCurrentCves.size > 0) {
      const missing = [...blogCurrentCves].filter((id) => !idxSec.cves.has(id))
      if (blogCurrentCves.size <= 3 && missing.length > 0) {
        issues.push({
          severity: 'error',
          file: idxRel,
          line: null,
          rule: 'summary-cve-coverage',
          message: `index.md missing blog-disclosed CVE(s): ${missing.join(', ')}`,
        })
      } else if (blogCurrentCves.size > 3 && [...blogCurrentCves].every((id) => !idxSec.cves.has(id))) {
        issues.push({
          severity: 'error',
          file: idxRel,
          line: null,
          rule: 'summary-cve-coverage',
          message: `index.md cites 0/${blogCurrentCves.size} blog-disclosed CVEs (e.g. ${[...blogCurrentCves].slice(0, 3).join(', ')})`,
        })
      }
    }
  }

  // 15. Summary coverage: Breaking Change, Performance, Bugfix / Security sections
  const idxH2Set = new Set(idxH2s.map((h) => h.text))
  const enHeadTexts = enScan.headings.map((h) => h.text)
  const hasEnBreaking = enHeadTexts.some((h) =>
    /\b(?:breaking|backward incompatible|deprecations?\s*(?:and|&)\s*removals?|removals?)\b/i.test(h),
  )
  const hasEnPerf = enHeadTexts.some((h) => /\bperformance\b/i.test(h))
  const hasEnBugSec =
    enHeadTexts.some(
      (h) =>
        /\b(?:security\s+fix(?:es)?|security\s+advisories?|bug\s*fix(?:es)?|bugfixes|fixed)\b/i.test(h) ||
        (slug !== 'chrome' && /^security$/i.test(h)),
    ) ||
    enSec.cves.size > 0 ||
    enSec.ghsas.size > 0 ||
    blogCurrentCves.size > 0

  if (hasEnBreaking && !idxH2Set.has('Breaking Change')) {
    issues.push({
      severity: 'error',
      file: idxRel,
      line: null,
      rule: 'summary-section-coverage',
      message: 'upstream changelog has Breaking/Deprecation section but index.md omits "## Breaking Change"',
    })
  }
  if (hasEnPerf && !idxH2Set.has('Performance')) {
    issues.push({
      severity: 'error',
      file: idxRel,
      line: null,
      rule: 'summary-section-coverage',
      message: 'upstream changelog has Performance section but index.md omits "## Performance"',
    })
  }
  if (hasEnBugSec && !idxH2Set.has('Bugfix / Security')) {
    issues.push({
      severity: 'error',
      file: idxRel,
      line: null,
      rule: 'summary-section-coverage',
      message: 'upstream changelog/blog has Security/Bugfix/CVE entries but index.md omits "## Bugfix / Security"',
    })
  }

  // 16. Summary minimum depth relative to large changelogs
  const idxBody = idxText
    .replace(/^---[\s\S]*?---/, '')
    .replace(/<ReleaseCard[\s\S]*?\/>/, '')
    .replace(/\s+/g, '')
  if (enText.length >= 10000 && idxBody.length < 450) {
    issues.push({
      severity: 'error',
      file: idxRel,
      line: null,
      rule: 'summary-min-depth',
      message: `summary too thin for large changelog (${idxBody.length} chars vs ${(enText.length / 1024).toFixed(1)} KB upstream; minimum 450 chars)`,
    })
  }

  // 17. ClickHouse presentation.zh/index.html checks
  if (slug === 'clickhouse') {
    lintClickHousePresentation(issues, root, slug, version, enText)
  }

  return issues
}

export function formatIssue(issue) {
  const tag = issue.severity === 'warning' ? '[WARN] ' : '[ERROR]'
  const loc = issue.line ? `${issue.file}:${issue.line}` : issue.file
  return `${tag} ${loc} (${issue.rule}): ${issue.message}`
}

export function parseCliArgs(argv) {
  const slugs = []
  const versions = []
  let root = resolve(import.meta.dirname, '..')
  let syncHome = false

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i]
    if (arg === '--sync-home') {
      syncHome = true
    } else if (arg === '--slug' && i + 1 < argv.length) {
      slugs.push(...argv[++i].split(',').map((s) => s.trim()).filter(Boolean))
    } else if (arg.startsWith('--slug=')) {
      slugs.push(...arg.slice('--slug='.length).split(',').map((s) => s.trim()).filter(Boolean))
    } else if (arg === '--version' && i + 1 < argv.length) {
      versions.push(...argv[++i].split(',').map((s) => s.trim()).filter(Boolean))
    } else if (arg.startsWith('--version=')) {
      versions.push(...arg.slice('--version='.length).split(',').map((s) => s.trim()).filter(Boolean))
    } else if (arg === '--root' && i + 1 < argv.length) {
      root = resolve(argv[++i])
    } else if (arg.startsWith('--root=')) {
      root = resolve(arg.slice('--root='.length))
    }
  }

  return {
    slugs: slugs.length ? new Set(slugs) : null,
    versions: versions.length ? new Set(versions) : null,
    root,
    syncHome,
  }
}

function runStandalone() {
  const { slugs, versions, root } = parseCliArgs(process.argv.slice(2))
  const versionPattern = /^\d+(?:\.(?:\d+|x)){0,2}(?:[-+].+)?$/
  const compareVersions = (a, b) => b.localeCompare(a, undefined, { numeric: true, sensitivity: 'base' })
  const catalog = readFileSync(resolve(root, '.release-monitor/catalog.yaml'), 'utf8')
  const products = [...catalog.matchAll(/^  - slug: ([\w-]+)\r?\n    status: (active|planned)\r?\n    config: ([^\r\n]+)/gm)]
  const allSlugs = new Set(products.map((p) => p[1]))

  if (slugs) {
    for (const s of slugs) {
      if (!allSlugs.has(s)) {
        console.error(`[ERROR] unknown slug "${s}" (valid: ${[...allSlugs].join(', ')})`)
        process.exitCode = 1
        return
      }
    }
  }

  const allIssues = []
  let checkedProducts = 0
  let checkedVersions = 0

  for (const [, slug] of products) {
    if (slugs && !slugs.has(slug)) continue
    checkedProducts++
    const slugDir = resolve(root, slug)
    if (!existsSync(slugDir)) continue
    const dirs = readdirSync(slugDir, { withFileTypes: true })
      .filter((e) => e.isDirectory() && versionPattern.test(e.name))
      .map((e) => e.name)
      .sort(compareVersions)
    for (const version of dirs) {
      if (versions && !versions.has(version)) continue
      checkedVersions++
      allIssues.push(...lintVersion({ root, slug, version }))
    }
  }

  const errors = allIssues.filter((i) => i.severity === 'error')
  const warnings = allIssues.filter((i) => i.severity === 'warning')
  for (const issue of allIssues) {
    const out = issue.severity === 'error' ? console.error : console.warn
    out(formatIssue(issue))
  }
  console.log(`Linted ${checkedProducts} product(s), ${checkedVersions} release(s): ${errors.length} error(s), ${warnings.length} warning(s)`)
  if (errors.length) process.exitCode = 1
}

function isMainModule() {
  if (!process.argv[1]) return false
  try {
    const argvReal = realpathSync(resolve(process.argv[1]))
    const selfReal = realpathSync(fileURLToPath(import.meta.url))
    return process.platform === 'win32'
      ? argvReal.toLowerCase() === selfReal.toLowerCase()
      : argvReal === selfReal
  } catch {
    return false
  }
}

if (isMainModule()) {
  runStandalone()
}
