/**
 * English (base) language pack.
 *
 * This is the FALLBACK pack: every UI message key must exist here.
 * Other language packs may omit any key — it automatically falls back to English.
 * Voice/locale name tables are intentionally empty: the Edge TTS API already
 * returns English names, which are used as-is in that case.
 *
 * Mnemonic labels follow Electron/GTK notation: top-level "&File",
 * subitems "&Open Text..." (GTK strips the (&X) wrappers automatically).
 */
import type { LocalePack } from '../types'

const enUS: LocalePack = {
  voices: {
    voiceNames: {},
    localeNames: {},
    gender: { female: 'Female', male: 'Male' },
    displayPattern: '{name} - {region} - {gender}'
  },

  messages: {
    app: {
      title: 'TTS Multi-Voice Audio Generator',
      proxyMode: 'Network proxy',
      proxyDirect: 'Direct Internet',
      proxySystem: 'Use system proxy',
      proxyCustom: 'Custom proxy server',
      proxyProtocol: 'Protocol',
      proxyHost: 'Host',
      proxyPort: 'Port',
      copyright: '© 2026 Taizhou Jiangyan Zhongyu Information Technology Co., Ltd.'
    },

    menu: {
      file: '&File',
      edit: '&Edit',
      language: '&Language',
      help: '&Help',
      openText: '&Open Text...',
      saveText: '&Save Text',
      openConfig: 'Open &Config...',
      saveConfig: 'Sav&e Config',
      quit: 'E&xit',
      undo: '&Undo',
      redo: '&Redo',
      cut: 'Cu&t',
      copy: '&Copy',
      paste: '&Paste',
      find: '&Find...',
      replace: '&Replace...',
      helpItem: '&Help',
      agreement: 'User &Agreement',
      checkUpdate: 'Check for &Updates',
      website: '&Website',
      about: '&About',
      settings: '&Settings',
      cloudServices: '&Cloud Speech Services...',
      offlineEngine: '&Offline Engine...',
      diagnostics: '&Diagnostics'
    },

    editor: {
      header:
        'Text editor (use [A]...[O] to switch voices - default A-D, add more roles on the right, up to 15; [number] for pauses, [R] for a beep)',
      open: '📂 Open',
      findPlaceholder: 'Find',
      matchCase: 'Match case',
      prevMatch: 'Previous',
      nextMatch: 'Next',
      replacePlaceholder: 'Replace with',
      replace: 'Replace',
      replaceAll: 'Replace All',
      closeFind: 'Close (Esc)',
      placeholder:
        'Enter the text to convert to speech..\n\nMarkers:\n' +
        '[A]...[O] - switch speaker voice (default A-D; add more roles on the right, up to 15)\n' +
        '[number] - pause in milliseconds (e.g. [1000] = 1 second)\n' +
        '[R] - insert a beep\n\n' +
        'Example:\n' +
        '[A]Hello, I am voice A. [B]And I am voice B. [1000][C]After a 1-second pause, voice C. [E]I am voice E. [R]',
      insertRole: '👤 Insert {tag}',
      insertPause: '⏱️ Insert Pause',
      pauseMs: 'Time (ms):',
      insertBeep: '🔊 Insert Beep [R]',
      quickPause: 'Quick pause:',
      tone: 'Tone:',
      insertTone: 'Insert tone',
      secondsShort: '{n}s',
      openText: '📂 Open Text',
      saveText: '💾 Save Text',
      textSaved: 'Text saved',
      preview: 'Preview:',
      previewSelection: '🎧 Preview Selection',
      previewAll: '🔊 Preview All Text',
      charCount: '{n} characters'
    },

    roles: {
      title: 'Voice Settings',
      saveConfig: 'Save Config',
      loadConfig: 'Load Config',
      saveConfigTip: 'Save current voice / rate / volume / pitch to a config file',
      loadConfigTip: 'Load voice / rate / volume / pitch from a config file',
      roleLabel: 'Role {id}',
      addRole: 'Add Role',
      removeRole: 'Remove Role',
      roleCount: 'Roles {n}/{max}',
      maxReachedTip: 'Maximum number of roles reached (15)',
      moreRoles: 'More Roles',
      voice: 'Voice',
      unselected: '(none selected)',
      noOfflineModels: 'No offline models downloaded — go to Settings → Offline Engine...',
      groupLabel: '--- {label} ({n}) ---',
      rate: 'Rate {n}%',
      volume: 'Volume {n}%',
      pitch: 'Pitch {n} Hz'
    },

    extras: {
      title: 'Audio Extras',
      intro: 'Intro',
      outro: 'Outro',
      bgm: 'Background Music',
      choose: 'Choose File...',
      clear: 'Clear',
      noFile: 'Not selected',
      volume: 'Volume {n}%',
      bgmHint: 'Background music loops during narration'
    },

    output: {
      chooseFile: '💾 Output File...',
      noPath: 'No output file selected',
      format: 'Format:',
      generate: '🎵 Generate Audio',
      stop: '⏹️ Stop'
    },

    preview: {
      title: 'Audio Preview',
      loading: 'Loading audio...',
      ready: 'Ready to play',
      readyClickHint: 'Ready (click ▶️ to play)',
      playing: 'Playing...',
      paused: 'Paused',
      ended: 'Playback finished',
      stopped: 'Stopped',
      loadFailed: 'Failed to load audio',
      progress: 'Seek:',
      play: '▶️ Play',
      pause: '⏸️ Pause',
      stop: '⏹️ Stop',
      volume: 'Volume:',
      close: '❌ Close'
    },

    message: {
      ready: 'Ready',
      inputText: 'Please enter some text!',
      selectOutput: 'Please choose an output file path!',
      generating: 'Generating audio...',
      generatingPreview: 'Generating preview audio...',
      selectForPreview: 'Please select the text to preview first!',
      previewReady: 'Preview audio is ready!',
      audioGenerated: 'Audio generated! {path}',
      subtitleSaved: 'Subtitle saved: {path}',
      stopped: 'Generation stopped.',
      errorPrefix: 'Error: {msg}',
      configSaved: 'Config saved: {path}',
      configLoaded: 'Voice settings loaded!',
      textEmpty: 'Text is empty, nothing to save.',
      textSaved: 'Text saved: {path}',
      opened: 'Opened: {path}'
    },

    update: {
      checking: 'Checking for updates...',
      available: 'New version {version} is available, downloading...',
      notAvailable: 'You are already using the latest version.',
      downloadProgress: 'Downloading update... {percent}%',
      downloaded: 'Version {version} downloaded. Restart to install?',
      install: 'Restart & Install',
      later: 'Later',
      checkFailed: 'Failed to check for updates.',
      dialogTitle: 'Update Available',
      dialogBody: 'A new version {version} is available. Download and install now?',
      dialogInstall: 'Install Now',
      dialogLater: 'Remind Me Later',
      dialogNever: "Don't Remind Me for This Version"
    },
    tones: {
      happy: 'Happy',
      sad: 'Sad',
      angry: 'Angry',
      gentle: 'Gentle',
      excited: 'Excited',
      calm: 'Calm'
    },
    subtitle: {
      label: 'Subtitles',
      none: 'None',
      lrc: 'LRC',
      srt: 'SRT'
    },

    tts: {
      parsing: 'Parsing text...',
      parsingPreview: 'Parsing preview text...',
      noValidText: 'No valid text found',
      roleNoVoice: 'Role {role} has no voice selected',
      cooldown: 'Cooling down after network recovery, continuing in {sec}s...',
      generatingRole: 'Generating voice for role {role} ({index}/{total})...',
      retrying: 'Network interrupted for role {role} ({reason}), retrying {attempt}/{max}...',
      cacheHit: 'Role {role} loaded from local cache ({index}/{total})',
      pauseAdded: 'Pause added: {ms}ms',
      beepAdded: 'Beep added',
      noAudio: 'No audio was generated',
      noSegments: 'No audio segments to concatenate',
      merging: 'Merging audio segments...',
      mixingExtras: 'Mixing intro / background music / outro...',
      extrasLoadFailed: 'Failed to load extra audio {file}: {msg}',
      encoding: 'Encoding as {format}...',
      done: 'Audio generation complete!',
      previewDone: 'Preview audio complete!',
      failFinal:
        'A voice segment failed {max} times in a row or was incomplete ({msg}). ' +
        'The completed segments are kept in the local cache. Check your network and ' +
        'click Generate again to resume from the breakpoint.',
      streamInterrupted: 'The audio stream ended before transfer completed',
      connClosedEarly: 'Connection closed early',
      audioTruncated: 'Audio incomplete (server ended early)',
      emptyAudio: 'Empty audio data',
      edge50x: 'Edge TTS server error ({msg}), audio generation aborted. Please try again later.',
      segmentFailed: 'Failed to generate voice segment: {msg}',
      piperOffline: 'Role {role} synthesized by offline engine (Piper)',
      piperUnavailable:
        'Offline model for role {role} unavailable — download a model for its language in Settings → Offline Engine...',
      edgeFallback: 'Role {role} Azure synthesis failed, falling back to Edge online engine',
      piperFallback: 'Role {role} online synthesis failed, falling back to offline engine (Piper)',
      unknownError: 'Unknown error'
    },

    piper: {
      title: 'Offline Engine Settings',
      strategy: 'Usage Strategy',
      strategyHint:
        'How the offline engine (Piper) is used; with Offline only, the voice list shows downloaded offline models',
      strategy_off: 'Online only',
      strategy_fallback: 'Online first (recommended)',
      strategy_prefer: 'Offline only',
      engineUnavailable:
        'The offline engine is not available on this platform. Voice synthesis uses the online service.',
      size: '{n} MB',
      state_downloaded: 'Downloaded',
      state_notDownloaded: 'Not downloaded',
      download: 'Download',
      remove: 'Delete',
      downloading: 'Downloading...',
      downloadingPercent: 'Downloading... {percent}%',
      resuming: 'Resuming... (partial file found)',
      resumingPercent: 'Resuming... {percent}%',
      downloadDone: 'Model downloaded.',
      downloadFailed: 'Failed to download model: {msg}',
      confirmRemove:
        'Delete model {name}? Offline synthesis will be unavailable until re-downloaded.',
      removed: 'Model removed.',
      downloadInProgress: 'A download for this model is already in progress',
      filterPlaceholder: 'Filter languages or voices...',
      close: 'Close'
    },

    cloud: {
      title: 'Cloud Speech Services',
      google: 'Google Cloud Text-to-Speech',
      xfyun: 'iFlytek',
      volc: 'Volcengine',
      apiKey: 'API Key',
      appId: 'App ID',
      apiSecret: 'API Secret',
      toggleSecret: 'Show/hide plaintext',
      helpTitle: 'How to get API keys',
      openConsole: 'Open console',
      helpGoogle:
        '1. Open Google Cloud Console and create or select a project.\n2. Enable the Cloud Text-to-Speech API.\n3. Go to APIs & Services → Credentials → Create credentials → API key.\n4. Copy the key and paste it into the API Key field above.',
      helpXfyun:
        '1. Sign in to the iFlytek Open Platform (www.xfyun.cn) and complete verification.\n2. Create an app, then open Speech Synthesis → Streaming TTS and claim the free trial package.\n3. Copy APPID, APISecret and APIKey from that service page (all three must belong to the same app).\n4. Fill them into the fields above in console order.',
      helpVolc:
        '1. Sign in to the Volcengine console and activate Speech Technology.\n2. Copy the app App ID on the app management page.\n3. Create and copy an API Key on the API Key management page.\n4. Paste them into the App ID and API Key fields above.',
      test: 'Test connection',
      testing: 'Testing…',
      testOk: 'Connection successful',
      testFailed: 'Connection failed: {msg}',
      keysNote:
        'Credentials are stored locally only (in the config file of your user data directory) and are never uploaded. Obtain them from the provider console.',
      close: 'Close',
      groupLabel: '--- {label} ({n}) ---',
      notConfigured:
        'Before using a cloud provider voice, configure credentials and enable it in Settings → Cloud Speech Services',
      googleFailed: 'Google speech synthesis failed: {msg}',
      xfyunFailed: 'iFlytek speech synthesis failed: {msg}',
      xfyunAuthHint:
        '401 usually means the credentials are invalid: use the APIKey/APISecret of the Speech Synthesis (streaming) service (Console → Speech Synthesis → Streaming), not keys from other services such as Spark LLM',
      volcFailed: 'Volcengine speech synthesis failed: {msg}'
    },

    azure: {
      sectionTitle: 'Azure Speech Service',
      enabled: 'Azure Speech Service',
      region: 'Region',
      customEndpoint: 'Custom endpoint (optional)',
      subscriptionKey: 'Subscription Key',
      endpointPlaceholder: 'https://<resource>.cognitiveservices.azure.com',
      switchNote:
        'When enabled, the default online engine switches from Edge-TTS to Azure: the voice list comes from Azure, and tone tags ([happy], [sad], etc.) are rendered with Azure native SSML emotions instead of prosody offsets.',
      helpAzure:
        '1. Sign in to the Azure Portal and create a Speech resource (or use an existing one).\n2. On the resource overview page, copy the Region (e.g. eastus) and one of the Keys.\n3. Paste the key into the Subscription Key field above and select the matching region.\n4. Click "Test connection"; once verified, the voice list switches to Azure voices.',
      notConfigured:
        'Azure is not configured. Enable it and fill in the Subscription Key in Settings → Cloud Speech Services.',
      failed: 'Azure speech synthesis failed: {msg}'
    },

    dialog: {
      ok: 'OK',
      textFilter: 'Text files',
      audioFilter: 'Audio files',
      configDefaultName: 'voice-config.json',
      configFilter: 'Voice config',
      invalidJson: 'The config file is not valid JSON',
      noVoiceInConfig: 'No selected voice was found in the config file',
      unsupportedAudioExt: 'Unsupported audio file type: .{ext}'
    },

    help: {
      title: 'Help',
      message: 'TTS Multi-Voice Audio Generator — Help',
      body:
        '1. Markers\n' +
        '[A]...[O]  switch speaker (default A-D; click "+ Add Role" on the right to extend up to 15; assign a voice to each role first)\n' +
        '[number]  insert a pause in milliseconds, e.g. [1000] = 1 second\n' +
        '[R]  insert a beep\n' +
        'Example: [A]Hello. [B]Hi! [1000][A]Continuing after one second. [E]I am voice E. [R]\n\n' +
        '2. Steps\n' +
        '1. Choose a voice for each role on the right and adjust rate, volume and pitch; click "+ Add Role" if you need more than 4.\n' +
        '2. Enter text with markers in the editor.\n' +
        '3. Use "Preview Selection / Preview All Text" to check the result first.\n' +
        '4. Choose an output format (WAV / MP3 / OGG / FLAC) and a save path at the bottom, ' +
        'then click "Generate Audio".\n\n' +
        '3. Reusing configs\n' +
        '"File → Save Config" stores the current roles’ voices with rate/volume/pitch as JSON; ' +
        'use "File → Open Config" to load them for other scripts. A config with extra roles (E-O) auto-expands the role list when loaded.\n\n' +
        'Shortcuts: Ctrl+O Open Text, Ctrl+S Save Text, Ctrl+F Find, Ctrl+H Replace, F1 Help.'
    },

    agreement: {
      title: 'User Agreement',
      message: 'User Agreement',
      body:
        'Welcome to the TTS Multi-Voice Audio Generator ("the Software"). ' +
        'Please read this agreement before use:\n\n' +
        '1. The Software is provided for study, research and lawful personal voice production only. ' +
        'Do not use it to create anything illegal, infringing or against public policy.\n' +
        '2. Speech synthesis is provided by the online Microsoft Edge speech service; ' +
        'an internet connection is required. Service availability is not guaranteed.\n' +
        '3. The Software is provided "as is", without warranties of any kind regarding ' +
        'accuracy or fitness of the generated results. You bear all consequences of its use.\n' +
        '4. This software is released under the GNU AGPL v3 open-source license; you may freely use, modify and distribute it in accordance with that license. You may not use the software to infringe the legitimate rights of Microsoft or other service providers, nor to violate any applicable laws or regulations.\n' +
        '5. You are fully responsible for the audio content you generate, store and distribute.\n\n' +
        'Copyright © 2026 Taizhou Jiangyan Zhongyu Information Technology Co., Ltd. All rights reserved.',
      accept: 'I have read and agree to the User Agreement',
      decline: 'Disagree and Exit',
      doNotShowAgain: 'Do not show again next time'
    },

    about: {
      title: 'About',
      message: 'TTS Multi-Voice Audio Generator',
      version: 'Version: {version}',
      tech: 'Built with Electron + Vue 3. Voices provided by Microsoft Edge TTS.',
      copyright: 'Copyright © 2026 Taizhou Jiangyan Zhongyu Information Technology Co., Ltd.',
      website: 'https://www.tzzhy.cn/',
      license: 'License: GNU AGPL v3',
      opensource: 'Open-source software used:'
    },

    diagnostics: {
      title: 'Diagnostics',
      summary: 'System Diagnostics',
      copy: 'Copy'
    }
  }
}

export default enUS
