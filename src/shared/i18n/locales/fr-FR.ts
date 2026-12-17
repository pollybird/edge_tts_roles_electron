/**
 * Paquet de langue française (fr-FR).
 *
 * Messages entièrement traduits ; les noms de voix sont volontairement vides
 * (l'API Edge TTS renvoie déjà des noms natifs : Denise, Henri…).
 * Les noms de langues/régions sont générés par ICU (Intl.DisplayNames),
 * seuls les deux codes privés zh-CN-liaoning / zh-CN-shaanxi sont surchargés.
 *
 * Mnémos : style Electron/GTK « &Fichier » (GTK masque les (&X) automatiquement).
 */
import type { LocalePack } from '../types'
import { buildLocaleNames } from '../buildLocaleNames'

const frFR: LocalePack = {
  voices: {
    voiceNames: {},
    localeNames: buildLocaleNames('fr', {
      'zh-CN-liaoning': 'chinois (mandarin du Nord-Est, Chine)',
      'zh-CN-shaanxi': 'chinois (mandarin du Shaanxi, Chine)'
    }),
    gender: { female: 'Femme', male: 'Homme' },
    displayPattern: '{name} - {region} - {gender}'
  },

  messages: {
    app: {
      title: 'Générateur audio multi-voix TTS',
      proxyMode: 'Proxy réseau',
      proxyDirect: 'Connexion Internet directe',
      proxySystem: 'Utiliser le proxy système',
      proxyCustom: 'Serveur proxy personnalisé',
      proxyProtocol: 'Protocole',
      proxyHost: 'Hôte',
      proxyPort: 'Port',
      copyright: '© 2026 Taizhou Jiangyan Zhongyu Information Technology Co., Ltd.'
    },

    menu: {
      file: '&Fichier',
      edit: '&Édition',
      language: '&Langue',
      help: '&Aide',
      openText: '&Ouvrir un texte...',
      saveText: '&Enregistrer le texte',
      openConfig: 'Ouvrir une &configuration...',
      saveConfig: 'Enregistrer la configuratio&n',
      quit: '&Quitter',
      undo: '&Annuler',
      redo: 'Réta&blir',
      cut: 'Co&uper',
      copy: '&Copier',
      paste: 'Co&ller',
      find: '&Rechercher...',
      replace: 'Rem&placer...',
      helpItem: '&Aide',
      agreement: "Conditions d'uti&lisation",
      checkUpdate: 'Rechercher des mises &à jour',
      website: '&Site web',
      about: 'À &propos',
      settings: '&Paramètres',
      cloudServices: 'Services &vocaux...',
      offlineEngine: 'Moteur &hors ligne...',
      diagnostics: '&Diagnostics'
    },

    editor: {
      header:
        'Éditeur de texte (utilisez [A]...[O] pour changer de voix - par défaut A-D, ajoutez-en jusqu’à 15 à droite ; [nombre] pour une pause, [R] pour un bip)',
      open: '📂 Ouvrir',
      findPlaceholder: 'Rechercher',
      matchCase: 'Respecter la casse',
      prevMatch: 'Précédent',
      nextMatch: 'Suivant',
      replacePlaceholder: 'Remplacer par',
      replace: 'Remplacer',
      replaceAll: 'Tout remplacer',
      closeFind: 'Fermer (Échap)',
      placeholder:
        'Saisissez le texte à convertir en parole..\n\nMarqueurs :\n' +
        '[A]...[O] - changer de voix (par défaut A-D ; ajoutez des rôles à droite, jusqu’à 15)\n' +
        '[nombre] - pause en millisecondes (ex. [1000] = 1 seconde)\n' +
        '[R] - insérer un bip\n\n' +
        'Exemple :\n' +
        '[A]Bonjour, je suis la voix A. [B]Et moi la voix B. [1000][C]Après une pause de 1 seconde, la voix C. [E]Je suis la voix E. [R]',
      insertRole: '👤 Insérer {tag}',
      insertPause: '⏱️ Insérer une pause',
      pauseMs: 'Durée (ms) :',
      insertBeep: '🔊 Insérer un bip [R]',
      quickPause: 'Pauses rapides :',
      tone: 'Ton :',
      insertTone: 'Insérer un ton',
      secondsShort: '{n} s',
      openText: '📂 Ouvrir le texte',
      saveText: '💾 Enregistrer le texte',
      textSaved: 'Texte enregistré',
      preview: 'Aperçu :',
      previewSelection: '🎧 Aperçu de la sélection',
      previewAll: '🔊 Aperçu de tout le texte',
      charCount: '{n} caractères'
    },

    roles: {
      title: 'Réglages des voix',
      saveConfig: 'Enregistrer la config',
      loadConfig: 'Charger la config',
      saveConfigTip:
        'Enregistrer la voix / le débit / le volume / la hauteur actuels dans un fichier de configuration',
      loadConfigTip:
        'Charger la voix / le débit / le volume / la hauteur depuis un fichier de configuration',
      roleLabel: 'Rôle {id}',
      addRole: 'Ajouter un rôle',
      removeRole: 'Supprimer le rôle',
      roleCount: 'Rôles {n}/{max}',
      maxReachedTip: 'Nombre maximum de rôles atteint (15)',
      moreRoles: 'Plus de rôles',
      voice: 'Voix',
      unselected: '(aucune sélection)',
      noOfflineModels:
        'Aucun modèle hors ligne téléchargé — voir Paramètres → Moteur hors ligne...',
      groupLabel: '--- {label} ({n}) ---',
      rate: 'Débit {n} %',
      volume: 'Volume {n} %',
      pitch: 'Hauteur {n} Hz'
    },

    extras: {
      title: 'Pistes audio supplémentaires',
      intro: 'Intro',
      outro: 'Outro',
      bgm: 'Musique de fond',
      choose: 'Choisir un fichier…',
      clear: 'Retirer',
      noFile: 'Aucun fichier',
      volume: 'Volume {n} %',
      bgmHint: 'La musique de fond boucle pendant la narration'
    },

    output: {
      chooseFile: '💾 Fichier de sortie...',
      noPath: 'Aucun fichier de sortie sélectionné',
      format: 'Format :',
      generate: '🎵 Générer l’audio',
      stop: '⏹️ Arrêter'
    },

    preview: {
      title: 'Aperçu audio',
      loading: 'Chargement de l’audio...',
      ready: 'Prêt à lire',
      readyClickHint: 'Prêt (cliquez sur ▶️ pour lire)',
      playing: 'Lecture en cours...',
      paused: 'En pause',
      ended: 'Lecture terminée',
      stopped: 'Arrêté',
      loadFailed: 'Échec du chargement de l’audio',
      progress: 'Position :',
      play: '▶️ Lire',
      pause: '⏸️ Pause',
      stop: '⏹️ Arrêter',
      volume: 'Volume :',
      close: '❌ Fermer'
    },

    message: {
      ready: 'Prêt',
      inputText: 'Veuillez saisir du texte !',
      selectOutput: 'Veuillez choisir un chemin de fichier de sortie !',
      generating: 'Génération de l’audio...',
      generatingPreview: 'Génération de l’audio d’aperçu...',
      selectForPreview: 'Veuillez d’abord sélectionner le texte à écouter !',
      previewReady: 'L’audio d’aperçu est prêt !',
      audioGenerated: 'Audio généré ! {path}',
      subtitleSaved: 'Sous-titres enregistrés : {path}',
      stopped: 'Génération arrêtée.',
      errorPrefix: 'Erreur : {msg}',
      configSaved: 'Configuration enregistrée : {path}',
      configLoaded: 'Réglages des voix chargés !',
      textEmpty: 'Le texte est vide, rien à enregistrer.',
      textSaved: 'Texte enregistré : {path}',
      opened: 'Ouvert : {path}'
    },

    update: {
      checking: 'Recherche de mises à jour...',
      available: 'La nouvelle version {version} est disponible, téléchargement...',
      notAvailable: 'Vous utilisez déjà la dernière version.',
      downloadProgress: 'Téléchargement de la mise à jour... {percent}%',
      downloaded: 'La version {version} est téléchargée. Redémarrer pour installer ?',
      install: 'Redémarrer et installer',
      later: 'Plus tard',
      checkFailed: 'Échec de la recherche de mise à jour.',
      dialogTitle: 'Mise à jour disponible',
      dialogBody: 'La version {version} est disponible. La télécharger et l’installer maintenant ?',
      dialogInstall: 'Installer maintenant',
      dialogLater: 'Me le rappeler plus tard',
      dialogNever: 'Ne plus me le rappeler pour cette version'
    },
    tones: {
      happy: 'Joyeux',
      sad: 'Triste',
      angry: 'En colère',
      gentle: 'Doux',
      excited: 'Enthousiaste',
      calm: 'Calme'
    },
    subtitle: {
      label: 'Sous-titres',
      none: 'Aucun',
      lrc: 'LRC',
      srt: 'SRT'
    },

    tts: {
      parsing: 'Analyse du texte...',
      parsingPreview: 'Analyse du texte d’aperçu...',
      noValidText: 'Aucun texte valide trouvé',
      roleNoVoice: 'Aucune voix sélectionnée pour le rôle {role}',
      cooldown: 'Temporisation après rétablissement réseau, reprise dans {sec} s...',
      generatingRole: 'Génération de la voix du rôle {role} ({index}/{total})...',
      retrying:
        'Réseau interrompu pour le rôle {role} ({reason}), nouvelle tentative {attempt}/{max}...',
      cacheHit: 'Rôle {role} chargé depuis le cache local ({index}/{total})',
      pauseAdded: 'Pause ajoutée : {ms} ms',
      beepAdded: 'Bip ajouté',
      noAudio: 'Aucun audio n’a été généré',
      noSegments: 'Aucun segment audio à concaténer',
      merging: 'Fusion des segments audio...',
      mixingExtras: 'Mixage de l’intro / musique de fond / outro...',
      extrasLoadFailed: 'Impossible de charger la piste audio {file} : {msg}',
      encoding: 'Encodage en {format}...',
      done: 'Génération audio terminée !',
      previewDone: 'Génération de l’audio d’aperçu terminée !',
      failFinal:
        'Un segment vocal a échoué {max} fois de suite ou est incomplet ({msg}). ' +
        'Les segments terminés sont conservés dans le cache local. Vérifiez votre réseau et ' +
        'cliquez à nouveau sur Générer pour reprendre à partir du point d’arrêt.',
      streamInterrupted: 'Le flux audio s’est terminé avant la fin du transfert',
      connClosedEarly: 'Connexion fermée prématurément',
      audioTruncated: 'Audio incomplet (fin anticipée du serveur)',
      emptyAudio: 'Données audio vides',
      edge50x:
        'Erreur du serveur Edge TTS ({msg}), génération audio annulée. Veuillez réessayer plus tard.',
      segmentFailed: 'Échec de la génération du segment vocal : {msg}',
      piperOffline: 'Rôle {role} synthétisé par le moteur hors ligne (Piper)',
      piperUnavailable:
        'Modèle hors ligne du rôle {role} indisponible — téléchargez un modèle dans Paramètres → Moteur hors ligne...',
      edgeFallback:
        'Échec de la synthèse Azure pour le rôle {role}, basculement vers le moteur en ligne Edge',
      piperFallback:
        'Échec de la synthèse en ligne pour le rôle {role}, basculement vers le moteur hors ligne (Piper)',
      unknownError: 'Erreur inconnue'
    },

    piper: {
      title: 'Paramètres du moteur hors ligne',
      strategy: "Stratégie d'utilisation",
      strategyHint:
        'Utilisation du moteur hors ligne (Piper) ; en « Hors ligne uniquement », la liste des voix n’affiche que les modèles téléchargés',
      strategy_off: 'En ligne uniquement',
      strategy_fallback: 'En ligne d’abord (recommandé)',
      strategy_prefer: 'Hors ligne uniquement',
      engineUnavailable:
        "Le moteur hors ligne n'est pas disponible sur cette plateforme. La synthèse vocale utilisera le service en ligne.",
      size: '{n} Mo',
      state_downloaded: 'Téléchargé',
      state_notDownloaded: 'Non téléchargé',
      download: 'Télécharger',
      remove: 'Supprimer',
      downloading: 'Téléchargement...',
      downloadingPercent: 'Téléchargement... {percent}%',
      resuming: 'Reprise... (fichier partiel détecté)',
      resumingPercent: 'Reprise... {percent}%',
      downloadDone: 'Modèle téléchargé.',
      downloadFailed: 'Échec du téléchargement du modèle : {msg}',
      confirmRemove:
        'Supprimer le modèle {name} ? La synthèse hors ligne sera indisponible jusqu’au prochain téléchargement.',
      removed: 'Modèle supprimé.',
      downloadInProgress: 'Ce modèle est déjà en cours de téléchargement',
      filterPlaceholder: 'Filtrer les langues ou les voix...',
      close: 'Fermer'
    },

    cloud: {
      title: 'Services vocaux cloud',
      google: 'Google Cloud Text-to-Speech',
      xfyun: 'iFlytek',
      volc: 'Volcengine',
      apiKey: 'API Key',
      appId: 'App ID',
      apiSecret: 'API Secret',
      toggleSecret: 'Afficher/masquer en clair',
      helpTitle: 'Comment obtenir les clés API',
      openConsole: 'Ouvrir la console',
      helpGoogle:
        "1. Ouvrez Google Cloud Console et créez ou sélectionnez un projet.\n2. Activez l'API Cloud Text-to-Speech.\n3. Accédez à API et services → Identifiants → Créer des identifiants → Clé API.\n4. Copiez la clé et collez-la dans le champ API Key ci-dessus.",
      helpXfyun:
        "1. Connectez-vous à la plateforme ouverte iFlytek (www.xfyun.cn) et terminez la vérification.\n2. Créez une application, puis ouvrez Synthèse vocale → Version en flux et réclamez le forfait d'essai gratuit.\n3. Copiez APPID, APISecret et APIKey depuis la page du service (les trois doivent appartenir à la même application).\n4. Saisissez-les dans les champs ci-dessus dans l'ordre de la console.",
      helpVolc:
        "1. Connectez-vous à la console Volcengine et activez le service Speech Technology.\n2. Copiez l'App ID de l'application sur la page de gestion des applications.\n3. Créez et copiez une clé API sur la page de gestion des clés API.\n4. Collez-les dans les champs App ID et API Key ci-dessus.",
      test: 'Tester la connexion',
      testing: 'Test en cours…',
      testOk: 'Connexion réussie',
      testFailed: 'Échec de la connexion : {msg}',
      keysNote:
        'Les identifiants sont stockés uniquement en local (dans le fichier de configuration de votre répertoire de données utilisateur) et ne sont jamais envoyés. Obtenez-les depuis la console du fournisseur.',
      close: 'Fermer',
      groupLabel: '--- {label} ({n}) ---',
      notConfigured:
        'Avant d’utiliser une voix d’un service cloud, configurez les identifiants dans Paramètres → Services vocaux cloud',
      googleFailed: 'Échec de la synthèse vocale Google : {msg}',
      xfyunFailed: 'Échec de la synthèse vocale iFlytek : {msg}',
      xfyunAuthHint:
        '401 signifie généralement que les identifiants sont invalides : utilisez l’APIKey/APISecret du service Synthèse vocale (streaming) (Console → Synthèse vocale → Streaming), et non des clés d’autres services comme Spark LLM',
      volcFailed: 'Échec de la synthèse vocale Volcengine : {msg}'
    },

    azure: {
      sectionTitle: 'Azure Speech Service',
      enabled: 'Azure Speech Service',
      region: 'Région',
      customEndpoint: 'Point de terminaison personnalisé (facultatif)',
      subscriptionKey: 'Clé d’abonnement',
      endpointPlaceholder: 'https://<ressource>.cognitiveservices.azure.com',
      switchNote:
        'Une fois activé, le moteur en ligne par défaut passe d’Edge-TTS à Azure : la liste des voix provient d’Azure et les balises de ton ([happy], [sad], etc.) sont rendues avec les émotions SSML natives d’Azure au lieu de décalages de prosodie.',
      helpAzure:
        '1. Connectez-vous au portail Azure et créez une ressource Speech (ou utilisez-en une existante).\n2. Sur la page de vue d’ensemble de la ressource, copiez la Région (par ex. eastus) et l’une des Clés.\n3. Collez la clé dans le champ Clé d’abonnement ci-dessus et sélectionnez la région correspondante.\n4. Cliquez sur « Tester la connexion » ; une fois validé, la liste des voix passe à celles d’Azure.',
      notConfigured:
        'Azure n’est pas configuré. Activez-le et saisissez la clé d’abonnement dans Paramètres → Services vocaux.',
      failed: 'Échec de la synthèse vocale Azure : {msg}'
    },

    dialog: {
      ok: 'OK',
      textFilter: 'Fichiers texte',
      audioFilter: 'Fichiers audio',
      configDefaultName: 'voice-config.json',
      configFilter: 'Configuration des voix',
      invalidJson: 'Le fichier de configuration n’est pas un JSON valide',
      noVoiceInConfig: 'Aucune voix sélectionnée trouvée dans le fichier de configuration',
      unsupportedAudioExt: 'Type de fichier audio non pris en charge : .{ext}'
    },

    help: {
      title: 'Aide',
      message: 'Générateur audio multi-voix TTS — Aide',
      body:
        '1. Marqueurs\n' +
        '[A]...[O]  changer d’interlocuteur (par défaut A-D ; cliquez sur « Ajouter un rôle » à droite pour aller jusqu’à 15 ; affectez d’abord une voix à chaque rôle)\n' +
        '[nombre]  insérer une pause en millisecondes, ex. [1000] = 1 seconde\n' +
        '[R]  insérer un bip\n' +
        'Exemple : [A]Bonjour. [B]Salut ! [1000][A]Reprise après une seconde. [E]Je suis la voix E. [R]\n\n' +
        '2. Étapes\n' +
        '1. Choisissez une voix pour chaque rôle à droite et réglez le débit, le volume et la hauteur ; cliquez sur « Ajouter un rôle » si vous en avez besoin de plus de 4.\n' +
        '2. Saisissez le texte avec les marqueurs dans l’éditeur.\n' +
        '3. Utilisez « Aperçu de la sélection / Aperçu de tout le texte » pour vérifier d’abord le résultat.\n' +
        '4. Choisissez un format de sortie (WAV / MP3 / OGG / FLAC) et un chemin d’enregistrement en bas, ' +
        'puis cliquez sur « Générer l’audio ».\n\n' +
        '3. Réutilisation des configurations\n' +
        '« Fichier → Enregistrer la config » enregistre les voix des rôles actuels avec débit/volume/hauteur en JSON ; ' +
        'utilisez « Fichier → Ouvrir une configuration » pour les charger pour d’autres scripts. Une config contenant des rôles supplémentaires (E-O) développe automatiquement la liste des rôles au chargement.\n\n' +
        'Raccourcis : Ctrl+O Ouvrir le texte, Ctrl+S Enregistrer le texte, Ctrl+F Rechercher, Ctrl+H Remplacer, F1 Aide.'
    },

    agreement: {
      title: 'Conditions d’utilisation',
      message: 'Conditions d’utilisation',
      body:
        'Bienvenue dans le Générateur audio multi-voix TTS (« le Logiciel »). ' +
        'Veuillez lire cet accord avant toute utilisation :\n\n' +
        '1. Le Logiciel est fourni uniquement pour l’étude, la recherche et la production vocale personnelle licite. ' +
        'Ne l’utilisez pas pour créer un contenu illégal, contrefaisant ou contraire à l’ordre public.\n' +
        '2. La synthèse vocale est fournie par le service vocal en ligne Microsoft Edge ; ' +
        'une connexion Internet est requise. La disponibilité du service n’est pas garantie.\n' +
        '3. Le Logiciel est fourni « tel quel », sans garantie d’aucune sorte quant à ' +
        'l’exactitude ou l’adéquation des résultats générés. Vous assumez toutes les conséquences de son utilisation.\n' +
        '4. Ce Logiciel est distribué sous la licence open-source GNU AGPL v3 ; vous pouvez librement l’utiliser, le modifier et le distribuer conformément à cette licence. Vous ne pouvez pas utiliser le Logiciel pour porter atteinte aux droits légitimes de Microsoft ou d’autres fournisseurs de service, ni pour enfreindre toute loi ou réglementation applicable.\n' +
        '5. Vous êtes entièrement responsable du contenu audio que vous générez, enregistrez et diffusez.\n\n' +
        'Copyright © 2026 Taizhou Jiangyan Zhongyu Information Technology Co., Ltd. All rights reserved.',
      accept: "J'ai lu et j'accepte les conditions d'utilisation",
      decline: 'Refuser et quitter',
      doNotShowAgain: 'Ne plus afficher au prochain lancement'
    },

    about: {
      title: 'À propos',
      message: 'Générateur audio multi-voix TTS',
      version: 'Version : {version}',
      tech: 'Basé sur Electron + Vue 3. Voix fournies par Microsoft Edge TTS.',
      copyright: 'Copyright © 2026 Taizhou Jiangyan Zhongyu Information Technology Co., Ltd.',
      website: 'https://www.tzzhy.cn/',
      license: 'Licence : GNU AGPL v3',
      opensource: 'Logiciels open source utilisés :'
    },

    diagnostics: {
      title: 'Diagnostics',
      summary: 'Informations de diagnostic système',
      copy: 'Copier'
    }
  }
}

export default frFR
