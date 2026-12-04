# Gitea Runner release blogs

Read .release-monitor/software/gitea-runner.yaml and [gitea-blogs.md](gitea-blogs.md) for the shared official blog workflow. When publishing Runner releases, also read github-gitea.md and report-format.md.

- Runner release metadata and original bodies come from gitea.com/gitea/runner, using the Gitea API or tea as described in github-gitea.md.
- Use source.release_blog_index_url for Runner announcements; exclude Gitea server articles. Match the exact Runner version and Gitea Release link.
- Translate the entire verified article, including historical Changelog sections. Match independent announcements by their title and opening text, not merely by historical version headings.
- Follow `.release-monitor/style-guide.md` and `gitea-runner.yaml` `glossary:` (`Action`, `PR`, `Issue`, `制品`, `一次性`, `宿主机`, `遮蔽`, unified section headings). Always use ASCII parens `(https://...)` and `(#123)` around bare URLs and PR numbers — never wrap bare URLs in fullwidth `（...）` or glue `。` onto them.
- Follow the shared attribution, Hugo `<!--more-->` cleanup, local blog links, existing-version `index.md` CVE/security supplementation (while keeping `changelog.md` unchanged), and verification steps in `gitea-blogs.md`.
