## 0.21.1 - 2026-12-11

### Fixed

- Fixed Desktop and local CLI on `0.21.0` rejecting the daemon password (and blocking passwordless daemons) when `daemon.listen` uses a non-loopback primary address, and falling back to an explicit password when `local-credential` is rejected ([#12990](https://github.com/getpaseo/paseo/pull/12990))
