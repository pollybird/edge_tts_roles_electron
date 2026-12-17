# TTS Multi-Voice Audio Generator v2.0.11

## Improvements

- **Graceful Azure → Edge → Piper degradation** — when Azure Speech is the active online engine and a segment keeps failing after its retries, synthesis now degrades to **Edge** (the same Microsoft neural voices, still online and natural) before falling back to the offline **Piper** engine. Previously an Azure failure dropped straight from a natural online voice to the mechanical offline voice. This chain is Azure-only, because Azure and Edge share the same neural voice catalog (a voice short name like `zh-CN-XiaoxiaoNeural` works on both); Google / iFlytek / Volcengine voices have no equivalent in Edge, so they keep failing fast rather than swapping to a stranger's voice.
- **Pause markers clamped to a safe range** — millisecond pause markers `[n]` are now clamped to **10–10000 ms** when the script is parsed, matching the editor toolbar's pause input limits. The text-paste path bypasses the UI validation, so a pasted out-of-range pause such as `[9999999999]` used to crash the app by allocating a multi-gigabyte silence buffer. The silence generator clamps defensively again as a second layer of protection.

## Engineering

- **i18n** — all 9 language packs gain the new `tts.edgeFallback` key, shown when an Azure segment fails and the app falls back to Edge.
- **Testing** — `tests/textParser.test.ts` gains 4 pause-clamp cases (oversized value, 20-digit overflow, undersized value, boundary values 10 / 10000); the full suite passes with **246 cases** (19 files), with no new `typecheck` or `lint` errors.

---

Full changelog: [UPGRADE.md](https://github.com/pollybird/tts_multivoice_audio_generator/blob/main/UPGRADE.md)
