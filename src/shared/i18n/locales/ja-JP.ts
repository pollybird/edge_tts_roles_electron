/**
 * 日本語言語パック（ja-JP）。
 *
 * メッセージは全て日本語に翻訳。voiceNames は意図的に空
 * （Edge TTS API が既に原語名 Aoi、Keita などを返すため）。
 * 言語/地域名は ICU（Intl.DisplayNames）で生成し、
 * プライベートコード zh-CN-liaoning / zh-CN-shaanxi のみ手動で上書き。
 *
 * ニーモニックは中国語パックと同じく日本語 Windows 風の「ファイル(F)(&F)」形式。
 */
import type { LocalePack } from '../types'
import { buildLocaleNames } from '../buildLocaleNames'

const jaJP: LocalePack = {
  voices: {
    voiceNames: {},
    localeNames: buildLocaleNames('ja', {
      'zh-CN-liaoning': '中国語（東北官話、中国大陸）',
      'zh-CN-shaanxi': '中国語（陝西官話、中国大陸）'
    }),
    gender: { female: '女性', male: '男性' },
    displayPattern: '{name} - {region} - {gender}'
  },

  messages: {
    app: {
      title: 'TTS 複数ボイス音声ジェネレーター',
      proxyMode: 'ネットワークプロキシ',
      proxyDirect: 'インターネットに直接接続',
      proxySystem: 'システムプロキシを使用',
      proxyCustom: 'カスタムプロキシサーバー',
      proxyProtocol: 'プロトコル',
      proxyHost: 'ホスト',
      proxyPort: 'ポート',
      copyright: '© 2026 泰州姜堰鍾毓信息技術有限公司'
    },

    menu: {
      file: 'ファイル(F)(&F)',
      edit: '編集(E)(&E)',
      language: '言語(L)(&L)',
      help: 'ヘルプ(H)(&H)',
      openText: 'テキストを開く(&O)...',
      saveText: 'テキストを保存(&S)',
      openConfig: '設定を開く(&O)...',
      saveConfig: '設定を保存(&S)',
      quit: '終了(&X)',
      undo: '元に戻す(&Z)',
      redo: 'やり直し(&Y)',
      cut: '切り取り(&X)',
      copy: 'コピー(&C)',
      paste: '貼り付け(&V)',
      find: '検索(&F)...',
      replace: '置換(&H)...',
      helpItem: 'ヘルプ(&H)',
      agreement: '利用規約(&U)',
      checkUpdate: '更新を確認(&U)',
      website: '公式サイト(&W)',
      about: 'バージョン情報(&A)',
      settings: '設定(&S)',
      cloudServices: '音声サービス(&V)',
      offlineEngine: 'オフラインエンジン設定(&O)',
      diagnostics: '診断情報(&D)'
    },

    editor: {
      header:
        'テキストエディタ（[A]...[O]でボイス切替、既定は A-D、右側で最大 15 個まで追加可能；[数値]で一時停止、[R]でビープ音）',
      open: '📂 開く',
      findPlaceholder: '検索',
      matchCase: '大文字と小文字を区別',
      prevMatch: '前を検索',
      nextMatch: '次を検索',
      replacePlaceholder: '置換後の文字列',
      replace: '置換',
      replaceAll: 'すべて置換',
      closeFind: '閉じる(Esc)',
      placeholder:
        '音声に変換するテキストを入力してください..\n\nマーカー：\n' +
        '[A]...[O] - 話し手のボイスを切り替え（既定は A-D、右側の「役割を追加」で最大 15 個まで拡張）\n' +
        '[数値] - ミリ秒単位の一時停止（例：[1000] ＝ 1秒）\n' +
        '[R] - ビープ音を挿入\n\n' +
        '例：\n' +
        '[A]こんにちは、ボイスAです。[B]ボイスBです。[1000][C]1秒停止後、ボイスC。[E]ボイスEです。[R]',
      insertRole: '👤 {tag} を挿入',
      insertPause: '⏱️ 一時停止を挿入',
      pauseMs: '時間(ms):',
      insertBeep: '🔊 ビープ音[R]を挿入',
      quickPause: 'クイック一時停止:',
      tone: 'トーン:',
      insertTone: 'トーンを挿入',
      secondsShort: '{n}秒',
      openText: '📂 テキストを開く',
      saveText: '💾 テキストを保存',
      textSaved: 'テキストを保存しました',
      preview: '試聴:',
      previewSelection: '🎧 選択範囲を試聴',
      previewAll: '🔊 全文を試聴',
      charCount: '{n} 文字'
    },

    roles: {
      title: 'ボイス設定',
      saveConfig: '設定を保存',
      loadConfig: '設定を読込',
      saveConfigTip: '現在のボイス / 速度 / 音量 / ピッチを設定ファイルに保存します',
      loadConfigTip: '設定ファイルからボイス / 速度 / 音量 / ピッチを読み込みます',
      roleLabel: 'ロール {id}',
      addRole: '役割を追加',
      removeRole: '役割を削除',
      roleCount: '役割 {n}/{max}',
      maxReachedTip: '役割の最大数（15）に達しました',
      moreRoles: 'その他の役割',
      voice: 'ボイス',
      unselected: '（未選択）',
      noOfflineModels:
        'オフラインモデル未ダウンロード：「設定 → オフラインエンジン設定」からダウンロードしてください',
      groupLabel: '--- {label}（{n}） ---',
      rate: '速度 {n}%',
      volume: '音量 {n}%',
      pitch: 'ピッチ {n}Hz'
    },

    extras: {
      title: '追加オーディオ',
      intro: '前奏',
      outro: '尾声',
      bgm: 'BGM',
      choose: 'ファイルを選択…',
      clear: '解除',
      noFile: '未選択',
      volume: '音量 {n}%',
      bgmHint: 'BGM は音声再生中にループします'
    },

    output: {
      chooseFile: '💾 出力ファイル...',
      noPath: '出力ファイルが選択されていません',
      format: '形式:',
      generate: '🎵 音声を生成',
      stop: '⏹️ 停止'
    },

    preview: {
      title: '音声プレビュー',
      loading: '音声を読み込み中...',
      ready: '再生準備完了',
      readyClickHint: '準備完了（▶️ をクリックして再生）',
      playing: '再生中...',
      paused: '一時停止中',
      ended: '再生が終了しました',
      stopped: '停止しました',
      loadFailed: '音声の読み込みに失敗しました',
      progress: '再生位置:',
      play: '▶️ 再生',
      pause: '⏸️ 一時停止',
      stop: '⏹️ 停止',
      volume: '音量:',
      close: '❌ 閉じる'
    },

    message: {
      ready: '準備完了',
      inputText: 'テキストを入力してください！',
      selectOutput: '出力ファイルのパスを選択してください！',
      generating: '音声を生成中...',
      generatingPreview: 'プレビュー音声を生成中...',
      selectForPreview: '試聴するテキストを先に選択してください！',
      previewReady: 'プレビュー音声の準備ができました！',
      audioGenerated: '音声を生成しました！{path}',
      subtitleSaved: '字幕を保存しました：{path}',
      stopped: '生成を停止しました。',
      errorPrefix: 'エラー: {msg}',
      configSaved: '設定を保存しました: {path}',
      configLoaded: 'ボイス設定を読み込みました！',
      textEmpty: 'テキストが空です。保存するものがありません。',
      textSaved: 'テキストを保存しました: {path}',
      opened: '開きました: {path}'
    },

    update: {
      checking: '更新を確認しています...',
      available: '新バージョン {version} が見つかりました。ダウンロード中...',
      notAvailable: 'お使いのバージョンは最新です。',
      downloadProgress: '更新をダウンロード中... {percent}%',
      downloaded:
        'バージョン {version} のダウンロードが完了しました。再起動してインストールしますか？',
      install: '再起動してインストール',
      later: '後で',
      checkFailed: '更新の確認に失敗しました。',
      dialogTitle: '更新のお知らせ',
      dialogBody:
        '新しいバージョン {version} が利用可能です。今すぐダウンロードしてインストールしますか？',
      dialogInstall: '今すぐインストール',
      dialogLater: '後で通知',
      dialogNever: 'このバージョンは今後表示しない'
    },
    tones: {
      happy: 'うれしい',
      sad: '悲しい',
      angry: '怒り',
      gentle: 'やさしい',
      excited: 'ワクワク',
      calm: '落ち着き'
    },
    subtitle: {
      label: '字幕',
      none: '生成しない',
      lrc: 'LRC',
      srt: 'SRT'
    },

    tts: {
      parsing: 'テキストを解析中...',
      parsingPreview: 'プレビューテキストを解析中...',
      noValidText: '有効なテキストが見つかりません',
      roleNoVoice: 'ロール {role} にボイスが選択されていません',
      cooldown: 'ネットワーク復帰後のクールダウン中、{sec}秒後に再開します...',
      generatingRole: 'ロール {role} の音声を生成中 ({index}/{total})...',
      retrying:
        'ロール {role} のネットワークが中断されました（{reason}）、再試行 {attempt}/{max}...',
      cacheHit: 'ロール {role} はローカルキャッシュから読み込みました ({index}/{total})',
      pauseAdded: '一時停止を追加しました: {ms}ms',
      beepAdded: 'ビープ音を追加しました',
      noAudio: '音声が生成されませんでした',
      noSegments: '結合する音声セグメントがありません',
      merging: '音声セグメントを結合中...',
      mixingExtras: '前奏 / BGM / 尾声をミックス中...',
      extrasLoadFailed: '追加オーディオ {file} を読み込めません: {msg}',
      encoding: '{format} 形式にエンコード中...',
      done: '音声生成が完了しました！',
      previewDone: 'プレビュー音声の生成が完了しました！',
      failFinal:
        '音声セグメントが {max} 回連続で失敗、または不完全です（{msg}）。' +
        '完成したセグメントはローカルキャッシュに保持されています。ネットワークを確認し、' +
        '再度「生成」をクリックすると中断位置から再開します。',
      streamInterrupted: '音声ストリームが転送完了前に終了しました',
      connClosedEarly: '接続が早期に切断されました',
      audioTruncated: '音声が不完全です（サーバーが早期に終了）',
      emptyAudio: '空の音声データです',
      edge50x:
        'Edge TTS サーバーエラー（{msg}）。音声生成を中止しました。後でもう一度お試しください。',
      segmentFailed: '音声セグメントの生成に失敗しました: {msg}',
      piperOffline: '役割 {role} はオフラインエンジン（Piper）で合成しました',
      piperUnavailable:
        '役割 {role} のオフラインモデルを利用できません：「設定 → オフラインエンジン設定」から該当言語のモデルをダウンロードしてください',
      edgeFallback:
        '役割 {role} の Azure 合成に失敗したため、Edge オンラインエンジンにフォールバックします',
      piperFallback:
        '役割 {role} のオンライン合成に失敗したため、オフラインエンジン（Piper）を使用します',
      unknownError: '不明なエラー'
    },

    piper: {
      title: 'オフラインエンジン設定',
      strategy: '利用戦略',
      strategyHint:
        'オフラインエンジン（Piper）の利用方法。「オフラインのみ」では音声リストにダウンロード済みモデルのみ表示されます',
      strategy_off: 'オンラインのみ',
      strategy_fallback: 'オンライン優先（推奨）',
      strategy_prefer: 'オフラインのみ',
      engineUnavailable:
        'このプラットフォームではオフラインエンジンを利用できません。音声合成にはオンラインサービスを使用します。',
      size: '{n} MB',
      state_downloaded: 'ダウンロード済み',
      state_notDownloaded: '未ダウンロード',
      download: 'ダウンロード',
      remove: '削除',
      downloading: 'ダウンロード中…',
      downloadingPercent: 'ダウンロード中… {percent}%',
      resuming: '再開中…（部分ファイルを検出）',
      resumingPercent: '再開中… {percent}%',
      downloadDone: 'モデルのダウンロードが完了しました。',
      downloadFailed: 'モデルのダウンロードに失敗しました: {msg}',
      confirmRemove:
        'モデル {name} を削除しますか？削除後は再ダウンロードするまでオフライン合成できません。',
      removed: 'モデルを削除しました。',
      downloadInProgress: 'このモデルはダウンロード中です',
      filterPlaceholder: '言語やモデルを絞り込み…',
      close: '閉じる'
    },

    cloud: {
      title: '音声サービス',
      google: 'Google Cloud Text-to-Speech',
      xfyun: '科大訊飛',
      volc: '火山エンジン',
      apiKey: 'API Key',
      appId: 'App ID',
      apiSecret: 'API Secret',
      toggleSecret: '表示/非表示を切り替え',
      helpTitle: 'API キーの取得方法',
      openConsole: 'コンソールを開く',
      helpGoogle:
        '1. Google Cloud Console を開き、プロジェクトを作成または選択します。\n2. Cloud Text-to-Speech API を有効にします。\n3. [API とサービス] → [認証情報] → [認証情報を作成] → [API キー] に進みます。\n4. キーをコピーして上の API Key 欄に貼り付けます。',
      helpXfyun:
        '1. iFLYTEK オープンプラットフォーム（www.xfyun.cn）にサインインし、本人確認を完了します。\n2. アプリを作成し、「音声合成（ストリーミング版）」で無料トライアルを受け取ります。\n3. サービスページから APPID・APISecret・APIKey をコピーします（3 つとも同じアプリのものが必要です）。\n4. 上の入力欄にコンソールの順序どおりに入力します。',
      helpVolc:
        '1. Volcengine コンソールにサインインし、音声テクノロジーを有効化します。\n2. アプリ管理ページでアプリの APP ID をコピーします。\n3. 「API Key 管理」で API Key を作成してコピーします。\n4. 上の APP ID と API Key 欄にそれぞれ貼り付けます。',
      test: '接続テスト',
      testing: 'テスト中…',
      testOk: '接続に成功しました',
      testFailed: '接続に失敗しました：{msg}',
      keysNote:
        '認証情報はローカル（ユーザーデータディレクトリの設定ファイル）にのみ保存され、アップロードされません。各プロバイダーのコンソールから取得してください。',
      close: '閉じる',
      groupLabel: '--- {label}（{n}） ---',
      notConfigured:
        'クラウド音声サービスの音色を使うには、まず「設定 → 音声サービス」で認証情報を設定して有効にしてください',
      googleFailed: 'Google 音声合成に失敗しました：{msg}',
      xfyunFailed: '訊飛（iFlytek）音声合成に失敗しました：{msg}',
      xfyunAuthHint:
        '401 は通常、資格情報が無効であることを意味します：「音声合成（ストリーミング版）」サービスの APIKey/APISecret を使用してください（コンソール → 音声合成 → ストリーミング版）。Spark LLM など他のサービスのキーは使えません',
      volcFailed: '火山エンジン音声合成に失敗しました：{msg}'
    },

    azure: {
      sectionTitle: 'Azure Speech Service',
      enabled: 'Azure 音声サービス',
      region: 'リージョン',
      customEndpoint: 'カスタム エンドポイント（任意）',
      subscriptionKey: 'サブスクリプション キー',
      endpointPlaceholder: 'https://<リソース名>.cognitiveservices.azure.com',
      switchNote:
        '有効にすると、既定のオンライン エンジンが Edge-TTS から Azure に切り替わります。音声リストは Azure から取得され、トーン タグ（[happy]、[sad] など）は抑揚のオフセットではなく Azure ネイティブ SSML の感情スタイルで描画されます。',
      helpAzure:
        '1. Azure Portal にサインインし、Speech リソースを作成（または既存のものを使用）します。\n2. リソースの概要ページで、「場所」（eastus など）と「キー」のいずれかをコピーします。\n3. キーを上のサブスクリプション キー欄に貼り付け、一致するリージョンを選択します。\n4. 「接続テスト」で確認できたら、音声リストが Azure の音声に切り替わります。',
      notConfigured:
        'Azure が構成されていません。設定 → 音声サービス で有効にし、サブスクリプション キーを入力してください。',
      failed: 'Azure 音声合成に失敗しました：{msg}'
    },

    dialog: {
      ok: 'OK',
      textFilter: 'テキストファイル',
      audioFilter: '音声ファイル',
      configDefaultName: 'voice-config.json',
      configFilter: 'ボイス設定',
      invalidJson: '設定ファイルは有効な JSON ではありません',
      noVoiceInConfig: '設定ファイルに選択済みのボイスが見つかりません',
      unsupportedAudioExt: 'サポートされていない音声ファイル形式です：.{ext}'
    },

    help: {
      title: 'ヘルプ',
      message: 'TTS 複数ボイス音声ジェネレーター — ヘルプ',
      body:
        '1. マーカー\n' +
        '[A]...[O]  話し手を切り替え（既定は A-D、右側の「役割を追加」で最大 15 個まで拡張。各ロールに先にボイスを割り当ててください）\n' +
        '[数値]  ミリ秒単位の一時停止を挿入。例：[1000] ＝ 1秒\n' +
        '[R]  ビープ音を挿入\n' +
        '例：[A]こんにちは。[B]やあ！[1000][A]1秒後に続きます。[E]ボイスEです。[R]\n\n' +
        '2. 手順\n' +
        '1. 右側で各ロールのボイスを選び、速度・音量・ピッチを調整します。4 つ以上必要な場合は「役割を追加」をクリックします。\n' +
        '2. エディタにマーカー付きのテキストを入力します。\n' +
        '3. 「選択範囲を試聴 / 全文を試聴」で先に仕上がりを確認できます。\n' +
        '4. 下部で出力形式（WAV / MP3 / OGG / FLAC）と保存先を選び、' +
        '「音声を生成」をクリックします。\n\n' +
        '3. 設定の再利用\n' +
        '「ファイル → 設定を保存」で現在のロールのボイスと速度/音量/ピッチを JSON として保存できます。' +
        '別の原稿では「ファイル → 設定を開く」で読み込んで再利用できます。追加ロール（E-O）を含む設定を読み込むと、ロール一覧が自動的に展開されます。\n\n' +
        'ショートカット：Ctrl+O テキストを開く、Ctrl+S テキストを保存、Ctrl+F 検索、Ctrl+H 置換、F1 ヘルプ。'
    },

    agreement: {
      title: '利用規約',
      message: '利用規約',
      body:
        'TTS 複数ボイス音声ジェネレーター（以下「本ソフトウェア」）へようこそ。' +
        'ご使用前に本規約をお読みください：\n\n' +
        '1. 本ソフトウェアは、学習・研究および個人による合法的な音声制作の目的でのみ提供されます。' +
        '違法、権利侵害、または公序良俗に反する内容の作成に使用しないでください。\n' +
        '2. 音声合成は Microsoft Edge オンライン音声サービスにより提供されます。' +
        'インターネット接続が必要です。サービスの可用性は保証されません。\n' +
        '3. 本ソフトウェアは「現状のまま」提供され、生成結果の正確性や適合性について' +
        'いかなる保証も行いません。使用によるすべての結果は利用者の責任となります。\n' +
        '4. 本ソフトウェアは GNU AGPL v3 オープンソースライセンスの下で公開されており、当該ライセンスに従って自由に使用・改変・頒布できます。マイクロソフトその他のサービス提供者の正当な権利を侵害するため、または適用される法令に違反するために本ソフトウェアを使用することはできません。\n' +
        '5. 生成・保存・配信する音声コンテンツについては利用者が全責任を負います。\n\n' +
        'Copyright © 2026 泰州姜堰鍾毓信息技術有限公司 All rights reserved.',
      accept: '利用規約を読み、同意します',
      decline: '同意せず終了',
      doNotShowAgain: '次回から表示しない'
    },

    about: {
      title: 'バージョン情報',
      message: 'TTS 複数ボイス音声ジェネレーター',
      version: 'バージョン: {version}',
      tech: 'Electron + Vue 3 で構築。ボイスは Microsoft Edge TTS を使用。',
      copyright: 'Copyright © 2026 泰州姜堰鍾毓信息技術有限公司',
      website: 'https://www.tzzhy.cn/',
      license: 'ライセンス: GNU AGPL v3',
      opensource: '使用しているオープンソースソフトウェア:'
    },

    diagnostics: {
      title: '診断情報',
      summary: 'システム診断情報',
      copy: 'コピー'
    }
  }
}

export default jaJP
