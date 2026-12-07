# Changelog

## [2.0.1](https://github.com/davidsneighbour/markdownlint-config/compare/v2.0.0...v2.0.1) (2026-12-07)

### Fix

* **deps:** remove vulnerable markdown-it versions from consumer installs ([8ff105b](https://github.com/davidsneighbour/markdownlint-config/commit/8ff105bae12bfe9b2f0cb5019cf23a492734dfa2))

## [2.0.0](https://github.com/davidsneighbour/markdownlint-config/compare/v1.0.0...v2.0.0) (2026-10-02)

### Build

* **fix:** remove github token configuration ([a39e9d2](https://github.com/davidsneighbour/markdownlint-config/commit/a39e9d2a2a1bec1d75091dc88de8c38fcefe3158))

## [1.0.0](https://github.com/davidsneighbour/markdownlint-config/compare/v0.2.11...v1.0.0) (2026-10-02)

### Feat

* add dnb-title-case-style rule ([f425661](https://github.com/davidsneighbour/markdownlint-config/commit/f4256617ddfeb79640b37eb426d9c4a7b300b69e))

### Fix

* apply .markdownlintignore through markdownlint-cli2 ([2a35475](https://github.com/davidsneighbour/markdownlint-config/commit/2a354756ae67d03aecb0bad16525d23bf5c9d25a))

### Build

* **deps:** update dependencies and fix audit findings ([bd64777](https://github.com/davidsneighbour/markdownlint-config/commit/bd64777017517b98ce272da04c914c3e95a2facf))
* **deps:** use semver ranges for runtime dependencies ([ae84144](https://github.com/davidsneighbour/markdownlint-config/commit/ae841444acdf3e082e601c198edb939f43e69d11))
* migrate release configuration to @dnbhq/release-config ([d761e95](https://github.com/davidsneighbour/markdownlint-config/commit/d761e956c5e738cf075e0ec5de55377ec7497997))

### Chore

* add release increment scripts ([b15af95](https://github.com/davidsneighbour/markdownlint-config/commit/b15af95c9f5834acda00e7f12ba31ac5d5443659))
* configure Renovate with the shared preset ([0a7b283](https://github.com/davidsneighbour/markdownlint-config/commit/0a7b283fb2b397b2f305de753d3e38416890b657))
* point repository URLs to davidsneighbour/markdownlint-config ([0117a61](https://github.com/davidsneighbour/markdownlint-config/commit/0117a61b1ad2a2371c5029832ec83b83876a93ec))
* typecheck .release-it.ts with @dnbhq/tsconfig/cli ([c13efe0](https://github.com/davidsneighbour/markdownlint-config/commit/c13efe089ea649bb77bc8c9d7c60768c9a98baa3))

## [0.2.11](https://github.com/davidsneighbour/markdownlint-config/compare/v0.2.10...v0.2.11) (2026-07-26)

### Chores

* sync package-lock.json engines field ([878e68e](https://github.com/davidsneighbour/markdownlint-config/commit/878e68e879c6495d746dce094941209665935ebe))

### CI

* require Node.js 26 in publish workflow ([53275c9](https://github.com/davidsneighbour/markdownlint-config/commit/53275c9b94de53f4a5e8f4a62a17c7d629991472))

## [0.2.10](https://github.com/davidsneighbour/markdownlint-config/compare/v0.2.9...v0.2.10) (2026-07-26)

### Bug Fixes

* patch js-yaml prototype pollution/DoS advisories in markdownlint-cli2 ([1c65968](https://github.com/davidsneighbour/markdownlint-config/commit/1c65968f2a5bfcaca0d7a6deaa3d1da64bc9fae0))

## [0.2.9](https://github.com/davidsneighbour/markdownlint-config/compare/v0.2.8...v0.2.9) (2026-07-16)

### Build

* **deps:** update dependencies ([81a3c6b](https://github.com/davidsneighbour/markdownlint-config/commit/81a3c6b1931160b58c0b5c4cad55766f06b034de))

## [0.2.8](https://github.com/davidsneighbour/markdownlint-config/compare/v0.2.7...v0.2.8) (2026-06-25)

### Bug Fixes

* remove markdownlint-rule-relative-links ([039e985](https://github.com/davidsneighbour/markdownlint-config/commit/039e985877f5e220c3d93654ddea8b1b6f899db6))

### Build

* **deps:** update dependencies ([42a0c61](https://github.com/davidsneighbour/markdownlint-config/commit/42a0c6104bca9bd2ae357c25ccad9384060c5d63))

## [0.2.7](https://github.com/davidsneighbour/markdownlint-config/compare/v0.2.6...v0.2.7) (2026-06-01)

### Bug Fixes

* rename configuration file ([5852df5](https://github.com/davidsneighbour/markdownlint-config/commit/5852df5d63ac3147cfc92cb5b0bcddc1f5624fe0))

## [0.2.6](https://github.com/davidsneighbour/markdownlint-config/compare/v0.2.5...v0.2.6) (2026-06-01)

### Bug Fixes

* add node_modules to ignore file ([7b52a8e](https://github.com/davidsneighbour/markdownlint-config/commit/7b52a8e104f769aa38934165fe03f60a1c3ea516))

### Build

* **deps:** update dependencies ([e7618a8](https://github.com/davidsneighbour/markdownlint-config/commit/e7618a877dec7175c217e3ac3706aefff3a2b1ad))

## [0.2.5](https://github.com/davidsneighbour/markdownlint-config/compare/v0.2.4...v0.2.5) (2026-06-01)

### Bug Fixes

* remove rules.jsonc ([9e50dab](https://github.com/davidsneighbour/markdownlint-config/commit/9e50dabca30eac611fee74998741fdd74e0c5134))

## [0.2.4](https://github.com/davidsneighbour/markdownlint-config/compare/v0.2.2...v0.2.4) (2026-05-31)

### Bug Fixes

* **config:** add custom rule loader ([db7ef99](https://github.com/davidsneighbour/markdownlint-config/commit/db7ef991d74f6bf26532e368cc69172fa72f684b))
* **config:** add custom rule loaders ([cddf5f2](https://github.com/davidsneighbour/markdownlint-config/commit/cddf5f22c3fc11ca84b6b843229bfb45b9efc216))
* **config:** add extended ascii rule loader ([1c0e3e4](https://github.com/davidsneighbour/markdownlint-config/commit/1c0e3e428bf73e53746ceaeb75dde93dd7292c69))
* **config:** add list duplicates rule loader ([6dd13f2](https://github.com/davidsneighbour/markdownlint-config/commit/6dd13f233ca436365de9478a222ef8d64157ebd4))
* **config:** add relative links rule loader ([ef05264](https://github.com/davidsneighbour/markdownlint-config/commit/ef05264b606592618fe75f4a2d93a08699472b44))
* **config:** add title case rule loader ([71d1067](https://github.com/davidsneighbour/markdownlint-config/commit/71d106727cd150f841dcd7b52941fd13568b7021))
* **config:** bump package version for cli2 config fix ([04f27b5](https://github.com/davidsneighbour/markdownlint-config/commit/04f27b521a8c905532e5246f8a51dc729aaea99c))
* **config:** expose markdownlint rule configuration ([0545cc5](https://github.com/davidsneighbour/markdownlint-config/commit/0545cc5ffb849fad5c172a4f41358d9f6d4b251c))
* **config:** expose markdownlint-cli2 configuration ([976231b](https://github.com/davidsneighbour/markdownlint-config/commit/976231b98a522a70b129f819164f6c455badf0a9))
* **config:** publish rule configuration files ([ce39120](https://github.com/davidsneighbour/markdownlint-config/commit/ce39120e81ab71dec840c3c3c2b45f286a66673c))
* **config:** reference available rule loader ([bb49dd1](https://github.com/davidsneighbour/markdownlint-config/commit/bb49dd1f80ca5a198aa43e4428a12bd1e8e8a38a))
* move config back to initial state and fix README.md ([576f22b](https://github.com/davidsneighbour/markdownlint-config/commit/576f22b96aee9df81dd3f610a9d7b5c676ab7db8))

### Documentation

* **config:** clarify markdownlint-cli2 usage ([8c2c0d9](https://github.com/davidsneighbour/markdownlint-config/commit/8c2c0d90bbfb1de4a55288e5073b28d903bda37d))

## [0.2.2](https://github.com/davidsneighbour/markdownlint-config/compare/v0.2.1...v0.2.2) (2026-05-26)

### Build

* **fix:** no questions asked release ([2fc0ce9](https://github.com/davidsneighbour/markdownlint-config/commit/2fc0ce9c615008686e40be3f216fe2f2b7a29289))

## [0.2.1](https://github.com/davidsneighbour/markdownlint-config/compare/v0.2.0...v0.2.1) (2026-05-26)

### Bug Fixes

* move rules into proper place ([f8b149f](https://github.com/davidsneighbour/markdownlint-config/commit/f8b149f09232adb36d2d3c41cb80f2bb1786617d))

### Build

* **deps:** update dependencies ([350d371](https://github.com/davidsneighbour/markdownlint-config/commit/350d371cb6069c44f677c056a1013ddbe029e0e7))

## 0.2.0 (2026-05-26)

### Features

* add license ([7f27809](https://github.com/davidsneighbour/markdownlint-config/commit/7f27809353f4a43d82d2b5a000ea110703f6d19a))
* add npm publish workflow ([10bf9bb](https://github.com/davidsneighbour/markdownlint-config/commit/10bf9bb7631e115605595b115e14bc1abd5db455))
* add release-it configuration ([46b57de](https://github.com/davidsneighbour/markdownlint-config/commit/46b57defd061df3f376dac51cd78eec0f1746279))
* add shared markdownlint ignore file ([25e1c1c](https://github.com/davidsneighbour/markdownlint-config/commit/25e1c1cadc8b8a05439e4373ab3e1a5368cc93ee))
* add shared markdownlint rules ([063f54a](https://github.com/davidsneighbour/markdownlint-config/commit/063f54a3b91866ae30ba18d4e0899352cd05bc96))
* bootstrap shared markdownlint config ([cfa32c5](https://github.com/davidsneighbour/markdownlint-config/commit/cfa32c5f1c8174d6cbdf71ce877161c995ad6cec))

### Bug Fixes

* move markdownlint packages into dependencies ([25d6888](https://github.com/davidsneighbour/markdownlint-config/commit/25d68884f0d36672f0aec1b55593e61e225e88ef))

### Build

* update repo configuration ([8c2de3b](https://github.com/davidsneighbour/markdownlint-config/commit/8c2de3b39e20fdddef17e59cdaf564be99900b9e))

### Documentation

* add initial changelog ([472ea95](https://github.com/davidsneighbour/markdownlint-config/commit/472ea950734ee11655954185e2feb15bbf4802cf))
* add package documentation ([3be37bc](https://github.com/davidsneighbour/markdownlint-config/commit/3be37bcbc0e5542fb6e12b4c6abde0d63d0fda9f))
