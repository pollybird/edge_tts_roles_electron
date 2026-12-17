/**
 * Deutschsprachiges Paket (de-DE).
 *
 * Messages vollständig übersetzt; voiceNames bewusst leer
 * (die Edge-TTS-API liefert bereits native Namen: Amala, Conrad…).
 * Die Sprach-/Regionsnamen werden per ICU (Intl.DisplayNames) erzeugt,
 * nur die privaten Codes zh-CN-liaoning / zh-CN-shaanxi werden manuell überschrieben.
 *
 * Mnemonik im Electron/GTK-Stil: „&Datei“ (GTK blendet (&X) automatisch aus).
 */
import type { LocalePack } from '../types'
import { buildLocaleNames } from '../buildLocaleNames'

const deDE: LocalePack = {
  voices: {
    voiceNames: {},
    localeNames: buildLocaleNames('de', {
      'zh-CN-liaoning': 'Chinesisch (Nordost-Mandarin, China)',
      'zh-CN-shaanxi': 'Chinesisch (Shaanxi-Mandarin, China)'
    }),
    gender: { female: 'Weiblich', male: 'Männlich' },
    displayPattern: '{name} - {region} - {gender}'
  },

  messages: {
    app: {
      title: 'TTS Audio-Generator mit mehreren Stimmen',
      proxyMode: 'Netzwerk-Proxy',
      proxyDirect: 'Direkte Internetverbindung',
      proxySystem: 'Systemproxy verwenden',
      proxyCustom: 'Benutzerdefinierter Proxy-Server',
      proxyProtocol: 'Protokoll',
      proxyHost: 'Host',
      proxyPort: 'Port',
      copyright: '© 2026 Taizhou Jiangyan Zhongyu Information Technology Co., Ltd.'
    },

    menu: {
      file: '&Datei',
      edit: '&Bearbeiten',
      language: '&Sprache',
      help: '&Hilfe',
      openText: '&Text öffnen...',
      saveText: 'Text &speichern',
      openConfig: 'Konfiguration &öffnen...',
      saveConfig: 'Konfiguration speicher&n',
      quit: '&Beenden',
      undo: '&Rückgängig',
      redo: '&Wiederherstellen',
      cut: '&Ausschneiden',
      copy: '&Kopieren',
      paste: '&Einfügen',
      find: '&Suchen...',
      replace: 'Erset&zen...',
      helpItem: '&Hilfe',
      agreement: '&Nutzungsvereinbarung',
      checkUpdate: 'Nach Aktualisierungen &suchen',
      website: '&Webseite',
      about: '&Über',
      settings: '&Einstellungen',
      cloudServices: '&Cloud-Sprachdienste...',
      offlineEngine: '&Offline-Engine...',
      diagnostics: '&Diagnose'
    },

    editor: {
      header:
        'Text-Editor (mit [A]...[O] Stimmen wechseln - standardmäßig A-D, bis zu 15 auf der rechten Seite hinzufügbar; [Zahl] für Pausen, [R] für einen Signalton)',
      open: '📂 Öffnen',
      findPlaceholder: 'Suchen',
      matchCase: 'Groß-/Kleinschreibung beachten',
      prevMatch: 'Vorheriger',
      nextMatch: 'Nächster',
      replacePlaceholder: 'Ersetzen durch',
      replace: 'Ersetzen',
      replaceAll: 'Alle ersetzen',
      closeFind: 'Schließen (Esc)',
      placeholder:
        'Text eingeben, der in Sprache umgewandelt werden soll..\n\nMarkierungen:\n' +
        '[A]...[O] - Sprecherstimme wechseln (standardmäßig A-D; über „Rolle hinzufügen“ rechts bis zu 15 erweiterbar)\n' +
        '[Zahl] - Pause in Millisekunden (z. B. [1000] = 1 Sekunde)\n' +
        '[R] - Signalton einfügen\n\n' +
        'Beispiel:\n' +
        '[A]Hallo, ich bin Stimme A. [B]Und ich Stimme B. [1000][C]Nach 1 Sekunde Pause, Stimme C. [E]Ich bin Stimme E. [R]',
      insertRole: '👤 {tag} einfügen',
      insertPause: '⏱️ Pause einfügen',
      pauseMs: 'Zeit (ms):',
      insertBeep: '🔊 Signalton [R] einfügen',
      quickPause: 'Schnellpausen:',
      tone: 'Tonfall:',
      insertTone: 'Tonfall einfügen',
      secondsShort: '{n} s',
      openText: '📂 Text öffnen',
      saveText: '💾 Text speichern',
      textSaved: 'Text gespeichert',
      preview: 'Vorschau:',
      previewSelection: '🎧 Auswahl vorhören',
      previewAll: '🔊 Gesamten Text vorhören',
      charCount: '{n} Zeichen'
    },

    roles: {
      title: 'Stimmeneinstellungen',
      saveConfig: 'Konfig. speichern',
      loadConfig: 'Konfig. laden',
      saveConfigTip:
        'Aktuelle Stimme / Tempo / Lautstärke / Tonhöhe als Konfigurationsdatei speichern',
      loadConfigTip: 'Stimme / Tempo / Lautstärke / Tonhöhe aus einer Konfigurationsdatei laden',
      roleLabel: 'Rolle {id}',
      addRole: 'Rolle hinzufügen',
      removeRole: 'Rolle entfernen',
      roleCount: 'Rollen {n}/{max}',
      maxReachedTip: 'Maximale Anzahl an Rollen erreicht (15)',
      moreRoles: 'Weitere Rollen',
      voice: 'Stimme',
      unselected: '(nicht ausgewählt)',
      noOfflineModels: 'Keine Offline-Modelle geladen – siehe Einstellungen → Offline-Engine...',
      groupLabel: '--- {label} ({n}) ---',
      rate: 'Tempo {n} %',
      volume: 'Lautstärke {n} %',
      pitch: 'Tonhöhe {n} Hz'
    },

    extras: {
      title: 'Zusätzliche Audiospuren',
      intro: 'Intro',
      outro: 'Outro',
      bgm: 'Hintergrundmusik',
      choose: 'Datei wählen…',
      clear: 'Entfernen',
      noFile: 'Keine Datei',
      volume: 'Lautstärke {n} %',
      bgmHint: 'Die Hintergrundmusik wird während der Sprache wiederholt'
    },

    output: {
      chooseFile: '💾 Ausgabedatei...',
      noPath: 'Keine Ausgabedatei ausgewählt',
      format: 'Format:',
      generate: '🎵 Audio erzeugen',
      stop: '⏹️ Stopp'
    },

    preview: {
      title: 'Audio-Vorschau',
      loading: 'Audio wird geladen...',
      ready: 'Wiedergabebereit',
      readyClickHint: 'Bereit (auf ▶️ klicken zum Abspielen)',
      playing: 'Wiedergabe läuft...',
      paused: 'Pausiert',
      ended: 'Wiedergabe beendet',
      stopped: 'Gestoppt',
      loadFailed: 'Audio konnte nicht geladen werden',
      progress: 'Position:',
      play: '▶️ Abspielen',
      pause: '⏸️ Pause',
      stop: '⏹️ Stopp',
      volume: 'Lautstärke:',
      close: '❌ Schließen'
    },

    message: {
      ready: 'Bereit',
      inputText: 'Bitte Text eingeben!',
      selectOutput: 'Bitte einen Ausgabedateipfad wählen!',
      generating: 'Audio wird erzeugt...',
      generatingPreview: 'Vorschau-Audio wird erzeugt...',
      selectForPreview: 'Bitte zuerst den vorzuhörenden Text auswählen!',
      previewReady: 'Vorschau-Audio ist bereit!',
      audioGenerated: 'Audio erzeugt! {path}',
      subtitleSaved: 'Untertitel gespeichert: {path}',
      stopped: 'Generierung gestoppt.',
      errorPrefix: 'Fehler: {msg}',
      configSaved: 'Konfiguration gespeichert: {path}',
      configLoaded: 'Stimmeneinstellungen geladen!',
      textEmpty: 'Text ist leer, nichts zu speichern.',
      textSaved: 'Text gespeichert: {path}',
      opened: 'Geöffnet: {path}'
    },

    update: {
      checking: 'Suche nach Aktualisierungen...',
      available: 'Neue Version {version} verfügbar, wird heruntergeladen...',
      notAvailable: 'Sie verwenden bereits die neueste Version.',
      downloadProgress: 'Aktualisierung wird heruntergeladen... {percent}%',
      downloaded: 'Version {version} heruntergeladen. Jetzt neu starten zum Installieren?',
      install: 'Neu starten & installieren',
      later: 'Später',
      checkFailed: 'Suche nach Aktualisierungen fehlgeschlagen.',
      dialogTitle: 'Update verfügbar',
      dialogBody: 'Die neue Version {version} ist verfügbar. Jetzt herunterladen und installieren?',
      dialogInstall: 'Jetzt installieren',
      dialogLater: 'Später erinnern',
      dialogNever: 'Für diese Version nicht mehr erinnern'
    },
    tones: {
      happy: 'Fröhlich',
      sad: 'Traurig',
      angry: 'Verärgert',
      gentle: 'Sanft',
      excited: 'Aufgeregt',
      calm: 'Ruhig'
    },
    subtitle: {
      label: 'Untertitel',
      none: 'Keine',
      lrc: 'LRC',
      srt: 'SRT'
    },

    tts: {
      parsing: 'Text wird analysiert...',
      parsingPreview: 'Vorschautext wird analysiert...',
      noValidText: 'Kein gültiger Text gefunden',
      roleNoVoice: 'Für Rolle {role} ist keine Stimme ausgewählt',
      cooldown: 'Abklingzeit nach Netzwerkwiederherstellung, Weiter in {sec} s...',
      generatingRole: 'Stimme für Rolle {role} wird erzeugt ({index}/{total})...',
      retrying:
        'Netzwerk für Rolle {role} unterbrochen ({reason}), erneuter Versuch {attempt}/{max}...',
      cacheHit: 'Rolle {role} aus lokalem Cache geladen ({index}/{total})',
      pauseAdded: 'Pause eingefügt: {ms} ms',
      beepAdded: 'Signalton eingefügt',
      noAudio: 'Es wurde kein Audio erzeugt',
      noSegments: 'Keine Audiosegmente zum Zusammenfügen',
      merging: 'Audiosegmente werden zusammengefügt...',
      mixingExtras: 'Intro / Hintergrundmusik / Outro wird gemischt...',
      extrasLoadFailed: 'Zusätzliche Audiodatei {file} konnte nicht geladen werden: {msg}',
      encoding: 'Wird als {format} kodiert...',
      done: 'Audioerzeugung abgeschlossen!',
      previewDone: 'Vorschau-Audioerzeugung abgeschlossen!',
      failFinal:
        'Ein Stimmensegment ist {max} Mal hintereinander fehlgeschlagen oder unvollständig ({msg}). ' +
        'Die fertigen Segmente bleiben im lokalen Cache erhalten. Prüfen Sie das Netzwerk und ' +
        'klicken Sie erneut auf Erzeugen, um ab dem Unterbrechungspunkt fortzufahren.',
      streamInterrupted: 'Der Audiostream endete vor Abschluss der Übertragung',
      connClosedEarly: 'Verbindung vorzeitig geschlossen',
      audioTruncated: 'Audio unvollständig (Server hat vorzeitig beendet)',
      emptyAudio: 'Leere Audiodaten',
      edge50x:
        'Edge-TTS-Serverfehler ({msg}), Audioerzeugung abgebrochen. Bitte später erneut versuchen.',
      segmentFailed: 'Stimmensegment konnte nicht erzeugt werden: {msg}',
      piperOffline: 'Rolle {role} wurde offline (Piper) synthetisiert',
      piperUnavailable:
        'Offline-Modell für Rolle {role} nicht verfügbar – bitte in Einstellungen → Offline-Engine ein Modell herunterladen',
      edgeFallback:
        'Azure-Synthese für Rolle {role} fehlgeschlagen, Fallback auf die Online-Engine Edge',
      piperFallback:
        'Onlinesynthese für Rolle {role} fehlgeschlagen, Offline-Engine (Piper) wird verwendet',
      unknownError: 'Unbekannter Fehler'
    },

    piper: {
      title: 'Offline-Engine-Einstellungen',
      strategy: 'Verwendungsstrategie',
      strategyHint:
        'Nutzung der Offline-Engine (Piper); bei „Nur offline“ listet die Stimmenauswahl nur geladene Modelle',
      strategy_off: 'Nur online',
      strategy_fallback: 'Zuerst online (empfohlen)',
      strategy_prefer: 'Nur offline',
      engineUnavailable:
        'Die Offline-Engine ist auf dieser Plattform nicht verfügbar. Die Sprachsynthese verwendet den Onlinedienst.',
      size: '{n} MB',
      state_downloaded: 'Heruntergeladen',
      state_notDownloaded: 'Nicht heruntergeladen',
      download: 'Herunterladen',
      remove: 'Löschen',
      downloading: 'Wird heruntergeladen ...',
      downloadingPercent: 'Wird heruntergeladen ... {percent}%',
      resuming: 'Wird fortgesetzt ... (Teildatei gefunden)',
      resumingPercent: 'Wird fortgesetzt ... {percent}%',
      downloadDone: 'Modell heruntergeladen.',
      downloadFailed: 'Modell-Download fehlgeschlagen: {msg}',
      confirmRemove:
        'Modell {name} löschen? Die Offline-Synthese ist erst nach erneuten Herunterladen verfügbar.',
      removed: 'Modell entfernt.',
      downloadInProgress: 'Dieses Modell wird bereits heruntergeladen',
      filterPlaceholder: 'Sprachen oder Stimmen filtern...',
      close: 'Schließen'
    },

    cloud: {
      title: 'Cloud-Sprachdienste',
      google: 'Google Cloud Text-to-Speech',
      xfyun: 'iFlytek',
      volc: 'Volcengine',
      apiKey: 'API Key',
      appId: 'App ID',
      apiSecret: 'API Secret',
      toggleSecret: 'Klartext anzeigen/verbergen',
      helpTitle: 'So erhalten Sie API-Schlüssel',
      openConsole: 'Konsole öffnen',
      helpGoogle:
        '1. Öffnen Sie die Google Cloud Console und erstellen bzw. wählen Sie ein Projekt aus.\n2. Aktivieren Sie die Cloud Text-to-Speech API.\n3. Gehen Sie zu „APIs & Dienste“ → „Anmeldedaten“ → „Anmeldedaten erstellen“ → „API-Schlüssel“.\n4. Kopieren Sie den Schlüssel und fügen Sie ihn oben in das Feld API Key ein.',
      helpXfyun:
        '1. Melden Sie sich bei der iFlytek Open Platform (www.xfyun.cn) an und schließen Sie die Verifizierung ab.\n2. Erstellen Sie eine App und öffnen Sie „Sprachsynthese → Streaming-TTS“, um das kostenlose Testpaket zu erhalten.\n3. Kopieren Sie APPID, APISecret und APIKey von der Serviceseite (alle drei müssen zur selben App gehören).\n4. Tragen Sie sie in der Reihenfolge der Konsole in die Felder oben ein.',
      helpVolc:
        '1. Melden Sie sich bei der Volcengine-Konsole an und aktivieren Sie Speech Technology.\n2. Kopieren Sie die App-ID der Anwendung auf der App-Verwaltungsseite.\n3. Erstellen und kopieren Sie einen API-Schlüssel auf der Verwaltungsseite für API-Schlüssel.\n4. Fügen Sie sie oben in die Felder App ID und API Key ein.',
      test: 'Verbindung testen',
      testing: 'Wird getestet…',
      testOk: 'Verbindung erfolgreich',
      testFailed: 'Verbindung fehlgeschlagen: {msg}',
      keysNote:
        'Zugangsdaten werden nur lokal gespeichert (in der Konfigurationsdatei Ihres Benutzerdatenverzeichnisses) und nie hochgeladen. Erhalten Sie sie in der Konsole des jeweiligen Anbieters.',
      close: 'Schließen',
      groupLabel: '--- {label} ({n}) ---',
      notConfigured:
        'Bevor Sie eine Cloud-Stimme verwenden, konfigurieren Sie die Zugangsdaten unter Einstellungen → Cloud-Sprachdienste und aktivieren Sie den Anbieter',
      googleFailed: 'Google-Sprachsynthese fehlgeschlagen: {msg}',
      xfyunFailed: 'iFlytek-Sprachsynthese fehlgeschlagen: {msg}',
      xfyunAuthHint:
        '401 bedeutet meist, dass die Zugangsdaten ungültig sind: Verwenden Sie APIKey/APISecret des Dienstes Sprachsynthese (Streaming) (Konsole → Sprachsynthese → Streaming), nicht Schlüssel anderer Dienste wie Spark LLM',
      volcFailed: 'Volcengine-Sprachsynthese fehlgeschlagen: {msg}'
    },

    azure: {
      sectionTitle: 'Azure Speech Service',
      enabled: 'Azure Speech Service',
      region: 'Region',
      customEndpoint: 'Benutzerdefinierter Endpunkt (optional)',
      subscriptionKey: 'Abonnementschlüssel',
      endpointPlaceholder: 'https://<Ressource>.cognitiveservices.azure.com',
      switchNote:
        'Nach der Aktivierung wechselt die Standard-Online-Engine von Edge-TTS zu Azure: Die Stimmenliste stammt von Azure, und Ton-Tags ([happy], [sad] usw.) werden mit nativen Azure-SSML-Emotionen statt mit Prosodie-Offsets wiedergegeben.',
      helpAzure:
        '1. Melden Sie sich beim Azure-Portal an und erstellen Sie eine Speech-Ressource (oder verwenden Sie eine vorhandene).\n2. Kopieren Sie auf der Übersichtsseite der Ressource die Region (z. B. eastus) und einen der Schlüssel.\n3. Fügen Sie den Schlüssel in das Feld „Abonnementschlüssel“ oben ein und wählen Sie die passende Region aus.\n4. Klicken Sie auf „Verbindung testen“; nach erfolgreicher Prüfung wechselt die Stimmenliste zu Azure-Stimmen.',
      notConfigured:
        'Azure ist nicht konfiguriert. Aktivieren Sie es und geben Sie den Abonnementschlüssel unter Einstellungen → Sprachdienste ein.',
      failed: 'Azure-Sprachsynthese fehlgeschlagen: {msg}'
    },

    dialog: {
      ok: 'OK',
      textFilter: 'Textdateien',
      audioFilter: 'Audiodateien',
      configDefaultName: 'voice-config.json',
      configFilter: 'Stimmenkonfiguration',
      invalidJson: 'Die Konfigurationsdatei ist kein gültiges JSON',
      noVoiceInConfig: 'In der Konfigurationsdatei wurde keine ausgewählte Stimme gefunden',
      unsupportedAudioExt: 'Nicht unterstützter Audiodateityp: .{ext}'
    },

    help: {
      title: 'Hilfe',
      message: 'TTS Audio-Generator mit mehreren Stimmen — Hilfe',
      body:
        '1. Markierungen\n' +
        '[A]...[O]  Sprecher wechseln (standardmäßig A-D; über „Rolle hinzufügen“ rechts bis zu 15 erweiterbar; jeder Rolle zuerst eine Stimme zuordnen)\n' +
        '[Zahl]  Pause in Millisekunden einfügen, z. B. [1000] = 1 Sekunde\n' +
        '[R]  Signalton einfügen\n' +
        'Beispiel: [A]Hallo. [B]Hi! [1000][A]Nach einer Sekunde weiter. [E]Ich bin Stimme E. [R]\n\n' +
        '2. Schritte\n' +
        '1. Rechts für jede Rolle eine Stimme wählen und Tempo, Lautstärke und Tonhöhe anpassen; bei mehr als 4 Rollen auf „Rolle hinzufügen“ klicken.\n' +
        '2. Text mit Markierungen in den Editor eingeben.\n' +
        '3. Mit „Auswahl vorhören / Gesamten Text vorhören“ zuerst das Ergebnis prüfen.\n' +
        '4. Unten ein Ausgabeformat (WAV / MP3 / OGG / FLAC) und einen Speicherpfad wählen, ' +
        'dann auf „Audio erzeugen“ klicken.\n\n' +
        '3. Konfigurationen wiederverwenden\n' +
        '„Datei → Konfig. speichern“ speichert die Stimmen der aktuellen Rollen mit Tempo/Lautstärke/Tonhöhe als JSON; ' +
        '„Datei → Konfiguration öffnen“ lädt sie für andere Skripte. Eine Konfiguration mit zusätzlichen Rollen (E-O) erweitert die Rollenliste beim Laden automatisch.\n\n' +
        'Tastenkürzel: Strg+O Text öffnen, Strg+S Text speichern, Strg+F Suchen, Strg+H Ersetzen, F1 Hilfe.'
    },

    agreement: {
      title: 'Nutzungsvereinbarung',
      message: 'Nutzungsvereinbarung',
      body:
        'Willkommen beim TTS Audio-Generator mit mehreren Stimmen („die Software“). ' +
        'Bitte lesen Sie diese Vereinbarung vor der Verwendung:\n\n' +
        '1. Die Software dient ausschließlich Studien-, Forschungs- und rechtmäßigen persönlichen Sprachproduktionen. ' +
        'Erstellen Sie damit keine illegalen, rechtsverletzenden oder gegen die öffentliche Ordnung verstoßenden Inhalte.\n' +
        '2. Die Sprachsynthese wird vom Online-Sprachdienst Microsoft Edge bereitgestellt; ' +
        'eine Internetverbindung ist erforderlich. Die Verfügbarkeit des Dienstes wird nicht garantiert.\n' +
        '3. Die Software wird „wie besehen“ ohne jegliche Gewährleistung hinsichtlich ' +
        'Genauigkeit oder Eignung der erzeugten Ergebnisse bereitgestellt. Sie tragen alle Folgen der Verwendung.\n' +
        '4. Diese Software wird unter der Open-Source-Lizenz GNU AGPL v3 veröffentlicht; Sie dürfen sie gemäß dieser Lizenz frei nutzen, modifizieren und weitergeben. Sie dürfen die Software nicht dazu verwenden, die berechtigten Rechte von Microsoft oder anderen Dienstanbietern zu verletzen oder geltendes Recht zu missachten.\n' +
        '5. Sie tragen die volle Verantwortung für die Audioinhalte, die Sie erzeugen, speichern und verbreiten.\n\n' +
        'Copyright © 2026 Taizhou Jiangyan Zhongyu Information Technology Co., Ltd. All rights reserved.',
      accept: 'Ich habe die Nutzungsvereinbarung gelesen und stimme zu',
      decline: 'Ablehnen und beenden',
      doNotShowAgain: 'Beim nächsten Start nicht mehr anzeigen'
    },

    about: {
      title: 'Über',
      message: 'TTS Audio-Generator mit mehreren Stimmen',
      version: 'Version: {version}',
      tech: 'Erstellt mit Electron + Vue 3. Stimmen von Microsoft Edge TTS.',
      copyright: 'Copyright © 2026 Taizhou Jiangyan Zhongyu Information Technology Co., Ltd.',
      website: 'https://www.tzzhy.cn/',
      license: 'Lizenz: GNU AGPL v3',
      opensource: 'Verwendete Open-Source-Software:'
    },

    diagnostics: {
      title: 'Diagnose',
      summary: 'Systemdiagnose',
      copy: 'Kopieren'
    }
  }
}

export default deDE
