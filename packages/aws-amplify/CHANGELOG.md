# Change Log

## 6.22.4

### Patch Changes

- Updated dependencies [[`5c4b945`](https://github.com/aws-amplify/amplify-js/commit/5c4b9456987885f988c4470a0d1290d209cdf036), [`b4dfdf6`](https://github.com/aws-amplify/amplify-js/commit/b4dfdf61495ed5dc501d293af79d4efb9e9e2afa), [`3df2e85`](https://github.com/aws-amplify/amplify-js/commit/3df2e85f3f9d7ca5592498b37bbcc65c2e5066f1), [`d1d038e`](https://github.com/aws-amplify/amplify-js/commit/d1d038eabdbe8644e725ac47a2659277b7a0d18f), [`cafdbdc`](https://github.com/aws-amplify/amplify-js/commit/cafdbdc2936b7d0b21bf156262b1923413f96df5)]:
  - @aws-amplify/auth@6.22.1
  - @aws-amplify/core@6.19.4
  - @aws-amplify/storage@6.18.1
  - @aws-amplify/api@6.4.5
  - @aws-amplify/datastore@5.1.16

## 6.22.3

### Patch Changes

- Updated dependencies [[`2d7d7cb`](https://github.com/aws-amplify/amplify-js/commit/2d7d7cb08ed1158fffb88a30ea39d77d838c17d8), [`9e01896`](https://github.com/aws-amplify/amplify-js/commit/9e01896b2f4346c10e980afe7bcd1d68207f7502), [`7829a19`](https://github.com/aws-amplify/amplify-js/commit/7829a19c1e546357faf9c83090a60d76dfc10459), [`909a7a1`](https://github.com/aws-amplify/amplify-js/commit/909a7a1234eddd53f4ce7132ad6a73d101ab1927)]:
  - @aws-amplify/auth@6.22.0
  - @aws-amplify/storage@6.18.0
  - @aws-amplify/api@6.4.4
  - @aws-amplify/datastore@5.1.15

## 6.22.2

### Patch Changes

- [#14977](https://github.com/aws-amplify/amplify-js/pull/14977) [`c3cbb32`](https://github.com/aws-amplify/amplify-js/commit/c3cbb32eaaf37f9fb104e6a7dd23edef913aebfe) Thanks [@osama-rizk](https://github.com/osama-rizk)! - Delete server-side auth cookies with the same Path and Domain they were set with
  - `@aws-amplify/core`: `CookieStorage.Adapter.delete()` accepts optional `DeleteCookieOptions` (`path`, `domain`).
  - `aws-amplify`: the cookie-backed key-value storage passes the `path` and `domain` used by `setItem` when it removes an item.
  - `@aws-amplify/adapter-nextjs`: the server cookie adapters include `Path` and `Domain` in the cookie deletion, so auth cookies are removed on `/_next/data`, nested-route and API-route requests.

- Updated dependencies [[`c3cbb32`](https://github.com/aws-amplify/amplify-js/commit/c3cbb32eaaf37f9fb104e6a7dd23edef913aebfe), [`9f9eed5`](https://github.com/aws-amplify/amplify-js/commit/9f9eed5181cc313adf6b894cc9338d3dbb9a6e32), [`85fff37`](https://github.com/aws-amplify/amplify-js/commit/85fff37022120beca6f15a50d0270112956ac284)]:
  - @aws-amplify/core@6.19.3
  - @aws-amplify/datastore@5.1.14
  - @aws-amplify/auth@6.21.2
  - @aws-amplify/api@6.4.3

## 6.22.1

### Patch Changes

- Updated dependencies [[`58609d9`](https://github.com/aws-amplify/amplify-js/commit/58609d9e0f6be2600551e8b128bb112c9cf5d333), [`dd20d26`](https://github.com/aws-amplify/amplify-js/commit/dd20d261b135229ad242bb5c1da96f9c01def7d9)]:
  - @aws-amplify/core@6.19.2
  - @aws-amplify/api@6.4.2
  - @aws-amplify/datastore@5.1.13

## 6.22.0

### Minor Changes

- [#14954](https://github.com/aws-amplify/amplify-js/pull/14954) [`a5e8df2`](https://github.com/aws-amplify/amplify-js/commit/a5e8df2cac13ab5ceb6c54260cef23b116b8dae4) Thanks [@soberm](https://github.com/soberm)! - feat(events): resolve subscription readiness via `channel.subscribe().ready` and add subscription id to the SUBSCRIPTION_ACK Hub event

### Patch Changes

- [#14948](https://github.com/aws-amplify/amplify-js/pull/14948) [`d8f5356`](https://github.com/aws-amplify/amplify-js/commit/d8f5356d31464c8f1f5e8b0a6a7b0ec800b8d110) Thanks [@bobbor](https://github.com/bobbor)! - fix(auth): support user-pool sign-in through a local `createAmplifyContext()` without `Amplify.configure()`

  Makes a locally created `AmplifyContext` (`createAmplifyContext()`, without calling `Amplify.configure()`) usable end-to-end for Cognito user-pool auth:
  - `Amplify.getConfig()` again returns an empty config (`{}`) with a warning before `configure()` instead of throwing `NoAmplifyContextError`, restoring the released 6.20.0 contract that the explicit-AmplifyContext migration (#14931) unintentionally changed.
  - Cognito sign-in, `fetchAuthSession`, and the device APIs now resolve the per-context token orchestrator at the flow entry point (falling back to the global singleton for the `Amplify.configure()` path), so tokens persist to and are read from the same per-context store. The global `Amplify.configure()` path is unchanged.
  - Known limitation: OAuth (`signInWithRedirect`) sign-in tokens still cache to the **global** orchestrator, because OAuth completion runs after a full-page redirect via `enableOAuthListener`, at which point no `AmplifyContext` survives — so a local `createAmplifyContext()` that initiates `signInWithRedirect` cannot read its OAuth tokens back per-context. This fix covers user-pool (non-redirect) sign-in.

- Updated dependencies [[`d8f5356`](https://github.com/aws-amplify/amplify-js/commit/d8f5356d31464c8f1f5e8b0a6a7b0ec800b8d110)]:
  - @aws-amplify/auth@6.21.1
  - @aws-amplify/core@6.19.1
  - @aws-amplify/api@6.4.1
  - @aws-amplify/datastore@5.1.12

## 6.21.0

### Minor Changes

- [#14931](https://github.com/aws-amplify/amplify-js/pull/14931) [`736d81d`](https://github.com/aws-amplify/amplify-js/commit/736d81d694b1df633e519881f73d1a942d6ccbe6) Thanks [@bobbor](https://github.com/bobbor)! - feat: explicit AmplifyContext support across all categories.

  Adds context-first overloads (`fn(ctx, input)`) to category APIs alongside the existing
  singleton-based forms, a public `createAmplifyContext(resourcesConfig, libraryOptions?)`
  factory for isolated per-request/per-tenant contexts, per-request context isolation in
  `@aws-amplify/adapter-nextjs` SSR, typed misuse errors (`InvalidAmplifyContextError`,
  `NoAmplifyContextError`), and a shared testing entry (`@aws-amplify/core/internals/testing`).

  Backward compatible: existing application code — including pre-context SSR
  `operation: (contextSpec) => fetchAuthSession(contextSpec)` — compiles and behaves
  unchanged via deprecated type aliases. Includes two api-graphql bug fixes: SSR request
  clients now honor client-level options (previously silently dropped), and events error
  messages accurately describe failures.

  Compatibility surface and version guidance:
  - Resources config is now deep-frozen after `Amplify.configure()` and
    `createAmplifyContext()` (previously frozen only at the top level). Code that mutated
    a nested config field post-configure — always unsupported — now throws in strict mode
    instead of silently succeeding.
  - Deprecated `AmplifyServer` type aliases (`Context`, `ContextSpec`, `ContextToken`,
    `RunOperationWithContext`) and functional `createAmplifyServerContext` /
    `getAmplifyServerContext` / `destroyAmplifyServerContext` shims are restored on the
    internals/adapter-core entries so previously published `@aws-amplify/adapter-nextjs`
    versions keep working. They will be removed in the next major.
  - Peer minimums are raised (`@aws-amplify/core` to `^6.19.0` across category packages;
    `aws-amplify` to `^6.21.0` for `@aws-amplify/adapter-nextjs`) to guard against
    version-skewed installs going forward. Note this guard only applies when the
    dependency tree is re-resolved: existing lockfiles, `npm ci`, and installs with
    `--legacy-peer-deps` (or yarn classic's warn-only peers) are not re-checked, and
    already-published category versions still declare the older range. Mixing an older
    scoped category package (e.g. `@aws-amplify/auth` ≤ 6.x pinned to `core ^6.16.2`)
    with a newer core is unsupported — keep directly installed `@aws-amplify/*` category
    packages on the same release line as `aws-amplify`.

### Patch Changes

- Updated dependencies [[`736d81d`](https://github.com/aws-amplify/amplify-js/commit/736d81d694b1df633e519881f73d1a942d6ccbe6), [`eda0afa`](https://github.com/aws-amplify/amplify-js/commit/eda0afae7006b437902ad332803831da970abd38), [`b44e018`](https://github.com/aws-amplify/amplify-js/commit/b44e01830793e8a1b3a4a0d27a9eb155ac72c9b3), [`4661401`](https://github.com/aws-amplify/amplify-js/commit/46614015534d5d2080b2da4887ec020cb15bcea8), [`556185e`](https://github.com/aws-amplify/amplify-js/commit/556185e769418f450cd11d2d8b31daf4c7961b0c)]:
  - @aws-amplify/core@6.19.0
  - @aws-amplify/auth@6.21.0
  - @aws-amplify/storage@6.17.0
  - @aws-amplify/analytics@7.2.0
  - @aws-amplify/api@6.4.0
  - @aws-amplify/notifications@2.2.0
  - @aws-amplify/datastore@5.1.11

## 6.20.0

### Minor Changes

- [#14866](https://github.com/aws-amplify/amplify-js/pull/14866) [`bcdc02b`](https://github.com/aws-amplify/amplify-js/commit/bcdc02ba2a1b9b8e6ab8b384a4586cf9605b41c1) Thanks [@soberm](https://github.com/soberm)! - feat(notifications): add Amazon Connect Customer Profiles push notifications provider

  Push Notifications can now be delivered through Amazon Connect Customer Profiles via the new `aws-amplify/push-notifications/customer-profiles` sub-path export. The provider ships `identifyUser`, `initializePushNotifications`, `registerDevice`, and `removeDevice` alongside the transport-agnostic badge, permission, launch-notification, and notification/token listener APIs, with SigV4-signed device registration and client-side user-profile validation. `Amplify.configure` accepts the corresponding `amazon_connect` notifications configuration from `amplify_outputs.json`.

  Device registration follows the signed-in principal: `initializePushNotifications` registers the device when a push token is received and re-registers it on sign-in so an existing registration is re-homed to the authenticated principal. Because de-registration is authorized against the calling principal, applications should await `removeDevice()` before `signOut()` to stop delivery to a device.

  The default `aws-amplify/push-notifications` entry point emits a one-time `ConsoleLogger` notice at runtime directing customers to the Customer Profiles sub-path, since that entry point is backed by Amazon Pinpoint and AWS ends support for Amazon Pinpoint on October 30, 2026. Both changes are backwards compatible: existing exports keep their names, types, and signatures.

### Patch Changes

- Updated dependencies [[`bcdc02b`](https://github.com/aws-amplify/amplify-js/commit/bcdc02ba2a1b9b8e6ab8b384a4586cf9605b41c1)]:
  - @aws-amplify/core@6.18.0
  - @aws-amplify/notifications@2.1.0
  - @aws-amplify/api@6.3.29
  - @aws-amplify/datastore@5.1.10

## 6.19.0

### Minor Changes

- [#14854](https://github.com/aws-amplify/amplify-js/pull/14854) [`eed1462`](https://github.com/aws-amplify/amplify-js/commit/eed1462e44ba54667828d779207d9f2eaea9cad7) Thanks [@soberm](https://github.com/soberm)! - feat(analytics): add configureAutoTrack support for Kinesis and Kinesis Firehose providers

- [#14867](https://github.com/aws-amplify/amplify-js/pull/14867) [`aaeb630`](https://github.com/aws-amplify/amplify-js/commit/aaeb630870119a9b55d24e3e55c17287eb911e93) Thanks [@soberm](https://github.com/soberm)! - feat(core): add optional onStateChange telemetry hook to ServiceWorker.register(); deprecate implicit Pinpoint auto-recording of SW lifecycle events (opt-in, backwards compatible)

### Patch Changes

- [#14877](https://github.com/aws-amplify/amplify-js/pull/14877) [`49d9e82`](https://github.com/aws-amplify/amplify-js/commit/49d9e82c5e9df3066046db4ce91aab1ca3db99e5) Thanks [@soberm](https://github.com/soberm)! - feat(analytics): warn on deprecated default (Pinpoint) exports

  The default (Amazon Pinpoint) Analytics APIs (`record`, `identifyUser`, `configureAutoTrack`, `flushEvents`) now emit a one-time `ConsoleLogger` deprecation warning at runtime, pointing customers to the supported sub-path exports (`aws-amplify/analytics/kinesis`, `aws-amplify/analytics/kinesis-firehose`, `aws-amplify/analytics/personalize`). AWS ends support for Amazon Pinpoint on October 30, 2026. This is non-breaking: types and signatures are preserved.

- Updated dependencies [[`eed1462`](https://github.com/aws-amplify/amplify-js/commit/eed1462e44ba54667828d779207d9f2eaea9cad7), [`49d9e82`](https://github.com/aws-amplify/amplify-js/commit/49d9e82c5e9df3066046db4ce91aab1ca3db99e5), [`9a3041c`](https://github.com/aws-amplify/amplify-js/commit/9a3041c9fdb19ecead6c62b89c29f0b4854ac65c), [`aaeb630`](https://github.com/aws-amplify/amplify-js/commit/aaeb630870119a9b55d24e3e55c17287eb911e93)]:
  - @aws-amplify/analytics@7.1.0
  - @aws-amplify/datastore@5.1.9
  - @aws-amplify/core@6.17.0
  - @aws-amplify/api@6.3.28

## 6.18.0

### Minor Changes

- [#14798](https://github.com/aws-amplify/amplify-js/pull/14798) [`5297398`](https://github.com/aws-amplify/amplify-js/commit/52973988551378d24adb585a1c3aace4632a38d6) Thanks [@osama-rizk](https://github.com/osama-rizk)! - refactor(storage): internal `uploadData` API refactoring for architectural consistency.

### Patch Changes

- [#14819](https://github.com/aws-amplify/amplify-js/pull/14819) [`6f5a076`](https://github.com/aws-amplify/amplify-js/commit/6f5a076eebffc732271081eb95ecd35a9a67124b) Thanks [@ShrutiPundir17](https://github.com/ShrutiPundir17)! - fix(aws-amplify): refresh default Cognito auth config on DefaultAmplify reconfigure.

- Updated dependencies [[`51a50b1`](https://github.com/aws-amplify/amplify-js/commit/51a50b11e2cc436cb06d59df7ba87119f34bf425), [`5297398`](https://github.com/aws-amplify/amplify-js/commit/52973988551378d24adb585a1c3aace4632a38d6)]:
  - @aws-amplify/core@6.16.4
  - @aws-amplify/storage@6.16.0
  - @aws-amplify/api@6.3.27
  - @aws-amplify/datastore@5.1.8

## 6.17.0

### Minor Changes

- [#14796](https://github.com/aws-amplify/amplify-js/pull/14796) [`d01b650`](https://github.com/aws-amplify/amplify-js/commit/d01b650a36bfb6d04cd6f946078b0988effa47d2) Thanks [@osama-rizk](https://github.com/osama-rizk)! - feat(storage): add server-side `uploadData` storage API.

### Patch Changes

- Updated dependencies [[`93487ff`](https://github.com/aws-amplify/amplify-js/commit/93487ff0967b8b4f752aca4aacd341052b343177), [`aa831db`](https://github.com/aws-amplify/amplify-js/commit/aa831db73e0bc5985c41907e159cc7fa4c81341d), [`d01b650`](https://github.com/aws-amplify/amplify-js/commit/d01b650a36bfb6d04cd6f946078b0988effa47d2)]:
  - @aws-amplify/auth@6.20.0
  - @aws-amplify/core@6.16.3
  - @aws-amplify/storage@6.15.0
  - @aws-amplify/api@6.3.26
  - @aws-amplify/datastore@5.1.7

## 6.16.4

### Patch Changes

- Updated dependencies [[`e3b6b96`](https://github.com/aws-amplify/amplify-js/commit/e3b6b96f47d62c3e69013b08629b389cfa5d6d77), [`8641160`](https://github.com/aws-amplify/amplify-js/commit/8641160ab7c8f3342ec349c533070ddb8665f82c)]:
  - @aws-amplify/core@6.16.2
  - @aws-amplify/analytics@7.0.94
  - @aws-amplify/storage@6.14.0
  - @aws-amplify/notifications@2.0.94
  - @aws-amplify/api@6.3.25
  - @aws-amplify/datastore@5.1.6

## 6.16.3

### Patch Changes

- Updated dependencies [[`e2b77fa`](https://github.com/aws-amplify/amplify-js/commit/e2b77fa89b17251da6df8c51959e5253c7614f09)]:
  - @aws-amplify/storage@6.13.2

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [6.16.2](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@6.16.1...aws-amplify@6.16.2) (2026-02-05)

**Note:** Version bump only for package aws-amplify

# [6.16.0](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@6.15.10...aws-amplify@6.16.0) (2026-01-22)

### Features

- **auth:** add passwordless configuration parsing and validation ([#14679](https://github.com/aws-amplify/amplify-js/issues/14679)) ([b6d4c7a](https://github.com/aws-amplify/amplify-js/commit/b6d4c7ac976855f530b41e95f678e96867832a11))

## [6.15.10](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@6.15.9...aws-amplify@6.15.10) (2026-01-15)

### Bug Fixes

- update AWS SDK packages to resolve @smithy/config-resolver ([#14667](https://github.com/aws-amplify/amplify-js/issues/14667)) ([fb5e0bc](https://github.com/aws-amplify/amplify-js/commit/fb5e0bc706bb05ac374f456a27a650af49f87c40))

## [6.15.9](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@6.15.8...aws-amplify@6.15.9) (2025-12-10)

**Note:** Version bump only for package aws-amplify

## [6.15.8](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@6.15.7...aws-amplify@6.15.8) (2025-11-06)

**Note:** Version bump only for package aws-amplify

## [6.15.7](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@6.15.6...aws-amplify@6.15.7) (2025-09-29)

**Note:** Version bump only for package aws-amplify

## [6.15.6](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@6.15.5...aws-amplify@6.15.6) (2025-09-11)

### Bug Fixes

- **storage:** add correct contentType ([#14536](https://github.com/aws-amplify/amplify-js/issues/14536)) ([0f5e997](https://github.com/aws-amplify/amplify-js/commit/0f5e997fa9a641a459b8fd3392e0f6fc4de5ad94))

## [6.15.5](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@6.15.4...aws-amplify@6.15.5) (2025-08-06)

**Note:** Version bump only for package aws-amplify

## [6.15.4](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@6.15.3...aws-amplify@6.15.4) (2025-07-23)

**Note:** Version bump only for package aws-amplify

## [6.15.3](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@6.15.2...aws-amplify@6.15.3) (2025-07-03)

### Bug Fixes

- error building expo application ([#14436](https://github.com/aws-amplify/amplify-js/issues/14436)) ([f14dc87](https://github.com/aws-amplify/amplify-js/commit/f14dc873a05030fd3e98400451a82bf7d509c3d4))

## [6.15.2](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@6.15.1...aws-amplify@6.15.2) (2025-07-02)

### Bug Fixes

- remove import side effects for getAmplifyUserAgent() ([#14433](https://github.com/aws-amplify/amplify-js/issues/14433)) ([f94a30b](https://github.com/aws-amplify/amplify-js/commit/f94a30b71e4e5abbce1ad8c215fbb67386721bff))

## [6.15.1](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@6.15.0...aws-amplify@6.15.1) (2025-06-17)

### Bug Fixes

- recreate event buffer in pinpoint if the credentials has changed ([#14403](https://github.com/aws-amplify/amplify-js/issues/14403)) ([2b4282a](https://github.com/aws-amplify/amplify-js/commit/2b4282a4042529ad073b7e2435df82fbb416070a))

# [6.15.0](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@6.14.4...aws-amplify@6.15.0) (2025-05-27)

### Features

- **auth:** support custom identity pool endpoint ([#14382](https://github.com/aws-amplify/amplify-js/issues/14382)) ([fd56414](https://github.com/aws-amplify/amplify-js/commit/fd56414205509e383e635aceb29b9a780eed2dfc))

## [6.14.4](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@6.14.3...aws-amplify@6.14.4) (2025-04-28)

**Note:** Version bump only for package aws-amplify

## [6.14.3](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@6.14.2...aws-amplify@6.14.3) (2025-04-21)

**Note:** Version bump only for package aws-amplify

## [6.14.2](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@6.14.1...aws-amplify@6.14.2) (2025-04-09)

### Bug Fixes

- **aws-amplify:** cookie store is not used for identity store in SSR ([#14326](https://github.com/aws-amplify/amplify-js/issues/14326)) ([42f6332](https://github.com/aws-amplify/amplify-js/commit/42f6332678b8c1670becf5fa5ce98daeb602ed9f))

## [6.14.1](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@6.14.0...aws-amplify@6.14.1) (2025-03-28)

**Note:** Version bump only for package aws-amplify

# [6.14.0](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@6.13.6...aws-amplify@6.14.0) (2025-03-25)

### Features

- library observability improvements ([#14309](https://github.com/aws-amplify/amplify-js/issues/14309)) ([b383885](https://github.com/aws-amplify/amplify-js/commit/b3838851da3c5620d6c1ea7950d16d81b21e073f)), closes [#14230](https://github.com/aws-amplify/amplify-js/issues/14230) [#14237](https://github.com/aws-amplify/amplify-js/issues/14237) [#14259](https://github.com/aws-amplify/amplify-js/issues/14259) [#14251](https://github.com/aws-amplify/amplify-js/issues/14251) [#14296](https://github.com/aws-amplify/amplify-js/issues/14296)

## [6.13.6](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@6.13.5...aws-amplify@6.13.6) (2025-03-21)

**Note:** Version bump only for package aws-amplify

## [6.13.5](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@6.13.4...aws-amplify@6.13.5) (2025-03-14)

**Note:** Version bump only for package aws-amplify

## [6.13.4](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@6.13.3...aws-amplify@6.13.4) (2025-03-07)

**Note:** Version bump only for package aws-amplify

## [6.13.3](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@6.13.2...aws-amplify@6.13.3) (2025-03-05)

### Bug Fixes

- **core:** make AmplifyOutputs category types as unknown ([#14153](https://github.com/aws-amplify/amplify-js/issues/14153)) ([5dbfbf3](https://github.com/aws-amplify/amplify-js/commit/5dbfbf3f83799b7691fa4d51a61726326a22f1e5))

## [6.13.2](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@6.13.1...aws-amplify@6.13.2) (2025-02-27)

**Note:** Version bump only for package aws-amplify

## [6.13.1](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@6.13.0...aws-amplify@6.13.1) (2025-02-20)

**Note:** Version bump only for package aws-amplify

# [6.13.0](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@6.12.3...aws-amplify@6.13.0) (2025-02-12)

### Features

- support server-side auth flows with Cognito managed login ([#14168](https://github.com/aws-amplify/amplify-js/issues/14168)) ([825d338](https://github.com/aws-amplify/amplify-js/commit/825d338021964a48ffab07d7b5961c5afa63a50e)), closes [#13788](https://github.com/aws-amplify/amplify-js/issues/13788) [#13801](https://github.com/aws-amplify/amplify-js/issues/13801) [#13827](https://github.com/aws-amplify/amplify-js/issues/13827) [#13839](https://github.com/aws-amplify/amplify-js/issues/13839) [#13840](https://github.com/aws-amplify/amplify-js/issues/13840) [#13841](https://github.com/aws-amplify/amplify-js/issues/13841) [#14103](https://github.com/aws-amplify/amplify-js/issues/14103) [#14112](https://github.com/aws-amplify/amplify-js/issues/14112) [#14114](https://github.com/aws-amplify/amplify-js/issues/14114) [#14115](https://github.com/aws-amplify/amplify-js/issues/14115) [#14119](https://github.com/aws-amplify/amplify-js/issues/14119) [#14125](https://github.com/aws-amplify/amplify-js/issues/14125) [#14116](https://github.com/aws-amplify/amplify-js/issues/14116) [#14134](https://github.com/aws-amplify/amplify-js/issues/14134) [#14132](https://github.com/aws-amplify/amplify-js/issues/14132) [#14141](https://github.com/aws-amplify/amplify-js/issues/14141) [#14152](https://github.com/aws-amplify/amplify-js/issues/14152) [#14169](https://github.com/aws-amplify/amplify-js/issues/14169)

## [6.12.3](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@6.12.2...aws-amplify@6.12.3) (2025-02-04)

**Note:** Version bump only for package aws-amplify

## [6.12.2](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@6.12.1...aws-amplify@6.12.2) (2025-01-24)

### Bug Fixes

- **auth:** Setting Store Tokens should only clear tokens that no longer have a value ([#13584](https://github.com/aws-amplify/amplify-js/issues/13584)) ([3606482](https://github.com/aws-amplify/amplify-js/commit/3606482c980766466f2c3f27bd4887c550897c26))

## [6.12.1](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@6.12.0...aws-amplify@6.12.1) (2025-01-14)

**Note:** Version bump only for package aws-amplify

# [6.12.0](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@6.11.0...aws-amplify@6.12.0) (2025-01-03)

### Bug Fixes

- **core:** amplify configure with storage path type issue ([#14088](https://github.com/aws-amplify/amplify-js/issues/14088)) ([0ecded1](https://github.com/aws-amplify/amplify-js/commit/0ecded15a4d1318fe10b16dbe534a111a12bdc21))

### Features

- **api:** add custom endpoint support to API ([#14086](https://github.com/aws-amplify/amplify-js/issues/14086)) ([ca2e4b8](https://github.com/aws-amplify/amplify-js/commit/ca2e4b87a456dfe9a027e49bdcd912a2cba8e59d))
- **auth:** proactive token refresh ([#14076](https://github.com/aws-amplify/amplify-js/issues/14076)) ([b818753](https://github.com/aws-amplify/amplify-js/commit/b8187536ab3633e6a390ea38b9e8434b23293380))

# [6.11.0](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@6.10.3...aws-amplify@6.11.0) (2024-12-19)

### Bug Fixes

- **adapter-nextjs:** create jwt verifier once ([#13825](https://github.com/aws-amplify/amplify-js/issues/13825)) ([88f9eef](https://github.com/aws-amplify/amplify-js/commit/88f9eef11f143663da4a5abbff1098b3a1dd704a))

### Features

- **auth:** Enable resumable SignIn ([#13855](https://github.com/aws-amplify/amplify-js/issues/13855)) ([#14074](https://github.com/aws-amplify/amplify-js/issues/14074)) ([fe315be](https://github.com/aws-amplify/amplify-js/commit/fe315be4da6d814f2b802cf1acbb00513ca238ac))

## [6.10.3](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@6.10.2...aws-amplify@6.10.3) (2024-12-12)

**Note:** Version bump only for package aws-amplify

## [6.10.2](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@6.10.0...aws-amplify@6.10.2) (2024-12-03)

**Note:** Version bump only for package aws-amplify

## [6.10.1](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@6.10.0...aws-amplify@6.10.1) (2024-12-03)

**Note:** Version bump only for package aws-amplify

# [6.10.0](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@6.9.0...aws-amplify@6.10.0) (2024-11-25)

### Features

- **auth:** passwordless ([#14032](https://github.com/aws-amplify/amplify-js/issues/14032)) ([68c7f6f](https://github.com/aws-amplify/amplify-js/commit/68c7f6fbaa903ac8e45035bc25a71321a6240aec)), closes [#1](https://github.com/aws-amplify/amplify-js/issues/1) [#3](https://github.com/aws-amplify/amplify-js/issues/3) [#6](https://github.com/aws-amplify/amplify-js/issues/6) [#8](https://github.com/aws-amplify/amplify-js/issues/8) [#2](https://github.com/aws-amplify/amplify-js/issues/2) [#11](https://github.com/aws-amplify/amplify-js/issues/11) [#7](https://github.com/aws-amplify/amplify-js/issues/7) [#14](https://github.com/aws-amplify/amplify-js/issues/14) [#15](https://github.com/aws-amplify/amplify-js/issues/15) [#16](https://github.com/aws-amplify/amplify-js/issues/16) [#18](https://github.com/aws-amplify/amplify-js/issues/18) [#17](https://github.com/aws-amplify/amplify-js/issues/17) [#19](https://github.com/aws-amplify/amplify-js/issues/19) [#22](https://github.com/aws-amplify/amplify-js/issues/22)

# [6.9.0](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@6.8.2...aws-amplify@6.9.0) (2024-11-20)

### Features

- **storage:** Integrity changes for storage browser ([#13909](https://github.com/aws-amplify/amplify-js/issues/13909)) ([ec7bf6f](https://github.com/aws-amplify/amplify-js/commit/ec7bf6ff2fb4af84425eca4f2d68c2bef7f49d03)), closes [#13478](https://github.com/aws-amplify/amplify-js/issues/13478) [#13474](https://github.com/aws-amplify/amplify-js/issues/13474)

## [6.8.2](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@6.8.1...aws-amplify@6.8.2) (2024-11-13)

**Note:** Version bump only for package aws-amplify

## [6.8.1](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@6.8.0...aws-amplify@6.8.1) (2024-11-12)

### Bug Fixes

- **core:** Check for storage initialization errors ([#13938](https://github.com/aws-amplify/amplify-js/issues/13938)) ([0f50917](https://github.com/aws-amplify/amplify-js/commit/0f5091780046b9556b98300c29fb970a0358bd70))

# [6.8.0](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@6.7.0...aws-amplify@6.8.0) (2024-10-31)

### Features

- **auth:** add support for Email MFA ([#13945](https://github.com/aws-amplify/amplify-js/issues/13945)) ([42db720](https://github.com/aws-amplify/amplify-js/commit/42db720ac46d8c1bbd307cd21924b934e7b1b270)), closes [#13720](https://github.com/aws-amplify/amplify-js/issues/13720) [#13745](https://github.com/aws-amplify/amplify-js/issues/13745)

# [6.7.0](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@6.6.7...aws-amplify@6.7.0) (2024-10-29)

### Bug Fixes

- **api-graphql:** events url pattern; non-retryable error handling ([#13970](https://github.com/aws-amplify/amplify-js/issues/13970)) ([e0fdeb7](https://github.com/aws-amplify/amplify-js/commit/e0fdeb7bcbb24822607267b08b2919af5e73f2db))

### Features

- **data:** events client ([#13923](https://github.com/aws-amplify/amplify-js/issues/13923)) ([847fb51](https://github.com/aws-amplify/amplify-js/commit/847fb51acee1ee8585503625a6f73d67265217d0))

## [6.6.7](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@6.6.6...aws-amplify@6.6.7) (2024-10-25)

**Note:** Version bump only for package aws-amplify

## [6.6.6](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@6.6.5...aws-amplify@6.6.6) (2024-10-21)

**Note:** Version bump only for package aws-amplify

## [6.6.5](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@6.6.4...aws-amplify@6.6.5) (2024-10-15)

**Note:** Version bump only for package aws-amplify

## [6.6.4](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@6.6.3...aws-amplify@6.6.4) (2024-10-05)

**Note:** Version bump only for package aws-amplify

## [6.6.3](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@6.6.2...aws-amplify@6.6.3) (2024-09-30)

**Note:** Version bump only for package aws-amplify

## [6.6.2](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@6.6.1...aws-amplify@6.6.2) (2024-09-17)

**Note:** Version bump only for package aws-amplify

## [6.6.1](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@6.6.0...aws-amplify@6.6.1) (2024-09-16)

**Note:** Version bump only for package aws-amplify

# [6.6.0](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@6.5.4...aws-amplify@6.6.0) (2024-09-04)

### Features

- **api-graphql:** pass authToken via subprotocol ([#13727](https://github.com/aws-amplify/amplify-js/issues/13727)) ([ced891c](https://github.com/aws-amplify/amplify-js/commit/ced891c2e4f6b0f1fdeaf44ab80cae9d585b6d15))
- **auth:** HostedUI oidc signout ([#13512](https://github.com/aws-amplify/amplify-js/issues/13512)) ([e8fb997](https://github.com/aws-amplify/amplify-js/commit/e8fb9973f8e3e3490619416a778ec1460cafaf9a)), closes [#13712](https://github.com/aws-amplify/amplify-js/issues/13712) [#13736](https://github.com/aws-amplify/amplify-js/issues/13736)

## [6.5.4](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@6.5.3...aws-amplify@6.5.4) (2024-09-03)

**Note:** Version bump only for package aws-amplify

## [6.5.3](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@6.5.2...aws-amplify@6.5.3) (2024-08-26)

**Note:** Version bump only for package aws-amplify

## [6.5.2](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@6.5.1...aws-amplify@6.5.2) (2024-08-21)

**Note:** Version bump only for package aws-amplify

## [6.5.1](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@6.5.0...aws-amplify@6.5.1) (2024-08-15)

**Note:** Version bump only for package aws-amplify

# [6.5.0](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@6.4.4...aws-amplify@6.5.0) (2024-08-07)

### Features

- **storage:** add support for content disposition and content type in getUrl ([#13615](https://github.com/aws-amplify/amplify-js/issues/13615)) ([28434a6](https://github.com/aws-amplify/amplify-js/commit/28434a69d6956369ebd7b2ac4b67e0ec1bb14748))

## [6.4.4](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@6.4.3...aws-amplify@6.4.4) (2024-08-05)

**Note:** Version bump only for package aws-amplify

## [6.4.3](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@6.4.2...aws-amplify@6.4.3) (2024-07-23)

**Note:** Version bump only for package aws-amplify

## [6.4.2](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@6.4.1...aws-amplify@6.4.2) (2024-07-22)

### Bug Fixes

- **aws-amplify:** createKeyValueStorageFromCookieStorageAdapter misses default path and secure values ([#13508](https://github.com/aws-amplify/amplify-js/issues/13508)) ([60a559f](https://github.com/aws-amplify/amplify-js/commit/60a559f612e092c76e1499f93547248312db46f2))

## [6.4.1](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@6.4.0...aws-amplify@6.4.1) (2024-07-19)

**Note:** Version bump only for package aws-amplify

# [6.4.0](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@6.3.8...aws-amplify@6.4.0) (2024-07-08)

### Features

- **storage:** add delimiter support to list API ([#13517](https://github.com/aws-amplify/amplify-js/issues/13517)) ([95ba49c](https://github.com/aws-amplify/amplify-js/commit/95ba49cae994876b15d1062ca1d9923fef909e03))

## [6.3.8](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@6.3.7...aws-amplify@6.3.8) (2024-06-24)

**Note:** Version bump only for package aws-amplify

## [6.3.7](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@6.3.6...aws-amplify@6.3.7) (2024-06-18)

**Note:** Version bump only for package aws-amplify

## [6.3.6](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@6.3.5...aws-amplify@6.3.6) (2024-06-07)

**Note:** Version bump only for package aws-amplify

## [6.3.5](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@6.3.4...aws-amplify@6.3.5) (2024-06-04)

**Note:** Version bump only for package aws-amplify

## [6.3.4](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@6.3.3...aws-amplify@6.3.4) (2024-05-23)

**Note:** Version bump only for package aws-amplify

## [6.3.3](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@6.3.2...aws-amplify@6.3.3) (2024-05-23)

**Note:** Version bump only for package aws-amplify

## [6.3.2](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@6.3.1...aws-amplify@6.3.2) (2024-05-16)

### Bug Fixes

- **ssr-adapter:** refreshToken may return the same tokens across requests ([#13387](https://github.com/aws-amplify/amplify-js/issues/13387)) ([2e5e2f1](https://github.com/aws-amplify/amplify-js/commit/2e5e2f1ab49edfd4c5f4abbf2391633da29bd476))

## [6.3.1](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@6.3.0...aws-amplify@6.3.1) (2024-05-13)

### Bug Fixes

- Prevent overwriting with fallbacks when updating endpoint ([#13330](https://github.com/aws-amplify/amplify-js/issues/13330)) ([d7b837e](https://github.com/aws-amplify/amplify-js/commit/d7b837edba0dff209fb4a596fcb4531ce0a66e21))

# [6.3.0](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@6.2.0...aws-amplify@6.3.0) (2024-05-07)

### Bug Fixes

- **core:** Always set login methods when parsing Gen2 config files ([#13315](https://github.com/aws-amplify/amplify-js/issues/13315)) ([f65cae2](https://github.com/aws-amplify/amplify-js/commit/f65cae2c0e288bec0d43fd1826dd224b4aa30a69))

### Features

- **auth:** add a default deviceName when remembering device ([#13022](https://github.com/aws-amplify/amplify-js/issues/13022)) ([5f34186](https://github.com/aws-amplify/amplify-js/commit/5f3418678a06ac43ed8bf700649703c1cf280eeb))

# [6.2.0](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@6.1.4...aws-amplify@6.2.0) (2024-04-29)

### Bug Fixes

- Fix SSR & AmplifyOutput types when using Gen2 configuration files ([#13247](https://github.com/aws-amplify/amplify-js/issues/13247)) ([f797dc5](https://github.com/aws-amplify/amplify-js/commit/f797dc539f57a55a325b227d8205813b122d7789))

### Features

- add gen2 path parameter to getProperties and getUrl ([#13144](https://github.com/aws-amplify/amplify-js/issues/13144)) ([6456588](https://github.com/aws-amplify/amplify-js/commit/6456588bae501f92233ace4a6698d14db1f3557a))
- **storage:** add path support to copy API ([#13104](https://github.com/aws-amplify/amplify-js/issues/13104)) ([3e6528d](https://github.com/aws-amplify/amplify-js/commit/3e6528d5fc40d2d985d38d97e2a0e8120a80728e))
- **storage:** list API to accept both prefix and path ([#13100](https://github.com/aws-amplify/amplify-js/issues/13100)) ([872a817](https://github.com/aws-amplify/amplify-js/commit/872a8171d4b30a8b751e08bd64170d074beb9739))
- **storage:** uploadData path parameter support ([#13099](https://github.com/aws-amplify/amplify-js/issues/13099)) ([68a88bb](https://github.com/aws-amplify/amplify-js/commit/68a88bb4be020e60e08bf7325edd8a55a03cd177))

## [6.1.4](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@6.0.30...aws-amplify@6.1.4) (2024-04-26)

### Bug Fixes

- bump package versions ([#13254](https://github.com/aws-amplify/amplify-js/issues/13254)) ([aa490b9](https://github.com/aws-amplify/amplify-js/commit/aa490b9bcbd2a442d9726937cfa59ef8b7859306))
- **data:** tests for error response fix ([#13279](https://github.com/aws-amplify/amplify-js/issues/13279)) ([1aef1ee](https://github.com/aws-amplify/amplify-js/commit/1aef1ee0e65d1489e4d86d19a6d017f852f3bafd))

## [6.0.30](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@6.0.29...aws-amplify@6.0.30) (2024-04-24)

**Note:** Version bump only for package aws-amplify

## [6.0.29](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@6.0.28...aws-amplify@6.0.29) (2024-04-22)

### Bug Fixes

- **api-graphql:** incorrect list sk arg type ([#13249](https://github.com/aws-amplify/amplify-js/issues/13249)) ([f37faeb](https://github.com/aws-amplify/amplify-js/commit/f37faebacddeed66ce5bc1d7f78b8d1d46aecb17))

## [6.0.28](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@6.0.27...aws-amplify@6.0.28) (2024-04-09)

**Note:** Version bump only for package aws-amplify

## 6.0.27 (2024-04-02)

**Note:** Version bump only for package aws-amplify

## 6.0.26 (2024-04-01)

**Note:** Version bump only for package aws-amplify

## 6.0.25 (2024-03-30)

**Note:** Version bump only for package aws-amplify

## 6.0.24 (2024-03-29)

**Note:** Version bump only for package aws-amplify

## 6.0.23 (2024-03-25)

**Note:** Version bump only for package aws-amplify

## 6.0.22 (2024-03-25)

**Note:** Version bump only for package aws-amplify

## 6.0.21 (2024-03-19)

**Note:** Version bump only for package aws-amplify

## 6.0.20 (2024-03-11)

**Note:** Version bump only for package aws-amplify

## 6.0.19 (2024-03-05)

**Note:** Version bump only for package aws-amplify

## 6.0.18 (2024-02-27)

**Note:** Version bump only for package aws-amplify

## 6.0.17 (2024-02-19)

### Reverts

- Revert "chore(release): Publish" (#13027) ([f6f4f42](https://github.com/aws-amplify/amplify-js/commit/f6f4f42befa04ed3c1502fa0adf17c6700abfddf)), closes [#13027](https://github.com/aws-amplify/amplify-js/issues/13027)

## 6.0.16 (2024-02-09)

**Note:** Version bump only for package aws-amplify

## 6.0.15 (2024-02-06)

**Note:** Version bump only for package aws-amplify

## 6.0.14 (2024-02-01)

**Note:** Version bump only for package aws-amplify

## 6.0.13 (2024-01-22)

**Note:** Version bump only for package aws-amplify

## 6.0.12 (2024-01-12)

**Note:** Version bump only for package aws-amplify

## 6.0.11 (2024-01-10)

**Note:** Version bump only for package aws-amplify

## 6.0.10 (2024-01-04)

**Note:** Version bump only for package aws-amplify

## 6.0.9 (2023-12-22)

**Note:** Version bump only for package aws-amplify

## 6.0.8 (2023-12-18)

**Note:** Version bump only for package aws-amplify

## 6.0.7 (2023-12-12)

**Note:** Version bump only for package aws-amplify

## 6.0.6 (2023-12-05)

**Note:** Version bump only for package aws-amplify

## 6.0.5 (2023-11-22)

**Note:** Version bump only for package aws-amplify

## 6.0.4 (2023-11-20)

**Note:** Version bump only for package aws-amplify

## 6.0.3 (2023-11-16)

**Note:** Version bump only for package aws-amplify

## 6.0.2 (2023-11-13)

**Note:** Version bump only for package aws-amplify

## 5.3.10 (2023-08-23)

**Note:** Version bump only for package aws-amplify

## 5.3.9 (2023-08-22)

**Note:** Version bump only for package aws-amplify

## 5.3.8 (2023-08-17)

**Note:** Version bump only for package aws-amplify

## 5.3.7 (2023-08-10)

**Note:** Version bump only for package aws-amplify

## [5.3.6](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@5.3.5...aws-amplify@5.3.6) (2023-07-31)

**Note:** Version bump only for package aws-amplify

## [5.3.5](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@5.3.4...aws-amplify@5.3.5) (2023-07-20)

**Note:** Version bump only for package aws-amplify

## [5.3.4](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@5.3.3...aws-amplify@5.3.4) (2023-07-13)

**Note:** Version bump only for package aws-amplify

## [5.3.3](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@5.3.2...aws-amplify@5.3.3) (2023-06-28)

**Note:** Version bump only for package aws-amplify

## [5.3.2](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@5.3.1...aws-amplify@5.3.2) (2023-06-27)

**Note:** Version bump only for package aws-amplify

## [5.3.1](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@5.3.0...aws-amplify@5.3.1) (2023-06-21)

**Note:** Version bump only for package aws-amplify

# [5.3.0](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@5.2.7...aws-amplify@5.3.0) (2023-06-20)

### Features

- user agent enhancements - cross-category api>api-graphql>pubsub ([#11368](https://github.com/aws-amplify/amplify-js/issues/11368)) ([a88dda2](https://github.com/aws-amplify/amplify-js/commit/a88dda202919aa1d4dc2af48f33c3533d8626261))

## [5.2.7](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@5.2.6...aws-amplify@5.2.7) (2023-06-15)

**Note:** Version bump only for package aws-amplify

## [5.2.6](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@5.2.5...aws-amplify@5.2.6) (2023-06-14)

**Note:** Version bump only for package aws-amplify

## [5.2.5](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@5.2.4...aws-amplify@5.2.5) (2023-06-05)

**Note:** Version bump only for package aws-amplify

## [5.2.4](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@5.2.3...aws-amplify@5.2.4) (2023-05-27)

**Note:** Version bump only for package aws-amplify

## [5.2.3](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@5.2.2...aws-amplify@5.2.3) (2023-05-25)

**Note:** Version bump only for package aws-amplify

## [5.2.2](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@5.2.1...aws-amplify@5.2.2) (2023-05-18)

**Note:** Version bump only for package aws-amplify

## [5.2.1](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@5.2.0...aws-amplify@5.2.1) (2023-05-12)

**Note:** Version bump only for package aws-amplify

# [5.2.0](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@5.1.4...aws-amplify@5.2.0) (2023-05-04)

### Features

- **aws-amplify:** Bump the aws-amplify minor version ([#11327](https://github.com/aws-amplify/amplify-js/issues/11327)) ([d53501e](https://github.com/aws-amplify/amplify-js/commit/d53501ec542258611546d030e24e7d29854b103a))

## [5.1.4](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@5.1.3...aws-amplify@5.1.4) (2023-04-27)

**Note:** Version bump only for package aws-amplify

## [5.1.3](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@5.1.2...aws-amplify@5.1.3) (2023-04-20)

**Note:** Version bump only for package aws-amplify

## [5.1.2](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@5.1.1...aws-amplify@5.1.2) (2023-04-18)

**Note:** Version bump only for package aws-amplify

## [5.1.1](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@5.1.0...aws-amplify@5.1.1) (2023-04-13)

**Note:** Version bump only for package aws-amplify

# [5.1.0](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@5.0.25...aws-amplify@5.1.0) (2023-04-12)

### Features

- **aws-amplify:** Commit for bumping minor version of aws-amplify ([#11222](https://github.com/aws-amplify/amplify-js/issues/11222)) ([4c955d4](https://github.com/aws-amplify/amplify-js/commit/4c955d44a52d04044ca7b98f0507517bd40b96d2))

## [5.0.25](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@5.0.24...aws-amplify@5.0.25) (2023-04-06)

**Note:** Version bump only for package aws-amplify

## [5.0.24](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@5.0.23...aws-amplify@5.0.24) (2023-04-04)

**Note:** Version bump only for package aws-amplify

## [5.0.23](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@5.0.22...aws-amplify@5.0.23) (2023-03-30)

**Note:** Version bump only for package aws-amplify

## [5.0.22](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@5.0.21...aws-amplify@5.0.22) (2023-03-23)

**Note:** Version bump only for package aws-amplify

## [5.0.21](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@5.0.20...aws-amplify@5.0.21) (2023-03-21)

**Note:** Version bump only for package aws-amplify

## [5.0.20](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@5.0.19...aws-amplify@5.0.20) (2023-03-16)

**Note:** Version bump only for package aws-amplify

## [5.0.19](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@5.0.18...aws-amplify@5.0.19) (2023-03-13)

### Bug Fixes

- Run ts coverage check with test ([#11047](https://github.com/aws-amplify/amplify-js/issues/11047)) ([430bedf](https://github.com/aws-amplify/amplify-js/commit/430bedfd0d0618bd0093b488233521356feef787))

## [5.0.18](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@5.0.17...aws-amplify@5.0.18) (2023-03-08)

**Note:** Version bump only for package aws-amplify

## [5.0.17](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@5.0.16...aws-amplify@5.0.17) (2023-03-06)

**Note:** Version bump only for package aws-amplify

## [5.0.16](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@5.0.15...aws-amplify@5.0.16) (2023-02-24)

**Note:** Version bump only for package aws-amplify

## [5.0.15](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@5.0.14...aws-amplify@5.0.15) (2023-02-16)

**Note:** Version bump only for package aws-amplify

## [5.0.14](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@5.0.13...aws-amplify@5.0.14) (2023-02-09)

**Note:** Version bump only for package aws-amplify

## [5.0.13](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@5.0.12...aws-amplify@5.0.13) (2023-02-08)

**Note:** Version bump only for package aws-amplify

## [5.0.12](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@5.0.11...aws-amplify@5.0.12) (2023-01-30)

**Note:** Version bump only for package aws-amplify

## [5.0.11](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@5.0.10...aws-amplify@5.0.11) (2023-01-19)

**Note:** Version bump only for package aws-amplify

## [5.0.10](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@5.0.9...aws-amplify@5.0.10) (2023-01-13)

**Note:** Version bump only for package aws-amplify

## [5.0.9](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@5.0.8...aws-amplify@5.0.9) (2023-01-10)

**Note:** Version bump only for package aws-amplify

## [5.0.8](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@5.0.7...aws-amplify@5.0.8) (2022-12-27)

**Note:** Version bump only for package aws-amplify

## [5.0.7](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@5.0.6...aws-amplify@5.0.7) (2022-12-16)

**Note:** Version bump only for package aws-amplify

## [5.0.6](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@5.0.5...aws-amplify@5.0.6) (2022-12-15)

**Note:** Version bump only for package aws-amplify

## [5.0.5](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@5.0.4...aws-amplify@5.0.5) (2022-12-06)

**Note:** Version bump only for package aws-amplify

## [5.0.4](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@5.0.3...aws-amplify@5.0.4) (2022-11-23)

**Note:** Version bump only for package aws-amplify

## [5.0.3](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@5.0.2...aws-amplify@5.0.3) (2022-11-19)

**Note:** Version bump only for package aws-amplify

## [5.0.2](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@5.0.1...aws-amplify@5.0.2) (2022-11-16)

**Note:** Version bump only for package aws-amplify

## [5.0.1](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@5.0.0...aws-amplify@5.0.1) (2022-11-11)

**Note:** Version bump only for package aws-amplify

# [5.0.0](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@4.3.43...aws-amplify@5.0.0) (2022-11-09)

### Bug Fixes

- **aws-amplify:** Fix remove side effect ([#10611](https://github.com/aws-amplify/amplify-js/issues/10611)) ([f8162de](https://github.com/aws-amplify/amplify-js/commit/f8162de66e40f523e4481ce5bfcd3ca7ba80cc09))
- Re-add notifications to aws-amplify deps ([#10541](https://github.com/aws-amplify/amplify-js/issues/10541)) ([488118e](https://github.com/aws-amplify/amplify-js/commit/488118e281573783dfa627ead1c879da8f2cda68))
- Standardize `cache` named export to preserve interoperability with RN ([#10546](https://github.com/aws-amplify/amplify-js/issues/10546)) ([20b096b](https://github.com/aws-amplify/amplify-js/commit/20b096b1a34e6a102d08dabcedb38772f3a6caf7))

### Features

- Setup tslib & importHelpers to improve bundle size ([#10435](https://github.com/aws-amplify/amplify-js/pull/10435))
- Remove legacy UI packages ([#10433](https://github.com/aws-amplify/amplify-js/pull/10433))
- Remove miscellaneous deprecated exports & prototypes ([#10528](https://github.com/aws-amplify/amplify-js/pull/10528))
- Remove (most) default exports ([10461](https://github.com/aws-amplify/amplify-js/pull/10461))
- Remove deprecated UI package dependency ([#10604](https://github.com/aws-amplify/amplify-js/pull/10604))
- add a typescript coverage report mechanism ([#10551](https://github.com/aws-amplify/amplify-js/issues/10551)) ([8e8df55](https://github.com/aws-amplify/amplify-js/commit/8e8df55b449f8bae2fe962fe282613d1b818cc5a)), closes [#10379](https://github.com/aws-amplify/amplify-js/issues/10379)

## [4.3.42](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@4.3.41...aws-amplify@4.3.42) (2022-10-27)

**Note:** Version bump only for package aws-amplify

## [4.3.41](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@4.3.40...aws-amplify@4.3.41) (2022-10-26)

**Note:** Version bump only for package aws-amplify

## [4.3.40](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@4.3.39...aws-amplify@4.3.40) (2022-10-25)

**Note:** Version bump only for package aws-amplify

## [4.3.39](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@4.3.38...aws-amplify@4.3.39) (2022-10-14)

**Note:** Version bump only for package aws-amplify

## [4.3.38](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@4.3.37...aws-amplify@4.3.38) (2022-10-14)

**Note:** Version bump only for package aws-amplify

## [4.3.37](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@4.3.35...aws-amplify@4.3.37) (2022-09-30)

### Bug Fixes

- **cache:** use named import when exporting from aws-amplify ([#10305](https://github.com/aws-amplify/amplify-js/issues/10305)) ([1ad20b2](https://github.com/aws-amplify/amplify-js/commit/1ad20b2bcade74f197705b744d8af9bb5ab3ced4))

## [4.3.36](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@4.3.35...aws-amplify@4.3.36) (2022-09-20)

### Bug Fixes

- **cache:** use named import when exporting from aws-amplify ([#10305](https://github.com/aws-amplify/amplify-js/issues/10305)) ([019cf89](https://github.com/aws-amplify/amplify-js/commit/019cf890c5d10181c593db55e89ea9199a720c29))

## [4.3.35](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@4.3.34...aws-amplify@4.3.35) (2022-09-08)

**Note:** Version bump only for package aws-amplify

## [4.3.34](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@4.3.33...aws-amplify@4.3.34) (2022-09-01)

**Note:** Version bump only for package aws-amplify

## [4.3.33](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@4.3.32...aws-amplify@4.3.33) (2022-08-23)

**Note:** Version bump only for package aws-amplify

## [4.3.32](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@4.3.31...aws-amplify@4.3.32) (2022-08-18)

**Note:** Version bump only for package aws-amplify

## [4.3.31](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@4.3.30...aws-amplify@4.3.31) (2022-08-16)

**Note:** Version bump only for package aws-amplify

## [4.3.30](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@4.3.29...aws-amplify@4.3.30) (2022-08-01)

**Note:** Version bump only for package aws-amplify

## [4.3.29](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@4.3.28...aws-amplify@4.3.29) (2022-07-28)

**Note:** Version bump only for package aws-amplify

## [4.3.28](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@4.3.27...aws-amplify@4.3.28) (2022-07-21)

### Bug Fixes

- preserve ssr context when using DataStore ([#10088](https://github.com/aws-amplify/amplify-js/issues/10088)) ([a10d920](https://github.com/aws-amplify/amplify-js/commit/a10d920f7fb6199539fb8d9cec2cb4426dbfd47b))

## [4.3.27](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@4.3.26...aws-amplify@4.3.27) (2022-07-07)

**Note:** Version bump only for package aws-amplify

## [4.3.26](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@4.3.25...aws-amplify@4.3.26) (2022-06-18)

**Note:** Version bump only for package aws-amplify

## [4.3.25](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@4.3.24...aws-amplify@4.3.25) (2022-06-15)

**Note:** Version bump only for package aws-amplify

## [4.3.24](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@4.3.23...aws-amplify@4.3.24) (2022-05-24)

**Note:** Version bump only for package aws-amplify

## [4.3.23](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@4.3.22...aws-amplify@4.3.23) (2022-05-23)

**Note:** Version bump only for package aws-amplify

## [4.3.22](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@4.3.21...aws-amplify@4.3.22) (2022-05-12)

**Note:** Version bump only for package aws-amplify

## [4.3.21](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@4.3.20...aws-amplify@4.3.21) (2022-05-03)

**Note:** Version bump only for package aws-amplify

## [4.3.20](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@4.3.19...aws-amplify@4.3.20) (2022-04-14)

**Note:** Version bump only for package aws-amplify

## [4.3.19](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@4.3.18...aws-amplify@4.3.19) (2022-04-04)

**Note:** Version bump only for package aws-amplify

## [4.3.18](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@4.3.17...aws-amplify@4.3.18) (2022-03-28)

**Note:** Version bump only for package aws-amplify

## [4.3.17](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@4.3.16...aws-amplify@4.3.17) (2022-03-22)

**Note:** Version bump only for package aws-amplify

## [4.3.16](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@4.3.15...aws-amplify@4.3.16) (2022-03-10)

**Note:** Version bump only for package aws-amplify

## [4.3.15](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@4.3.14...aws-amplify@4.3.15) (2022-02-28)

**Note:** Version bump only for package aws-amplify

## [4.3.14](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@4.3.13...aws-amplify@4.3.14) (2022-02-03)

**Note:** Version bump only for package aws-amplify

## [4.3.13](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@4.3.12...aws-amplify@4.3.13) (2022-01-27)

**Note:** Version bump only for package aws-amplify

## [4.3.12](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@4.3.11...aws-amplify@4.3.12) (2022-01-07)

**Note:** Version bump only for package aws-amplify

## [4.3.11](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@4.3.10...aws-amplify@4.3.11) (2021-12-16)

**Note:** Version bump only for package aws-amplify

## [4.3.10](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@4.3.9...aws-amplify@4.3.10) (2021-12-03)

**Note:** Version bump only for package aws-amplify

## [4.3.9](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@4.3.8...aws-amplify@4.3.9) (2021-12-02)

**Note:** Version bump only for package aws-amplify

## [4.3.8](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@4.3.7...aws-amplify@4.3.8) (2021-11-18)

**Note:** Version bump only for package aws-amplify

## [4.3.7](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@4.3.6...aws-amplify@4.3.7) (2021-11-16)

**Note:** Version bump only for package aws-amplify

## [4.3.6](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@4.3.5...aws-amplify@4.3.6) (2021-11-12)

**Note:** Version bump only for package aws-amplify

## [4.3.5](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@4.3.4...aws-amplify@4.3.5) (2021-11-09)

**Note:** Version bump only for package aws-amplify

## [4.3.4](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@4.3.3...aws-amplify@4.3.4) (2021-10-28)

**Note:** Version bump only for package aws-amplify

## [4.3.3](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@4.3.2...aws-amplify@4.3.3) (2021-10-21)

**Note:** Version bump only for package aws-amplify

## [4.3.2](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@4.3.1...aws-amplify@4.3.2) (2021-10-07)

**Note:** Version bump only for package aws-amplify

## [4.3.1](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@4.3.0...aws-amplify@4.3.1) (2021-09-30)

**Note:** Version bump only for package aws-amplify

# [4.3.0](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@4.2.11...aws-amplify@4.3.0) (2021-09-24)

### Features

- **aws-amplify:** pull `Geo` through the main `aws-amplify` package ([#8669](https://github.com/aws-amplify/amplify-js/issues/8669)) ([8d72d8a](https://github.com/aws-amplify/amplify-js/commit/8d72d8aa63080d6307af5f4500c3e07194bfd4fb))

## [4.2.11](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@4.2.10...aws-amplify@4.2.11) (2021-09-22)

### Bug Fixes

- **aws-amplify:** export AnalyticsProvider ([#8936](https://github.com/aws-amplify/amplify-js/issues/8936)) ([41664c3](https://github.com/aws-amplify/amplify-js/commit/41664c36d7cd7249ddcdf421490d6501c4248f3c))

## [4.2.10](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@4.2.9...aws-amplify@4.2.10) (2021-09-17)

**Note:** Version bump only for package aws-amplify

## [4.2.9](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@4.2.8...aws-amplify@4.2.9) (2021-09-09)

**Note:** Version bump only for package aws-amplify

## [4.2.8](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@4.2.7...aws-amplify@4.2.8) (2021-09-07)

**Note:** Version bump only for package aws-amplify

## [4.2.7](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@4.2.6...aws-amplify@4.2.7) (2021-09-04)

**Note:** Version bump only for package aws-amplify

## [4.2.6](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@4.2.5...aws-amplify@4.2.6) (2021-09-02)

**Note:** Version bump only for package aws-amplify

## [4.2.5](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@4.2.4...aws-amplify@4.2.5) (2021-08-26)

**Note:** Version bump only for package aws-amplify

## [4.2.4](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@4.2.3...aws-amplify@4.2.4) (2021-08-19)

**Note:** Version bump only for package aws-amplify

## [4.2.3](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@4.2.2...aws-amplify@4.2.3) (2021-08-12)

**Note:** Version bump only for package aws-amplify

## [4.2.2](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@4.2.1...aws-amplify@4.2.2) (2021-07-28)

**Note:** Version bump only for package aws-amplify

## [4.2.1](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@4.2.0...aws-amplify@4.2.1) (2021-07-22)

**Note:** Version bump only for package aws-amplify

# [4.2.0](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@4.1.3...aws-amplify@4.2.0) (2021-07-16)

### Features

- core/cloudwatch-logging ([#8588](https://github.com/aws-amplify/amplify-js/issues/8588)) ([6f28c7e](https://github.com/aws-amplify/amplify-js/commit/6f28c7e94ae8d41b37490292ff3547505100c6b2))

## [4.1.3](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@4.1.2...aws-amplify@4.1.3) (2021-07-08)

**Note:** Version bump only for package aws-amplify

## [4.1.2](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@4.1.1...aws-amplify@4.1.2) (2021-06-24)

**Note:** Version bump only for package aws-amplify

## [4.1.1](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@4.1.0...aws-amplify@4.1.1) (2021-06-18)

**Note:** Version bump only for package aws-amplify

# [4.1.0](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@4.0.3...aws-amplify@4.1.0) (2021-06-10)

### Features

- moved CloudLogger logic to ConsoleLogger ([93db90d](https://github.com/aws-amplify/amplify-js/commit/93db90d041c7ca697e5993003a4fb105a3821cbe))

## [4.0.3](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@4.0.1...aws-amplify@4.0.3) (2021-05-26)

**Note:** Version bump only for package aws-amplify

## [4.0.1](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@3.4.0...aws-amplify@4.0.1) (2021-05-14)

**Note:** Version bump only for package aws-amplify

## [3.4.1](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@3.4.0...aws-amplify@3.4.1) (2021-05-11)

**Note:** Version bump only for package aws-amplify

# [3.4.0](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@3.3.27...aws-amplify@3.4.0) (2021-05-06)

### Features

- **@aws-amplify/datastore:** DataStore - Multi-Auth ([#8008](https://github.com/aws-amplify/amplify-js/issues/8008)) ([dedd564](https://github.com/aws-amplify/amplify-js/commit/dedd5641dfcfce209433088fe9570874cd810997))

## [3.3.27](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@3.3.26...aws-amplify@3.3.27) (2021-04-15)

**Note:** Version bump only for package aws-amplify

## [3.3.26](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@3.3.25...aws-amplify@3.3.26) (2021-03-25)

**Note:** Version bump only for package aws-amplify

## [3.3.25](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@3.3.24...aws-amplify@3.3.25) (2021-03-18)

**Note:** Version bump only for package aws-amplify

## [3.3.24](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@3.3.23...aws-amplify@3.3.24) (2021-03-12)

**Note:** Version bump only for package aws-amplify

## [3.3.23](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@3.3.22...aws-amplify@3.3.23) (2021-03-08)

**Note:** Version bump only for package aws-amplify

## [3.3.22](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@3.3.21...aws-amplify@3.3.22) (2021-03-03)

**Note:** Version bump only for package aws-amplify

## [3.3.21](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@3.3.20...aws-amplify@3.3.21) (2021-02-25)

**Note:** Version bump only for package aws-amplify

## [3.3.20](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@3.3.19...aws-amplify@3.3.20) (2021-02-18)

**Note:** Version bump only for package aws-amplify

## [3.3.19](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@3.3.18...aws-amplify@3.3.19) (2021-02-15)

**Note:** Version bump only for package aws-amplify

## [3.3.18](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@3.3.17...aws-amplify@3.3.18) (2021-02-09)

**Note:** Version bump only for package aws-amplify

## [3.3.17](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@3.3.16...aws-amplify@3.3.17) (2021-02-03)

**Note:** Version bump only for package aws-amplify

## [3.3.16](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@3.3.15...aws-amplify@3.3.16) (2021-02-01)

**Note:** Version bump only for package aws-amplify

## [3.3.15](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@3.3.14...aws-amplify@3.3.15) (2021-01-29)

**Note:** Version bump only for package aws-amplify

## [3.3.14](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@3.3.13...aws-amplify@3.3.14) (2021-01-07)

**Note:** Version bump only for package aws-amplify

## [3.3.13](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@3.3.12...aws-amplify@3.3.13) (2020-12-17)

**Note:** Version bump only for package aws-amplify

## [3.3.12](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@3.3.11...aws-amplify@3.3.12) (2020-12-10)

**Note:** Version bump only for package aws-amplify

## [3.3.11](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@3.3.10...aws-amplify@3.3.11) (2020-11-30)

**Note:** Version bump only for package aws-amplify

## [3.3.10](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@3.3.9...aws-amplify@3.3.10) (2020-11-23)

**Note:** Version bump only for package aws-amplify

## [3.3.9](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@3.3.8...aws-amplify@3.3.9) (2020-11-20)

**Note:** Version bump only for package aws-amplify

## [3.3.8](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@3.3.7...aws-amplify@3.3.8) (2020-11-13)

### Bug Fixes

- **@aws-amplify/datastore:** export SortDirection and syncExpression from aws-amplify ([#7104](https://github.com/aws-amplify/amplify-js/issues/7104)) ([8b3183f](https://github.com/aws-amplify/amplify-js/commit/8b3183f4d2ec7289044e2b6700e3ff4df3f98ce4))

## [3.3.7](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@3.3.6...aws-amplify@3.3.7) (2020-11-03)

**Note:** Version bump only for package aws-amplify

## [3.3.6](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@3.3.5...aws-amplify@3.3.6) (2020-10-31)

**Note:** Version bump only for package aws-amplify

## [3.3.5](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@3.3.4...aws-amplify@3.3.5) (2020-10-29)

**Note:** Version bump only for package aws-amplify

## [3.3.4](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@3.3.3...aws-amplify@3.3.4) (2020-10-15)

**Note:** Version bump only for package aws-amplify

## [3.3.3](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@3.3.2...aws-amplify@3.3.3) (2020-10-01)

**Note:** Version bump only for package aws-amplify

## [3.3.2](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@3.3.1...aws-amplify@3.3.2) (2020-09-25)

**Note:** Version bump only for package aws-amplify

## [3.3.1](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@3.3.0...aws-amplify@3.3.1) (2020-09-16)

**Note:** Version bump only for package aws-amplify

# [3.3.0](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@3.2.0...aws-amplify@3.3.0) (2020-09-15)

### Features

- **@aws-amplify/datastore:** add query sorting ([#6785](https://github.com/aws-amplify/amplify-js/issues/6785)) ([d9c2f5e](https://github.com/aws-amplify/amplify-js/commit/d9c2f5efbd5ad5dd97e441d7f453f8358f615199))

# [3.2.0](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@3.1.1...aws-amplify@3.2.0) (2020-09-10)

### Features

- **@aws-amplify/datastore:** Add SSR support for DataStore ([#6726](https://github.com/aws-amplify/amplify-js/issues/6726)) ([e56aba6](https://github.com/aws-amplify/amplify-js/commit/e56aba642acc7eb3482f0e69454a530409d1b3ac))

## [3.1.1](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@3.1.0...aws-amplify@3.1.1) (2020-09-03)

**Note:** Version bump only for package aws-amplify

# [3.1.0](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@3.0.25...aws-amplify@3.1.0) (2020-09-03)

### Bug Fixes

- **@aws-amplify/datastore:** DataStore regression with AsyncStorage ([#6712](https://github.com/aws-amplify/amplify-js/issues/6712)) ([7059556](https://github.com/aws-amplify/amplify-js/commit/7059556f693b4a52143ecaa9934a14f7195caee8))

### Features

- **SSR:** withSSRContext ([#6146](https://github.com/aws-amplify/amplify-js/issues/6146)) ([1cb1afd](https://github.com/aws-amplify/amplify-js/commit/1cb1afd1e56135908dceb2ef6403f0b3e78067fe))

## [3.0.25](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@3.0.24...aws-amplify@3.0.25) (2020-09-01)

**Note:** Version bump only for package aws-amplify

## [3.0.24](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@3.0.23...aws-amplify@3.0.24) (2020-08-19)

**Note:** Version bump only for package aws-amplify

## [3.0.23](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@3.0.22...aws-amplify@3.0.23) (2020-08-06)

**Note:** Version bump only for package aws-amplify

## [3.0.22](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@3.0.21...aws-amplify@3.0.22) (2020-07-27)

**Note:** Version bump only for package aws-amplify

## [3.0.21](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@3.0.20...aws-amplify@3.0.21) (2020-07-22)

**Note:** Version bump only for package aws-amplify

## [3.0.20](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@3.0.19...aws-amplify@3.0.20) (2020-07-09)

**Note:** Version bump only for package aws-amplify

## [3.0.19](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@3.0.18...aws-amplify@3.0.19) (2020-07-07)

**Note:** Version bump only for package aws-amplify

## [3.0.18](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@3.0.17...aws-amplify@3.0.18) (2020-06-18)

**Note:** Version bump only for package aws-amplify

## [3.0.17](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@3.0.16...aws-amplify@3.0.17) (2020-06-09)

**Note:** Version bump only for package aws-amplify

## [3.0.16](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@3.0.15...aws-amplify@3.0.16) (2020-06-04)

**Note:** Version bump only for package aws-amplify

## [3.0.15](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@3.0.14...aws-amplify@3.0.15) (2020-06-03)

**Note:** Version bump only for package aws-amplify

## [3.0.14](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@3.0.13...aws-amplify@3.0.14) (2020-06-02)

**Note:** Version bump only for package aws-amplify

## [3.0.13](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@3.0.12...aws-amplify@3.0.13) (2020-05-26)

**Note:** Version bump only for package aws-amplify

## [3.0.12](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@3.0.11...aws-amplify@3.0.12) (2020-05-22)

**Note:** Version bump only for package aws-amplify

## [3.0.11](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@3.0.10...aws-amplify@3.0.11) (2020-05-14)

**Note:** Version bump only for package aws-amplify

## [3.0.10](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@3.0.9...aws-amplify@3.0.10) (2020-04-30)

**Note:** Version bump only for package aws-amplify

## [3.0.9](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@3.0.8...aws-amplify@3.0.9) (2020-04-24)

### Bug Fixes

- **aws-amplify:** add DataStore export ([#5421](https://github.com/aws-amplify/amplify-js/issues/5421)) ([7cab470](https://github.com/aws-amplify/amplify-js/commit/7cab47085520534327f30b531d3fb0400cc07dac))

## [3.0.8](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@3.0.7...aws-amplify@3.0.8) (2020-04-14)

**Note:** Version bump only for package aws-amplify

## [3.0.7](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@3.0.6...aws-amplify@3.0.7) (2020-04-08)

**Note:** Version bump only for package aws-amplify

## [3.0.6](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@3.0.5...aws-amplify@3.0.6) (2020-04-07)

**Note:** Version bump only for package aws-amplify

## [3.0.5](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@3.0.4...aws-amplify@3.0.5) (2020-04-03)

**Note:** Version bump only for package aws-amplify

## [3.0.4](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@3.0.3...aws-amplify@3.0.4) (2020-04-02)

**Note:** Version bump only for package aws-amplify

## [3.0.3](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@3.0.2...aws-amplify@3.0.3) (2020-04-01)

**Note:** Version bump only for package aws-amplify

## [3.0.2](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@3.0.1...aws-amplify@3.0.2) (2020-04-01)

**Note:** Version bump only for package aws-amplify

## [3.0.1](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@2.3.0...aws-amplify@3.0.1) (2020-03-31)

### Reverts

- Revert "Publish" ([1319d31](https://github.com/aws-amplify/amplify-js/commit/1319d319b69717e76660fbfa6f1a845195c6d635))

# [2.3.0](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@2.2.7...aws-amplify@2.3.0) (2020-03-30)

### Features

- **@aws-amplify/datastore:** Make DataStore available in aws-amplify… ([#5202](https://github.com/aws-amplify/amplify-js/issues/5202)) ([c9c020d](https://github.com/aws-amplify/amplify-js/commit/c9c020d6d13c5678ce15c738f7eaebec39e2b48a))

## [2.2.7](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@2.2.6...aws-amplify@2.2.7) (2020-03-25)

**Note:** Version bump only for package aws-amplify

## [2.2.6](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@2.2.5...aws-amplify@2.2.6) (2020-02-28)

**Note:** Version bump only for package aws-amplify

## [2.2.5](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@2.2.4...aws-amplify@2.2.5) (2020-02-14)

**Note:** Version bump only for package aws-amplify

## [2.2.4](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@2.2.2...aws-amplify@2.2.4) (2020-02-07)

### Bug Fixes

- **cache:** export correct module for RN ([#4786](https://github.com/aws-amplify/amplify-js/issues/4786)) ([a15730c](https://github.com/aws-amplify/amplify-js/commit/a15730cc50692d9d31a0f586c3544b3dcdbea659))

## [2.2.2](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@2.2.1...aws-amplify@2.2.2) (2020-01-10)

### Bug Fixes

- **aws-amplify:** delete unused AmazonAIPredictionsProvider import ([#4629](https://github.com/aws-amplify/amplify-js/issues/4629)) ([8781ce4](https://github.com/aws-amplify/amplify-js/commit/8781ce4b5139a9b55f39f59bb31e204bdbb2c8bc))
- [#4311](https://github.com/aws-amplify/amplify-js/issues/4311) Update main entry field to point to CJS builds instead of webpack bundles ([#4678](https://github.com/aws-amplify/amplify-js/issues/4678)) ([54fbdf4](https://github.com/aws-amplify/amplify-js/commit/54fbdf4b1393567735fb7b5f4144db273f1a5f6a))

## [2.2.1](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@2.2.0...aws-amplify@2.2.1) (2019-12-18)

**Note:** Version bump only for package aws-amplify

# [2.2.0](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@2.1.0...aws-amplify@2.2.0) (2019-12-03)

### Features

- **analytics:** Add analytics provider for AWS Firehose ([#2823](https://github.com/aws-amplify/amplify-js/issues/2823)) ([29103ae](https://github.com/aws-amplify/amplify-js/commit/29103ae0b2d76dba66e3dc856d77c4c2ffb0e687))

# [2.1.0](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@1.2.4...aws-amplify@2.1.0) (2019-11-15)

### Features

- enable watch mode for builds ([#4358](https://github.com/aws-amplify/amplify-js/issues/4358)) ([055e530](https://github.com/aws-amplify/amplify-js/commit/055e5308efc308ae6beee78f8963bb2f812e1f85))

## [1.2.4](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@1.2.3...aws-amplify@1.2.4) (2019-10-29)

**Note:** Version bump only for package aws-amplify

## [1.2.3](https://github.com/aws-amplify/amplify-js/compare/aws-amplify@1.2.2...aws-amplify@1.2.3) (2019-10-23)

**Note:** Version bump only for package aws-amplify

## [1.2.2](https://github.com/aws/aws-amplify/compare/aws-amplify@1.2.0...aws-amplify@1.2.2) (2019-10-10)

**Note:** Version bump only for package aws-amplify

# [1.2.0](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.40...aws-amplify@1.2.0) (2019-10-10)

### Features

- Added Prettier formatting ([4dfd9aa](https://github.com/aws/aws-amplify/commit/4dfd9aa9ab900307c9d17c68448a6ca4aa08fd5a))

## [1.1.40](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.38...aws-amplify@1.1.40) (2019-09-13)

**Note:** Version bump only for package aws-amplify

## [1.1.38](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.37...aws-amplify@1.1.38) (2019-09-05)

**Note:** Version bump only for package aws-amplify

## [1.1.37](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.36...aws-amplify@1.1.37) (2019-09-04)

**Note:** Version bump only for package aws-amplify

## [1.1.36](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.35...aws-amplify@1.1.36) (2019-08-05)

**Note:** Version bump only for package aws-amplify

## [1.1.35](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.34...aws-amplify@1.1.35) (2019-08-01)

**Note:** Version bump only for package aws-amplify

## [1.1.34](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.33...aws-amplify@1.1.34) (2019-07-31)

**Note:** Version bump only for package aws-amplify

## [1.1.33](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.32...aws-amplify@1.1.33) (2019-07-30)

**Note:** Version bump only for package aws-amplify

## [1.1.32](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.30...aws-amplify@1.1.32) (2019-07-18)

**Note:** Version bump only for package aws-amplify

<a name="1.1.31-unstable.5"></a>

## [1.1.31-unstable.5](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.31-unstable.4...aws-amplify@1.1.31-unstable.5) (2019-07-12)

**Note:** Version bump only for package aws-amplify

<a name="1.1.31-unstable.4"></a>

## [1.1.31-unstable.4](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.31-unstable.3...aws-amplify@1.1.31-unstable.4) (2019-07-12)

**Note:** Version bump only for package aws-amplify

<a name="1.1.31-unstable.3"></a>

## [1.1.31-unstable.3](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.31-unstable.2...aws-amplify@1.1.31-unstable.3) (2019-07-12)

**Note:** Version bump only for package aws-amplify

<a name="1.1.31-unstable.2"></a>

## [1.1.31-unstable.2](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.31-unstable.0...aws-amplify@1.1.31-unstable.2) (2019-07-12)

**Note:** Version bump only for package aws-amplify

<a name="1.1.31-unstable.0"></a>

## [1.1.31-unstable.0](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.30...aws-amplify@1.1.31-unstable.0) (2019-07-10)

**Note:** Version bump only for package aws-amplify

<a name="1.1.30"></a>

## [1.1.30](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.30-unstable.2...aws-amplify@1.1.30) (2019-07-09)

**Note:** Version bump only for package aws-amplify

<a name="1.1.30-unstable.2"></a>

## [1.1.30-unstable.2](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.30-unstable.1...aws-amplify@1.1.30-unstable.2) (2019-07-09)

**Note:** Version bump only for package aws-amplify

<a name="1.1.30-unstable.1"></a>

## [1.1.30-unstable.1](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.30-unstable.0...aws-amplify@1.1.30-unstable.1) (2019-06-27)

**Note:** Version bump only for package aws-amplify

<a name="1.1.30-unstable.0"></a>

## [1.1.30-unstable.0](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.29...aws-amplify@1.1.30-unstable.0) (2019-06-18)

**Note:** Version bump only for package aws-amplify

<a name="1.1.29"></a>

## [1.1.29](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.29-unstable.6...aws-amplify@1.1.29) (2019-06-17)

**Note:** Version bump only for package aws-amplify

<a name="1.1.29-unstable.6"></a>

## [1.1.29-unstable.6](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.29-unstable.5...aws-amplify@1.1.29-unstable.6) (2019-06-17)

**Note:** Version bump only for package aws-amplify

<a name="1.1.29-unstable.5"></a>

## [1.1.29-unstable.5](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.29-unstable.4...aws-amplify@1.1.29-unstable.5) (2019-06-14)

**Note:** Version bump only for package aws-amplify

<a name="1.1.29-unstable.4"></a>

## [1.1.29-unstable.4](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.29-unstable.3...aws-amplify@1.1.29-unstable.4) (2019-06-13)

**Note:** Version bump only for package aws-amplify

<a name="1.1.29-unstable.3"></a>

## [1.1.29-unstable.3](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.29-unstable.2...aws-amplify@1.1.29-unstable.3) (2019-06-13)

**Note:** Version bump only for package aws-amplify

<a name="1.1.29-unstable.2"></a>

## [1.1.29-unstable.2](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.29-unstable.1...aws-amplify@1.1.29-unstable.2) (2019-06-03)

**Note:** Version bump only for package aws-amplify

<a name="1.1.29-unstable.1"></a>

## [1.1.29-unstable.1](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.28...aws-amplify@1.1.29-unstable.1) (2019-05-24)

### Bug Fixes

- **aws-amplify:** manual version bumps for lerna issue ([9ce5a72](https://github.com/aws/aws-amplify/commit/9ce5a72))

<a name="1.1.28"></a>

## [1.1.28](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.28-unstable.3...aws-amplify@1.1.28) (2019-05-14)

**Note:** Version bump only for package aws-amplify

<a name="1.1.28-unstable.3"></a>

## [1.1.28-unstable.3](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.28-unstable.2...aws-amplify@1.1.28-unstable.3) (2019-05-14)

**Note:** Version bump only for package aws-amplify

<a name="1.1.28-unstable.2"></a>

## [1.1.28-unstable.2](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.28-unstable.1...aws-amplify@1.1.28-unstable.2) (2019-05-13)

**Note:** Version bump only for package aws-amplify

<a name="1.1.28-unstable.1"></a>

## [1.1.28-unstable.1](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.28-unstable.0...aws-amplify@1.1.28-unstable.1) (2019-05-10)

**Note:** Version bump only for package aws-amplify

<a name="1.1.28-unstable.0"></a>

## [1.1.28-unstable.0](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.27...aws-amplify@1.1.28-unstable.0) (2019-05-09)

**Note:** Version bump only for package aws-amplify

<a name="1.1.27"></a>

## [1.1.27](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.27-unstable.12...aws-amplify@1.1.27) (2019-05-06)

**Note:** Version bump only for package aws-amplify

<a name="1.1.27-unstable.12"></a>

## [1.1.27-unstable.12](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.27-unstable.11...aws-amplify@1.1.27-unstable.12) (2019-05-06)

**Note:** Version bump only for package aws-amplify

<a name="1.1.27-unstable.11"></a>

## [1.1.27-unstable.11](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.27-unstable.10...aws-amplify@1.1.27-unstable.11) (2019-05-06)

**Note:** Version bump only for package aws-amplify

<a name="1.1.27-unstable.10"></a>

## [1.1.27-unstable.10](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.27-unstable.9...aws-amplify@1.1.27-unstable.10) (2019-04-26)

**Note:** Version bump only for package aws-amplify

<a name="1.1.27-unstable.9"></a>

## [1.1.27-unstable.9](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.27-unstable.8...aws-amplify@1.1.27-unstable.9) (2019-04-26)

**Note:** Version bump only for package aws-amplify

<a name="1.1.27-unstable.8"></a>

## [1.1.27-unstable.8](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.27-unstable.7...aws-amplify@1.1.27-unstable.8) (2019-04-24)

**Note:** Version bump only for package aws-amplify

<a name="1.1.27-unstable.7"></a>

## [1.1.27-unstable.7](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.27-unstable.6...aws-amplify@1.1.27-unstable.7) (2019-04-24)

**Note:** Version bump only for package aws-amplify

<a name="1.1.27-unstable.6"></a>

## [1.1.27-unstable.6](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.27-unstable.5...aws-amplify@1.1.27-unstable.6) (2019-04-22)

**Note:** Version bump only for package aws-amplify

<a name="1.1.27-unstable.5"></a>

## [1.1.27-unstable.5](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.27-unstable.4...aws-amplify@1.1.27-unstable.5) (2019-04-19)

**Note:** Version bump only for package aws-amplify

<a name="1.1.27-unstable.4"></a>

## [1.1.27-unstable.4](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.27-unstable.3...aws-amplify@1.1.27-unstable.4) (2019-04-17)

**Note:** Version bump only for package aws-amplify

<a name="1.1.27-unstable.3"></a>

## [1.1.27-unstable.3](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.27-unstable.2...aws-amplify@1.1.27-unstable.3) (2019-04-16)

**Note:** Version bump only for package aws-amplify

<a name="1.1.27-unstable.2"></a>

## [1.1.27-unstable.2](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.27-unstable.1...aws-amplify@1.1.27-unstable.2) (2019-04-15)

**Note:** Version bump only for package aws-amplify

<a name="1.1.27-unstable.1"></a>

## [1.1.27-unstable.1](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.27-unstable.0...aws-amplify@1.1.27-unstable.1) (2019-04-12)

**Note:** Version bump only for package aws-amplify

<a name="1.1.27-unstable.0"></a>

## [1.1.27-unstable.0](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.26...aws-amplify@1.1.27-unstable.0) (2019-04-12)

**Note:** Version bump only for package aws-amplify

<a name="1.1.26"></a>

## [1.1.26](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.26-unstable.0...aws-amplify@1.1.26) (2019-04-11)

**Note:** Version bump only for package aws-amplify

<a name="1.1.26-unstable.0"></a>

## [1.1.26-unstable.0](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.25...aws-amplify@1.1.26-unstable.0) (2019-04-10)

**Note:** Version bump only for package aws-amplify

<a name="1.1.25"></a>

## [1.1.25](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.25-unstable.2...aws-amplify@1.1.25) (2019-04-09)

**Note:** Version bump only for package aws-amplify

<a name="1.1.25-unstable.2"></a>

## [1.1.25-unstable.2](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.25-unstable.1...aws-amplify@1.1.25-unstable.2) (2019-04-08)

**Note:** Version bump only for package aws-amplify

<a name="1.1.25-unstable.1"></a>

## [1.1.25-unstable.1](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.25-unstable.0...aws-amplify@1.1.25-unstable.1) (2019-04-07)

**Note:** Version bump only for package aws-amplify

<a name="1.1.25-unstable.0"></a>

## [1.1.25-unstable.0](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.24...aws-amplify@1.1.25-unstable.0) (2019-04-05)

**Note:** Version bump only for package aws-amplify

<a name="1.1.24"></a>

## [1.1.24](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.24-unstable.1...aws-amplify@1.1.24) (2019-04-04)

**Note:** Version bump only for package aws-amplify

<a name="1.1.24-unstable.1"></a>

## [1.1.24-unstable.1](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.24-unstable.0...aws-amplify@1.1.24-unstable.1) (2019-04-04)

**Note:** Version bump only for package aws-amplify

<a name="1.1.24-unstable.0"></a>

## [1.1.24-unstable.0](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.23...aws-amplify@1.1.24-unstable.0) (2019-04-02)

**Note:** Version bump only for package aws-amplify

<a name="1.1.23"></a>

## [1.1.23](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.23-unstable.11...aws-amplify@1.1.23) (2019-03-28)

**Note:** Version bump only for package aws-amplify

<a name="1.1.23-unstable.11"></a>

## [1.1.23-unstable.11](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.23-unstable.10...aws-amplify@1.1.23-unstable.11) (2019-03-28)

**Note:** Version bump only for package aws-amplify

<a name="1.1.23-unstable.10"></a>

## [1.1.23-unstable.10](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.23-unstable.9...aws-amplify@1.1.23-unstable.10) (2019-03-25)

**Note:** Version bump only for package aws-amplify

<a name="1.1.23-unstable.9"></a>

## [1.1.23-unstable.9](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.23-unstable.8...aws-amplify@1.1.23-unstable.9) (2019-03-24)

**Note:** Version bump only for package aws-amplify

<a name="1.1.23-unstable.8"></a>

## [1.1.23-unstable.8](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.23-unstable.7...aws-amplify@1.1.23-unstable.8) (2019-03-22)

**Note:** Version bump only for package aws-amplify

<a name="1.1.23-unstable.7"></a>

## [1.1.23-unstable.7](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.23-unstable.6...aws-amplify@1.1.23-unstable.7) (2019-03-22)

**Note:** Version bump only for package aws-amplify

<a name="1.1.23-unstable.6"></a>

## [1.1.23-unstable.6](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.23-unstable.5...aws-amplify@1.1.23-unstable.6) (2019-03-21)

**Note:** Version bump only for package aws-amplify

<a name="1.1.23-unstable.5"></a>

## [1.1.23-unstable.5](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.23-unstable.4...aws-amplify@1.1.23-unstable.5) (2019-03-20)

**Note:** Version bump only for package aws-amplify

<a name="1.1.23-unstable.4"></a>

## [1.1.23-unstable.4](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.23-unstable.3...aws-amplify@1.1.23-unstable.4) (2019-03-19)

**Note:** Version bump only for package aws-amplify

<a name="1.1.23-unstable.3"></a>

## [1.1.23-unstable.3](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.23-unstable.2...aws-amplify@1.1.23-unstable.3) (2019-03-18)

**Note:** Version bump only for package aws-amplify

<a name="1.1.23-unstable.2"></a>

## [1.1.23-unstable.2](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.23-unstable.1...aws-amplify@1.1.23-unstable.2) (2019-03-08)

**Note:** Version bump only for package aws-amplify

<a name="1.1.23-unstable.1"></a>

## [1.1.23-unstable.1](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.23-unstable.0...aws-amplify@1.1.23-unstable.1) (2019-03-07)

**Note:** Version bump only for package aws-amplify

<a name="1.1.23-unstable.0"></a>

## [1.1.23-unstable.0](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.22...aws-amplify@1.1.23-unstable.0) (2019-03-07)

**Note:** Version bump only for package aws-amplify

<a name="1.1.22"></a>

## [1.1.22](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.22-unstable.3...aws-amplify@1.1.22) (2019-03-06)

**Note:** Version bump only for package aws-amplify

<a name="1.1.22-unstable.3"></a>

## [1.1.22-unstable.3](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.22-unstable.2...aws-amplify@1.1.22-unstable.3) (2019-03-06)

**Note:** Version bump only for package aws-amplify

<a name="1.1.22-unstable.2"></a>

## [1.1.22-unstable.2](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.22-unstable.1...aws-amplify@1.1.22-unstable.2) (2019-03-05)

**Note:** Version bump only for package aws-amplify

<a name="1.1.22-unstable.1"></a>

## [1.1.22-unstable.1](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.22-unstable.0...aws-amplify@1.1.22-unstable.1) (2019-03-04)

**Note:** Version bump only for package aws-amplify

<a name="1.1.22-unstable.0"></a>

## [1.1.22-unstable.0](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.21...aws-amplify@1.1.22-unstable.0) (2019-03-04)

**Note:** Version bump only for package aws-amplify

<a name="1.1.21"></a>

## [1.1.21](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.20...aws-amplify@1.1.21) (2019-03-04)

**Note:** Version bump only for package aws-amplify

<a name="1.1.20"></a>

## [1.1.20](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.20-unstable.15...aws-amplify@1.1.20) (2019-03-04)

**Note:** Version bump only for package aws-amplify

<a name="1.1.20-unstable.15"></a>

## [1.1.20-unstable.15](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.20-unstable.14...aws-amplify@1.1.20-unstable.15) (2019-03-04)

### Features

- **aws-amplify-react-native:** Add withOAuth HOC for Cognito Hosted UI ([#2665](https://github.com/aws/aws-amplify/issues/2665)) ([ac4d232](https://github.com/aws/aws-amplify/commit/ac4d232))

<a name="1.1.20-unstable.14"></a>

## [1.1.20-unstable.14](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.20-unstable.13...aws-amplify@1.1.20-unstable.14) (2019-03-04)

**Note:** Version bump only for package aws-amplify

<a name="1.1.20-unstable.13"></a>

## [1.1.20-unstable.13](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.20-unstable.12...aws-amplify@1.1.20-unstable.13) (2019-03-01)

**Note:** Version bump only for package aws-amplify

<a name="1.1.20-unstable.12"></a>

## [1.1.20-unstable.12](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.20-unstable.11...aws-amplify@1.1.20-unstable.12) (2019-02-28)

**Note:** Version bump only for package aws-amplify

<a name="1.1.20-unstable.11"></a>

## [1.1.20-unstable.11](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.20-unstable.10...aws-amplify@1.1.20-unstable.11) (2019-02-27)

**Note:** Version bump only for package aws-amplify

<a name="1.1.20-unstable.10"></a>

## [1.1.20-unstable.10](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.20-unstable.9...aws-amplify@1.1.20-unstable.10) (2019-02-27)

**Note:** Version bump only for package aws-amplify

<a name="1.1.20-unstable.9"></a>

## [1.1.20-unstable.9](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.20-unstable.8...aws-amplify@1.1.20-unstable.9) (2019-02-27)

**Note:** Version bump only for package aws-amplify

<a name="1.1.20-unstable.8"></a>

## [1.1.20-unstable.8](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.20-unstable.7...aws-amplify@1.1.20-unstable.8) (2019-02-20)

**Note:** Version bump only for package aws-amplify

<a name="1.1.20-unstable.7"></a>

## [1.1.20-unstable.7](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.20-unstable.6...aws-amplify@1.1.20-unstable.7) (2019-02-11)

**Note:** Version bump only for package aws-amplify

<a name="1.1.20-unstable.6"></a>

## [1.1.20-unstable.6](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.20-unstable.5...aws-amplify@1.1.20-unstable.6) (2019-01-22)

**Note:** Version bump only for package aws-amplify

<a name="1.1.20-unstable.5"></a>

## [1.1.20-unstable.5](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.20-unstable.4...aws-amplify@1.1.20-unstable.5) (2019-01-21)

**Note:** Version bump only for package aws-amplify

<a name="1.1.20-unstable.4"></a>

## [1.1.20-unstable.4](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.20-unstable.3...aws-amplify@1.1.20-unstable.4) (2019-01-21)

**Note:** Version bump only for package aws-amplify

<a name="1.1.20-unstable.3"></a>

## [1.1.20-unstable.3](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.20-unstable.2...aws-amplify@1.1.20-unstable.3) (2019-01-18)

**Note:** Version bump only for package aws-amplify

<a name="1.1.20-unstable.2"></a>

## [1.1.20-unstable.2](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.20-unstable.1...aws-amplify@1.1.20-unstable.2) (2019-01-10)

**Note:** Version bump only for package aws-amplify

<a name="1.1.20-unstable.1"></a>

## [1.1.20-unstable.1](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.20-unstable.0...aws-amplify@1.1.20-unstable.1) (2019-01-10)

**Note:** Version bump only for package aws-amplify

<a name="1.1.20-unstable.0"></a>

## [1.1.20-unstable.0](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.19...aws-amplify@1.1.20-unstable.0) (2019-01-10)

**Note:** Version bump only for package aws-amplify

<a name="1.1.19"></a>

## [1.1.19](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.19-unstable.0...aws-amplify@1.1.19) (2019-01-10)

**Note:** Version bump only for package aws-amplify

<a name="1.1.19-unstable.0"></a>

## [1.1.19-unstable.0](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.18...aws-amplify@1.1.19-unstable.0) (2018-12-26)

**Note:** Version bump only for package aws-amplify

<a name="1.1.18"></a>

## [1.1.18](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.18-unstable.5...aws-amplify@1.1.18) (2018-12-26)

**Note:** Version bump only for package aws-amplify

<a name="1.1.18-unstable.5"></a>

## [1.1.18-unstable.5](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.18-unstable.4...aws-amplify@1.1.18-unstable.5) (2018-12-24)

**Note:** Version bump only for package aws-amplify

<a name="1.1.18-unstable.4"></a>

## [1.1.18-unstable.4](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.18-unstable.3...aws-amplify@1.1.18-unstable.4) (2018-12-24)

**Note:** Version bump only for package aws-amplify

<a name="1.1.18-unstable.3"></a>

## [1.1.18-unstable.3](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.18-unstable.2...aws-amplify@1.1.18-unstable.3) (2018-12-22)

**Note:** Version bump only for package aws-amplify

<a name="1.1.18-unstable.2"></a>

## [1.1.18-unstable.2](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.18-unstable.1...aws-amplify@1.1.18-unstable.2) (2018-12-20)

**Note:** Version bump only for package aws-amplify

<a name="1.1.18-unstable.1"></a>

## [1.1.18-unstable.1](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.18-unstable.0...aws-amplify@1.1.18-unstable.1) (2018-12-19)

**Note:** Version bump only for package aws-amplify

<a name="1.1.18-unstable.0"></a>

## [1.1.18-unstable.0](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.17...aws-amplify@1.1.18-unstable.0) (2018-12-19)

**Note:** Version bump only for package aws-amplify

<a name="1.1.17"></a>

## [1.1.17](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.16-unstable.0...aws-amplify@1.1.17) (2018-12-15)

**Note:** Version bump only for package aws-amplify

<a name="1.1.16"></a>

## [1.1.16](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.15...aws-amplify@1.1.16) (2018-12-14)

<a name="1.1.16-unstable.0"></a>

## [1.1.16-unstable.0](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.15...aws-amplify@1.1.16-unstable.0) (2018-12-14)

**Note:** Version bump only for package aws-amplify

<a name="1.1.15"></a>

## [1.1.15](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.15-unstable.0...aws-amplify@1.1.15) (2018-12-14)

**Note:** Version bump only for package aws-amplify

<a name="1.1.15-unstable.0"></a>

## [1.1.15-unstable.0](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.14...aws-amplify@1.1.15-unstable.0) (2018-12-13)

**Note:** Version bump only for package aws-amplify

<a name="1.1.14"></a>

## [1.1.14](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.14-unstable.8...aws-amplify@1.1.14) (2018-12-13)

**Note:** Version bump only for package aws-amplify

<a name="1.1.14-unstable.8"></a>

## [1.1.14-unstable.8](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.14-unstable.7...aws-amplify@1.1.14-unstable.8) (2018-12-13)

**Note:** Version bump only for package aws-amplify

<a name="1.1.14-unstable.7"></a>

## [1.1.14-unstable.7](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.14-unstable.6...aws-amplify@1.1.14-unstable.7) (2018-12-13)

**Note:** Version bump only for package aws-amplify

<a name="1.1.14-unstable.6"></a>

## [1.1.14-unstable.6](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.14-unstable.5...aws-amplify@1.1.14-unstable.6) (2018-12-13)

**Note:** Version bump only for package aws-amplify

<a name="1.1.14-unstable.5"></a>

## [1.1.14-unstable.5](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.14-unstable.4...aws-amplify@1.1.14-unstable.5) (2018-12-13)

**Note:** Version bump only for package aws-amplify

<a name="1.1.14-unstable.4"></a>

## [1.1.14-unstable.4](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.14-unstable.3...aws-amplify@1.1.14-unstable.4) (2018-12-12)

**Note:** Version bump only for package aws-amplify

<a name="1.1.14-unstable.3"></a>

## [1.1.14-unstable.3](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.14-unstable.2...aws-amplify@1.1.14-unstable.3) (2018-12-10)

**Note:** Version bump only for package aws-amplify

<a name="1.1.14-unstable.2"></a>

## [1.1.14-unstable.2](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.14-unstable.1...aws-amplify@1.1.14-unstable.2) (2018-12-10)

**Note:** Version bump only for package aws-amplify

<a name="1.1.14-unstable.1"></a>

## [1.1.14-unstable.1](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.14-unstable.0...aws-amplify@1.1.14-unstable.1) (2018-12-07)

**Note:** Version bump only for package aws-amplify

<a name="1.1.14-unstable.0"></a>

## [1.1.14-unstable.0](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.13...aws-amplify@1.1.14-unstable.0) (2018-12-07)

**Note:** Version bump only for package aws-amplify

<a name="1.1.13"></a>

## [1.1.13](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.12...aws-amplify@1.1.13) (2018-12-07)

**Note:** Version bump only for package aws-amplify

<a name="1.1.13-unstable.1"></a>

## [1.1.13-unstable.1](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.13-unstable.0...aws-amplify@1.1.13-unstable.1) (2018-12-07)

**Note:** Version bump only for package aws-amplify

<a name="1.1.13-unstable.0"></a>

## [1.1.13-unstable.0](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.12...aws-amplify@1.1.13-unstable.0) (2018-12-06)

**Note:** Version bump only for package aws-amplify

<a name="1.1.12"></a>

## [1.1.12](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.11...aws-amplify@1.1.12) (2018-12-06)

**Note:** Version bump only for package aws-amplify

<a name="1.1.12-unstable.0"></a>

## [1.1.12-unstable.0](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.11...aws-amplify@1.1.12-unstable.0) (2018-12-05)

**Note:** Version bump only for package aws-amplify

<a name="1.1.11"></a>

## [1.1.11](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.11-unstable.15...aws-amplify@1.1.11) (2018-12-03)

**Note:** Version bump only for package aws-amplify

<a name="1.1.11-unstable.15"></a>

## [1.1.11-unstable.15](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.11-unstable.14...aws-amplify@1.1.11-unstable.15) (2018-12-03)

**Note:** Version bump only for package aws-amplify

<a name="1.1.11-unstable.14"></a>

## [1.1.11-unstable.14](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.11-unstable.13...aws-amplify@1.1.11-unstable.14) (2018-12-03)

**Note:** Version bump only for package aws-amplify

<a name="1.1.11-unstable.13"></a>

## [1.1.11-unstable.13](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.11-unstable.12...aws-amplify@1.1.11-unstable.13) (2018-11-29)

**Note:** Version bump only for package aws-amplify

<a name="1.1.11-unstable.12"></a>

## [1.1.11-unstable.12](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.11-unstable.11...aws-amplify@1.1.11-unstable.12) (2018-11-29)

**Note:** Version bump only for package aws-amplify

<a name="1.1.11-unstable.11"></a>

## [1.1.11-unstable.11](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.11-unstable.10...aws-amplify@1.1.11-unstable.11) (2018-11-27)

**Note:** Version bump only for package aws-amplify

<a name="1.1.11-unstable.10"></a>

## [1.1.11-unstable.10](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.11-unstable.9...aws-amplify@1.1.11-unstable.10) (2018-11-26)

**Note:** Version bump only for package aws-amplify

<a name="1.1.11-unstable.9"></a>

## [1.1.11-unstable.9](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.11-unstable.8...aws-amplify@1.1.11-unstable.9) (2018-11-23)

**Note:** Version bump only for package aws-amplify

<a name="1.1.11-unstable.8"></a>

## [1.1.11-unstable.8](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.11-unstable.7...aws-amplify@1.1.11-unstable.8) (2018-11-20)

**Note:** Version bump only for package aws-amplify

<a name="1.1.11-unstable.7"></a>

## [1.1.11-unstable.7](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.11-unstable.6...aws-amplify@1.1.11-unstable.7) (2018-11-19)

**Note:** Version bump only for package aws-amplify

<a name="1.1.11-unstable.6"></a>

## [1.1.11-unstable.6](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.11-unstable.5...aws-amplify@1.1.11-unstable.6) (2018-11-19)

**Note:** Version bump only for package aws-amplify

<a name="1.1.11-unstable.5"></a>

## [1.1.11-unstable.5](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.11-unstable.4...aws-amplify@1.1.11-unstable.5) (2018-11-19)

**Note:** Version bump only for package aws-amplify

<a name="1.1.11-unstable.4"></a>

## [1.1.11-unstable.4](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.11-unstable.3...aws-amplify@1.1.11-unstable.4) (2018-11-17)

**Note:** Version bump only for package aws-amplify

<a name="1.1.11-unstable.3"></a>

## [1.1.11-unstable.3](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.11-unstable.2...aws-amplify@1.1.11-unstable.3) (2018-11-16)

**Note:** Version bump only for package aws-amplify

<a name="1.1.11-unstable.2"></a>

## [1.1.11-unstable.2](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.11-unstable.1...aws-amplify@1.1.11-unstable.2) (2018-11-16)

**Note:** Version bump only for package aws-amplify

<a name="1.1.11-unstable.1"></a>

## [1.1.11-unstable.1](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.11-unstable.0...aws-amplify@1.1.11-unstable.1) (2018-11-15)

**Note:** Version bump only for package aws-amplify

<a name="1.1.11-unstable.0"></a>

## [1.1.11-unstable.0](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.10...aws-amplify@1.1.11-unstable.0) (2018-11-13)

**Note:** Version bump only for package aws-amplify

<a name="1.1.10"></a>

## [1.1.10](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.10-unstable.6...aws-amplify@1.1.10) (2018-11-12)

**Note:** Version bump only for package aws-amplify

<a name="1.1.10-unstable.6"></a>

## [1.1.10-unstable.6](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.10-unstable.5...aws-amplify@1.1.10-unstable.6) (2018-11-12)

**Note:** Version bump only for package aws-amplify

<a name="1.1.10-unstable.5"></a>

## [1.1.10-unstable.5](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.10-unstable.4...aws-amplify@1.1.10-unstable.5) (2018-11-10)

**Note:** Version bump only for package aws-amplify

<a name="1.1.10-unstable.4"></a>

## [1.1.10-unstable.4](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.10-unstable.3...aws-amplify@1.1.10-unstable.4) (2018-11-09)

**Note:** Version bump only for package aws-amplify

<a name="1.1.10-unstable.3"></a>

## [1.1.10-unstable.3](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.10-unstable.2...aws-amplify@1.1.10-unstable.3) (2018-11-09)

**Note:** Version bump only for package aws-amplify

<a name="1.1.10-unstable.2"></a>

## [1.1.10-unstable.2](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.10-unstable.1...aws-amplify@1.1.10-unstable.2) (2018-11-09)

**Note:** Version bump only for package aws-amplify

<a name="1.1.10-unstable.1"></a>

## [1.1.10-unstable.1](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.10-unstable.0...aws-amplify@1.1.10-unstable.1) (2018-11-06)

**Note:** Version bump only for package aws-amplify

<a name="1.1.10-unstable.0"></a>

## [1.1.10-unstable.0](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.9...aws-amplify@1.1.10-unstable.0) (2018-11-06)

**Note:** Version bump only for package aws-amplify

<a name="1.1.9"></a>

## [1.1.9](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.9-unstable.1...aws-amplify@1.1.9) (2018-11-01)

**Note:** Version bump only for package aws-amplify

<a name="1.1.9-unstable.1"></a>

## [1.1.9-unstable.1](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.9-unstable.0...aws-amplify@1.1.9-unstable.1) (2018-11-01)

**Note:** Version bump only for package aws-amplify

<a name="1.1.9-unstable.0"></a>

## [1.1.9-unstable.0](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.8...aws-amplify@1.1.9-unstable.0) (2018-10-30)

**Note:** Version bump only for package aws-amplify

<a name="1.1.8"></a>

## [1.1.8](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.8-unstable.3...aws-amplify@1.1.8) (2018-10-29)

**Note:** Version bump only for package aws-amplify

<a name="1.1.8-unstable.3"></a>

## [1.1.8-unstable.3](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.8-unstable.2...aws-amplify@1.1.8-unstable.3) (2018-10-29)

**Note:** Version bump only for package aws-amplify

<a name="1.1.8-unstable.2"></a>

## [1.1.8-unstable.2](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.8-unstable.1...aws-amplify@1.1.8-unstable.2) (2018-10-29)

**Note:** Version bump only for package aws-amplify

<a name="1.1.8-unstable.1"></a>

## [1.1.8-unstable.1](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.8-unstable.0...aws-amplify@1.1.8-unstable.1) (2018-10-18)

**Note:** Version bump only for package aws-amplify

<a name="1.1.8-unstable.0"></a>

## [1.1.8-unstable.0](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.7...aws-amplify@1.1.8-unstable.0) (2018-10-18)

**Note:** Version bump only for package aws-amplify

<a name="1.1.7"></a>

## [1.1.7](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.7-unstable.4...aws-amplify@1.1.7) (2018-10-17)

**Note:** Version bump only for package aws-amplify

<a name="1.1.7-unstable.4"></a>

## [1.1.7-unstable.4](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.7-unstable.3...aws-amplify@1.1.7-unstable.4) (2018-10-17)

**Note:** Version bump only for package aws-amplify

<a name="1.1.7-unstable.3"></a>

## [1.1.7-unstable.3](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.7-unstable.2...aws-amplify@1.1.7-unstable.3) (2018-10-16)

**Note:** Version bump only for package aws-amplify

<a name="1.1.7-unstable.2"></a>

## [1.1.7-unstable.2](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.7-unstable.1...aws-amplify@1.1.7-unstable.2) (2018-10-08)

**Note:** Version bump only for package aws-amplify

<a name="1.1.7-unstable.1"></a>

## [1.1.7-unstable.1](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.7-unstable.0...aws-amplify@1.1.7-unstable.1) (2018-10-05)

**Note:** Version bump only for package aws-amplify

<a name="1.1.7-unstable.0"></a>

## [1.1.7-unstable.0](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.6-unstable.2...aws-amplify@1.1.7-unstable.0) (2018-10-05)

**Note:** Version bump only for package aws-amplify

<a name="1.1.6"></a>

## [1.1.6](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.6-unstable.2...aws-amplify@1.1.6) (2018-10-04)

**Note:** Version bump only for package aws-amplify

<a name="1.1.6-unstable.2"></a>

## [1.1.6-unstable.2](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.6-unstable.1...aws-amplify@1.1.6-unstable.2) (2018-10-03)

**Note:** Version bump only for package aws-amplify

<a name="1.1.6-unstable.1"></a>

## [1.1.6-unstable.1](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.6-unstable.0...aws-amplify@1.1.6-unstable.1) (2018-10-03)

**Note:** Version bump only for package aws-amplify

<a name="1.1.6-unstable.0"></a>

## [1.1.6-unstable.0](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.5-unstable.6...aws-amplify@1.1.6-unstable.0) (2018-10-03)

**Note:** Version bump only for package aws-amplify

<a name="1.1.5"></a>

## [1.1.5](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.5-unstable.6...aws-amplify@1.1.5) (2018-10-03)

**Note:** Version bump only for package aws-amplify

<a name="1.1.5-unstable.6"></a>

## [1.1.5-unstable.6](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.5-unstable.5...aws-amplify@1.1.5-unstable.6) (2018-10-01)

**Note:** Version bump only for package aws-amplify

<a name="1.1.5-unstable.5"></a>

## [1.1.5-unstable.5](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.5-unstable.4...aws-amplify@1.1.5-unstable.5) (2018-10-01)

**Note:** Version bump only for package aws-amplify

<a name="1.1.5-unstable.4"></a>

## [1.1.5-unstable.4](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.5-unstable.3...aws-amplify@1.1.5-unstable.4) (2018-10-01)

**Note:** Version bump only for package aws-amplify

<a name="1.1.5-unstable.3"></a>

## [1.1.5-unstable.3](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.5-unstable.2...aws-amplify@1.1.5-unstable.3) (2018-09-28)

**Note:** Version bump only for package aws-amplify

<a name="1.1.5-unstable.2"></a>

## [1.1.5-unstable.2](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.5-unstable.1...aws-amplify@1.1.5-unstable.2) (2018-09-27)

**Note:** Version bump only for package aws-amplify

<a name="1.1.5-unstable.1"></a>

## [1.1.5-unstable.1](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.5-unstable.0...aws-amplify@1.1.5-unstable.1) (2018-09-27)

**Note:** Version bump only for package aws-amplify

<a name="1.1.5-unstable.0"></a>

## [1.1.5-unstable.0](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.4...aws-amplify@1.1.5-unstable.0) (2018-09-27)

**Note:** Version bump only for package aws-amplify

<a name="1.1.4"></a>

## [1.1.4](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.4-unstable.9...aws-amplify@1.1.4) (2018-09-27)

**Note:** Version bump only for package aws-amplify

<a name="1.1.4-unstable.9"></a>

## [1.1.4-unstable.9](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.4-unstable.8...aws-amplify@1.1.4-unstable.9) (2018-09-26)

**Note:** Version bump only for package aws-amplify

<a name="1.1.4-unstable.8"></a>

## [1.1.4-unstable.8](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.4-unstable.7...aws-amplify@1.1.4-unstable.8) (2018-09-26)

**Note:** Version bump only for package aws-amplify

<a name="1.1.4-unstable.7"></a>

## [1.1.4-unstable.7](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.4-unstable.6...aws-amplify@1.1.4-unstable.7) (2018-09-26)

**Note:** Version bump only for package aws-amplify

<a name="1.1.4-unstable.6"></a>

## [1.1.4-unstable.6](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.4-unstable.4...aws-amplify@1.1.4-unstable.6) (2018-09-26)

**Note:** Version bump only for package aws-amplify

<a name="1.1.4-unstable.5"></a>

## [1.1.4-unstable.5](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.4-unstable.4...aws-amplify@1.1.4-unstable.5) (2018-09-25)

**Note:** Version bump only for package aws-amplify

<a name="1.1.4-unstable.4"></a>

## [1.1.4-unstable.4](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.4-unstable.3...aws-amplify@1.1.4-unstable.4) (2018-09-25)

**Note:** Version bump only for package aws-amplify

<a name="1.1.4-unstable.3"></a>

## [1.1.4-unstable.3](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.4-unstable.2...aws-amplify@1.1.4-unstable.3) (2018-09-24)

**Note:** Version bump only for package aws-amplify

<a name="1.1.4-unstable.2"></a>

## [1.1.4-unstable.2](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.4-unstable.1...aws-amplify@1.1.4-unstable.2) (2018-09-22)

**Note:** Version bump only for package aws-amplify

<a name="1.1.4-unstable.1"></a>

## [1.1.4-unstable.1](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.4-unstable.0...aws-amplify@1.1.4-unstable.1) (2018-09-22)

**Note:** Version bump only for package aws-amplify

<a name="1.1.4-unstable.0"></a>

## [1.1.4-unstable.0](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.3...aws-amplify@1.1.4-unstable.0) (2018-09-22)

**Note:** Version bump only for package aws-amplify

<a name="1.1.3"></a>

## [1.1.3](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.3-unstable.0...aws-amplify@1.1.3) (2018-09-21)

**Note:** Version bump only for package aws-amplify

<a name="1.1.3-unstable.0"></a>

## [1.1.3-unstable.0](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.2-unstable.3...aws-amplify@1.1.3-unstable.0) (2018-09-21)

### Bug Fixes

- bumping version for deploying on unstable tag ([#1706](https://github.com/aws/aws-amplify/issues/1706)) ([b5d6468](https://github.com/aws/aws-amplify/commit/b5d6468))

<a name="1.1.2"></a>

## [1.1.2](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.1...aws-amplify@1.1.2) (2018-09-21)

**Note:** Version bump only for package aws-amplify

<a name="1.1.2-unstable.3"></a>

## [1.1.2-unstable.3](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.2-unstable.2...aws-amplify@1.1.2-unstable.3) (2018-09-20)

**Note:** Version bump only for package aws-amplify

<a name="1.1.2-unstable.2"></a>

## [1.1.2-unstable.2](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.2-unstable.1...aws-amplify@1.1.2-unstable.2) (2018-09-20)

**Note:** Version bump only for package aws-amplify

<a name="1.1.2-unstable.1"></a>

## [1.1.2-unstable.1](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.2-unstable.0...aws-amplify@1.1.2-unstable.1) (2018-09-17)

**Note:** Version bump only for package aws-amplify

<a name="1.1.2-unstable.0"></a>

## [1.1.2-unstable.0](https://github.com/aws/aws-amplify/compare/aws-amplify@1.1.1...aws-amplify@1.1.2-unstable.0) (2018-09-17)

**Note:** Version bump only for package aws-amplify

<a name="1.1.1"></a>

## [1.1.1](https://github.com/aws/aws-amplify/compare/aws-amplify@1.0.11...aws-amplify@1.1.1) (2018-09-17)

**Note:** Version bump only for package aws-amplify

<a name="1.0.11"></a>

## [1.0.11](https://github.com/aws/aws-amplify/compare/aws-amplify@1.0.10...aws-amplify@1.0.11) (2018-09-12)

**Note:** Version bump only for package aws-amplify

<a name="1.0.10"></a>

## [1.0.10](https://github.com/aws/aws-amplify/compare/aws-amplify@1.0.10-unstable.0...aws-amplify@1.0.10) (2018-09-09)

**Note:** Version bump only for package aws-amplify

<a name="1.0.10-unstable.0"></a>

## [1.0.10-unstable.0](https://github.com/aws/aws-amplify/compare/aws-amplify@1.0.9...aws-amplify@1.0.10-unstable.0) (2018-09-09)

**Note:** Version bump only for package aws-amplify

<a name="1.0.9"></a>

## [1.0.9](https://github.com/aws/aws-amplify/compare/aws-amplify@1.0.8...aws-amplify@1.0.9) (2018-09-09)

**Note:** Version bump only for package aws-amplify

<a name="1.0.9-unstable.1"></a>

## [1.0.9-unstable.1](https://github.com/aws/aws-amplify/compare/aws-amplify@1.0.8...aws-amplify@1.0.9-unstable.1) (2018-08-30)

**Note:** Version bump only for package aws-amplify

<a name="1.0.8"></a>

## [1.0.8](https://github.com/aws/aws-amplify/compare/aws-amplify@1.0.7-unstable.26...aws-amplify@1.0.8) (2018-08-28)

**Note:** Version bump only for package aws-amplify

<a name="1.0.7-unstable.26"></a>

## [1.0.7-unstable.26](https://github.com/aws/aws-amplify/compare/aws-amplify@1.0.7-unstable.25...aws-amplify@1.0.7-unstable.26) (2018-08-28)

**Note:** Version bump only for package aws-amplify

<a name="1.0.7-unstable.25"></a>

## [1.0.7-unstable.25](https://github.com/aws/aws-amplify/compare/aws-amplify@1.0.7-unstable.24...aws-amplify@1.0.7-unstable.25) (2018-08-27)

**Note:** Version bump only for package aws-amplify

<a name="1.0.7-unstable.24"></a>

## [1.0.7-unstable.24](https://github.com/aws/aws-amplify/compare/aws-amplify@1.0.7-unstable.23...aws-amplify@1.0.7-unstable.24) (2018-08-27)

**Note:** Version bump only for package aws-amplify

<a name="1.0.7-unstable.23"></a>

## [1.0.7-unstable.23](https://github.com/aws/aws-amplify/compare/aws-amplify@1.0.7-unstable.21...aws-amplify@1.0.7-unstable.23) (2018-08-27)

**Note:** Version bump only for package aws-amplify

<a name="1.0.7-unstable.22"></a>

## [1.0.7-unstable.22](https://github.com/aws/aws-amplify/compare/aws-amplify@1.0.7-unstable.21...aws-amplify@1.0.7-unstable.22) (2018-08-25)

**Note:** Version bump only for package aws-amplify

<a name="1.0.7-unstable.21"></a>

## [1.0.7-unstable.21](https://github.com/aws/aws-amplify/compare/aws-amplify@1.0.7-unstable.20...aws-amplify@1.0.7-unstable.21) (2018-08-24)

**Note:** Version bump only for package aws-amplify

<a name="1.0.7-unstable.20"></a>

## [1.0.7-unstable.20](https://github.com/aws/aws-amplify/compare/aws-amplify@1.0.7-unstable.19...aws-amplify@1.0.7-unstable.20) (2018-08-24)

**Note:** Version bump only for package aws-amplify

<a name="1.0.7-unstable.19"></a>

## [1.0.7-unstable.19](https://github.com/aws/aws-amplify/compare/aws-amplify@1.0.7-unstable.17...aws-amplify@1.0.7-unstable.19) (2018-08-24)

**Note:** Version bump only for package aws-amplify

<a name="1.0.7-unstable.18"></a>

## [1.0.7-unstable.18](https://github.com/aws/aws-amplify/compare/aws-amplify@1.0.7-unstable.17...aws-amplify@1.0.7-unstable.18) (2018-08-24)

**Note:** Version bump only for package aws-amplify

<a name="1.0.7-unstable.17"></a>

## [1.0.7-unstable.17](https://github.com/aws/aws-amplify/compare/aws-amplify@1.0.7-unstable.15...aws-amplify@1.0.7-unstable.17) (2018-08-24)

**Note:** Version bump only for package aws-amplify

<a name="1.0.7-unstable.16"></a>

## [1.0.7-unstable.16](https://github.com/aws/aws-amplify/compare/aws-amplify@1.0.7-unstable.15...aws-amplify@1.0.7-unstable.16) (2018-08-24)

**Note:** Version bump only for package aws-amplify

<a name="1.0.7-unstable.15"></a>

## [1.0.7-unstable.15](https://github.com/aws/aws-amplify/compare/aws-amplify@1.0.7-unstable.14...aws-amplify@1.0.7-unstable.15) (2018-08-24)

**Note:** Version bump only for package aws-amplify

<a name="1.0.7-unstable.14"></a>

## [1.0.7-unstable.14](https://github.com/aws/aws-amplify/compare/aws-amplify@1.0.7-unstable.13...aws-amplify@1.0.7-unstable.14) (2018-08-24)

**Note:** Version bump only for package aws-amplify

<a name="1.0.7-unstable.13"></a>

## [1.0.7-unstable.13](https://github.com/aws/aws-amplify/compare/aws-amplify@1.0.7-unstable.11...aws-amplify@1.0.7-unstable.13) (2018-08-23)

**Note:** Version bump only for package aws-amplify

<a name="1.0.7-unstable.12"></a>

## [1.0.7-unstable.12](https://github.com/aws/aws-amplify/compare/aws-amplify@1.0.7-unstable.11...aws-amplify@1.0.7-unstable.12) (2018-08-23)

**Note:** Version bump only for package aws-amplify

<a name="1.0.7-unstable.11"></a>

## [1.0.7-unstable.11](https://github.com/aws/aws-amplify/compare/aws-amplify@1.0.7-unstable.10...aws-amplify@1.0.7-unstable.11) (2018-08-23)

**Note:** Version bump only for package aws-amplify

<a name="1.0.7-unstable.10"></a>

## [1.0.7-unstable.10](https://github.com/aws/aws-amplify/compare/aws-amplify@1.0.7-unstable.9...aws-amplify@1.0.7-unstable.10) (2018-08-23)

**Note:** Version bump only for package aws-amplify

<a name="1.0.7-unstable.9"></a>

## [1.0.7-unstable.9](https://github.com/aws/aws-amplify/compare/aws-amplify@1.0.7-unstable.8...aws-amplify@1.0.7-unstable.9) (2018-08-23)

**Note:** Version bump only for package aws-amplify

<a name="1.0.7-unstable.8"></a>

## [1.0.7-unstable.8](https://github.com/aws/aws-amplify/compare/aws-amplify@1.0.7-unstable.7...aws-amplify@1.0.7-unstable.8) (2018-08-22)

**Note:** Version bump only for package aws-amplify

<a name="1.0.7-unstable.7"></a>

## [1.0.7-unstable.7](https://github.com/aws/aws-amplify/compare/aws-amplify@1.0.7-unstable.6...aws-amplify@1.0.7-unstable.7) (2018-08-22)

**Note:** Version bump only for package aws-amplify

<a name="1.0.7-unstable.6"></a>

## [1.0.7-unstable.6](https://github.com/aws/aws-amplify/compare/aws-amplify@1.0.7-unstable.5...aws-amplify@1.0.7-unstable.6) (2018-08-21)

**Note:** Version bump only for package aws-amplify

<a name="1.0.7-unstable.5"></a>

## [1.0.7-unstable.5](https://github.com/aws/aws-amplify/compare/aws-amplify@1.0.7-unstable.4...aws-amplify@1.0.7-unstable.5) (2018-08-21)

**Note:** Version bump only for package aws-amplify

<a name="1.0.7-unstable.4"></a>

## [1.0.7-unstable.4](https://github.com/aws/aws-amplify/compare/aws-amplify@1.0.7-unstable.3...aws-amplify@1.0.7-unstable.4) (2018-08-20)

**Note:** Version bump only for package aws-amplify

<a name="1.0.7-unstable.3"></a>

## [1.0.7-unstable.3](https://github.com/aws/aws-amplify/compare/aws-amplify@1.0.7-unstable.2...aws-amplify@1.0.7-unstable.3) (2018-08-19)

**Note:** Version bump only for package aws-amplify

<a name="1.0.7-unstable.2"></a>

## [1.0.7-unstable.2](https://github.com/aws/aws-amplify/compare/aws-amplify@1.0.7-unstable.1...aws-amplify@1.0.7-unstable.2) (2018-08-18)

**Note:** Version bump only for package aws-amplify

<a name="1.0.7-unstable.1"></a>

## [1.0.7-unstable.1](https://github.com/aws/aws-amplify/compare/aws-amplify@1.0.7-unstable.0...aws-amplify@1.0.7-unstable.1) (2018-08-16)

**Note:** Version bump only for package aws-amplify

<a name="1.0.7-unstable.0"></a>

## [1.0.7-unstable.0](https://github.com/aws/aws-amplify/compare/aws-amplify@1.0.6...aws-amplify@1.0.7-unstable.0) (2018-08-15)

**Note:** Version bump only for package aws-amplify

<a name="1.0.6"></a>

## [1.0.6](https://github.com/aws/aws-amplify/compare/aws-amplify@1.0.6-unstable.5...aws-amplify@1.0.6) (2018-08-14)

**Note:** Version bump only for package aws-amplify

<a name="1.0.6-unstable.5"></a>

## [1.0.6-unstable.5](https://github.com/aws/aws-amplify/compare/aws-amplify@1.0.6-unstable.4...aws-amplify@1.0.6-unstable.5) (2018-08-14)

**Note:** Version bump only for package aws-amplify

<a name="1.0.6-unstable.4"></a>

## [1.0.6-unstable.4](https://github.com/aws/aws-amplify/compare/aws-amplify@1.0.6-unstable.3...aws-amplify@1.0.6-unstable.4) (2018-08-13)

**Note:** Version bump only for package aws-amplify

<a name="1.0.6-unstable.3"></a>

## [1.0.6-unstable.3](https://github.com/aws/aws-amplify/compare/aws-amplify@1.0.6-unstable.2...aws-amplify@1.0.6-unstable.3) (2018-08-13)

**Note:** Version bump only for package aws-amplify

<a name="1.0.6-unstable.2"></a>

## [1.0.6-unstable.2](https://github.com/aws/aws-amplify/compare/aws-amplify@1.0.6-unstable.1...aws-amplify@1.0.6-unstable.2) (2018-08-09)

**Note:** Version bump only for package aws-amplify

<a name="1.0.6-unstable.1"></a>

## [1.0.6-unstable.1](https://github.com/aws/aws-amplify/compare/aws-amplify@1.0.6-unstable.0...aws-amplify@1.0.6-unstable.1) (2018-08-07)

**Note:** Version bump only for package aws-amplify

<a name="1.0.6-unstable.0"></a>

## [1.0.6-unstable.0](https://github.com/aws/aws-amplify/compare/aws-amplify@1.0.5...aws-amplify@1.0.6-unstable.0) (2018-08-07)

**Note:** Version bump only for package aws-amplify

<a name="1.0.5"></a>

## [1.0.5](https://github.com/aws/aws-amplify/compare/aws-amplify@1.0.5-unstable.7...aws-amplify@1.0.5) (2018-08-06)

**Note:** Version bump only for package aws-amplify

<a name="1.0.5-unstable.7"></a>

## [1.0.5-unstable.7](https://github.com/aws/aws-amplify/compare/aws-amplify@1.0.5-unstable.6...aws-amplify@1.0.5-unstable.7) (2018-08-06)

**Note:** Version bump only for package aws-amplify

<a name="1.0.5-unstable.6"></a>

## [1.0.5-unstable.6](https://github.com/aws/aws-amplify/compare/aws-amplify@1.0.5-unstable.5...aws-amplify@1.0.5-unstable.6) (2018-08-06)

**Note:** Version bump only for package aws-amplify

<a name="1.0.5-unstable.5"></a>

## [1.0.5-unstable.5](https://github.com/aws/aws-amplify/compare/aws-amplify@1.0.5-unstable.3...aws-amplify@1.0.5-unstable.5) (2018-08-06)

**Note:** Version bump only for package aws-amplify

<a name="1.0.5-unstable.3"></a>

## [1.0.5-unstable.3](https://github.com/aws/aws-amplify/compare/aws-amplify@1.0.5-unstable.2...aws-amplify@1.0.5-unstable.3) (2018-07-31)

**Note:** Version bump only for package aws-amplify

<a name="1.0.5-unstable.2"></a>

## [1.0.5-unstable.2](https://github.com/aws/aws-amplify/compare/aws-amplify@1.0.5-unstable.1...aws-amplify@1.0.5-unstable.2) (2018-07-31)

**Note:** Version bump only for package aws-amplify

<a name="1.0.5-unstable.1"></a>

## [1.0.5-unstable.1](https://github.com/aws/aws-amplify/compare/aws-amplify@1.0.5-unstable.0...aws-amplify@1.0.5-unstable.1) (2018-07-30)

**Note:** Version bump only for package aws-amplify

<a name="1.0.5-unstable.0"></a>

## [1.0.5-unstable.0](https://github.com/aws/aws-amplify/compare/aws-amplify@1.0.4...aws-amplify@1.0.5-unstable.0) (2018-07-30)

**Note:** Version bump only for package aws-amplify

<a name="1.0.4"></a>

## [1.0.4](https://github.com/aws/aws-amplify/compare/aws-amplify@1.0.4-unstable.1...aws-amplify@1.0.4) (2018-07-28)

**Note:** Version bump only for package aws-amplify

<a name="1.0.4-unstable.1"></a>

## [1.0.4-unstable.1](https://github.com/aws/aws-amplify/compare/aws-amplify@1.0.4-unstable.0...aws-amplify@1.0.4-unstable.1) (2018-07-28)

**Note:** Version bump only for package aws-amplify

<a name="1.0.4-unstable.0"></a>

## [1.0.4-unstable.0](https://github.com/aws/aws-amplify/compare/aws-amplify@1.0.3-unstable.14...aws-amplify@1.0.4-unstable.0) (2018-07-27)

**Note:** Version bump only for package aws-amplify

<a name="1.0.3-unstable.15"></a>

## [1.0.3-unstable.15](https://github.com/aws/aws-amplify/compare/aws-amplify@1.0.3-unstable.14...aws-amplify@1.0.3-unstable.15) (2018-07-27)

**Note:** Version bump only for package aws-amplify

<a name="1.0.3-unstable.14"></a>

## [1.0.3-unstable.14](https://github.com/aws/aws-amplify/compare/aws-amplify@1.0.3-unstable.13...aws-amplify@1.0.3-unstable.14) (2018-07-27)

**Note:** Version bump only for package aws-amplify

<a name="1.0.3-unstable.13"></a>

## [1.0.3-unstable.13](https://github.com/aws/aws-amplify/compare/aws-amplify@1.0.3-unstable.12...aws-amplify@1.0.3-unstable.13) (2018-07-26)

**Note:** Version bump only for package aws-amplify

<a name="1.0.3-unstable.12"></a>

## [1.0.3-unstable.12](https://github.com/aws/aws-amplify/compare/aws-amplify@1.0.3-unstable.11...aws-amplify@1.0.3-unstable.12) (2018-07-26)

**Note:** Version bump only for package aws-amplify

<a name="1.0.3-unstable.11"></a>

## [1.0.3-unstable.11](https://github.com/aws/aws-amplify/compare/aws-amplify@1.0.3-unstable.10...aws-amplify@1.0.3-unstable.11) (2018-07-26)

**Note:** Version bump only for package aws-amplify

<a name="1.0.3-unstable.10"></a>

## [1.0.3-unstable.10](https://github.com/aws/aws-amplify/compare/aws-amplify@1.0.3-unstable.9...aws-amplify@1.0.3-unstable.10) (2018-07-26)

**Note:** Version bump only for package aws-amplify

<a name="1.0.3-unstable.9"></a>

## [1.0.3-unstable.9](https://github.com/aws/aws-amplify/compare/aws-amplify@1.0.3-unstable.8...aws-amplify@1.0.3-unstable.9) (2018-07-25)

**Note:** Version bump only for package aws-amplify

<a name="1.0.3-unstable.8"></a>

## [1.0.3-unstable.8](https://github.com/aws/aws-amplify/compare/aws-amplify@1.0.3-unstable.7...aws-amplify@1.0.3-unstable.8) (2018-07-25)

**Note:** Version bump only for package aws-amplify

<a name="1.0.3-unstable.7"></a>

## [1.0.3-unstable.7](https://github.com/aws/aws-amplify/compare/aws-amplify@1.0.3-unstable.6...aws-amplify@1.0.3-unstable.7) (2018-07-25)

**Note:** Version bump only for package aws-amplify

<a name="1.0.3-unstable.6"></a>

## [1.0.3-unstable.6](https://github.com/aws/aws-amplify/compare/aws-amplify@1.0.3-unstable.5...aws-amplify@1.0.3-unstable.6) (2018-07-24)

**Note:** Version bump only for package aws-amplify

<a name="1.0.3-unstable.5"></a>

## [1.0.3-unstable.5](https://github.com/aws/aws-amplify/compare/aws-amplify@1.0.3-unstable.4...aws-amplify@1.0.3-unstable.5) (2018-07-23)

**Note:** Version bump only for package aws-amplify

<a name="1.0.3-unstable.4"></a>

## [1.0.3-unstable.4](https://github.com/aws/aws-amplify/compare/aws-amplify@1.0.3-unstable.3...aws-amplify@1.0.3-unstable.4) (2018-07-23)

**Note:** Version bump only for package aws-amplify

<a name="1.0.3-unstable.3"></a>

## [1.0.3-unstable.3](https://github.com/aws/aws-amplify/compare/aws-amplify@1.0.3-unstable.2...aws-amplify@1.0.3-unstable.3) (2018-07-23)

**Note:** Version bump only for package aws-amplify

<a name="1.0.3-unstable.2"></a>

## [1.0.3-unstable.2](https://github.com/aws/aws-amplify/compare/aws-amplify@1.0.3-unstable.1...aws-amplify@1.0.3-unstable.2) (2018-07-20)

**Note:** Version bump only for package aws-amplify

<a name="1.0.3-unstable.1"></a>

## [1.0.3-unstable.1](https://github.com/aws/aws-amplify/compare/aws-amplify@1.0.3-unstable.0...aws-amplify@1.0.3-unstable.1) (2018-07-20)

**Note:** Version bump only for package aws-amplify

<a name="1.0.3-unstable.0"></a>

## [1.0.3-unstable.0](https://github.com/aws/aws-amplify/compare/aws-amplify@1.0.2...aws-amplify@1.0.3-unstable.0) (2018-07-20)

**Note:** Version bump only for package aws-amplify

<a name="1.0.2"></a>

## [1.0.2](https://github.com/aws/aws-amplify/compare/aws-amplify@1.0.2-unstable.1...aws-amplify@1.0.2) (2018-07-19)

**Note:** Version bump only for package aws-amplify

<a name="1.0.2-unstable.1"></a>

## [1.0.2-unstable.1](https://github.com/aws/aws-amplify/compare/aws-amplify@1.0.1...aws-amplify@1.0.2-unstable.1) (2018-07-19)

**Note:** Version bump only for package aws-amplify

<a name="1.0.2-unstable.0"></a>

## [1.0.2-unstable.0](https://github.com/aws/aws-amplify/compare/aws-amplify@1.0.1...aws-amplify@1.0.2-unstable.0) (2018-07-19)

**Note:** Version bump only for package aws-amplify

<a name="1.0.1"></a>

## [1.0.1](https://github.com/aws/aws-amplify/compare/aws-amplify@1.0.1-unstable.4...aws-amplify@1.0.1) (2018-07-18)

**Note:** Version bump only for package aws-amplify

<a name="1.0.1-unstable.4"></a>

## [1.0.1-unstable.4](https://github.com/aws/aws-amplify/compare/aws-amplify@1.0.1-unstable.3...aws-amplify@1.0.1-unstable.4) (2018-07-18)

**Note:** Version bump only for package aws-amplify

<a name="1.0.1-unstable.3"></a>

## [1.0.1-unstable.3](https://github.com/aws/aws-amplify/compare/aws-amplify@1.0.1-unstable.2...aws-amplify@1.0.1-unstable.3) (2018-07-18)

**Note:** Version bump only for package aws-amplify

<a name="1.0.1-unstable.2"></a>

## [1.0.1-unstable.2](https://github.com/aws/aws-amplify/compare/aws-amplify@1.0.1-unstable.1...aws-amplify@1.0.1-unstable.2) (2018-07-18)

**Note:** Version bump only for package aws-amplify

<a name="1.0.1-unstable.1"></a>

## [1.0.1-unstable.1](https://github.com/aws/aws-amplify/compare/aws-amplify@1.0.1...aws-amplify@1.0.1-unstable.1) (2018-07-18)

**Note:** Version bump only for package aws-amplify

<a name="1.0.1-unstable.0"></a>

## [1.0.1-unstable.0](https://github.com/aws/aws-amplify/compare/aws-amplify@1.0.1...aws-amplify@1.0.1-unstable.0) (2018-07-18)

**Note:** Version bump only for package aws-amplify

<a name="0.4.9-unstable.1"></a>

## [0.4.9-unstable.1](https://github.com/aws/aws-amplify/compare/aws-amplify@0.4.9-unstable.0...aws-amplify@0.4.9-unstable.1) (2018-07-03)

**Note:** Version bump only for package aws-amplify

<a name="0.4.9-unstable.0"></a>

## [0.4.9-unstable.0](https://github.com/aws/aws-amplify/compare/aws-amplify@0.4.8...aws-amplify@0.4.9-unstable.0) (2018-07-02)

**Note:** Version bump only for package aws-amplify

<a name="0.4.8"></a>

## [0.4.8](https://github.com/aws/aws-amplify/compare/aws-amplify@0.4.8-unstable.5...aws-amplify@0.4.8) (2018-06-29)

**Note:** Version bump only for package aws-amplify

<a name="0.4.8-unstable.5"></a>

## [0.4.8-unstable.5](https://github.com/aws/aws-amplify/compare/aws-amplify@0.4.8-unstable.4...aws-amplify@0.4.8-unstable.5) (2018-06-29)

**Note:** Version bump only for package aws-amplify

<a name="0.4.8-unstable.4"></a>

## [0.4.8-unstable.4](https://github.com/aws/aws-amplify/compare/aws-amplify@0.4.8-unstable.3...aws-amplify@0.4.8-unstable.4) (2018-06-29)

**Note:** Version bump only for package aws-amplify

<a name="0.4.8-unstable.3"></a>

## [0.4.8-unstable.3](https://github.com/aws/aws-amplify/compare/aws-amplify@0.4.8-unstable.2...aws-amplify@0.4.8-unstable.3) (2018-06-28)

**Note:** Version bump only for package aws-amplify

<a name="0.4.8-unstable.2"></a>

## [0.4.8-unstable.2](https://github.com/aws/aws-amplify/compare/aws-amplify@0.4.8-unstable.1...aws-amplify@0.4.8-unstable.2) (2018-06-27)

**Note:** Version bump only for package aws-amplify

<a name="0.4.8-unstable.1"></a>

## [0.4.8-unstable.1](https://github.com/aws/aws-amplify/compare/aws-amplify@0.4.8-unstable.0...aws-amplify@0.4.8-unstable.1) (2018-06-27)

**Note:** Version bump only for package aws-amplify

<a name="0.4.8-unstable.0"></a>

## [0.4.8-unstable.0](https://github.com/aws/aws-amplify/compare/aws-amplify@0.4.7-unstable.2...aws-amplify@0.4.8-unstable.0) (2018-06-27)

### Bug Fixes

- **interactions:** check fulfilled state to trigger onComplete callback ([#1122](https://github.com/aws/aws-amplify/issues/1122)) ([c24b1f1](https://github.com/aws/aws-amplify/commit/c24b1f1))

<a name="0.4.7"></a>

## [0.4.7](https://github.com/aws/aws-amplify/compare/aws-amplify@0.4.7-unstable.2...aws-amplify@0.4.7) (2018-06-27)

### Bug Fixes

- **interactions:** check fulfilled state to trigger onComplete callback ([#1122](https://github.com/aws/aws-amplify/issues/1122)) ([c24b1f1](https://github.com/aws/aws-amplify/commit/c24b1f1))

<a name="0.4.7-unstable.2"></a>

## [0.4.7-unstable.2](https://github.com/aws/aws-amplify/compare/aws-amplify@0.4.7-unstable.1...aws-amplify@0.4.7-unstable.2) (2018-06-26)

### Bug Fixes

- **integration tests:** CircleCI workflows and Cypress integration testing ([#1071](https://github.com/aws/aws-amplify/issues/1071)) ([bfa4776](https://github.com/aws/aws-amplify/commit/bfa4776))

<a name="0.4.7-unstable.1"></a>

## [0.4.7-unstable.1](https://github.com/aws/aws-amplify/compare/aws-amplify@0.4.7-unstable.0...aws-amplify@0.4.7-unstable.1) (2018-06-22)

**Note:** Version bump only for package aws-amplify

<a name="0.4.7-unstable.0"></a>

## [0.4.7-unstable.0](https://github.com/aws/aws-amplify/compare/aws-amplify@0.4.6...aws-amplify@0.4.7-unstable.0) (2018-06-22)

**Note:** Version bump only for package aws-amplify

<a name="0.4.6"></a>

## [0.4.6](https://github.com/aws/aws-amplify/compare/aws-amplify@0.4.5-unstable.3...aws-amplify@0.4.6) (2018-06-21)

**Note:** Version bump only for package aws-amplify

<a name="0.4.5"></a>

## [0.4.5](https://github.com/aws/aws-amplify/compare/aws-amplify@0.4.2-unstable.47...aws-amplify@0.4.5) (2018-06-20)

<a name="0.4.5-unstable.3"></a>

## [0.4.5-unstable.3](https://github.com/aws/aws-amplify/compare/aws-amplify@0.4.5-unstable.2...aws-amplify@0.4.5-unstable.3) (2018-06-21)

**Note:** Version bump only for package aws-amplify

<a name="0.4.5-unstable.2"></a>

## [0.4.5-unstable.2](https://github.com/aws/aws-amplify/compare/aws-amplify@0.4.5-unstable.1...aws-amplify@0.4.5-unstable.2) (2018-06-21)

**Note:** Version bump only for package aws-amplify

<a name="0.4.5-unstable.1"></a>

## [0.4.5-unstable.1](https://github.com/aws/aws-amplify/compare/aws-amplify@0.4.5-unstable.0...aws-amplify@0.4.5-unstable.1) (2018-06-20)

**Note:** Version bump only for package aws-amplify

<a name="0.4.5-unstable.0"></a>

## [0.4.5-unstable.0](https://github.com/aws/aws-amplify/compare/aws-amplify@0.4.2-unstable.47...aws-amplify@0.4.5-unstable.0) (2018-06-20)

### Bug Fixes

- **aws-amplify:** Fix missing ServiceWorker export ([46069e2](https://github.com/aws/aws-amplify/commit/46069e2))
- **pushnotification:** revert change in pr 952 ([b8d167c](https://github.com/aws/aws-amplify/commit/b8d167c))
- **pushnotification:** revert change in pr 952 ([257fc40](https://github.com/aws/aws-amplify/commit/257fc40))

<a name="0.4.4"></a>

## [0.4.4](https://github.com/aws/aws-amplify/compare/aws-amplify@0.4.2-unstable.33...aws-amplify@0.4.4) (2018-06-04)

<a name="0.4.2-unstable.47"></a>

## [0.4.2-unstable.47](https://github.com/aws/aws-amplify/compare/aws-amplify@0.4.2-unstable.46...aws-amplify@0.4.2-unstable.47) (2018-06-19)

**Note:** Version bump only for package aws-amplify

<a name="0.4.2-unstable.46"></a>

## [0.4.2-unstable.46](https://github.com/aws/aws-amplify/compare/aws-amplify@0.4.2-unstable.45...aws-amplify@0.4.2-unstable.46) (2018-06-18)

**Note:** Version bump only for package aws-amplify

<a name="0.4.2-unstable.45"></a>

## [0.4.2-unstable.45](https://github.com/aws/aws-amplify/compare/aws-amplify@0.4.2-unstable.44...aws-amplify@0.4.2-unstable.45) (2018-06-18)

**Note:** Version bump only for package aws-amplify

<a name="0.4.2-unstable.44"></a>

## [0.4.2-unstable.44](https://github.com/aws/aws-amplify/compare/aws-amplify@0.4.2-unstable.43...aws-amplify@0.4.2-unstable.44) (2018-06-16)

### Features

- **interactions:** Interactions category ([#1042](https://github.com/aws/aws-amplify/issues/1042)) ([befb336](https://github.com/aws/aws-amplify/commit/befb336))

<a name="0.4.2-unstable.43"></a>

## [0.4.2-unstable.43](https://github.com/aws/aws-amplify/compare/aws-amplify@0.4.2-unstable.42...aws-amplify@0.4.2-unstable.43) (2018-06-13)

**Note:** Version bump only for package aws-amplify

<a name="0.4.2-unstable.42"></a>

## [0.4.2-unstable.42](https://github.com/aws/aws-amplify/compare/aws-amplify@0.4.2-unstable.41...aws-amplify@0.4.2-unstable.42) (2018-06-13)

**Note:** Version bump only for package aws-amplify

<a name="0.4.2-unstable.41"></a>

## [0.4.2-unstable.41](https://github.com/aws/aws-amplify/compare/aws-amplify@0.4.2-unstable.40...aws-amplify@0.4.2-unstable.41) (2018-06-12)

**Note:** Version bump only for package aws-amplify

<a name="0.4.2-unstable.40"></a>

## [0.4.2-unstable.40](https://github.com/aws/aws-amplify/compare/aws-amplify@0.4.2-unstable.39...aws-amplify@0.4.2-unstable.40) (2018-06-11)

**Note:** Version bump only for package aws-amplify

<a name="0.4.2-unstable.39"></a>

## [0.4.2-unstable.39](https://github.com/aws/aws-amplify/compare/aws-amplify@0.4.2-unstable.38...aws-amplify@0.4.2-unstable.39) (2018-06-08)

**Note:** Version bump only for package aws-amplify

<a name="0.4.2-unstable.38"></a>

## [0.4.2-unstable.38](https://github.com/aws/aws-amplify/compare/aws-amplify@0.4.2-unstable.37...aws-amplify@0.4.2-unstable.38) (2018-06-08)

**Note:** Version bump only for package aws-amplify

<a name="0.4.2-unstable.37"></a>

## [0.4.2-unstable.37](https://github.com/aws/aws-amplify/compare/aws-amplify@0.4.2-unstable.36...aws-amplify@0.4.2-unstable.37) (2018-06-07)

**Note:** Version bump only for package aws-amplify

<a name="0.4.2-unstable.36"></a>

## [0.4.2-unstable.36](https://github.com/aws/aws-amplify/compare/aws-amplify@0.4.2-unstable.35...aws-amplify@0.4.2-unstable.36) (2018-06-06)

**Note:** Version bump only for package aws-amplify

<a name="0.4.2-unstable.35"></a>

## [0.4.2-unstable.35](https://github.com/aws/aws-amplify/compare/aws-amplify@0.4.2-unstable.34...aws-amplify@0.4.2-unstable.35) (2018-06-05)

**Note:** Version bump only for package aws-amplify

<a name="0.4.2-unstable.34"></a>

## [0.4.2-unstable.34](https://github.com/aws/aws-amplify/compare/aws-amplify@0.4.2-unstable.33...aws-amplify@0.4.2-unstable.34) (2018-06-04)

**Note:** Version bump only for package aws-amplify

<a name="0.4.2-unstable.33"></a>

## [0.4.2-unstable.33](https://github.com/aws/aws-amplify/compare/aws-amplify@0.4.2-unstable.32...aws-amplify@0.4.2-unstable.33) (2018-06-04)

### Bug Fixes

- **aws-amplify:** Fix missing ServiceWorker export ([46069e2](https://github.com/aws/aws-amplify/commit/46069e2))
- **pushnotification:** revert change in pr 952 ([b8d167c](https://github.com/aws/aws-amplify/commit/b8d167c))
- **pushnotification:** revert change in pr 952 ([257fc40](https://github.com/aws/aws-amplify/commit/257fc40))

<a name="0.4.3"></a>

## [0.4.3](https://github.com/aws/aws-amplify/compare/aws-amplify@0.4.2...aws-amplify@0.4.3) (2018-06-02)

### Bug Fixes

- **aws-amplify:** Fix missing ServiceWorker export ([46069e2](https://github.com/aws/aws-amplify/commit/46069e2))
- **aws-amplify:** Fix missing ServiceWorker export ([acbf754](https://github.com/aws/aws-amplify/commit/acbf754))

<a name="0.4.2"></a>

## [0.4.2](https://github.com/aws/aws-amplify/compare/aws-amplify@0.4.2-unstable.30...aws-amplify@0.4.2) (2018-06-01)

**Note:** Version bump only for package aws-amplify

- **API:** query string for non signed requests ([#801](https://github.com/aws/aws-amplify/issues/801)) ([6746368](https://github.com/aws/aws-amplify/commit/6746368))

<a name="0.4.2-unstable.31"></a>

## [0.4.2-unstable.31](https://github.com/aws/aws-amplify/compare/aws-amplify@0.4.2-unstable.30...aws-amplify@0.4.2-unstable.31) (2018-06-02)

### Bug Fixes

- **aws-amplify:** Fix missing ServiceWorker export ([acbf754](https://github.com/aws/aws-amplify/commit/acbf754))

<a name="0.4.2-unstable.30"></a>

## [0.4.2-unstable.30](https://github.com/aws/aws-amplify/compare/aws-amplify@0.4.2-unstable.29...aws-amplify@0.4.2-unstable.30) (2018-06-01)

**Note:** Version bump only for package aws-amplify

<a name="0.4.2-unstable.29"></a>

## [0.4.2-unstable.29](https://github.com/aws/aws-amplify/compare/aws-amplify@0.4.2-unstable.28...aws-amplify@0.4.2-unstable.29) (2018-06-01)

**Note:** Version bump only for package aws-amplify

<a name="0.4.2-unstable.28"></a>

## [0.4.2-unstable.28](https://github.com/aws/aws-amplify/compare/aws-amplify@0.4.2-unstable.27...aws-amplify@0.4.2-unstable.28) (2018-06-01)

**Note:** Version bump only for package aws-amplify

<a name="0.4.2-unstable.27"></a>

## [0.4.2-unstable.27](https://github.com/aws/aws-amplify/compare/aws-amplify@0.4.2-unstable.26...aws-amplify@0.4.2-unstable.27) (2018-05-31)

**Note:** Version bump only for package aws-amplify

<a name="0.4.2-unstable.26"></a>

## [0.4.2-unstable.26](https://github.com/aws/aws-amplify/compare/aws-amplify@0.4.2-unstable.23...aws-amplify@0.4.2-unstable.26) (2018-05-31)

**Note:** Version bump only for package aws-amplify

<a name="0.4.2-unstable.23"></a>

## [0.4.2-unstable.23](https://github.com/aws/aws-amplify/compare/aws-amplify@0.4.2-unstable.22...aws-amplify@0.4.2-unstable.23) (2018-05-31)

**Note:** Version bump only for package aws-amplify

<a name="0.4.2-unstable.22"></a>

## [0.4.2-unstable.22](https://github.com/aws/aws-amplify/compare/aws-amplify@0.4.2-unstable.21...aws-amplify@0.4.2-unstable.22) (2018-05-31)

**Note:** Version bump only for package aws-amplify

<a name="0.4.2-unstable.21"></a>

## [0.4.2-unstable.21](https://github.com/aws/aws-amplify/compare/aws-amplify@0.4.2-unstable.20...aws-amplify@0.4.2-unstable.21) (2018-05-30)

**Note:** Version bump only for package aws-amplify

<a name="0.4.2-unstable.20"></a>

## [0.4.2-unstable.20](https://github.com/aws/aws-amplify/compare/aws-amplify@0.4.2-unstable.19...aws-amplify@0.4.2-unstable.20) (2018-05-29)

**Note:** Version bump only for package aws-amplify

<a name="0.4.2-unstable.19"></a>

## [0.4.2-unstable.19](https://github.com/aws/aws-amplify/compare/aws-amplify@0.4.2-unstable.18...aws-amplify@0.4.2-unstable.19) (2018-05-29)

**Note:** Version bump only for package aws-amplify

<a name="0.4.2-unstable.18"></a>

## [0.4.2-unstable.18](https://github.com/aws/aws-amplify/compare/aws-amplify@0.4.2-unstable.17...aws-amplify@0.4.2-unstable.18) (2018-05-29)

### Bug Fixes

- **Storage:** allowing to set an empty value as prefix for the S3 Key ([#931](https://github.com/aws/aws-amplify/issues/931)) ([240e50b](https://github.com/aws/aws-amplify/commit/240e50b))

<a name="0.4.2-unstable.17"></a>

## [0.4.2-unstable.17](https://github.com/aws/aws-amplify/compare/aws-amplify@0.4.2-unstable.16...aws-amplify@0.4.2-unstable.17) (2018-05-24)

**Note:** Version bump only for package aws-amplify

<a name="0.4.2-unstable.16"></a>

## [0.4.2-unstable.16](https://github.com/aws/aws-amplify/compare/aws-amplify@0.4.2-unstable.15...aws-amplify@0.4.2-unstable.16) (2018-05-24)

**Note:** Version bump only for package aws-amplify

<a name="0.4.2-unstable.15"></a>

## [0.4.2-unstable.15](https://github.com/aws/aws-amplify/compare/aws-amplify@0.4.2-unstable.14...aws-amplify@0.4.2-unstable.15) (2018-05-24)

**Note:** Version bump only for package aws-amplify

<a name="0.4.2-unstable.14"></a>

## [0.4.2-unstable.14](https://github.com/aws/aws-amplify/compare/aws-amplify@0.4.2-unstable.13...aws-amplify@0.4.2-unstable.14) (2018-05-24)

**Note:** Version bump only for package aws-amplify

<a name="0.4.2-unstable.13"></a>

## [0.4.2-unstable.13](https://github.com/aws/aws-amplify/compare/aws-amplify@0.4.2-unstable.12...aws-amplify@0.4.2-unstable.13) (2018-05-24)

**Note:** Version bump only for package aws-amplify

<a name="0.4.2-unstable.12"></a>

## [0.4.2-unstable.12](https://github.com/aws/aws-amplify/compare/aws-amplify@0.4.2-unstable.11...aws-amplify@0.4.2-unstable.12) (2018-05-24)

**Note:** Version bump only for package aws-amplify

<a name="0.4.2-unstable.11"></a>

## [0.4.2-unstable.11](https://github.com/aws/aws-amplify/compare/aws-amplify@0.4.2-unstable.10...aws-amplify@0.4.2-unstable.11) (2018-05-24)

**Note:** Version bump only for package aws-amplify

<a name="0.4.2-unstable.10"></a>

## [0.4.2-unstable.10](https://github.com/aws/aws-amplify/compare/aws-amplify@0.4.1...aws-amplify@0.4.2-unstable.10) (2018-05-24)

**Note:** Version bump only for package aws-amplify

<a name="0.4.2-unstable.9"></a>

## [0.4.2-unstable.9](https://github.com/aws/aws-amplify/compare/aws-amplify@0.4.2-unstable.8...aws-amplify@0.4.2-unstable.9) (2018-05-24)

**Note:** Version bump only for package aws-amplify

<a name="0.4.2-unstable.8"></a>

## [0.4.2-unstable.8](https://github.com/aws/aws-amplify/compare/aws-amplify@0.4.2-unstable.7...aws-amplify@0.4.2-unstable.8) (2018-05-24)

**Note:** Version bump only for package aws-amplify

<a name="0.4.2-unstable.7"></a>

## [0.4.2-unstable.7](https://github.com/aws/aws-amplify/compare/aws-amplify@0.4.2-unstable.6...aws-amplify@0.4.2-unstable.7) (2018-05-24)

**Note:** Version bump only for package aws-amplify

<a name="0.4.2-unstable.6"></a>

## [0.4.2-unstable.6](https://github.com/aws/aws-amplify/compare/aws-amplify@0.4.2-unstable.5...aws-amplify@0.4.2-unstable.6) (2018-05-24)

**Note:** Version bump only for package aws-amplify

<a name="0.4.2-unstable.5"></a>

## [0.4.2-unstable.5](https://github.com/aws/aws-amplify/compare/aws-amplify@0.4.2-unstable.4...aws-amplify@0.4.2-unstable.5) (2018-05-24)

**Note:** Version bump only for package aws-amplify

<a name="0.4.2-unstable.4"></a>

## [0.4.2-unstable.4](https://github.com/aws/aws-amplify/compare/aws-amplify@0.4.2-unstable.3...aws-amplify@0.4.2-unstable.4) (2018-05-24)

**Note:** Version bump only for package aws-amplify

<a name="0.4.2-unstable.3"></a>

## [0.4.2-unstable.3](https://github.com/aws/aws-amplify/compare/aws-amplify@0.4.2-unstable.2...aws-amplify@0.4.2-unstable.3) (2018-05-24)

**Note:** Version bump only for package aws-amplify

<a name="0.4.2-unstable.2"></a>

## [0.4.2-unstable.2](https://github.com/aws/aws-amplify/compare/aws-amplify@0.4.2-unstable.1...aws-amplify@0.4.2-unstable.2) (2018-05-24)

**Note:** Version bump only for package aws-amplify

<a name="0.4.2-unstable.1"></a>

## [0.4.2-unstable.1](https://github.com/aws/aws-amplify/compare/aws-amplify@0.4.2-unstable.0...aws-amplify@0.4.2-unstable.1) (2018-05-24)

**Note:** Version bump only for package aws-amplify

<a name="0.4.2-unstable.0"></a>

## [0.4.2-unstable.0](https://github.com/aws/aws-amplify/compare/aws-amplify@0.4.1...aws-amplify@0.4.2-unstable.0) (2018-05-23)

**Note:** Version bump only for package aws-amplify
