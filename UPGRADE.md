# Upgrade Log

> **Renamed (Dec 2026):** this project was renamed from **Edge-TTS Multi-Voice Audio Generator** to **TTS Multi-Voice Audio Generator**, and the repository from `edge_tts_roles_electron` to `tts_multivoice_audio_generator`. Only the project / UI display names and the repository slug changed; the default engine is still Microsoft Edge TTS and internal identifiers (`edge-tts-roles`) are unchanged. Entries below retain their original historical wording.

## v2.0.11

### Improvements

- **Azure degradation chain extended to Edge** — when Azure Speech is the active online engine and a segment fails after its 3 retries (`CLOUD_MAX_ATTEMPTS`), synthesis now tries **Edge** (the same Microsoft neural voices, still online) before falling back to a downloaded **Piper** model under the **Online first** strategy. Previously an Azure failure dropped straight from a natural online voice to the mechanical offline voice. The Edge fallback reuses Edge's normal retry budget (`DEFAULT_MAX_ATTEMPTS`, 15) and its existing disk cache, and the tone is re-folded via `applyTone` because Edge does not support Azure's native `<mstts:express-as>`. This chain is Azure-only: Azure and Edge share the same neural voice catalog, so a voice short name (e.g. `zh-CN-XiaoxiaoNeural`) resolves on both, while Google / iFlytek / Volcengine voices have no equivalent in Edge and would otherwise swap to an unrelated speaker — so those providers keep failing fast. A new `tts.edgeFallback` progress message (localized in all 9 packs) is shown when the Azure → Edge step triggers. Both `generate` and `preview` share the same pipeline, so the chain applies to both.

### Fixes

- **Pause marker range clamping** — millisecond pause markers `[n]` are clamped to `[10, 10000]` ms at parse time in `parseText` (`src/shared/textParser.ts`), matching the editor toolbar's pause input `min` / `max`. The text-paste path bypasses the UI validation, so a pasted `[9999999999]` previously made `createSilence` (`src/main/audioProcessor/pcmOps.ts`) allocate a `Float32Array` of ~2.4 × 10¹¹ samples and crash the process with an OOM. `MIN_PAUSE_MS` / `MAX_PAUSE_MS` are exported from `textParser.ts` as the single source of truth, and `createSilence` clamps defensively again as a second layer so no caller can trigger the crash.

### Engineering

- **Testing** — `tests/textParser.test.ts` gains 4 pause-clamp cases (oversized value, 20-digit overflow, undersized value, boundary values 10 / 10000); full suite: **246 cases passing** (19 files), no new `typecheck` / `lint` errors.

## v2.0.10

### New Features

- **Role cap raised to 15 (A–O)** — speaking roles expanded from a fixed 4 (A–D) up to 15 (A–O), with A–D still enabled by default. The `RoleId` type and role constants now cover A–O; `textParser` parses A–O role markers and the editor highlight regex covers A–O too.
- **Add / remove roles dynamically** — the right-side Voice Settings panel switches to a grid layout with Add Role / Remove Role buttons; adding is disabled with a hint once the cap of 15 is reached. The editor toolbar gains a More Roles dropdown for quickly inserting E–O markers.
- **Role config persisted across restarts** — the enabled role set (`activeRoleIds`) and each role's voice / rate / volume / pitch (`roleSettings`) are saved to the config file and restored automatically on restart.
- **Configs auto-expand on load** — loading a config file that contains extra roles (E–O) makes `normalizeRoleSettings` return their `activeIds`, so the role list expands to them automatically instead of requiring manual adds.
- **Azure Speech replaces the default online engine (v2.0.10)** — under **Settings → Cloud Speech Services**, an Azure section (at the top of the dialog) lets you enable Azure Speech, pick a region (31 global + 3 China/21Vianet: `chinaeast2` / `chinanorth2` / `chinanorth3`), optionally enter a custom endpoint, and paste a subscription key (password field with show/hide). A one-click **Test connection** fetches `voices/list` and micro-synthesizes `你好`. Once enabled with a valid key + region/endpoint (`isAzureEnabled()`), the default online provider switches from Edge to Azure and the role voice list switches to Azure's live `voices/list` (which carries each voice's `StyleList`); when not configured, behavior is unchanged (Edge default), and a failed Azure voice-list fetch falls back to the Edge list.
- **Azure China (21Vianet) sovereign cloud** — any region id starting with `china` resolves to the `*.tts.speech.azure.cn` domain (`resolveAzureEndpoint`); the auth header (`Ocp-Apim-Subscription-Key`) and REST paths are identical to the global cloud, and a custom endpoint always takes precedence. The key is region-bound.
- **Native tone rendering on Azure** — the six tone tags map 1:1 to Azure SSML `<mstts:express-as style>` (`cheerful` / `sad` / `angry` / `gentle` / `excited` / `calm`) only when the selected voice's `StyleList` supports that style; otherwise they fall back to the existing rate/volume/pitch offset (`applyTone`), so a voice that cannot express a tone still reads it with a non-neutral delivery. The logic lives in an Electron-free pure module (`src/shared/toneRender.ts`) reusable by other providers later.

### Engineering

- **i18n** — all 9 language packs (en-US / zh-CN / zh-TW / ja-JP / fr-FR / de-DE / es-ES / ru-RU / ar-SA) gain the new `roles.*` keys, and the Help dialog body plus the editor `header` / `placeholder` prompts are updated to describe the 15-role capability.
- **Azure integration details** — only the subscription key is encrypted at rest via Electron `safeStorage` (OS keychain), the same mechanism as the v2.0.9 cloud-provider credentials; the enable flag / region / endpoint stay plaintext. Azure synthesis retries up to 3 times (`CLOUD_MAX_ATTEMPTS`, same cap as the paid cloud APIs), uses a separate `azure` cache-key dimension so its segments are isolated from the Edge cache, and appends a tone dimension to the cache key only when a tone is present — so existing Edge / Piper cache keys are unchanged (no cache invalidation). On failure it falls back to a downloaded Piper model under the **Online first** strategy; in **Offline only** mode Azure voices are hidden (the dropdowns switch to Piper models) and text never leaves the machine. A `scripts/smoke-azure.mjs` smoke script skips cleanly (exit 0) when `AZURE_SUBSCRIPTION_KEY` is unset and never echoes the key.
- **Testing** — new `tests/roleIds.test.ts`, `tests/toneRender.test.ts` (17 cases) and `tests/azureProvider.test.ts` (12 cases, incl. Azure China endpoint resolution); `tests/textParser.test.ts` gains A–O marker parsing cases. Full suite: **243 cases passing** (19 files), with no new `typecheck` or `lint` errors.

## v2.0.9

### Security

- **Cloud provider credentials encrypted at rest** — the three cloud providers' credentials (Google API key, iFlytek App ID/API key/API secret, Volcengine App ID/API key) are now encrypted with Electron's `safeStorage` (OS keychain) before being written to the electron-store config file, instead of plaintext. The encryption is transparent at the settings layer (`getSetting`/`setSetting` for `cloudProviders`), so the UI dialog and cloud providers see plaintext in memory; `enabled` flags stay as plaintext booleans. When `safeStorage` is unavailable (no system keyring, app not ready, or test environment) it transparently falls back to plaintext; decryption failures are treated as legacy plaintext data for seamless migration. Empty strings are not encrypted.

### Engineering

- **Removed stray `build` dependency** — the unused `build@^0.1.4` npm package ("An ant-like build program for node") was lingering in `dependencies` and was easily confused with the `build/` directory (code-signing certificates). It is not imported anywhere in the source, so it has been removed from `package.json` and `package-lock.json`.
- **macOS artifacts switched from zip to dmg** — the macOS build target now produces `.dmg` disk images (with `/Applications` drag-and-drop) instead of portable `.zip`. Since DMG creation requires macOS-only tooling (`hdiutil`/`sips`/PyObjC), the release workflow has been split: `build-linux-win` runs on `ubuntu-latest` (Linux + Windows via wine, signature verification), and `build-mac` runs on `macos-latest` and depends on the Linux job — it downloads the already-published Linux/Windows assets from the GitHub Release, uploads the macOS dmg to the same release, then mirrors all assets to GitCode and prints the Gitee reminder. `electron-builder.yml` sets `dmg.backgroundColor` to avoid the default background image (which would invoke `sips`). The `build:mac` npm script now builds `mac dmg` only; `build:mac:zip` has been removed and `build:all` routes through `build:mac`. `scripts/publish-gitcode.mjs` includes `.dmg` in the upload set.

## v2.0.8

### New Features

- **Cloud speech providers (v2.0.8)** — beyond Edge TTS and the offline Piper engine, the app now supports three commercial cloud TTS services: **Google Cloud Text-to-Speech**, **iFlytek (讯飞)** and **Volcengine (Doubao speech)**. Configure your own credentials under the new **Settings → Cloud Speech Services** dialog (enable toggle + per-service fields: API key / App ID / API secret — Volcengine uses an App ID + API key pair, where the API key is issued by the new console and replaces the legacy access token; each card has a "?" button with key-application instructions and a console shortcut), with a one-click **Test connection** that performs a micro synthesis and discards the audio. Credentials are stored locally only (electron-store in the user data directory) and never uploaded. Once enabled, the provider's voices appear as an extra optgroup in each role's voice dropdown (`google:<name>` / `xfyun:<vcn>` / `volc:<voiceType>` — the Google list is fetched live from the `/v1/voices` endpoint, iFlytek/Volcengine use curated catalogs). Synthesis goes through the same `SegmentSynthesizer` pipeline as Edge/Piper with the same disk cache (per-voice cache-key dimension), retries capped at 3 attempts for paid APIs, and explicit errors (including a "configure credentials first" message) instead of silent fallbacks. In **Offline only** mode cloud voices are hidden, keeping the text-never-leaves-the-machine guarantee.
- **Tone tags (v2.0.8)** — six tone markers `[happy]` `[sad]` `[angry]` `[gentle]` `[excited]` `[calm]`, closed with the matching `[/tone]` tag, change the delivery of the enclosed text. The tone maps to a prosody offset (rate / volume / pitch) that is layered on top of the speaking role's settings and clamped to the slider range, so it works with **every engine** (Edge, Piper and all three cloud providers). Tags can nest (the innermost open tag wins) and stay effective until closed or the end of the text. The editor toolbar gains a tone picker plus an **Insert tone** button — with a selection the pair wraps the selection, without one it inserts an empty `[tone][/tone]` pair and places the cursor between the tags — and the editor highlights tone tags in their own color.

### Bug Fixes

- **Edge TTS total synthesis failure (endpoint migration)** — Microsoft moved the read-aloud synthesis WebSocket from `wss://speech.platform.bing.com/consumer/speech/synthesize/readaloud/edge/v1` to `wss://api.msedgeservices.com/tts/cognitiveservices/websocket/v1` (the auth query param changed from `TrustedClientToken` to `Ocp-Apim-Subscription-Key`; the old endpoint rejects handshakes with 403, breaking every synthesis), and the bundled edge-tts-universal@1.4.0 has not caught up. A patch-package patch now rewrites the endpoint at install time (`patches/edge-tts-universal+1.4.0.patch`, covering all 8 dist bundles of the library; `postinstall` runs patch-package before the native-module rebuild, so CI `npm ci` is covered too). The voice-list API stays on the old domain (verified healthy), and the patched endpoint was verified end-to-end against the live service (handshake 101 → audio stream → turn.end → clean MP3 decode). Delete the patch once upstream ships the fix.

### Testing

- New `tests/googleProvider.test.ts` (7 cases: rate/pitch/volume mapping, request structure, error propagation, stop check), `tests/xfyunProvider.test.ts` (WebSocket auth/payload/frame/error coverage with a mocked `ws`) and `tests/volcProvider.test.ts` (10 cases: binary protocol frames, gzip error frames, parameter clamping, WAV assembly). `tests/textParser.test.ts` gains 9 tone-parsing cases (open/close, nesting, persistence across pauses and role switches, unknown tags stay literal) and `tests/applyTone.test.ts` covers the prosody mapping (6 tones, clamping, immutability). E2E adds 2 editor specs for tone insertion (empty pair with cursor placement; selection wrapping).

### Engineering

- **Windows installer code signing** — Windows installers (NSIS, x64/arm64) are now Authenticode-signed with a self-signed code signing certificate covering the main executable, the uninstaller and the installer (SHA-256 + DigiCert RFC3161 timestamp, certificate valid until 2046). `latest.yml`/blockmap hashes are computed from the signed files, so auto-update verification is unaffected. CI verifies the signature with `osslsigncode verify` after building; unsigned artifacts fail the release. The certificate `build/win-codesign.cer` ships with the repository: since a self-signed certificate has no commercial trust chain, Windows may still show an "Unknown publisher" prompt — to remove it, import that certificate into "Trusted Root Certification Authorities" and "Trusted Publishers". Build note: electron-builder's bundled osslsigncode depends on libssl1.1 which modern Ubuntu removed, so Linux hosts must set `USE_SYSTEM_SIGNCODE=true` to use the system build (already wired into the `build:win` script and release.yml).

## v2.0.7

### New Features

- **Diagnostics panel**: a new **Help → Diagnostics** menu item collects the app version, platform, FFmpeg/Piper binary paths, eSpeak data directory, segment-cache disk usage, and the list of downloaded offline models into one native dialog with a **Copy** button for instant bug reports. Localized in all 9 languages.
- **Unified EDGE_TTS_DEBUG switch**: setting `EDGE_TTS_DEBUG=1` makes the main process log every segment's synthesis source (`edge` / `piper`) and sample count. It remains a superset of the pre-existing `EDGE_TTS_DEBUG_CUES=1` (subtitle alignment debug dump to `/tmp/cues-debug.json`).

### Improvements

- **Piper multi-speaker models**: models with more than one speaker (12 catalog entries, up to 125 speakers) now automatically get `--speaker 0`, preventing arbitrary speaker selection on synthesis.
- **Raw PCM passthrough for offline synthesis**: Piper no longer round-trips through a WAV file (`buildWav → writeFile → readFile → decodeAudioToPcm`). The provider optionally exposes `synthesizeRaw()` returning s16le PCM plus sample rate/channel count; `SegmentSynthesizer` prefers it when present and converts directly via the new `pcmFromS16le()`, eliminating temp-file I/O for the offline path.
- **Catalog automation**: new `scripts/sync-piper-catalog.mjs` regenerates `catalog.ts` from the official `rhasspy/piper-voices` voices.json (53 language families, one curated model each), with `--dry-run` (preview) and `--check` (CI drift detection) modes; model sizes and speaker counts are queried live.
- **Hardened model downloads**: resumable downloads via `.part` files + HTTP Range with mirror fallback, integrity verification (MD5 when the catalog provides one, magic-number check otherwise), live resume status in the progress UI (`Resuming... N%`), and `.part` cleanup when a model is removed.
- **audioProcessor module split**: the 272-line monolith is now an `audioProcessor/` directory (`index.ts` facade re-exporting the public API, `types.ts`, `pcmOps.ts` pure PCM math, `ffmpegOps.ts` codec/ffmpeg operations). All existing import paths keep working.
- **Offline-strategy test coverage**: 3 new E2E specs (offline-only with no models → guidance entry, offline-only synthesis → `piperUnavailable` error surfaced to the UI, online-only → Edge voice optgroups restored) and 10 new vitest integration cases (Piper maxAttempts=1 with no retries, Edge 15-attempt retry success/exhaustion, per-engine cache-key isolation/no cross-contamination), plus `data-testid` hooks on the role voice select and progress message.

### Testing

- New `tests/piperStrategy.test.ts` (10 cases) and `e2e/offline-strategy.spec.ts` (3 cases); `piperProvider.test.ts` gains `--speaker` argument and `synthesizeRaw` coverage; `audioProcessor.test.ts` gains `pcmFromS16le` conversion plus `mixPcm` / `loopToLength` boundary cases. **11 test files, 157 cases all passing.**

## v2.0.6

### New Features

- **Offline engine (Piper)**: the app can now synthesize speech **fully offline** with a bundled [Piper](https://github.com/rhasspy/piper) runtime — no Microsoft Edge TTS service, no network. Models are downloaded on demand from a curated catalog (**one model per language family, 53 languages**, generated from the official `rhasspy/piper-voices` voices.json; displayed with native model/language names, e.g. "Huayan · 简体中文"). Downloads go through hf-mirror.com first (mainland-China friendly) with Hugging Face as fallback, show per-model progress, and are size-validated (a response below half the declared size is rejected as a mirror error page). Offline audio goes through the same resampling/wrapping pipeline as the online path and is cached under a separate per-engine key dimension (`piper:<modelId>`), so online and offline segments never collide.
- **Settings menu with the Offline Engine dialog**: a new top-level **Settings** menu (between Language and Help) opens a modal dialog listing all models with a filter box (matches model name / language / model ID), per-model download/delete with progress, and the participation **strategy**. Everything takes effect immediately — no restart required.
- **Three participation strategies** (persisted): **Online first (recommended, default)** — synthesize online; when a segment keeps failing online, it is retried once against a downloaded offline model matched by the voice's language prefix. **Online only** — the offline engine stays idle. **Offline only** — every segment is synthesized locally, the role voice dropdowns switch to downloaded offline models (Edge voices hidden), and a failure stops the job with an explicit error instead of silently falling back online — with this strategy text never leaves the machine.
- **Offline voice semantics**: in offline-only mode each role picks a downloaded Piper model directly (rate maps to Piper length-scale, volume to output gain; pitch is ignored by the engine). Legacy configs with Edge voice IDs keep working in offline-capable strategies via the language-prefix mapping.

### Improvements

- **Update-check hardening**: `electron-updater` failure events are no longer forwarded directly (they fired alongside the promise rejection and could double-alert); all user-facing update errors flow through the check/download paths gated by the manual flag, so silent startup checks never pop errors. The update feed is resolved lazily with a 10-minute cache, IPC handlers are registered unconditionally (a startup with both sources unreachable no longer leaves missing handlers), and a failed primary source is excluded so the other source is retried once before any dialog shows.
- **Simplified-Chinese source direct connection**: the GitCode probe sends an empty `Private-Token` header to bypass the WAF's no-cache 404 on `latest.yml` requests (the WAF only reliably serves GET), keeping the primary update source reachable.

### Bug Fixes

- **Piper model files were written with a double extension** (`<id>.onnx.onnx`), so the download-state check (`<id>.onnx`) never matched and freshly downloaded models kept showing "not downloaded". The download target now reuses the manager's model/config paths; a fetch-stubbed regression test asserts single-extension filenames. Files downloaded by the buggy build are recoverable by renaming.

### Testing

- New `tests/piperModels.test.ts` coverage for the 53-language catalog (URL construction, mirror order, longest-prefix voice mapping, manager paths, download naming regression with a stubbed fetch). **10 test files, 131 cases all passing.**

### Engineering

- **Piper packaging**: `scripts/download-piper-binaries.mjs` fetches the engine for 5 platform triplets into `resources/piper/`; the piper stage is wired into `package-dist.mjs` and the pre-build scripts; the builder config excludes the staging tree from the package; win-arm64 reuses the win32-x64 binary (same approach as ffmpeg).
- **Deterministic packaging**: the temporary electron-builder config pins `electronDist` to the local `node_modules/electron/dist`, skipping the builder's network-sensitive Electron download that could hang builds silently.

## v2.0.5

### New Features

- **Synchronized subtitle generation**: audio generation can now also export **LRC / SRT subtitles**. Timestamps are collected during the concatenation stage by counting PCM samples (sample-aligned with the output audio), and the actual speech boundaries within each segment are located via energy detection; the LRC role prefix uses full-width 【A】 (avoiding the syntax conflict with enhanced-LRC per-word timestamps `<mm:ss.xx>` — some players parse `<B>` as a timestamp and drop the whole line), while SRT uses the `[A]` prefix; subtitle times are automatically offset when intro/outro audio is present.
- **Update confirmation dialog**: when a new version is found, the app no longer downloads silently — it shows a "New version available" dialog (**Install now / Remind later / Skip this version**). The download (with progress) starts only after the user clicks "Install now", and installation is confirmed again once the download completes. "Skip this version" is persisted per version number; higher versions still prompt. The manual "Check for Updates" action ignores this preference.
- **TTS provider abstraction layer**: the new `src/main/tts/provider/` module defines the `TTSProvider` interface and the per-segment synthesis contract; edge-tts-universal is the default implementation, injected into `SegmentSynthesizer` via a factory. This reserves an extension point for future local offline engines while keeping external behavior unchanged.

### Improvements

- **Default export format is now MP3**: the format dropdown order is MP3 / OGG / FLAC / WAV with MP3 selected by default.
- **MP3 output unified at 44.1 kHz**: the previous 24 kHz output is MPEG-2 LSF, whose duration/position calculation is inaccurate in some players (subtitle drift); output is now resampled to 44.1 kHz (MPEG-1), the most compatible spec across players.
- **Simplified-Chinese systems prefer GitCode**: when the OS locale is Simplified Chinese (`zh-CN` / `zh-Hans*`), the update feed probes GitCode first — these systems are mostly in mainland China, where direct GitHub access is unstable and installer downloads are slow even when the manifest probe succeeds — falling back to GitHub when GitCode is unreachable. All other locales keep GitHub first with GitCode fallback.

### Bug Fixes

- **UI reset after stopping a task**: the main process now sends a `task:stopped` event to the renderer when generation is stopped, fixing the generate button not recovering.
- **Triple integrity check for synthesis**: on top of "stream finalization signal (`turn.end`)" and "cross-validation of the server-declared speech end against actual PCM duration", a third independent criterion is added — **tail alignment** between the server's word-boundary (WordBoundary) texts and the source text (`spokenTail`). When the server ends early and swallows trailing words, their word boundaries are never pushed, so the declared end and the audio remain "self-consistent" and duration checks cannot detect it; the mismatch between the spoken word sequence and the source text tail is the only prior that does not rely on server self-reporting. Failing segments are always discarded and retried, never written to the cache; the cache key is versioned to v3 so historical truncated entries self-heal.
- **1 second of trailing silence**: every export now appends 1 second of silence at the end. Some playback chains (Bluetooth audio latency, players closing the audio device early) cut off the last few hundred milliseconds of actual speech before the file finishes ("the last few words are missing"); with the added silence, only silence gets cut.

### Testing

- Added `tests/subtitles.test.ts` (16 cases covering LRC / SRT formatting, timestamps, role prefixes and edge cases) and `tests/updatePrompt.test.ts` (4 cases covering per-version skip persistence and manual-check semantics); `ttsService` tests now cover the tail-alignment check (`isSpokenTailAligned`); `updateFeed` tests add the Simplified-Chinese GitCode-first paths and the `prefersGitCodeFirst` predicate (+5 cases). **8 test files, 105 cases all passing**.

### Engineering

- **Subtitle alignment debug switch**: with the environment variable `EDGE_TTS_DEBUG_CUES=1`, per-segment timeline data (segment start / length / detected speech boundaries) is written to `/tmp/cues-debug.json` to investigate subtitle/audio time offsets.

## v2.0.4

### Improvements

- **TTS main-process modularization**: the original 481-line `ttsService.ts` has been split into four responsibility-focused modules (the public API and the `ttsService` singleton are unchanged):
  - `src/main/tts/voiceCatalog.ts` — voice catalog caching.
  - `src/main/tts/segmentCache.ts` — PCM disk cache (lazy `cacheDir` initialization with `tmpdir` fallback, SHA-256 `keyFor`, LRU prune 300→200).
  - `src/main/tts/segmentSynthesizer.ts` — single-segment streaming synthesis with up to 15 retries and a 15 s idle watchdog.
  - `src/main/ttsService.ts` — pipeline orchestration, progress reporting and `attachExtras` (~240 lines).

### Testing

- **UI automated tests (Playwright / Electron)**: 9 end-to-end cases added, covering:
  - First-launch agreement gate (5): dialog shown on fresh userData, ESC/mask click cannot bypass, decline exits the app, accept without checkbox still prompts on restart, accept with checkbox persists and skips the dialog on restart.
  - Language menu switching and persistence (1): drives the native Language menu via `app.evaluate`, verifies the placeholder text changes and `settings.locale` is persisted across restarts.
  - Text editor marker insertion (3): role markers `[A][C]` in click order, custom pause + beep + quick pause producing `[A][500][R][1000]`, and markers mixed with manual typing (`[B]hello`).
  - Configured via `playwright.config.ts`; CI runs `xvfb-run --auto-servernum npm run test:e2e` and uploads the Playwright report on failure.

### Bug Fixes

- **App.vue IPC subscription timing**: all IPC subscriptions (`onProgress`, `onFinished`, `onError`, `onLocaleChanged`, `onMenuAction`, etc.) were previously registered _after_ `await window.api.listVoices()`, so the `locale:changed` broadcast was lost when the voice list had not yet returned — language switching could silently fail shortly after first launch. Subscriptions are now registered synchronously at the top of `onMounted`, with async initialization moved into an IIFE. This regression was caught by the new E2E tests.

### Repository

- **Issue / PR templates & Code of Conduct**: added Issue templates (bug report, feature request), a Pull Request template, and a Contributor Covenant v2.1 Code of Conduct — all bilingual (Chinese + English).
- **README polish**: added shields.io badges (Star / License / Release / CI), a "Star this repo" call to action, and a product screenshot.
- **MANUAL update**: documented the `tts/` subdirectory project structure, Playwright in the technology stack, an E2E testing section, and the CI description.

## v2.0.3

### Improvements

- **Persistent language switching**: the language dropdown in the editor header has been removed. Language selection now lives in a new top-level **Language** menu (between Edit and Help), listing all 9 languages as radio items with the active one checked. The choice is persisted and reapplied on restart; users who never pick a language still follow the system language by default.
- **Feedback for manual update checks**: when **Help → Check for Updates** finds that the latest version is already installed, the app now shows an explicit message. The automatic background check on startup remains silent.
- **First-run user agreement gate**: on first launch the app shows a modal User Agreement dialog. The main window is fully blocked until the user clicks **I have read and agree to the User Agreement**; the dialog cannot be dismissed via mask click, ESC or a close button. A **Do not show again next time** checkbox persists the acceptance (leaving it unchecked allows this session but prompts again next launch), and **Disagree and Exit** terminates the app.

### Engineering

- **Testable feed resolution**: network probing was extracted from `updater.ts` into an Electron-free module, `src/main/updateFeed.ts`, which accepts an injected mock fetch. 15 new unit cases cover GitHub-first selection (GitCode never contacted), GitCode fallback (including GitHub serving an HTML error page), and both-sources-fail paths (API 5xx / network error / missing tag in response / attachment 404 / attachment served as HTML), plus platform-to-`latest*.yml` file-name mapping.
- **Release automation (CI)**:
  - `.github/workflows/ci.yml`: typecheck, lint and unit tests run on every push to `main` and every pull request.
  - `.github/workflows/release.yml`: pushing a `v*` tag builds Linux / Windows / macOS installers for both architectures on a Linux runner and publishes all 17 artifacts (installers, blockmaps, `latest*.yml`) to the GitHub Release. If the repository secret `GITCODE_TOKEN` is configured, the tag is pushed to GitCode and all assets are mirrored to the GitCode Release via `scripts/publish-gitcode.mjs` (existing attachments are skipped because GitCode cannot overwrite them). The workflow can also be re-run manually for an existing tag.
  - Gitee remains a manual source-only release due to its 100 MB per-asset limit.

## v2.0.2

### New Features

- **Arabic (ar-SA) translation** with full RTL layout support.
- **Traditional Chinese (zh-TW) translation** (Taiwan terminology).
- **Runtime language switcher**: a language dropdown in the editor header supports instant switching across 9 languages. The app follows the system language on startup; switching only affects the current session.
- **Auto-update**: the app checks for updates 5 seconds after launch, with a manual trigger under **Help → Check for Updates**. The primary feed is GitHub Releases; if GitHub is unreachable, it resolves the latest GitCode Release via the public API and falls back to the attached `latest*.yml`.

### Bug Fixes

- **Auto-update error handling**: when a feed returned an unexpected response (e.g. GitCode served an HTML page because `latest.yml` did not exist yet), the raw HTML/error text was written into the main window status bar. Update errors now show only a generic "Update check failed" dialog — no error content ever appears in the main window.

### Legal

- **User agreement clause 4 revised**: the original prohibition on reverse engineering/cracking conflicted with the AGPL-3.0 open-source nature. It now states compliance with the AGPL-3.0 license and prohibits infringing the rights of Microsoft and other service providers.

### Internal

- Added `electron-updater` dependency and the `src/main/updater.ts` module.
- CSS migrated to logical properties (`margin-inline-start/end`, `text-align: end`) for RTL compatibility.
- Updated user agreement clause 4 across all 9 language packs.

## v2.0.1

### Bug Fixes

- **i18n**: Preview dialog stop status was hardcoded in Chinese (`'已停止'`); now uses the translated key `preview.stopped` for all 7 built-in languages.

### Security

- **IPC path validation**: `readAudioFile` now validates the file extension against an allowlist (`mp3`, `wav`, `ogg`, `flac`, `m4a`, `aac`, `opus`, `wma`) before reading, preventing arbitrary file access through the IPC channel.

### Testing

- **Introduced unit tests**: Added [vitest](https://vitest.dev/) 4.1.11 as the test runner (`npm test`).
- **56 passing tests** covering:
  - `textParser` — marker parsing, role switching, pauses, beeps, edge cases
  - `voiceGroups` — grouping and sorting by system language priority
  - `voiceDisplay` — voice name / locale / gender formatting and fallback
  - `audioProcessor` — silence generation, beep synthesis, PCM concatenation, looping, mixing with hard clipping, gain scaling
  - `ttsService` — retry backoff table ±20% jitter, stop-requested interruption, segment cache key stability

### Maintenance

- Code formatted with `npm run format`.
- `AudioExtrasPanel.vue` `handlePickFile` catch block now logs errors to the console instead of silently swallowing them.

---

## v2.0.0

### New Features

- **Extra Audio Tracks**: upload local audio files as intro, outro, and background music, each with an independent 0–100% volume slider; background music is automatically looped to cover the entire voice track.
- **Launch Maximized**: the main window now opens maximized by default.

### Full Feature Set

- Four switchable speaker roles (A–D), each with independent neural voice, rate, volume, and pitch.
- Marker-based script: `[A]` `[B]` `[1000]` `[R]`.
- Reliable long-form synthesis: up to 15 retries per segment, 15 s idle watchdog, disk cache for resumable generation.
- Export to WAV / MP3 / OGG / FLAC (bundled ffmpeg, no system install required).
- Seven built-in UI languages: English, Simplified Chinese, French, German, Spanish, Russian, Japanese.
- Cross-platform: Windows (x64 / arm64), macOS (Intel / Apple Silicon), Linux (x86_64 / arm64).

### Infrastructure

- Built-in ffmpeg binaries are downloaded for all target platforms during packaging and selected at runtime.
- NSIS installer displays the full GNU AGPL v3 license page.
