# Changelog

## [1.4.0](https://github.com/governify-next/fetcher/compare/v1.3.0...v1.4.0) (2026-12-17)


### Features

* add testToken for installationId fetchers ([dd7a970](https://github.com/governify-next/fetcher/commit/dd7a97029092324dff2190d6d348bd9e6871c7ce))
* add url field in github fetchers ([95858fa](https://github.com/governify-next/fetcher/commit/95858fa9d9e2868e8fee2469cf3fc84b9ec18800))
* add url field in github fetchers ([013ea15](https://github.com/governify-next/fetcher/commit/013ea15b821c2c05e3d4fef8132f7004771e213f))
* implement GitLab fetchers ([294a40a](https://github.com/governify-next/fetcher/commit/294a40a19b4ea370f5d9c71bd199f2b0bb50484a))
* implement GitLab fetchers ([eef7afd](https://github.com/governify-next/fetcher/commit/eef7afd295ed7c9afe7c379a12697a82b2db09fe))
* new release ([e970fb0](https://github.com/governify-next/fetcher/commit/e970fb0bc8c5f9c41173b86857f6ed608483b22c))
* restore GitHub ProjectV2 historical item fetcher ([fcf24d5](https://github.com/governify-next/fetcher/commit/fcf24d56560af65aa7110a01f5446841e206bfff))
* serialize fetchers config to JSON schema ([cd387e6](https://github.com/governify-next/fetcher/commit/cd387e6b662dae1f3829c71c7aa985dbe506eb89))
* update swagger doc with current state ([75f527e](https://github.com/governify-next/fetcher/commit/75f527eb95a4b13c6bb62141795eb37b26aefeb3))


### Bug Fixes

* ensure fetchServiceToken is awaited before starting the server ([5216ab2](https://github.com/governify-next/fetcher/commit/5216ab2b99e748e83e2c1e38769bcb1154847715))
* initialize GITHUB_APP_ID in environment configuration ([5d5ae4d](https://github.com/governify-next/fetcher/commit/5d5ae4db3217df4eb30910ef74216882624f183b))
* unify authentication scheme to BearerAuth across API endpoints ([7d0daf7](https://github.com/governify-next/fetcher/commit/7d0daf7a9d2aa34bdd72f4f3b329deeb0a3798e9))
* update setCacheIfNotExists to return null for Redis unavailability ([7e7a27a](https://github.com/governify-next/fetcher/commit/7e7a27ad3b2e1efaac233a1dbd169207d4097e99))

## [1.3.0](https://github.com/governify-next/fetcher/compare/v1.2.1...v1.3.0) (2026-09-29)


### Features

* add @oas-tools/oas-telemetry for enhanced telemetry support ([67f030b](https://github.com/governify-next/fetcher/commit/67f030be9708a41b595f9eaf909f96dd088a1fe3))
* new version ([3850f66](https://github.com/governify-next/fetcher/commit/3850f66c3fab6f12f7c818464778c48224fe00dd))


### Bug Fixes

* sync fetchResult collections and indexes to avoid duplicated data in first call ([7150862](https://github.com/governify-next/fetcher/commit/71508620664772af40376f6a41147bc7090bd33d))

## [1.2.1](https://github.com/governify-next/fetcher/compare/v1.2.0...v1.2.1) (2026-09-19)


### Bug Fixes

* new version ([1cf9b7e](https://github.com/governify-next/fetcher/commit/1cf9b7e51774325ad7edc2493d19c5f05d443107))
* no changes for prettier ([2115f12](https://github.com/governify-next/fetcher/commit/2115f128eb578055512ef161000baa9710616ed7))

## [1.2.0](https://github.com/governify-next/fetcher/compare/v1.1.0...v1.2.0) (2026-09-19)


### Features

* add Redis integration with configuration and caching support ([b9cc0eb](https://github.com/governify-next/fetcher/commit/b9cc0ebc83a3484ef8069bf8b42261ffe3da6d5a))
* integrate redis cache with token management generation ([ec4ab7b](https://github.com/governify-next/fetcher/commit/ec4ab7bb2285c52cfe76cad513034f41401cada1))


### Bug Fixes

* v1.1.0 with token management ([3a4932d](https://github.com/governify-next/fetcher/commit/3a4932dda5675dd31f8994713d37be57080c3cf7))

## [1.1.0](https://github.com/governify-next/fetcher/compare/v1.0.0...v1.1.0) (2026-09-14)

### Features

- add ProjectV2 items historical fetcher ([e05d96e](https://github.com/governify-next/fetcher/commit/e05d96e6b625dbfde2199b6e62a5d40c3177049c))
- enhance fetcher functionality with temporal context support ([39f6e16](https://github.com/governify-next/fetcher/commit/39f6e16e10fb632ce95506b498388a55656c5d73))
- enhance GitHub fetchers for historical information ([6f01b36](https://github.com/governify-next/fetcher/commit/6f01b36d4200bf3070d2cdad67c1fcdf21930696))
- integrate authenticator service and update authentication middl… ([b2d4420](https://github.com/governify-next/fetcher/commit/b2d4420822af805d58c7fc61537a422ba309080a))
- integrate authenticator service and update authentication middleware ([e7bbc7e](https://github.com/governify-next/fetcher/commit/e7bbc7e12c006ba17eb449cbfe9433eca2c2e9ba))
- propagar fallo de fetch ([29f648c](https://github.com/governify-next/fetcher/commit/29f648c3c5fcc1674e7179ded1fe7bc399778769))

### Bug Fixes

- catch async error y separación fetch de mongo op ([2c67f67](https://github.com/governify-next/fetcher/commit/2c67f67c331c9f3cb2fa071c39c309de7c220409))
- trigger ([44cf56f](https://github.com/governify-next/fetcher/commit/44cf56f4c771ffc8dabc02d6f6c5e6dc670c3a06))

### Miscellaneous Chores

- prepare v1.1.0 release ([593829d](https://github.com/governify-next/fetcher/commit/593829d16ba91c5983a64ef0e3bcabb98c8b5340))
- release 1.1.0 ([72ca19f](https://github.com/governify-next/fetcher/commit/72ca19ff97d7102fbfb1f94a6b28d5a2e836acaa))

## 1.0.0 (2026-05-14)

### Features

- add Bearer authentication support in swagger.yaml ([6362ab6](https://github.com/governify-next/fetcher/commit/6362ab60d810a2a108e96a4fee577f6b1cf995dd))
- add Bluejay reporter logs fetcher implementation ([a0573c9](https://github.com/governify-next/fetcher/commit/a0573c94997e70c966203531c2110eb06048a0ef))
- add Docker workflow for automated builds and pushes on develop branch ([d1f6110](https://github.com/governify-next/fetcher/commit/d1f61101a97ff006e46d2e261f5a2fe27b5abe1e))
- add fetchResult routes, controller, service, and validation ([2c8d0e2](https://github.com/governify-next/fetcher/commit/2c8d0e268e82e390d1071748be32a13f3c721daa))
- añadir fetchers para tpa ([67c38de](https://github.com/governify-next/fetcher/commit/67c38de69397b612beac26a3d30d55a9b61a3823))
- añadir fetchers para tpa ([a8c6913](https://github.com/governify-next/fetcher/commit/a8c69137f6cc15089ae3b22c3b354c318717d850))
- añadir fetchers tpa us ([029ed41](https://github.com/governify-next/fetcher/commit/029ed41a935816557940417efef8e95f8f5f0ec1))
- api type folder structure ([32e6aa8](https://github.com/governify-next/fetcher/commit/32e6aa835fc21d2440416c750c661ea3976e9a8c))
- first release ([4d6620d](https://github.com/governify-next/fetcher/commit/4d6620dfb0eb7a9fef01bc7747eae58887cf11d6))
- implement fetcher functionality with validation and routing ([9b086fc](https://github.com/governify-next/fetcher/commit/9b086fc3bea5e39b57e8861e7d08eefd4a173187))
- implement JWT service authentication middleware ([66ba516](https://github.com/governify-next/fetcher/commit/66ba5163c70d4c4fb3da346b3e3b7dd202436e0d))
- initialize Express API with TypeScript, MongoDB, and Swagger documentation ([98600f7](https://github.com/governify-next/fetcher/commit/98600f73d5a36d85ef0407f7b0353495daa8ad8e))
- swagger documentation for fetch results endpoints ([b02ce93](https://github.com/governify-next/fetcher/commit/b02ce93b31fa44d1fbd2af5bbc01dad0a6c4d663))
- swagger documentation for fetcher API endpoints ([f6da75f](https://github.com/governify-next/fetcher/commit/f6da75f207c6c6e9a7c30307451a4edf63a6b85a))

### Bug Fixes

- rename fetcher file ([edb5ba7](https://github.com/governify-next/fetcher/commit/edb5ba7df467119ca0e9622ab162d43ef196ad05))
- rename service authentication middleware ([60c367f](https://github.com/governify-next/fetcher/commit/60c367ff26500ddea56e7e0f099332efb21f9619))
- swagger.yaml with updates ([79c4362](https://github.com/governify-next/fetcher/commit/79c4362b54a42adfbf633a21bb9673e1f8132c8d))
- update Docker image tag ([291c737](https://github.com/governify-next/fetcher/commit/291c7378258405be8ee9539b64b4226a72f307d6))
- update fetcherConfig validation to check for existence before parsing ([57dca3d](https://github.com/governify-next/fetcher/commit/57dca3d24ef7a690ef258ae5ddc74bc7b137fc56))
- update PORT configuration from 5902 to 5904 ([afc8aba](https://github.com/governify-next/fetcher/commit/afc8abad43cf472bd623af8559c95b247cb66cd9))
