/**
 * Arabic (Saudi Arabia) language pack.
 *
 * Right-to-left (RTL) layout is handled by setting document.documentElement.dir
 * to 'rtl' when this locale is active.
 */
import type { LocalePack } from '../types'

const arSA: LocalePack = {
  voices: {
    voiceNames: {},
    localeNames: {
      'ar-SA': 'العربية (المملكة العربية السعودية)',
      'ar-AE': 'العربية (الإمارات العربية المتحدة)',
      'ar-EG': 'العربية (مصر)',
      'ar-KW': 'العربية (الكويت)',
      'ar-QA': 'العربية (قطر)',
      'ar-BH': 'العربية (البحرين)',
      'ar-OM': 'العربية (عمان)',
      'ar-JO': 'العربية (الأردن)',
      'ar-IQ': 'العربية (العراق)',
      'ar-LB': 'العربية (لبنان)',
      'ar-LY': 'العربية (ليبيا)',
      'ar-MA': 'العربية (المغرب)',
      'ar-TN': 'العربية (تونس)',
      'ar-DZ': 'العربية (الجزائر)',
      'ar-SD': 'العربية (السودان)',
      'ar-YE': 'العربية (اليمن)',
      'ar-SY': 'العربية (سوريا)',
      'ar-PS': 'العربية (فلسطين)',
      'ar-MR': 'العربية (موريتانيا)',
      'ar-SO': 'العربية (الصومال)',
      'ar-DJ': 'العربية (جيبوتي)',
      'ar-KM': 'العربية (جزر القمر)',
      'ar-TD': 'العربية (تشاد)'
    },
    gender: { female: 'أنثى', male: 'ذكر' },
    displayPattern: '{name} - {region} - {gender}'
  },

  messages: {
    app: {
      title: 'مولد الصوت متعدد الأصوات TTS',
      proxyMode: 'وكيل الشبكة',
      proxyDirect: 'اتصال مباشر بالإنترنت',
      proxySystem: 'استخدام وكيل النظام',
      proxyCustom: 'خادم وكيل مخصص',
      proxyProtocol: 'البروتوكول',
      proxyHost: 'المضيف',
      proxyPort: 'المنفذ',
      copyright: 'Copyright © 2026 Taizhou Jiangyan Zhongyu Information Technology Co., Ltd.'
    },

    menu: {
      file: '&ملف',
      edit: '&تحرير',
      language: 'اللغة(&L)',
      help: '&مساعدة',
      openText: '&فتح نص...',
      saveText: '&حفظ النص',
      openConfig: 'فتح &الإعدادات...',
      saveConfig: 'ح&فظ الإعدادات',
      quit: '&خروج',
      undo: '&تراجع',
      redo: '&إعادة',
      cut: 'ق&ص',
      copy: 'ن&سخ',
      paste: 'ل&صق',
      find: '&بحث...',
      replace: 'است&بدال...',
      helpItem: '&مساعدة',
      agreement: 'اتفاقية &المستخدم',
      checkUpdate: 'التحقق من التحديثات(&U)',
      website: '&الموقع الإلكتروني',
      about: '&حول',
      settings: 'الإعدادات(&S)',
      cloudServices: 'خدمات الصوت السحابية(&V)',
      offlineEngine: 'إعدادات المحرك دون اتصال(&O)',
      diagnostics: 'تشخيص(&D)'
    },

    editor: {
      header:
        'محرر النص (استخدم [A]...[O] لتبديل الأصوات - الافتراضي A-D، يمكنك إضافة المزيد حتى 15 على اليمين؛ [رقم] للإيقاف المؤقت، [R] لصفارة)',
      open: '📂 فتح',
      findPlaceholder: 'بحث',
      matchCase: 'مطابقة حالة الأحرف',
      prevMatch: 'السابق',
      nextMatch: 'التالي',
      replacePlaceholder: 'استبدال بـ',
      replace: 'استبدال',
      replaceAll: 'استبدال الكل',
      closeFind: 'إغلاق (Esc)',
      placeholder:
        'أدخل النص لتحويله إلى كلام..\n\nالعلامات:\n' +
        '[A]...[O] - تبديل صوت المتحدث (الافتراضي A-D؛ أضف أدواراً على اليمين حتى 15)\n' +
        '[رقم] - إيقاف مؤقت بالمللي ثانية (مثال: [1000] = ثانية واحدة)\n' +
        '[R] - إدراج صفارة\n\n' +
        'مثال:\n' +
        '[A]مرحباً، أنا الصوت أ. [B]وأنا الصوت ب. [1000][C]بعد إيقاف مؤقت لثانية واحدة، الصوت ج. [E]وأنا الصوت ح. [R]',
      insertRole: '👤 إدراج {tag}',
      insertPause: '⏱️ إدراج إيقاف مؤقت',
      pauseMs: 'الزمن (مللي ثانية):',
      insertBeep: '🔊 إدراج صفارة [R]',
      quickPause: 'إيقاف مؤقت سريع:',
      tone: 'النبرة:',
      insertTone: 'إدراج نبرة',
      secondsShort: '{n}ث',
      openText: '📂 فتح نص',
      saveText: '💾 حفظ النص',
      textSaved: 'تم حفظ النص',
      preview: 'معاينة:',
      previewSelection: '🎧 معاينة التحديد',
      previewAll: '🔊 معاينة كل النص',
      charCount: '{n} حرف'
    },

    roles: {
      title: 'إعدادات الصوت',
      saveConfig: 'حفظ الإعدادات',
      loadConfig: 'تحميل الإعدادات',
      saveConfigTip: 'حفظ الإعدادات الحالية (صوت/سرعة/مستوى صوت/نبرة) في ملف',
      loadConfigTip: 'تحميل الإعدادات (صوت/سرعة/مستوى صوت/نبرة) من ملف',
      roleLabel: 'الدور {id}',
      addRole: 'إضافة دور',
      removeRole: 'إزالة الدور',
      roleCount: 'الأدوار {n}/{max}',
      maxReachedTip: 'تم الوصول إلى الحد الأقصى للأدوار (15)',
      moreRoles: 'المزيد من الأدوار',
      voice: 'الصوت',
      unselected: '(غير محدد)',
      noOfflineModels: 'لم يتم تنزيل نماذج غير متصلة؛ يرجى التنزيل من إعدادات المحرك غير المتصل',
      groupLabel: '--- {label} ({n}) ---',
      rate: 'السرعة {n}%',
      volume: 'مستوى الصوت {n}%',
      pitch: 'النبرة {n} هرتز'
    },

    extras: {
      title: 'الصوت الإضافي',
      intro: 'المقدمة',
      outro: 'الخاتمة',
      bgm: 'الموسيقى الخلفية',
      choose: 'اختيار ملف...',
      clear: 'مسح',
      noFile: 'غير محدد',
      volume: 'مستوى الصوت {n}%',
      bgmHint: 'تتكرر الموسيقى الخلفية أثناء التسجيل'
    },

    output: {
      chooseFile: '💾 ملف الإخراج...',
      noPath: 'لم يتم اختيار ملف إخراج',
      format: 'التنسيق:',
      generate: '🎵 إنشاء الصوت',
      stop: '⏹️ إيقاف'
    },

    preview: {
      title: 'معاينة الصوت',
      loading: 'جارٍ تحميل الصوت...',
      ready: 'جاهز للتشغيل',
      readyClickHint: 'جاهز (انقر ▶️ للتشغيل)',
      playing: 'جارٍ التشغيل...',
      paused: 'متوقف مؤقتاً',
      ended: 'انتهى التشغيل',
      stopped: 'تم الإيقاف',
      loadFailed: 'فشل تحميل الصوت',
      progress: 'الموضع:',
      play: '▶️ تشغيل',
      pause: '⏸️ إيقاف مؤقت',
      stop: '⏹️ إيقاف',
      volume: 'مستوى الصوت:',
      close: '❌ إغلاق'
    },

    message: {
      ready: 'جاهز',
      inputText: 'الرجاء إدخال بعض النص!',
      selectOutput: 'الرجاء اختيار مسار ملف الإخراج!',
      generating: 'جارٍ إنشاء الصوت...',
      generatingPreview: 'جارٍ إنشاء صوت المعاينة...',
      selectForPreview: 'الرجاء تحديد النص أولاً للمعاينة!',
      previewReady: 'صوت المعاينة جاهز!',
      audioGenerated: 'تم إنشاء الصوت! {path}',
      subtitleSaved: 'تم حفظ ملف الترجمة: {path}',
      stopped: 'تم إيقاف التوليد.',
      errorPrefix: 'خطأ: {msg}',
      configSaved: 'تم حفظ الإعدادات: {path}',
      configLoaded: 'تم تحميل إعدادات الصوت!',
      textEmpty: 'النص فارغ، لا يوجد شيء لحفظه.',
      textSaved: 'تم حفظ النص: {path}',
      opened: 'تم الفتح: {path}'
    },

    update: {
      checking: 'جارٍ التحقق من التحديثات...',
      available: 'يتوفر إصدار جديد {version}، جارٍ التنزيل...',
      notAvailable: 'أنت تستخدم بالفعل أحدث إصدار.',
      downloadProgress: 'جارٍ تنزيل التحديث... {percent}%',
      downloaded: 'تم تنزيل الإصدار {version}. هل تريد إعادة التشغيل للتثبيت؟',
      install: 'إعادة التشغيل والتثبيت',
      later: 'لاحقاً',
      checkFailed: 'فشل التحقق من التحديثات.',
      dialogTitle: 'تحديث متاح',
      dialogBody: 'يتوفر إصدار جديد {version}. هل تريد التنزيل والتثبيت الآن؟',
      dialogInstall: 'تثبيت الآن',
      dialogLater: 'ذكّرني لاحقاً',
      dialogNever: 'لا تُذكّرني لهذا الإصدار'
    },
    tones: {
      happy: 'سعيد',
      sad: 'حزين',
      angry: 'غاضب',
      gentle: 'لطيف',
      excited: 'متحمس',
      calm: 'هادئ'
    },
    subtitle: {
      label: 'الترجمة',
      none: 'بدون',
      lrc: 'LRC',
      srt: 'SRT'
    },

    tts: {
      parsing: 'جارٍ تحليل النص...',
      parsingPreview: 'جارٍ تحليل نص المعاينة...',
      noValidText: 'لم يُعثر على نص صالح',
      roleNoVoice: 'الدور {role} ليس له صوت محدد',
      cooldown: 'جارٍ التبريد بعد استعادة الشبكة، المتابعة خلال {sec} ثانية...',
      generatingRole: 'جارٍ إنشاء صوت الدور {role} ({index}/{total})...',
      retrying: 'انقطعت الشبكة للدور {role} ({reason})، إعادة المحاولة {attempt}/{max}...',
      cacheHit: 'تم تحميل الدور {role} من الذاكرة المحلية ({index}/{total})',
      pauseAdded: 'تمت إضافة إيقاف مؤقت: {ms} مللي ثانية',
      beepAdded: 'تمت إضافة صفارة',
      noAudio: 'لم يتم إنشاء أي صوت',
      noSegments: 'لا توجد مقاطع صوتية للدمج',
      merging: 'جارٍ دمج مقاطع الصوت...',
      mixingExtras: 'جارٍ دمج المقدمة/الموسيقى الخلفية/الخاتمة...',
      extrasLoadFailed: 'فشل تحميل الصوت الإضافي {file}: {msg}',
      encoding: 'جارٍ الترميز كـ {format}...',
      done: 'اكتمل إنشاء الصوت!',
      previewDone: 'اكتمل صوت المعاينة!',
      failFinal:
        'فشل مقطع صوتي {max} مرات متتالية أو كان غير مكتمل ({msg}). ' +
        'المقاطع المكتملة محفوظة في الذاكرة المحلية. تحقق من اتصال الشبكة و' +
        'انقر "إنشاء الصوت" مرة أخرى للاستئناف.',
      streamInterrupted: 'انتهى دفق الصوت قبل اكتمال النقل',
      connClosedEarly: 'تم إغلاق الاتصال مبكراً',
      audioTruncated: 'الصوت غير مكتمل (أنهى الخادم مبكراً)',
      emptyAudio: 'بيانات صوتية فارغة',
      edge50x: 'خطأ في خادم Edge TTS ({msg})، تم إيقاف إنشاء الصوت. الرجاء المحاولة لاحقاً.',
      segmentFailed: 'فشل إنشاء مقطع الصوت: {msg}',
      piperOffline: 'تم تركيب دور {role} بواسطة المحرك غير المتصل (Piper)',
      piperUnavailable:
        'النموذج غير المتصل للدور {role} غير متاح؛ يرجى تنزيل النموذج المناسب من إعدادات المحرك غير المتصل',
      edgeFallback: 'فشل توليف Azure للدور {role}، يتم الرجوع إلى محرك Edge عبر الإنترنت',
      piperFallback: 'فشل التركيب عبر الإنترنت للدور {role}، يتم استخدام المحرك غير المتصل (Piper)',
      unknownError: 'خطأ غير معروف'
    },

    piper: {
      title: 'إعدادات المحرك دون اتصال',
      strategy: 'استراتيجية الاستخدام',
      strategyHint:
        'طريقة استخدام المحرك غير المتصل (Piper)؛ في وضع «غير متصل فقط» تعرض قائمة الأصوات النماذج المنزّلة فقط',
      strategy_off: 'عبر الإنترنت فقط',
      strategy_fallback: 'عبر الإنترنت أولاً (موصى به)',
      strategy_prefer: 'غير متصل فقط',
      engineUnavailable:
        'المحرك غير المتصل غير متاح على هذه المنصة. سيستخدم تركيب الصوت الخدمة عبر الإنترنت.',
      size: '{n} م.ب',
      state_downloaded: 'تم التنزيل',
      state_notDownloaded: 'لم يتم التنزيل',
      download: 'تنزيل',
      remove: 'حذف',
      downloading: 'جارٍ التنزيل...',
      downloadingPercent: 'جارٍ التنزيل... {percent}%',
      resuming: 'جارٍ الاستئناف... (تم العثور على ملف جزئي)',
      resumingPercent: 'جارٍ الاستئناف... {percent}%',
      downloadDone: 'تم تنزيل النموذج.',
      downloadFailed: 'فشل تنزيل النموذج: {msg}',
      confirmRemove: 'إزالة هذا النموذج؟ سيلزم تنزيله مجددًا للمحرك دون اتصال.',
      removed: 'تمت إزالة النموذج.',
      downloadInProgress: 'هذا النموذج قيد التنزيل بالفعل',
      filterPlaceholder: 'تصفية اللغات أو الأصوات...',
      close: 'إغلاق'
    },

    cloud: {
      title: 'خدمات الصوت السحابية',
      google: 'Google Cloud Text-to-Speech',
      xfyun: 'iFlytek',
      volc: 'Volcengine',
      apiKey: 'API Key',
      appId: 'App ID',
      apiSecret: 'API Secret',
      toggleSecret: 'إظهار/إخفاء النص',
      helpTitle: 'كيفية الحصول على مفاتيح API',
      openConsole: 'فتح وحدة التحكم',
      helpGoogle:
        '1. افتح Google Cloud Console وأنشئ مشروعًا أو حدّده.\n2. فعِّل Cloud Text-to-Speech API.\n3. انتقل إلى «واجهات برمجة التطبيقات والخدمات» ← «بيانات الاعتماد» ← «إنشاء بيانات اعتماد» ← «مفتاح API».\n4. انسخ المفتاح والصقه في حقل API Key أعلاه.',
      helpXfyun:
        '1. سجِّل الدخول إلى منصة iFlytek المفتوحة (www.xfyun.cn) وأكمل التحقق.\n2. أنشئ تطبيقًا، ثم افتح «تركيب الكلام ← النسخة المتدفقة» واحصل على حزمة التجربة المجانية.\n3. انسخ APPID وAPISecret وAPIKey من صفحة الخدمة (يجب أن ينتمي الثلاثة إلى التطبيق نفسه).\n4. أدخلها في الحقول أعلاه بترتيب وحدة التحكم.',
      helpVolc:
        '1. سجِّل الدخول إلى وحدة تحكم Volcengine وفعِّل خدمة تقنيات الصوت.\n2. انسخ App ID الخاص بالتطبيق من صفحة إدارة التطبيقات.\n3. أنشئ وانسخ مفتاح API من صفحة إدارة مفاتيح API.\n4. الصقهما في حقلَي App ID وAPI Key أعلاه.',
      test: 'اختبار الاتصال',
      testing: 'جارٍ الاختبار…',
      testOk: 'تم الاتصال بنجاح',
      testFailed: 'فشل الاتصال: {msg}',
      keysNote:
        'تُحفظ بيانات الاعتماد على الجهاز فقط (في ملف الإعدادات داخل مجلد بيانات المستخدم) ولا يتم رفعها أبداً؛ احصل عليها من لوحة تحكم المزوّد.',
      close: 'إغلاق',
      groupLabel: '--- {label} ({n}) ---',
      notConfigured:
        'قبل استخدام صوت مزوّد سحابي، يرجى إعداد بيانات الاعتماد وتفعيله من الإعدادات → خدمات الصوت السحابية',
      googleFailed: 'فشل تركيب كلام Google: {msg}',
      xfyunFailed: 'فشل تركيب كلام iFlytek: {msg}',
      xfyunAuthHint:
        '401 يعني عادةً أن بيانات الاعتماد غير صالحة: استخدم APIKey/APISecret لخدمة تركيب الكلام (البث) (لوحة التحكم → تركيب الكلام → البث)، وليست مفاتيح خدمات أخرى مثل Spark LLM',
      volcFailed: 'فشل تركيب كلام Volcengine: {msg}'
    },

    azure: {
      sectionTitle: 'Azure Speech Service',
      enabled: 'Azure Speech Service',
      region: 'المنطقة',
      customEndpoint: 'نهاية مخصصة (اختياري)',
      subscriptionKey: 'مفتاح الاشتراك',
      endpointPlaceholder: 'https://<المورد>.cognitiveservices.azure.com',
      switchNote:
        'عند التفعيل، ينتقل المحرك الافتراضي عبر الإنترنت من Edge-TTS إلى Azure: تأتي قائمة الأصوات من Azure، ويتم عرض علامات النبرة ([happy] و[sad] وغيرها) باستخدام مشاعر SSML الأصلية في Azure بدلاً من إزاحات الإيقاع.',
      helpAzure:
        '1. سجّل الدخول إلى بوابة Azure وأنشئ مورد Speech (أو استخدم موردًا موجودًا).\n2. في صفحة نظرة عامة على المورد، انسخ المنطقة (مثل eastus) وأحد المفاتيح.\n3. الصق المفتاح في حقل مفتاح الاشتراك أعلاه واختر المنطقة المطابقة.\n4. انقر على «اختبار الاتصال»؛ وبعد التأكد من نجاحه، تنتقل قائمة الأصوات إلى أصوات Azure.',
      notConfigured: 'لم يتم تكوين Azure. فعّله وأدخل مفتاح الاشتراك في الإعدادات → خدمات الصوت.',
      failed: 'فشل توليف الصوت في Azure: {msg}'
    },

    dialog: {
      ok: 'موافق',
      textFilter: 'ملفات النص',
      audioFilter: 'ملفات الصوت',
      configDefaultName: 'voice-config.json',
      configFilter: 'إعدادات الصوت',
      invalidJson: 'ملف الإعدادات ليس بتنسيق JSON صالح',
      noVoiceInConfig: 'لم يُعثر على صوت محدد في ملف الإعدادات',
      unsupportedAudioExt: 'نوع ملف صوتي غير مدعوم: .{ext}'
    },

    help: {
      title: 'مساعدة',
      message: 'مولد الصوت متعدد الأصوات TTS — مساعدة',
      body:
        '1. العلامات\n' +
        '[A]...[O]  تبديل المتحدث (الافتراضي A-D؛ انقر "إضافة دور" على اليمين للتوسيع حتى 15؛ حدد صوتاً لكل دور أولاً)\n' +
        '[رقم]  إدراج إيقاف مؤقت بالمللي ثانية، مثال: [1000] = ثانية واحدة\n' +
        '[R]  إدراج صفارة\n' +
        'مثال: [A]مرحباً. [B]مرحباً! [1000][A]الاستمرار بعد ثانية واحدة. [E]وأنا الصوت ح. [R]\n\n' +
        '2. الخطوات\n' +
        '1. اختر صوتاً لكل دور على اليمين واضبط السرعة ومستوى الصوت والنبرة؛ إن كنت بحاجة لأكثر من 4، انقر "إضافة دور".\n' +
        '2. أدخل النص مع العلامات في المحرر.\n' +
        '3. استخدم "معاينة التحديد / معاينة كل النص" للتحقق من النتيجة أولاً.\n' +
        '4. اختر تنسيق الإخراج (WAV / MP3 / OGG / FLAC) ومسار الحفظ في الأسفل، ' +
        'ثم انقر "إنشاء الصوت".\n\n' +
        '3. إعادة استخدام الإعدادات\n' +
        '"ملف → حفظ الإعدادات" يخزن أصوات الأدوار الحالية مع السرعة/مستوى الصوت/النبرة كـ JSON؛ ' +
        'استخدم "ملف → فتح الإعدادات" لتحميلها لنصوص أخرى. الإعدادات التي تحتوي على أدوار إضافية (E-O) تقوم بتوسيع قائمة الأدوار تلقائياً عند التحميل.\n\n' +
        'اختصارات: Ctrl+O فتح نص، Ctrl+S حفظ نص، Ctrl+F بحث، Ctrl+H استبدال، F1 مساعدة.'
    },

    agreement: {
      title: 'اتفاقية المستخدم',
      message: 'اتفاقية المستخدم',
      body:
        'مرحباً بك في مولد الصوت متعدد الأصوات TTS ("البرنامج"). ' +
        'الرجاء قراءة هذه الاتفاقية قبل الاستخدام:\n\n' +
        '1. يُقدم البرنامج للدراسة والبحث وإنتاج الصوت الشخصي القانوني فقط. ' +
        'لا تستخدمه لإنشاء أي شيء غير قانوني أو مخالف أو ضد النظام العام.\n' +
        '2. التوليف الصوتي مقدم من خدمة Microsoft Edge الصوتية عبر الإنترنت؛ ' +
        'يتطلب الاتصال بالإنترنت. لا يُضمن توفر الخدمة.\n' +
        '3. يُقدم البرنامج "كما هو"، بدون أي ضمانات بخصوص ' +
        'دقة أو ملاءمة النتائج المُنشأة. أنت تتحمل كامل عواقب استخدامه.\n' +
        '4. يُصدر البرنامج بموجب رخصة المصادر المفتوحة GNU AGPL v3؛ يمكنك استخدامه وتعديله وتوزيعه بحرية وفقاً لتلك الرخصة. لا يجوز لك استخدام البرنامج لانتهاك الحقوق المشروعة لشركة مايكروسوفت أو مقدمي الخدمات الآخرين، أو لانتهاك أي قوانين أو لوائح معمول بها.\n' +
        '5. أنت مسؤول بالكامل عن محتوى الصوت الذي تنشئه وتخزنه وتنشره.\n\n' +
        'Copyright © 2026 Taizhou Jiangyan Zhongyu Information Technology Co., Ltd. All rights reserved.',
      accept: 'لقد قرأت اتفاقية المستخدم وأوافق عليها',
      decline: 'رفض والخروج',
      doNotShowAgain: 'عدم الإظهار في المرة القادمة'
    },

    about: {
      title: 'حول',
      message: 'مولد الصوت متعدد الأصوات TTS',
      version: 'الإصدار: {version}',
      tech: 'مبني باستخدام Electron + Vue 3. الأصوات مقدمة من Microsoft Edge TTS.',
      copyright: 'Copyright © 2026 Taizhou Jiangyan Zhongyu Information Technology Co., Ltd.',
      website: 'https://www.tzzhy.cn/',
      license: 'الترخيص: GNU AGPL v3',
      opensource: 'البرمجيات مفتوحة المصدر المستخدمة:'
    },

    diagnostics: {
      title: 'التشخيص',
      summary: 'معلومات تشخيص النظام',
      copy: 'نسخ'
    }
  }
}

export default arSA
