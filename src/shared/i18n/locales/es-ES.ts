/**
 * Paquete de idioma español (es-ES).
 *
 * Mensajes traducidos en su totalidad; voiceNames se deja vacío a propósito
 * (la API de Edge TTS ya devuelve nombres nativos: Helena, Álvaro…).
 * Los nombres de idioma/región se generan mediante ICU (Intl.DisplayNames);
 * solo se sobreescriben los dos códigos privados zh-CN-liaoning / zh-CN-shaanxi.
 *
 * Mnemónicos con el estilo Electron/GTK: «&Archivo» (GTK oculta (&X) automáticamente).
 */
import type { LocalePack } from '../types'
import { buildLocaleNames } from '../buildLocaleNames'

const esES: LocalePack = {
  voices: {
    voiceNames: {},
    localeNames: buildLocaleNames('es', {
      'zh-CN-liaoning': 'chino (mandarín del noreste, China)',
      'zh-CN-shaanxi': 'chino (mandarín de Shaanxi, China)'
    }),
    gender: { female: 'Mujer', male: 'Hombre' },
    displayPattern: '{name} - {region} - {gender}'
  },

  messages: {
    app: {
      title: 'Generador de audio multi-voz TTS',
      proxyMode: 'Proxy de red',
      proxyDirect: 'Conexión directa a Internet',
      proxySystem: 'Usar proxy del sistema',
      proxyCustom: 'Servidor proxy personalizado',
      proxyProtocol: 'Protocolo',
      proxyHost: 'Host',
      proxyPort: 'Puerto',
      copyright: '© 2026 Taizhou Jiangyan Zhongyu Information Technology Co., Ltd.'
    },

    menu: {
      file: '&Archivo',
      edit: '&Editar',
      language: '&Idioma',
      help: '&Ayuda',
      openText: '&Abrir texto...',
      saveText: 'Guardar &texto',
      openConfig: 'Abrir &configuración...',
      saveConfig: '&Guardar configuración',
      quit: '&Salir',
      undo: '&Deshacer',
      redo: '&Rehacer',
      cut: '&Cortar',
      copy: 'C&opiar',
      paste: '&Pegar',
      find: '&Buscar...',
      replace: 'R&eemplazar...',
      helpItem: 'A&yuda',
      agreement: 'Acuerdo de &usuario',
      checkUpdate: 'Buscar &actualizaciones',
      website: '&Sitio web',
      about: 'Acerca &de',
      settings: '&Configuración',
      cloudServices: 'Servicios de &voz...',
      offlineEngine: 'Motor &sin conexión...',
      diagnostics: '&Diagnóstico'
    },

    editor: {
      header:
        'Editor de texto (use [A]...[O] para cambiar de voz - de forma predeterminada A-D, añada más hasta 15 a la derecha; [número] para pausas, [R] para un pitido)',
      open: '📂 Abrir',
      findPlaceholder: 'Buscar',
      matchCase: 'Distinguir mayúsculas y minúsculas',
      prevMatch: 'Anterior',
      nextMatch: 'Siguiente',
      replacePlaceholder: 'Reemplazar con',
      replace: 'Reemplazar',
      replaceAll: 'Reemplazar todo',
      closeFind: 'Cerrar (Esc)',
      placeholder:
        'Introduzca el texto que desea convertir en voz..\n\nMarcadores:\n' +
        '[A]...[O] - cambiar la voz del locutor (de forma predeterminada A-D; añada más roles a la derecha, hasta 15)\n' +
        '[número] - pausa en milisegundos (p. ej. [1000] = 1 segundo)\n' +
        '[R] - insertar un pitido\n\n' +
        'Ejemplo:\n' +
        '[A]Hola, soy la voz A. [B]Y yo la voz B. [1000][C]Tras una pausa de 1 segundo, la voz C. [E]Yo soy la voz E. [R]',
      insertRole: '👤 Insertar {tag}',
      insertPause: '⏱️ Insertar pausa',
      pauseMs: 'Tiempo (ms):',
      insertBeep: '🔊 Insertar pitido [R]',
      quickPause: 'Pausas rápidas:',
      tone: 'Tono:',
      insertTone: 'Insertar tono',
      secondsShort: '{n} s',
      openText: '📂 Abrir texto',
      saveText: '💾 Guardar texto',
      textSaved: 'Texto guardado',
      preview: 'Escuchar:',
      previewSelection: '🎧 Escuchar selección',
      previewAll: '🔊 Escuchar todo el texto',
      charCount: '{n} caracteres'
    },

    roles: {
      title: 'Ajustes de voces',
      saveConfig: 'Guardar config.',
      loadConfig: 'Cargar config.',
      saveConfigTip:
        'Guardar la voz / velocidad / volumen / tono actuales en un archivo de configuración',
      loadConfigTip: 'Cargar voz / velocidad / volumen / tono desde un archivo de configuración',
      roleLabel: 'Rol {id}',
      addRole: 'Añadir rol',
      removeRole: 'Quitar rol',
      roleCount: 'Roles {n}/{max}',
      maxReachedTip: 'Se alcanzó el número máximo de roles (15)',
      moreRoles: 'Más roles',
      voice: 'Voz',
      unselected: '(ninguna seleccionada)',
      noOfflineModels: 'No hay modelos sin conexión: vaya a Configuración → Motor sin conexión...',
      groupLabel: '--- {label} ({n}) ---',
      rate: 'Velocidad {n} %',
      volume: 'Volumen {n} %',
      pitch: 'Tono {n} Hz'
    },

    extras: {
      title: 'Pistas de audio adicionales',
      intro: 'Introducción',
      outro: 'Cierre',
      bgm: 'Música de fondo',
      choose: 'Elegir archivo…',
      clear: 'Quitar',
      noFile: 'Sin archivo',
      volume: 'Volumen {n} %',
      bgmHint: 'La música de fondo se repite durante la narración'
    },

    output: {
      chooseFile: '💾 Archivo de salida...',
      noPath: 'No se ha seleccionado ningún archivo de salida',
      format: 'Formato:',
      generate: '🎵 Generar audio',
      stop: '⏹️ Detener'
    },

    preview: {
      title: 'Vista previa de audio',
      loading: 'Cargando audio...',
      ready: 'Listo para reproducir',
      readyClickHint: 'Listo (haga clic en ▶️ para reproducir)',
      playing: 'Reproduciendo...',
      paused: 'En pausa',
      ended: 'Reproducción finalizada',
      stopped: 'Detenido',
      loadFailed: 'Error al cargar el audio',
      progress: 'Posición:',
      play: '▶️ Reproducir',
      pause: '⏸️ Pausa',
      stop: '⏹️ Detener',
      volume: 'Volumen:',
      close: '❌ Cerrar'
    },

    message: {
      ready: 'Listo',
      inputText: '¡Introduzca algún texto!',
      selectOutput: '¡Elija una ruta de archivo de salida!',
      generating: 'Generando audio...',
      generatingPreview: 'Generando audio de vista previa...',
      selectForPreview: '¡Seleccione primero el texto que desea escuchar!',
      previewReady: '¡El audio de vista previa está listo!',
      audioGenerated: '¡Audio generado! {path}',
      subtitleSaved: 'Subtítulo guardado: {path}',
      stopped: 'Generación detenida.',
      errorPrefix: 'Error: {msg}',
      configSaved: 'Configuración guardada: {path}',
      configLoaded: '¡Ajustes de voces cargados!',
      textEmpty: 'El texto está vacío, no hay nada que guardar.',
      textSaved: 'Texto guardado: {path}',
      opened: 'Abierto: {path}'
    },

    update: {
      checking: 'Buscando actualizaciones...',
      available: 'Nueva versión {version} disponible, descargando...',
      notAvailable: 'Ya utiliza la última versión.',
      downloadProgress: 'Descargando actualización... {percent}%',
      downloaded: 'Versión {version} descargada. ¿Reiniciar para instalar?',
      install: 'Reiniciar e instalar',
      later: 'Más tarde',
      checkFailed: 'Error al buscar actualizaciones.',
      dialogTitle: 'Actualización disponible',
      dialogBody: 'Hay una nueva versión ({version}) disponible. ¿Descargar e instalar ahora?',
      dialogInstall: 'Instalar ahora',
      dialogLater: 'Recordármelo más tarde',
      dialogNever: 'No recordármelo para esta versión'
    },
    tones: {
      happy: 'Alegre',
      sad: 'Triste',
      angry: 'Enfadado',
      gentle: 'Suave',
      excited: 'Entusiasmado',
      calm: 'Tranquilo'
    },
    subtitle: {
      label: 'Subtítulos',
      none: 'Ninguno',
      lrc: 'LRC',
      srt: 'SRT'
    },

    tts: {
      parsing: 'Analizando texto...',
      parsingPreview: 'Analizando texto de vista previa...',
      noValidText: 'No se encontró ningún texto válido',
      roleNoVoice: 'El rol {role} no tiene una voz seleccionada',
      cooldown: 'Espera tras la recuperación de red, continuación en {sec} s...',
      generatingRole: 'Generando la voz del rol {role} ({index}/{total})...',
      retrying: 'Red interrumpida para el rol {role} ({reason}), reintentando {attempt}/{max}...',
      cacheHit: 'Rol {role} cargado desde la caché local ({index}/{total})',
      pauseAdded: 'Pausa añadida: {ms} ms',
      beepAdded: 'Pitido añadido',
      noAudio: 'No se generó ningún audio',
      noSegments: 'No hay segmentos de audio para concatenar',
      merging: 'Combinando segmentos de audio...',
      mixingExtras: 'Mezclando introducción / música de fondo / cierre...',
      extrasLoadFailed: 'No se pudo cargar el audio adicional {file}: {msg}',
      encoding: 'Codificando como {format}...',
      done: '¡Generación de audio completada!',
      previewDone: '¡Generación del audio de vista previa completada!',
      failFinal:
        'Un segmento de voz falló {max} veces seguidas o está incompleto ({msg}). ' +
        'Los segmentos completados se conservan en la caché local. Compruebe su red y ' +
        'vuelva a hacer clic en Generar para reanudar desde el punto de interrupción.',
      streamInterrupted: 'El flujo de audio terminó antes de completarse la transferencia',
      connClosedEarly: 'Conexión cerrada antes de tiempo',
      audioTruncated: 'Audio incompleto (el servidor terminó antes de tiempo)',
      emptyAudio: 'Datos de audio vacíos',
      edge50x:
        'Error del servidor de Edge TTS ({msg}), generación de audio cancelada. Inténtelo más tarde.',
      segmentFailed: 'Error al generar el segmento de voz: {msg}',
      piperOffline: 'Rol {role} sintetizado por el motor sin conexión (Piper)',
      piperUnavailable:
        'Modelo sin conexión del rol {role} no disponible: descargue un modelo en Configuración → Motor sin conexión...',
      edgeFallback: 'Falló la síntesis de Azure del rol {role}, volviendo al motor en línea Edge',
      piperFallback:
        'Falló la síntesis en línea del rol {role}, usando el motor sin conexión (Piper)',
      unknownError: 'Error desconocido'
    },

    piper: {
      title: 'Ajustes del motor sin conexión',
      strategy: 'Estrategia de uso',
      strategyHint:
        'Uso del motor sin conexión (Piper); con «Solo sin conexión», la lista de voces muestra solo modelos descargados',
      strategy_off: 'Solo en línea',
      strategy_fallback: 'Primero en línea (recomendado)',
      strategy_prefer: 'Solo sin conexión',
      engineUnavailable:
        'El motor sin conexión no está disponible en esta plataforma. La síntesis de voz utilizará el servicio en línea.',
      size: '{n} MB',
      state_downloaded: 'Descargado',
      state_notDownloaded: 'No descargado',
      download: 'Descargar',
      remove: 'Eliminar',
      downloading: 'Descargando...',
      downloadingPercent: 'Descargando... {percent}%',
      resuming: 'Reanudando... (archivo parcial encontrado)',
      resumingPercent: 'Reanudando... {percent}%',
      downloadDone: 'Modelo descargado.',
      downloadFailed: 'Error al descargar el modelo: {msg}',
      confirmRemove:
        '¿Eliminar el modelo {name}? La síntesis sin conexión no estará disponible hasta volver a descargarlo.',
      removed: 'Modelo eliminado.',
      downloadInProgress: 'Este modelo ya se está descargando',
      filterPlaceholder: 'Filtrar idiomas o voces...',
      close: 'Cerrar'
    },

    cloud: {
      title: 'Servicios de voz en la nube',
      google: 'Google Cloud Text-to-Speech',
      xfyun: 'iFlytek',
      volc: 'Volcengine',
      apiKey: 'API Key',
      appId: 'App ID',
      apiSecret: 'API Secret',
      toggleSecret: 'Mostrar/ocultar texto',
      helpTitle: 'Cómo obtener las claves de API',
      openConsole: 'Abrir consola',
      helpGoogle:
        '1. Abra Google Cloud Console y cree o seleccione un proyecto.\n2. Active la API de Cloud Text-to-Speech.\n3. Vaya a API y servicios → Credenciales → Crear credenciales → Clave de API.\n4. Copie la clave y péguela en el campo API Key de arriba.',
      helpXfyun:
        '1. Inicie sesión en la plataforma abierta de iFlytek (www.xfyun.cn) y complete la verificación.\n2. Cree una aplicación y abra Síntesis de voz → versión en streaming para obtener el paquete de prueba gratuito.\n3. Copie APPID, APISecret y APIKey desde la página del servicio (los tres deben pertenecer a la misma aplicación).\n4. Rellene los campos de arriba en el orden de la consola.',
      helpVolc:
        '1. Inicie sesión en la consola de Volcengine y active el servicio de tecnología de voz.\n2. Copie el App ID de la aplicación en la página de gestión de aplicaciones.\n3. Cree y copie una clave de API en la página de gestión de claves de API.\n4. Péguelos en los campos App ID y API Key de arriba.',
      test: 'Probar conexión',
      testing: 'Probando…',
      testOk: 'Conexión correcta',
      testFailed: 'Error de conexión: {msg}',
      keysNote:
        'Las credenciales se guardan solo localmente (en el archivo de configuración del directorio de datos de usuario) y nunca se suben. Consígalas en la consola del proveedor.',
      close: 'Cerrar',
      groupLabel: '--- {label} ({n}) ---',
      notConfigured:
        'Antes de usar una voz de un proveedor en la nube, configure las credenciales en Configuración → Servicios de voz en la nube y actívelo',
      googleFailed: 'Error de síntesis de voz de Google: {msg}',
      xfyunFailed: 'Error de síntesis de voz de iFlytek: {msg}',
      xfyunAuthHint:
        '401 normalmente significa que las credenciales no son válidas: use el APIKey/APISecret del servicio Síntesis de voz (streaming) (Consola → Síntesis de voz → Streaming), no claves de otros servicios como Spark LLM',
      volcFailed: 'Error de síntesis de voz de Volcengine: {msg}'
    },

    azure: {
      sectionTitle: 'Azure Speech Service',
      enabled: 'Azure Speech Service',
      region: 'Región',
      customEndpoint: 'Punto de conexión personalizado (opcional)',
      subscriptionKey: 'Clave de suscripción',
      endpointPlaceholder: 'https://<recurso>.cognitiveservices.azure.com',
      switchNote:
        'Al activarlo, el motor en línea predeterminado cambia de Edge-TTS a Azure: la lista de voces procede de Azure y las etiquetas de tono ([happy], [sad], etc.) se renderizan con emociones SSML nativas de Azure en lugar de desplazamientos de prosodia.',
      helpAzure:
        '1. Inicie sesión en Azure Portal y cree un recurso de Voz (o use uno existente).\n2. En la página de información general del recurso, copie la Región (por ejemplo, eastus) y una de las Claves.\n3. Pegue la clave en el campo Clave de suscripción de arriba y seleccione la región correspondiente.\n4. Haga clic en «Probar conexión»; cuando se valide, la lista de voces cambiará a las voces de Azure.',
      notConfigured:
        'Azure no está configurado. Actívelo y escriba la clave de suscripción en Ajustes → Servicios de voz.',
      failed: 'Error en la síntesis de voz de Azure: {msg}'
    },

    dialog: {
      ok: 'Aceptar',
      textFilter: 'Archivos de texto',
      audioFilter: 'Archivos de audio',
      configDefaultName: 'voice-config.json',
      configFilter: 'Configuración de voces',
      invalidJson: 'El archivo de configuración no es un JSON válido',
      noVoiceInConfig: 'No se encontró ninguna voz seleccionada en el archivo de configuración',
      unsupportedAudioExt: 'Tipo de archivo de audio no compatible: .{ext}'
    },

    help: {
      title: 'Ayuda',
      message: 'Generador de audio multi-voz TTS — Ayuda',
      body:
        '1. Marcadores\n' +
        '[A]...[O]  cambiar de locutor (de forma predeterminada A-D; haga clic en «Añadir rol» a la derecha para ampliar hasta 15; asigne primero una voz a cada rol)\n' +
        '[número]  insertar una pausa en milisegundos, p. ej. [1000] = 1 segundo\n' +
        '[R]  insertar un pitido\n' +
        'Ejemplo: [A]Hola. [B]¡Hola! [1000][A]Continúa tras un segundo. [E]Yo soy la voz E. [R]\n\n' +
        '2. Pasos\n' +
        '1. Elija una voz para cada rol a la derecha y ajuste velocidad, volumen y tono; si necesita más de 4, haga clic en «Añadir rol».\n' +
        '2. Introduzca el texto con marcadores en el editor.\n' +
        '3. Use «Escuchar selección / Escuchar todo el texto» para comprobar primero el resultado.\n' +
        '4. Elija abajo un formato de salida (WAV / MP3 / OGG / FLAC) y una ruta de guardado, ' +
        'y haga clic en «Generar audio».\n\n' +
        '3. Reutilización de configuraciones\n' +
        '«Archivo → Guardar config.» guarda las voces de los roles actuales con velocidad/volumen/tono como JSON; ' +
        'use «Archivo → Abrir configuración» para cargarlas en otros guiones. Una config. con roles adicionales (E-O) amplía automáticamente la lista de roles al cargarla.\n\n' +
        'Atajos: Ctrl+O Abrir texto, Ctrl+S Guardar texto, Ctrl+F Buscar, Ctrl+H Reemplazar, F1 Ayuda.'
    },

    agreement: {
      title: 'Acuerdo de usuario',
      message: 'Acuerdo de usuario',
      body:
        'Bienvenido al Generador de audio multi-voz TTS («el Software»). ' +
        'Lea este acuerdo antes de usarlo:\n\n' +
        '1. El Software se proporciona únicamente para estudio, investigación y producción de voz personal lícita. ' +
        'No lo utilice para crear nada ilegal, infractor o contrario al orden público.\n' +
        '2. La síntesis de voz la proporciona el servicio de voz en línea de Microsoft Edge; ' +
        'se requiere conexión a Internet. No se garantiza la disponibilidad del servicio.\n' +
        '3. El Software se proporciona «tal cual», sin garantías de ningún tipo sobre ' +
        'la exactitud o idoneidad de los resultados generados. Usted asume todas las consecuencias de su uso.\n' +
        '4. Este Software se publica bajo la licencia de código abierto GNU AGPL v3; puede usarlo, modificarlo y distribuirlo libremente de conformidad con dicha licencia. No puede utilizar el Software para infringir los derechos legítimos de Microsoft u otros proveedores de servicios, ni para violar ninguna ley o normativa aplicable.\n' +
        '5. Usted es plenamente responsable del contenido de audio que genere, guarde y distribuya.\n\n' +
        'Copyright © 2026 Taizhou Jiangyan Zhongyu Information Technology Co., Ltd. All rights reserved.',
      accept: 'He leído y acepto el Acuerdo de usuario',
      decline: 'No aceptar y salir',
      doNotShowAgain: 'No volver a mostrarlo la próxima vez'
    },

    about: {
      title: 'Acerca de',
      message: 'Generador de audio multi-voz TTS',
      version: 'Versión: {version}',
      tech: 'Desarrollado con Electron + Vue 3. Voces proporcionadas por Microsoft Edge TTS.',
      copyright: 'Copyright © 2026 Taizhou Jiangyan Zhongyu Information Technology Co., Ltd.',
      website: 'https://www.tzzhy.cn/',
      license: 'Licencia: GNU AGPL v3',
      opensource: 'Software de código abierto utilizado:'
    },

    diagnostics: {
      title: 'Diagnóstico',
      summary: 'Información de diagnóstico del sistema',
      copy: 'Copiar'
    }
  }
}

export default esES
