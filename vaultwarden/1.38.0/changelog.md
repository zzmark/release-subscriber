## Security Fixes
This release contains security fixes for the following advisories. We strongly advise updating as soon as possible.
- Admin panel role changes [[GHSA-mjm7-vhfm-hjp7]](https://github.com/dani-garcia/vaultwarden/security/advisories/GHSA-mjm7-vhfm-hjp7) (**Medium**, 6.8)
- Account recovery enrollment [[GHSA-9f85-5g8x-mrr8]](https://github.com/dani-garcia/vaultwarden/security/advisories/GHSA-9f85-5g8x-mrr8) (**Medium**, 5.7)

These are private for now, pending CVE assignment and publishing at a later date.

## Upgrade notes
- **Web vault:** the bundled web vault is now v2026.11.5.
- **Client compatibility:** This update is required for clients 2026.12.0+. Accounts created with 1.38.0 and accounts upgraded to V2 encryption can't be used with clients older than 2026.10.1.
- **Account recovery:** `ENFORCE_SINGLE_ORG_WITH_RESET_PW_POLICY` now defaults to `true` to match Bitwarden. Set it to `false` to keep the old behaviour.

## What's new
- **V2 encryption:** support for Bitwarden's new account encryption, with newer algorithms and signing keys. New accounts will use V2 encryption by default, and clients will upgrade existing accounts in the future.
- **Log in with a passkey:** users can add passkeys in the web vault and log in with them instead of their email and master password. A passkey that supports encryption (PRF) also unlocks the vault. This works on the web vault and the Chrome, Edge and Opera extensions.
- **My Items:** with the `Enforce organization data ownership` policy on, every member gets their own My Items collection in the organization, and the apps offer to move their personal items there. Organizations that already had the policy on have to turn it off and on again to create these collections.
- **Sends:** a Send can be limited to specific people, using a verification code by email (needs SMTP). Organizations can restrict Sends with the new `Send controls` policy, including the email domains allowed for specific people.
- **Trusted device encryption for SSO:** with `SSO_TRUSTED_DEVICE_ENCRYPTION=true`, SSO users can trust a device. On a trusted device logging in with SSO also unlocks the vault, without needing a master password.
- **Custom roles (experimental):** enabled with `EXPERIMENTAL_CUSTOM_ROLES=true`.
  - Members can get the Custom role with any of the permissions "Manage users", "Manage groups", "Manage policies", "Manage account recovery", "Create new collections", "Edit any collection", "Delete any collection", "Access event logs", "Access import/export" and "Access reports".
  - Existing Managers are migrated to the Custom role when their permissions are changed.
  - Managers and their access to all collections keep working for now, but we recommend moving them to the Custom role. A future release will remove the Manager role and migrate the remaining Managers automatically.
  - One difference: a Custom member with "Manage all collections" manages every collection in the Admin Console, but their own vault only shows the collections assigned to them, and new collections aren't added there automatically.

## What's Changed
* Add Fill Assist feature flag in .env.template by @tom27052006 in https://github.com/dani-garcia/vaultwarden/pull/7928
* Sanitize query values in request logs by @dani-garcia in https://github.com/dani-garcia/vaultwarden/pull/7929
* [PR 1] Add experimental Custom Roles foundation by @tom27052006 in https://github.com/dani-garcia/vaultwarden/pull/7847
* Don't let OpenDAL create a missing config folder by @miquno in https://github.com/dani-garcia/vaultwarden/pull/7935
* Support blob-encrypted ciphers and match upstream's key id checks by @dani-garcia in https://github.com/dani-garcia/vaultwarden/pull/7764
* Implement V2 registration support by @dani-garcia in https://github.com/dani-garcia/vaultwarden/pull/7765
* Implement V2 key rotation support by @dani-garcia in https://github.com/dani-garcia/vaultwarden/pull/7766
* [PR 2] Add administrative cipher access for Custom Roles by @tom27052006 in https://github.com/dani-garcia/vaultwarden/pull/7938
* Move the cipher content mapping into its own function by @dani-garcia in https://github.com/dani-garcia/vaultwarden/pull/7952
* Run the Bitwarden SDK's live end-to-end tests against Vaultwarden by @dani-garcia in https://github.com/dani-garcia/vaultwarden/pull/7953
* [PR 3] Add collection permissions for Custom Roles by @tom27052006 in https://github.com/dani-garcia/vaultwarden/pull/7951
* Add macOS native credential sync to supported feature flags by @StarHzj in https://github.com/dani-garcia/vaultwarden/pull/7942
* Define threat model by @dani-garcia in https://github.com/dani-garcia/vaultwarden/pull/7957
* Speed up the workflows a bit by @dani-garcia in https://github.com/dani-garcia/vaultwarden/pull/7961
* [PR 4] Add Manage Users permission for Custom Roles by @tom27052006 in https://github.com/dani-garcia/vaultwarden/pull/7960
* [PR 5] Add group and policy permissions for Custom Roles by @tom27052006 in https://github.com/dani-garcia/vaultwarden/pull/7962
* V2 Encryption followups by @dani-garcia in https://github.com/dani-garcia/vaultwarden/pull/7963
* [PR 6] Add organization data access permissions for Custom Roles by @tom27052006 in https://github.com/dani-garcia/vaultwarden/pull/7964
* [PR 7] Add Manage Account Recovery permission for Custom Roles by @tom27052006 in https://github.com/dani-garcia/vaultwarden/pull/7965
* Align policy enforcement and status codes with Bitwarden by @tom27052006 in https://github.com/dani-garcia/vaultwarden/pull/7970
* Modernize Rust code and Fixes by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/7971
* Misc updates by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/7980
* Return an error instead of panicking on invalid attachment/cipher input by @dmolik in https://github.com/dani-garcia/vaultwarden/pull/7989
* Start support for sync (un)lock in 2026.11.0 onwards by @CRCinAU in https://github.com/dani-garcia/vaultwarden/pull/7986
* Add the Send controls policy (policy 21) by @tom27052006 in https://github.com/dani-garcia/vaultwarden/pull/7519
* More check for kdf_upgrade by @Timshel in https://github.com/dani-garcia/vaultwarden/pull/7855
* Don't fail login when push device registration fails by @maximilize in https://github.com/dani-garcia/vaultwarden/pull/7378
* Improve Playwright tests by @Timshel in https://github.com/dani-garcia/vaultwarden/pull/7752
* [Web 2026.11.0] Add the Autotype GA policy (policy 23) by @tom27052006 in https://github.com/dani-garcia/vaultwarden/pull/7994
* Support IPC on Web UI for sync (un)lock >= 2026.11.0 by @CRCinAU in https://github.com/dani-garcia/vaultwarden/pull/8000
* Align several API responses and request checks for 2026.11 by @dani-garcia in https://github.com/dani-garcia/vaultwarden/pull/8001
* Update web vault to v2026.11.0, Playwright tests and dependencies by @dani-garcia in https://github.com/dani-garcia/vaultwarden/pull/8002
* Misc updates and fixes by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/8006
* Accept v2 JIT set-password account keys without the client feature flag by @tom27052006 in https://github.com/dani-garcia/vaultwarden/pull/8014
* Update dependencies by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/8012
* Add login with passkey by @dani-garcia in https://github.com/dani-garcia/vaultwarden/pull/7968
* Some small Cargo.toml fixes by @BlackDex in https://github.com/dani-garcia/vaultwarden/pull/8016
* Speed up the admin users overview by @jb2barrels in https://github.com/dani-garcia/vaultwarden/pull/8007
* Implement Send event logging by @tom27052006 in https://github.com/dani-garcia/vaultwarden/pull/8005
* Fix/health feature flag by @mtylerb in https://github.com/dani-garcia/vaultwarden/pull/8011
* SSO: Verify that the userinfo subject matches the id_token subject by @fredrikekre in https://github.com/dani-garcia/vaultwarden/pull/7463
* Warn when dropping an untrusted client IP header by @weebl2000 in https://github.com/dani-garcia/vaultwarden/pull/7480
* Don't block the login response on the new-device email by @maximilize in https://github.com/dani-garcia/vaultwarden/pull/7381
* Add the shared folder routes of the cipher API by @tom27052006 in https://github.com/dani-garcia/vaultwarden/pull/8025
* Add My Items (default user collections) by @tom27052006 in https://github.com/dani-garcia/vaultwarden/pull/7776
* Add Sends email verification support by @Timshel in https://github.com/dani-garcia/vaultwarden/pull/7363
* Python env to generate docker images by @Timshel in https://github.com/dani-garcia/vaultwarden/pull/8031
* Add lastActivityDate to the device responses by @tom27052006 in https://github.com/dani-garcia/vaultwarden/pull/8030
* Keep the sessions when the KDF changes by @dani-garcia in https://github.com/dani-garcia/vaultwarden/pull/8046
* Add ssh-ecdsa to supported client feature flags by @TheVoidJulius in https://github.com/dani-garcia/vaultwarden/pull/8053
* Align Send Status Codes with upstream by @tom27052006 in https://github.com/dani-garcia/vaultwarden/pull/8066
* Use a two-digit day in the HTTP Expires date by @farisbasha in https://github.com/dani-garcia/vaultwarden/pull/8055
* Don't answer invalid_grant when the SSO provider is unreachable by @thejdubb02 in https://github.com/dani-garcia/vaultwarden/pull/7785
* Add the org key id, recovery upgrade token and two client flags by @dani-garcia in https://github.com/dani-garcia/vaultwarden/pull/8068
* Deduplicate edit/save collection member checks by @Timshel in https://github.com/dani-garcia/vaultwarden/pull/8059
* Misc updates and fixes by @dani-garcia in https://github.com/dani-garcia/vaultwarden/pull/8027
* Trusted device verification by @Timshel in https://github.com/dani-garcia/vaultwarden/pull/7769
* Load the events strictly before the continuation token by @Manoj7ar in https://github.com/dani-garcia/vaultwarden/pull/8058
* Make member, group and collection updates atomic by @tom27052006 in https://github.com/dani-garcia/vaultwarden/pull/8070
* Support "Specific people" and allowed domains in Send controls by @tom27052006 in https://github.com/dani-garcia/vaultwarden/pull/8043
* Minor clippy --tests fix by @Timshel in https://github.com/dani-garcia/vaultwarden/pull/8073
* Align collection and cipher permissions with Bitwarden by @tom27052006 in https://github.com/dani-garcia/vaultwarden/pull/8075
* Add a release dry run for labeled pull requests by @dani-garcia in https://github.com/dani-garcia/vaultwarden/pull/8077
* Update web vault to v2026.11.2, dependencies and fixes by @dani-garcia in https://github.com/dani-garcia/vaultwarden/pull/8090
* Refine threat model's scope based on usage by @dani-garcia in https://github.com/dani-garcia/vaultwarden/pull/8105
* Switch rustls to aws-lc-rs, ring deprecated by @Timshel in https://github.com/dani-garcia/vaultwarden/pull/8038
* Skip the user's collection lookup for the organization vault by @alessandrodiviz in https://github.com/dani-garcia/vaultwarden/pull/8108
* Fix passkey CSS for the new Passkeys tab by @tom27052006 in https://github.com/dani-garcia/vaultwarden/pull/8096
* Update web to v2026.11.5 add other small tweaks by @dani-garcia in https://github.com/dani-garcia/vaultwarden/pull/8112

## New Contributors
* @miquno made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/7935
* @StarHzj made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/7942
* @dmolik made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/7989
* @CRCinAU made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/7986
* @maximilize made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/7378
* @jb2barrels made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/8007
* @mtylerb made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/8011
* @fredrikekre made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/7463
* @weebl2000 made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/7480
* @TheVoidJulius made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/8053
* @farisbasha made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/8055
* @thejdubb02 made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/7785
* @Manoj7ar made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/8058
* @alessandrodiviz made their first contribution in https://github.com/dani-garcia/vaultwarden/pull/8108

**Full Changelog**: https://github.com/dani-garcia/vaultwarden/compare/1.37.5...1.38.0