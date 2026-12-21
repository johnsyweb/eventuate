## [1.22.6](https://github.com/johnsyweb/eventuate/compare/v1.22.5...v1.22.6) (2026-12-21)

### Bug Fixes

* **deps:** override parse5 to 8.1.1 for GHSA-wp8c-jm64-5g84 ([32334f7](https://github.com/johnsyweb/eventuate/commit/32334f725227015019bff9f07612293967b5f5b4))

## [1.22.5](https://github.com/johnsyweb/eventuate/compare/v1.22.4...v1.22.5) (2026-12-20)

### Bug Fixes

* **deps:** regenerate aube-lock.yaml for the semantic-release 8 upgrade ([4c08690](https://github.com/johnsyweb/eventuate/commit/4c086901d1da8092dbb1fca645abc2ba6b1f0ace)), references [#298](https://github.com/johnsyweb/eventuate/issues/298)
* **docs:** depend on bigdecimal explicitly ([4931300](https://github.com/johnsyweb/eventuate/commit/49313007066a9e33e3f16f6454b7c60e5beea810)), references [#299](https://github.com/johnsyweb/eventuate/issues/299)

## [1.22.4](https://github.com/johnsyweb/eventuate/compare/v1.22.3...v1.22.4) (2026-12-20)

### Bug Fixes

* **docs:** shorten the home page meta description to 150 characters ([8df67db](https://github.com/johnsyweb/eventuate/commit/8df67db635ba7806b7fdb033ac4b85b5625085a2))

## [1.22.3](https://github.com/johnsyweb/eventuate/compare/v1.22.2...v1.22.3) (2026-12-20)

### Bug Fixes

* **docs:** give the bookmarklet page its own meta description ([4711f18](https://github.com/johnsyweb/eventuate/commit/4711f18332b6666f63650dc5d4fc808712d33ed0))
* **docs:** include the /eventuate base path in og:url ([dc763a2](https://github.com/johnsyweb/eventuate/commit/dc763a29d0ed14291e37aace51060ad6476fe2c7))
* **docs:** keep eventuate.user.js out of sitemap.xml ([4529780](https://github.com/johnsyweb/eventuate/commit/4529780c3dac6d7a3c1e59dd04107d0de0fe7296))

## [1.22.2](https://github.com/johnsyweb/eventuate/compare/v1.22.1...v1.22.2) (2026-12-20)

### Bug Fixes

* **ci:** add renovate-verify twin for non-Renovate PRs ([30ed0ae](https://github.com/johnsyweb/eventuate/commit/30ed0aef86c1b95e28bf1adbc39a2aaf78307111))
* **ci:** push semantic-release changelog commits over SSH ([ff657cf](https://github.com/johnsyweb/eventuate/commit/ff657cffbbbd63bab9351bcea72ecc50dcccf519))
* **deps:** raise transitive security overrides past age gate ([bd5901e](https://github.com/johnsyweb/eventuate/commit/bd5901e29626d743058ca76fde470b1abf17a9c2))
* **release:** force SSH repositoryUrl for changelog pushes ([e261314](https://github.com/johnsyweb/eventuate/commit/e261314f6f3e900953e166779c1c63ac6d248173))

## [1.22.1](https://github.com/johnsyweb/eventuate/compare/v1.22.0...v1.22.1) (2026-10-25)


### Bug Fixes

* **ci:** publish to AMO, Chrome, and Edge independently ([2da798d](https://github.com/johnsyweb/eventuate/commit/2da798d80da77e9282cf983076295f9dc7185e08))

# [1.22.0](https://github.com/johnsyweb/eventuate/compare/v1.21.1...v1.22.0) (2026-10-25)


### Features

* **ci:** publish Chromium builds to Microsoft Edge Add-ons ([99426ad](https://github.com/johnsyweb/eventuate/commit/99426ad38a94b1c1201241a1fcdba1b9b0c445ca))
* **ci:** remind before Edge Add-ons API key expiry ([7d26add](https://github.com/johnsyweb/eventuate/commit/7d26add0caf7e5b5a9eefdd32bbeecaf3196bd81))

## [1.21.1](https://github.com/johnsyweb/eventuate/compare/v1.21.0...v1.21.1) (2026-10-25)


### Bug Fixes

* **ci:** gate Renovate CI skip on actor, not branch name ([eb492fd](https://github.com/johnsyweb/eventuate/commit/eb492fdfe3d7b786c2ee96ef76c2cc884bf77b01))
* **docs:** install gems before jekyll so cibuild works on Ruby bumps ([06b4cff](https://github.com/johnsyweb/eventuate/commit/06b4cff7e20795a105ab0886cca8b4ec4b5fbd3e))

# [1.21.0](https://github.com/johnsyweb/eventuate/compare/v1.20.2...v1.21.0) (2026-10-25)


### Bug Fixes

* **aube:** bump advisory overrides so cibuild audit passes ([be507df](https://github.com/johnsyweb/eventuate/commit/be507df25c9c817dadbf05ad384a8d520ab310a2))


### Features

* **ci:** publish Chromium builds to the Chrome Web Store ([22ce74f](https://github.com/johnsyweb/eventuate/commit/22ce74f1b9271d9e2eb1aac421f645b9d91bd147))

## [1.20.2](https://github.com/johnsyweb/eventuate/compare/v1.20.1...v1.20.2) (2026-10-25)


### Bug Fixes

* **aube:** allow chromium-bidi Chrome-for-Testing releases ([fa13bb9](https://github.com/johnsyweb/eventuate/commit/fa13bb9313e4bbfdb1955bbe432a95da2cc93ce1))
* **aube:** drop legacy-javascript override that broke the lockfile ([5258297](https://github.com/johnsyweb/eventuate/commit/525829762a2a45a3437a3b39d9eced06a03dc089))

## [1.20.1](https://github.com/johnsyweb/eventuate/compare/v1.20.0...v1.20.1) (2026-10-24)


### Bug Fixes

* **milestones:** read the current volunteer club icon class ([5c25eff](https://github.com/johnsyweb/eventuate/commit/5c25effbf48e52608104cf55eb29707533f2c945))

# [1.20.0](https://github.com/johnsyweb/eventuate/compare/v1.19.0...v1.20.0) (2026-09-30)


### Bug Fixes

* **aube:** deny @parcel/watcher build scripts ([dc4881b](https://github.com/johnsyweb/eventuate/commit/dc4881b829075d1b4053d8a68d0d372cc6247c32))
* **ci:** avoid ripgrep in aube-record-unreviewed-builds ([02b5ed8](https://github.com/johnsyweb/eventuate/commit/02b5ed8357f2a22eebf043ad40de231b8828bbbc))


### Features

* **ci:** record unreviewed aube builds as denied ([34c50df](https://github.com/johnsyweb/eventuate/commit/34c50df85ed1dbdee24adf8c5a798420503f884c))

# [1.19.0](https://github.com/johnsyweb/eventuate/compare/v1.18.0...v1.19.0) (2026-09-17)


### Features

* **milestones:** align extension icons with shop shirt colours ([4ea1424](https://github.com/johnsyweb/eventuate/commit/4ea1424baf15b72b57e15448fe6f47c0606684e3))
* **milestones:** retire 5km extension preview toggle ([e100379](https://github.com/johnsyweb/eventuate/commit/e100379b04828f166c175b049ca48de7708d6fdc))

# [1.18.0](https://github.com/johnsyweb/eventuate/compare/v1.17.0...v1.18.0) (2026-08-25)


### Bug Fixes

* **ci:** let semantic-release commit under hk hooks ([4a0fb38](https://github.com/johnsyweb/eventuate/commit/4a0fb38355172a85cb4cee63342d54d82e6d0df1))
* **ci:** upload build artefacts from their webpack output paths ([d6c171f](https://github.com/johnsyweb/eventuate/commit/d6c171fdff2243c2f3eb5c9b7cd62dc1d07528d7))
* **extractors:** read volunteer club from milestone-v class ([dce5c55](https://github.com/johnsyweb/eventuate/commit/dce5c556cfc4d8c0830e59f4477fd59f9d174369))
* **screenshots:** drop unused eslint-disable for eval ([7441b66](https://github.com/johnsyweb/eventuate/commit/7441b6625af6e38b54cebcb13b2ef90ae5fe7925))
* **screenshots:** use a browser user agent for parkrun pages ([94efa22](https://github.com/johnsyweb/eventuate/commit/94efa2297a80e82e7470300f009245b369b75e80))


### Features

* **extractors:** capture volunteer athlete ID and profile URL ([0173ac0](https://github.com/johnsyweb/eventuate/commit/0173ac0090cf7d206ea74f8f11f5026627d4497b))
* **extractor:** use given names in drafts for all events ([cbd34a9](https://github.com/johnsyweb/eventuate/commit/cbd34a99d1db5acf1cdc80cb4062de845d993d61))
* **i18n:** add junior parkrun volunteer club labels ([8b23b27](https://github.com/johnsyweb/eventuate/commit/8b23b27a02b7359c8217a732d69aee0628b6d147))
* **milestones:** resolve junior volunteer milestone celebrations ([f3ece4f](https://github.com/johnsyweb/eventuate/commit/f3ece4f39d04f040e0ea747c077274dd4521b1f0))
* **milestones:** restrict junior clubs to age categories ≤14 ([680f12d](https://github.com/johnsyweb/eventuate/commit/680f12d98733ad0118ed511cd2617704fb0d8cb0))
* **milestones:** sync Volunteer celebrations on junior results ([62e8be7](https://github.com/johnsyweb/eventuate/commit/62e8be717590d2c21d6038e461027ccfcd5e78b3))
* **ui:** progressively add junior volunteer milestones to the report ([5ff4d0a](https://github.com/johnsyweb/eventuate/commit/5ff4d0a20613b0175c1dac68e3736379f2a82f96))

# [1.17.0](https://github.com/johnsyweb/eventuate/compare/v1.16.1...v1.17.0) (2026-07-17)


### Bug Fixes

* **aube:** exclude puppeteer from build jail on Linux ([d31c5b8](https://github.com/johnsyweb/eventuate/commit/d31c5b8b0922f1e2f5acba3b421772244a6a1123))
* **deps:** add terser-webpack-plugin for bookmarklet build ([8b73163](https://github.com/johnsyweb/eventuate/commit/8b73163a95aac3b584147cbec5889f42e64171b9))
* **deps:** override @babel/core to 7.29.7 for source map advisory ([a495f52](https://github.com/johnsyweb/eventuate/commit/a495f5245503beeb9853fe3a182c06347d101cf7))
* **deps:** override @opentelemetry/core to 2.8.0 ([a276948](https://github.com/johnsyweb/eventuate/commit/a27694846606ac241ab5a561e7ddc443ec172d3f))
* **deps:** override basic-ftp to 6.0.1 for DoS advisories ([9036cac](https://github.com/johnsyweb/eventuate/commit/9036cac55f3db2a749d74246268b137d007fa466))
* **deps:** override esbuild to 0.28.1 for dev server advisory ([761f638](https://github.com/johnsyweb/eventuate/commit/761f63831b52e2ec753ee9954aaddaa8de630f1d))
* **deps:** override js-yaml to 4.3.0 for merge-key DoS advisory ([733bdab](https://github.com/johnsyweb/eventuate/commit/733bdabed105e139f894c87b807a473d205264d5))
* **deps:** override shell-quote to 1.8.4 for CVE-2026-9277 ([38ad143](https://github.com/johnsyweb/eventuate/commit/38ad1430878359eef9045de26083c32f2db8f26e))
* **deps:** override tmp to 0.2.7 for path traversal advisory ([0208b2f](https://github.com/johnsyweb/eventuate/commit/0208b2f4667a3c42366eb3835584649bc52ebaac))
* **deps:** override undici to patched 6.27.0 and 7.28.0 ([430dfc8](https://github.com/johnsyweb/eventuate/commit/430dfc8dac23a0bff52b3fb17122e6d4e919c9fb))
* **deps:** override uuid to 11.1.1 for buffer bounds check advisory ([7a075b7](https://github.com/johnsyweb/eventuate/commit/7a075b73fe1f731a845cecde99a1b75a8307f671))
* **deps:** override ws to 8.21.0 for memory exhaustion advisories ([7cc113a](https://github.com/johnsyweb/eventuate/commit/7cc113aee1ca0771e648ab3b964678480cdac46f))
* **firefox:** declare no data collection in manifest ([96bd49e](https://github.com/johnsyweb/eventuate/commit/96bd49ec10eb8d057f32db86f48f635d796b22c4))
* **firefox:** require Firefox 140+ for data collection consent ([1eadcfc](https://github.com/johnsyweb/eventuate/commit/1eadcfc4be6df51a8dd873005b40a0f162dbff5e))
* **firefox:** require Firefox Android 142+ for gecko_android ([675db90](https://github.com/johnsyweb/eventuate/commit/675db90122a2706f8b5858a281c701c129c72e32))
* **scripts:** use bundle config instead of deprecated --path flag ([8cc3f24](https://github.com/johnsyweb/eventuate/commit/8cc3f24b178d65c5384495d5765596be69a0a589))


### Features

* **milestones:** ship live junior finisher milestone clubs ([0312730](https://github.com/johnsyweb/eventuate/commit/0312730616d5c1f2579fec99307336011e30e2bc))

## [1.16.1](https://github.com/johnsyweb/eventuate/compare/v1.16.0...v1.16.1) (2026-05-24)


### Bug Fixes

* **ci:** stop semantic-release success hook failing releases ([e7dc7f0](https://github.com/johnsyweb/eventuate/commit/e7dc7f00c8655bdabda22f4395e06d46b9d9cf0b))

# [1.16.0](https://github.com/johnsyweb/eventuate/compare/v1.15.3...v1.16.0) (2026-05-23)


### Features

* **i18n:** add preview milestone club labels and disclaimer ([a5fa04f](https://github.com/johnsyweb/eventuate/commit/a5fa04f381b07f935b3cd6b8903e1b343f1bac6f))
* **milestones:** add explicit icon lookup tables ([cab8429](https://github.com/johnsyweb/eventuate/commit/cab8429dc8d784914ee7ec08dcd9e0443608e7d5))
* **milestones:** add preview mode detection and go-live dates ([7a04b74](https://github.com/johnsyweb/eventuate/commit/7a04b7499236438034f0025de39253d6911c97c4))
* **milestones:** add shared build and sort helpers ([e9c029c](https://github.com/johnsyweb/eventuate/commit/e9c029ce8238dbffd82e5124b6c55af312113ca9))
* **milestones:** assemble celebrations per event with preview rules ([ed342a0](https://github.com/johnsyweb/eventuate/commit/ed342a09f80dfbf389ff7877b49c7b92ae6b4635))
* **ui:** show preview milestones banner on results pages ([95cee7e](https://github.com/johnsyweb/eventuate/commit/95cee7e5caacdc0b3e51a77be6fffdfe0860463d))

## [1.15.3](https://github.com/johnsyweb/eventuate/compare/v1.15.2...v1.15.3) (2026-04-25)


### Bug Fixes

* **translations:** update unknowns wristband wording (en) ([d6b4620](https://github.com/johnsyweb/eventuate/commit/d6b46205cc778120ad5ea11542d0645705a8e418))

## [1.15.2](https://github.com/johnsyweb/eventuate/compare/v1.15.1...v1.15.2) (2026-04-13)


### Bug Fixes

* **deps:** override basic-ftp for transitive FTP CRLF advisories ([2c3242a](https://github.com/johnsyweb/eventuate/commit/2c3242a0bb62dae0861f16d54af8074d1704aa14))
* **deps:** override lodash and lodash-es for security patches ([6dc8180](https://github.com/johnsyweb/eventuate/commit/6dc8180d07a935316239bc1a16d2a7ca2aae8e09))
* **deps:** override picomatch for glob matching advisories ([2b02d99](https://github.com/johnsyweb/eventuate/commit/2b02d99f7eefe509e474792959762db0a3bd653a))
* **deps:** override tmp for symlink temp file advisory ([1f7eadd](https://github.com/johnsyweb/eventuate/commit/1f7eadd046f1e75eb743358a80a6e60580d89682))
* **deps:** override undici for semantic-release and GitHub Actions ([f1e4bb4](https://github.com/johnsyweb/eventuate/commit/f1e4bb42249a1ca49cd7ebe5fe2c64f004c358e8))

## [1.15.1](https://github.com/johnsyweb/eventuate/compare/v1.15.0...v1.15.1) (2026-04-11)


### Bug Fixes

* **ci:** stabilize date checks and test typings ([59fb62d](https://github.com/johnsyweb/eventuate/commit/59fb62d89161b796fe8b44e1bea850f301b0ee34))

# [1.15.0](https://github.com/johnsyweb/eventuate/compare/v1.14.0...v1.15.0) (2026-02-28)


### Features

* support parkrun date-based results URLs and warn on older results ([417dd81](https://github.com/johnsyweb/eventuate/commit/417dd817691f24785ce8f9edb231c6fd39dc2481))

# [1.14.0](https://github.com/johnsyweb/eventuate/compare/v1.13.1...v1.14.0) (2026-02-25)


### Features

* **eventuate:** extract volunteer data from new table ([b1b9d36](https://github.com/johnsyweb/eventuate/commit/b1b9d36a4ad3f62210aeef7481ff11333b717d5b))

## [1.13.1](https://github.com/johnsyweb/eventuate/compare/v1.13.0...v1.13.1) (2026-02-20)


### Bug Fixes

* **ci:** install docs bundler in release job so pre-push hook can run Jekyll ([a61f18c](https://github.com/johnsyweb/eventuate/commit/a61f18c1eb6eb489fae118d99504cd2b471e4f0f))
* **docs:** footer link a11y; run Lighthouse on pre-push when docs change ([7fb6285](https://github.com/johnsyweb/eventuate/commit/7fb6285a46389c3757dbc0044d52cab93672e4fd))
* **lighthouse:** build docs with local URLs so Lighthouse uses built CSS ([6650d6c](https://github.com/johnsyweb/eventuate/commit/6650d6cc110950dbc6112438bee95a177b7f206a))
* remove useless initialiser in VolunteerWithCount.fetchdata ([d73dfa7](https://github.com/johnsyweb/eventuate/commit/d73dfa70812902608467a565543a54cd1369e6ca))
* serve docs at baseurl for Lighthouse, relative stylesheet ([1ddc7d3](https://github.com/johnsyweb/eventuate/commit/1ddc7d3b38170e3cf590009d16d726fd7c12f8ca))

# [1.13.0](https://github.com/johnsyweb/eventuate/compare/v1.12.0...v1.13.0) (2026-02-15)


### Bug Fixes

* **docs:** ensure script-install-button contrast in all states ([2288b59](https://github.com/johnsyweb/eventuate/commit/2288b594cbe77e34beff8b19448d00de12274edf))


### Features

* add jekyll-redirect-from plugin for bookmarklet redirect ([0b20de7](https://github.com/johnsyweb/eventuate/commit/0b20de7c74a77f83b944f0ac238c80e4b8b3c1b9))
* **closing:** augment closing text with course length and #loveparkrun ([195b394](https://github.com/johnsyweb/eventuate/commit/195b394e2fefb28e33012be4bb12f51b211c65da)), closes [#loveparkrun](https://github.com/johnsyweb/eventuate/issues/loveparkrun)

# [1.12.0](https://github.com/johnsyweb/eventuate/compare/v1.11.1...v1.12.0) (2026-02-04)


### Bug Fixes

* remove duplicate full-stop ([c438399](https://github.com/johnsyweb/eventuate/commit/c438399f8292d7192912b298cb1a57f09b75301e))
* use stable action version tags instead of commit hashes ([3403bc6](https://github.com/johnsyweb/eventuate/commit/3403bc6cc62c9fe928c29e6c48d83740cb2f4879))


### Features

* celebrate experienced parkrunners travelling to launch ([3ad7d44](https://github.com/johnsyweb/eventuate/commit/3ad7d44f1a92355819c989cc1a1583cd3a76c272))
* hide facts on launch ([c80e766](https://github.com/johnsyweb/eventuate/commit/c80e766e7410a4d04e56f3602b7b4d0272e81d22))

## [1.11.1](https://github.com/johnsyweb/eventuate/compare/v1.11.0...v1.11.1) (2026-01-10)


### Bug Fixes

* ensure volunteer profile URLs end with trailing slash ([fbdb3ad](https://github.com/johnsyweb/eventuate/commit/fbdb3ad14204ad5e7f4688de43f33782680e84d2))

# [1.11.0](https://github.com/johnsyweb/eventuate/compare/v1.10.1...v1.11.0) (2026-01-07)


### Features

* **ci:** skip releases for docs-only changes and deploy Pages ([40b9a14](https://github.com/johnsyweb/eventuate/commit/40b9a141ac073db59518f871c975efc38fbfa300))

## [1.10.1](https://github.com/johnsyweb/eventuate/compare/v1.10.0...v1.10.1) (2025-12-04)


### Bug Fixes

* **ci:** trigger Pages deployment on release event instead of workflow_run ([396f5b7](https://github.com/johnsyweb/eventuate/commit/396f5b7ef2e3898c767d843d5629a63eeb6f149c))

# [1.10.0](https://github.com/johnsyweb/eventuate/compare/v1.9.1...v1.10.0) (2025-12-04)


### Bug Fixes

* **docs:** correct typo in navigation - Blog not Bog ([402a698](https://github.com/johnsyweb/eventuate/commit/402a698a321d5bc81f24b61197f2d90a45d16cd5))


### Features

* **docs:** align pages with johnsy.com navigation and footer ([dd7c396](https://github.com/johnsyweb/eventuate/commit/dd7c3960c529b9a5e33e37ba6445d6a9c128438a))

## [1.9.1](https://github.com/johnsyweb/eventuate/compare/v1.9.0...v1.9.1) (2025-11-25)


### Bug Fixes

* **ci:** deploy GitHub Pages only after successful release ([ae1f19e](https://github.com/johnsyweb/eventuate/commit/ae1f19e7d659d9d6c0bfee53a520e5467818e211))

# [1.9.0](https://github.com/johnsyweb/eventuate/compare/v1.8.2...v1.9.0) (2025-11-17)


### Bug Fixes

* remove unused presenter variables in tests ([8aaa5ce](https://github.com/johnsyweb/eventuate/commit/8aaa5cef4cc9763910a78bf6aac06f02bb41b10f))


### Features

* add junior supervision reminder for 5km events ([f3d349b](https://github.com/johnsyweb/eventuate/commit/f3d349b0c32c18335772e71be8d94690eaeea546))

## [1.8.2](https://github.com/johnsyweb/eventuate/compare/v1.8.1...v1.8.2) (2025-11-09)


### Bug Fixes

* **docs:** render bookmarklet warning and use base urls ([b7c8e93](https://github.com/johnsyweb/eventuate/commit/b7c8e939c717b74fc7fb7766561a5493e2e7a92e))

## [1.8.1](https://github.com/johnsyweb/eventuate/compare/v1.8.0...v1.8.1) (2025-11-04)


### Bug Fixes

* remove deprecated husky lines from pre-push hook ([7e69d03](https://github.com/johnsyweb/eventuate/commit/7e69d039989eba60256238c3831ea49666e7443d))

# [1.8.0](https://github.com/johnsyweb/eventuate/compare/v1.7.3...v1.8.0) (2025-11-04)


### Bug Fixes

* **translations:** update event description to match parkrun website ([ef44788](https://github.com/johnsyweb/eventuate/commit/ef44788715255bbbcf479e3283834ef3695e6d2c))


### Features

* hyperlegible font ([d9d5086](https://github.com/johnsyweb/eventuate/commit/d9d5086043c6570a63c649b541e5b5097692801f))

## [1.7.3](https://github.com/johnsyweb/eventuate/compare/v1.7.2...v1.7.3) (2025-10-26)


### Bug Fixes

* specify Ruby version in GitHub Actions workflow ([7eeb15c](https://github.com/johnsyweb/eventuate/commit/7eeb15c5f5e2cba7929c1d9bf77b8059f5ec5b70))

## [1.7.2](https://github.com/johnsyweb/eventuate/compare/v1.7.1...v1.7.2) (2025-10-26)


### Bug Fixes

* add 'club' suffix to junior milestone club names ([ea673a4](https://github.com/johnsyweb/eventuate/commit/ea673a4c2365ffda5809b40e8cec0d4d384be57d))
* add translations for active group and walking/running groups ([2a5b552](https://github.com/johnsyweb/eventuate/commit/2a5b552c00c5b77f811b1416c644bc01cd570672))
* omit number '1' when pluralizing singular items ([1a55f05](https://github.com/johnsyweb/eventuate/commit/1a55f0597b66114a6949ec8ed1549047a2355bef))
* remove 'this weekend' from firstTimeVolunteersTitle in both languages ([75c8e20](https://github.com/johnsyweb/eventuate/commit/75c8e20c98bea48ddded5e0d85f4f635cd9fdf2c))
* use PUPPETEER_EXECUTABLE_PATH env var for Chrome in CI ([9cd3299](https://github.com/johnsyweb/eventuate/commit/9cd32990f5687fe39b107ef629875f6f8cacfaef))

## [1.7.1](https://github.com/johnsyweb/eventuate/compare/v1.7.0...v1.7.1) (2025-10-23)


### Bug Fixes

* **docs:** correct image paths and update to Material UI Edit Note icons ([7d93ef4](https://github.com/johnsyweb/eventuate/commit/7d93ef4218ee5c5864e325695c39d8f83786886c)), closes [#3E3E78](https://github.com/johnsyweb/eventuate/issues/3E3E78)

# [1.7.0](https://github.com/johnsyweb/eventuate/compare/v1.6.2...v1.7.0) (2025-10-23)


### Features

* implement consistent Material Symbols edit_note icons ([ac49635](https://github.com/johnsyweb/eventuate/commit/ac49635ee047bc6ce9743c4d3a2d152a80ea883c)), closes [#3e3e77](https://github.com/johnsyweb/eventuate/issues/3e3e77)

## [1.6.2](https://github.com/johnsyweb/eventuate/compare/v1.6.1...v1.6.2) (2025-10-23)


### Bug Fixes

* resolve race condition in screenshot commit workflow ([bcf99b3](https://github.com/johnsyweb/eventuate/commit/bcf99b366deb5347112aef3072d43b2bfabf726f))

## [1.6.1](https://github.com/johnsyweb/eventuate/compare/v1.6.0...v1.6.1) (2025-10-23)


### Bug Fixes

* **ci:** permission to write ([2a1f18d](https://github.com/johnsyweb/eventuate/commit/2a1f18d72e789a71eac42ca68a76ae84ccdb29f7))

# [1.6.0](https://github.com/johnsyweb/eventuate/compare/v1.5.1...v1.6.0) (2025-10-23)


### Bug Fixes

* improve first-time volunteers grammar for better readability ([4059137](https://github.com/johnsyweb/eventuate/commit/405913707223ae8cdad72bfb7cac8a596c968e05))
* shorten manifest description to comply with Chrome Web Store limit ([c9086c1](https://github.com/johnsyweb/eventuate/commit/c9086c12c409b470b5de4e7423eda8fc58b7f755))


### Features

* add Chrome Web Store images ([75e1335](https://github.com/johnsyweb/eventuate/commit/75e13354e66a1a8d64d3264783f971cbe0be5a4d))
* enhance screenshot generation for Chrome Web Store ([65e87a4](https://github.com/johnsyweb/eventuate/commit/65e87a48529a3610bdc8e8493426abc806999706))

## [1.5.1](https://github.com/johnsyweb/eventuate/compare/v1.5.0...v1.5.1) (2025-10-23)


### Bug Fixes

* docker build using pnpm via npm install ([c82685a](https://github.com/johnsyweb/eventuate/commit/c82685a907f1226eb1b173f92b456f7cb35dbabf))

# [1.5.0](https://github.com/johnsyweb/eventuate/compare/v1.4.8...v1.5.0) (2025-10-23)


### Bug Fixes

* add build step before screenshot generation in workflows ([12144dc](https://github.com/johnsyweb/eventuate/commit/12144dc9205bab69e9ec196cf743675b7fd72b07))
* bookmarklet language switching without page reload ([36aeb3f](https://github.com/johnsyweb/eventuate/commit/36aeb3fb1a6b0fd9d7a78a739f57765fcfcd9a6f))
* remove extra space before milestone icons ([e973777](https://github.com/johnsyweb/eventuate/commit/e973777f856d76a8f3ac847c39614a9e5ce8e62e))
* remove unneccesary hyphen ([948765c](https://github.com/johnsyweb/eventuate/commit/948765ce872396ad34dba471ce4244cb97aab32c))
* update Node.js to 24.10.0 for semantic-release compatibility ([521d444](https://github.com/johnsyweb/eventuate/commit/521d4441557817d1357e06a9c957311bef730e1e))


### Features

* add Ruby management with mise ([9a95efa](https://github.com/johnsyweb/eventuate/commit/9a95efa831d8c66bdba743385e2479009aff3c8f))
* add third-party content cleanup to screenshot generation ([d18c4f6](https://github.com/johnsyweb/eventuate/commit/d18c4f6f9ead4aa594348d593ffde8718fb30d7a))
* enhance automated screenshot generation system ([6459757](https://github.com/johnsyweb/eventuate/commit/645975755b975aca177806851a1e54a965b5dd32)), closes [hi#quality](https://github.com/hi/issues/quality)
* enhance Eventuate container responsiveness ([ddd6ef8](https://github.com/johnsyweb/eventuate/commit/ddd6ef8b9624ea835dc4862985721ff72ea76433))
* **i18n:** add internationalisation support with German translations ([5445b88](https://github.com/johnsyweb/eventuate/commit/5445b88bdb9a43276ac07c8c387eb41ac5070de5))
* **i18n:** consolidate English translations to British English as default ([e26a3c3](https://github.com/johnsyweb/eventuate/commit/e26a3c360b01ad3f48c9bfeb33201a3ed3b6556f))
* implement comprehensive SEO and social media optimization ([2756c1b](https://github.com/johnsyweb/eventuate/commit/2756c1bfeff7bd7d41f1510c46439ac62f8a2205))
* improve introduction text to be more inclusive ([2463f7d](https://github.com/johnsyweb/eventuate/commit/2463f7df9489a55277d76071894ef378fa70cd14))
* integrate automated screenshot generation into GitHub Pages workflow ([4a3e0db](https://github.com/johnsyweb/eventuate/commit/4a3e0db1e20ed3bfd07bc5576921e6bf387228b8))
* integrate screenshot generation into release and pages workflows ([d160f95](https://github.com/johnsyweb/eventuate/commit/d160f95693f26d7bd1ca48efbe79994af34e8beb))
* **metadata:** update browser extension metadata for internationalisation ([7c7ec4b](https://github.com/johnsyweb/eventuate/commit/7c7ec4b717334a04c78481e39020473bed6d4e6a))
* new and improved wording ([f282164](https://github.com/johnsyweb/eventuate/commit/f28216406f10217f67e97af5b4136426d679a893))
* **share:** add native share functionality with proper formatting ([3e46254](https://github.com/johnsyweb/eventuate/commit/3e4625431eeec96c265c26d820829439292ec820))
* spell out Volunteer, as it is on the results page ([d21613b](https://github.com/johnsyweb/eventuate/commit/d21613b2b4d60cf7a5e5063f2424fd58203775e4))
* update screenshot generation to use real parkrun page ([feabd50](https://github.com/johnsyweb/eventuate/commit/feabd5040dc1009638f9f6f9d42aaf3928b30249))
* use event details from ResultsPageExtractor for share title ([b4403c7](https://github.com/johnsyweb/eventuate/commit/b4403c7e0e6fb99c154355482ed2998ed455f4fe))

## [1.4.8](https://github.com/johnsyweb/eventuate/compare/v1.4.7...v1.4.8) (2025-07-15)


### Bug Fixes

* remove hashtag that was more broadly used by entities other than parkrun ([aac2255](https://github.com/johnsyweb/eventuate/commit/aac225524522dc017aef89497d750ef7ef412d56))

## [1.4.7](https://github.com/johnsyweb/eventuate/compare/v1.4.6...v1.4.7) (2025-07-06)


### Bug Fixes

* **volunteers:** let's not deify the volunteers and ensure we use absolute uris ([f8b2ec2](https://github.com/johnsyweb/eventuate/commit/f8b2ec219f5817b5c7067e6f3f7326ef6ccd47cb))

## [1.4.6](https://github.com/johnsyweb/eventuate/compare/v1.4.5...v1.4.6) (2025-07-05)


### Bug Fixes

* **urlfunctions:** prefer dependency injection over mocking ([0706d1a](https://github.com/johnsyweb/eventuate/commit/0706d1acf897cad3b49cc327f8c5d7786ccb80dc))
* **userscript:** compatibility with github.com/quoid/userscripts ([3c48b9f](https://github.com/johnsyweb/eventuate/commit/3c48b9f754c5f934052bd41787eee652748f4b3d))

## [1.4.5](https://github.com/johnsyweb/eventuate/compare/v1.4.4...v1.4.5) (2025-06-09)


### Bug Fixes

* cwe-275 ([dbecdf9](https://github.com/johnsyweb/eventuate/commit/dbecdf98853adb0fb43466eb8a15230b2ec58890))
* pin to sha ([7c98d36](https://github.com/johnsyweb/eventuate/commit/7c98d361f934f64d692fdeee95246edbb2e04e21))

## [1.4.4](https://github.com/johnsyweb/eventuate/compare/v1.4.3...v1.4.4) (2025-05-16)


### Bug Fixes

* improve localStorage caching in VolunteerWithCount ([0daec01](https://github.com/johnsyweb/eventuate/commit/0daec01b24335e4a2b391ca7e509af4cf2ffcf06))

## [1.4.3](https://github.com/johnsyweb/eventuate/compare/v1.4.2...v1.4.3) (2025-05-15)


### Bug Fixes

* **futureroster:** correct url ([f8b748e](https://github.com/johnsyweb/eventuate/commit/f8b748e18657634a97c94504567070eacd5e113d))

## [1.4.2](https://github.com/johnsyweb/eventuate/compare/v1.4.1...v1.4.2) (2025-04-26)


### Bug Fixes

* **pages:** upload correct dir ([cda1bc3](https://github.com/johnsyweb/eventuate/commit/cda1bc39b4f6c6ab3f34ce19fec09bfad04ff6df))

## [1.4.1](https://github.com/johnsyweb/eventuate/compare/v1.4.0...v1.4.1) (2025-04-26)


### Bug Fixes

* **firefox:** android take two ([4559baa](https://github.com/johnsyweb/eventuate/commit/4559baa67e164be62ea4198d4659058c6bfd4cc1))

# [1.4.0](https://github.com/johnsyweb/eventuate/compare/v1.3.0...v1.4.0) (2025-04-26)


### Features

* **firefox:** android compatibility ([083bdd4](https://github.com/johnsyweb/eventuate/commit/083bdd429f85c9caf6a61ab4d70c7b050d35fc4a))

# [1.3.0](https://github.com/johnsyweb/eventuate/compare/v1.2.2...v1.3.0) (2025-04-26)


### Features

* **plurals:** localise numeric strings ([cf80d9c](https://github.com/johnsyweb/eventuate/commit/cf80d9cdf5913fb2a9ba5ed11d8bde69f3277702))
* **report:** include links to results and roster pages ([416bb7a](https://github.com/johnsyweb/eventuate/commit/416bb7a543ad27b5924a6a1171c0ef7e3984568d))
* **report:** new introduction and closing sections ([362f325](https://github.com/johnsyweb/eventuate/commit/362f3258ace47adafd3cfa415b663f6bf072ef8b))

## [1.2.2](https://github.com/johnsyweb/eventuate/compare/v1.2.1...v1.2.2) (2025-03-31)


### Bug Fixes

* **css:** display warning signs again ([eff03b0](https://github.com/johnsyweb/eventuate/commit/eff03b0ec948a5b7d371f737dbe2fdec9db476e7))
* **facts:** handle where parkrun has successfully localised numeric values ([0103250](https://github.com/johnsyweb/eventuate/commit/0103250fe0ce763a5452f1592ae5df485d400313))

## [1.2.1](https://github.com/johnsyweb/eventuate/compare/v1.2.0...v1.2.1) (2025-02-27)


### Bug Fixes

* **addon:** use html entities over Unicode characters for portibility ([51d1429](https://github.com/johnsyweb/eventuate/commit/51d1429a59f5ba9ec8bd8abef2d56c24de04e286))
* **bookmarklet:** refined generation of bookmarklet ([4c98dbe](https://github.com/johnsyweb/eventuate/commit/4c98dbe60e14ace14aa5685d44f6403ed0233741))
* **style:** use escape sequences over Unicode for portability ([d422553](https://github.com/johnsyweb/eventuate/commit/d422553f65e4a037887084c7f267233da1ce7ae1))
* **userscript:** refined the generation of the userscript ([0b7ad48](https://github.com/johnsyweb/eventuate/commit/0b7ad480b099afddc0d9e9b6893bda27f1f60a2a))

# [1.2.0](https://github.com/johnsyweb/eventuate/compare/v1.1.1...v1.2.0) (2025-02-26)


### Bug Fixes

* **build:** pnpm version ([b2a7681](https://github.com/johnsyweb/eventuate/commit/b2a7681b26e2746d03daa4e5b0635385c63a5f09))
* **build:** pnpm version ([696ab63](https://github.com/johnsyweb/eventuate/commit/696ab6305a79050e6edf9e21b5130fac4de0fb30))
* **milestones:** prefer HTML entities over Unicode characters for portability ([63ef828](https://github.com/johnsyweb/eventuate/commit/63ef8289f37504f5fbf8b6e248b0ebace39d98e3))
* **website:** fix website ([fcf2890](https://github.com/johnsyweb/eventuate/commit/fcf289000aa6ba036dc5727bd3510c3910a0590f))


### Features

* **website:** build website with jekyll for great good ([2ea590a](https://github.com/johnsyweb/eventuate/commit/2ea590ac54db46b7eedcdccb557bf8b0ef013ea1))


### Reverts

* bring back the index page! ([4b0f8f8](https://github.com/johnsyweb/eventuate/commit/4b0f8f810b93ee1cffcba574e49e539d00dd2dcc))

## [1.1.1](https://github.com/johnsyweb/eventuate/compare/v1.1.0...v1.1.1) (2025-02-19)


### Bug Fixes

* **release:** testing ([941f4f2](https://github.com/johnsyweb/eventuate/commit/941f4f29e465f3cb82d29e9bef288473b2b084b8))

# [1.1.0](https://github.com/johnsyweb/eventuate/compare/v1.0.3...v1.1.0) (2025-02-19)


### Bug Fixes

* **ci:** fix script name ([cbe881e](https://github.com/johnsyweb/eventuate/commit/cbe881e603d5b5c5a0d69ee3c16b19f5af49d033))


### Features

* **website:** publish bookmarklet on website ([5475f19](https://github.com/johnsyweb/eventuate/commit/5475f1922676f133fd4b8c3222605b37c45ab214))

## [1.0.3](https://github.com/johnsyweb/eventuate/compare/v1.0.2...v1.0.3) (2025-02-18)


### Bug Fixes

* **release:** fix build artefacts ([5a87a10](https://github.com/johnsyweb/eventuate/commit/5a87a10918a038a915829fc75124467f6c3a7d2b))

## [1.0.2](https://github.com/johnsyweb/eventuate/compare/v1.0.1...v1.0.2) (2025-02-18)


### Bug Fixes

* **release:** ensure CI passes before releasing ([480e288](https://github.com/johnsyweb/eventuate/commit/480e2885f1ef609f4c78b77963f606fb6bbaef41))

## [1.0.1](https://github.com/johnsyweb/eventuate/compare/v1.0.0...v1.0.1) (2025-02-16)


### Bug Fixes

* **bookmarklet:** encode bookmarklet ([1ee1024](https://github.com/johnsyweb/eventuate/commit/1ee1024cdcc337193532ff5dc8ed9c1efe0d1e33))
* **bookmarklet:** ensure bookmarklet works in Safari ([b8e3645](https://github.com/johnsyweb/eventuate/commit/b8e3645416ebcfbe8ff8134e61a5fda7f1984c63))

# 1.0.0 (2025-02-16)


### Features

* **build:** emit Tampermonkey script ([8867ba0](https://github.com/johnsyweb/eventuate/commit/8867ba0162de423921cf29cb1fa118bd7aae585e))
* **build:** wIP: emit a bookmarklet version ([1b802c0](https://github.com/johnsyweb/eventuate/commit/1b802c023aa027a17a2b8081db8213b91dc384c3))

## <small>0.0.7 (2024-06-11)</small>

* 0.0.4 ([091a90e](https://github.com/johnsyweb/eventuate/commit/091a90e))
* Assets for Edge ([d6d8ad3](https://github.com/johnsyweb/eventuate/commit/d6d8ad3))
* Building ([be2b15e](https://github.com/johnsyweb/eventuate/commit/be2b15e))
* Cleanup ([21f29e8](https://github.com/johnsyweb/eventuate/commit/21f29e8))
* Docker ([2c112f4](https://github.com/johnsyweb/eventuate/commit/2c112f4))
* Extract ResultsPageExtractor ([49d2dc1](https://github.com/johnsyweb/eventuate/commit/49d2dc1))
* Finishers is now a class ([d1feb04](https://github.com/johnsyweb/eventuate/commit/d1feb04))
* Iconography ([5ebb16b](https://github.com/johnsyweb/eventuate/commit/5ebb16b))
* Ignore artefacts ([8481c9d](https://github.com/johnsyweb/eventuate/commit/8481c9d))
* Initial version ([d02fe0d](https://github.com/johnsyweb/eventuate/commit/d02fe0d))
* Initial words ([7652dc5](https://github.com/johnsyweb/eventuate/commit/7652dc5))
* Make building easier ([6b00935](https://github.com/johnsyweb/eventuate/commit/6b00935))
* Make it easier to contribute ([e0d4f29](https://github.com/johnsyweb/eventuate/commit/e0d4f29))
* Milestone attempt ([be93432](https://github.com/johnsyweb/eventuate/commit/be93432))
* Only delete what is there ([5571a9a](https://github.com/johnsyweb/eventuate/commit/5571a9a))
* Prepare for Firefox submission ([9deb940](https://github.com/johnsyweb/eventuate/commit/9deb940))
* Publish Firefox ([4d4414e](https://github.com/johnsyweb/eventuate/commit/4d4414e))
* Ready for Chromium Browsers ([b5e058d](https://github.com/johnsyweb/eventuate/commit/b5e058d))
* Rearrange ([a24c169](https://github.com/johnsyweb/eventuate/commit/a24c169))
* Simplify milestones with tests ([5e28a85](https://github.com/johnsyweb/eventuate/commit/5e28a85))
* Simplify pluralize with tests ([d10c6b5](https://github.com/johnsyweb/eventuate/commit/d10c6b5))
* Start the move to TS ([9d3bdd4](https://github.com/johnsyweb/eventuate/commit/9d3bdd4))
* Test against Bushy ([5a58547](https://github.com/johnsyweb/eventuate/commit/5a58547))
* Tidy ([45ce206](https://github.com/johnsyweb/eventuate/commit/45ce206))
* TS Compiles and a Test Runs ([ab7b9b8](https://github.com/johnsyweb/eventuate/commit/ab7b9b8))
* Use Crackle to bundle appropriately ([09f1e2f](https://github.com/johnsyweb/eventuate/commit/09f1e2f))
* Works on Firefox ([13deb79](https://github.com/johnsyweb/eventuate/commit/13deb79))
* yarn run eslint --fix eventuate.js ([14a5437](https://github.com/johnsyweb/eventuate/commit/14a5437))
* yarn run eslint --fix eventuate.js ([fd6ab01](https://github.com/johnsyweb/eventuate/commit/fd6ab01))
* zip all the things for 0.0.7 ([fdc35e7](https://github.com/johnsyweb/eventuate/commit/fdc35e7))
