# Contributing Guide

Thanks for your interest in the **TTS Multi-Voice Audio Generator**! This guide explains how to get started with development, report issues, and open pull requests (PRs).

Before contributing, please read the [Code of Conduct](CODE_OF_CONDUCT.md).

## Table of Contents

- [Before You Start](#before-you-start)
- [Setting Up the Development Environment](#setting-up-the-development-environment)
- [Common Scripts](#common-scripts)
- [Coding Standards](#coding-standards)
- [Pre-Submission Checklist](#pre-submission-checklist)
- [Testing](#testing)
- [Internationalization (i18n)](#internationalization-i18n)
- [Docs & Upgrade Notes](#docs--upgrade-notes)
- [Submission Workflow](#submission-workflow)
- [Reporting Issues & Suggesting Features](#reporting-issues--suggesting-features)
- [License](#license)

## Before You Start

- **Node.js**: CI uses Node 20. We recommend Node 20 or a newer LTS locally.
- **Package manager**: This project uses **npm** (the repo ships `package-lock.json`; CI installs with `npm ci`). Please do not add pnpm / yarn lockfiles.
- **Git**: The default branch is `main`.
- **Hosting**: The primary repository is on [GitHub](https://github.com/pollybird/tts_multivoice_audio_generator), mirrored to GitCode.

## Setting Up the Development Environment

```bash
# 1. Fork the repo, then clone your fork
git clone https://github.com/<your-username>/tts_multivoice_audio_generator.git
cd tts_multivoice_audio_generator

# 2. Install dependencies (triggers postinstall: patch-package + electron-builder install-app-deps)
npm ci

# 3. Start dev mode (electron-vite dev, hot reloads main/renderer)
npm run dev
```

> The offline engine (Piper) and cloud-speech runtime binaries are only downloaded at **package-build time** by the `prebuild:*` hooks. Normal development/debugging of the online Edge TTS does not require them. To verify packaged artifacts locally, see [Common Scripts](#common-scripts) below.

For the full directory layout, see [MANUAL.md §15 Project Structure](MANUAL.md).

## Common Scripts

| Command                                                         | Purpose                                                                                     |
| --------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| `npm run dev`                                                   | Start dev mode (electron-vite dev), hot reloads main/renderer                               |
| `npm run start`                                                 | Preview the built output (electron-vite preview)                                            |
| `npm run build`                                                 | Type check + build (electron-vite build; output in `out/`)                                  |
| `npm run typecheck`                                             | Type-check main + renderer (`tsc` + `vue-tsc`)                                              |
| `npm run lint`                                                  | Run ESLint (see `eslint.config.mjs`; ignores `scripts/**`)                                  |
| `npm run format`                                                | Format the whole repo with Prettier (`prettier --write .`)                                  |
| `npm run test`                                                  | Run unit tests (vitest, `tests/**/*.test.ts`)                                               |
| `npm run test:e2e`                                              | Build, then run E2E tests (Playwright + Electron, `e2e/`)                                   |
| `npm run prepare:ffmpeg`                                        | Download cross-platform ffmpeg binaries into `resources/` (auto-run before packaging)       |
| `npm run prepare:piper`                                         | Download cross-platform Piper engine binaries into `resources/` (auto-run before packaging) |
| `npm run sync:piper`                                            | Sync the Piper model catalog from the official source (`--dry-run` / `--check` optional)    |
| `npm run build:linux` / `build:win` / `build:mac` / `build:all` | Produce installers for each platform (`build:mac` produces DMG only, on macOS)              |
| `npm run release:gitcode`                                       | Mirror release assets to GitCode (requires `GITCODE_TOKEN`)                                 |

## Coding Standards

- **Formatting**: Use Prettier (see `.prettierrc.yaml`: single quotes, no semicolons, print width 100, no trailing commas). Run `npm run format` before committing.
- **Lint**: Uses the ESLint flat config (`eslint.config.mjs`) based on `@electron-toolkit/eslint-config-ts` + `eslint-plugin-vue`. Run `npm run lint` and keep it warning-free before committing.
- **Type checking**: Run `npm run typecheck` before committing; `<script>` blocks in `.vue` files must use `lang="ts"`.
- **Language**: Use English for source comments and identifiers. User-facing UI text goes through i18n (see below) — do not hardcode Chinese or English strings.
- **Dependencies**: Evaluate necessity before adding any. Runtime deps go in `dependencies`; dev/build-only deps go in `devDependencies`.

## Pre-Submission Checklist

Before opening a PR, verify locally that:

- [ ] `npm run typecheck` passes
- [ ] `npm run lint` passes
- [ ] `npm run test` passes
- [ ] `npm run build` succeeds
- [ ] For UI changes, you manually verified the appearance and interactions
- [ ] For any user-visible change, you synchronized the docs and [UPGRADE.md](UPGRADE.md)
- [ ] For any new UI string, you synchronized all 9 locale files

These are also the checklist items in the [PR template](.github/PULL_REQUEST_TEMPLATE.md).

## Testing

The project maintains high test coverage; new logic should come with tests:

- **Unit tests**: live in `tests/`, using vitest (Node environment, pure logic only; see `vitest.config.mts`). Run with `npm run test`.
  - Good candidates: `textParser`, `roleIds`, `applyTone`, `audioProcessor`, `subtitles`, the TTS providers, `updateFeed`, `updatePrompt`, and other pure functions with no DOM / no Electron dependency.
- **E2E tests**: live in `e2e/`, using Playwright's `_electron` driver to load the built output (`out/`) — no browser download required. Run with `npm run test:e2e`.
  - Good candidates: the agreement gate, language menu switching, editor marker insertion, offline-strategy switching, and other end-to-end interactions.
  - In CI, E2E runs under `xvfb-run`; on a headless local Linux box you can do the same: `xvfb-run --auto-servernum npm run test:e2e`.

## Internationalization (i18n)

UI text is provided via locale packs in `src/shared/i18n/locales/`, covering **9 languages**:

`ar-SA` `de-DE` `en-US` `es-ES` `fr-FR` `ja-JP` `ru-RU` `zh-CN` `zh-TW`

- When adding or changing any user-visible string, **you must update all 9 locale packs** and keep the keys consistent.
- `en-US` and `zh-CN` are the base locale packs and must always be complete; other locales may fall back to English temporarily if a translation is not yet available.
- New keys should be placed in the appropriate namespace (e.g. `menu`, `roles`, `cloudProviders`, `tone`), and the type definitions in `src/shared/i18n/types.ts` must be kept in sync.

## Docs & Upgrade Notes

Documentation in this repo comes in **both English and Chinese** — keep the two in sync when editing:

| English      | Chinese         | Purpose               |
| ------------ | --------------- | --------------------- |
| `README.md`  | `README_CN.md`  | Project landing page  |
| `MANUAL.md`  | `MANUAL_CN.md`  | User manual           |
| `UPGRADE.md` | `UPGRADE_CN.md` | Release/upgrade notes |

- Any **user-visible change** to features, UI, config, or behavior should be recorded in `UPGRADE.md` / `UPGRADE_CN.md` under the relevant version.
- For UI/workflow changes, update `MANUAL`; for project-overview changes, update `README`.

## Submission Workflow

1. **Fork** the repository to your account and clone it locally.
2. **Create a branch** (suggested names: `feature/xxx`, `fix/xxx`, `docs/xxx`):
   ```bash
   git checkout -b feature/my-change
   ```
3. **Commit** your changes with clear, descriptive messages (the Conventional Commits style is recommended, e.g. `feat:`, `fix:`, `docs:`, `refactor:`, `test:`).
4. **Push** to your fork:
   ```bash
   git push origin feature/my-change
   ```
5. Open a **PR** against `main` on GitHub / GitCode and fill in the [PR template](.github/PULL_REQUEST_TEMPLATE.md) (type of change, summary, related issue, checklist).

CI automatically runs **typecheck → lint → unit tests → e2e** on every PR; all must pass before merge.

## Reporting Issues & Suggesting Features

- To report a bug or suggest a feature, open an issue using the matching template:
  - [`bug_report.md`](.github/ISSUE_TEMPLATE/bug_report.md) — report a defect
  - [`feature_request.md`](.github/ISSUE_TEMPLATE/feature_request.md) — propose a feature
- When reporting a bug, include the version, operating system, reproduction steps, expected vs. actual behavior, and any error logs. For environment details, use **Help → Diagnostics** in the app to copy the info in one click.

## License

This project is open-sourced under the **AGPL-3.0** license (see `LICENSE`). By contributing, you agree to license your contribution under the same terms.
