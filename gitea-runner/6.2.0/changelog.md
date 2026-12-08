## Enhancements

- Add `latest` to `runner.node_version` to follow the newest Node.js release of the pinned major https://gitea.com/gitea/runner/pulls/1429
- Keep actions and reusable workflows from reaching runner files through paths, links or step ids https://gitea.com/gitea/runner/pulls/1434
- Let operator limits in `container.options` cap workflow container options, and keep operator `--user` and `--read-only` https://gitea.com/gitea/runner/pulls/1434
- Keep URL passwords in `uses` out of git arguments and cached clones, and check read access before reusing a cached pinned action https://gitea.com/gitea/runner/pulls/1434
- Cache server: only the job that reserved an entry can upload it, and saved entries cannot be overwritten https://gitea.com/gitea/runner/pulls/1434
- Limit the runner memory a job's log lines, outputs and summaries can take https://gitea.com/gitea/runner/pulls/1434
- Drop ambient `CAP_SYS_ADMIN` from host steps running without `host.stable_workdir` https://gitea.com/gitea/runner/pulls/1434
- Reject duplicate step ids https://gitea.com/gitea/runner/pulls/1434

## Bug fixes

- Fix jobs picking the fallback image when their `runs-on` label differs in case from the runner's label https://gitea.com/gitea/runner/pulls/1434
- Fix secrets passed to a reusable workflow showing unmasked in the caller's logs https://gitea.com/gitea/runner/pulls/1434
- Fix a cancelled Docker action leaving its container behind https://gitea.com/gitea/runner/pulls/1434
- Fix a panic in one job stopping the whole runner https://gitea.com/gitea/runner/pulls/1434
- Fix an empty `Post` step for composite actions whose steps have none https://gitea.com/gitea/runner/pulls/1433

## Dependencies

- Update Docker to 29.10.1 in the dind images https://gitea.com/gitea/runner/pulls/1428

**Full changelog**: https://gitea.com/gitea/runner/compare/v6.1.0...v6.2.0