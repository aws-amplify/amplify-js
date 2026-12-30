# Change Log

## 6.2.2

### Patch Changes

- Updated dependencies [[`d1d038e`](https://github.com/aws-amplify/amplify-js/commit/d1d038eabdbe8644e725ac47a2659277b7a0d18f), [`cafdbdc`](https://github.com/aws-amplify/amplify-js/commit/cafdbdc2936b7d0b21bf156262b1923413f96df5)]:
  - @aws-amplify/storage@6.18.1

## 6.2.1

### Patch Changes

- Updated dependencies [[`909a7a1`](https://github.com/aws-amplify/amplify-js/commit/909a7a1234eddd53f4ce7132ad6a73d101ab1927)]:
  - @aws-amplify/storage@6.18.0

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

- Updated dependencies [[`736d81d`](https://github.com/aws-amplify/amplify-js/commit/736d81d694b1df633e519881f73d1a942d6ccbe6)]:
  - @aws-amplify/storage@6.17.0

## 6.1.73

### Patch Changes

- Updated dependencies [[`5297398`](https://github.com/aws-amplify/amplify-js/commit/52973988551378d24adb585a1c3aace4632a38d6)]:
  - @aws-amplify/storage@6.16.0

## 6.1.72

### Patch Changes

- [#14788](https://github.com/aws-amplify/amplify-js/pull/14788) [`9fbd3ba`](https://github.com/aws-amplify/amplify-js/commit/9fbd3bae72bbbb00854affc8fdc9b18b13869afd) Thanks [@AdrianoNicolucci](https://github.com/AdrianoNicolucci)! - Remove unused uuid dependency from @aws-amplify/api-graphql, @aws-amplify/interactions, and @aws-amplify/predictions packages. All UUID generation is now consolidated through @aws-amplify/core's amplifyUuid wrapper, addressing security advisory GHSA-w5hq-g745-h8pq.

- Updated dependencies [[`aa831db`](https://github.com/aws-amplify/amplify-js/commit/aa831db73e0bc5985c41907e159cc7fa4c81341d), [`d01b650`](https://github.com/aws-amplify/amplify-js/commit/d01b650a36bfb6d04cd6f946078b0988effa47d2)]:
  - @aws-amplify/storage@6.15.0

## 6.1.71

### Patch Changes

- [#14757](https://github.com/aws-amplify/amplify-js/pull/14757) [`e3b6b96`](https://github.com/aws-amplify/amplify-js/commit/e3b6b96f47d62c3e69013b08629b389cfa5d6d77) Thanks [@bobbor](https://github.com/bobbor)! - chore: bump aws-sdk's to v3.1012.0

- Updated dependencies [[`e3b6b96`](https://github.com/aws-amplify/amplify-js/commit/e3b6b96f47d62c3e69013b08629b389cfa5d6d77), [`8641160`](https://github.com/aws-amplify/amplify-js/commit/8641160ab7c8f3342ec349c533070ddb8665f82c)]:
  - @aws-amplify/core@6.16.2
  - @aws-amplify/storage@6.14.0

## 6.1.70

### Patch Changes

- Updated dependencies [[`e2b77fa`](https://github.com/aws-amplify/amplify-js/commit/e2b77fa89b17251da6df8c51959e5253c7614f09)]:
  - @aws-amplify/storage@6.13.2

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [6.1.69](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@6.1.67...@aws-amplify/predictions@6.1.69) (2026-02-05)

**Note:** Version bump only for package @aws-amplify/predictions

## [6.1.67](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@6.1.66...@aws-amplify/predictions@6.1.67) (2026-01-22)

**Note:** Version bump only for package @aws-amplify/predictions

## [6.1.66](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@6.1.65...@aws-amplify/predictions@6.1.66) (2026-01-15)

### Bug Fixes

- update AWS SDK packages to resolve @smithy/config-resolver ([#14667](https://github.com/aws-amplify/amplify-js/issues/14667)) ([fb5e0bc](https://github.com/aws-amplify/amplify-js/commit/fb5e0bc706bb05ac374f456a27a650af49f87c40))

## [6.1.65](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@6.1.64...@aws-amplify/predictions@6.1.65) (2025-12-10)

**Note:** Version bump only for package @aws-amplify/predictions

## [6.1.64](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@6.1.63...@aws-amplify/predictions@6.1.64) (2025-11-06)

**Note:** Version bump only for package @aws-amplify/predictions

## [6.1.63](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@6.1.62...@aws-amplify/predictions@6.1.63) (2025-09-29)

**Note:** Version bump only for package @aws-amplify/predictions

## [6.1.62](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@6.1.61...@aws-amplify/predictions@6.1.62) (2025-09-11)

**Note:** Version bump only for package @aws-amplify/predictions

## [6.1.61](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@6.1.60...@aws-amplify/predictions@6.1.61) (2025-08-06)

**Note:** Version bump only for package @aws-amplify/predictions

## [6.1.60](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@6.1.59...@aws-amplify/predictions@6.1.60) (2025-07-23)

**Note:** Version bump only for package @aws-amplify/predictions

## [6.1.59](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@6.1.58...@aws-amplify/predictions@6.1.59) (2025-07-03)

### Bug Fixes

- error building expo application ([#14436](https://github.com/aws-amplify/amplify-js/issues/14436)) ([f14dc87](https://github.com/aws-amplify/amplify-js/commit/f14dc873a05030fd3e98400451a82bf7d509c3d4))

## [6.1.58](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@6.1.57...@aws-amplify/predictions@6.1.58) (2025-07-02)

**Note:** Version bump only for package @aws-amplify/predictions

## [6.1.57](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@6.1.56...@aws-amplify/predictions@6.1.57) (2025-06-17)

**Note:** Version bump only for package @aws-amplify/predictions

## [6.1.56](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@6.1.55...@aws-amplify/predictions@6.1.56) (2025-05-27)

**Note:** Version bump only for package @aws-amplify/predictions

## [6.1.55](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@6.1.54...@aws-amplify/predictions@6.1.55) (2025-04-28)

**Note:** Version bump only for package @aws-amplify/predictions

## [6.1.54](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@6.1.53...@aws-amplify/predictions@6.1.54) (2025-04-21)

**Note:** Version bump only for package @aws-amplify/predictions

## [6.1.53](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@6.1.52...@aws-amplify/predictions@6.1.53) (2025-04-09)

**Note:** Version bump only for package @aws-amplify/predictions

## [6.1.52](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@6.1.51...@aws-amplify/predictions@6.1.52) (2025-03-28)

**Note:** Version bump only for package @aws-amplify/predictions

## [6.1.51](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@6.1.50...@aws-amplify/predictions@6.1.51) (2025-03-25)

**Note:** Version bump only for package @aws-amplify/predictions

## [6.1.50](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@6.1.49...@aws-amplify/predictions@6.1.50) (2025-03-21)

**Note:** Version bump only for package @aws-amplify/predictions

## [6.1.49](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@6.1.48...@aws-amplify/predictions@6.1.49) (2025-03-14)

**Note:** Version bump only for package @aws-amplify/predictions

## [6.1.48](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@6.1.47...@aws-amplify/predictions@6.1.48) (2025-03-07)

**Note:** Version bump only for package @aws-amplify/predictions

## [6.1.47](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@6.1.46...@aws-amplify/predictions@6.1.47) (2025-03-05)

**Note:** Version bump only for package @aws-amplify/predictions

## [6.1.46](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@6.1.45...@aws-amplify/predictions@6.1.46) (2025-02-27)

**Note:** Version bump only for package @aws-amplify/predictions

## [6.1.45](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@6.1.44...@aws-amplify/predictions@6.1.45) (2025-02-20)

**Note:** Version bump only for package @aws-amplify/predictions

## [6.1.44](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@6.1.43...@aws-amplify/predictions@6.1.44) (2025-02-12)

**Note:** Version bump only for package @aws-amplify/predictions

## [6.1.43](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@6.1.42...@aws-amplify/predictions@6.1.43) (2025-02-04)

**Note:** Version bump only for package @aws-amplify/predictions

## [6.1.42](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@6.1.41...@aws-amplify/predictions@6.1.42) (2025-01-24)

**Note:** Version bump only for package @aws-amplify/predictions

## [6.1.41](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@6.1.40...@aws-amplify/predictions@6.1.41) (2025-01-14)

**Note:** Version bump only for package @aws-amplify/predictions

## [6.1.40](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@6.1.39...@aws-amplify/predictions@6.1.40) (2025-01-03)

**Note:** Version bump only for package @aws-amplify/predictions

## [6.1.39](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@6.1.38...@aws-amplify/predictions@6.1.39) (2024-12-19)

**Note:** Version bump only for package @aws-amplify/predictions

## [6.1.38](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@6.1.37...@aws-amplify/predictions@6.1.38) (2024-12-12)

**Note:** Version bump only for package @aws-amplify/predictions

## [6.1.37](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@6.1.36...@aws-amplify/predictions@6.1.37) (2024-12-03)

**Note:** Version bump only for package @aws-amplify/predictions

## [6.1.36](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@6.1.35...@aws-amplify/predictions@6.1.36) (2024-12-03)

**Note:** Version bump only for package @aws-amplify/predictions

## [6.1.35](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@6.1.34...@aws-amplify/predictions@6.1.35) (2024-11-25)

**Note:** Version bump only for package @aws-amplify/predictions

## [6.1.34](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@6.1.33...@aws-amplify/predictions@6.1.34) (2024-11-20)

**Note:** Version bump only for package @aws-amplify/predictions

## [6.1.33](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@6.1.32...@aws-amplify/predictions@6.1.33) (2024-11-13)

**Note:** Version bump only for package @aws-amplify/predictions

## [6.1.32](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@6.1.31...@aws-amplify/predictions@6.1.32) (2024-11-12)

**Note:** Version bump only for package @aws-amplify/predictions

## [6.1.31](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@6.1.30...@aws-amplify/predictions@6.1.31) (2024-10-31)

**Note:** Version bump only for package @aws-amplify/predictions

## [6.1.30](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@6.1.29...@aws-amplify/predictions@6.1.30) (2024-10-29)

**Note:** Version bump only for package @aws-amplify/predictions

## [6.1.29](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@6.1.28...@aws-amplify/predictions@6.1.29) (2024-10-25)

**Note:** Version bump only for package @aws-amplify/predictions

## [6.1.28](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@6.1.27...@aws-amplify/predictions@6.1.28) (2024-10-21)

**Note:** Version bump only for package @aws-amplify/predictions

## [6.1.27](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@6.1.26...@aws-amplify/predictions@6.1.27) (2024-10-15)

**Note:** Version bump only for package @aws-amplify/predictions

## [6.1.26](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@6.1.25...@aws-amplify/predictions@6.1.26) (2024-10-05)

**Note:** Version bump only for package @aws-amplify/predictions

## [6.1.25](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@6.1.24...@aws-amplify/predictions@6.1.25) (2024-09-30)

**Note:** Version bump only for package @aws-amplify/predictions

## [6.1.24](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@6.1.23...@aws-amplify/predictions@6.1.24) (2024-09-17)

**Note:** Version bump only for package @aws-amplify/predictions

## [6.1.23](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@6.1.22...@aws-amplify/predictions@6.1.23) (2024-09-16)

**Note:** Version bump only for package @aws-amplify/predictions

## [6.1.22](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@6.1.21...@aws-amplify/predictions@6.1.22) (2024-09-04)

**Note:** Version bump only for package @aws-amplify/predictions

## [6.1.21](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@6.1.20...@aws-amplify/predictions@6.1.21) (2024-09-03)

**Note:** Version bump only for package @aws-amplify/predictions

## [6.1.20](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@6.1.19...@aws-amplify/predictions@6.1.20) (2024-08-26)

**Note:** Version bump only for package @aws-amplify/predictions

## [6.1.19](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@6.1.18...@aws-amplify/predictions@6.1.19) (2024-08-21)

**Note:** Version bump only for package @aws-amplify/predictions

## [6.1.18](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@6.1.17...@aws-amplify/predictions@6.1.18) (2024-08-15)

**Note:** Version bump only for package @aws-amplify/predictions

## [6.1.17](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@6.1.16...@aws-amplify/predictions@6.1.17) (2024-08-07)

**Note:** Version bump only for package @aws-amplify/predictions

## [6.1.16](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@6.1.15...@aws-amplify/predictions@6.1.16) (2024-08-05)

**Note:** Version bump only for package @aws-amplify/predictions

## [6.1.15](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@6.1.14...@aws-amplify/predictions@6.1.15) (2024-07-23)

**Note:** Version bump only for package @aws-amplify/predictions

## [6.1.14](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@6.1.13...@aws-amplify/predictions@6.1.14) (2024-07-22)

**Note:** Version bump only for package @aws-amplify/predictions

## [6.1.13](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@6.1.12...@aws-amplify/predictions@6.1.13) (2024-07-19)

**Note:** Version bump only for package @aws-amplify/predictions

## [6.1.12](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@6.1.11...@aws-amplify/predictions@6.1.12) (2024-07-08)

**Note:** Version bump only for package @aws-amplify/predictions

## [6.1.11](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@6.1.10...@aws-amplify/predictions@6.1.11) (2024-06-24)

**Note:** Version bump only for package @aws-amplify/predictions

## [6.1.10](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@6.1.9...@aws-amplify/predictions@6.1.10) (2024-06-07)

**Note:** Version bump only for package @aws-amplify/predictions

## [6.1.9](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@6.1.8...@aws-amplify/predictions@6.1.9) (2024-06-04)

**Note:** Version bump only for package @aws-amplify/predictions

## [6.1.8](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@6.1.7...@aws-amplify/predictions@6.1.8) (2024-05-23)

**Note:** Version bump only for package @aws-amplify/predictions

## [6.1.7](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@6.1.6...@aws-amplify/predictions@6.1.7) (2024-05-23)

**Note:** Version bump only for package @aws-amplify/predictions

## [6.1.6](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@6.1.5...@aws-amplify/predictions@6.1.6) (2024-05-13)

**Note:** Version bump only for package @aws-amplify/predictions

## [6.1.5](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@6.1.4...@aws-amplify/predictions@6.1.5) (2024-05-07)

**Note:** Version bump only for package @aws-amplify/predictions

## [6.1.4](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@6.1.3...@aws-amplify/predictions@6.1.4) (2024-04-29)

**Note:** Version bump only for package @aws-amplify/predictions

## [6.1.3](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@6.0.28...@aws-amplify/predictions@6.1.3) (2024-04-26)

### Bug Fixes

- bump package versions ([#13254](https://github.com/aws-amplify/amplify-js/issues/13254)) ([aa490b9](https://github.com/aws-amplify/amplify-js/commit/aa490b9bcbd2a442d9726937cfa59ef8b7859306))

## [6.0.28](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@6.0.27...@aws-amplify/predictions@6.0.28) (2024-04-22)

**Note:** Version bump only for package @aws-amplify/predictions

## 6.0.27 (2024-04-02)

**Note:** Version bump only for package @aws-amplify/predictions

## 6.0.26 (2024-04-01)

**Note:** Version bump only for package @aws-amplify/predictions

## 6.0.25 (2024-03-30)

**Note:** Version bump only for package @aws-amplify/predictions

## 6.0.24 (2024-03-29)

**Note:** Version bump only for package @aws-amplify/predictions

## 6.0.23 (2024-03-25)

**Note:** Version bump only for package @aws-amplify/predictions

## 6.0.22 (2024-03-25)

**Note:** Version bump only for package @aws-amplify/predictions

## 6.0.21 (2024-03-19)

**Note:** Version bump only for package @aws-amplify/predictions

## 6.0.20 (2024-03-11)

**Note:** Version bump only for package @aws-amplify/predictions

## 6.0.19 (2024-03-05)

**Note:** Version bump only for package @aws-amplify/predictions

## 6.0.18 (2024-02-27)

**Note:** Version bump only for package @aws-amplify/predictions

## 6.0.17 (2024-02-19)

### Reverts

- Revert "chore(release): Publish" (#13027) ([f6f4f42](https://github.com/aws-amplify/amplify-js/commit/f6f4f42befa04ed3c1502fa0adf17c6700abfddf)), closes [#13027](https://github.com/aws-amplify/amplify-js/issues/13027)

## 6.0.16 (2024-02-09)

**Note:** Version bump only for package @aws-amplify/predictions

## 6.0.15 (2024-02-06)

**Note:** Version bump only for package @aws-amplify/predictions

## 6.0.14 (2024-02-01)

**Note:** Version bump only for package @aws-amplify/predictions

## 6.0.13 (2024-01-22)

**Note:** Version bump only for package @aws-amplify/predictions

## 6.0.12 (2024-01-12)

**Note:** Version bump only for package @aws-amplify/predictions

## 6.0.11 (2024-01-10)

**Note:** Version bump only for package @aws-amplify/predictions

## 6.0.10 (2024-01-04)

**Note:** Version bump only for package @aws-amplify/predictions

## 6.0.9 (2023-12-22)

**Note:** Version bump only for package @aws-amplify/predictions

## 6.0.8 (2023-12-18)

**Note:** Version bump only for package @aws-amplify/predictions

## 6.0.7 (2023-12-12)

**Note:** Version bump only for package @aws-amplify/predictions

## 6.0.6 (2023-12-05)

**Note:** Version bump only for package @aws-amplify/predictions

## 6.0.5 (2023-11-22)

**Note:** Version bump only for package @aws-amplify/predictions

## 6.0.4 (2023-11-20)

**Note:** Version bump only for package @aws-amplify/predictions

## 6.0.3 (2023-11-16)

**Note:** Version bump only for package @aws-amplify/predictions

## 6.0.2 (2023-11-13)

**Note:** Version bump only for package @aws-amplify/predictions

## 5.5.4 (2023-08-23)

**Note:** Version bump only for package @aws-amplify/predictions

## 5.5.3 (2023-08-22)

**Note:** Version bump only for package @aws-amplify/predictions

## 5.5.2 (2023-08-17)

**Note:** Version bump only for package @aws-amplify/predictions

## 5.5.1 (2023-08-10)

**Note:** Version bump only for package @aws-amplify/predictions

# [5.5.0](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@5.4.5...@aws-amplify/predictions@5.5.0) (2023-07-31)

### Features

- custom user agent Geo changes for UI handoff ([#11632](https://github.com/aws-amplify/amplify-js/issues/11632)) ([01bfa8f](https://github.com/aws-amplify/amplify-js/commit/01bfa8f692737bd14422f7dc2eae11ed00c19048))
- custom user agent InAppMessaging changes for UI handoff ([#11639](https://github.com/aws-amplify/amplify-js/issues/11639)) ([4d389da](https://github.com/aws-amplify/amplify-js/commit/4d389da22c9f39d5a5d7cd6df9116327a9d6a04e))
- custom user agent Storage changes for UI handoff ([#11627](https://github.com/aws-amplify/amplify-js/issues/11627)) ([b0231af](https://github.com/aws-amplify/amplify-js/commit/b0231af9d7fe631ef9e0e669df7a20802e3a21b3)), closes [#11656](https://github.com/aws-amplify/amplify-js/issues/11656) [#11657](https://github.com/aws-amplify/amplify-js/issues/11657)

## [5.4.5](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@5.4.4...@aws-amplify/predictions@5.4.5) (2023-07-20)

**Note:** Version bump only for package @aws-amplify/predictions

## [5.4.4](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@5.4.3...@aws-amplify/predictions@5.4.4) (2023-07-13)

**Note:** Version bump only for package @aws-amplify/predictions

## [5.4.3](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@5.4.2...@aws-amplify/predictions@5.4.3) (2023-06-28)

**Note:** Version bump only for package @aws-amplify/predictions

## [5.4.2](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@5.4.1...@aws-amplify/predictions@5.4.2) (2023-06-27)

**Note:** Version bump only for package @aws-amplify/predictions

## [5.4.1](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@5.4.0...@aws-amplify/predictions@5.4.1) (2023-06-21)

### Bug Fixes

- Update getAmplifyUserAgent to retain original interface ([#11535](https://github.com/aws-amplify/amplify-js/issues/11535)) ([dc84cc8](https://github.com/aws-amplify/amplify-js/commit/dc84cc8bfa7811b5f4f8ac2f7e5ea1b5edc54fe1))

# [5.4.0](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@5.3.0...@aws-amplify/predictions@5.4.0) (2023-06-20)

### Bug Fixes

- **predictions:** Refactor shared identify user agent ([#11522](https://github.com/aws-amplify/amplify-js/issues/11522)) ([f95d10d](https://github.com/aws-amplify/amplify-js/commit/f95d10d828c603bdfeecd14b2af9eb4578433ff3))

### Features

- Add custom user agent enhancements for Predictions ([#11437](https://github.com/aws-amplify/amplify-js/issues/11437)) ([424e9d4](https://github.com/aws-amplify/amplify-js/commit/424e9d46c9b218401472123c0c0d5cd240afe00d))
- **core:** API detection for 8 framework targets ([#11384](https://github.com/aws-amplify/amplify-js/issues/11384)) ([388f207](https://github.com/aws-amplify/amplify-js/commit/388f2074db0640f2d22aa7cd1a44d8eb8f2301d2))
- Custom user agent enhancement for api-rest ([#11457](https://github.com/aws-amplify/amplify-js/issues/11457)) ([4315ba0](https://github.com/aws-amplify/amplify-js/commit/4315ba05ad2e4463a4ef19431f20f8d5308cdc62))

# [5.3.0](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@5.2.3...@aws-amplify/predictions@5.3.0) (2023-06-15)

### Features

- **storage:** add getProperties API ([#11469](https://github.com/aws-amplify/amplify-js/issues/11469)) ([f47d472](https://github.com/aws-amplify/amplify-js/commit/f47d472ea021dadb1a04d03295c3c6065155f0c0))

## [5.2.3](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@5.2.2...@aws-amplify/predictions@5.2.3) (2023-06-14)

### Bug Fixes

- Update AmazonAIConvertPredictionsProvider.ts ([#11453](https://github.com/aws-amplify/amplify-js/issues/11453)) ([129e35f](https://github.com/aws-amplify/amplify-js/commit/129e35f5f52db01eb4de90b7eeb9d76e372147a6))

## [5.2.2](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@5.2.1...@aws-amplify/predictions@5.2.2) (2023-06-05)

**Note:** Version bump only for package @aws-amplify/predictions

## [5.2.1](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@5.2.0...@aws-amplify/predictions@5.2.1) (2023-05-27)

### Reverts

- Revert "feat(storage): getProperties API (#11378)" ([7179636](https://github.com/aws-amplify/amplify-js/commit/7179636b183282c299304501cb5aad2cee942a86)), closes [#11378](https://github.com/aws-amplify/amplify-js/issues/11378)

# [5.2.0](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@5.1.7...@aws-amplify/predictions@5.2.0) (2023-05-25)

### Features

- **storage:** getProperties API ([#11378](https://github.com/aws-amplify/amplify-js/issues/11378)) ([3bed12b](https://github.com/aws-amplify/amplify-js/commit/3bed12b6960c676095689ee895c60ae55a041c8c))

## [5.1.7](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@5.1.6...@aws-amplify/predictions@5.1.7) (2023-05-18)

**Note:** Version bump only for package @aws-amplify/predictions

## [5.1.6](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@5.1.5...@aws-amplify/predictions@5.1.6) (2023-05-12)

**Note:** Version bump only for package @aws-amplify/predictions

## [5.1.5](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@5.1.4...@aws-amplify/predictions@5.1.5) (2023-05-04)

**Note:** Version bump only for package @aws-amplify/predictions

## [5.1.4](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@5.1.3...@aws-amplify/predictions@5.1.4) (2023-04-27)

**Note:** Version bump only for package @aws-amplify/predictions

## [5.1.3](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@5.1.2...@aws-amplify/predictions@5.1.3) (2023-04-20)

**Note:** Version bump only for package @aws-amplify/predictions

## [5.1.2](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@5.1.1...@aws-amplify/predictions@5.1.2) (2023-04-18)

**Note:** Version bump only for package @aws-amplify/predictions

## [5.1.1](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@5.1.0...@aws-amplify/predictions@5.1.1) (2023-04-13)

**Note:** Version bump only for package @aws-amplify/predictions

# [5.1.0](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@5.0.25...@aws-amplify/predictions@5.1.0) (2023-04-12)

### Features

- **storage:** add validateObjectExistence option in Get API ([#11154](https://github.com/aws-amplify/amplify-js/issues/11154)) ([8005225](https://github.com/aws-amplify/amplify-js/commit/8005225b929a2cef50fd55d6e67b9057f58868fc))

## [5.0.25](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@5.0.24...@aws-amplify/predictions@5.0.25) (2023-04-06)

**Note:** Version bump only for package @aws-amplify/predictions

## [5.0.24](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@5.0.23...@aws-amplify/predictions@5.0.24) (2023-04-04)

### Bug Fixes

- **deps:** update AWS SDK clients with fast-xml-parser dependency ([#11181](https://github.com/aws-amplify/amplify-js/issues/11181)) ([a05e1dd](https://github.com/aws-amplify/amplify-js/commit/a05e1dd9da7fb7a65f1ad1c78886e095e21a5c5a))

## [5.0.23](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@5.0.22...@aws-amplify/predictions@5.0.23) (2023-03-30)

### Bug Fixes

- Codescanning alerts ([#11159](https://github.com/aws-amplify/amplify-js/issues/11159)) ([b19e0ba](https://github.com/aws-amplify/amplify-js/commit/b19e0bab948d995b70fb98ad5d935483b3e15d8d))

## [5.0.22](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@5.0.21...@aws-amplify/predictions@5.0.22) (2023-03-23)

**Note:** Version bump only for package @aws-amplify/predictions

## [5.0.21](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@5.0.20...@aws-amplify/predictions@5.0.21) (2023-03-21)

**Note:** Version bump only for package @aws-amplify/predictions

## [5.0.20](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@5.0.19...@aws-amplify/predictions@5.0.20) (2023-03-16)

**Note:** Version bump only for package @aws-amplify/predictions

## [5.0.19](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@5.0.18...@aws-amplify/predictions@5.0.19) (2023-03-13)

### Bug Fixes

- Run ts coverage check with test ([#11047](https://github.com/aws-amplify/amplify-js/issues/11047)) ([430bedf](https://github.com/aws-amplify/amplify-js/commit/430bedfd0d0618bd0093b488233521356feef787))

## [5.0.18](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@5.0.17...@aws-amplify/predictions@5.0.18) (2023-03-08)

**Note:** Version bump only for package @aws-amplify/predictions

## [5.0.17](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@5.0.16...@aws-amplify/predictions@5.0.17) (2023-03-06)

**Note:** Version bump only for package @aws-amplify/predictions

## [5.0.16](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@5.0.15...@aws-amplify/predictions@5.0.16) (2023-02-24)

**Note:** Version bump only for package @aws-amplify/predictions

## [5.0.15](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@5.0.14...@aws-amplify/predictions@5.0.15) (2023-02-16)

**Note:** Version bump only for package @aws-amplify/predictions

## [5.0.14](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@5.0.13...@aws-amplify/predictions@5.0.14) (2023-02-09)

**Note:** Version bump only for package @aws-amplify/predictions

## [5.0.13](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@5.0.12...@aws-amplify/predictions@5.0.13) (2023-02-08)

**Note:** Version bump only for package @aws-amplify/predictions

## [5.0.12](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@5.0.11...@aws-amplify/predictions@5.0.12) (2023-01-30)

**Note:** Version bump only for package @aws-amplify/predictions

## [5.0.11](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@5.0.10...@aws-amplify/predictions@5.0.11) (2023-01-19)

**Note:** Version bump only for package @aws-amplify/predictions

## [5.0.10](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@5.0.9...@aws-amplify/predictions@5.0.10) (2023-01-13)

**Note:** Version bump only for package @aws-amplify/predictions

## [5.0.9](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@5.0.8...@aws-amplify/predictions@5.0.9) (2023-01-10)

**Note:** Version bump only for package @aws-amplify/predictions

## [5.0.8](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@5.0.7...@aws-amplify/predictions@5.0.8) (2022-12-27)

**Note:** Version bump only for package @aws-amplify/predictions

## [5.0.7](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@5.0.6...@aws-amplify/predictions@5.0.7) (2022-12-16)

**Note:** Version bump only for package @aws-amplify/predictions

## [5.0.6](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@5.0.5...@aws-amplify/predictions@5.0.6) (2022-12-15)

**Note:** Version bump only for package @aws-amplify/predictions

## [5.0.5](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@5.0.4...@aws-amplify/predictions@5.0.5) (2022-12-06)

**Note:** Version bump only for package @aws-amplify/predictions

## [5.0.4](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@5.0.3...@aws-amplify/predictions@5.0.4) (2022-11-23)

**Note:** Version bump only for package @aws-amplify/predictions

## [5.0.3](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@5.0.2...@aws-amplify/predictions@5.0.3) (2022-11-19)

**Note:** Version bump only for package @aws-amplify/predictions

## [5.0.2](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@5.0.1...@aws-amplify/predictions@5.0.2) (2022-11-16)

**Note:** Version bump only for package @aws-amplify/predictions

## [5.0.1](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@5.0.0...@aws-amplify/predictions@5.0.1) (2022-11-11)

**Note:** Version bump only for package @aws-amplify/predictions

# [5.0.0](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@4.0.61...@aws-amplify/predictions@5.0.0) (2022-11-09)

### Features

- Setup tslib & importHelpers to improve bundle size ([#10435](https://github.com/aws-amplify/amplify-js/pull/10435))
- Remove (most) default exports ([10461](https://github.com/aws-amplify/amplify-js/pull/10461))
- add a typescript coverage report mechanism ([#10551](https://github.com/aws-amplify/amplify-js/issues/10551)) ([8e8df55](https://github.com/aws-amplify/amplify-js/commit/8e8df55b449f8bae2fe962fe282613d1b818cc5a)), closes [#10379](https://github.com/aws-amplify/amplify-js/issues/10379)

## [4.0.60](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@4.0.59...@aws-amplify/predictions@4.0.60) (2022-10-27)

**Note:** Version bump only for package @aws-amplify/predictions

## [4.0.59](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@4.0.58...@aws-amplify/predictions@4.0.59) (2022-10-26)

**Note:** Version bump only for package @aws-amplify/predictions

## [4.0.58](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@4.0.57...@aws-amplify/predictions@4.0.58) (2022-10-25)

**Note:** Version bump only for package @aws-amplify/predictions

## [4.0.57](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@4.0.56...@aws-amplify/predictions@4.0.57) (2022-10-14)

**Note:** Version bump only for package @aws-amplify/predictions

## [4.0.56](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@4.0.55...@aws-amplify/predictions@4.0.56) (2022-10-14)

**Note:** Version bump only for package @aws-amplify/predictions

## [4.0.55](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@4.0.53...@aws-amplify/predictions@4.0.55) (2022-09-30)

**Note:** Version bump only for package @aws-amplify/predictions

## [4.0.54](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@4.0.53...@aws-amplify/predictions@4.0.54) (2022-09-20)

**Note:** Version bump only for package @aws-amplify/predictions

## [4.0.53](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@4.0.52...@aws-amplify/predictions@4.0.53) (2022-09-08)

**Note:** Version bump only for package @aws-amplify/predictions

## [4.0.52](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@4.0.51...@aws-amplify/predictions@4.0.52) (2022-09-01)

**Note:** Version bump only for package @aws-amplify/predictions

## [4.0.51](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@4.0.50...@aws-amplify/predictions@4.0.51) (2022-08-23)

**Note:** Version bump only for package @aws-amplify/predictions

## [4.0.50](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@4.0.49...@aws-amplify/predictions@4.0.50) (2022-08-18)

**Note:** Version bump only for package @aws-amplify/predictions

## [4.0.49](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@4.0.48...@aws-amplify/predictions@4.0.49) (2022-08-16)

**Note:** Version bump only for package @aws-amplify/predictions

## [4.0.48](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@4.0.47...@aws-amplify/predictions@4.0.48) (2022-08-01)

**Note:** Version bump only for package @aws-amplify/predictions

## [4.0.47](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@4.0.46...@aws-amplify/predictions@4.0.47) (2022-07-28)

**Note:** Version bump only for package @aws-amplify/predictions

## [4.0.46](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@4.0.45...@aws-amplify/predictions@4.0.46) (2022-07-21)

**Note:** Version bump only for package @aws-amplify/predictions

## [4.0.45](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@4.0.44...@aws-amplify/predictions@4.0.45) (2022-07-07)

**Note:** Version bump only for package @aws-amplify/predictions

## [4.0.44](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@4.0.43...@aws-amplify/predictions@4.0.44) (2022-06-18)

**Note:** Version bump only for package @aws-amplify/predictions

## [4.0.43](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@4.0.42...@aws-amplify/predictions@4.0.43) (2022-06-15)

**Note:** Version bump only for package @aws-amplify/predictions

## [4.0.42](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@4.0.41...@aws-amplify/predictions@4.0.42) (2022-05-24)

**Note:** Version bump only for package @aws-amplify/predictions

## [4.0.41](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@4.0.40...@aws-amplify/predictions@4.0.41) (2022-05-23)

**Note:** Version bump only for package @aws-amplify/predictions

## [4.0.40](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@4.0.39...@aws-amplify/predictions@4.0.40) (2022-05-12)

**Note:** Version bump only for package @aws-amplify/predictions

## [4.0.39](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@4.0.38...@aws-amplify/predictions@4.0.39) (2022-05-03)

**Note:** Version bump only for package @aws-amplify/predictions

## [4.0.38](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@4.0.37...@aws-amplify/predictions@4.0.38) (2022-04-14)

**Note:** Version bump only for package @aws-amplify/predictions

## [4.0.37](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@4.0.36...@aws-amplify/predictions@4.0.37) (2022-04-04)

**Note:** Version bump only for package @aws-amplify/predictions

## [4.0.36](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@4.0.35...@aws-amplify/predictions@4.0.36) (2022-03-28)

**Note:** Version bump only for package @aws-amplify/predictions

## [4.0.35](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@4.0.34...@aws-amplify/predictions@4.0.35) (2022-03-22)

**Note:** Version bump only for package @aws-amplify/predictions

## [4.0.34](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@4.0.33...@aws-amplify/predictions@4.0.34) (2022-03-10)

**Note:** Version bump only for package @aws-amplify/predictions

## [4.0.33](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@4.0.32...@aws-amplify/predictions@4.0.33) (2022-02-28)

**Note:** Version bump only for package @aws-amplify/predictions

## [4.0.32](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@4.0.31...@aws-amplify/predictions@4.0.32) (2022-02-03)

**Note:** Version bump only for package @aws-amplify/predictions

## [4.0.31](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@4.0.30...@aws-amplify/predictions@4.0.31) (2022-01-27)

**Note:** Version bump only for package @aws-amplify/predictions

## [4.0.30](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@4.0.29...@aws-amplify/predictions@4.0.30) (2022-01-07)

**Note:** Version bump only for package @aws-amplify/predictions

## [4.0.29](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@4.0.28...@aws-amplify/predictions@4.0.29) (2021-12-16)

**Note:** Version bump only for package @aws-amplify/predictions

## [4.0.28](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@4.0.27...@aws-amplify/predictions@4.0.28) (2021-12-03)

**Note:** Version bump only for package @aws-amplify/predictions

## [4.0.27](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@4.0.26...@aws-amplify/predictions@4.0.27) (2021-12-02)

**Note:** Version bump only for package @aws-amplify/predictions

## [4.0.26](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@4.0.25...@aws-amplify/predictions@4.0.26) (2021-11-18)

**Note:** Version bump only for package @aws-amplify/predictions

## [4.0.25](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@4.0.24...@aws-amplify/predictions@4.0.25) (2021-11-16)

**Note:** Version bump only for package @aws-amplify/predictions

## [4.0.24](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@4.0.23...@aws-amplify/predictions@4.0.24) (2021-11-12)

**Note:** Version bump only for package @aws-amplify/predictions

## [4.0.23](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@4.0.22...@aws-amplify/predictions@4.0.23) (2021-11-09)

### Reverts

- uuid dependency upgrade ([#9159](https://github.com/aws-amplify/amplify-js/issues/9159)) ([4ef8aa9](https://github.com/aws-amplify/amplify-js/commit/4ef8aa9c7c25dbe921fd02b6205b8defb93fbaec))

## [4.0.22](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@4.0.21...@aws-amplify/predictions@4.0.22) (2021-10-28)

**Note:** Version bump only for package @aws-amplify/predictions

## [4.0.21](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@4.0.20...@aws-amplify/predictions@4.0.21) (2021-10-21)

**Note:** Version bump only for package @aws-amplify/predictions

## [4.0.20](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@4.0.19...@aws-amplify/predictions@4.0.20) (2021-10-07)

**Note:** Version bump only for package @aws-amplify/predictions

## [4.0.19](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@4.0.18...@aws-amplify/predictions@4.0.19) (2021-09-30)

**Note:** Version bump only for package @aws-amplify/predictions

## [4.0.18](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@4.0.17...@aws-amplify/predictions@4.0.18) (2021-09-24)

**Note:** Version bump only for package @aws-amplify/predictions

## [4.0.17](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@4.0.16...@aws-amplify/predictions@4.0.17) (2021-09-22)

**Note:** Version bump only for package @aws-amplify/predictions

## [4.0.16](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@4.0.15...@aws-amplify/predictions@4.0.16) (2021-09-17)

**Note:** Version bump only for package @aws-amplify/predictions

## [4.0.15](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@4.0.14...@aws-amplify/predictions@4.0.15) (2021-09-09)

**Note:** Version bump only for package @aws-amplify/predictions

## [4.0.14](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@4.0.13...@aws-amplify/predictions@4.0.14) (2021-09-07)

**Note:** Version bump only for package @aws-amplify/predictions

## [4.0.13](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@4.0.12...@aws-amplify/predictions@4.0.13) (2021-09-04)

**Note:** Version bump only for package @aws-amplify/predictions

## [4.0.12](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@4.0.11...@aws-amplify/predictions@4.0.12) (2021-09-02)

**Note:** Version bump only for package @aws-amplify/predictions

## [4.0.11](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@4.0.10...@aws-amplify/predictions@4.0.11) (2021-08-26)

**Note:** Version bump only for package @aws-amplify/predictions

## [4.0.10](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@4.0.9...@aws-amplify/predictions@4.0.10) (2021-08-19)

**Note:** Version bump only for package @aws-amplify/predictions

## [4.0.9](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@4.0.8...@aws-amplify/predictions@4.0.9) (2021-08-12)

**Note:** Version bump only for package @aws-amplify/predictions

## [4.0.8](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@4.0.7...@aws-amplify/predictions@4.0.8) (2021-07-28)

**Note:** Version bump only for package @aws-amplify/predictions

## [4.0.7](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@4.0.6...@aws-amplify/predictions@4.0.7) (2021-07-22)

**Note:** Version bump only for package @aws-amplify/predictions

## [4.0.6](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@4.0.5...@aws-amplify/predictions@4.0.6) (2021-07-16)

**Note:** Version bump only for package @aws-amplify/predictions

## [4.0.5](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@4.0.4...@aws-amplify/predictions@4.0.5) (2021-07-08)

**Note:** Version bump only for package @aws-amplify/predictions

## [4.0.4](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@4.0.3...@aws-amplify/predictions@4.0.4) (2021-06-24)

**Note:** Version bump only for package @aws-amplify/predictions

## [4.0.3](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@4.0.2...@aws-amplify/predictions@4.0.3) (2021-06-18)

**Note:** Version bump only for package @aws-amplify/predictions

## [4.0.2](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@4.0.1...@aws-amplify/predictions@4.0.2) (2021-06-10)

**Note:** Version bump only for package @aws-amplify/predictions

## [4.0.1](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@3.2.33...@aws-amplify/predictions@4.0.1) (2021-05-26)

### Bug Fixes

- **@aws-amplify/predictions:** update detectFacesCommand parameters to include all facial attributes (including Emotions types) in the result ([#8095](https://github.com/aws-amplify/amplify-js/issues/8095)) ([520469b](https://github.com/aws-amplify/amplify-js/commit/520469b65c0ed2800931d8e286cbe21fc6518c91))

## [3.2.33](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@3.2.32...@aws-amplify/predictions@3.2.33) (2021-05-14)

### Bug Fixes

- **@aws-amplify/predictions:** Downsizing sample for some language in speech to text ([#7835](https://github.com/aws-amplify/amplify-js/issues/7835)) ([bc5a21f](https://github.com/aws-amplify/amplify-js/commit/bc5a21fcff0a326d79ddf41651a8997165d89da3)), closes [#6921](https://github.com/aws-amplify/amplify-js/issues/6921)

## [3.2.32](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@3.2.31...@aws-amplify/predictions@3.2.32) (2021-05-11)

**Note:** Version bump only for package @aws-amplify/predictions

## [3.2.31](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@3.2.30...@aws-amplify/predictions@3.2.31) (2021-05-06)

**Note:** Version bump only for package @aws-amplify/predictions

## [3.2.30](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@3.2.29...@aws-amplify/predictions@3.2.30) (2021-04-15)

**Note:** Version bump only for package @aws-amplify/predictions

## [3.2.29](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@3.2.28...@aws-amplify/predictions@3.2.29) (2021-03-25)

**Note:** Version bump only for package @aws-amplify/predictions

## [3.2.28](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@3.2.27...@aws-amplify/predictions@3.2.28) (2021-03-18)

**Note:** Version bump only for package @aws-amplify/predictions

## [3.2.27](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@3.2.26...@aws-amplify/predictions@3.2.27) (2021-03-12)

**Note:** Version bump only for package @aws-amplify/predictions

## [3.2.26](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@3.2.25...@aws-amplify/predictions@3.2.26) (2021-03-08)

**Note:** Version bump only for package @aws-amplify/predictions

## [3.2.25](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@3.2.24...@aws-amplify/predictions@3.2.25) (2021-03-03)

### Bug Fixes

- **@aws-amplify/predictions:** Missing return in AmazonAIConvertPredictionsProvider.ts ([#7803](https://github.com/aws-amplify/amplify-js/issues/7803)) ([ad2dd86](https://github.com/aws-amplify/amplify-js/commit/ad2dd864ffbe3bc5c620c3078f82805a4ed83439))

## [3.2.24](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@3.2.23...@aws-amplify/predictions@3.2.24) (2021-02-25)

**Note:** Version bump only for package @aws-amplify/predictions

## [3.2.23](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@3.2.22...@aws-amplify/predictions@3.2.23) (2021-02-18)

**Note:** Version bump only for package @aws-amplify/predictions

## [3.2.22](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@3.2.21...@aws-amplify/predictions@3.2.22) (2021-02-15)

**Note:** Version bump only for package @aws-amplify/predictions

## [3.2.21](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@3.2.20...@aws-amplify/predictions@3.2.21) (2021-02-09)

### Reverts

- Revert "chore: bump aws-sdk to 3.4.1 (#7674)" (#7716) ([f142314](https://github.com/aws-amplify/amplify-js/commit/f1423144cf73304f3dc048233b35c831c9a1742d)), closes [#7674](https://github.com/aws-amplify/amplify-js/issues/7674) [#7716](https://github.com/aws-amplify/amplify-js/issues/7716)

## [3.2.20](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@3.2.19...@aws-amplify/predictions@3.2.20) (2021-02-03)

**Note:** Version bump only for package @aws-amplify/predictions

## [3.2.19](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@3.2.18...@aws-amplify/predictions@3.2.19) (2021-02-01)

**Note:** Version bump only for package @aws-amplify/predictions

## [3.2.18](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@3.2.17...@aws-amplify/predictions@3.2.18) (2021-01-29)

**Note:** Version bump only for package @aws-amplify/predictions

## [3.2.17](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@3.2.16...@aws-amplify/predictions@3.2.17) (2021-01-07)

### Bug Fixes

- **@aws-amplify/predictions:** decode Uint8Array as UTF-8 ([#7449](https://github.com/aws-amplify/amplify-js/issues/7449)) ([b3761ae](https://github.com/aws-amplify/amplify-js/commit/b3761aea625e4e1c266d5170a6cdc247eaa54bba))

## [3.2.16](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@3.2.15...@aws-amplify/predictions@3.2.16) (2020-12-17)

**Note:** Version bump only for package @aws-amplify/predictions

## [3.2.15](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@3.2.14...@aws-amplify/predictions@3.2.15) (2020-12-10)

**Note:** Version bump only for package @aws-amplify/predictions

## [3.2.14](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@3.2.13...@aws-amplify/predictions@3.2.14) (2020-11-30)

**Note:** Version bump only for package @aws-amplify/predictions

## [3.2.13](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@3.2.12...@aws-amplify/predictions@3.2.13) (2020-11-23)

**Note:** Version bump only for package @aws-amplify/predictions

## [3.2.12](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@3.2.11...@aws-amplify/predictions@3.2.12) (2020-11-20)

**Note:** Version bump only for package @aws-amplify/predictions

## [3.2.11](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@3.2.10...@aws-amplify/predictions@3.2.11) (2020-11-13)

**Note:** Version bump only for package @aws-amplify/predictions

## [3.2.10](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@3.2.9...@aws-amplify/predictions@3.2.10) (2020-11-03)

**Note:** Version bump only for package @aws-amplify/predictions

## [3.2.9](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@3.2.8...@aws-amplify/predictions@3.2.9) (2020-10-31)

**Note:** Version bump only for package @aws-amplify/predictions

## [3.2.8](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@3.2.7...@aws-amplify/predictions@3.2.8) (2020-10-29)

**Note:** Version bump only for package @aws-amplify/predictions

## [3.2.7](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@3.2.6...@aws-amplify/predictions@3.2.7) (2020-10-15)

**Note:** Version bump only for package @aws-amplify/predictions

## [3.2.6](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@3.2.5...@aws-amplify/predictions@3.2.6) (2020-10-01)

**Note:** Version bump only for package @aws-amplify/predictions

## [3.2.5](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@3.2.4...@aws-amplify/predictions@3.2.5) (2020-09-25)

### Bug Fixes

- Add files with Amplify.register to sideEffects array ([#6867](https://github.com/aws-amplify/amplify-js/issues/6867)) ([58ddbf8](https://github.com/aws-amplify/amplify-js/commit/58ddbf8811e44695d97b6ab8be8f7cd2a2242921))

## [3.2.4](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@3.2.3...@aws-amplify/predictions@3.2.4) (2020-09-16)

**Note:** Version bump only for package @aws-amplify/predictions

## [3.2.3](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@3.2.2...@aws-amplify/predictions@3.2.3) (2020-09-15)

**Note:** Version bump only for package @aws-amplify/predictions

## [3.2.2](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@3.2.1...@aws-amplify/predictions@3.2.2) (2020-09-10)

**Note:** Version bump only for package @aws-amplify/predictions

## [3.2.1](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@3.2.0...@aws-amplify/predictions@3.2.1) (2020-09-03)

**Note:** Version bump only for package @aws-amplify/predictions

# [3.2.0](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@3.1.24...@aws-amplify/predictions@3.2.0) (2020-09-03)

### Features

- **SSR:** withSSRContext ([#6146](https://github.com/aws-amplify/amplify-js/issues/6146)) ([1cb1afd](https://github.com/aws-amplify/amplify-js/commit/1cb1afd1e56135908dceb2ef6403f0b3e78067fe))

## [3.1.24](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@3.1.23...@aws-amplify/predictions@3.1.24) (2020-09-01)

**Note:** Version bump only for package @aws-amplify/predictions

## [3.1.23](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@3.1.22...@aws-amplify/predictions@3.1.23) (2020-08-19)

**Note:** Version bump only for package @aws-amplify/predictions

## [3.1.22](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@3.1.21...@aws-amplify/predictions@3.1.22) (2020-08-06)

**Note:** Version bump only for package @aws-amplify/predictions

## [3.1.21](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@3.1.20...@aws-amplify/predictions@3.1.21) (2020-07-27)

**Note:** Version bump only for package @aws-amplify/predictions

## [3.1.20](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@3.1.19...@aws-amplify/predictions@3.1.20) (2020-07-22)

**Note:** Version bump only for package @aws-amplify/predictions

## [3.1.19](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@3.1.18...@aws-amplify/predictions@3.1.19) (2020-07-09)

**Note:** Version bump only for package @aws-amplify/predictions

## [3.1.18](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@3.1.17...@aws-amplify/predictions@3.1.18) (2020-07-07)

### Bug Fixes

- **@aws-amplify/predictions:** decode parsed s3object name ([#6129](https://github.com/aws-amplify/amplify-js/issues/6129)) ([2224a5a](https://github.com/aws-amplify/amplify-js/commit/2224a5abeb125c5a27c0a5970153b3381750cbbb))

## [3.1.17](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@3.1.16...@aws-amplify/predictions@3.1.17) (2020-06-18)

**Note:** Version bump only for package @aws-amplify/predictions

## [3.1.16](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@3.1.15...@aws-amplify/predictions@3.1.16) (2020-06-09)

**Note:** Version bump only for package @aws-amplify/predictions

## [3.1.15](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@3.1.14...@aws-amplify/predictions@3.1.15) (2020-06-04)

**Note:** Version bump only for package @aws-amplify/predictions

## [3.1.14](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@3.1.13...@aws-amplify/predictions@3.1.14) (2020-06-03)

**Note:** Version bump only for package @aws-amplify/predictions

## [3.1.13](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@3.1.12...@aws-amplify/predictions@3.1.13) (2020-06-02)

**Note:** Version bump only for package @aws-amplify/predictions

## [3.1.12](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@3.1.11...@aws-amplify/predictions@3.1.12) (2020-05-26)

### Bug Fixes

- **core:** bump SDK verion to gamma.2 ([#5909](https://github.com/aws-amplify/amplify-js/issues/5909)) ([3bd2d25](https://github.com/aws-amplify/amplify-js/commit/3bd2d2509c2db59cffd7ac81c08ac4f9ef298198))

## [3.1.11](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@3.1.10...@aws-amplify/predictions@3.1.11) (2020-05-22)

**Note:** Version bump only for package @aws-amplify/predictions

## [3.1.10](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@3.1.9...@aws-amplify/predictions@3.1.10) (2020-05-14)

### Bug Fixes

- require cycles in various packages ([#5372](https://github.com/aws-amplify/amplify-js/issues/5372)) ([b48c26d](https://github.com/aws-amplify/amplify-js/commit/b48c26d198cc25dd92f1515ddf2a97deec5c9783))

## [3.1.9](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@3.1.8...@aws-amplify/predictions@3.1.9) (2020-04-30)

### Reverts

- Revert "Upgrade aws-sdk clients to beta4 (#5575)" (#5577) ([f2dcabb](https://github.com/aws-amplify/amplify-js/commit/f2dcabb78110c0bab84780d045d046fabf97b6f4)), closes [#5575](https://github.com/aws-amplify/amplify-js/issues/5575) [#5577](https://github.com/aws-amplify/amplify-js/issues/5577)

## [3.1.8](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@3.1.7...@aws-amplify/predictions@3.1.8) (2020-04-24)

**Note:** Version bump only for package @aws-amplify/predictions

## [3.1.7](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@3.1.6...@aws-amplify/predictions@3.1.7) (2020-04-14)

**Note:** Version bump only for package @aws-amplify/predictions

## [3.1.6](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@3.1.5...@aws-amplify/predictions@3.1.6) (2020-04-08)

**Note:** Version bump only for package @aws-amplify/predictions

## [3.1.5](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@3.1.4...@aws-amplify/predictions@3.1.5) (2020-04-07)

**Note:** Version bump only for package @aws-amplify/predictions

## [3.1.4](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@3.1.3...@aws-amplify/predictions@3.1.4) (2020-04-03)

**Note:** Version bump only for package @aws-amplify/predictions

## [3.1.3](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@3.1.2...@aws-amplify/predictions@3.1.3) (2020-04-02)

**Note:** Version bump only for package @aws-amplify/predictions

## [3.1.2](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@3.1.1...@aws-amplify/predictions@3.1.2) (2020-04-01)

**Note:** Version bump only for package @aws-amplify/predictions

## [3.1.1](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@3.1.0...@aws-amplify/predictions@3.1.1) (2020-04-01)

**Note:** Version bump only for package @aws-amplify/predictions

# [3.1.0](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@2.1.8...@aws-amplify/predictions@3.1.0) (2020-03-31)

### Bug Fixes

- **@aws-amplify/predictions:** Logger should be configured with correct category name ([#4069](https://github.com/aws-amplify/amplify-js/issues/4069)) ([a20f9b7](https://github.com/aws-amplify/amplify-js/commit/a20f9b7d6da6ce5b7651f63e2ddd951106650714))

### Features

- append amplify user agent to all V3 SDK calls ([#4564](https://github.com/aws-amplify/amplify-js/issues/4564)) ([175d4c3](https://github.com/aws-amplify/amplify-js/commit/175d4c34ccb9cd5674c228db14513827d1c80d3f))

## [2.1.8](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@2.1.7...@aws-amplify/predictions@2.1.8) (2020-03-30)

**Note:** Version bump only for package @aws-amplify/predictions

## [2.1.7](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@2.1.6...@aws-amplify/predictions@2.1.7) (2020-03-25)

**Note:** Version bump only for package @aws-amplify/predictions

## [2.1.6](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@2.1.5...@aws-amplify/predictions@2.1.6) (2020-02-28)

**Note:** Version bump only for package @aws-amplify/predictions

## [2.1.5](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@2.1.3...@aws-amplify/predictions@2.1.5) (2020-02-07)

### Bug Fixes

- **cache:** export correct module for RN ([#4786](https://github.com/aws-amplify/amplify-js/issues/4786)) ([a15730c](https://github.com/aws-amplify/amplify-js/commit/a15730cc50692d9d31a0f586c3544b3dcdbea659))

## [2.1.3](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@2.1.2...@aws-amplify/predictions@2.1.3) (2020-01-10)

### Bug Fixes

- [#4311](https://github.com/aws-amplify/amplify-js/issues/4311) Update main entry field to point to CJS builds instead of webpack bundles ([#4678](https://github.com/aws-amplify/amplify-js/issues/4678)) ([54fbdf4](https://github.com/aws-amplify/amplify-js/commit/54fbdf4b1393567735fb7b5f4144db273f1a5f6a))

## [2.1.2](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@2.1.1...@aws-amplify/predictions@2.1.2) (2019-12-18)

**Note:** Version bump only for package @aws-amplify/predictions

## [2.1.1](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@2.1.0...@aws-amplify/predictions@2.1.1) (2019-12-03)

**Note:** Version bump only for package @aws-amplify/predictions

# [2.1.0](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@1.1.4...@aws-amplify/predictions@2.1.0) (2019-11-15)

### Features

- enable watch mode for builds ([#4358](https://github.com/aws-amplify/amplify-js/issues/4358)) ([055e530](https://github.com/aws-amplify/amplify-js/commit/055e5308efc308ae6beee78f8963bb2f812e1f85))

## [1.1.4](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@1.1.3...@aws-amplify/predictions@1.1.4) (2019-10-29)

### Bug Fixes

- Use exact version of the [@aws-sdk](https://github.com/aws-sdk) V3 packages ([#4241](https://github.com/aws-amplify/amplify-js/issues/4241)) ([e12a9a4](https://github.com/aws-amplify/amplify-js/commit/e12a9a490c35a495101bad2352907c8a7e2255b5))

## [1.1.3](https://github.com/aws-amplify/amplify-js/compare/@aws-amplify/predictions@1.1.2...@aws-amplify/predictions@1.1.3) (2019-10-23)

**Note:** Version bump only for package @aws-amplify/predictions

## [1.1.2](https://github.com/aws/aws-amplify/compare/@aws-amplify/predictions@1.1.0...@aws-amplify/predictions@1.1.2) (2019-10-10)

**Note:** Version bump only for package @aws-amplify/predictions

# [1.1.0](https://github.com/aws/aws-amplify/compare/@aws-amplify/predictions@1.0.5...@aws-amplify/predictions@1.1.0) (2019-10-10)

### Bug Fixes

- **@aws-amplify/predictions:** Logger should be configured with correct category name ([#4069](https://github.com/aws/aws-amplify/issues/4069)) ([0b7ec21](https://github.com/aws/aws-amplify/commit/0b7ec212960e87d88b30ef8bf7028f19f041dac1))

### Features

- Added Prettier formatting ([4dfd9aa](https://github.com/aws/aws-amplify/commit/4dfd9aa9ab900307c9d17c68448a6ca4aa08fd5a))

## [1.0.5](https://github.com/aws/aws-amplify/compare/@aws-amplify/predictions@1.0.4...@aws-amplify/predictions@1.0.5) (2019-09-05)

**Note:** Version bump only for package @aws-amplify/predictions

## [1.0.4](https://github.com/aws/aws-amplify/compare/@aws-amplify/predictions@1.0.3...@aws-amplify/predictions@1.0.4) (2019-09-04)

**Note:** Version bump only for package @aws-amplify/predictions

## [1.0.3](https://github.com/aws/aws-amplify/compare/@aws-amplify/predictions@1.0.2...@aws-amplify/predictions@1.0.3) (2019-08-05)

**Note:** Version bump only for package @aws-amplify/predictions

## [1.0.2](https://github.com/aws/aws-amplify/compare/@aws-amplify/predictions@1.0.1...@aws-amplify/predictions@1.0.2) (2019-08-01)

**Note:** Version bump only for package @aws-amplify/predictions

## 1.0.1 (2019-07-31)

**Note:** Version bump only for package @aws-amplify/predictions

# Change Log
