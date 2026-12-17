# TTS Multi-Voice Audio Generator User Manual

**TTS Multi-Voice Audio Generator** (v2.0.11)

A desktop application that turns marker-based text scripts into multi-speaker audio. It uses Microsoft's online Edge speech synthesis service by default (an optional bundled offline engine is also available, or you can connect cloud speech providers such as Google / iFlytek / Volcengine): assign a different neural voice to each speaker, switch roles freely in one script, control pauses and beeps, optionally add music, and export WAV / MP3 / OGG / FLAC files.

> **Renamed (Dec 2026):** this project used to be called **Edge-TTS Multi-Voice Audio Generator**, with the repository named `edge_tts_roles_electron`. It is now **TTS Multi-Voice Audio Generator** (repo `tts_multivoice_audio_generator`) to reflect that it supports multiple speech engines (Edge, Azure, the offline Piper engine, and cloud providers Google / iFlytek / Volcengine). The default engine is still Microsoft Edge TTS; only the project and UI display names changed. Internal identifiers (`edge-tts-roles`) are unchanged, so installed copies keep auto-updating — no reinstall required.

> This manual addresses both **end users** and **developers**: the first half is a usage guide, the second half covers development, building and releasing.

---

## Table of Contents

### Part I — End-User Guide

- [1. About the App](#1-about-the-app)
- [2. Installation & First Launch](#2-installation--first-launch)
- [3. Quick Start: A Voice-Over in Ten Minutes](#3-quick-start-a-voice-over-in-ten-minutes)
- [4. Marker Syntax](#4-marker-syntax)
- [5. Role Voice Settings](#5-role-voice-settings)
- [6. The Text Editor](#6-the-text-editor)
- [7. Audio Extras: Intro / Outro / Background Music](#7-audio-extras-intro--outro--background-music)
- [8. Preview](#8-preview)
- [9. Generating & Exporting](#9-generating--exporting)
- [10. Interface Language](#10-interface-language)
- [11. Automatic Updates](#11-automatic-updates)
- [12. Keyboard Shortcuts](#12-keyboard-shortcuts)
- [13. FAQ](#13-faq)
- [14. Troubleshooting](#14-troubleshooting)

### Part II — Developer Guide

- [15. Project Structure](#15-project-structure)
- [16. Technology Stack](#16-technology-stack)
- [17. Requirements & Local Development](#17-requirements--local-development)
- [18. Unit & UI Automated Tests](#18-unit--ui-automated-tests)
- [19. Building & Packaging](#19-building--packaging)
- [20. How Auto-Update Works](#20-how-auto-update-works)
- [21. Adding a Language](#21-adding-a-language)
- [22. Release Process](#22-release-process)

**Appendix**

- [A. Useful Links](#a-useful-links)
- [B. License & Copyright](#b-license--copyright)
- [C. Version History](#c-version-history)

---

# Part I — End-User Guide

## 1. About the App

**TTS Multi-Voice Audio Generator (edge-tts-roles)** is a local desktop app that:

- Takes a **plain-text script** with lightweight markers: `[A]`, `[B]`, `[1000]`, `[R]`;
- Lets you assign a different **neural voice** to **each role (A–O; A–D enabled by default, up to 15)**, each with its own rate, volume and pitch;
- Synthesizes each segment through Microsoft's online Edge speech service and stitches it together with pauses and beeps;
- Optionally mixes in an **intro, outro and background music**;
- Exports WAV (32-bit float), MP3, OGG and FLAC audio files, optionally together with LRC / SRT subtitles sample-aligned to the audio.

### 1.1 Key Features

| Feature                              | Description                                                                                                                                                                                                                                                                                                                                               |
| ------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Multiple switchable roles (up to 15) | Each role (A–O; A–D by default) has its own voice, rate, volume and pitch; roles can be added / removed dynamically                                                                                                                                                                                                                                       |
| Marker-based scripts                 | Switch voices, insert millisecond pauses and beeps without leaving the text                                                                                                                                                                                                                                                                               |
| Full voice catalog                   | Voices are fetched from the service, grouped by language with localized names                                                                                                                                                                                                                                                                             |
| Reliable long-form synthesis         | Up to 15 automatic retries per segment, a 15-second idle watchdog and jittered backoff; a triple integrity check keeps truncated segments out of the cache                                                                                                                                                                                                |
| Resume from breakpoint               | Completed segments are cached on disk, so a re-run skips what already worked                                                                                                                                                                                                                                                                              |
| Audio extras                         | Intro / outro / background music, each with a 0–100% volume control; BGM loops automatically                                                                                                                                                                                                                                                              |
| Instant preview                      | Audition the whole text or just the selection before exporting (extras included)                                                                                                                                                                                                                                                                          |
| Synchronized subtitles               | LRC / SRT subtitles generated alongside the audio, timestamped sample-aligned; role prefixes 【A】 (LRC) / [A] (SRT); intro/outro shifts times automatically                                                                                                                                                                                              |
| Four output formats                  | WAV, MP3 (44.1 kHz, default), OGG Vorbis, FLAC — all processed by a bundled ffmpeg, no system install needed                                                                                                                                                                                                                                              |
| Config import/export                 | Save the enabled roles' voice / rate / volume / pitch to a JSON file and reuse it; a config containing extra roles (E–O) auto-expands the role list when loaded                                                                                                                                                                                           |
| 9 interface languages                | English, Simplified Chinese, Traditional Chinese, French, German, Spanish, Russian, Japanese, Arabic (with RTL layout)                                                                                                                                                                                                                                    |
| Auto-update                          | Silent check after launch, or manual check anytime; a confirmation dialog appears for new versions (per-version skip supported); Simplified-Chinese systems probe GitCode first, others GitHub first (two-way fallback)                                                                                                                                   |
| Offline engine                       | Optional neural TTS via bundled Piper: download one curated model per language from a 53-language catalog and synthesize fully offline; three strategies — online first (default) / online only / offline only                                                                                                                                            |
| Cloud speech providers               | Optionally connect Google Cloud TTS / iFlytek / Volcengine; configure credentials in **Settings → Cloud Speech Services** and test the connection with one click; enabled voices appear in the voice dropdowns (hidden in offline-only mode) (v2.0.8)                                                                                                     |
| Azure Speech engine                  | Replace the default Edge online engine + voice catalog with your own Azure Speech subscription (**Settings → Cloud Speech Services**); 31 global + 3 China (21Vianet) regions auto-resolve to `*.tts.speech.azure.cn`; live `voices/list` with `StyleList`; one-click connection test (v2.0.10); a failed segment degrades Azure → Edge → Piper (v2.0.11) |
| Tone tags                            | Six tone markers `[happy]`/`[sad]`/`[angry]`/`[gentle]`/`[excited]`/`[calm]` … `[/tone]`, applied on top of the role's parameters; works with every engine and can be nested; rendered natively as Azure SSML `<mstts:express-as>` when the voice's `StyleList` supports the style (v2.0.8 / v2.0.10)                                                     |
| Diagnostics                          | **Help → Diagnostics** collects version / platform / binary paths / cache usage / downloaded models in one click, handy for reporting issues (v2.0.7)                                                                                                                                                                                                     |

### 1.2 Important Notes

- **Online by default, offline optional**: the built-in voices come from Microsoft's online Edge speech service and need internet access. You can replace this default online engine with **Azure Speech** (**Settings → Cloud Speech Services**, see [5.6](#56-azure-speech-service)) using your own subscription key — including Azure China (21Vianet) regions. The bundled Piper offline engine can also synthesize entirely offline with downloaded models (**Settings → Offline Engine**, see [5.4](#54-offline-engine-piper-models)); for offline models rate and volume apply, pitch is ignored.
- This app is an **independent client** and is not affiliated with, sponsored by, or endorsed by Microsoft.
- Please use the generated speech lawfully and respect the reasonable limits of voice and content use.

---

## 2. Installation & First Launch

### 2.1 Download & Install

Download the installer for your platform from the official release channel:

| Platform | Installer                                                        | Architecture                        |
| -------- | ---------------------------------------------------------------- | ----------------------------------- |
| Windows  | `tts_multivoice_audio_generator-*-setup.exe` (NSIS setup wizard) | x64 / arm64                         |
| macOS    | `.dmg` (drag to Applications)                                    | Intel (x64) / Apple Silicon (arm64) |
| Linux    | `.AppImage` / `.deb` / `.rpm`                                    | x86_64 / arm64                      |

Notes:

- **Windows**: the NSIS installer is an assisted (non-one-click) installer. It shows the complete **GNU AGPL v3 license** page, lets you choose the installation directory, and creates desktop and Start Menu shortcuts by default.
- **macOS**: if Gatekeeper flags the app as "unidentified developer", allow it in **System Settings → Privacy & Security** (required when the app is not notarized).
- **Linux AppImage**: after downloading, run `chmod +x tts_multivoice_audio_generator-*.AppImage` and double-click to launch.

### 2.2 First Launch: User Agreement

On first launch, a **mandatory User Agreement dialog** appears before the main window:

- You must click **"I have read and agree to the User Agreement"** to continue;
- Check **"Do not show again next time"** to persist your acceptance — it will not be asked again;
- Without the checkbox, the agreement is accepted for this session only and will appear again next launch;
- Clicking **"Disagree and Exit"** quits the application immediately.

The dialog **cannot** be bypassed by clicking the overlay, pressing Esc, or using a close button.

> Open-source notice in the agreement: the app is released under GNU AGPL v3 and bundles a GPL build of FFmpeg; the full attribution list is shown under **Help → About**.

### 2.3 Main Window Overview

The window opens **maximized** by default:

```
┌──────────────────────────────────────────────────────────────┐
│ Menu bar: File  Edit  Language  Settings  Help                │
├───────────────────────────────┬──────────────────────────────┤
│                               │  Voice Settings (A–O, A–D default) │
│        Text Editor            │  ─────────────────────────── │
│       (toolbar & find bar)    │  Audio Extras                │
│                               │  (Intro / Outro / BGM)       │
├───────────────────────────────┴──────────────────────────────┤
│ Output panel: Output File | Format | Generate | Stop | progress│
└──────────────────────────────────────────────────────────────┘
```

- **Text Editor** (left): write and edit the script; role / more roles / tone / pause / beep insert buttons, quick pauses, find & replace.
- **Voice Settings** (top right): assign a voice and tune rate, volume, pitch for each role (A–D by default; expandable up to 15 via "Add Role").
- **Audio Extras** (bottom right): pick local audio files for intro / outro / background music.
- **Output panel** (bottom): choose the output path and format, trigger generation and watch progress.

---

## 3. Quick Start: A Voice-Over in Ten Minutes

### Step 1 — Pick voices

In **Voice Settings** on the right, choose a voice for each role you will use:

1. Click the voice dropdown; voices are grouped by language (system language first, then English, then others);
2. Select a neural voice that fits your character;
3. (Optional) drag the Rate / Volume / Pitch sliders to fine-tune.

### Step 2 — Write the script

Type or paste the script into the editor using the marker syntax:

```
[A]Hello everyone, welcome to the show.[B]And I'm your co-host B.[1000]
[C]I take over after a one-second pause. Thank you.[R]
```

You can also use the role buttons on the toolbar (`[A]`–`[D]`, or E–O from the "More Roles" dropdown) to insert markers at the cursor.

### Step 3 — Preview

- Select part of the text and click **Preview Selection**;
- Or click **Preview All Text**.

The app synthesizes a temporary WAV file and plays it in a built-in player, so you can check the result before exporting.

### Step 4 — Export

1. Click **Output File...** at the bottom and choose a save path;
2. Pick a **Format** (WAV / MP3 / OGG / FLAC);
3. Click **Generate Audio**.

Progress is shown segment by segment; when finished, the status bar shows the output path. You now have a complete multi-speaker audio file.

---

## 4. Marker Syntax

The script is plain text; square-bracket markers control "who speaks, how long to pause, and what beep".

| Marker                                                                            | Meaning                                                                                                                                                                                                                                                                  |
| --------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `[A]` … `[O]`                                                                     | Switch to role A–O from this point on (A–D enabled by default; E–O become available after clicking "Add Role" in Voice Settings). All following text belongs to that role until the next switch                                                                          |
| `[number]`                                                                        | Insert a pause of that many **milliseconds**, e.g. `[1000]` = 1 second (any non-negative integer)                                                                                                                                                                        |
| `[R]`                                                                             | Insert a beep tone (**500 ms / 1000 Hz**, with fade in/out to avoid clicks)                                                                                                                                                                                              |
| `[happy]` / `[sad]` / `[angry]` / `[gentle]` / `[excited]` / `[calm]` … `[/tone]` | Read the enclosed text with the given tone, folded into rate / volume / pitch offsets applied on top of the current role's parameters; close with `[/tone]` (otherwise it continues to the next tone tag or end of text); nestable (inner wins); applies to every engine |

Rules and examples:

- **Text before the first role marker** is spoken by role A.
- Role markers are **stateful**: after switching, all following text belongs to that role until the next switch.
- A script may contain any number of role switches, pauses and beeps, executed in order.

```text
[A]First line, role A.[500][B]Role B with a half-second pause between sentences.[R]

[C]Role C now, note the switch has no pause.[D]
The final line goes to role D,[2000]then two seconds of silence.
```

Parsing behavior:

- Unknown markers such as `[X]` are **not parsed** and are read **as plain text** by the current role;
- Consecutive markers with no text between them do not create empty speech segments;
- Numbers inside markers are milliseconds; malformed constructs (e.g. `[abc]`, `[]`) are treated as plain text;
- Every role used in the script **must have a voice assigned**, otherwise generation stops with "Role X has no voice selected";
- Tone tags apply from their opening tag until `[/tone]`, a new opening tag, or the end of the text; the tone offsets are added to the role's parameters and clamped to the slider range.

---

## 5. Role Voice Settings

### 5.1 Roles & Voices (A–O, A–D by default)

- Roles are identified as A–O (15 in total; shown as "Role A" … "Role O" in the English UI). A–D are enabled by default; click "Add Role" to enable E, F, … up to 15 (the button is disabled with a hint once the cap is reached), and "Remove Role" to remove an added role (the default A–D cannot be removed). The enabled role set and per-role settings persist across restarts.
- Each role's dropdown lists all available voices, grouped by language: Edge online voices by default; once the offline engine or a cloud speech provider is enabled, those voices appear in their own groups (cloud voices are hidden in offline-only mode).
- Voices are shown as "Name - Language (Region) - Gender"; hovering an option reveals the internal short name (e.g. `en-US-AriaNeural`).

### 5.2 Voice Parameters

| Parameter | Range       | Description                                |
| --------- | ----------- | ------------------------------------------ |
| Rate      | −100 ~ +100 | Percent offset; 0 = original speaking rate |
| Volume    | −100 ~ +100 | Percent offset; 0 = original volume        |
| Pitch     | −100 ~ +100 | Hz offset; 0 = original pitch              |

The current value is shown next to each slider. Start from 0 and adjust gently to avoid distortion.

### 5.3 Config Import / Export

Save the currently enabled roles' settings as a JSON file and reuse them across scripts:

- **Save Config**: `Ctrl/Cmd + Shift + S` (or the "Save Config" button on the right panel).
- **Load Config**: `Ctrl/Cmd + Shift + O` (or the "Load Config" button).

The exported file looks like this:

```json
{
  "app": "edge-tts-roles",
  "version": 1,
  "savedAt": "2026-10-07T08:00:00.000Z",
  "roleSettings": {
    "A": { "voice": "en-US-AriaNeural", "rate": 0, "volume": 0, "pitch": 0 },
    "B": { "voice": "en-US-GuyNeural", "rate": 5, "volume": -10, "pitch": 2 },
    "C": { "voice": "", "rate": 0, "volume": 0, "pitch": 0 },
    "D": { "voice": "", "rate": 0, "volume": 0, "pitch": 0 },
    "E": { "voice": "en-US-JennyNeural", "rate": 0, "volume": 0, "pitch": 0 }
  }
}
```

> The exported file contains only the keys of the **currently enabled** roles (A–D by default). If extra roles (E–O) are present, loading the config automatically expands the UI to those roles — no need to add them one by one.

Validation rules when loading:

- Both the wrapped form (`{ roleSettings: {...} }`) and a bare per-role object are accepted;
- Numeric fields are rounded and clamped to −100 ~ +100;
- At least one role must have a voice, or the app reports "No selected voice was found in the config file";
- Empty roles stay empty (you will be prompted to pick a voice when generating).

### 5.4 Offline Engine (Piper models)

Besides the online Edge voices, the app bundles the **Piper** neural TTS engine. After a one-time model download, that voice can be synthesized entirely offline — useful for privacy-sensitive text or unreliable networks.

Opening the dialog: menu bar **Settings → Offline Engine...**. The dialog lists one curated model per language family (53 families in total) with a search box that matches model name, language and id (case-insensitive).

Managing models:

- Download: models are roughly 20–70 MB, fetched from the mirror first with the official source as fallback; a size sanity check rejects incomplete files;
- Effective immediately: once a download finishes, the model list, the voice dropdown and synthesis availability all refresh without restarting the app;
- Delete: removes the model files to free disk space.

Strategy (dropdown at the top of the dialog, saved with settings):

| Strategy                   | Behavior                                                                                                                                                                                                                               |
| -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Online first (recommended) | Edge online voices are used first; if a segment still fails online, the local Piper model synthesizes that segment as a fallback                                                                                                       |
| Online only                | Offline synthesis is never used; online errors surface as usual                                                                                                                                                                        |
| Offline only               | Synthesis runs exclusively on local Piper models — **no text leaves your machine**; voice dropdowns list downloaded Piper models instead of Edge voices, and a missing model reports an error rather than silently falling back online |

Notes:

- Offline voices honor **rate** and **volume**; **pitch is ignored** (Piper does not support it);
- Downloaded models are stored in the app data folder under `piper-voices/`;
- If no model is downloaded yet, an offline-only voice dropdown shows a hint pointing to this dialog.

### 5.5 Cloud Speech Services (Google / iFlytek / Volcengine)

Besides the online Edge voices and the bundled Piper offline engine, the app supports connecting three cloud TTS providers as optional voice sources: **Google Cloud Text-to-Speech**, **iFlytek**, and **Volcengine**.

Open the dialog from the menu bar: **Settings → Cloud Speech Services...**. In the dialog:

- Toggle the **Enable** switch for the provider you want;
- Fill in the required fields (e.g. API Key / app credentials — fields differ per provider);
- Click **Test Connection** to verify the credentials in one click.

Once enabled and configured, the provider's voices appear in their own group in each role's voice dropdown (voice ids are prefixed `google:` / `xfyun:` / `volc:`), sharing the same segment-synthesis pipeline and disk cache as Edge / Piper voices; paid-API failures are retried up to 3 times. Cloud voices are hidden when the offline strategy is set to "Offline only".

Security note: credentials are encrypted at rest via Electron `safeStorage` (the OS keychain) before being written to disk; when `safeStorage` is unavailable it falls back to plaintext, and a failed decrypt is treated as a historical-plaintext migration. The enable switches themselves are kept as plaintext booleans.

### 5.6 Azure Speech Service

Azure Speech is an optional **replacement for the default online engine**. Unlike the Google / iFlytek / Volcengine providers (which add an extra voice group to each role's dropdown), enabling Azure switches the _default_ online provider and the _default_ voice catalog from Edge to Azure — the Edge engine and its voices are no longer used while Azure is enabled. When Azure is not configured, everything stays on the Edge default, unchanged.

Open the dialog from the menu bar: **Settings → Cloud Speech Services...**. The **Azure** section sits at the top of the dialog:

- Toggle **Enable Azure** on;
- Pick a **region** from the dropdown (31 global regions, plus three Azure China / 21Vianet regions: `chinaeast2`, `chinanorth2`, `chinanorth3`), or fill in a **custom endpoint** instead (which takes precedence over the region);
- Paste your **subscription key** — the field is a password input with a show/hide toggle;
- Click **Test connection** — it fetches the voice list via `voices/list` and performs a micro synthesis of `你好` to validate the key end-to-end.

Azure is considered enabled only when **Enable is on, the subscription key is non-empty, and a region or custom endpoint is provided** (`isAzureEnabled()`). Closing the dialog refreshes the main voice list, which switches to the live Azure catalog — each voice carries its `StyleList`, used to decide whether a tone can be rendered natively (see below). If the Azure voice list fails to load, the app falls back to the Edge list (the two share `ShortName`, so existing role selections keep working).

Notes:

- **Azure China (21Vianet) sovereign cloud**: any region id starting with `china` automatically resolves to the sovereign `*.tts.speech.azure.cn` domain — for example `chinaeast2` → `https://chinaeast2.tts.speech.azure.cn`. The auth header (`Ocp-Apim-Subscription-Key`) and the REST paths are identical to the global cloud. A custom endpoint always overrides the auto-resolved one. The subscription key is region-bound, so use the key issued for the region you selected.
- **Native tone rendering**: when Azure is active, the six tone tags (`[happy]`, `[sad]`, `[angry]`, `[gentle]`, `[excited]`, `[calm]`) render natively as SSML `<mstts:express-as style="...">` (`cheerful` / `sad` / `angry` / `gentle` / `excited` / `calm`) **only if the selected voice advertises that style in its `StyleList`**; otherwise the tone falls back to the rate/volume/pitch offset (`applyTone`), so a voice that cannot express a tone still reads it with a non-neutral delivery instead of going flat.
- **Credentials**: only the subscription key is encrypted at rest via Electron `safeStorage` (the OS keychain); the enable flag, region and custom endpoint stay as plaintext. When `safeStorage` is unavailable it falls back to plaintext, and a failed decrypt is treated as a historical-plaintext migration (the same scheme as the cloud-provider credentials in v2.0.9).
- **Reliability & caching**: Azure synthesis shares the same segment pipeline, is retried up to 3 times on failure (the same `CLOUD_MAX_ATTEMPTS` cap as the paid cloud APIs), and uses a separate `azure` cache-key dimension so its segments are isolated from the Edge cache. A tone dimension is appended to the cache key only when a tone is present, so existing Edge / Piper cache keys are unchanged — no cache invalidation on upgrade.
- **Fallback & offline**: an Azure synthesis failure falls back to a downloaded Piper model when the offline strategy is **Online first** (the default); in **Online only** the error surfaces directly. In **Offline only** mode the voice dropdowns switch to downloaded Piper models and Azure voices are hidden (text never leaves the machine), exactly as with Edge and the cloud providers.

---

## 6. The Text Editor

### 6.1 Toolbar

| Area        | Button / control                                | Purpose                                                                                                            |
| ----------- | ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| Roles       | `[A]` `[B]` `[C]` `[D]` + "More Roles" dropdown | Insert the corresponding role marker at the cursor (dropdown offers E–O)                                           |
| Tone        | Tone picker + "Insert tone"                     | Insert `[tone]…[/tone]`: wraps the selection if any, otherwise inserts an empty pair with the cursor in the middle |
| Pause       | "Insert Pause" + a ms input                     | Insert `[value]` using the number box (default 1000 ms, 10–10000)                                                  |
| Quick pause | ⏱ 0.5s / 1s / 2s / 3s / 5s                      | One-click insertion of a pause of that length                                                                      |
| Beep        | "Insert Beep [R]"                               | Insert `[R]` at the cursor                                                                                         |
| Files       | Open Text / Save Text                           | Read and write `.txt` script files                                                                                 |
| Preview     | Preview Selection / Preview All Text            | See [Chapter 8](#8-preview)                                                                                        |

All inserts happen **at the cursor position** and keep the focus in the editor for continuous typing.

### 6.2 Marker Highlighting

Markers are highlighted live while you type:

- Role markers `[A]`–`[O]`: role color;
- Tone tags `[happy]`…`[/tone]`: tone color;
- Pause `[number]`: pause color;
- Beep `[R]`: beep color.

The editor is built as a transparent `textarea` over a synchronized highlight layer: typing and highlighting never interfere, and all normal clipboard/context-menu behaviors apply.

### 6.3 Find & Replace

- Open the find bar: `Ctrl/Cmd + F`;
- Open replace mode: `Ctrl/Cmd + H`;
- "Match case" toggle available;
- `Enter` next / `Shift + Enter` previous;
- "Replace" replaces one match at a time, "Replace All" replaces everything;
- Selecting a single line of text before opening the bar pre-fills the find box.

### 6.4 Other Bits

- The footer shows a live **character count**;
- Opening a file shows its path in the status bar;
- Text save and voice-config save/load use native system dialogs.

---

## 7. Audio Extras: Intro / Outro / Background Music

The **Audio Extras** panel sits below Voice Settings and hosts three local audio tracks:

| Track            | Playback                                                             |
| ---------------- | -------------------------------------------------------------------- |
| Intro            | Played once **before** the narration                                 |
| Outro            | Played once **after** the narration                                  |
| Background Music | Mixed **under** the narration; loops if shorter, truncated if longer |

Each track has an independent volume slider (0–100%):

- Intro / outro default to 100%;
- Background music defaults to **30%** (kept low so it never drowns the voice).

Accepted formats: MP3, WAV, OGG, FLAC, M4A, AAC, OPUS, WMA (anything the bundled ffmpeg can decode).

> Mixing is hard-clipped to ±1.0 to prevent clipping; mixing runs only when at least one track is selected, otherwise it is skipped to save time.

---

## 8. Preview

Click **Preview Selection** (after selecting text) or **Preview All Text**:

1. If the text contains no role marker at all, `[A]` is added automatically so role A speaks it;
2. The app runs the exact same pipeline as a real export (extras included) but only writes a temporary WAV under the system temp directory;
3. The **Audio Preview** dialog opens:

| Control             | Description                                             |
| ------------------- | ------------------------------------------------------- |
| Seek bar & time     | Drag to jump; shows `current / total`                   |
| Play / Pause / Stop | Basic transport controls                                |
| Volume              | Per-player volume (default 80%)                         |
| Status              | Loading / Ready / Playing / Paused / Stopped / Finished |

- Closing the dialog stops playback and releases the temporary file;
- A preview never modifies what is in the editor.

---

## 9. Generating & Exporting

### 9.1 Steps

1. In the bottom output panel click **Output File...** and pick a path (defaults to `output.<format>` in your Music folder);
2. Choose a **Format** (default **MP3**):
   - **MP3** — `libmp3lame` high-quality compression, uniformly resampled to 44.1 kHz, best compatibility;
   - **OGG** — Vorbis compression;
   - **FLAC** — lossless compression;
   - **WAV** — 32-bit float stereo, largest size, lossless;
3. Choose a **Subtitle** format — **None / LRC / SRT**. With LRC or SRT selected, a subtitle file with the same name (`output.lrc` / `output.srt`) is exported alongside the audio, see [9.5 Subtitle Export](#95-subtitle-export);
4. Click **Generate Audio**.

### 9.2 During Generation

- The status bar shows live progress (percentage + localized messages: which segment is being synthesized, retries, cache hits, pauses, beeps, mixing, encoding);
- **Stop** interrupts the job at any time (takes effect within 0.2 s) and the UI resets immediately;
- On success the output path is shown in the status bar; if a subtitle format was selected, the audio and subtitle files are written together and can be opened in any player or editor.

### 9.3 Reliability Notes (advanced users)

- **Automatic retries**: each text segment retries up to 15 times on network interruption; backoff grows from 1 s to 30 s with ±20% random jitter (fast retries for transient glitches, long waits for sustained outages);
- **Idle watchdog**: 15 seconds without audio data marks the connection as dead and triggers a retry instead of hanging forever;
- **Inter-segment cooldown**: after a retried segment, the next one waits 0.5–2 s; two consecutive clean successes relax the cooldown;
- **Triple synthesis integrity check**: every segment must simultaneously ① end with the server's finalization signal; ② match the server-declared speech end against the actual PCM duration; ③ have the server-pushed word-boundary (WordBoundary) texts tail-aligned with the source text. Any violation means "the server ended early and truncated the segment" — the segment is discarded and retried, and **a failing segment is never written to the cache**, so a truncation cannot be replayed forever by the cache;
- **Versioned cache keys**: each time the integrity logic improves, the cache-key version prefix is bumped (currently v3), invalidating any historical possibly-truncated entries automatically — no manual cleanup needed;
- **Disk cache (resume)**: segments that pass the checks are cached under `userData/tts-segment-cache` keyed by `voice|rate|volume|pitch|text`; re-running a script that failed mid-way hits the cache and only synthesizes what is missing. The cache prunes to 200 entries (LRU) once it exceeds 300;
- **Trailing silence guard**: 1 second of silence is appended to every export. Some playback chains (e.g. Bluetooth audio latency, players closing the audio device before the file finishes) cut off the last few hundred milliseconds of actual speech ("the last words are missing"); with the guard, only silence gets cut.

### 9.4 Formats & Encoders

| Format | Encoder                   | Notes                                                                                                           |
| ------ | ------------------------- | --------------------------------------------------------------------------------------------------------------- |
| MP3    | `libmp3lame` (quality q2) | lossy, small; uniformly output at 44.1 kHz (MPEG-1), the most subtitle/lyrics-sync friendly, **default format** |
| OGG    | `libvorbis` (quality q4)  |                                                                                                                 |
| FLAC   | `flac`                    | lossless                                                                                                        |
| WAV    | written directly          | IEEE 32-bit float, stereo, 24 kHz                                                                               |

Internal pipeline: Edge TTS streams MP3 → ffmpeg decodes to 24 kHz stereo 32-bit float PCM → silence and beeps are concatenated (subtitle timestamps collected at the same time) → audio extras are mixed → 1 s of trailing silence is appended → the final format is encoded (MP3 resampled to 44.1 kHz). Everything is done by the **bundled ffmpeg**; no system tools are required.

### 9.5 Subtitle Export

Subtitles can be exported together with the audio in two formats:

| Format | Use case                                                   | Role label                                   |
| ------ | ---------------------------------------------------------- | -------------------------------------------- |
| LRC    | music player lyrics panels, line-by-line karaoke scrolling | in-line prefix `【A】` (full-width brackets) |
| SRT    | standard subtitle track for video players and editors      | text prefix `[A] `                           |

How alignment works: subtitle timestamps are **not estimated from speaking speed** — they are collected during the audio **concatenation stage by counting PCM samples** (pauses, beeps, intro/outro all advance the timeline, but only speech segments produce subtitle lines), and the actual speech start/end inside each segment is located via energy detection. The result is sample-aligned with the exported audio. When an intro/outro is present, all subtitle times are shifted automatically.

Player compatibility notes:

- The LRC role prefix deliberately uses **full-width 【】** instead of angle brackets `<A>`: angle brackets are the syntax position for per-word timestamps (`<mm:ss.xx>`) in the enhanced-LRC spec, and some players parse `<A>` as a timestamp, dropping the line or corrupting its time;
- If lyrics appear out of sync in some player, first **quit and reopen the player** (some players cache an older copy of a same-named subtitle file), then cross-check with another standard player — the subtitle file itself is precisely aligned with the audio.

---

## 10. Interface Language

### 10.1 Built-in Languages

The app ships **9 languages**: English, Simplified Chinese, Traditional Chinese, French, German, Spanish, Russian, Japanese and Arabic.

### 10.2 Switching & Persistence

- Language switching lives in the system menu's **"Language"** menu (between "Edit" and "Settings");
- The menu lists the 9 languages as radio items; the active one is checked;
- Selecting one applies **immediately** and **persists** across restarts;
- If you have never chosen one, the app **follows the system language**.

### 10.3 RTL Layout

Arabic is written right-to-left. Choosing Arabic switches the entire UI (menus, panels, editor) to an RTL layout.

> Changing the language rebuilds the native menus instantly; the rest of the UI refreshes via the renderer's reactive locale.

---

## 11. Automatic Updates

### 11.1 When Checks Happen

- About **5 seconds after launch** a silent check runs: if a new version exists a "New version available" dialog is shown; if not, it stays quiet;
- Use **Help → Check for Updates** anytime: if you are already up to date, a message **explicitly tells you so**; a new version shows the same confirmation dialog.

### 11.2 Update Flow

1. When a new version is found, a "New version available" dialog appears (with the new version number) and offers three choices:
   - **Install now**: the download starts with progress shown; once finished you are prompted to install — the update installs on **app quit**;
   - **Remind later**: nothing is downloaded this time; you are asked again after the next startup check;
   - **Skip this version**: the version number is persisted; the startup check stays quiet for it, while a **higher version** still prompts normally. **Help → Check for Updates** is a manual action and always gives a result, ignoring the skip preference;
2. The update download only starts after your confirmation (nothing is silently fetched in the background);
3. You may also postpone the install and let it complete on the next restart.

### 11.3 Update Sources

- **Source order**: GitHub Releases is probed first by default; systems with a Simplified Chinese locale (`zh-CN` / `zh-Hans*`) probe **GitCode first** instead — such systems are mostly in mainland China, where direct GitHub access is unstable and installer downloads are slow;
- **Fallback**: the other platform (fallback works both ways; probe timeout ≈ 3.5 s).

> Updates are only pulled from these official sources. Do not install builds from third-party sites.

---

## 12. Keyboard Shortcuts

| Shortcut                   | Action                                    |
| -------------------------- | ----------------------------------------- |
| `Ctrl/Cmd + O`             | Open a text file                          |
| `Ctrl/Cmd + S`             | Save the text                             |
| `Ctrl/Cmd + Shift + O`     | Load voice config (JSON)                  |
| `Ctrl/Cmd + Shift + S`     | Save voice config (JSON)                  |
| `Ctrl/Cmd + Z`             | Undo                                      |
| `Ctrl/Cmd + Y`             | Redo                                      |
| `Ctrl/Cmd + X` / `C` / `V` | Cut / Copy / Paste                        |
| `Ctrl/Cmd + F`             | Find (open the find bar)                  |
| `Ctrl/Cmd + H`             | Replace (open replace mode)               |
| `Alt + F4`                 | Quit (Windows/Linux)                      |
| `F1`                       | Open the Help dialog                      |
| `F12`                      | Toggle DevTools (development builds only) |

Inside the find/replace inputs: `Enter` next, `Shift + Enter` previous, `Esc` close.

---

## 13. FAQ

**Q1: Is internet access really required?**

By default, yes: the built-in voices are synthesized by Microsoft's online Edge service, and the local app only parses, assembles and encodes. Offline is optional — after downloading models in **Settings → Offline Engine** (see [5.4](#54-offline-engine-piper-models)), the bundled Piper engine can synthesize entirely locally; with the "Offline only" strategy your text never leaves the machine.

**Q2: It says "Role X has no voice selected". What do I do?**

Open Voice Settings and assign a voice to that role. Each role is configured independently; any role you use must have a voice. Unused roles may stay empty.

**Q3: Will generation fail on a flaky network?**

Not immediately. Each segment retries up to 15 times with jittered backoff, and completed segments are cached. After the network recovers, re-running the script resumes from the breakpoint, usually completing fine.

**Q4: I hit Stop halfway. Can I continue?**

Cached segments are kept. Re-running the same script (same text and settings) will hit the cache for completed parts and only synthesize the rest.

**Q5: Where is the cache, and does it grow forever?**

Under the system's app-data directory (`userData/tts-segment-cache`). Once it exceeds 300 entries it prunes to 200 (oldest first). No manual cleanup needed.

**Q6: Will mixing clip?**

No. Every overlay (BGM, gain scaling) is hard-clipped to ±1.0. Keeping BGM around 30% gives the cleanest result.

**Q7: Whose voice is this?**

It is the neural voice you selected from Microsoft Edge's TTS catalog (e.g. `en-US-AriaNeural`). Different roles with different voices produce a multi-person conversation.

**Q8: Can I play exported audio offline later?**

Yes. Exports are standard audio files playable anywhere.

**Q9: How do I share my role settings with someone?**

Click "Save Config" in Voice Settings, send the JSON file, and the other person clicks "Load Config".

**Q10: "Check for updates" failed?**

Auto-update depends on GitHub or GitCode reachability. Try again later or use Help → Check for Updates manually. This never affects locally exported files.

**Q11: The exported LRC lyrics are out of sync with the audio?**

Subtitle timestamps are sample-aligned to the audio at generation time (verified against the waveform per segment within ±20 ms). If a particular player shows them out of sync, there are usually two causes:

1. **The player cached an old subtitle**: after regenerating, fully quit and reopen the player so it re-reads `output.lrc`;
2. **The player's lyrics engine itself is buggy**: some players (e.g. deepin-music) have timing issues in their lyrics parsing — cross-check with another standard player (NetEase Cloud Music, VLC, etc.); if the others are in sync, it is that player's problem.

Also note the LRC role prefix uses full-width 【A】 instead of `<A>`, because angle brackets are parsed as per-word timestamps by some players, which drops the whole line.

**Q12: How do I use a 5th (or more) role?**

A–D are enabled by default. Click "Add Role" in the Voice Settings panel to enable E, F, … up to 15 roles (A–O); the button is disabled with a hint once the cap is reached. Click "Remove Role" to remove an added role (the default A–D cannot be removed). New roles show up in the editor toolbar ("More Roles" dropdown) and in the marker syntax; their settings and the enabled set persist across restarts. Loading a config that contains E–O also auto-expands to those roles.

**Q13: Are my cloud / Azure credentials secure?**

Credentials entered in Settings → Cloud Speech Services are encrypted at rest via Electron `safeStorage` (the OS keychain) before being written to disk — they never appear in plaintext in config files; only the enable switches are kept as plaintext booleans. The Azure subscription key is encrypted the same way; only the Azure enable flag / region / custom endpoint stay as plaintext. When `safeStorage` is unsupported it falls back to plaintext, and a failed decrypt is treated as a historical-plaintext migration.

**Q14: How do tone tags work?**

Mark a span of text with `[happy]`, `[sad]`, `[angry]`, `[gentle]`, `[excited]`, or `[calm]`, and close it with `[/tone]` (without a close tag it continues to the next tone tag or end of text). The tone is folded into rate / volume / pitch offsets applied on top of the current role's parameters, and works with every engine (Edge / Piper / cloud providers). On Azure, when the selected voice advertises the matching style in its `StyleList`, the tone renders natively as SSML `<mstts:express-as>` (`cheerful` / `sad` / `angry` / `gentle` / `excited` / `calm`); otherwise it falls back to the prosody offset, so the delivery never goes flat/neutral. You can also use the tone picker + "Insert tone" button in the editor toolbar.

---

## 14. Troubleshooting

| Symptom                                                | Likely cause                                                                                                                                     | Fix                                                                                                                              |
| ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------- |
| "Cannot connect" on startup                            | No network / system proxy off                                                                                                                    | Check the network and proxy; the app needs Edge TTS and update sources                                                           |
| "Edge TTS server error (5xx)" while generating         | Temporary Microsoft-side failure or regional issue                                                                                               | Retry later (backoff is automatic); try another network if it persists                                                           |
| A role's voice is unclear                              | Voice or settings mismatch                                                                                                                       | Tune that role's volume/rate; lower BGM volume if it competes                                                                    |
| "Failed to load extra audio"                           | Unsupported format or corrupt file                                                                                                               | Retry with a common format (MP3/WAV) or re-encode first                                                                          |
| Cached audio seems stale                               | Settings changed → cache key changed                                                                                                             | Expected behavior; no cleanup needed, LRU prunes automatically                                                                   |
| Lyrics/subtitles out of sync with audio                | The player cached an old subtitle file, or its lyrics engine is buggy                                                                            | Fully quit and reopen the player; or cross-check with a standard player (NetEase Cloud Music, VLC, etc.)                         |
| Menus switch back to the system language               | Locale preference reset / first launch                                                                                                           | Re-pick it in the Language menu; the choice persists                                                                             |
| Cloud voices don't show / "credentials not configured" | Not enabled in Settings → Cloud Speech Services, or credentials failed the connection test; or you're in "Offline only" mode                     | Enable the provider, verify credentials and click Test Connection; make sure the offline strategy is not "Offline only"          |
| Azure voices don't show / Azure synthesis fails        | Azure not enabled in Settings → Cloud Speech Services, or the key + region/endpoint failed the connection test; or you're in "Offline only" mode | Enable Azure, verify the key and region/endpoint and click Test connection; make sure the offline strategy is not "Offline only" |
| Need environment info to report an issue               | —                                                                                                                                                | Open Help → Diagnostics to copy version / platform / binary paths / cache / model list in one click                              |

---

# Part II — Developer Guide

## 15. Project Structure

```
tts_multivoice_audio_generator/
├── src/
│   ├── main/                 Electron main process
│   │   ├── index.ts          App lifecycle, main window, startup init
│   │   ├── ipc.ts            IPC handlers: dialogs, config import/export, cloud voices/credential tests, diagnostics, agreement quit
│   │   ├── ttsService.ts     Synthesis pipeline: parse → synthesize → subtitles → mix → encode
│   │   ├── tts/              TTS submodules
│   │   │   ├── provider/             TTS provider abstraction (interface + edgeTtsProvider / piperProvider)
│   │   │   ├── cloud/                Cloud TTS providers (google / xfyun / volc providers + catalogs + proxy)
│   │   │   ├── azure/                Azure Speech provider (replaces the Edge default when enabled) + catalog + endpoint resolution
│   │   │   ├── piper/                Piper offline engine (catalog / locate / model management)
│   │   │   ├── voiceCatalog.ts       Edge voice list cache (fetch once, process-cached); Azure voices/list is fetched live in ttsService when Azure is enabled
│   │   │   ├── segmentCache.ts       Segment PCM disk cache (resume/LRU, versioned keys v3)
│   │   │   └── segmentSynthesizer.ts Per-segment streaming synthesis, retries, watchdog, integrity checks
│   │   ├── subtitles.ts      Subtitle generation (LRC/SRT, aligned by PCM sample counting)
│   │   ├── audioProcessor/   PCM math + ffmpeg decode/encode (index/types/pcmOps/ffmpegOps)
│   │   ├── diagnostics.ts    Help → Diagnostics data collection (version/platform/binaries/cache/models)
│   │   ├── debug.ts          Unified EDGE_TTS_DEBUG switch (synthesis source + sample count logging)
│   │   ├── ffmpegResolver.ts Runtime ffmpeg path resolution (packaged/dev/PATH)
│   │   ├── updater.ts        electron-updater glue: event forwarding, silent/manual checks, prompt gating
│   │   ├── updatePrompt.ts   "Skip this version" decision (pure function, unit-testable)
│   │   ├── updateFeed.ts     Feed probing (pure logic, mockable for unit tests)
│   │   ├── menu.ts           Localized application menu (File/Edit/Language/Settings/Help)
│   │   └── settings.ts       Typed electron-store settings (role settings, active roles, cloud / azure credentials, output, locale, agreement, skipped version, etc.)
│   ├── preload/
│   │   └── index.ts          contextBridge API exposed as window.api
│   ├── renderer/             Vue 3 renderer
│   │   ├── index.html
│   │   └── src/
│   │       ├── main.ts       Bootstrap: apply persisted locale, then mount
│   │       ├── App.vue       Root component: state, agreement gate, update events, role add/remove & persistence
│   │       ├── components/   TextEditor, RoleSettings, AudioExtrasPanel,
│   │       │                 OutputPanel, PreviewDialog, AgreementDialog,
│   │       │                 CloudProvidersDialog, OfflineEngineDialog, UpdateDialog
│   │       └── composables/  useI18n (reactive locale + RTL)
│   └── shared/               Shared by main and renderer (no Electron deps)
│       ├── types.ts          Request/response types and RendererApi contract
│       ├── ipc.ts            IPC channel names (single source of truth)
│       ├── textParser.ts     Marker parser (roles A–O + tone tags)
│       ├── toneRender.ts     Tone → native SSML mapping + Azure SSML builder (Electron-free, unit-tested)
│       ├── voiceGroups.ts    Voice grouping/sorting
│       ├── voiceDisplay.ts   Localized voice display names
│       └── i18n/             i18n core (index/buildLocaleNames/types) + 9 locale packs
├── tests/                    vitest unit tests (19 files / 243 cases)
├── e2e/                      Playwright + Electron UI automation (4 specs / 14 cases)
├── patches/                  patch-package patches (edge-tts-universal endpoint fix)
├── scripts/
│   ├── download-ffmpeg-binaries.mjs   Download cross-platform ffmpeg
│   ├── download-piper-binaries.mjs    Download cross-platform Piper engine binaries
│   ├── sync-piper-catalog.mjs         Sync Piper model catalog from the official source (--dry-run / --check)
│   ├── package-dist.mjs               Per-arch packaging (extraResources workaround)
│   └── publish-gitcode.mjs            Mirror assets to GitCode Release
├── .github/workflows/
│   ├── ci.yml                typecheck / lint / test / e2e
│   └── release.yml           v* tag triggers three-platform release (build-linux-win + build-mac jobs)
├── electron-builder.yml      Packaging config
├── electron.vite.config.ts   electron-vite config
└── package.json
```

## 16. Technology Stack

| Layer                 | Technology                                                                                               |
| --------------------- | -------------------------------------------------------------------------------------------------------- |
| Framework             | Electron 39, electron-vite 5                                                                             |
| Renderer              | Vue 3.5 (Composition API + `<script setup>`), TypeScript 5.9                                             |
| Synthesis             | `edge-tts-universal` (Edge online), Piper (offline), Google / iFlytek / Volcengine (cloud TTS, optional) |
| Credential encryption | Electron `safeStorage` (OS keychain) encrypts cloud-provider credentials at rest                         |
| Dependency patching   | `patch-package` (postinstall applies `patches/`, fixes the edge-tts endpoint)                            |
| Audio                 | `ffmpeg-static` (bundled ffmpeg binary)                                                                  |
| Persistence           | `electron-store`                                                                                         |
| Updates               | `electron-updater`                                                                                       |
| Tests                 | `vitest` (unit) + `@playwright/test` (E2E, driving Electron)                                             |
| Static checks         | ESLint 9 + Prettier + TypeScript strict (`noUnusedLocals`)                                               |

## 17. Requirements & Local Development

### 17.1 Prerequisites

- Node.js `^20.19 || >=22.12` (LTS recommended)
- npm
- Network access to Microsoft Edge TTS for synthesis

### 17.2 Install & Run

```bash
npm install
npm run dev
```

- `npm run dev` starts the electron-vite HMR dev environment;
- Auto-update is **disabled in dev** (skipped unless `app.isPackaged`);
- No manual ffmpeg needed in dev — `ffmpeg-static` downloads the current platform's binary during `npm install`.

### 17.3 Useful Scripts

```bash
npm run dev          # dev run (HMR)
npm run typecheck    # tsc (main/preload) + vue-tsc (renderer), no emit
npm run lint         # ESLint
npm run format       # Prettier write
npm test             # vitest unit tests
npm run test:e2e     # electron-vite build + Playwright Electron UI automation
npm run build        # typecheck + electron-vite build (output in out/)
```

## 18. Unit & UI Automated Tests

### 18.1 Unit Tests (vitest)

Tests use **vitest** 4.x with the config in `vitest.config.mts` (Node environment, pure-logic `tests/` only). Currently **19 test files, 243 tests**, all passing:

```bash
npm test
```

Coverage:

| Module                                                                | What is covered                                                                                                                                                                                                       |
| --------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `textParser`                                                          | Marker parsing, role switching (A–O), tone tags, pauses, beeps, edge cases (`[X]` kept as text, empty input, consecutive markers)                                                                                     |
| `roleIds`                                                             | Role constants A–O, default-enabled set (A–D), max count (15) and add/remove boundaries                                                                                                                               |
| `applyTone`                                                           | Six tones → rate/volume/pitch offset folding, superposition & clamping, nesting precedence                                                                                                                            |
| `voiceGroups`                                                         | Language-first grouping/sorting, same-language merge, stable order                                                                                                                                                    |
| `voiceDisplay`                                                        | Person/region/gender formatting and fallbacks                                                                                                                                                                         |
| `audioProcessor`                                                      | Silence, beep with fades, PCM concat, loop-to-length, mixing hard-clip, gain scaling                                                                                                                                  |
| `subtitles`                                                           | LRC / SRT formatting, timestamp format and rollover, role prefixes (【A】 / [A]), line folding, empty-input edges                                                                                                     |
| `tts/segmentCache` + `tts/segmentSynthesizer`                         | Segment cache key stability (incl. version prefix), backoff table ±20% jitter, stop interruption, inter-segment cooldown state machine, word-boundary spoken-tail alignment check                                     |
| `tts/piper/*` (piperModels / piperProvider / piperStrategy)           | Model catalog validation, multi-speaker default speaker, offline-strategy source selection                                                                                                                            |
| `tts/cloud/*` (googleProvider / xfyunProvider / volcProvider / proxy) | Request construction, catalog parsing, proxying and retries for the three cloud providers                                                                                                                             |
| `toneRender`                                                          | Tone → Azure `style` mapping (`cheerful`/`sad`/`angry`/`gentle`/`excited`/`calm`), `StyleList` capability gating (falls back to `applyTone` when the style is unsupported), Azure SSML construction with XML escaping |
| `tts/azure/*` (azureProvider)                                         | Endpoint resolution (global `*.microsoft.com` vs. China `*.azure.cn`, custom-endpoint precedence) and Azure connection-test wiring                                                                                    |
| `ttsService`                                                          | Synthesis pipeline orchestration and segment scheduling                                                                                                                                                               |
| `updatePrompt`                                                        | Per-version persistence semantics of "skip this version"; manual checks ignoring the skip preference                                                                                                                  |
| `updateFeed`                                                          | Simplified-Chinese locale → GitCode-first source order, GitHub-first elsewhere, two-way fallback (incl. HTML-page detection), dual-source failure, platform → latest*.yml mapping                                     |

Design rule: core business logic is extracted into **Electron-free pure functions/classes** (e.g. `updateFeed.ts`, the backoff helpers in `tts/segmentSynthesizer.ts`) so it can be unit-tested with injected mocks.

### 18.2 UI Automated Tests (Playwright + Electron)

The **@playwright/test** `_electron` driver launches the `electron-vite build` output in `out/` directly — no browser download required. Config: `playwright.config.ts`; specs: `e2e/`; currently **4 spec files, 14 tests**:

```bash
npm run test:e2e
```

Coverage:

| Spec                           | What is covered                                                                                                                                                                         |
| ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `e2e/agreement.spec.ts`        | First-run agreement dialog shown; ESC / mask click cannot bypass it; decline quits the app; relaunch re-prompts unless "do not show again" is checked (then the main UI opens directly) |
| `e2e/language.spec.ts`         | Native Language menu switching (clicked programmatically via the main-process Menu API), live UI text switch, preference restored after relaunch                                        |
| `e2e/editor-markers.spec.ts`   | Inserting role tags `[A]`–`[O]` (incl. "More Roles"), tone-tag insertion, custom millisecond pauses, beep `[R]`, quick pauses, and mixing tags with typed text                          |
| `e2e/offline-strategy.spec.ts` | Voice dropdown and synthesis behavior switching across the three offline strategies (online first / online only / offline only)                                                         |

Implementation notes:

- Every test uses an isolated temporary `--user-data-dir` (electron-store `config.json` lives there); relaunch tests reuse the same directory to verify persistence, never touching real settings.
- Selectors rely on `data-testid` attributes (e.g. `script-editor`, `agreement-accept`, `insert-role-A`) and stay valid in every UI language.
- Tests run serially (1 worker); on a headless Linux (CI) they run under Xvfb: `xvfb-run --auto-servernum npm run test:e2e`.
- On failure, Playwright traces and the HTML report are kept (`test-results/`, `playwright-report/`; both gitignored).

> These UI tests caught a real defect: renderer IPC subscriptions were originally registered after `await listVoices()` (a network call), so a language switch broadcast was lost until the voice list returned. All subscriptions are now registered synchronously in `onMounted`.

## 19. Building & Packaging

### 19.1 Base Build

```bash
npm run build             # typecheck + bundle JS into out/
npm run build:unpack      # unpacked app into dist/ (fast local test)
```

### 19.2 Platform Installers

```bash
npm run build:linux       # AppImage + deb + rpm (x64 + arm64)
npm run build:win         # NSIS installers (x64 + arm64; Wine used on Linux)
npm run build:mac         # DMG (must run on macOS; no longer produces a zip)
npm run build:all         # linux + win + mac (used by CI releases)
```

Platform notes:

- Every `build:*` has a `pre` hook that runs `prepare:ffmpeg && prepare:piper`, downloading all target-platform ffmpeg binaries (Linux x64/arm64, Windows x64, macOS x64/arm64, ~320 MB total) and the Piper engine binaries into `resources/` (git-ignored); set `FFMPEG_BINARIES_URL` to use a mirror when GitHub is slow (the script also falls back to npmmirror automatically);
- Windows on ARM has no official ffmpeg: the arm64 package ships the x64 `ffmpeg.exe` (runs via Windows 11 on ARM's x64 emulation); if missing, the app falls back to a system `ffmpeg` on PATH;
- macOS produces DMG only (no zip since v2.0.9); DMG creation and signing/notarization must run on macOS;
- `electron-builder.yml` sets `publish.provider` to GitHub; local builds always use `--publish never` to avoid accidental uploads.

### 19.3 Why a Per-Arch Script?

`scripts/package-dist.mjs` exists because `extraResources` is a static config that cannot point to different ffmpeg directories per architecture in a single x64+arm64 run. It stages `resources/ffmpeg/<triplet>` into `resources/.ffmpeg-stage-<platform>/`, generates a temporary config whose `extraResources` points there, invokes electron-builder per architecture, then cleans up.

## 20. How Auto-Update Works

### 20.1 Module Split

- `src/main/updateFeed.ts` (pure logic): decides the right `latest*.yml` for the current platform, picks the source order (GitCode first for Simplified-Chinese locales, GitHub first otherwise), probes the primary feed, resolves the latest GitCode tag, and builds its feed base;
- `src/main/updatePrompt.ts` (pure logic): `shouldPromptUpdate` decides whether a newly found version triggers the dialog — manual checks always prompt; during a silent startup check, "skip this version" only suppresses the skipped version itself, a higher version still prompts;
- `src/main/updater.ts` (Electron glue): enabled only when `app.isPackaged`; feed resolution is **lazy** — the reachable source is probed at check time and cached for 10 minutes, so IPC handlers exist even when neither source is reachable at startup; the GitCode feed carries an empty `Private-Token` header (the WAF rejects electron-updater's default `noCache` query and HEAD requests); `autoDownload = false` — a new version first goes through the renderer-side confirmation dialog, and `downloadUpdate` is only called after the user picks "Update Now"; events are forwarded to the renderer with silent vs. manual checks distinguished — failure prompts funnel through a single path and appear **only for manual checks** (electron-updater's own `error` event is only logged, since it fires alongside the rejected promise); as a defensive fallback, a check that throws on the primary source retries once on the other source before reporting failure.

### 20.2 Events & IPC

The renderer subscribes via `onUpdateEvent`:

| Event               | Payload                                        | UI behavior                                                                                                                  |
| ------------------- | ---------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `checking`          | —                                              | "Checking for updates..."                                                                                                    |
| `available`         | version / releaseDate                          | Pop the UpdateDialog (Update Now / Remind Later / Skip This Version)                                                         |
| `not-available`     | version / manual                               | Show "already up to date" **only when manual**                                                                               |
| `download-progress` | percent / bytesPerSecond / total / transferred | Show download progress                                                                                                       |
| `downloaded`        | version                                        | Offer restart-to-install                                                                                                     |
| `error`             | manual                                         | "Check failed" prompt, shown **only when manual** (silent startup failures stay quiet); details stay in the main-process log |

- Renderer-invokable update IPC: `update:check` (manual check), `update:download` (triggers the download after dialog confirmation), `update:skip-version` (persists "skip this version"), `update:install` (quit and install);
- The error payload is intentionally **not forwarded verbatim**, so HTML/stacks never leak into the UI;
- `update:install` calls `quitAndInstall(false, true)` — user-confirmed quit, install, restart.

### 20.3 Feed Resolution

1. Pick the platform manifest: `win → latest.yml`, `mac → latest-mac.yml`, `linux → latest-linux.yml`;
2. Pick the source order: Simplified-Chinese locales (`zh-CN` / `zh-Hans*`, from `app.getLocale()`) probe **GitCode first** (such systems are mostly in mainland China), everything else probes **GitHub first**;
3. Probe the primary feed (3.5 s timeout, `Range: bytes=0-0`). GitHub: `/releases/latest/download/<file>`; GitCode: the public API resolves the latest `tag_name` first, then `/releases/download/<tag>/<file>` is probed — requests carry an empty `Private-Token` header because the WAF answers HEAD and `noCache` requests with 401/404;
4. Primary unreachable (or serving an HTML error page) → probe the other source;
5. If both fail, skip the check for this run (no requests to invalid endpoints);
6. Successful resolutions are cached for 10 minutes; at check time, if electron-updater still throws on the primary source, the updater excludes that base, re-resolves and retries once on the other source before reporting failure.

## 21. Adding a Language

### 21.1 Locale Pack Structure

UI strings live in `src/shared/i18n/locales/<locale>.ts`, a typed object:

- `messages`: UI copy (menus, buttons, statuses, errors) with dotted keys;
- `voices.voiceNames`: localized voice names keyed by short name;
- `voices.localeNames`: localized region names keyed by locale;
- `voices.gender`: gender terms;
- `voices.displayPattern`: display template (`{name} - {region} - {gender}`).

`en-US` is the fallback pack — any missing key automatically falls back to English, so the UI never shows an empty string.

### 21.2 Adding a New Language

1. Copy `locales/en-US.ts` to `locales/xx-XX.ts` and translate `messages` (and voice terms);
2. In `src/shared/i18n/index.ts`:
   - Import the new pack;
   - Add it to `LOCALE_PACKS` (exact match) and `LANGUAGE_PREFIX_PACKS` (prefix fallback);
   - Add an entry in `availableLocales()` (native self-name);
   - If it is an RTL language, extend `isRtlLocale()`;
3. Run typecheck — locale packs are strongly typed.

### 21.3 Language Switch Flow (native menu)

- The "Language" menu is handled by `changeLocale` in `src/main/menu.ts`:
  1. `setSetting('locale', code)` persists it;
  2. `setLocale(code)` updates the main-process i18n;
  3. `buildMenu()` rebuilds the native menus;
  4. `locale:changed` is broadcast over IPC;
- The renderer's `useI18n` listens and calls `applyLocaleLocal(code)` — updating the shared `localeRef` and `<html dir>`;
- On startup, `renderer/main.ts` reads `getSetting('locale')` first so the UI never flashes the system language.

## 22. Release Process

### 22.1 CI & Pre-flight

- On pushes to `main` or PRs, `.github/workflows/ci.yml` runs `typecheck`, `lint`, `npm test` and the Electron E2E suite under Xvfb (`npm run test:e2e`);
- Before releasing, ensure locally: `npm run typecheck && npm run lint && npm test && npm run test:e2e` all pass.

### 22.2 Automated Release (recommended)

1. Tag and push:

   ```bash
   git tag v2.0.x
   git push origin v2.0.x
   ```

2. `.github/workflows/release.yml` then (split into two jobs):
   - `build-linux-win` (Ubuntu): `npm ci`, then builds the full Linux + Windows installer set + blockmaps + `latest.yml` / `latest-linux.yml`, and publishes to GitHub Release;
   - `build-mac` (macOS, depends on the previous job): builds the macOS DMG and backfills the already-published Linux/Windows assets alongside it (macOS artifacts are DMG-only since v2.0.9, no zip);
   - Publishes to GitHub Release via `softprops/action-gh-release`;
   - If `GITCODE_TOKEN` is configured: pushes the tag to GitCode and runs `node scripts/publish-gitcode.mjs` to mirror assets (including `.dmg`; existing assets are skipped — GitCode does not support overwrite);
   - Gitee (per-file 100 MB limit) must be released manually with a source archive that points to GitHub/GitCode for downloads.
3. The Actions UI also supports re-running the workflow against an **existing tag** to backfill missing assets.

### 22.3 Manual Local Release (no CI)

```bash
npm run build:linux
npm run build:win
npm run build:mac            # DMG, must run on macOS

GITCODE_TOKEN=xxx npm run release:gitcode   # mirror to GitCode
```

Before release, verify that `electron-builder.yml`'s `artifactName` matches the `latest*.yml` contents (paths inside the yml are relative to the feed base).

### 22.4 Changelog

Each release prepends a section to `UPGRADE.md` / `UPGRADE_CN.md` (categorized: New features / Bug fixes / Security / Engineering / License changes) in sync with the version number.

---

# Appendix

## A. Useful Links

| Resource                   | URL                                                          |
| -------------------------- | ------------------------------------------------------------ |
| Project homepage (AtomGit) | https://atomgit.com/pollybird/tts_multivoice_audio_generator |
| GitHub mirror              | https://github.com/pollybird/tts_multivoice_audio_generator  |
| Releases / downloads       | Release pages on each platform                               |
| Company website            | https://www.tzzhy.cn/                                        |

## B. License & Copyright

- **License**: GNU Affero General Public License v3.0 (AGPL-3.0-only). The project links `edge-tts-universal` (AGPL-3.0), so the app as a whole is released under AGPL; it also bundles a GPL build of FFmpeg (GPL-3.0-or-later), whose source is available at https://ffmpeg.org/download.html#get-sources.
- **Copyright**: © 2026 Taizhou Jiangyan Zhongyu Information Technology Co., Ltd. All rights reserved.
- Speech synthesis is provided by Microsoft's online Edge speech service; this project is an independent client and is not affiliated with, sponsored by, or endorsed by Microsoft.
- The full open-source attribution list is shown in-app under **Help → About**.

---

## C. Version History

| Version | Highlights                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| v2.0.11 | **Azure → Edge → Piper degradation**: when Azure is the active online engine and a segment fails after retries, it degrades to Edge (same Microsoft neural voices, still online) before falling back to the offline Piper engine, preserving natural online speech as long as possible (Azure-only, since other cloud voices have no Edge equivalent); **pause markers `[n]` clamped to 10–10000 ms** at parse time (matching the editor limits), fixing a crash from pasted out-of-range pauses such as `[9999999999]`; new `tts.edgeFallback` i18n key in all 9 packs; 4 new pause-clamp unit tests, suite up to 246                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| v2.0.10 | **Azure Speech** can replace the default Edge online engine + voice catalog (Settings → Cloud Speech Services; 31 global + 3 China/21Vianet regions auto-resolve to `*.tts.speech.azure.cn`, custom endpoint takes precedence; live `voices/list` with `StyleList`); six tone tags render natively as Azure SSML `<mstts:express-as>` when the voice's `StyleList` supports the style, otherwise falling back to prosody offsets; subscription key encrypted at rest via `safeStorage`; retries capped at 3 with an isolated `azure` cache dimension. Role cap raised from 4 to **15 (A–O)**, A–D still enabled by default; `RoleId`/constants/textParser/editor highlighting all cover A–O; Role Settings switched to a grid layout with "Add Role / Remove Role" buttons (disabled with a hint at the 15 cap); editor toolbar gains a "More Roles" dropdown to insert E–O; `activeRoleIds` and `roleSettings` persist across restarts; loading a config with E–O auto-expands the role list; i18n gains `roles.*`; new `tests/roleIds.test.ts` / `tests/toneRender.test.ts` / `tests/azureProvider.test.ts`, unit tests up to 243 |
| v2.0.9  | Cloud-provider credentials are now encrypted at rest via Electron **`safeStorage` (OS keychain)** (transparent encrypt/decrypt in getSetting/setSetting; enable switches stay plaintext; falls back to plaintext when unavailable; a failed decrypt is treated as a historical-plaintext migration; empty strings are not encrypted); removed the accidentally-installed `build` dependency; **macOS artifacts changed from zip to dmg**, release workflow split into `build-linux-win` + `build-mac` jobs                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| v2.0.8  | Added three cloud TTS providers (**Google / iFlytek / Volcengine**), configured via the **Settings → Cloud Speech Services** dialog (enable switch + fields + one-click connection test); enabled voices appear in role dropdowns as an optgroup (`google:`/`xfyun:`/`volc:` prefixes), sharing the synthesis pipeline and disk cache, paid-API failures retried up to 3 times, cloud voices hidden in offline-only mode; added **tone tags** `[happy][sad][angry][gentle][excited][calm]…[/tone]` (nestable, folded into prosody offsets applied on top of role settings and clamped to the slider range, works with every engine); editor toolbar gains a tone picker + insert-tone button with dedicated highlighting; Edge TTS endpoint migration fixed via patch-package; Windows installer self-signed code signing (SHA-256 + DigiCert RFC3161 timestamp)                                                                                                                                                                                                                                                                    |
| v2.0.7  | New **Help → Diagnostics** native dialog (version/platform/FFmpeg·Piper paths/eSpeak dir/cache usage/downloaded models, Copy button, localized in 9 languages); unified `EDGE_TTS_DEBUG=1` switch (per-segment synthesis source + sample count logging); Piper multi-speaker models default to `--speaker 0`; offline synthesis passes raw PCM straight through; new `scripts/sync-piper-catalog.mjs` (`--dry-run`/`--check`); hardened model downloads (`.part` + Range + mirror fallback + MD5/magic-number validation + resumable UI + cleanup on delete); `audioProcessor` split into a directory; new offline-strategy E2E specs and vitest cases                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| v2.0.6  | **Offline engine** (bundled Piper TTS: curated one-model-per-language catalog covering 53 language families, mirror-first downloads with size validation, **Settings → Offline Engine** dialog; three strategies — online first / online only / offline only, with offline-only voice dropdowns switching to local models); **check-update hardening** (lazy feed resolution with TTL cache, GitCode WAF HEAD-401 workaround via an empty token header, automatic fallback to the other source on failure, error prompt only for manual checks); fixed downloaded offline models still showing "not downloaded" (double-extension path bug)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| v2.0.5  | **Synchronized subtitles** (LRC / SRT subtitles generated alongside the audio, timestamps sample-aligned via PCM sample counting; LRC role prefixes use full-width 【】 so they are never mistaken for word-by-word time tags); **update confirmation dialog** (a newly found version pops a three-way dialog: Update Now / Remind Later / Skip This Version, persisted per version, `autoDownload` disabled); **TTS provider abstraction** (`tts/provider/` interface + default implementation injected, an extension point reserved for offline engines); default export format changed to MP3 with uniform 44.1 kHz output; triple synthesis integrity check (adds the word-boundary spoken-tail alignment criterion, cache keys versioned to v3); 1 second of trailing silence appended; fixed the Generate button not restoring after stopping a task                                                                                                                                                                                                                                                                          |
| v2.0.4  | **TTS main-process modularization** (`ttsService.ts` split into `voiceCatalog` / `segmentCache` / `segmentSynthesizer` modules, public API unchanged); **Playwright/Electron E2E tests** (9 cases: agreement gate, language menu, marker insertion) with Xvfb in CI; fixed App.vue IPC subscriptions being registered after `await listVoices()` (language-switch broadcast could be lost); bilingual Issue / PR templates and Code of Conduct; README badges + product screenshot                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| v2.0.3  | **Persisted language switching** (editor dropdown replaced by the "Language" menu radio items; choice saved); **first-launch User Agreement gate** (mandatory modal, persisted with "Do not show again"); **manual check feedback** ("already up to date" only for manual checks, silent startup check stays quiet); feed probing extracted into a mockable pure module (15 tests); CI (typecheck/lint/test) and automated release workflows; GitCode mirror script (`scripts/publish-gitcode.mjs`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| v2.0.2  | **Auto-update** (GitHub primary + GitCode fallback); **runtime language switching** (editor dropdown in v2.0.2, moved to the native menu in v2.0.3); **Arabic (RTL) and Traditional Chinese**; fixed update-error content leaking into the status bar; agreement clause 4 aligned with AGPL-3.0                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| v2.0.1  | Fixed hard-coded Chinese "已停止" in the preview dialog; `readAudioFile` IPC now validates an audio-extension allowlist; introduced vitest unit tests; full Prettier pass                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| v2.0.0  | Audio extras (intro/outro/BGM); maximized window by default; cross-platform dual-arch builds (Win NSIS / macOS DMG+ZIP / Linux AppImage+deb+rpm); bundled ffmpeg                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |

Full changelogs live in `UPGRADE.md` / `UPGRADE_CN.md` at the repository root.

---

_This manual is written against v2.0.11. On-screen labels follow the selected language; wording may differ from the screenshots described here._
