import { cpSync, existsSync, readdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig, type DefaultTheme } from 'vitepress'

const repository = 'https://github.com/zzmark/release-subscriber'

function compareVersionsDescending(a: string, b: string): number {
  return b.localeCompare(a, undefined, { numeric: true, sensitivity: 'base' })
}

function releaseItems(software: string): DefaultTheme.SidebarItem[] {
  const directory = resolve(process.cwd(), software)
  const versions = readdirSync(directory, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && /^\d+(?:\.(?:\d+|x)){0,2}(?:[-+].+)?$/.test(entry.name))
    .map((entry) => entry.name)
    .sort(compareVersionsDescending)

  return versions.map((version, index) => ({
      text: version,
      collapsed: index !== 0,
      items: [
        { text: '更新总结', link: `/${software}/${version}/` },
        { text: '原始 Changelog', link: `/${software}/${version}/changelog` },
        { text: '中文 Changelog', link: `/${software}/${version}/changelog.zh` },
        ...(existsSync(resolve(directory, version, 'blog.zh.md'))
          ? [{ text: '中文发布博客', link: `/${software}/${version}/blog.zh` }]
          : [])
      ]
    }))
}

export default defineConfig({
  lang: 'zh-CN',
  title: 'Release Monitor',
  description: '软件版本更新、原始 Changelog 与中文更新总结',
  base: '/release-subscriber/',
  srcExclude: ['AGENTS.md'],
  cleanUrls: true,
  markdown: {
    config(md) {
      md.renderer.rules.code_inline = (tokens, index) =>
        `<code v-pre>${md.utils.escapeHtml(tokens[index].content)}</code>`

      const renderInlineHtml = md.renderer.rules.html_inline!
      md.renderer.rules.html_inline = (tokens, index, options, env, renderer) => {
        // Release titles mention literal HTML tags (for example <video>).
        // Escape them when rendering Gitea Changelogs, preserving upstream source.
        if (/^gitea\/[^/]+\/changelog(?:\.zh)?\.md$/.test(env.relativePath?.replace(/\\/g, '/') ?? '')) {
          return md.utils.escapeHtml(tokens[index].content)
        }
        return renderInlineHtml(tokens, index, options, env, renderer)
      }

      const renderLink = md.renderer.rules.link_open!
      md.renderer.rules.link_open = (tokens, index, options, env, renderer) => {
        const href = tokens[index].attrGet('href')
        // Upstream Changelogs retain their original site-relative documentation links.
        if (env.relativePath?.replace(/\\/g, '/').startsWith('clickhouse/') && href?.startsWith('/docs/')) {
          tokens[index].attrSet('href', `https://clickhouse.com${href}`)
        }
        return renderLink(tokens, index, options, env, renderer)
      }
    }
  },
  ignoreDeadLinks: [
    /^\/docs\/operations\/query-condition-cache$/,
  ],
  lastUpdated: true,
  sitemap: {
    hostname: 'https://zzmark.github.io/release-subscriber/'
  },
  buildEnd() {
    const clickhouseDirectory = resolve(process.cwd(), 'clickhouse')
    const outputDirectory = resolve(process.cwd(), '.vitepress/dist/clickhouse')

    for (const entry of readdirSync(clickhouseDirectory, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue

      const presentationDirectory = resolve(clickhouseDirectory, entry.name, 'presentation.zh')
      if (!existsSync(resolve(presentationDirectory, 'index.html'))) continue

      cpSync(presentationDirectory, resolve(outputDirectory, entry.name, 'presentation.zh'), {
        recursive: true
      })
    }
  },
  head: [
    ['meta', { name: 'theme-color', content: '#3451b2' }]
  ],
  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: 'Vaultwarden', link: '/vaultwarden/' },
      { text: 'Logto', link: '/logto/' },
      { text: 'Paseo', link: '/paseo/' },
      { text: 'HyperDX', link: '/hyperdx/' },
      { text: 'ClickHouse', link: '/clickhouse/' },
      { text: 'Gitea', link: '/gitea/' },
      { text: 'Metabase', link: '/metabase/' },
      { text: 'Gitea Runner', link: '/gitea-runner/' },
      { text: 'Chrome', link: '/chrome/' },
      { text: 'GitHub', link: repository }
    ],
    sidebar: {
      '/vaultwarden/': [
        { text: 'Vaultwarden', link: '/vaultwarden/' },
        ...releaseItems('vaultwarden')
      ],
      '/logto/': [
        { text: 'Logto', link: '/logto/' },
        ...releaseItems('logto')
      ],
      '/paseo/': [
        { text: 'Paseo', link: '/paseo/' },
        ...releaseItems('paseo')
      ],
      '/hyperdx/': [
        { text: 'HyperDX', link: '/hyperdx/' },
        ...releaseItems('hyperdx')
      ],
      '/clickhouse/': [
        { text: 'ClickHouse', link: '/clickhouse/' },
        ...releaseItems('clickhouse')
      ],
      '/gitea/': [
        { text: 'Gitea', link: '/gitea/' },
        ...releaseItems('gitea')
      ],
      '/metabase/': [
        { text: 'Metabase', link: '/metabase/' },
        ...releaseItems('metabase')
      ],
      '/gitea-runner/': [
        { text: 'Gitea Runner', link: '/gitea-runner/' },
        ...releaseItems('gitea-runner')
      ],
      '/chrome/': [
        { text: 'Chrome', link: '/chrome/' },
        ...releaseItems('chrome')
      ]
    },
    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: '搜索文档',
            buttonAriaLabel: '搜索文档'
          },
          modal: {
            noResultsText: '没有找到相关结果',
            resetButtonTitle: '清除查询',
            footer: {
              selectText: '选择',
              navigateText: '切换',
              closeText: '关闭'
            }
          }
        }
      }
    },
    outline: {
      level: [2, 3],
      label: '本页目录'
    },
    docFooter: {
      prev: '上一篇',
      next: '下一篇'
    },
    lastUpdated: {
      text: '最后更新于',
      formatOptions: {
        dateStyle: 'medium',
        timeStyle: 'short'
      }
    },
    editLink: {
      pattern: `${repository}/edit/main/:path`,
      text: '在 GitHub 上编辑此页'
    },
    socialLinks: [
      { icon: 'github', link: repository }
    ]
  }
})
