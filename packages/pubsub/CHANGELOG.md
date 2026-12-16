# Change Log

## 6.2.4

### Patch Changes

- [#15057](https://github.com/aws-amplify/amplify-js/pull/15057) [`a55ff14`](https://github.com/aws-amplify/amplify-js/commit/a55ff144f07eb83ec110465a2aa85165b0569582) Thanks [@AP24110011695](https://github.com/AP24110011695)! - fix(api-graphql,pubsub): clear ReconnectionMonitor timers when halted synchronously or closed

- Updated dependencies [[`5c4b945`](https://github.com/aws-amplify/amplify-js/commit/5c4b9456987885f988c4470a0d1290d209cdf036), [`b4dfdf6`](https://github.com/aws-amplify/amplify-js/commit/b4dfdf61495ed5dc501d293af79d4efb9e9e2afa)]:
  - @aws-amplify/auth@6.22.1

## 6.2.3

### Patch Changes

- Updated dependencies [[`2d7d7cb`](https://github.com/aws-amplify/amplify-js/commit/2d7d7cb08ed1158fffb88a30ea39d77d838c17d8), [`9e01896`](https://github.com/aws-amplify/amplify-js/commit/9e01896b2f4346c10e980afe7bcd1d68207f7502), [`7829a19`](https://github.com/aws-amplify/amplify-js/commit/7829a19c1e546357faf9c83090a60d76dfc10459)]:
  - @aws-amplify/auth@6.22.0

## 6.2.2

### Patch Changes

- Updated dependencies [[`85fff37`](https://github.com/aws-amplify/amplify-js/commit/85fff37022120beca6f15a50d0270112956ac284)]:
  - @aws-amplify/auth@6.21.2

## 6.2.1

### Patch Changes

- Updated dependencies [[`d8f5356`](https://github.com/aws-amplify/amplify-js/commit/d8f5356d31464c8f1f5e8b0a6a7b0ec800b8d110)]:
  - @aws-amplify/auth@6.21.1

## 6.2.0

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

- Updated dependencies [[`736d81d`](https://github.com/aws-amplify/amplify-js/commit/736d81d694b1df633e519881f73d1a942d6ccbe6), [`eda0afa`](https://github.com/aws-amplify/amplify-js/commit/eda0afae7006b437902ad332803831da970abd38), [`4661401`](https://github.com/aws-amplify/amplify-js/commit/46614015534d5d2080b2da4887ec020cb15bcea8), [`556185e`](https://github.com/aws-amplify/amplify-js/commit/556185e769418f450cd11d2d8b31daf4c7961b0c)]:
  - @aws-amplify/auth@6.21.0

## 6.1.70

### Patch Changes

- Updated dependencies [[`93487ff`](https://github.com/aws-amplify/amplify-js/commit/93487ff0967b8b4f752aca4aacd341052b343177)]:
  - @aws-amplify/auth@6.20.0

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [6.1.69](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@6.1.67...@aws-amplify/pubsub@6.1.69) (2026-02-05)

**Note:** Version bump only for package @aws-amplify/pubsub

## [6.1.67](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@6.1.66...@aws-amplify/pubsub@6.1.67) (2026-01-22)

**Note:** Version bump only for package @aws-amplify/pubsub

## [6.1.66](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@6.1.65...@aws-amplify/pubsub@6.1.66) (2026-01-15)

**Note:** Version bump only for package @aws-amplify/pubsub

## [6.1.65](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@6.1.64...@aws-amplify/pubsub@6.1.65) (2025-12-10)

**Note:** Version bump only for package @aws-amplify/pubsub

## [6.1.64](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@6.1.63...@aws-amplify/pubsub@6.1.64) (2025-11-06)

**Note:** Version bump only for package @aws-amplify/pubsub

## [6.1.63](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@6.1.62...@aws-amplify/pubsub@6.1.63) (2025-09-29)

**Note:** Version bump only for package @aws-amplify/pubsub

## [6.1.62](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@6.1.61...@aws-amplify/pubsub@6.1.62) (2025-09-11)

**Note:** Version bump only for package @aws-amplify/pubsub

## [6.1.61](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@6.1.60...@aws-amplify/pubsub@6.1.61) (2025-08-06)

**Note:** Version bump only for package @aws-amplify/pubsub

## [6.1.60](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@6.1.59...@aws-amplify/pubsub@6.1.60) (2025-07-23)

**Note:** Version bump only for package @aws-amplify/pubsub

## [6.1.59](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@6.1.58...@aws-amplify/pubsub@6.1.59) (2025-07-03)

**Note:** Version bump only for package @aws-amplify/pubsub

## [6.1.58](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@6.1.57...@aws-amplify/pubsub@6.1.58) (2025-07-02)

**Note:** Version bump only for package @aws-amplify/pubsub

## [6.1.57](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@6.1.56...@aws-amplify/pubsub@6.1.57) (2025-06-17)

**Note:** Version bump only for package @aws-amplify/pubsub

## [6.1.56](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@6.1.55...@aws-amplify/pubsub@6.1.56) (2025-05-27)

### Bug Fixes

- **pubsub:** fix ESM compatibility issue ([0087e4f](https://github.com/aws-amplify/amplify-js/commit/0087e4f26c11e1c8f059dd79d8acdb97205de0c5))

## [6.1.55](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@6.1.54...@aws-amplify/pubsub@6.1.55) (2025-04-28)

**Note:** Version bump only for package @aws-amplify/pubsub

## [6.1.54](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@6.1.53...@aws-amplify/pubsub@6.1.54) (2025-04-21)

**Note:** Version bump only for package @aws-amplify/pubsub

## [6.1.53](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@6.1.52...@aws-amplify/pubsub@6.1.53) (2025-04-09)

**Note:** Version bump only for package @aws-amplify/pubsub

## [6.1.52](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@6.1.51...@aws-amplify/pubsub@6.1.52) (2025-03-28)

**Note:** Version bump only for package @aws-amplify/pubsub

## [6.1.51](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@6.1.50...@aws-amplify/pubsub@6.1.51) (2025-03-25)

**Note:** Version bump only for package @aws-amplify/pubsub

## [6.1.50](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@6.1.49...@aws-amplify/pubsub@6.1.50) (2025-03-21)

**Note:** Version bump only for package @aws-amplify/pubsub

## [6.1.49](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@6.1.48...@aws-amplify/pubsub@6.1.49) (2025-03-14)

**Note:** Version bump only for package @aws-amplify/pubsub

## [6.1.48](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@6.1.47...@aws-amplify/pubsub@6.1.48) (2025-03-07)

**Note:** Version bump only for package @aws-amplify/pubsub

## [6.1.47](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@6.1.46...@aws-amplify/pubsub@6.1.47) (2025-03-05)

**Note:** Version bump only for package @aws-amplify/pubsub

## [6.1.46](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@6.1.45...@aws-amplify/pubsub@6.1.46) (2025-02-27)

**Note:** Version bump only for package @aws-amplify/pubsub

## [6.1.45](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@6.1.44...@aws-amplify/pubsub@6.1.45) (2025-02-20)

**Note:** Version bump only for package @aws-amplify/pubsub

## [6.1.44](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@6.1.43...@aws-amplify/pubsub@6.1.44) (2025-02-12)

**Note:** Version bump only for package @aws-amplify/pubsub

## [6.1.43](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@6.1.42...@aws-amplify/pubsub@6.1.43) (2025-02-04)

**Note:** Version bump only for package @aws-amplify/pubsub

## [6.1.42](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@6.1.41...@aws-amplify/pubsub@6.1.42) (2025-01-24)

**Note:** Version bump only for package @aws-amplify/pubsub

## [6.1.41](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@6.1.40...@aws-amplify/pubsub@6.1.41) (2025-01-14)

**Note:** Version bump only for package @aws-amplify/pubsub

## [6.1.40](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@6.1.39...@aws-amplify/pubsub@6.1.40) (2025-01-03)

**Note:** Version bump only for package @aws-amplify/pubsub

## [6.1.39](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@6.1.38...@aws-amplify/pubsub@6.1.39) (2024-12-19)

**Note:** Version bump only for package @aws-amplify/pubsub

## [6.1.38](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@6.1.37...@aws-amplify/pubsub@6.1.38) (2024-12-12)

**Note:** Version bump only for package @aws-amplify/pubsub

## [6.1.37](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@6.1.36...@aws-amplify/pubsub@6.1.37) (2024-12-03)

**Note:** Version bump only for package @aws-amplify/pubsub

## [6.1.36](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@6.1.35...@aws-amplify/pubsub@6.1.36) (2024-12-03)

**Note:** Version bump only for package @aws-amplify/pubsub

## [6.1.35](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@6.1.34...@aws-amplify/pubsub@6.1.35) (2024-11-25)

**Note:** Version bump only for package @aws-amplify/pubsub

## [6.1.34](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@6.1.33...@aws-amplify/pubsub@6.1.34) (2024-11-20)

**Note:** Version bump only for package @aws-amplify/pubsub

## [6.1.33](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@6.1.32...@aws-amplify/pubsub@6.1.33) (2024-11-13)

**Note:** Version bump only for package @aws-amplify/pubsub

## [6.1.32](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@6.1.31...@aws-amplify/pubsub@6.1.32) (2024-11-12)

**Note:** Version bump only for package @aws-amplify/pubsub

## [6.1.31](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@6.1.30...@aws-amplify/pubsub@6.1.31) (2024-10-31)

**Note:** Version bump only for package @aws-amplify/pubsub

## [6.1.30](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@6.1.29...@aws-amplify/pubsub@6.1.30) (2024-10-29)

**Note:** Version bump only for package @aws-amplify/pubsub

## [6.1.29](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@6.1.28...@aws-amplify/pubsub@6.1.29) (2024-10-25)

**Note:** Version bump only for package @aws-amplify/pubsub

## [6.1.28](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@6.1.27...@aws-amplify/pubsub@6.1.28) (2024-10-21)

**Note:** Version bump only for package @aws-amplify/pubsub

## [6.1.27](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@6.1.26...@aws-amplify/pubsub@6.1.27) (2024-10-15)

**Note:** Version bump only for package @aws-amplify/pubsub

## [6.1.26](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@6.1.25...@aws-amplify/pubsub@6.1.26) (2024-10-05)

**Note:** Version bump only for package @aws-amplify/pubsub

## [6.1.25](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@6.1.24...@aws-amplify/pubsub@6.1.25) (2024-09-30)

**Note:** Version bump only for package @aws-amplify/pubsub

## [6.1.24](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@6.1.23...@aws-amplify/pubsub@6.1.24) (2024-09-17)

**Note:** Version bump only for package @aws-amplify/pubsub

## [6.1.23](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@6.1.22...@aws-amplify/pubsub@6.1.23) (2024-09-16)

**Note:** Version bump only for package @aws-amplify/pubsub

## [6.1.22](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@6.1.21...@aws-amplify/pubsub@6.1.22) (2024-09-04)

**Note:** Version bump only for package @aws-amplify/pubsub

## [6.1.21](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@6.1.20...@aws-amplify/pubsub@6.1.21) (2024-09-03)

**Note:** Version bump only for package @aws-amplify/pubsub

## [6.1.20](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@6.1.19...@aws-amplify/pubsub@6.1.20) (2024-08-26)

**Note:** Version bump only for package @aws-amplify/pubsub

## [6.1.19](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@6.1.18...@aws-amplify/pubsub@6.1.19) (2024-08-21)

**Note:** Version bump only for package @aws-amplify/pubsub

## [6.1.18](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@6.1.17...@aws-amplify/pubsub@6.1.18) (2024-08-15)

**Note:** Version bump only for package @aws-amplify/pubsub

## [6.1.17](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@6.1.16...@aws-amplify/pubsub@6.1.17) (2024-08-07)

**Note:** Version bump only for package @aws-amplify/pubsub

## [6.1.16](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@6.1.15...@aws-amplify/pubsub@6.1.16) (2024-08-05)

**Note:** Version bump only for package @aws-amplify/pubsub

## [6.1.15](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@6.1.14...@aws-amplify/pubsub@6.1.15) (2024-07-23)

**Note:** Version bump only for package @aws-amplify/pubsub

## [6.1.14](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@6.1.13...@aws-amplify/pubsub@6.1.14) (2024-07-22)

**Note:** Version bump only for package @aws-amplify/pubsub

## [6.1.13](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@6.1.12...@aws-amplify/pubsub@6.1.13) (2024-07-19)

**Note:** Version bump only for package @aws-amplify/pubsub

## [6.1.12](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@6.1.11...@aws-amplify/pubsub@6.1.12) (2024-07-08)

**Note:** Version bump only for package @aws-amplify/pubsub

## [6.1.11](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@6.1.10...@aws-amplify/pubsub@6.1.11) (2024-06-24)

**Note:** Version bump only for package @aws-amplify/pubsub

## [6.1.10](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@6.1.9...@aws-amplify/pubsub@6.1.10) (2024-06-18)

**Note:** Version bump only for package @aws-amplify/pubsub

## [6.1.9](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@6.1.8...@aws-amplify/pubsub@6.1.9) (2024-06-07)

**Note:** Version bump only for package @aws-amplify/pubsub

## [6.1.8](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@6.1.7...@aws-amplify/pubsub@6.1.8) (2024-05-23)

**Note:** Version bump only for package @aws-amplify/pubsub

## [6.1.7](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@6.1.6...@aws-amplify/pubsub@6.1.7) (2024-05-23)

**Note:** Version bump only for package @aws-amplify/pubsub

## [6.1.6](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@6.1.5...@aws-amplify/pubsub@6.1.6) (2024-05-16)

**Note:** Version bump only for package @aws-amplify/pubsub

## [6.1.5](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@6.1.4...@aws-amplify/pubsub@6.1.5) (2024-05-13)

**Note:** Version bump only for package @aws-amplify/pubsub

## [6.1.4](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@6.1.3...@aws-amplify/pubsub@6.1.4) (2024-05-07)

**Note:** Version bump only for package @aws-amplify/pubsub

## [6.1.3](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@6.1.2...@aws-amplify/pubsub@6.1.3) (2024-04-29)

**Note:** Version bump only for package @aws-amplify/pubsub

## [6.1.2](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@6.0.29...@aws-amplify/pubsub@6.1.2) (2024-04-26)

### Bug Fixes

- bump package versions ([#13254](https://github.com/aws-amplify/amplify-js/issues/13254)) ([aa490b9](https://github.com/aws-amplify/amplify-js/commit/aa490b9bcbd2a442d9726937cfa59ef8b7859306))

## [6.0.29](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@6.0.28...@aws-amplify/pubsub@6.0.29) (2024-04-24)

**Note:** Version bump only for package @aws-amplify/pubsub

## [6.0.28](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@6.0.27...@aws-amplify/pubsub@6.0.28) (2024-04-22)

**Note:** Version bump only for package @aws-amplify/pubsub

## 6.0.27 (2024-04-02)

**Note:** Version bump only for package @aws-amplify/pubsub

## 6.0.26 (2024-04-01)

**Note:** Version bump only for package @aws-amplify/pubsub

## 6.0.25 (2024-03-30)

**Note:** Version bump only for package @aws-amplify/pubsub

## 6.0.24 (2024-03-29)

**Note:** Version bump only for package @aws-amplify/pubsub

## 6.0.23 (2024-03-25)

**Note:** Version bump only for package @aws-amplify/pubsub

## 6.0.22 (2024-03-25)

**Note:** Version bump only for package @aws-amplify/pubsub

## 6.0.21 (2024-03-19)

**Note:** Version bump only for package @aws-amplify/pubsub

## 6.0.20 (2024-03-11)

**Note:** Version bump only for package @aws-amplify/pubsub

## 6.0.19 (2024-03-05)

**Note:** Version bump only for package @aws-amplify/pubsub

## 6.0.18 (2024-02-27)

**Note:** Version bump only for package @aws-amplify/pubsub

## 6.0.17 (2024-02-19)

### Reverts

- Revert "chore(release): Publish" (#13027) ([f6f4f42](https://github.com/aws-amplify/amplify-js/commit/f6f4f42befa04ed3c1502fa0adf17c6700abfddf)), closes [#13027](https://github.com/aws-amplify/amplify-js/issues/13027)

## 6.0.16 (2024-02-09)

**Note:** Version bump only for package @aws-amplify/pubsub

## 6.0.15 (2024-02-06)

**Note:** Version bump only for package @aws-amplify/pubsub

## 6.0.14 (2024-02-01)

**Note:** Version bump only for package @aws-amplify/pubsub

## 6.0.13 (2024-01-22)

**Note:** Version bump only for package @aws-amplify/pubsub

## 6.0.12 (2024-01-12)

**Note:** Version bump only for package @aws-amplify/pubsub

## 6.0.11 (2024-01-10)

**Note:** Version bump only for package @aws-amplify/pubsub

## 6.0.10 (2024-01-04)

**Note:** Version bump only for package @aws-amplify/pubsub

## 6.0.9 (2023-12-22)

**Note:** Version bump only for package @aws-amplify/pubsub

## 6.0.8 (2023-12-18)

**Note:** Version bump only for package @aws-amplify/pubsub

## 6.0.7 (2023-12-12)

**Note:** Version bump only for package @aws-amplify/pubsub

## 6.0.6 (2023-12-05)

**Note:** Version bump only for package @aws-amplify/pubsub

## 6.0.5 (2023-11-22)

**Note:** Version bump only for package @aws-amplify/pubsub

## 6.0.4 (2023-11-20)

**Note:** Version bump only for package @aws-amplify/pubsub

## 6.0.3 (2023-11-16)

**Note:** Version bump only for package @aws-amplify/pubsub

## 6.0.2 (2023-11-13)

**Note:** Version bump only for package @aws-amplify/pubsub

## 5.5.4 (2023-08-23)

**Note:** Version bump only for package @aws-amplify/pubsub

## 5.5.3 (2023-08-22)

**Note:** Version bump only for package @aws-amplify/pubsub

## 5.5.2 (2023-08-17)

**Note:** Version bump only for package @aws-amplify/pubsub

## 5.5.1 (2023-08-10)

**Note:** Version bump only for package @aws-amplify/pubsub

# [5.5.0](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@5.4.1...@aws-amplify/pubsub@5.5.0) (2023-07-31)

### Features

- custom user agent Geo changes for UI handoff ([#11632](https://github.com/aws-amplify/amplify-js/issues/11632)) ([01bfa8f](https://github.com/aws-amplify/amplify-js/commit/01bfa8f692737bd14422f7dc2eae11ed00c19048))
- custom user agent InAppMessaging changes for UI handoff ([#11639](https://github.com/aws-amplify/amplify-js/issues/11639)) ([4d389da](https://github.com/aws-amplify/amplify-js/commit/4d389da22c9f39d5a5d7cd6df9116327a9d6a04e))

## [5.4.1](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@5.4.0...@aws-amplify/pubsub@5.4.1) (2023-07-20)

### Bug Fixes

- duplicate entry in connection states ([#11579](https://github.com/aws-amplify/amplify-js/issues/11579)) ([88a74e7](https://github.com/aws-amplify/amplify-js/commit/88a74e71c0875cc2baae3f7f99bffb9a9be2bcd0))

# [5.4.0](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@5.3.3...@aws-amplify/pubsub@5.4.0) (2023-07-13)

### Features

- **s3:** omit double encoding of path for S3 when signing ([#11538](https://github.com/aws-amplify/amplify-js/issues/11538)) ([d46d2d1](https://github.com/aws-amplify/amplify-js/commit/d46d2d1d4263e3b8bcfc03af473d7445af12e5b7))

## [5.3.3](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@5.3.2...@aws-amplify/pubsub@5.3.3) (2023-06-28)

**Note:** Version bump only for package @aws-amplify/pubsub

## [5.3.2](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@5.3.1...@aws-amplify/pubsub@5.3.2) (2023-06-27)

**Note:** Version bump only for package @aws-amplify/pubsub

## [5.3.1](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@5.3.0...@aws-amplify/pubsub@5.3.1) (2023-06-21)

### Bug Fixes

- Update getAmplifyUserAgent to retain original interface ([#11535](https://github.com/aws-amplify/amplify-js/issues/11535)) ([dc84cc8](https://github.com/aws-amplify/amplify-js/commit/dc84cc8bfa7811b5f4f8ac2f7e5ea1b5edc54fe1))

# [5.3.0](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@5.2.1...@aws-amplify/pubsub@5.3.0) (2023-06-20)

### Features

- **core:** API detection for 8 framework targets ([#11384](https://github.com/aws-amplify/amplify-js/issues/11384)) ([388f207](https://github.com/aws-amplify/amplify-js/commit/388f2074db0640f2d22aa7cd1a44d8eb8f2301d2))
- user agent enhancements - cross-category api>api-graphql>pubsub ([#11368](https://github.com/aws-amplify/amplify-js/issues/11368)) ([a88dda2](https://github.com/aws-amplify/amplify-js/commit/a88dda202919aa1d4dc2af48f33c3533d8626261))

## [5.2.1](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@5.2.0...@aws-amplify/pubsub@5.2.1) (2023-06-14)

**Note:** Version bump only for package @aws-amplify/pubsub

# [5.2.0](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@5.1.16...@aws-amplify/pubsub@5.2.0) (2023-06-05)

### Features

- **clients:** cognito identity client ([#11213](https://github.com/aws-amplify/amplify-js/issues/11213)) ([67e4017](https://github.com/aws-amplify/amplify-js/commit/67e40171385f02d0c9448fdc3e036d63e009ea34))
- **clients:** support CN partition by adding DNS suffix resolver ([#11311](https://github.com/aws-amplify/amplify-js/issues/11311)) ([9de2975](https://github.com/aws-amplify/amplify-js/commit/9de297519fdbaaf1e9b4ae98f12aed4137400222))

## [5.1.16](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@5.1.15...@aws-amplify/pubsub@5.1.16) (2023-05-27)

**Note:** Version bump only for package @aws-amplify/pubsub

## [5.1.15](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@5.1.14...@aws-amplify/pubsub@5.1.15) (2023-05-12)

**Note:** Version bump only for package @aws-amplify/pubsub

## [5.1.14](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@5.1.13...@aws-amplify/pubsub@5.1.14) (2023-05-04)

**Note:** Version bump only for package @aws-amplify/pubsub

## [5.1.13](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@5.1.12...@aws-amplify/pubsub@5.1.13) (2023-04-27)

**Note:** Version bump only for package @aws-amplify/pubsub

## [5.1.12](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@5.1.11...@aws-amplify/pubsub@5.1.12) (2023-04-20)

**Note:** Version bump only for package @aws-amplify/pubsub

## [5.1.11](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@5.1.10...@aws-amplify/pubsub@5.1.11) (2023-04-18)

**Note:** Version bump only for package @aws-amplify/pubsub

## [5.1.10](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@5.1.9...@aws-amplify/pubsub@5.1.10) (2023-04-13)

**Note:** Version bump only for package @aws-amplify/pubsub

## [5.1.9](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@5.1.8...@aws-amplify/pubsub@5.1.9) (2023-04-12)

**Note:** Version bump only for package @aws-amplify/pubsub

## [5.1.8](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@5.1.7...@aws-amplify/pubsub@5.1.8) (2023-04-06)

**Note:** Version bump only for package @aws-amplify/pubsub

## [5.1.7](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@5.1.6...@aws-amplify/pubsub@5.1.7) (2023-04-04)

**Note:** Version bump only for package @aws-amplify/pubsub

## [5.1.6](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@5.1.5...@aws-amplify/pubsub@5.1.6) (2023-03-30)

### Bug Fixes

- **pubsub:** Topic symbol access regress ([#11151](https://github.com/aws-amplify/amplify-js/issues/11151)) ([2951311](https://github.com/aws-amplify/amplify-js/commit/29513118e3e92511e65a9670a830f3e1f4644b23))

## [5.1.5](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@5.1.4...@aws-amplify/pubsub@5.1.5) (2023-03-23)

**Note:** Version bump only for package @aws-amplify/pubsub

## [5.1.4](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@5.1.3...@aws-amplify/pubsub@5.1.4) (2023-03-21)

**Note:** Version bump only for package @aws-amplify/pubsub

## [5.1.3](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@5.1.2...@aws-amplify/pubsub@5.1.3) (2023-03-16)

**Note:** Version bump only for package @aws-amplify/pubsub

## [5.1.2](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@5.1.1...@aws-amplify/pubsub@5.1.2) (2023-03-13)

**Note:** Version bump only for package @aws-amplify/pubsub

## [5.1.1](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@5.1.0...@aws-amplify/pubsub@5.1.1) (2023-03-08)

**Note:** Version bump only for package @aws-amplify/pubsub

# [5.1.0](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@5.0.16...@aws-amplify/pubsub@5.1.0) (2023-03-06)

### Features

- **pubsub:** Typescript improvements and cleanup ([#10954](https://github.com/aws-amplify/amplify-js/issues/10954)) ([5147c5c](https://github.com/aws-amplify/amplify-js/commit/5147c5ce555d042722e2888fc423430f517b91b7))

## [5.0.16](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@5.0.15...@aws-amplify/pubsub@5.0.16) (2023-02-24)

**Note:** Version bump only for package @aws-amplify/pubsub

## [5.0.15](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@5.0.14...@aws-amplify/pubsub@5.0.15) (2023-02-16)

**Note:** Version bump only for package @aws-amplify/pubsub

## [5.0.14](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@5.0.13...@aws-amplify/pubsub@5.0.14) (2023-02-09)

**Note:** Version bump only for package @aws-amplify/pubsub

## [5.0.13](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@5.0.12...@aws-amplify/pubsub@5.0.13) (2023-02-08)

**Note:** Version bump only for package @aws-amplify/pubsub

## [5.0.12](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@5.0.11...@aws-amplify/pubsub@5.0.12) (2023-01-30)

**Note:** Version bump only for package @aws-amplify/pubsub

## [5.0.11](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@5.0.10...@aws-amplify/pubsub@5.0.11) (2023-01-19)

**Note:** Version bump only for package @aws-amplify/pubsub

## [5.0.10](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@5.0.9...@aws-amplify/pubsub@5.0.10) (2023-01-13)

### Bug Fixes

- **pubsub:** Apply localStorage fix for error when cookies are disabled ([8f74aea](https://github.com/aws-amplify/amplify-js/commit/8f74aea9afedb341d48ffc156bf84b27eca046d4))
- Pull paho-mqtt code in to allow patching ([51a1418](https://github.com/aws-amplify/amplify-js/commit/51a1418f9654becb9854904f5baeefceac78f577))

## [5.0.9](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@5.0.8...@aws-amplify/pubsub@5.0.9) (2023-01-10)

### Bug Fixes

- **@aws-amplify/pubsub:** Removes old AppSyncProvider to load automatically on PubSub ([#10840](https://github.com/aws-amplify/amplify-js/issues/10840)) ([8c797cd](https://github.com/aws-amplify/amplify-js/commit/8c797cd41635ccc8f81fb352ea74f819a58b71d7))

## [5.0.8](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@5.0.7...@aws-amplify/pubsub@5.0.8) (2022-12-27)

**Note:** Version bump only for package @aws-amplify/pubsub

## [5.0.7](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@5.0.6...@aws-amplify/pubsub@5.0.7) (2022-12-16)

**Note:** Version bump only for package @aws-amplify/pubsub

## [5.0.6](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@5.0.5...@aws-amplify/pubsub@5.0.6) (2022-12-15)

### Bug Fixes

- **pubsub:** AppSync in China regions ([#10087](https://github.com/aws-amplify/amplify-js/issues/10087)) ([4725b5f](https://github.com/aws-amplify/amplify-js/commit/4725b5f2df332c006571e87efdc6ebd5fb3dbe4e))

## [5.0.5](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@5.0.4...@aws-amplify/pubsub@5.0.5) (2022-12-06)

**Note:** Version bump only for package @aws-amplify/pubsub

## [5.0.4](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@5.0.3...@aws-amplify/pubsub@5.0.4) (2022-11-23)

**Note:** Version bump only for package @aws-amplify/pubsub

## [5.0.3](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@5.0.2...@aws-amplify/pubsub@5.0.3) (2022-11-19)

**Note:** Version bump only for package @aws-amplify/pubsub

## [5.0.2](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@5.0.1...@aws-amplify/pubsub@5.0.2) (2022-11-16)

**Note:** Version bump only for package @aws-amplify/pubsub

## [5.0.1](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@5.0.0...@aws-amplify/pubsub@5.0.1) (2022-11-11)

**Note:** Version bump only for package @aws-amplify/pubsub

# [5.0.0](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@4.5.11...@aws-amplify/pubsub@5.0.0) (2022-11-09)

### Bug Fixes

- Standardize `cache` named export to preserve interoperability with RN ([#10546](https://github.com/aws-amplify/amplify-js/issues/10546)) ([20b096b](https://github.com/aws-amplify/amplify-js/commit/20b096b1a34e6a102d08dabcedb38772f3a6caf7))
- **pubsub:** surface graphql connection failure error to observers ([04f5160](https://github.com/aws-amplify/amplify-js/commit/04f51603f52964d09b63eb3c8b5035671340ea69))

### Features

- **pubsub:** Automated reconnect for IoT and API ([#10235](https://github.com/aws-amplify/amplify-js/issues/10235)) ([a677cd8](https://github.com/aws-amplify/amplify-js/commit/a677cd85cd60665fb1660e66aebf7eb230c4dfca))
- Remove (most) default exports ([10461](https://github.com/aws-amplify/amplify-js/pull/10461))
- Setup tslib & importHelpers to improve bundle size ([#10435](https://github.com/aws-amplify/amplify-js/pull/10435))
- add a typescript coverage report mechanism ([#10551](https://github.com/aws-amplify/amplify-js/issues/10551)) ([8e8df55](https://github.com/aws-amplify/amplify-js/commit/8e8df55b449f8bae2fe962fe282613d1b818cc5a)), closes [#10379](https://github.com/aws-amplify/amplify-js/issues/10379)

## [4.5.10](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@4.5.9...@aws-amplify/pubsub@4.5.10) (2022-10-27)

**Note:** Version bump only for package @aws-amplify/pubsub

## [4.5.9](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@4.5.8...@aws-amplify/pubsub@4.5.9) (2022-10-26)

**Note:** Version bump only for package @aws-amplify/pubsub

## [4.5.8](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@4.5.7...@aws-amplify/pubsub@4.5.8) (2022-10-25)

### Bug Fixes

- **@aws-amplify/datastore:** introduce "settlement" guarantees to stop() and clear() ([#10450](https://github.com/aws-amplify/amplify-js/issues/10450)) ([16c535b](https://github.com/aws-amplify/amplify-js/commit/16c535beda9386a027c2805f29a359fbeb8bac15)), closes [#10449](https://github.com/aws-amplify/amplify-js/issues/10449)

## [4.5.7](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@4.5.6...@aws-amplify/pubsub@4.5.7) (2022-10-14)

**Note:** Version bump only for package @aws-amplify/pubsub

## [4.5.6](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@4.5.5...@aws-amplify/pubsub@4.5.6) (2022-10-14)

**Note:** Version bump only for package @aws-amplify/pubsub

## [4.5.5](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@4.5.3...@aws-amplify/pubsub@4.5.5) (2022-09-30)

### Bug Fixes

- **pubsub:** Vite build issues ([#10353](https://github.com/aws-amplify/amplify-js/issues/10353)) ([4988d51](https://github.com/aws-amplify/amplify-js/commit/4988d51a6ffa1215a413c19c80f39a035eb42512))

## [4.5.4](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@4.5.3...@aws-amplify/pubsub@4.5.4) (2022-09-20)

**Note:** Version bump only for package @aws-amplify/pubsub

## [4.5.3](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@4.5.2...@aws-amplify/pubsub@4.5.3) (2022-09-08)

### Bug Fixes

- **pubsub:** Fix vite build issue ([#10298](https://github.com/aws-amplify/amplify-js/issues/10298)) ([89cdfd3](https://github.com/aws-amplify/amplify-js/commit/89cdfd3d6e9686ebfe181ab23492fc9402535c85))

## [4.5.2](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@4.5.1...@aws-amplify/pubsub@4.5.2) (2022-09-01)

**Note:** Version bump only for package @aws-amplify/pubsub

## [4.5.1](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@4.5.0...@aws-amplify/pubsub@4.5.1) (2022-08-23)

**Note:** Version bump only for package @aws-amplify/pubsub

# [4.5.0](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@4.4.10...@aws-amplify/pubsub@4.5.0) (2022-08-18)

### Bug Fixes

- **pubsub:** Connection Ack verification bug ([#10200](https://github.com/aws-amplify/amplify-js/issues/10200)) ([d6cb7f9](https://github.com/aws-amplify/amplify-js/commit/d6cb7f95d68b05c9668bfd1f823b9db264f6291e))

### Features

- PubSub Connection state tracking for MQTT and IoT providers ([#10136](https://github.com/aws-amplify/amplify-js/issues/10136)) ([f28918b](https://github.com/aws-amplify/amplify-js/commit/f28918b1ca1111f98c231c8ed6bccace9ad9e607))

## [4.4.10](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@4.4.9...@aws-amplify/pubsub@4.4.10) (2022-08-16)

### Bug Fixes

- **pubsub:** Add distinct RN Reachibility implementation ([#10175](https://github.com/aws-amplify/amplify-js/issues/10175)) ([5f427f3](https://github.com/aws-amplify/amplify-js/commit/5f427f3ae47d76231a81084c216527b7fabd668a))

## [4.4.9](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@4.4.8...@aws-amplify/pubsub@4.4.9) (2022-08-01)

**Note:** Version bump only for package @aws-amplify/pubsub

## [4.4.8](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@4.4.7...@aws-amplify/pubsub@4.4.8) (2022-07-28)

**Note:** Version bump only for package @aws-amplify/pubsub

## [4.4.7](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@4.4.6...@aws-amplify/pubsub@4.4.7) (2022-07-21)

**Note:** Version bump only for package @aws-amplify/pubsub

## [4.4.6](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@4.4.5...@aws-amplify/pubsub@4.4.6) (2022-07-07)

**Note:** Version bump only for package @aws-amplify/pubsub

## [4.4.5](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@4.4.4...@aws-amplify/pubsub@4.4.5) (2022-06-18)

**Note:** Version bump only for package @aws-amplify/pubsub

## [4.4.4](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@4.4.3...@aws-amplify/pubsub@4.4.4) (2022-06-15)

**Note:** Version bump only for package @aws-amplify/pubsub

## [4.4.3](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@4.4.2...@aws-amplify/pubsub@4.4.3) (2022-05-24)

**Note:** Version bump only for package @aws-amplify/pubsub

## [4.4.2](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@4.4.1...@aws-amplify/pubsub@4.4.2) (2022-05-23)

**Note:** Version bump only for package @aws-amplify/pubsub

## [4.4.1](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@4.4.0...@aws-amplify/pubsub@4.4.1) (2022-05-12)

**Note:** Version bump only for package @aws-amplify/pubsub

# [4.4.0](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@4.3.2...@aws-amplify/pubsub@4.4.0) (2022-05-03)

### Features

- **pubsub:** Add test coverage for the AWSAppSyncRealTimeProvider ([#9778](https://github.com/aws-amplify/amplify-js/issues/9778)) ([348366a](https://github.com/aws-amplify/amplify-js/commit/348366a044be2a3364c956f3a59ea125a7fb7d58))

## [4.3.2](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@4.3.1...@aws-amplify/pubsub@4.3.2) (2022-04-14)

### Bug Fixes

- PubSub - Resolve ts strict errors in the AWSAppSyncRealTimeProvider ([#9731](https://github.com/aws-amplify/amplify-js/issues/9731)) ([0c9c401](https://github.com/aws-amplify/amplify-js/commit/0c9c4018573df31f7e4739207be22eefb8bf8a56))
- PubSub - Resolve ts strict errors in the MqttOverWSProvider ([#9732](https://github.com/aws-amplify/amplify-js/issues/9732)) ([f50bd68](https://github.com/aws-amplify/amplify-js/commit/f50bd68b8e528c59d8e81b8978fa85a68a3120c1))

## [4.3.1](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@4.3.0...@aws-amplify/pubsub@4.3.1) (2022-04-04)

### Bug Fixes

- PubSub - Resolve ts strict errors in the root import object ([#9733](https://github.com/aws-amplify/amplify-js/issues/9733)) ([c1d360c](https://github.com/aws-amplify/amplify-js/commit/c1d360c4acb388afb7b40cf73ba0484b6cdb64b1))

# [4.3.0](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@4.2.11...@aws-amplify/pubsub@4.3.0) (2022-03-28)

### Features

- PubSub Add Options objects for all Providers and fix: Spelling error and deprecation of old exports ([#9683](https://github.com/aws-amplify/amplify-js/issues/9683)) ([b535af2](https://github.com/aws-amplify/amplify-js/commit/b535af2133b5460c6e8e2fcfd89e1fe235872c27))

## [4.2.11](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@4.2.10...@aws-amplify/pubsub@4.2.11) (2022-03-22)

**Note:** Version bump only for package @aws-amplify/pubsub

## [4.2.10](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@4.2.9...@aws-amplify/pubsub@4.2.10) (2022-03-10)

**Note:** Version bump only for package @aws-amplify/pubsub

## [4.2.9](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@4.2.8...@aws-amplify/pubsub@4.2.9) (2022-02-28)

**Note:** Version bump only for package @aws-amplify/pubsub

## [4.2.8](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@4.2.7...@aws-amplify/pubsub@4.2.8) (2022-02-03)

**Note:** Version bump only for package @aws-amplify/pubsub

## [4.2.7](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@4.2.6...@aws-amplify/pubsub@4.2.7) (2022-01-27)

**Note:** Version bump only for package @aws-amplify/pubsub

## [4.2.6](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@4.2.5...@aws-amplify/pubsub@4.2.6) (2022-01-07)

**Note:** Version bump only for package @aws-amplify/pubsub

## [4.2.5](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@4.2.4...@aws-amplify/pubsub@4.2.5) (2021-12-16)

### Bug Fixes

- **@aws-amplify/api-graphql:** Fix webpack build ([#9358](https://github.com/aws-amplify/amplify-js/issues/9358)) ([73587d7](https://github.com/aws-amplify/amplify-js/commit/73587d78fc4feba39d5a527bfe2c790935653fd3))

## [4.2.4](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@4.2.3...@aws-amplify/pubsub@4.2.4) (2021-12-03)

**Note:** Version bump only for package @aws-amplify/pubsub

## [4.2.3](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@4.2.2...@aws-amplify/pubsub@4.2.3) (2021-12-02)

**Note:** Version bump only for package @aws-amplify/pubsub

## [4.2.2](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@4.2.1...@aws-amplify/pubsub@4.2.2) (2021-11-18)

**Note:** Version bump only for package @aws-amplify/pubsub

## [4.2.1](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@4.2.0...@aws-amplify/pubsub@4.2.1) (2021-11-16)

**Note:** Version bump only for package @aws-amplify/pubsub

# [4.2.0](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@4.1.15...@aws-amplify/pubsub@4.2.0) (2021-11-12)

### Bug Fixes

- AWSAppSyncRealTimeProvider websocket init fix ([#9200](https://github.com/aws-amplify/amplify-js/issues/9200)) ([99dbdda](https://github.com/aws-amplify/amplify-js/commit/99dbddad8c8b0d017c9004961b53b6f9198719b7))

### Features

- **amplify-js:** add CD support ([#9171](https://github.com/aws-amplify/amplify-js/issues/9171)) ([d30709f](https://github.com/aws-amplify/amplify-js/commit/d30709fd25236026af8378ab7ac7dad1ec914f83))

## [4.1.15](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@4.1.14...@aws-amplify/pubsub@4.1.15) (2021-11-09)

### Reverts

- uuid dependency upgrade ([#9159](https://github.com/aws-amplify/amplify-js/issues/9159)) ([4ef8aa9](https://github.com/aws-amplify/amplify-js/commit/4ef8aa9c7c25dbe921fd02b6205b8defb93fbaec))

## [4.1.14](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@4.1.13...@aws-amplify/pubsub@4.1.14) (2021-10-28)

**Note:** Version bump only for package @aws-amplify/pubsub

## [4.1.13](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@4.1.12...@aws-amplify/pubsub@4.1.13) (2021-10-21)

**Note:** Version bump only for package @aws-amplify/pubsub

## [4.1.12](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@4.1.11...@aws-amplify/pubsub@4.1.12) (2021-10-07)

**Note:** Version bump only for package @aws-amplify/pubsub

## [4.1.11](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@4.1.10...@aws-amplify/pubsub@4.1.11) (2021-09-30)

**Note:** Version bump only for package @aws-amplify/pubsub

## [4.1.10](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@4.1.9...@aws-amplify/pubsub@4.1.10) (2021-09-24)

**Note:** Version bump only for package @aws-amplify/pubsub

## [4.1.9](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@4.1.8...@aws-amplify/pubsub@4.1.9) (2021-09-22)

**Note:** Version bump only for package @aws-amplify/pubsub

## [4.1.8](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@4.1.7...@aws-amplify/pubsub@4.1.8) (2021-09-17)

**Note:** Version bump only for package @aws-amplify/pubsub

## [4.1.7](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@4.1.6...@aws-amplify/pubsub@4.1.7) (2021-09-09)

**Note:** Version bump only for package @aws-amplify/pubsub

## [4.1.6](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@4.1.5...@aws-amplify/pubsub@4.1.6) (2021-09-07)

**Note:** Version bump only for package @aws-amplify/pubsub

## [4.1.5](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@4.1.4...@aws-amplify/pubsub@4.1.5) (2021-09-04)

**Note:** Version bump only for package @aws-amplify/pubsub

## [4.1.4](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@4.1.3...@aws-amplify/pubsub@4.1.4) (2021-09-02)

**Note:** Version bump only for package @aws-amplify/pubsub

## [4.1.3](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@4.1.2...@aws-amplify/pubsub@4.1.3) (2021-08-26)

**Note:** Version bump only for package @aws-amplify/pubsub

## [4.1.2](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@4.1.1...@aws-amplify/pubsub@4.1.2) (2021-08-19)

**Note:** Version bump only for package @aws-amplify/pubsub

## [4.1.1](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@4.1.0...@aws-amplify/pubsub@4.1.1) (2021-08-12)

**Note:** Version bump only for package @aws-amplify/pubsub

# [4.1.0](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@4.0.7...@aws-amplify/pubsub@4.1.0) (2021-07-28)

### Features

- **@aws-amplify/datastore:** support lambda authorizers ([52d43cc](https://github.com/aws-amplify/amplify-js/commit/52d43cc73b459148f1ae81ab81d3a5365a4457e3))
- **@aws-amplify/pubsub:** support lambda authorizers ([85879ac](https://github.com/aws-amplify/amplify-js/commit/85879ac94952cbfe033a63370c48e89f00b7265d))

## [4.0.7](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@4.0.6...@aws-amplify/pubsub@4.0.7) (2021-07-22)

**Note:** Version bump only for package @aws-amplify/pubsub

## [4.0.6](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@4.0.5...@aws-amplify/pubsub@4.0.6) (2021-07-16)

**Note:** Version bump only for package @aws-amplify/pubsub

## [4.0.5](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@4.0.4...@aws-amplify/pubsub@4.0.5) (2021-07-08)

**Note:** Version bump only for package @aws-amplify/pubsub

## [4.0.4](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@4.0.3...@aws-amplify/pubsub@4.0.4) (2021-06-24)

**Note:** Version bump only for package @aws-amplify/pubsub

## [4.0.3](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@4.0.2...@aws-amplify/pubsub@4.0.3) (2021-06-18)

**Note:** Version bump only for package @aws-amplify/pubsub

## [4.0.2](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@4.0.1...@aws-amplify/pubsub@4.0.2) (2021-06-10)

**Note:** Version bump only for package @aws-amplify/pubsub

## [4.0.1](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@3.3.2...@aws-amplify/pubsub@4.0.1) (2021-05-26)

**Note:** Version bump only for package @aws-amplify/pubsub

## [3.3.2](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@3.3.1...@aws-amplify/pubsub@3.3.2) (2021-05-14)

**Note:** Version bump only for package @aws-amplify/pubsub

## [3.3.1](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@3.3.0...@aws-amplify/pubsub@3.3.1) (2021-05-11)

**Note:** Version bump only for package @aws-amplify/pubsub

# [3.3.0](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@3.2.28...@aws-amplify/pubsub@3.3.0) (2021-05-06)

### Features

- **@aws-amplify/datastore:** DataStore - Multi-Auth ([#8008](https://github.com/aws-amplify/amplify-js/issues/8008)) ([dedd564](https://github.com/aws-amplify/amplify-js/commit/dedd5641dfcfce209433088fe9570874cd810997))

## [3.2.28](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@3.2.27...@aws-amplify/pubsub@3.2.28) (2021-04-15)

**Note:** Version bump only for package @aws-amplify/pubsub

## [3.2.27](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@3.2.26...@aws-amplify/pubsub@3.2.27) (2021-03-25)

**Note:** Version bump only for package @aws-amplify/pubsub

## [3.2.26](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@3.2.25...@aws-amplify/pubsub@3.2.26) (2021-03-18)

**Note:** Version bump only for package @aws-amplify/pubsub

## [3.2.25](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@3.2.24...@aws-amplify/pubsub@3.2.25) (2021-03-12)

**Note:** Version bump only for package @aws-amplify/pubsub

## [3.2.24](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@3.2.23...@aws-amplify/pubsub@3.2.24) (2021-03-08)

**Note:** Version bump only for package @aws-amplify/pubsub

## [3.2.23](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@3.2.22...@aws-amplify/pubsub@3.2.23) (2021-03-03)

**Note:** Version bump only for package @aws-amplify/pubsub

## [3.2.22](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@3.2.21...@aws-amplify/pubsub@3.2.22) (2021-02-25)

**Note:** Version bump only for package @aws-amplify/pubsub

## [3.2.21](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@3.2.20...@aws-amplify/pubsub@3.2.21) (2021-02-18)

**Note:** Version bump only for package @aws-amplify/pubsub

## [3.2.20](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@3.2.19...@aws-amplify/pubsub@3.2.20) (2021-02-15)

**Note:** Version bump only for package @aws-amplify/pubsub

## [3.2.19](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@3.2.18...@aws-amplify/pubsub@3.2.19) (2021-02-09)

**Note:** Version bump only for package @aws-amplify/pubsub

## [3.2.18](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@3.2.17...@aws-amplify/pubsub@3.2.18) (2021-02-03)

**Note:** Version bump only for package @aws-amplify/pubsub

## [3.2.17](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@3.2.16...@aws-amplify/pubsub@3.2.17) (2021-02-01)

**Note:** Version bump only for package @aws-amplify/pubsub

## [3.2.16](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@3.2.15...@aws-amplify/pubsub@3.2.16) (2021-01-29)

**Note:** Version bump only for package @aws-amplify/pubsub

## [3.2.15](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@3.2.14...@aws-amplify/pubsub@3.2.15) (2021-01-07)

**Note:** Version bump only for package @aws-amplify/pubsub

## [3.2.14](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@3.2.13...@aws-amplify/pubsub@3.2.14) (2020-12-17)

**Note:** Version bump only for package @aws-amplify/pubsub

## [3.2.13](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@3.2.12...@aws-amplify/pubsub@3.2.13) (2020-12-10)

**Note:** Version bump only for package @aws-amplify/pubsub

## [3.2.12](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@3.2.11...@aws-amplify/pubsub@3.2.12) (2020-11-30)

### Bug Fixes

- **@aws-amplify/pubsub:** AppSyncRealTimeProvider - fix unhandled promise rejection ([#7225](https://github.com/aws-amplify/amplify-js/issues/7225)) ([ba8a73f](https://github.com/aws-amplify/amplify-js/commit/ba8a73f41db6411b91b208fea3202408c55f029b))

## [3.2.11](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@3.2.10...@aws-amplify/pubsub@3.2.11) (2020-11-23)

### Bug Fixes

- **@aws-amplify/pubsub:** Subscriptions are prevented in Node for SSR ([#7236](https://github.com/aws-amplify/amplify-js/issues/7236)) ([c7b82f2](https://github.com/aws-amplify/amplify-js/commit/c7b82f2a8914cad917f448eca2d7dc3360a3f50c))

## [3.2.10](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@3.2.9...@aws-amplify/pubsub@3.2.10) (2020-11-20)

**Note:** Version bump only for package @aws-amplify/pubsub

## [3.2.9](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@3.2.8...@aws-amplify/pubsub@3.2.9) (2020-11-13)

**Note:** Version bump only for package @aws-amplify/pubsub

## [3.2.8](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@3.2.7...@aws-amplify/pubsub@3.2.8) (2020-11-03)

**Note:** Version bump only for package @aws-amplify/pubsub

## [3.2.7](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@3.2.6...@aws-amplify/pubsub@3.2.7) (2020-10-31)

### Bug Fixes

- **amazon-cognito-identity-js:** update random implementation ([#7090](https://github.com/aws-amplify/amplify-js/issues/7090)) ([7048453](https://github.com/aws-amplify/amplify-js/commit/70484532da8a9953384b00b223b2b3ba0c0e845e))

## [3.2.6](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@3.2.5...@aws-amplify/pubsub@3.2.6) (2020-10-29)

**Note:** Version bump only for package @aws-amplify/pubsub

## [3.2.5](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@3.2.4...@aws-amplify/pubsub@3.2.5) (2020-10-15)

### Bug Fixes

- **@aws-amplify/pubsub:** Block subscriptions for SSR, not Node ([#6937](https://github.com/aws-amplify/amplify-js/issues/6937)) ([e1d122b](https://github.com/aws-amplify/amplify-js/commit/e1d122bec0fb67eab0a696ee6e0ffa976631e4f0))

## [3.2.4](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@3.2.3...@aws-amplify/pubsub@3.2.4) (2020-10-01)

### Bug Fixes

- **@aws-amplify/datastore:** add token to currentAuthenticatedUser for OIDC ([#6858](https://github.com/aws-amplify/amplify-js/issues/6858)) ([61f7478](https://github.com/aws-amplify/amplify-js/commit/61f7478609fce7dd2f25c562aeb887d3f3db4a67))

## [3.2.3](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@3.2.2...@aws-amplify/pubsub@3.2.3) (2020-09-25)

### Bug Fixes

- Add files with Amplify.register to sideEffects array ([#6867](https://github.com/aws-amplify/amplify-js/issues/6867)) ([58ddbf8](https://github.com/aws-amplify/amplify-js/commit/58ddbf8811e44695d97b6ab8be8f7cd2a2242921))

## [3.2.2](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@3.2.1...@aws-amplify/pubsub@3.2.2) (2020-09-16)

**Note:** Version bump only for package @aws-amplify/pubsub

## [3.2.1](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@3.2.0...@aws-amplify/pubsub@3.2.1) (2020-09-15)

**Note:** Version bump only for package @aws-amplify/pubsub

# [3.2.0](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@3.1.1...@aws-amplify/pubsub@3.2.0) (2020-09-10)

### Features

- **@aws-amplify/datastore:** Add SSR support for DataStore ([#6726](https://github.com/aws-amplify/amplify-js/issues/6726)) ([e56aba6](https://github.com/aws-amplify/amplify-js/commit/e56aba642acc7eb3482f0e69454a530409d1b3ac))

## [3.1.1](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@3.1.0...@aws-amplify/pubsub@3.1.1) (2020-09-03)

**Note:** Version bump only for package @aws-amplify/pubsub

# [3.1.0](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@3.0.25...@aws-amplify/pubsub@3.1.0) (2020-09-03)

### Features

- **SSR:** withSSRContext ([#6146](https://github.com/aws-amplify/amplify-js/issues/6146)) ([1cb1afd](https://github.com/aws-amplify/amplify-js/commit/1cb1afd1e56135908dceb2ef6403f0b3e78067fe))

## [3.0.25](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@3.0.24...@aws-amplify/pubsub@3.0.25) (2020-09-01)

**Note:** Version bump only for package @aws-amplify/pubsub

## [3.0.24](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@3.0.23...@aws-amplify/pubsub@3.0.24) (2020-08-19)

### Bug Fixes

- **@aws-amplify/pubsub:** fix undefined observer ([#6436](https://github.com/aws-amplify/amplify-js/issues/6436)) ([c1256bb](https://github.com/aws-amplify/amplify-js/commit/c1256bba99f32616f0d89877ca100b27fca4eb64))

## [3.0.23](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@3.0.22...@aws-amplify/pubsub@3.0.23) (2020-08-06)

**Note:** Version bump only for package @aws-amplify/pubsub

## [3.0.22](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@3.0.21...@aws-amplify/pubsub@3.0.22) (2020-07-27)

**Note:** Version bump only for package @aws-amplify/pubsub

## [3.0.21](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@3.0.20...@aws-amplify/pubsub@3.0.21) (2020-07-22)

**Note:** Version bump only for package @aws-amplify/pubsub

## [3.0.20](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@3.0.19...@aws-amplify/pubsub@3.0.20) (2020-07-09)

**Note:** Version bump only for package @aws-amplify/pubsub

## [3.0.19](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@3.0.18...@aws-amplify/pubsub@3.0.19) (2020-07-07)

**Note:** Version bump only for package @aws-amplify/pubsub

## [3.0.18](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@3.0.17...@aws-amplify/pubsub@3.0.18) (2020-06-18)

**Note:** Version bump only for package @aws-amplify/pubsub

## [3.0.17](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@3.0.16...@aws-amplify/pubsub@3.0.17) (2020-06-09)

**Note:** Version bump only for package @aws-amplify/pubsub

## [3.0.16](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@3.0.15...@aws-amplify/pubsub@3.0.16) (2020-06-04)

**Note:** Version bump only for package @aws-amplify/pubsub

## [3.0.15](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@3.0.14...@aws-amplify/pubsub@3.0.15) (2020-06-03)

**Note:** Version bump only for package @aws-amplify/pubsub

## [3.0.14](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@3.0.13...@aws-amplify/pubsub@3.0.14) (2020-06-02)

### Bug Fixes

- **@aws-amplify/datastore:** Allow partial subscriptions. ([#5968](https://github.com/aws-amplify/amplify-js/issues/5968)) ([3331e9a](https://github.com/aws-amplify/amplify-js/commit/3331e9a713b38bb672aca5dc667ecef30b8820ce))

## [3.0.13](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@3.0.12...@aws-amplify/pubsub@3.0.13) (2020-05-26)

**Note:** Version bump only for package @aws-amplify/pubsub

## [3.0.12](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@3.0.11...@aws-amplify/pubsub@3.0.12) (2020-05-22)

**Note:** Version bump only for package @aws-amplify/pubsub

## [3.0.11](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@3.0.10...@aws-amplify/pubsub@3.0.11) (2020-05-14)

**Note:** Version bump only for package @aws-amplify/pubsub

## [3.0.10](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@3.0.9...@aws-amplify/pubsub@3.0.10) (2020-04-30)

**Note:** Version bump only for package @aws-amplify/pubsub

## [3.0.9](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@3.0.8...@aws-amplify/pubsub@3.0.9) (2020-04-24)

**Note:** Version bump only for package @aws-amplify/pubsub

## [3.0.8](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@3.0.7...@aws-amplify/pubsub@3.0.8) (2020-04-14)

**Note:** Version bump only for package @aws-amplify/pubsub

## [3.0.7](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@3.0.6...@aws-amplify/pubsub@3.0.7) (2020-04-08)

**Note:** Version bump only for package @aws-amplify/pubsub

## [3.0.6](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@3.0.5...@aws-amplify/pubsub@3.0.6) (2020-04-07)

**Note:** Version bump only for package @aws-amplify/pubsub

## [3.0.5](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@3.0.4...@aws-amplify/pubsub@3.0.5) (2020-04-03)

**Note:** Version bump only for package @aws-amplify/pubsub

## [3.0.4](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@3.0.3...@aws-amplify/pubsub@3.0.4) (2020-04-02)

**Note:** Version bump only for package @aws-amplify/pubsub

## [3.0.3](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@3.0.2...@aws-amplify/pubsub@3.0.3) (2020-04-01)

**Note:** Version bump only for package @aws-amplify/pubsub

## [3.0.2](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@3.0.1...@aws-amplify/pubsub@3.0.2) (2020-04-01)

**Note:** Version bump only for package @aws-amplify/pubsub

## [3.0.1](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@2.1.9...@aws-amplify/pubsub@3.0.1) (2020-03-31)

### Bug Fixes

- **@aws-amplify/pubsub:** fix ZenObservable import ([#3406](https://github.com/aws-amplify/amplify-js/issues/3406)) ([f25d4c2](https://github.com/aws-amplify/amplify-js/commit/f25d4c2902ec6593dbb8730dd5f5c8219c3d395b))

### Reverts

- Revert "Publish" ([1319d31](https://github.com/aws-amplify/amplify-js/commit/1319d319b69717e76660fbfa6f1a845195c6d635))

## [2.1.9](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@2.1.8...@aws-amplify/pubsub@2.1.9) (2020-03-30)

**Note:** Version bump only for package @aws-amplify/pubsub

## [2.1.8](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@2.1.7...@aws-amplify/pubsub@2.1.8) (2020-03-25)

**Note:** Version bump only for package @aws-amplify/pubsub

## [2.1.7](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@2.1.6...@aws-amplify/pubsub@2.1.7) (2020-02-28)

**Note:** Version bump only for package @aws-amplify/pubsub

## [2.1.6](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@2.1.5...@aws-amplify/pubsub@2.1.6) (2020-02-14)

**Note:** Version bump only for package @aws-amplify/pubsub

## [2.1.5](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@2.1.3...@aws-amplify/pubsub@2.1.5) (2020-02-07)

### Bug Fixes

- **cache:** export correct module for RN ([#4786](https://github.com/aws-amplify/amplify-js/issues/4786)) ([a15730c](https://github.com/aws-amplify/amplify-js/commit/a15730cc50692d9d31a0f586c3544b3dcdbea659))

## [2.1.3](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@2.1.2...@aws-amplify/pubsub@2.1.3) (2020-01-10)

### Bug Fixes

- [#4311](https://github.com/aws-amplify/amplify-js/issues/4311) Update main entry field to point to CJS builds instead of webpack bundles ([#4678](https://github.com/aws-amplify/amplify-js/issues/4678)) ([54fbdf4](https://github.com/aws-amplify/amplify-js/commit/54fbdf4b1393567735fb7b5f4144db273f1a5f6a))

## [2.1.2](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@2.1.1...@aws-amplify/pubsub@2.1.2) (2019-12-18)

**Note:** Version bump only for package @aws-amplify/pubsub

## [2.1.1](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@2.1.0...@aws-amplify/pubsub@2.1.1) (2019-12-03)

**Note:** Version bump only for package @aws-amplify/pubsub

# [2.1.0](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@1.2.4...@aws-amplify/pubsub@2.1.0) (2019-11-15)

### Features

- enable watch mode for builds ([#4358](https://github.com/aws-amplify/amplify-js/issues/4358)) ([055e530](https://github.com/aws-amplify/amplify-js/commit/055e5308efc308ae6beee78f8963bb2f812e1f85))

## [1.2.4](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@1.2.3...@aws-amplify/pubsub@1.2.4) (2019-10-29)

**Note:** Version bump only for package @aws-amplify/pubsub

## [1.2.3](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/pubsub@1.2.2...@aws-amplify/pubsub@1.2.3) (2019-10-23)

**Note:** Version bump only for package @aws-amplify/pubsub

## [1.2.2](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.2.0...@aws-amplify/pubsub@1.2.2) (2019-10-10)

**Note:** Version bump only for package @aws-amplify/pubsub

# [1.2.0](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.1.2...@aws-amplify/pubsub@1.2.0) (2019-10-10)

### Features

- Added Prettier formatting ([4dfd9aa](https://github.com/aws/aws-amplify/commit/4dfd9aa9ab900307c9d17c68448a6ca4aa08fd5a))

## [1.1.2](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.1.1...@aws-amplify/pubsub@1.1.2) (2019-09-05)

**Note:** Version bump only for package @aws-amplify/pubsub

## [1.1.1](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.1.0...@aws-amplify/pubsub@1.1.1) (2019-09-04)

### Bug Fixes

- **@aws-amplify/pubsub:** call observer.error on disconnect for MqttOverWSProvider ([0795db6](https://github.com/aws/aws-amplify/commit/0795db6))
- **@aws-amplify/pubsub:** sending connection error to observable on AWSAppSyncProvider ([8b7cac7](https://github.com/aws/aws-amplify/commit/8b7cac7))

# [1.1.0](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.32...@aws-amplify/pubsub@1.1.0) (2019-08-05)

### Features

- Add support for local testing of api and storage ([#3806](https://github.com/aws/aws-amplify/issues/3806)) ([4390e8e](https://github.com/aws/aws-amplify/commit/4390e8e))

## [1.0.32](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.31...@aws-amplify/pubsub@1.0.32) (2019-07-31)

**Note:** Version bump only for package @aws-amplify/pubsub

## [1.0.31](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.30...@aws-amplify/pubsub@1.0.31) (2019-07-30)

**Note:** Version bump only for package @aws-amplify/pubsub

## [1.0.30](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.29...@aws-amplify/pubsub@1.0.30) (2019-07-18)

**Note:** Version bump only for package @aws-amplify/pubsub

<a name="1.0.29"></a>

## [1.0.29](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.29-unstable.4...@aws-amplify/pubsub@1.0.29) (2019-06-17)

**Note:** Version bump only for package @aws-amplify/pubsub

<a name="1.0.29-unstable.4"></a>

## [1.0.29-unstable.4](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.29-unstable.3...@aws-amplify/pubsub@1.0.29-unstable.4) (2019-06-17)

### Bug Fixes

- **@aws-amplify/pubsub:** fix the typescript error ([#3461](https://github.com/aws/aws-amplify/issues/3461)) ([3497986](https://github.com/aws/aws-amplify/commit/3497986))

<a name="1.0.29-unstable.3"></a>

## [1.0.29-unstable.3](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.29-unstable.2...@aws-amplify/pubsub@1.0.29-unstable.3) (2019-06-14)

**Note:** Version bump only for package @aws-amplify/pubsub

<a name="1.0.29-unstable.2"></a>

## [1.0.29-unstable.2](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.29-unstable.1...@aws-amplify/pubsub@1.0.29-unstable.2) (2019-06-04)

### Bug Fixes

- **@aws-amplify/pubsub:** catch and throw the error when subscribing using Mqtt ([#3376](https://github.com/aws/aws-amplify/issues/3376)) ([08ce6eb](https://github.com/aws/aws-amplify/commit/08ce6eb))

<a name="1.0.29-unstable.1"></a>

## [1.0.29-unstable.1](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.28...@aws-amplify/pubsub@1.0.29-unstable.1) (2019-05-24)

### Bug Fixes

- **aws-amplify:** manual version bumps for lerna issue ([9ce5a72](https://github.com/aws/aws-amplify/commit/9ce5a72))

<a name="1.0.28"></a>

## [1.0.28](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.28-unstable.0...@aws-amplify/pubsub@1.0.28) (2019-05-14)

**Note:** Version bump only for package @aws-amplify/pubsub

<a name="1.0.28-unstable.0"></a>

## [1.0.28-unstable.0](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.27...@aws-amplify/pubsub@1.0.28-unstable.0) (2019-05-13)

**Note:** Version bump only for package @aws-amplify/pubsub

<a name="1.0.27"></a>

## [1.0.27](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.27-unstable.2...@aws-amplify/pubsub@1.0.27) (2019-05-06)

**Note:** Version bump only for package @aws-amplify/pubsub

<a name="1.0.27-unstable.2"></a>

## [1.0.27-unstable.2](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.27-unstable.1...@aws-amplify/pubsub@1.0.27-unstable.2) (2019-05-06)

### Features

- **pubsub:** Enable PubSub to work along side GraphQL/Appsync ([d8c972d](https://github.com/aws/aws-amplify/commit/d8c972d))

<a name="1.0.27-unstable.1"></a>

## [1.0.27-unstable.1](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.27-unstable.0...@aws-amplify/pubsub@1.0.27-unstable.1) (2019-04-17)

**Note:** Version bump only for package @aws-amplify/pubsub

<a name="1.0.27-unstable.0"></a>

## [1.0.27-unstable.0](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.26...@aws-amplify/pubsub@1.0.27-unstable.0) (2019-04-12)

**Note:** Version bump only for package @aws-amplify/pubsub

<a name="1.0.26"></a>

## [1.0.26](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.26-unstable.1...@aws-amplify/pubsub@1.0.26) (2019-04-04)

**Note:** Version bump only for package @aws-amplify/pubsub

<a name="1.0.26-unstable.1"></a>

## [1.0.26-unstable.1](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.26-unstable.0...@aws-amplify/pubsub@1.0.26-unstable.1) (2019-04-04)

**Note:** Version bump only for package @aws-amplify/pubsub

<a name="1.0.26-unstable.0"></a>

## [1.0.26-unstable.0](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.25...@aws-amplify/pubsub@1.0.26-unstable.0) (2019-04-02)

**Note:** Version bump only for package @aws-amplify/pubsub

<a name="1.0.25"></a>

## [1.0.25](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.25-unstable.1...@aws-amplify/pubsub@1.0.25) (2019-03-28)

**Note:** Version bump only for package @aws-amplify/pubsub

<a name="1.0.25-unstable.1"></a>

## [1.0.25-unstable.1](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.25-unstable.0...@aws-amplify/pubsub@1.0.25-unstable.1) (2019-03-28)

**Note:** Version bump only for package @aws-amplify/pubsub

<a name="1.0.25-unstable.0"></a>

## [1.0.25-unstable.0](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.24...@aws-amplify/pubsub@1.0.25-unstable.0) (2019-03-22)

**Note:** Version bump only for package @aws-amplify/pubsub

<a name="1.0.24"></a>

## [1.0.24](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.24-unstable.0...@aws-amplify/pubsub@1.0.24) (2019-03-06)

**Note:** Version bump only for package @aws-amplify/pubsub

<a name="1.0.24-unstable.0"></a>

## [1.0.24-unstable.0](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.23...@aws-amplify/pubsub@1.0.24-unstable.0) (2019-03-05)

**Note:** Version bump only for package @aws-amplify/pubsub

<a name="1.0.23"></a>

## [1.0.23](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.23-unstable.3...@aws-amplify/pubsub@1.0.23) (2019-03-04)

**Note:** Version bump only for package @aws-amplify/pubsub

<a name="1.0.23-unstable.3"></a>

## [1.0.23-unstable.3](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.23-unstable.2...@aws-amplify/pubsub@1.0.23-unstable.3) (2019-03-04)

**Note:** Version bump only for package @aws-amplify/pubsub

<a name="1.0.23-unstable.2"></a>

## [1.0.23-unstable.2](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.23-unstable.1...@aws-amplify/pubsub@1.0.23-unstable.2) (2019-02-27)

**Note:** Version bump only for package @aws-amplify/pubsub

<a name="1.0.23-unstable.1"></a>

## [1.0.23-unstable.1](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.23-unstable.0...@aws-amplify/pubsub@1.0.23-unstable.1) (2019-02-27)

**Note:** Version bump only for package @aws-amplify/pubsub

<a name="1.0.23-unstable.0"></a>

## [1.0.23-unstable.0](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.22...@aws-amplify/pubsub@1.0.23-unstable.0) (2019-01-10)

**Note:** Version bump only for package @aws-amplify/pubsub

<a name="1.0.22"></a>

## [1.0.22](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.22-unstable.0...@aws-amplify/pubsub@1.0.22) (2019-01-10)

**Note:** Version bump only for package @aws-amplify/pubsub

<a name="1.0.22-unstable.0"></a>

## [1.0.22-unstable.0](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.21...@aws-amplify/pubsub@1.0.22-unstable.0) (2018-12-26)

**Note:** Version bump only for package @aws-amplify/pubsub

<a name="1.0.21"></a>

## [1.0.21](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.21-unstable.0...@aws-amplify/pubsub@1.0.21) (2018-12-26)

**Note:** Version bump only for package @aws-amplify/pubsub

<a name="1.0.21-unstable.0"></a>

## [1.0.21-unstable.0](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.20...@aws-amplify/pubsub@1.0.21-unstable.0) (2018-12-22)

**Note:** Version bump only for package @aws-amplify/pubsub

<a name="1.0.20"></a>

## [1.0.20](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.20-unstable.0...@aws-amplify/pubsub@1.0.20) (2018-12-13)

**Note:** Version bump only for package @aws-amplify/pubsub

<a name="1.0.20-unstable.0"></a>

## [1.0.20-unstable.0](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.19...@aws-amplify/pubsub@1.0.20-unstable.0) (2018-12-07)

**Note:** Version bump only for package @aws-amplify/pubsub

<a name="1.0.19"></a>

## [1.0.19](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.19-unstable.4...@aws-amplify/pubsub@1.0.19) (2018-12-03)

**Note:** Version bump only for package @aws-amplify/pubsub

<a name="1.0.19-unstable.4"></a>

## [1.0.19-unstable.4](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.19-unstable.3...@aws-amplify/pubsub@1.0.19-unstable.4) (2018-11-27)

**Note:** Version bump only for package @aws-amplify/pubsub

<a name="1.0.19-unstable.3"></a>

## [1.0.19-unstable.3](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.19-unstable.2...@aws-amplify/pubsub@1.0.19-unstable.3) (2018-11-26)

**Note:** Version bump only for package @aws-amplify/pubsub

<a name="1.0.19-unstable.2"></a>

## [1.0.19-unstable.2](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.19-unstable.1...@aws-amplify/pubsub@1.0.19-unstable.2) (2018-11-20)

**Note:** Version bump only for package @aws-amplify/pubsub

<a name="1.0.19-unstable.1"></a>

## [1.0.19-unstable.1](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.19-unstable.0...@aws-amplify/pubsub@1.0.19-unstable.1) (2018-11-19)

**Note:** Version bump only for package @aws-amplify/pubsub

<a name="1.0.19-unstable.0"></a>

## [1.0.19-unstable.0](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.18...@aws-amplify/pubsub@1.0.19-unstable.0) (2018-11-15)

**Note:** Version bump only for package @aws-amplify/pubsub

<a name="1.0.18"></a>

## [1.0.18](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.18-unstable.3...@aws-amplify/pubsub@1.0.18) (2018-11-12)

**Note:** Version bump only for package @aws-amplify/pubsub

<a name="1.0.18-unstable.3"></a>

## [1.0.18-unstable.3](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.18-unstable.2...@aws-amplify/pubsub@1.0.18-unstable.3) (2018-11-12)

### Bug Fixes

- **@aws-amplify/pubsub:** correctly match # and + wildcards in message topic ([#2008](https://github.com/aws/aws-amplify/issues/2008)) ([522372e](https://github.com/aws/aws-amplify/commit/522372e))

<a name="1.0.18-unstable.2"></a>

## [1.0.18-unstable.2](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.18-unstable.1...@aws-amplify/pubsub@1.0.18-unstable.2) (2018-11-10)

**Note:** Version bump only for package @aws-amplify/pubsub

<a name="1.0.18-unstable.1"></a>

## [1.0.18-unstable.1](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.18-unstable.0...@aws-amplify/pubsub@1.0.18-unstable.1) (2018-11-09)

### Bug Fixes

- **pubsub,appsync:** Fix NPE when unsubscribing ([#1955](https://github.com/aws/aws-amplify/issues/1955)) ([e651728](https://github.com/aws/aws-amplify/commit/e651728)), closes [#1940](https://github.com/aws/aws-amplify/issues/1940)

<a name="1.0.18-unstable.0"></a>

## [1.0.18-unstable.0](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.17...@aws-amplify/pubsub@1.0.18-unstable.0) (2018-11-06)

**Note:** Version bump only for package @aws-amplify/pubsub

<a name="1.0.17"></a>

## [1.0.17](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.17-unstable.0...@aws-amplify/pubsub@1.0.17) (2018-11-01)

**Note:** Version bump only for package @aws-amplify/pubsub

<a name="1.0.17-unstable.0"></a>

## [1.0.17-unstable.0](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.16...@aws-amplify/pubsub@1.0.17-unstable.0) (2018-10-30)

**Note:** Version bump only for package @aws-amplify/pubsub

<a name="1.0.16"></a>

## [1.0.16](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.16-unstable.3...@aws-amplify/pubsub@1.0.16) (2018-10-17)

**Note:** Version bump only for package @aws-amplify/pubsub

<a name="1.0.16-unstable.3"></a>

## [1.0.16-unstable.3](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.16-unstable.2...@aws-amplify/pubsub@1.0.16-unstable.3) (2018-10-16)

**Note:** Version bump only for package @aws-amplify/pubsub

<a name="1.0.16-unstable.2"></a>

## [1.0.16-unstable.2](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.16-unstable.1...@aws-amplify/pubsub@1.0.16-unstable.2) (2018-10-08)

**Note:** Version bump only for package @aws-amplify/pubsub

<a name="1.0.16-unstable.1"></a>

## [1.0.16-unstable.1](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.16-unstable.0...@aws-amplify/pubsub@1.0.16-unstable.1) (2018-10-05)

**Note:** Version bump only for package @aws-amplify/pubsub

<a name="1.0.16-unstable.0"></a>

## [1.0.16-unstable.0](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.15-unstable.2...@aws-amplify/pubsub@1.0.16-unstable.0) (2018-10-05)

**Note:** Version bump only for package @aws-amplify/pubsub

<a name="1.0.15"></a>

## [1.0.15](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.15-unstable.2...@aws-amplify/pubsub@1.0.15) (2018-10-04)

**Note:** Version bump only for package @aws-amplify/pubsub

<a name="1.0.15-unstable.2"></a>

## [1.0.15-unstable.2](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.15-unstable.1...@aws-amplify/pubsub@1.0.15-unstable.2) (2018-10-03)

**Note:** Version bump only for package @aws-amplify/pubsub

<a name="1.0.15-unstable.1"></a>

## [1.0.15-unstable.1](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.15-unstable.0...@aws-amplify/pubsub@1.0.15-unstable.1) (2018-10-03)

### Bug Fixes

- **@aws-amplify/pubsub:** paho-mqtt typescript ([#1821](https://github.com/aws/aws-amplify/issues/1821)) ([4d0802c](https://github.com/aws/aws-amplify/commit/4d0802c))

<a name="1.0.15-unstable.0"></a>

## [1.0.15-unstable.0](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.14-unstable.1...@aws-amplify/pubsub@1.0.15-unstable.0) (2018-10-03)

**Note:** Version bump only for package @aws-amplify/pubsub

<a name="1.0.14"></a>

## [1.0.14](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.14-unstable.1...@aws-amplify/pubsub@1.0.14) (2018-10-03)

**Note:** Version bump only for package @aws-amplify/pubsub

<a name="1.0.14-unstable.1"></a>

## [1.0.14-unstable.1](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.14-unstable.0...@aws-amplify/pubsub@1.0.14-unstable.1) (2018-10-01)

**Note:** Version bump only for package @aws-amplify/pubsub

<a name="1.0.14-unstable.0"></a>

## [1.0.14-unstable.0](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.13...@aws-amplify/pubsub@1.0.14-unstable.0) (2018-09-28)

**Note:** Version bump only for package @aws-amplify/pubsub

<a name="1.0.13"></a>

## [1.0.13](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.13-unstable.2...@aws-amplify/pubsub@1.0.13) (2018-09-27)

**Note:** Version bump only for package @aws-amplify/pubsub

<a name="1.0.13-unstable.2"></a>

## [1.0.13-unstable.2](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.13-unstable.1...@aws-amplify/pubsub@1.0.13-unstable.2) (2018-09-25)

**Note:** Version bump only for package @aws-amplify/pubsub

<a name="1.0.13-unstable.1"></a>

## [1.0.13-unstable.1](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.13-unstable.0...@aws-amplify/pubsub@1.0.13-unstable.1) (2018-09-22)

**Note:** Version bump only for package @aws-amplify/pubsub

<a name="1.0.13-unstable.0"></a>

## [1.0.13-unstable.0](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.12...@aws-amplify/pubsub@1.0.13-unstable.0) (2018-09-22)

### Bug Fixes

- **pubsub,api-test:** Do not disconnect active mqtt connections when establishing new ones. ([#1649](https://github.com/aws/aws-amplify/issues/1649)) ([b19d688](https://github.com/aws/aws-amplify/commit/b19d688))

<a name="1.0.12"></a>

## [1.0.12](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.12-unstable.0...@aws-amplify/pubsub@1.0.12) (2018-09-21)

**Note:** Version bump only for package @aws-amplify/pubsub

<a name="1.0.12-unstable.0"></a>

## [1.0.12-unstable.0](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.10...@aws-amplify/pubsub@1.0.12-unstable.0) (2018-09-21)

### Bug Fixes

- **@aws-amplify/api:** send websocket disconnect errors thru observable and add paho client on vendor ([#1698](https://github.com/aws/aws-amplify/issues/1698)) ([72c6b4b](https://github.com/aws/aws-amplify/commit/72c6b4b))

<a name="1.0.11"></a>

## [1.0.11](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.10...@aws-amplify/pubsub@1.0.11) (2018-09-21)

**Note:** Version bump only for package @aws-amplify/pubsub

<a name="1.0.10"></a>

## [1.0.10](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.9...@aws-amplify/pubsub@1.0.10) (2018-09-17)

### Bug Fixes

- **pubsub,api,appsync:** Use subscriber-id header (AppSync subscription) ([#1618](https://github.com/aws/aws-amplify/issues/1618)) ([03f2517](https://github.com/aws/aws-amplify/commit/03f2517))

<a name="1.0.9"></a>

## [1.0.9](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.8...@aws-amplify/pubsub@1.0.9) (2018-09-12)

### Bug Fixes

- **pubsub:** Better handling of multiple AppSync subscriptions ([#1611](https://github.com/aws/aws-amplify/issues/1611)) ([6c86500](https://github.com/aws/aws-amplify/commit/6c86500))

<a name="1.0.8"></a>

## [1.0.8](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.7...@aws-amplify/pubsub@1.0.8) (2018-09-09)

**Note:** Version bump only for package @aws-amplify/pubsub

<a name="1.0.8-unstable.1"></a>

## [1.0.8-unstable.1](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.7...@aws-amplify/pubsub@1.0.8-unstable.1) (2018-08-30)

**Note:** Version bump only for package @aws-amplify/pubsub

<a name="1.0.7"></a>

## [1.0.7](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.6-unstable.1...@aws-amplify/pubsub@1.0.7) (2018-08-28)

**Note:** Version bump only for package @aws-amplify/pubsub

<a name="1.0.6-unstable.1"></a>

## [1.0.6-unstable.1](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.6-unstable.0...@aws-amplify/pubsub@1.0.6-unstable.1) (2018-08-20)

**Note:** Version bump only for package @aws-amplify/pubsub

<a name="1.0.6-unstable.0"></a>

## [1.0.6-unstable.0](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.5...@aws-amplify/pubsub@1.0.6-unstable.0) (2018-08-19)

### Bug Fixes

- **aws-amplify-angular:** Angular rollup ([#1441](https://github.com/aws/aws-amplify/issues/1441)) ([eb84e01](https://github.com/aws/aws-amplify/commit/eb84e01))

<a name="1.0.5"></a>

## [1.0.5](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.5-unstable.0...@aws-amplify/pubsub@1.0.5) (2018-08-14)

**Note:** Version bump only for package @aws-amplify/pubsub

<a name="1.0.5-unstable.0"></a>

## [1.0.5-unstable.0](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.4...@aws-amplify/pubsub@1.0.5-unstable.0) (2018-08-09)

**Note:** Version bump only for package @aws-amplify/pubsub

<a name="1.0.4"></a>

## [1.0.4](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.3-unstable.1...@aws-amplify/pubsub@1.0.4) (2018-08-06)

**Note:** Version bump only for package @aws-amplify/pubsub

<a name="1.0.3-unstable.1"></a>

## [1.0.3-unstable.1](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.3...@aws-amplify/pubsub@1.0.3-unstable.1) (2018-08-06)

**Note:** Version bump only for package @aws-amplify/pubsub

<a name="1.0.3"></a>

## [1.0.3](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.3-unstable.0...@aws-amplify/pubsub@1.0.3) (2018-07-28)

**Note:** Version bump only for package @aws-amplify/pubsub

<a name="1.0.3-unstable.0"></a>

## [1.0.3-unstable.0](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.2...@aws-amplify/pubsub@1.0.3-unstable.0) (2018-07-26)

**Note:** Version bump only for package @aws-amplify/pubsub

<a name="1.0.2"></a>

## [1.0.2](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.2-unstable.0...@aws-amplify/pubsub@1.0.2) (2018-07-19)

**Note:** Version bump only for package @aws-amplify/pubsub

<a name="1.0.2-unstable.0"></a>

## [1.0.2-unstable.0](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.1...@aws-amplify/pubsub@1.0.2-unstable.0) (2018-07-19)

**Note:** Version bump only for package @aws-amplify/pubsub

<a name="1.0.1"></a>

## [1.0.1](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.1-unstable.2...@aws-amplify/pubsub@1.0.1) (2018-07-18)

**Note:** Version bump only for package @aws-amplify/pubsub

<a name="1.0.1-unstable.2"></a>

## [1.0.1-unstable.2](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.1-unstable.1...@aws-amplify/pubsub@1.0.1-unstable.2) (2018-07-18)

**Note:** Version bump only for package @aws-amplify/pubsub

<a name="1.0.1-unstable.1"></a>

## [1.0.1-unstable.1](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.1...@aws-amplify/pubsub@1.0.1-unstable.1) (2018-07-18)

**Note:** Version bump only for package @aws-amplify/pubsub

<a name="1.0.1-unstable.0"></a>

## [1.0.1-unstable.0](https://github.com/aws/aws-amplify/compare/@aws-amplify/pubsub@1.0.1...@aws-amplify/pubsub@1.0.1-unstable.0) (2018-07-18)

**Note:** Version bump only for package @aws-amplify/pubsub

<a name="0.1.1-unstable.0"></a>

## 0.1.1-unstable.0 (2018-06-27)

**Note:** Version bump only for package @aws-amplify/pubsub
