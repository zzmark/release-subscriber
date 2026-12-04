---
title: Vaultwarden 1.37.1 更新总结
description: Vaultwarden 1.37.1 的中文更新总结、原始 Changelog 与简体中文翻译。
---

<ReleaseCard
  software="Vaultwarden"
  version="1.37.1"
  date="2026-07-29"
  repository-url="https://github.com/dani-garcia/vaultwarden"
  docs-url="https://github.com/dani-garcia/vaultwarden/wiki"
  release-url="https://github.com/dani-garcia/vaultwarden/releases/tag/1.37.1"
/>

## 概览

Vaultwarden 1.37.1 是针对 1.37.0 的补丁版本，集中修复组织邀请链接参数缺失以及 Alpine 容器构建镜像中的 OpenSSL 编译问题。

如果你曾为邀请问题在本地应用临时解决方案，升级时请先撤销这些修改，以免与正式修复冲突而引发其他问题。使用 `alpine` 标签镜像的部署也应及时升级到本版本，以获取基于修复后 `rust-musl` 镜像重新构建的容器。

## Bugfix / Security

- 修复组织邀请链接参数缺失问题：邀请 URL 现在始终携带 `initOrganization` 和 `orgUserHasExistingUser` (#7482)。
- 改用修复了 OpenSSL 编译问题的新版 `rust-musl` 构建镜像重新构建 `alpine` 标签容器，间接解决 #7475。
