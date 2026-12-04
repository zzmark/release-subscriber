### 补丁变更

本补丁版本用于修复 `@logto/core-kit` 遗漏版本号升级的问题。

在 v1.37.0 中，`@logto/core-kit` 新增了扩展 ID 令牌声明导出（`extendedIdTokenClaims`、`ExtendedIdTokenClaim`、`extendedIdTokenClaimsByScope`）(#8317)，但由于缺少对应的 changeset，`@logto/core-kit` 未能发布新版本，导致下游包（`@logto/schemas`、`@logto/console`）引用了已发布版本中并不存在的导出。

#### @logto/core-kit@2.7.1

- 新增扩展 ID 令牌声明导出
