# Change Log

## 4.10.4

### Patch Changes

- [#15057](https://github.com/aws-amplify/amplify-js/pull/15057) [`a55ff14`](https://github.com/aws-amplify/amplify-js/commit/a55ff144f07eb83ec110465a2aa85165b0569582) Thanks [@AP24110011695](https://github.com/AP24110011695)! - fix(api-graphql,pubsub): clear ReconnectionMonitor timers when halted synchronously or closed

- Updated dependencies [[`3df2e85`](https://github.com/aws-amplify/amplify-js/commit/3df2e85f3f9d7ca5592498b37bbcc65c2e5066f1)]:
  - @aws-amplify/core@6.19.4

## 4.10.3

### Patch Changes

- [#15027](https://github.com/aws-amplify/amplify-js/pull/15027) [`25ceae1`](https://github.com/aws-amplify/amplify-js/commit/25ceae18b194312291b19288d029bd290679acdf) Thanks [@mark1russell7](https://github.com/mark1russell7)! - fix(api-graphql): when a real-time handshake fails (an ack timeout or a connection_error), clear its ack timer and detach and close its socket, so a late event of that socket does not stop the keep-alive check of the retry socket

- [#15029](https://github.com/aws-amplify/amplify-js/pull/15029) [`c08112f`](https://github.com/aws-amplify/amplify-js/commit/c08112f4b82157b7a1cd6c106298ad227019cf29) Thanks [@osama-rizk](https://github.com/osama-rizk)! - fix(api-graphql): report `Connected` instead of `ConnectedPendingDisconnect` when a real-time connection succeeds on a retry after a connection ack timeout, so a later disconnect triggers an automatic reconnect

- Updated dependencies [[`6b68b55`](https://github.com/aws-amplify/amplify-js/commit/6b68b558c0be783e821383cd63e78421d5cb85ce)]:
  - @aws-amplify/api-rest@4.7.2

## 4.10.2

### Patch Changes

- Updated dependencies [[`c3cbb32`](https://github.com/aws-amplify/amplify-js/commit/c3cbb32eaaf37f9fb104e6a7dd23edef913aebfe), [`88f2d79`](https://github.com/aws-amplify/amplify-js/commit/88f2d79878df66754caf85b7c409df912739f53d)]:
  - @aws-amplify/core@6.19.3
  - @aws-amplify/api-rest@4.7.1

## 4.10.1

### Patch Changes

- Updated dependencies [[`58609d9`](https://github.com/aws-amplify/amplify-js/commit/58609d9e0f6be2600551e8b128bb112c9cf5d333), [`dd20d26`](https://github.com/aws-amplify/amplify-js/commit/dd20d261b135229ad242bb5c1da96f9c01def7d9)]:
  - @aws-amplify/core@6.19.2

## 4.10.0

### Minor Changes

- [#14954](https://github.com/aws-amplify/amplify-js/pull/14954) [`a5e8df2`](https://github.com/aws-amplify/amplify-js/commit/a5e8df2cac13ab5ceb6c54260cef23b116b8dae4) Thanks [@soberm](https://github.com/soberm)! - feat(events): resolve subscription readiness via `channel.subscribe().ready` and add subscription id to the SUBSCRIPTION_ACK Hub event

### Patch Changes

- [#14950](https://github.com/aws-amplify/amplify-js/pull/14950) [`fb070dd`](https://github.com/aws-amplify/amplify-js/commit/fb070dd368d3b585275862125c10f2dafeda1539) Thanks [@soberm](https://github.com/soberm)! - fix(api-graphql): correlate Events publish errors by operation id

  The AppSync Events WebSocket is multiplexed across operations, so a single
  socket carries error frames for many channels at once. A publish promise
  previously rejected on any incoming error frame that carried `data.errors` —
  including `subscribe_error` frames belonging to unrelated operations on other
  channels — causing publishes to fail spuriously.

  Rejection is now gated on `data.id === subscriptionId`, so a publish only
  settles on error frames correlated to its own operation id. Error frames for
  unrelated operations are ignored, while matching `publish_error` frames still
  reject the publish as before.

- [#14951](https://github.com/aws-amplify/amplify-js/pull/14951) [`f87199a`](https://github.com/aws-amplify/amplify-js/commit/f87199a07691cea891499ef8f3d5ada699464a90) Thanks [@soberm](https://github.com/soberm)! - fix(api-graphql): keep Events subscribe authorization errors scoped to a single subscription

  An authorization error on an Events subscribe (for example a per-subscription `util.unauthorized()` deny, surfaced as errorType `Unauthorized`) is no longer treated as a connection-level auth failure. Previously it closed the shared WebSocket, which tore down sibling subscriptions and, for a permanently denied channel, produced an unbounded deny/reconnect loop. The error is now delivered only to the affected subscription; other active subscriptions and the shared socket stay connected. Connection-level `GQL_ERROR` auth failures still trigger a reconnect as before.

  Fixes https://github.com/aws-amplify/amplify-js/issues/14947

- Updated dependencies [[`d8f5356`](https://github.com/aws-amplify/amplify-js/commit/d8f5356d31464c8f1f5e8b0a6a7b0ec800b8d110)]:
  - @aws-amplify/core@6.19.1

## 4.9.0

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

- Updated dependencies [[`736d81d`](https://github.com/aws-amplify/amplify-js/commit/736d81d694b1df633e519881f73d1a942d6ccbe6), [`eda0afa`](https://github.com/aws-amplify/amplify-js/commit/eda0afae7006b437902ad332803831da970abd38)]:
  - @aws-amplify/core@6.19.0
  - @aws-amplify/api-rest@4.7.0

## 4.8.10

### Patch Changes

- Updated dependencies [[`bcdc02b`](https://github.com/aws-amplify/amplify-js/commit/bcdc02ba2a1b9b8e6ab8b384a4586cf9605b41c1)]:
  - @aws-amplify/core@6.18.0

## 4.8.9

### Patch Changes

- Updated dependencies [[`aaeb630`](https://github.com/aws-amplify/amplify-js/commit/aaeb630870119a9b55d24e3e55c17287eb911e93)]:
  - @aws-amplify/core@6.17.0

## 4.8.8

### Patch Changes

- Updated dependencies [[`51a50b1`](https://github.com/aws-amplify/amplify-js/commit/51a50b11e2cc436cb06d59df7ba87119f34bf425)]:
  - @aws-amplify/core@6.16.4

## 4.8.7

### Patch Changes

- [#14788](https://github.com/aws-amplify/amplify-js/pull/14788) [`9fbd3ba`](https://github.com/aws-amplify/amplify-js/commit/9fbd3bae72bbbb00854affc8fdc9b18b13869afd) Thanks [@AdrianoNicolucci](https://github.com/AdrianoNicolucci)! - Remove unused uuid dependency from @aws-amplify/api-graphql, @aws-amplify/interactions, and @aws-amplify/predictions packages. All UUID generation is now consolidated through @aws-amplify/core's amplifyUuid wrapper, addressing security advisory GHSA-w5hq-g745-h8pq.

- Updated dependencies [[`93487ff`](https://github.com/aws-amplify/amplify-js/commit/93487ff0967b8b4f752aca4aacd341052b343177)]:
  - @aws-amplify/core@6.16.3

## 4.8.6

### Patch Changes

- [#14569](https://github.com/aws-amplify/amplify-js/pull/14569) [`03301e8`](https://github.com/aws-amplify/amplify-js/commit/03301e80a0ba5f1728db6ccd404d1e33ebe44485) Thanks [@anivar](https://github.com/anivar)! - fix(api-graphql): trigger WebSocket reconnection on auth errors to restore subscriptions after token expiration

- [#14757](https://github.com/aws-amplify/amplify-js/pull/14757) [`e3b6b96`](https://github.com/aws-amplify/amplify-js/commit/e3b6b96f47d62c3e69013b08629b389cfa5d6d77) Thanks [@bobbor](https://github.com/bobbor)! - chore: bump aws-sdk's to v3.1012.0

- Updated dependencies [[`e3b6b96`](https://github.com/aws-amplify/amplify-js/commit/e3b6b96f47d62c3e69013b08629b389cfa5d6d77)]:
  - @aws-amplify/core@6.16.2
  - @aws-amplify/api-rest@4.6.4

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [4.8.5](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@4.8.4...@aws-amplify/api-graphql@4.8.5) (2026-02-05)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [4.8.4](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@4.8.3...@aws-amplify/api-graphql@4.8.4) (2026-01-22)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [4.8.3](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@4.8.2...@aws-amplify/api-graphql@4.8.3) (2026-01-15)

### Bug Fixes

- update AWS SDK packages to resolve @smithy/config-resolver ([#14667](https://github.com/aws-amplify/amplify-js/issues/14667)) ([fb5e0bc](https://github.com/aws-amplify/amplify-js/commit/fb5e0bc706bb05ac374f456a27a650af49f87c40))

## [4.8.2](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@4.8.1...@aws-amplify/api-graphql@4.8.2) (2025-12-10)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [4.8.1](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@4.8.0...@aws-amplify/api-graphql@4.8.1) (2025-11-06)

**Note:** Version bump only for package @aws-amplify/api-graphql

# [4.8.0](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@4.7.22...@aws-amplify/api-graphql@4.8.0) (2025-09-29)

### Features

- **rtn-passkeys:** add rtn passkeys ([#14489](https://github.com/aws-amplify/amplify-js/issues/14489)) ([ac06885](https://github.com/aws-amplify/amplify-js/commit/ac06885a8f2a13365fe1ff26bfd54891f9ad4a45)), closes [#14390](https://github.com/aws-amplify/amplify-js/issues/14390) [#14391](https://github.com/aws-amplify/amplify-js/issues/14391)

## [4.7.22](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@4.7.21...@aws-amplify/api-graphql@4.7.22) (2025-09-11)

### Bug Fixes

- account for EVENT_SUBSCRIBE_ERROR in AppSync ([#14491](https://github.com/aws-amplify/amplify-js/issues/14491)) ([95b9ae0](https://github.com/aws-amplify/amplify-js/commit/95b9ae075382dcedb6d1e1e39a973dfbb0016eae))

## [4.7.21](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@4.7.20...@aws-amplify/api-graphql@4.7.21) (2025-08-06)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [4.7.20](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@4.7.19...@aws-amplify/api-graphql@4.7.20) (2025-07-23)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [4.7.19](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@4.7.18...@aws-amplify/api-graphql@4.7.19) (2025-07-03)

### Bug Fixes

- error building expo application ([#14436](https://github.com/aws-amplify/amplify-js/issues/14436)) ([f14dc87](https://github.com/aws-amplify/amplify-js/commit/f14dc873a05030fd3e98400451a82bf7d509c3d4))

## [4.7.18](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@4.7.17...@aws-amplify/api-graphql@4.7.18) (2025-07-02)

### Bug Fixes

- await AppSyncEvent WebSocket connection establishment ([0f4ab3c](https://github.com/aws-amplify/amplify-js/commit/0f4ab3c8a436e29e89964c0d8452558cf0a0744c))
- verify the socket status to be CONNECTING in test ([c946cf7](https://github.com/aws-amplify/amplify-js/commit/c946cf7a09d47a9e74f5d81743d36a2ebbc82207))

## [4.7.17](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@4.7.16...@aws-amplify/api-graphql@4.7.17) (2025-06-17)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [4.7.16](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@4.7.15...@aws-amplify/api-graphql@4.7.16) (2025-05-27)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [4.7.15](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@4.7.14...@aws-amplify/api-graphql@4.7.15) (2025-04-28)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [4.7.14](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@4.7.13...@aws-amplify/api-graphql@4.7.14) (2025-04-21)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [4.7.13](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@4.7.12...@aws-amplify/api-graphql@4.7.13) (2025-04-09)

### Bug Fixes

- (14277) Unable to override options when calling `events.connect` and `subscribe` ([#14278](https://github.com/aws-amplify/amplify-js/issues/14278)) ([db70f7b](https://github.com/aws-amplify/amplify-js/commit/db70f7be22711c6bf03fe68d7d3d3d93070d9a85))

## [4.7.12](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@4.7.11...@aws-amplify/api-graphql@4.7.12) (2025-03-28)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [4.7.11](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@4.7.10...@aws-amplify/api-graphql@4.7.11) (2025-03-25)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [4.7.10](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@4.7.9...@aws-amplify/api-graphql@4.7.10) (2025-03-21)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [4.7.9](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@4.7.8...@aws-amplify/api-graphql@4.7.9) (2025-03-14)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [4.7.8](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@4.7.7...@aws-amplify/api-graphql@4.7.8) (2025-03-07)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [4.7.7](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@4.7.6...@aws-amplify/api-graphql@4.7.7) (2025-03-05)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [4.7.6](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@4.7.5...@aws-amplify/api-graphql@4.7.6) (2025-02-27)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [4.7.5](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@4.7.4...@aws-amplify/api-graphql@4.7.5) (2025-02-20)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [4.7.4](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@4.7.3...@aws-amplify/api-graphql@4.7.4) (2025-02-12)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [4.7.3](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@4.7.2...@aws-amplify/api-graphql@4.7.3) (2025-02-04)

### Bug Fixes

- **api-graphql:** Data messages should maintain the keep alive status ([#14164](https://github.com/aws-amplify/amplify-js/issues/14164)) ([8b489d1](https://github.com/aws-amplify/amplify-js/commit/8b489d1667c67741cbc1111b0a52d10996aa857d))

## [4.7.2](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@4.7.1...@aws-amplify/api-graphql@4.7.2) (2025-01-24)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [4.7.1](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@4.7.0...@aws-amplify/api-graphql@4.7.1) (2025-01-14)

**Note:** Version bump only for package @aws-amplify/api-graphql

# [4.7.0](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@4.6.7...@aws-amplify/api-graphql@4.7.0) (2025-01-03)

### Features

- **api:** add custom endpoint support to API ([#14086](https://github.com/aws-amplify/amplify-js/issues/14086)) ([ca2e4b8](https://github.com/aws-amplify/amplify-js/commit/ca2e4b87a456dfe9a027e49bdcd912a2cba8e59d))

## [4.6.7](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@4.6.6...@aws-amplify/api-graphql@4.6.7) (2024-12-19)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [4.6.6](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@4.6.5...@aws-amplify/api-graphql@4.6.6) (2024-12-12)

### Bug Fixes

- Typescript errors ([#14037](https://github.com/aws-amplify/amplify-js/issues/14037)) ([c72e72a](https://github.com/aws-amplify/amplify-js/commit/c72e72ad038bb436287b984a98ad7eb992664be6))

## [4.6.5](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@4.6.4...@aws-amplify/api-graphql@4.6.5) (2024-12-03)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [4.6.4](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@4.6.3...@aws-amplify/api-graphql@4.6.4) (2024-12-03)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [4.6.3](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@4.6.2...@aws-amplify/api-graphql@4.6.3) (2024-11-25)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [4.6.2](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@4.6.1...@aws-amplify/api-graphql@4.6.2) (2024-11-20)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [4.6.1](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@4.6.0...@aws-amplify/api-graphql@4.6.1) (2024-11-13)

**Note:** Version bump only for package @aws-amplify/api-graphql

# [4.6.0](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@4.5.1...@aws-amplify/api-graphql@4.6.0) (2024-11-12)

### Bug Fixes

- **api-graphql:** close WS on events.closeAll ([#13989](https://github.com/aws-amplify/amplify-js/issues/13989)) ([168ecff](https://github.com/aws-amplify/amplify-js/commit/168ecff80ede7c92a2a443471061237f250b1fcd))
- **api-graphql:** events ws connect sig ([#14003](https://github.com/aws-amplify/amplify-js/issues/14003)) ([4606279](https://github.com/aws-amplify/amplify-js/commit/460627966350c67db890dd908e882885e93624a7))

### Features

- **api-graphql:** return entire payload in callback ([#13980](https://github.com/aws-amplify/amplify-js/issues/13980)) ([d6eede3](https://github.com/aws-amplify/amplify-js/commit/d6eede3a68df1e6c49927e62ce0b73d6db615a8a))

## [4.5.1](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@4.5.0...@aws-amplify/api-graphql@4.5.1) (2024-10-31)

**Note:** Version bump only for package @aws-amplify/api-graphql

# [4.5.0](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@4.4.3...@aws-amplify/api-graphql@4.5.0) (2024-10-29)

### Bug Fixes

- **api-graphql:** events url pattern; non-retryable error handling ([#13970](https://github.com/aws-amplify/amplify-js/issues/13970)) ([e0fdeb7](https://github.com/aws-amplify/amplify-js/commit/e0fdeb7bcbb24822607267b08b2919af5e73f2db))

### Features

- **data:** events client ([#13923](https://github.com/aws-amplify/amplify-js/issues/13923)) ([847fb51](https://github.com/aws-amplify/amplify-js/commit/847fb51acee1ee8585503625a6f73d67265217d0))

## [4.4.3](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@4.4.2...@aws-amplify/api-graphql@4.4.3) (2024-10-25)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [4.4.2](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@4.4.1...@aws-amplify/api-graphql@4.4.2) (2024-10-21)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [4.4.1](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@4.4.0...@aws-amplify/api-graphql@4.4.1) (2024-10-15)

**Note:** Version bump only for package @aws-amplify/api-graphql

# [4.4.0](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@4.3.3...@aws-amplify/api-graphql@4.4.0) (2024-10-05)

### Features

- Add ability to override api user agent with granular actions ([d95573e](https://github.com/aws-amplify/amplify-js/commit/d95573e071870cd824268082ad0e0730d6699a36))

## [4.3.3](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@4.3.2...@aws-amplify/api-graphql@4.3.3) (2024-09-30)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [4.3.2](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@4.3.1...@aws-amplify/api-graphql@4.3.2) (2024-09-17)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [4.3.1](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@4.3.0...@aws-amplify/api-graphql@4.3.1) (2024-09-16)

**Note:** Version bump only for package @aws-amplify/api-graphql

# [4.3.0](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@4.2.1...@aws-amplify/api-graphql@4.3.0) (2024-09-04)

### Features

- **api-graphql:** pass authToken via subprotocol ([#13727](https://github.com/aws-amplify/amplify-js/issues/13727)) ([ced891c](https://github.com/aws-amplify/amplify-js/commit/ced891c2e4f6b0f1fdeaf44ab80cae9d585b6d15))

## [4.2.1](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@4.2.0...@aws-amplify/api-graphql@4.2.1) (2024-09-03)

**Note:** Version bump only for package @aws-amplify/api-graphql

# [4.2.0](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@4.1.15...@aws-amplify/api-graphql@4.2.0) (2024-08-26)

### Features

- **api-graphql:** AppSync realtime - include custom headers as query string params ([#13735](https://github.com/aws-amplify/amplify-js/issues/13735)) ([5647497](https://github.com/aws-amplify/amplify-js/commit/56474971f45821d5049f9e8bc7ecbfc7810ea093))

## [4.1.15](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@4.1.14...@aws-amplify/api-graphql@4.1.15) (2024-08-21)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [4.1.14](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@4.1.13...@aws-amplify/api-graphql@4.1.14) (2024-08-15)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [4.1.13](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@4.1.12...@aws-amplify/api-graphql@4.1.13) (2024-08-07)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [4.1.12](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@4.1.11...@aws-amplify/api-graphql@4.1.12) (2024-08-05)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [4.1.11](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@4.1.10...@aws-amplify/api-graphql@4.1.11) (2024-07-23)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [4.1.10](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@4.1.9...@aws-amplify/api-graphql@4.1.10) (2024-07-22)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [4.1.9](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@4.1.8...@aws-amplify/api-graphql@4.1.9) (2024-07-19)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [4.1.8](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@4.1.7...@aws-amplify/api-graphql@4.1.8) (2024-07-08)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [4.1.7](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@4.1.6...@aws-amplify/api-graphql@4.1.7) (2024-06-24)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [4.1.6](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@4.1.5...@aws-amplify/api-graphql@4.1.6) (2024-06-07)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [4.1.5](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@4.1.4...@aws-amplify/api-graphql@4.1.5) (2024-06-04)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [4.1.4](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@4.1.3...@aws-amplify/api-graphql@4.1.4) (2024-05-23)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [4.1.3](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@4.1.2...@aws-amplify/api-graphql@4.1.3) (2024-05-23)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [4.1.2](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@4.1.1...@aws-amplify/api-graphql@4.1.2) (2024-05-13)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [4.1.1](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@4.1.0...@aws-amplify/api-graphql@4.1.1) (2024-05-07)

**Note:** Version bump only for package @aws-amplify/api-graphql

# [4.1.0](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@4.0.30...@aws-amplify/api-graphql@4.1.0) (2024-04-29)

### Features

- **api-graphql:** alias authMode identityPool -> iam ([#13299](https://github.com/aws-amplify/amplify-js/issues/13299)) ([a5d176b](https://github.com/aws-amplify/amplify-js/commit/a5d176b3c9ec1cecd265740e8b4579327ef98e1f))

## [4.0.30](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@4.0.29...@aws-amplify/api-graphql@4.0.30) (2024-04-26)

### Bug Fixes

- **data:** tests for error response fix ([#13279](https://github.com/aws-amplify/amplify-js/issues/13279)) ([1aef1ee](https://github.com/aws-amplify/amplify-js/commit/1aef1ee0e65d1489e4d86d19a6d017f852f3bafd))

## [4.0.29](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@4.0.28...@aws-amplify/api-graphql@4.0.29) (2024-04-22)

### Bug Fixes

- **api-graphql:** incorrect custom selection set for nested model.model.customType ([#13216](https://github.com/aws-amplify/amplify-js/issues/13216)) ([390c159](https://github.com/aws-amplify/amplify-js/commit/390c159cd976b744701d504a9d3929e80f7e2b72))
- **api-graphql:** incorrect list sk arg type ([#13249](https://github.com/aws-amplify/amplify-js/issues/13249)) ([f37faeb](https://github.com/aws-amplify/amplify-js/commit/f37faebacddeed66ce5bc1d7f78b8d1d46aecb17))

## [4.0.28](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@4.0.27...@aws-amplify/api-graphql@4.0.28) (2024-04-09)

**Note:** Version bump only for package @aws-amplify/api-graphql

## 4.0.27 (2024-04-02)

**Note:** Version bump only for package @aws-amplify/api-graphql

## 4.0.26 (2024-04-01)

**Note:** Version bump only for package @aws-amplify/api-graphql

## 4.0.25 (2024-03-30)

**Note:** Version bump only for package @aws-amplify/api-graphql

## 4.0.24 (2024-03-29)

**Note:** Version bump only for package @aws-amplify/api-graphql

## 4.0.23 (2024-03-25)

**Note:** Version bump only for package @aws-amplify/api-graphql

## 4.0.22 (2024-03-25)

**Note:** Version bump only for package @aws-amplify/api-graphql

## 4.0.21 (2024-03-19)

**Note:** Version bump only for package @aws-amplify/api-graphql

## 4.0.20 (2024-03-11)

**Note:** Version bump only for package @aws-amplify/api-graphql

## 4.0.19 (2024-03-05)

**Note:** Version bump only for package @aws-amplify/api-graphql

## 4.0.18 (2024-02-27)

**Note:** Version bump only for package @aws-amplify/api-graphql

## 4.0.17 (2024-02-19)

### Reverts

- Revert "chore(release): Publish" (#13027) ([f6f4f42](https://github.com/aws-amplify/amplify-js/commit/f6f4f42befa04ed3c1502fa0adf17c6700abfddf)), closes [#13027](https://github.com/aws-amplify/amplify-js/issues/13027)

## 4.0.16 (2024-02-09)

**Note:** Version bump only for package @aws-amplify/api-graphql

## 4.0.15 (2024-02-06)

**Note:** Version bump only for package @aws-amplify/api-graphql

## 4.0.14 (2024-02-01)

**Note:** Version bump only for package @aws-amplify/api-graphql

## 4.0.13 (2024-01-22)

**Note:** Version bump only for package @aws-amplify/api-graphql

## 4.0.12 (2024-01-12)

**Note:** Version bump only for package @aws-amplify/api-graphql

## 4.0.11 (2024-01-10)

**Note:** Version bump only for package @aws-amplify/api-graphql

## 4.0.10 (2024-01-04)

**Note:** Version bump only for package @aws-amplify/api-graphql

## 4.0.9 (2023-12-22)

**Note:** Version bump only for package @aws-amplify/api-graphql

## 4.0.8 (2023-12-18)

**Note:** Version bump only for package @aws-amplify/api-graphql

## 4.0.7 (2023-12-12)

**Note:** Version bump only for package @aws-amplify/api-graphql

## 4.0.6 (2023-12-05)

**Note:** Version bump only for package @aws-amplify/api-graphql

## 4.0.5 (2023-11-22)

**Note:** Version bump only for package @aws-amplify/api-graphql

## 4.0.4 (2023-11-20)

**Note:** Version bump only for package @aws-amplify/api-graphql

## 4.0.3 (2023-11-16)

**Note:** Version bump only for package @aws-amplify/api-graphql

## 4.0.2 (2023-11-13)

**Note:** Version bump only for package @aws-amplify/api-graphql

## 3.4.10 (2023-08-23)

**Note:** Version bump only for package @aws-amplify/api-graphql

## 3.4.9 (2023-08-22)

**Note:** Version bump only for package @aws-amplify/api-graphql

## 3.4.8 (2023-08-17)

**Note:** Version bump only for package @aws-amplify/api-graphql

## 3.4.7 (2023-08-10)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [3.4.6](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@3.4.5...@aws-amplify/api-graphql@3.4.6) (2023-07-31)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [3.4.5](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@3.4.4...@aws-amplify/api-graphql@3.4.5) (2023-07-20)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [3.4.4](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@3.4.3...@aws-amplify/api-graphql@3.4.4) (2023-07-13)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [3.4.3](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@3.4.2...@aws-amplify/api-graphql@3.4.3) (2023-06-28)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [3.4.2](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@3.4.1...@aws-amplify/api-graphql@3.4.2) (2023-06-27)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [3.4.1](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@3.4.0...@aws-amplify/api-graphql@3.4.1) (2023-06-21)

### Bug Fixes

- Update getAmplifyUserAgent to retain original interface ([#11535](https://github.com/aws-amplify/amplify-js/issues/11535)) ([dc84cc8](https://github.com/aws-amplify/amplify-js/commit/dc84cc8bfa7811b5f4f8ac2f7e5ea1b5edc54fe1))

# [3.4.0](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@3.3.1...@aws-amplify/api-graphql@3.4.0) (2023-06-20)

### Bug Fixes

- PR comments ([#11520](https://github.com/aws-amplify/amplify-js/issues/11520)) ([1ca73b1](https://github.com/aws-amplify/amplify-js/commit/1ca73b1431d4bb737890ac95004f10c3e572ba8b))

### Features

- **core:** API detection for 8 framework targets ([#11384](https://github.com/aws-amplify/amplify-js/issues/11384)) ([388f207](https://github.com/aws-amplify/amplify-js/commit/388f2074db0640f2d22aa7cd1a44d8eb8f2301d2))
- Custom user agent improvements for Storage ([#11425](https://github.com/aws-amplify/amplify-js/issues/11425)) ([fd04df4](https://github.com/aws-amplify/amplify-js/commit/fd04df40b6a07a864e2ded443a53f3efdf74931f))
- user agent enhancements - cross-category api>api-graphql>pubsub ([#11368](https://github.com/aws-amplify/amplify-js/issues/11368)) ([a88dda2](https://github.com/aws-amplify/amplify-js/commit/a88dda202919aa1d4dc2af48f33c3533d8626261))
- user agent enhancements: part1 core ([#11121](https://github.com/aws-amplify/amplify-js/issues/11121)) ([66d1fb5](https://github.com/aws-amplify/amplify-js/commit/66d1fb5a7c3d82621ce9a8c1e880fe81573387ba))

## [3.3.1](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@3.3.0...@aws-amplify/api-graphql@3.3.1) (2023-06-14)

**Note:** Version bump only for package @aws-amplify/api-graphql

# [3.3.0](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@3.2.1...@aws-amplify/api-graphql@3.3.0) (2023-06-05)

### Bug Fixes

- address feedbacks ([2d6eecf](https://github.com/aws-amplify/amplify-js/commit/2d6eecfa4763a6cfb6aeaabedd49a530c6420dcd))

### Features

- **clients:** cognito identity client ([#11213](https://github.com/aws-amplify/amplify-js/issues/11213)) ([67e4017](https://github.com/aws-amplify/amplify-js/commit/67e40171385f02d0c9448fdc3e036d63e009ea34))
- **clients:** support CN partition by adding DNS suffix resolver ([#11311](https://github.com/aws-amplify/amplify-js/issues/11311)) ([9de2975](https://github.com/aws-amplify/amplify-js/commit/9de297519fdbaaf1e9b4ae98f12aed4137400222))

## [3.2.1](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@3.2.0...@aws-amplify/api-graphql@3.2.1) (2023-05-27)

**Note:** Version bump only for package @aws-amplify/api-graphql

# [3.2.0](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@3.1.19...@aws-amplify/api-graphql@3.2.0) (2023-05-12)

### Features

- **core:** refactor signer implementation to remove polyfill ([#11319](https://github.com/aws-amplify/amplify-js/issues/11319)) ([1603af3](https://github.com/aws-amplify/amplify-js/commit/1603af38ea7faa163f7fcb92fd09c056454c8a0a)), closes [#11273](https://github.com/aws-amplify/amplify-js/issues/11273) [#11307](https://github.com/aws-amplify/amplify-js/issues/11307) [#11310](https://github.com/aws-amplify/amplify-js/issues/11310) [#11120](https://github.com/aws-amplify/amplify-js/issues/11120) [#11320](https://github.com/aws-amplify/amplify-js/issues/11320)

## [3.1.19](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@3.1.18...@aws-amplify/api-graphql@3.1.19) (2023-05-04)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [3.1.18](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@3.1.17...@aws-amplify/api-graphql@3.1.18) (2023-04-27)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [3.1.17](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@3.1.16...@aws-amplify/api-graphql@3.1.17) (2023-04-20)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [3.1.16](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@3.1.15...@aws-amplify/api-graphql@3.1.16) (2023-04-18)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [3.1.15](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@3.1.14...@aws-amplify/api-graphql@3.1.15) (2023-04-13)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [3.1.14](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@3.1.13...@aws-amplify/api-graphql@3.1.14) (2023-04-12)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [3.1.13](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@3.1.12...@aws-amplify/api-graphql@3.1.13) (2023-04-06)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [3.1.12](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@3.1.11...@aws-amplify/api-graphql@3.1.12) (2023-04-04)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [3.1.11](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@3.1.10...@aws-amplify/api-graphql@3.1.11) (2023-03-30)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [3.1.10](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@3.1.9...@aws-amplify/api-graphql@3.1.10) (2023-03-23)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [3.1.9](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@3.1.8...@aws-amplify/api-graphql@3.1.9) (2023-03-21)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [3.1.8](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@3.1.7...@aws-amplify/api-graphql@3.1.8) (2023-03-16)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [3.1.7](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@3.1.6...@aws-amplify/api-graphql@3.1.7) (2023-03-13)

### Bug Fixes

- Run ts coverage check with test ([#11047](https://github.com/aws-amplify/amplify-js/issues/11047)) ([430bedf](https://github.com/aws-amplify/amplify-js/commit/430bedfd0d0618bd0093b488233521356feef787))

## [3.1.6](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@3.1.5...@aws-amplify/api-graphql@3.1.6) (2023-03-08)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [3.1.5](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@3.1.4...@aws-amplify/api-graphql@3.1.5) (2023-03-06)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [3.1.4](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@3.1.3...@aws-amplify/api-graphql@3.1.4) (2023-02-24)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [3.1.3](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@3.1.2...@aws-amplify/api-graphql@3.1.3) (2023-02-16)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [3.1.2](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@3.1.1...@aws-amplify/api-graphql@3.1.2) (2023-02-09)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [3.1.1](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@3.1.0...@aws-amplify/api-graphql@3.1.1) (2023-02-08)

**Note:** Version bump only for package @aws-amplify/api-graphql

# [3.1.0](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@3.0.11...@aws-amplify/api-graphql@3.1.0) (2023-01-30)

### Features

- allow withCredentials on graphql requests ([#10796](https://github.com/aws-amplify/amplify-js/issues/10796)) ([8733026](https://github.com/aws-amplify/amplify-js/commit/8733026695ebe46309f8314696b6e11b51d28e61))

## [3.0.11](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@3.0.10...@aws-amplify/api-graphql@3.0.11) (2023-01-19)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [3.0.10](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@3.0.9...@aws-amplify/api-graphql@3.0.10) (2023-01-13)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [3.0.9](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@3.0.8...@aws-amplify/api-graphql@3.0.9) (2023-01-10)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [3.0.8](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@3.0.7...@aws-amplify/api-graphql@3.0.8) (2022-12-27)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [3.0.7](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@3.0.6...@aws-amplify/api-graphql@3.0.7) (2022-12-16)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [3.0.6](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@3.0.5...@aws-amplify/api-graphql@3.0.6) (2022-12-15)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [3.0.5](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@3.0.4...@aws-amplify/api-graphql@3.0.5) (2022-12-06)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [3.0.4](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@3.0.3...@aws-amplify/api-graphql@3.0.4) (2022-11-23)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [3.0.3](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@3.0.2...@aws-amplify/api-graphql@3.0.3) (2022-11-19)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [3.0.2](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@3.0.1...@aws-amplify/api-graphql@3.0.2) (2022-11-16)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [3.0.1](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@3.0.0...@aws-amplify/api-graphql@3.0.1) (2022-11-11)

**Note:** Version bump only for package @aws-amplify/api-graphql

# [3.0.0](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@2.3.25...@aws-amplify/api-graphql@3.0.0) (2022-11-09)

### Bug Fixes

- Standardize `cache` named export to preserve interoperability with RN ([#10546](https://github.com/aws-amplify/amplify-js/issues/10546)) ([20b096b](https://github.com/aws-amplify/amplify-js/commit/20b096b1a34e6a102d08dabcedb38772f3a6caf7))

### Features

- Remove (most) default exports ([10461](https://github.com/aws-amplify/amplify-js/pull/10461))
- Setup tslib & importHelpers to improve bundle size ([#10435](https://github.com/aws-amplify/amplify-js/pull/10435))
- add a typescript coverage report mechanism ([#10551](https://github.com/aws-amplify/amplify-js/issues/10551)) ([8e8df55](https://github.com/aws-amplify/amplify-js/commit/8e8df55b449f8bae2fe962fe282613d1b818cc5a)), closes [#10379](https://github.com/aws-amplify/amplify-js/issues/10379)

## [2.3.24](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@2.3.23...@aws-amplify/api-graphql@2.3.24) (2022-10-27)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [2.3.23](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@2.3.22...@aws-amplify/api-graphql@2.3.23) (2022-10-26)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [2.3.22](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@2.3.21...@aws-amplify/api-graphql@2.3.22) (2022-10-25)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [2.3.21](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@2.3.20...@aws-amplify/api-graphql@2.3.21) (2022-10-14)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [2.3.20](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@2.3.19...@aws-amplify/api-graphql@2.3.20) (2022-10-14)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [2.3.19](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@2.3.17...@aws-amplify/api-graphql@2.3.19) (2022-09-30)

### Bug Fixes

- **api-graphql:** use named PubSub export ([#10344](https://github.com/aws-amplify/amplify-js/issues/10344)) ([3798cea](https://github.com/aws-amplify/amplify-js/commit/3798cea4d015f245e3b1a8008feb42d35850b860))

## [2.3.18](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@2.3.17...@aws-amplify/api-graphql@2.3.18) (2022-09-20)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [2.3.17](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@2.3.16...@aws-amplify/api-graphql@2.3.17) (2022-09-08)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [2.3.16](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@2.3.15...@aws-amplify/api-graphql@2.3.16) (2022-09-01)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [2.3.15](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@2.3.14...@aws-amplify/api-graphql@2.3.15) (2022-08-23)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [2.3.14](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@2.3.13...@aws-amplify/api-graphql@2.3.14) (2022-08-18)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [2.3.13](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@2.3.12...@aws-amplify/api-graphql@2.3.13) (2022-08-16)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [2.3.12](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@2.3.11...@aws-amplify/api-graphql@2.3.12) (2022-08-01)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [2.3.11](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@2.3.10...@aws-amplify/api-graphql@2.3.11) (2022-07-28)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [2.3.10](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@2.3.9...@aws-amplify/api-graphql@2.3.10) (2022-07-21)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [2.3.9](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@2.3.8...@aws-amplify/api-graphql@2.3.9) (2022-07-07)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [2.3.8](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@2.3.7...@aws-amplify/api-graphql@2.3.8) (2022-06-18)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [2.3.7](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@2.3.6...@aws-amplify/api-graphql@2.3.7) (2022-06-15)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [2.3.6](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@2.3.5...@aws-amplify/api-graphql@2.3.6) (2022-05-24)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [2.3.5](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@2.3.4...@aws-amplify/api-graphql@2.3.5) (2022-05-23)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [2.3.4](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@2.3.3...@aws-amplify/api-graphql@2.3.4) (2022-05-12)

### Bug Fixes

- **@aws-amplify/api:** graphql API.cancel fix ([#9578](https://github.com/aws-amplify/amplify-js/issues/9578)) ([a9ae27f](https://github.com/aws-amplify/amplify-js/commit/a9ae27f65e1a782321c0be87556f92d2ee432352))

## [2.3.3](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@2.3.2...@aws-amplify/api-graphql@2.3.3) (2022-05-03)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [2.3.2](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@2.3.1...@aws-amplify/api-graphql@2.3.2) (2022-04-14)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [2.3.1](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@2.3.0...@aws-amplify/api-graphql@2.3.1) (2022-04-04)

**Note:** Version bump only for package @aws-amplify/api-graphql

# [2.3.0](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@2.2.24...@aws-amplify/api-graphql@2.3.0) (2022-03-28)

### Features

- PubSub Add Options objects for all Providers and fix: Spelling error and deprecation of old exports ([#9683](https://github.com/aws-amplify/amplify-js/issues/9683)) ([b535af2](https://github.com/aws-amplify/amplify-js/commit/b535af2133b5460c6e8e2fcfd89e1fe235872c27))

## [2.2.24](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@2.2.23...@aws-amplify/api-graphql@2.2.24) (2022-03-22)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [2.2.23](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@2.2.22...@aws-amplify/api-graphql@2.2.23) (2022-03-10)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [2.2.22](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@2.2.21...@aws-amplify/api-graphql@2.2.22) (2022-02-28)

### Bug Fixes

- **@aws-amplify/api:** Improve API.graphql return type ([#9197](https://github.com/aws-amplify/amplify-js/issues/9197)) ([9a0531b](https://github.com/aws-amplify/amplify-js/commit/9a0531b11e9eb6659d36ca0c51c642b3d947f63c))

## [2.2.21](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@2.2.20...@aws-amplify/api-graphql@2.2.21) (2022-02-03)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [2.2.20](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@2.2.19...@aws-amplify/api-graphql@2.2.20) (2022-01-27)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [2.2.19](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@2.2.18...@aws-amplify/api-graphql@2.2.19) (2022-01-07)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [2.2.18](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@2.2.17...@aws-amplify/api-graphql@2.2.18) (2021-12-16)

### Bug Fixes

- **@aws-amplify/api-graphql:** Fix webpack build ([#9358](https://github.com/aws-amplify/amplify-js/issues/9358)) ([73587d7](https://github.com/aws-amplify/amplify-js/commit/73587d78fc4feba39d5a527bfe2c790935653fd3))

## [2.2.17](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@2.2.16...@aws-amplify/api-graphql@2.2.17) (2021-12-03)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [2.2.16](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@2.2.15...@aws-amplify/api-graphql@2.2.16) (2021-12-02)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [2.2.15](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@2.2.14...@aws-amplify/api-graphql@2.2.15) (2021-11-18)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [2.2.14](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@2.2.13...@aws-amplify/api-graphql@2.2.14) (2021-11-16)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [2.2.13](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@2.2.12...@aws-amplify/api-graphql@2.2.13) (2021-11-12)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [2.2.12](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@2.2.11...@aws-amplify/api-graphql@2.2.12) (2021-11-09)

### Reverts

- uuid dependency upgrade ([#9159](https://github.com/aws-amplify/amplify-js/issues/9159)) ([4ef8aa9](https://github.com/aws-amplify/amplify-js/commit/4ef8aa9c7c25dbe921fd02b6205b8defb93fbaec))

## [2.2.11](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@2.2.10...@aws-amplify/api-graphql@2.2.11) (2021-10-28)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [2.2.10](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@2.2.9...@aws-amplify/api-graphql@2.2.10) (2021-10-21)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [2.2.9](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@2.2.8...@aws-amplify/api-graphql@2.2.9) (2021-10-07)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [2.2.8](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@2.2.7...@aws-amplify/api-graphql@2.2.8) (2021-09-30)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [2.2.7](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@2.2.6...@aws-amplify/api-graphql@2.2.7) (2021-09-24)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [2.2.6](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@2.2.5...@aws-amplify/api-graphql@2.2.6) (2021-09-22)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [2.2.5](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@2.2.4...@aws-amplify/api-graphql@2.2.5) (2021-09-17)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [2.2.4](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@2.2.3...@aws-amplify/api-graphql@2.2.4) (2021-09-09)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [2.2.3](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@2.2.2...@aws-amplify/api-graphql@2.2.3) (2021-09-07)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [2.2.2](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@2.2.1...@aws-amplify/api-graphql@2.2.2) (2021-09-04)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [2.2.1](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@2.2.0...@aws-amplify/api-graphql@2.2.1) (2021-09-02)

**Note:** Version bump only for package @aws-amplify/api-graphql

# [2.2.0](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@2.1.2...@aws-amplify/api-graphql@2.2.0) (2021-08-26)

### Features

- **@aws-amplify/api-graphql:** Add support for string 'authmode' values in TypeScript based apps ([#8799](https://github.com/aws-amplify/amplify-js/issues/8799)) ([f1dc4a2](https://github.com/aws-amplify/amplify-js/commit/f1dc4a24330bb41295621aaf47f6c4e26828fea5))

## [2.1.2](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@2.1.1...@aws-amplify/api-graphql@2.1.2) (2021-08-19)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [2.1.1](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@2.1.0...@aws-amplify/api-graphql@2.1.1) (2021-08-12)

**Note:** Version bump only for package @aws-amplify/api-graphql

# [2.1.0](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@2.0.7...@aws-amplify/api-graphql@2.1.0) (2021-07-28)

### Features

- **@aws-amplify/api:** support lambda authorizers ([aba3d2a](https://github.com/aws-amplify/amplify-js/commit/aba3d2aec7e7c9ad8701b345ab94d796b2bdb897))
- **@aws-amplify/datastore:** support lambda authorizers ([52d43cc](https://github.com/aws-amplify/amplify-js/commit/52d43cc73b459148f1ae81ab81d3a5365a4457e3))

## [2.0.7](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@2.0.6...@aws-amplify/api-graphql@2.0.7) (2021-07-22)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [2.0.6](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@2.0.5...@aws-amplify/api-graphql@2.0.6) (2021-07-16)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [2.0.5](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@2.0.4...@aws-amplify/api-graphql@2.0.5) (2021-07-08)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [2.0.4](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@2.0.3...@aws-amplify/api-graphql@2.0.4) (2021-06-24)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [2.0.3](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@2.0.2...@aws-amplify/api-graphql@2.0.3) (2021-06-18)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [2.0.2](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@2.0.1...@aws-amplify/api-graphql@2.0.2) (2021-06-10)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [2.0.1](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@1.3.2...@aws-amplify/api-graphql@2.0.1) (2021-05-26)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [1.3.2](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@1.3.1...@aws-amplify/api-graphql@1.3.2) (2021-05-14)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [1.3.1](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@1.3.0...@aws-amplify/api-graphql@1.3.1) (2021-05-11)

**Note:** Version bump only for package @aws-amplify/api-graphql

# [1.3.0](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@1.2.30...@aws-amplify/api-graphql@1.3.0) (2021-05-06)

### Features

- **@aws-amplify/datastore:** DataStore - Multi-Auth ([#8008](https://github.com/aws-amplify/amplify-js/issues/8008)) ([dedd564](https://github.com/aws-amplify/amplify-js/commit/dedd5641dfcfce209433088fe9570874cd810997))

## [1.2.30](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@1.2.29...@aws-amplify/api-graphql@1.2.30) (2021-04-15)

### Bug Fixes

- **@aws-amplify/datastore:** Retry mutation after GraphQL request timeout due to bad network condition. ([#6542](https://github.com/aws-amplify/amplify-js/issues/6542)) ([9fe6b7f](https://github.com/aws-amplify/amplify-js/commit/9fe6b7fa58aadb061a742b32c6a9cc1fd76dae6d))

## [1.2.29](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@1.2.28...@aws-amplify/api-graphql@1.2.29) (2021-03-25)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [1.2.28](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@1.2.27...@aws-amplify/api-graphql@1.2.28) (2021-03-18)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [1.2.27](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@1.2.26...@aws-amplify/api-graphql@1.2.27) (2021-03-12)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [1.2.26](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@1.2.25...@aws-amplify/api-graphql@1.2.26) (2021-03-08)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [1.2.25](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@1.2.24...@aws-amplify/api-graphql@1.2.25) (2021-03-03)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [1.2.24](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@1.2.23...@aws-amplify/api-graphql@1.2.24) (2021-02-25)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [1.2.23](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@1.2.22...@aws-amplify/api-graphql@1.2.23) (2021-02-18)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [1.2.22](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@1.2.21...@aws-amplify/api-graphql@1.2.22) (2021-02-15)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [1.2.21](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@1.2.20...@aws-amplify/api-graphql@1.2.21) (2021-02-09)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [1.2.20](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@1.2.19...@aws-amplify/api-graphql@1.2.20) (2021-02-03)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [1.2.19](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@1.2.18...@aws-amplify/api-graphql@1.2.19) (2021-02-01)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [1.2.18](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@1.2.17...@aws-amplify/api-graphql@1.2.18) (2021-01-29)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [1.2.17](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@1.2.16...@aws-amplify/api-graphql@1.2.17) (2021-01-07)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [1.2.16](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@1.2.15...@aws-amplify/api-graphql@1.2.16) (2020-12-17)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [1.2.15](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@1.2.14...@aws-amplify/api-graphql@1.2.15) (2020-12-10)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [1.2.14](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@1.2.13...@aws-amplify/api-graphql@1.2.14) (2020-11-30)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [1.2.13](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@1.2.12...@aws-amplify/api-graphql@1.2.13) (2020-11-23)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [1.2.12](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@1.2.11...@aws-amplify/api-graphql@1.2.12) (2020-11-20)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [1.2.11](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@1.2.10...@aws-amplify/api-graphql@1.2.11) (2020-11-13)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [1.2.10](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@1.2.9...@aws-amplify/api-graphql@1.2.10) (2020-11-03)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [1.2.9](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@1.2.8...@aws-amplify/api-graphql@1.2.9) (2020-10-31)

### Bug Fixes

- **amazon-cognito-identity-js:** update random implementation ([#7090](https://github.com/aws-amplify/amplify-js/issues/7090)) ([7048453](https://github.com/aws-amplify/amplify-js/commit/70484532da8a9953384b00b223b2b3ba0c0e845e))

## [1.2.8](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@1.2.7...@aws-amplify/api-graphql@1.2.8) (2020-10-29)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [1.2.7](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@1.2.6...@aws-amplify/api-graphql@1.2.7) (2020-10-15)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [1.2.6](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@1.2.5...@aws-amplify/api-graphql@1.2.6) (2020-10-01)

### Bug Fixes

- **@aws-amplify/datastore:** add token to currentAuthenticatedUser for OIDC ([#6858](https://github.com/aws-amplify/amplify-js/issues/6858)) ([61f7478](https://github.com/aws-amplify/amplify-js/commit/61f7478609fce7dd2f25c562aeb887d3f3db4a67))

## [1.2.5](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@1.2.4...@aws-amplify/api-graphql@1.2.5) (2020-09-25)

### Bug Fixes

- Add files with Amplify.register to sideEffects array ([#6867](https://github.com/aws-amplify/amplify-js/issues/6867)) ([58ddbf8](https://github.com/aws-amplify/amplify-js/commit/58ddbf8811e44695d97b6ab8be8f7cd2a2242921))

## [1.2.4](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@1.2.3...@aws-amplify/api-graphql@1.2.4) (2020-09-16)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [1.2.3](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@1.2.2...@aws-amplify/api-graphql@1.2.3) (2020-09-15)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [1.2.2](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@1.2.1...@aws-amplify/api-graphql@1.2.2) (2020-09-10)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [1.2.1](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@1.2.0...@aws-amplify/api-graphql@1.2.1) (2020-09-03)

**Note:** Version bump only for package @aws-amplify/api-graphql

# [1.2.0](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@1.1.7...@aws-amplify/api-graphql@1.2.0) (2020-09-03)

### Features

- **SSR:** withSSRContext ([#6146](https://github.com/aws-amplify/amplify-js/issues/6146)) ([1cb1afd](https://github.com/aws-amplify/amplify-js/commit/1cb1afd1e56135908dceb2ef6403f0b3e78067fe))

## [1.1.7](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@1.1.6...@aws-amplify/api-graphql@1.1.7) (2020-09-01)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [1.1.6](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@1.1.5...@aws-amplify/api-graphql@1.1.6) (2020-08-19)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [1.1.5](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@1.1.4...@aws-amplify/api-graphql@1.1.5) (2020-08-06)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [1.1.4](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@1.1.3...@aws-amplify/api-graphql@1.1.4) (2020-07-27)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [1.1.3](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@1.1.2...@aws-amplify/api-graphql@1.1.3) (2020-07-22)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [1.1.2](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@1.1.1...@aws-amplify/api-graphql@1.1.2) (2020-07-09)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [1.1.1](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@1.1.0...@aws-amplify/api-graphql@1.1.1) (2020-07-07)

**Note:** Version bump only for package @aws-amplify/api-graphql

# [1.1.0](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@1.0.18...@aws-amplify/api-graphql@1.1.0) (2020-06-18)

### Features

- Automatically handle clock drift/skew for API calls ([#5869](https://github.com/aws-amplify/amplify-js/issues/5869)) ([6218ff6](https://github.com/aws-amplify/amplify-js/commit/6218ff62269056f46d65760c3ec61baadb3742f4))

## [1.0.18](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@1.0.17...@aws-amplify/api-graphql@1.0.18) (2020-06-09)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [1.0.17](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@1.0.16...@aws-amplify/api-graphql@1.0.17) (2020-06-04)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [1.0.16](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@1.0.15...@aws-amplify/api-graphql@1.0.16) (2020-06-03)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [1.0.15](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@1.0.14...@aws-amplify/api-graphql@1.0.15) (2020-06-02)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [1.0.14](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@1.0.13...@aws-amplify/api-graphql@1.0.14) (2020-05-26)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [1.0.13](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@1.0.12...@aws-amplify/api-graphql@1.0.13) (2020-05-22)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [1.0.12](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@1.0.11...@aws-amplify/api-graphql@1.0.12) (2020-05-14)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [1.0.11](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@1.0.10...@aws-amplify/api-graphql@1.0.11) (2020-04-30)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [1.0.10](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@1.0.9...@aws-amplify/api-graphql@1.0.10) (2020-04-24)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [1.0.9](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@1.0.8...@aws-amplify/api-graphql@1.0.9) (2020-04-14)

### Bug Fixes

- **@aws-amplify/api-graphql:** Add missing @aws-amplify/pubsub… ([#5352](https://github.com/aws-amplify/amplify-js/issues/5352)) ([ffb6514](https://github.com/aws-amplify/amplify-js/commit/ffb6514ab2aa14e09d2aa0df0da110585b5a713f))

## [1.0.8](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@1.0.7...@aws-amplify/api-graphql@1.0.8) (2020-04-08)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [1.0.7](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@1.0.6...@aws-amplify/api-graphql@1.0.7) (2020-04-07)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [1.0.6](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@1.0.5...@aws-amplify/api-graphql@1.0.6) (2020-04-03)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [1.0.5](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@1.0.4...@aws-amplify/api-graphql@1.0.5) (2020-04-02)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [1.0.4](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@1.0.3...@aws-amplify/api-graphql@1.0.4) (2020-04-01)

**Note:** Version bump only for package @aws-amplify/api-graphql

## [1.0.3](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/api-graphql@1.0.2...@aws-amplify/api-graphql@1.0.3) (2020-04-01)

**Note:** Version bump only for package @aws-amplify/api-graphql

## 1.0.2 (2020-03-31)

**Note:** Version bump only for package @aws-amplify/api-graphql

# Change Log
