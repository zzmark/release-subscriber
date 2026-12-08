<img width="2120" height="1192" alt="logto-changelog-2026-december" src="https://github.com/user-attachments/assets/6a75dd0a-f041-4b7e-916e-6974cbdfb71a" />

## Highlights

- **Explicit email and SMS MFA enrollment.** Let users enroll these factors individually, and let them manage their enrollment in Account Center.
- **Pre-register action.** Run your own checks before Logto creates an account, including on first-time social and enterprise SSO sign-ups.
- **Reliable webhook delivery.** Queued deliveries survive Logto restarts and retry for up to 24 hours. You can manually resend permanently failed deliveries.
- **Friendly Captcha v2.** Add proof-of-work bot protection without visual puzzles, with an optional EU endpoint on eligible Friendly Captcha plans.
- **Passkey and MFA migration.** Export WebAuthn credentials for same-domain migration and carry existing MFA factors over when a user signs in.
- **Audit log management.** Read logs with cursor pagination and purge older entries in batches through the Management API.

> [!IMPORTANT]
> Deploy the database alterations with the v1.47.0 CLI before starting the new version. Allow extra time for backfills on large databases. [OSS upgrade guide](https://docs.logto.io/logto-oss/upgrading-oss-version)
>
> If you use enterprise SSO, SAML applications, or organization permissions in third-party apps, review the [integration changes](#integration-changes) before upgrading.

## New features & enhancements

### Email and SMS MFA enrollment

- Set `mfa.verificationCodeEnrollment` to `Explicit` (or select **Only users who set it up** under **Email/SMS 2-step verification** in **Console > Multi-factor auth**) to count an email address or phone number as an MFA factor only after the user enrolls it. New tenants default to `Explicit`. Existing tenants retain `Implicit` enrollment (**Every user with a verified email or phone number**) until switched.
- Users can add or remove email and SMS MFA in Account Center when the tenant allows MFA editing there. Enrollment requires the corresponding factor to be enabled in the sign-in experience. Admins can view and remove recorded factors in Console, or add and remove them through the Management API. API factor lists and the custom JWT `user.mfaVerificationFactors` include recorded email and phone factors.
- Turn off **Suggest adding another MFA factor** in **Console > Multi-factor auth > Policy**, or set `mfa.skipAdditionalBindingSuggestion` to `true`, to hide the optional prompt when the user’s only factor also serves as their sign-in method.

### Pre-register action

- Configure `action.preRegister` on the Console **Actions** page or through `/api/configs/actions/action.preRegister`. The action runs for Experience API registrations, including first-time social and SSO sign-ups and one-time token registrations. A denial returns `action.registration_denied` (422) and can display a message to the user. On a script error or timeout, the default `block` policy stops registration. The `allow` policy lets it continue.

### Webhook delivery and redelivery

- Logto persists queued webhook deliveries across restarts and retries temporary failures, including network errors and HTTP `408`, `429`, and `5xx` responses, for up to 24 hours. This policy replaces `config.retries` for event deliveries.
- In a webhook’s **Recent requests (48h)** tab in Console, choose **Redeliver** for a permanently failed delivery. You can also call `POST /api/hooks/{id}/recent-logs/{logId}/redeliver`. Use the payload’s `deliveryId` to deduplicate retries and redeliveries. Manual redelivery reconstructs the payload from the stored log and preserves any redactions.

### Friendly Captcha v2

- Select **Friendly Captcha** in **Console > Security > CAPTCHA**, or set `type: "FriendlyCaptcha"` through `PUT /api/captcha-provider`. Advanced and Enterprise plans can use `apiEndpoint: "eu"` for both the widget and verification.

### Passkey and MFA migration

- The post first-factor verification action can return `mfaVerifications` to carry over TOTP, backup codes, and WebAuthn. Logto can challenge migrated factors in the same sign-in. Identical factors are skipped and conflicts stop the migration.
- Call `GET /api/users/{userId}/mfa-verifications?includeWebAuthnCredentials=true` to export stored credential IDs, public keys, signature counters, transports, and RP IDs for same-domain passkey migrations. The export also works with the `logto-read-only-access: true` request header.

### Audit log management

- Use `GET /api/logs?pagination=cursor` with a non-future `end_time` to read audit logs. Pass the `Next-Cursor` header value back as the `cursor` query parameter to continue. The page size defaults to 500 and caps at 1,000. Use page-based pagination for user, application, or log-key filters.
- `DELETE /api/logs` purges logs, including webhook delivery logs, using a required, non-future `end_time` and optional `start_time` in Unix milliseconds. Both bounds are inclusive. It returns `hasMore` so clients can continue in batches. The default batch size is 1,000 and the maximum is 10,000.

### Dynamic apps and OIDC

- Tenants that enable dynamic apps can set a refresh token lifetime of 1–180 days for client ID metadata document (CIMD) clients. The setting applies to newly issued refresh tokens, and rotation preserves the original expiration. Users of clients that previously extended their lifetime on rotation will need to sign in again when that lifetime ends. Self-hosted instances need outbound SSRF protection to enable dynamic apps. [Dynamic app setup](https://docs.logto.io/integrate-logto/third-party-applications/dynamic-apps)
- Browsers receive a localized sign-in error page when an OIDC error cannot be returned to the app. Developers can expand **Error details**, and API clients continue to receive JSON. CIMD clients can also leave optional display URLs empty.

### Management API and Console

- One-time token context supports per-organization role assignments. Logto rejects nonexistent organization IDs when creating the token. `GET /api/organizations/{id}/users` also accepts `roleId` for tenant-level user roles, alongside `organizationRoleId` and `q`. [#9981](https://github.com/logto-io/logto/pull/9981)
- `GET /api/resources` can search by resource ID, name, indicator, or scope name. Use `hasScopes` and `excludeRoleId` to narrow the results. Console role permission pickers now search and paginate on the server.
- Invitation creation can return `organization.expires_at_in_future` or `organization.invitee_already_member`. Invitation status updates can return `organization.invitation_status_not_changeable`, `organization.accepted_user_id_required`, or `organization.accepted_user_email_mismatch`. Update integrations that match `request.invalid_input` for these cases. HTTP statuses are unchanged. [#9353](https://github.com/logto-io/logto/pull/9353)
- User management supports drag-and-drop avatar uploads when file storage is configured. SAML connector settings now display upload-related save errors and let admins remove uploaded metadata and certificates.

### Connectors

- Send SMS verification codes in Kuwait and the GCC with the new **kwtSMS** connector. [#10042](https://github.com/logto-io/logto/pull/10042)
- Amazon, DingTalk web, Facebook, Feishu web, Naver, WeCom, and the SAML social connector add an opt-in `disableEmailSync` setting.
- SAML and Microsoft Entra ID (SAML) enterprise SSO connectors also offer **Disable email sync**. Enabling it stops Logto from saving or linking by the assertion’s email on first sign-in. Confirm that the IdP sends a persistent NameID or another stable identifier mapped to `id` before enabling it. [#10144](https://github.com/logto-io/logto/pull/10144)
- Localized email templates now apply `replyTo` in Aliyun Direct Mail and MailJunky, and both `sendFrom` and `replyTo` in AWS SES and SendGrid. [#10041](https://github.com/logto-io/logto/pull/10041), [#10120](https://github.com/logto-io/logto/pull/10120), [#9975](https://github.com/logto-io/logto/pull/9975), [#9942](https://github.com/logto-io/logto/pull/9942)
- The SMTP connector now uses only declared options. Review custom configurations that rely on extra Nodemailer options. [SMTP connector changelog](https://github.com/logto-io/logto/blob/v1.47.0/packages/connectors/connector-smtp/CHANGELOG.md#157)

## Security hardening

### Integration changes

- **Enterprise SSO account linking.** Check that each connector’s **Enterprise email domains** lists every domain it serves. First-time sign-ins can link to an existing account by email only on a listed domain. A SAML identity already linked to a connector must sign in through that connector.
- **SAML assertions.** Array-valued claims now emit one `AttributeValue` per item. Update service providers that expect a single JSON array string. Object items are JSON-encoded individually, and empty arrays produce an attribute with no values.
- **Third-party and dynamic app permissions.** Pass `organization_id` when requesting an API access token with organization permissions. Omit it for personal permissions. Per-organization consent uses that organization’s roles. For registered third-party apps, organization tokens grant only scopes that the user holds in that organization, the app currently enables, and the user consented to.

### Other security fixes

- **Required MFA.** Turning off two-step verification in Account Center can no longer override an admin or organization MFA requirement. Existing sign-in exemptions still apply. Organization tokens for MFA-required organizations now count eligible email and SMS factors and require a factor enabled in the sign-in experience. The Account API exposes `required` through `GET /api/my-account/mfa-settings`. The deprecated `UserControlled` policy is normalized to `PromptAtSignInAndSignUp`.
- **Account linking and revocation.** Sign-in through another account from an already-linked social provider can return `user.social_provider_already_linked` when it matches the user by email or phone. Sign in with the linked account, or unlink it before changing accounts. First-party session revocation now includes grants and tokens for Account Center and the preview clients. Account deletion revokes grants, and lifting a suspension clears prior sessions.
- **Token scopes and preview apps.** Authorization-code and device-code exchanges issue only scopes that still exist on the API resource. The built-in device preview client is limited to basic OIDC scopes and requires consent. Built-in demo clients are restricted on the admin tenant.
- **Verification and request validation.** Every verification-code attempt counts toward its limit and a correct code is accepted at most once. Google One Tap CSRF token verification now uses constant-time comparison. Logto enforces size limits on SAML authentication requests and on OIDC JWKS and sector identifier responses. The Management API rejects malformed email addresses, NUL-containing input, and new API resource indicators that are not valid URIs with HTTP 400. The legacy interaction API limits profile emails to 128 characters.
- **Legacy credentials.** Stored password digests that exceed the new cost limits require a password reset. Legacy SHA-crypt password verification accepts up to 1,024 UTF-8 bytes. Replace or remove stored primary email addresses that fail the new validation before using them to sign in or saving the user in Console. [Core changelog](https://github.com/logto-io/logto/blob/v1.47.0/packages/core/CHANGELOG.md#1470)
- **Audit logs and Console.** Audit logs redact SAML callback assertions and MFA backup codes, including previously recorded backup codes in log API responses. Sign-in logs record `mfaVerificationReason`. Action logs report rejected results without logging sensitive values. The Console now masks additional built-in connector credential fields by default and uses `Cross-Origin-Opener-Policy: same-origin-allow-popups`.

## Bug fixes & stability

- Sign-in works in older browsers affected by unsupported syntax in CAPTCHA loaders. Screen readers announce icon buttons and input labels, and the password visibility toggle and country-code picker support keyboard activation. [#10063](https://github.com/logto-io/logto/pull/10063)
- Fixed overlapping sign-out confirmations, sign-in with stale cookies after account deletion, and connector identity targets containing special characters.
- Console preserves percent-encoded redirect and post-sign-out URIs and CORS origins when saving. Wildcard matching is faster for redirect URIs, CORS origins, and email allowlists and blocklists. [#9717](https://github.com/logto-io/logto/pull/9717)
- Indexed lookups speed up email and username sign-in, session and grant operations, and log queries. The upgrade backfill updates `updated_at` on affected user records.
- Logto continues retrying Redis connections after an outage and reconnects when the cache is reachable. For S3 buckets with ACLs disabled, set `isPublic: false` on the file storage provider.
- `@logto/core-kit` recognizes bracketed IPv6 loopback URLs and short-circuits password policy checks when the password exceeds the configured maximum. `@logto/connector-kit` now supplies `ky` as a runtime dependency. [#10114](https://github.com/logto-io/logto/pull/10114)
- The official Docker image now prunes dev dependencies and nested workspace `node_modules`, reducing image size from roughly 2.0 GB to 0.8 GB.

## Self-hosting & OSS notes

- Licensed deployments now evaluate usage locally and show a Console advisory when plan limits are exceeded. License refreshes include aggregated usage counts by default. Deployments that need to opt out can set `SELF_HOSTED_LICENSE_USAGE_REPORTING_DISABLED=1` on every Core instance.

## New contributors

- [@aliamanatali](https://github.com/aliamanatali) added the Console’s cross-origin opener policy in [#10020](https://github.com/logto-io/logto/pull/10020).
- [@AryaKesharwani](https://github.com/AryaKesharwani) tightened Management API input validation in [#9970](https://github.com/logto-io/logto/pull/9970) and [#9989](https://github.com/logto-io/logto/pull/9989).
- [@boxlinknet](https://github.com/boxlinknet) added the kwtSMS connector in [#10042](https://github.com/logto-io/logto/pull/10042).
- [@NikolajZilcov](https://github.com/NikolajZilcov) updated the contributing guide prerequisites in [#10009](https://github.com/logto-io/logto/pull/10009).
- [@officialasishkumar](https://github.com/officialasishkumar) added per-organization role assignment to one-time tokens in [#9981](https://github.com/logto-io/logto/pull/9981).
- [@ofri-peretz](https://github.com/ofri-peretz) hardened Google One Tap CSRF comparison and added Node security linting in [#10113](https://github.com/logto-io/logto/pull/10113) and [#10130](https://github.com/logto-io/logto/pull/10130).
- [@pcbeingused33](https://github.com/pcbeingused33) fixed localized email template handling, starting with SendGrid in [#9942](https://github.com/logto-io/logto/pull/9942).
- [@pvarshh](https://github.com/pvarshh) fixed redirect URI preservation in [#9717](https://github.com/logto-io/logto/pull/9717).
- [@rhyumiranda](https://github.com/rhyumiranda) improved sign-in accessibility in [#10063](https://github.com/logto-io/logto/pull/10063).
- [@Vivek1898](https://github.com/Vivek1898) fixed multi-valued SAML attribute mapping in [#9960](https://github.com/logto-io/logto/pull/9960).

[Full changelog](https://github.com/logto-io/logto/compare/v1.46.0...v1.47.0)
