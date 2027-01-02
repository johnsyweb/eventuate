# Eventuate

Extracts information from parkrun event result pages for inclusion in reports.

[![CI][ci-badge]][ci] [![Mozilla Add-ons][mozilla-badge]][mozilla]
[![Chrome Web Store][chrome-badge]][chrome] [![Edge Add-ons][edge-badge]][edge]
[![License: MIT][license-badge]][license]

It is not a run report generator, but it helps you write a weekly parkrun event
report — milestones, first-timers, personal bests, volunteers, and community
facts — as soon as the results page loads.

I wrote it while volunteering as a Run Director at [Brimbank parkrun][brimbank],
to celebrate our community on the [Facebook page][facebook], and shared it so
other events can use it too. Install it as a browser extension, or use the
[userscript][userscript] or [bookmarklet][bookmarklet] (including on Safari /
iOS).

## Getting started

1. Install Eventuate from [Firefox Add-ons][mozilla], the [Chrome Web
   Store][chrome], or [Edge Add-ons][edge] (Safari and iOS: use the
   [userscript][userscript] or [bookmarklet][bookmarklet] instead).
2. Open a parkrun **latest results** page, for example
   <https://www.parkrun.com.au/timboon/results/latestresults/>.
3. Read the Eventuate summary inserted above the results table — ready to paste
   into your event report. Drafts use given names only, keeping reports simple.

![Eventuate output on a Brimbank parkrun results page, showing summary
statistics and celebration text above the results table.][eventuate-results-summary-image]

Eventuate detects your browser language (English and German today) and lets you
switch with the flag buttons on the output. Preference is remembered across
sessions.

## Help

- Project site and install options: <https://www.johnsy.com/eventuate/>
- Bugs and questions: [GitHub Issues][github-issues]

## Maintainers

Maintained by [Pete Johns][pete] ([@johnsyweb][github]).

## Development status

Maintained. Started as a personal afternoon project for Brimbank parkrun, then
grown with TypeScript, tests, and automated releases. Current version is in
[`package.json`](package.json); history is in [`CHANGELOG.md`](CHANGELOG.md).

## Local development

This project uses [mise](https://mise.jdx.dev/) for tools and tasks, and
[aube](https://aube.jdx.dev/) for Node dependencies (paranoid mode).

```sh
curl https://mise.run | sh   # if you do not already have mise
mise install                 # tools from mise.toml
mise trust                   # first time only
mise run setup               # install dependencies
mise run test                # lint + unit tests
mise tasks                   # list available tasks
```

Git hooks are managed by [hk](https://hk.jdx.dev/) and installed with
`mise install`. Bypass for one command with `HK=0 git commit`.

Useful tasks:

| Task                  | Description                                                    |
| --------------------- | -------------------------------------------------------------- |
| `mise run build`      | Extension, userscript, and bookmarklet                         |
| `mise run watch`      | Rebuild bundles while developing                               |
| `mise run server`     | Run the extension in Firefox                                   |
| `mise run package`    | Package Firefox and Chromium zips                              |
| `mise run docs:serve` | Jekyll docs at `localhost:4000/eventuate/`                     |
| `mise run todos`      | Fail on overdue age-out markers (needs Docker)                 |
| `mise run cibuild`    | Full CI checks locally (lint, tests, build, audit, Lighthouse) |

`mise run build` writes artefacts that are not checked into git:

- Userscript: `docs/eventuate.user.js`
- Bookmarklet: `docs/bookmarklet/index.md`

CI publishes those on GitHub Pages and GitHub Releases.

Tool versions live only in [`mise.toml`](mise.toml). Dependency security
overrides and build-script approvals live in
[`aube-workspace.yaml`](aube-workspace.yaml).

Load a temporary add-on from source: open
`about:debugging#/runtime/this-firefox` in Firefox, choose **Load Temporary
Add-on…**, and select `manifest.json` from this repo.

## Contributing

Bug reports and pull requests are welcome on [GitHub][github]. See
[`CONTRIBUTING.md`](CONTRIBUTING.md) for semantic commit conventions. To add a
language, copy `src/translations/en.ts`, translate it, register it in
`src/translations/index.ts`, and open a PR (use Australian English spelling in
English strings).

## Code of conduct

Everyone interacting in this project is expected to follow the
[code of conduct](CODE_OF_CONDUCT.md).

## Releasing

Releases are automated with [semantic-release][semantic-release] on pushes to
`main`. The pipeline analyses commits, updates `CHANGELOG.md`, creates a GitHub
release, attaches Firefox and Chromium zips plus the userscript and bookmarklet
page, then publishes to [AMO][amo], the [Chrome Web Store][chrome], and [Edge
Add-ons][edge] in parallel (one store failing does not block the others). Store
listing screenshots stay manual.

`main` requires green `renovate-verify` and `build` checks
([johnsyweb/github-infra](https://github.com/johnsyweb/github-infra) ruleset).
`GITHUB_TOKEN` cannot bypass that ruleset on this user-owned account, so the
release job pushes changelog commits over SSH with the write deploy key titled
`semantic-release` (Actions secret `RELEASE_DEPLOY_KEY`). The `release`
`repositoryUrl` in `package.json` is the SSH URL because semantic-release would
otherwise push to the HTTPS `repository` URL with `GITHUB_TOKEN`. Keep only that
write key — every write deploy key inherits the bypass.

Required jobs must never be skipped on Renovate pull requests: GitHub treats a
skipped check as passing, so auto-merge would fire before the real result
arrives.

To re-publish the latest (or a chosen) GitHub Release to any store: **Actions →
Publish stores → Run workflow**, pick `amo` / `chrome` / `edge` / `all`, and
optionally a version tag.

Chrome Web Store credentials (service account JSON + publisher ID):

```sh
./script/setup-chrome-webstore-auth.sh
```

Edge Add-ons credentials (Partner Center product GUID + Publish API key):

```sh
./script/setup-edge-addons-auth.sh
```

Edge API keys expire after about 72 days (Microsoft offers no programmatic
renewal). The wizard records the expiry date; a weekly workflow opens a GitHub
issue when rotation is due — re-run the wizard to roll the key.

Dry-run locally:

```sh
GITHUB_TOKEN=your-token mise run release:dry-run
```

Version bumps follow conventional commits: `fix:` → patch, `feat:` → minor,
`BREAKING CHANGE:` → major.

## Security

See [`.github/SECURITY.md`](.github/SECURITY.md) for how to report
vulnerabilities. Package management uses [aube](https://aube.en.dev/) with
paranoid settings in [`aube-workspace.yaml`](aube-workspace.yaml). Automated
updates use [Renovate](https://docs.renovatebot.com/) via
[johnsyweb/renovate-config](https://github.com/johnsyweb/renovate-config);
membership is managed in
[johnsyweb/github-infra](https://github.com/johnsyweb/github-infra). See
[ADR 0002](docs/adr/0002-renovate-for-dependency-updates.md). For a local
within-range bump: `mise run update-deps`. Renovate PRs are verified by
`aube-lock` (`./script/cibuild`); human PRs use the parallel CI/CD jobs.
`mise run cibuild` includes `./script/audit`.

## License

Available under the [MIT License](LICENSE.txt).

<!-- Badges and links -->

[ci-badge]:
  https://github.com/johnsyweb/eventuate/actions/workflows/ci-cd.yml/badge.svg
[ci]: https://github.com/johnsyweb/eventuate/actions/workflows/ci-cd.yml
[mozilla-badge]: https://img.shields.io/amo/v/eventuate?logo=mozilla
[mozilla]: https://addons.mozilla.org/firefox/addon/eventuate/
[amo]: https://addons.mozilla.org/firefox/addon/eventuate/
[chrome-badge]:
  https://img.shields.io/chrome-web-store/v/dgkpaaeifngfeelldljpdlnmacdpceba?logo=chromewebstore
[chrome]:
  https://chromewebstore.google.com/detail/eventuate/dgkpaaeifngfeelldljpdlnmacdpceba
[edge-badge]:
  https://img.shields.io/badge/Edge%20Add--ons-Eventuate-0078D4?logo=microsoftedge&logoColor=white
[edge]:
  https://microsoftedge.microsoft.com/addons/detail/eventuate/blnflnokjepbaajpnieppldmahcbckcc
[license-badge]: https://img.shields.io/github/license/johnsyweb/eventuate
[license]: LICENSE.txt
[github]: https://github.com/johnsyweb/eventuate/
[github-issues]: https://github.com/johnsyweb/eventuate/issues
[pete]: https://www.johnsy.com/
[brimbank]: https://www.parkrun.com.au/brimbank/
[facebook]: https://www.facebook.com/brimbankparkrun
[userscript]: https://www.johnsy.com/eventuate/eventuate.user.js
[bookmarklet]: https://www.johnsy.com/eventuate/bookmarklet/
[semantic-release]: https://github.com/semantic-release/semantic-release
[eventuate-results-summary-image]: ./docs/images/eventuate-results-summary.png

## Dependency audit

Dependencies are audited on every pull request and push to `main`, and weekly by
the [`aube-audit`](.github/workflows/aube-audit.yml) workflow.

When a security fix is too new for `minimumReleaseAge`, add that release to
`minimumReleaseAgeExclude` in [`aube-workspace.yaml`](aube-workspace.yaml) and
mark the line with an `AGE-OUT` comment. Mark a temporary Renovate hold or gem
pin the same way. [glyptodont][glyptodont] fails CI and `mise run cibuild` once
a marker is more than seven days old, so the exclusion, hold, or pin is removed
after it has aged out. Run the check with `mise run todos`, which needs
[Docker](https://docs.docker.com/get-docker/) and the full git history. The
marker is `AGE-OUT` rather than `TODO` because the vendored gems in
`docs/vendor` contain many `TODO` comments.

[glyptodont]: https://github.com/johnsyweb/glyptodont
