## 0.21.1 - 2026-12-11

### 修复

- 修复 `0.21.0` 中当 `daemon.listen` 使用非回环主地址时，桌面端和本地 CLI 拒绝守护进程密码（并阻止连接无密码守护进程）的问题，并在 `local-credential` 被拒绝时回退使用显式密码 ([#12990](https://github.com/getpaseo/paseo/pull/12990))
