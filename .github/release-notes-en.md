# TTS Multi-Voice Audio Generator v2.0.10

## New Features

- **Role cap raised to 15 (A–O)** — speaking roles expanded from a fixed 4 (A–D) up to 15 (A–O), with A–D still enabled by default. The right-side Voice Settings panel switches to a grid layout with **Add Role / Remove Role** buttons (adding is disabled with a hint once the cap of 15 is reached); the editor toolbar gains a **More Roles** dropdown for quickly inserting E–O markers, and the editor highlights A–O markers uniformly.
- **Role config persisted across restarts** — the enabled role set (`activeRoleIds`) and each role's voice / rate / volume / pitch (`roleSettings`) are saved to the config file and restored automatically on restart.
- **Configs auto-expand on load** — loading a config file that references extra roles (E–O) expands the role list to them automatically instead of requiring manual adds.
- **Azure Speech replaces the default online engine** — under **Settings → Cloud Speech Services**, enable Azure Speech with your own subscription key (31 global regions + 3 Azure China / 21Vianet regions: `chinaeast2` / `chinanorth2` / `chinanorth3`, plus an optional custom endpoint). Once enabled, the default online provider and voice catalog switch from Edge to Azure (voices are fetched live via the `voices/list` API, each carrying its `StyleList`); when not configured, behavior is unchanged, and a failed Azure voice-list fetch falls back to the Edge list. A one-click **Test connection** validates the key end-to-end.
- **Native tone rendering on Azure** — the six tone tags (`[happy]` / `[sad]` / `[angry]` / `[gentle]` / `[excited]` / `[calm]`) render natively as SSML `<mstts:express-as>` on Azure voices whose `StyleList` supports the matching style; otherwise they fall back to a rate / volume / pitch offset, so they work with every engine.

## Engineering

- **i18n** — all 9 language packs gain the new `roles.*` keys, and the Help dialog body plus the editor prompts are updated to describe the 15-role capability.
- **Testing** — the full suite passes with **243 cases** (19 files); no new `typecheck` or `lint` errors.

## Project Renamed

- The repository and UI display name changed from **Edge-TTS Multi-Voice Audio Generator** (repo `edge_tts_roles_electron`) to **TTS Multi-Voice Audio Generator** (repo `tts_multivoice_audio_generator`) to reflect that it supports multiple speech engines — Edge, Azure, the offline Piper engine, and cloud providers Google / iFlytek / Volcengine. The default engine is still Microsoft Edge TTS; the project / UI display names and the installer file names changed, while internal identifiers stay the same.
- Installer / artifact file names are now **`tts_multivoice_audio_generator`** (previously `edge-tts-roles`). Internal identifiers such as the npm package name (`edge-tts-roles`) and the appId remain unchanged, so installed copies keep auto-updating — **no reinstall required**; old GitHub URLs redirect automatically.

---

Full changelog: [UPGRADE.md](https://github.com/pollybird/tts_multivoice_audio_generator/blob/main/UPGRADE.md)
