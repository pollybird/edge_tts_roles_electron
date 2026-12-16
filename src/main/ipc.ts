import { app, dialog, ipcMain, shell } from 'electron'
import type { BrowserWindow } from 'electron'
import { readFile, writeFile } from 'fs/promises'
import { extname, join } from 'path'
import { IpcChannels } from '../shared/ipc'
import { createT } from '../shared/i18n'
import { ALL_ROLE_IDS } from '../shared/types'
import type {
  AudioFormat,
  CloudProviderId,
  CloudTestResult,
  CloudVoicesPayload,
  GenerateRequest,
  LoadedRoleSettings,
  PiperDownloadProgress,
  PiperListPayload,
  PreviewRequest,
  RoleId,
  RoleVoiceSettings
} from '../shared/types'
import { CLOUD_PROVIDER_IDS } from '../shared/types'
import { getSetting, setSetting } from './settings'
import type { SettingsSchema } from './settings'
import { ttsService } from './ttsService'
import { getCloudVoices, testCloudProvider } from './tts/cloud'
import { testAzureConnection } from './tts/azure'
import { PIPER_VOICES } from './tts/piper/models'
import { locatePiperBinary } from './tts/piper/locate'

/** 允许读取的音频扩展名（与文件选择对话框保持一致） */
const AUDIO_EXTENSIONS = new Set(['mp3', 'wav', 'ogg', 'flac', 'm4a', 'aac', 'opus', 'wma'])

/** 注册全部 IPC handler（在 app ready 后调用一次） */
export function registerIpcHandlers(getWindow: () => BrowserWindow | null): void {
  ipcMain.handle(IpcChannels.listVoices, () => ttsService.listVoices())

  ipcMain.handle(IpcChannels.generate, async (_e, req: GenerateRequest) => {
    const win = getWindow()
    if (win) await ttsService.generate(win, req)
  })

  ipcMain.handle(IpcChannels.preview, async (_e, req: PreviewRequest) => {
    const win = getWindow()
    if (win) await ttsService.preview(win, req)
  })

  ipcMain.handle(IpcChannels.stop, () => ttsService.stop())

  // 用户在首次运行的用户协议弹窗中选择“不同意并退出”
  ipcMain.handle(IpcChannels.appQuit, () => app.quit())

  ipcMain.handle(IpcChannels.settingsGet, (_e, key: string) =>
    getSetting(key as keyof SettingsSchema)
  )

  ipcMain.handle(IpcChannels.settingsSet, (_e, key: string, value: unknown) => {
    setSetting(key as keyof SettingsSchema, value as SettingsSchema[keyof SettingsSchema])
  })

  ipcMain.handle(IpcChannels.dialogOpenTextFile, async () => {
    const win = getWindow()
    if (!win) return null
    const t = createT()
    const { canceled, filePaths } = await dialog.showOpenDialog(win, {
      filters: [{ name: t('dialog.textFilter'), extensions: ['txt'] }],
      properties: ['openFile']
    })
    if (canceled || filePaths.length === 0) return null
    const content = await readFile(filePaths[0], 'utf-8')
    return { path: filePaths[0], content }
  })

  ipcMain.handle(IpcChannels.dialogSaveTextFile, async (_e, content: string) => {
    const win = getWindow()
    if (!win) return null
    const t = createT()
    const { canceled, filePath } = await dialog.showSaveDialog(win, {
      filters: [{ name: t('dialog.textFilter'), extensions: ['txt'] }]
    })
    if (canceled || !filePath) return null
    await writeFile(filePath, content, 'utf-8')
    return filePath
  })

  ipcMain.handle(IpcChannels.dialogSaveAudioFile, async (_e, format: AudioFormat) => {
    const win = getWindow()
    if (!win) return null
    const t = createT()
    const { canceled, filePath } = await dialog.showSaveDialog(win, {
      defaultPath: join(app.getPath('music'), `output.${format}`),
      filters: [{ name: t('dialog.audioFilter'), extensions: [format] }]
    })
    return canceled ? null : filePath
  })

  ipcMain.handle(IpcChannels.dialogPickAudioFile, async () => {
    const win = getWindow()
    if (!win) return null
    const t = createT()
    const { canceled, filePaths } = await dialog.showOpenDialog(win, {
      filters: [
        {
          name: t('dialog.audioFilter'),
          extensions: ['mp3', 'wav', 'ogg', 'flac', 'm4a', 'aac', 'opus', 'wma']
        }
      ],
      properties: ['openFile']
    })
    if (canceled || filePaths.length === 0) return null
    return filePaths[0]
  })

  ipcMain.handle(IpcChannels.readAudioFile, async (_e, filePath: string) => {
    // 仅允许读取常见音频扩展名，避免渲染进程借该通道读取任意文件
    const ext = extname(filePath).slice(1).toLowerCase()
    if (!AUDIO_EXTENSIONS.has(ext)) {
      throw new Error(createT()('dialog.unsupportedAudioExt', { ext }))
    }
    const buf = await readFile(filePath)
    return new Uint8Array(buf.buffer, buf.byteOffset, buf.byteLength)
  })

  ipcMain.handle(IpcChannels.configSaveRoleSettings, async (_e, settings: RoleVoiceSettings) => {
    const win = getWindow()
    if (!win) return null
    const t = createT()
    const { canceled, filePath } = await dialog.showSaveDialog(win, {
      defaultPath: join(app.getPath('documents'), t('dialog.configDefaultName')),
      filters: [{ name: t('dialog.configFilter'), extensions: ['json'] }]
    })
    if (canceled || !filePath) return null
    const payload = {
      app: 'edge-tts-roles',
      version: 1,
      savedAt: new Date().toISOString(),
      roleSettings: settings
    }
    await writeFile(filePath, JSON.stringify(payload, null, 2), 'utf-8')
    return filePath
  })

  ipcMain.handle(IpcChannels.configLoadRoleSettings, async () => {
    const win = getWindow()
    if (!win) return null
    const t = createT()
    const { canceled, filePaths } = await dialog.showOpenDialog(win, {
      filters: [{ name: t('dialog.configFilter'), extensions: ['json'] }],
      properties: ['openFile']
    })
    if (canceled || filePaths.length === 0) return null

    let parsed: unknown
    try {
      parsed = JSON.parse(await readFile(filePaths[0], 'utf-8'))
    } catch {
      throw new Error(t('dialog.invalidJson'))
    }
    return normalizeRoleSettings(parsed)
  })

  // ── 云服务商：音色清单 / 凭据连接测试 ────────────────────────────────────
  ipcMain.handle(IpcChannels.cloudVoices, async (): Promise<CloudVoicesPayload> => {
    return getCloudVoices()
  })

  ipcMain.handle(
    IpcChannels.cloudTest,
    async (_e, req: { provider: CloudProviderId }): Promise<CloudTestResult> => {
      const provider = req?.provider
      if (!CLOUD_PROVIDER_IDS.includes(provider)) {
        throw new Error(`unknown cloud provider: ${String(provider)}`)
      }
      return testCloudProvider(provider)
    }
  )

  // Azure 连接测试：拉取音色列表 + 用首音色做一次微型合成（渲染层先 setSetting 持久化凭据）
  ipcMain.handle(IpcChannels.azureTest, async (): Promise<CloudTestResult> => {
    return testAzureConnection()
  })

  // 打开外部链接：仅允许白名单内 https 控制台地址（防任意 URL 注入 shell.openExternal）
  const EXTERNAL_URL_ALLOWLIST = new Set([
    'console.cloud.google.com',
    'console.xfyun.cn',
    'www.xfyun.cn',
    'console.volcengine.com',
    'portal.azure.com'
  ])
  ipcMain.handle(IpcChannels.openExternal, (_e, rawUrl: string): Promise<void> => {
    let url: URL
    try {
      url = new URL(rawUrl)
    } catch {
      throw new Error(`invalid url: ${String(rawUrl)}`)
    }
    if (url.protocol !== 'https:' || !EXTERNAL_URL_ALLOWLIST.has(url.hostname)) {
      throw new Error(`url not allowed: ${rawUrl}`)
    }
    return shell.openExternal(url.toString())
  })

  // ── Piper 离线引擎：模型清单 / 下载 / 删除 ──────────────────────────────
  // 防并发：同一模型同时仅允许一个下载任务
  const piperDownloading = new Set<string>()

  ipcMain.handle(IpcChannels.piperList, async (): Promise<PiperListPayload> => {
    let engineAvailable = false
    try {
      engineAvailable = locatePiperBinary(app.isPackaged, app.getAppPath()) !== null
    } catch {
      engineAvailable = false
    }
    const mgr = ttsService.piperModels
    const voices = await Promise.all(
      PIPER_VOICES.map(async (v) => ({
        id: v.id,
        voiceName: v.voiceName,
        langName: v.langName,
        quality: v.quality,
        sizeMB: v.sizeMB,
        downloaded: await mgr.isDownloaded(v.id)
      }))
    )
    return { engineAvailable, voices }
  })

  ipcMain.handle(IpcChannels.piperDownload, async (_e, id: string) => {
    if (typeof id !== 'string' || !ttsService.piperModels.byId(id)) {
      throw new Error(`unknown piper voice: ${id}`)
    }
    if (piperDownloading.has(id)) {
      throw new Error(createT()('piper.downloadInProgress'))
    }
    piperDownloading.add(id)
    try {
      await ttsService.piperModels.download(id, (p) => {
        const payload: PiperDownloadProgress = {
          id,
          received: p.received,
          total: p.total,
          resuming: p.resuming
        }
        getWindow()?.webContents.send(IpcChannels.piperDownloadProgress, payload)
      })
    } finally {
      piperDownloading.delete(id)
    }
  })

  ipcMain.handle(IpcChannels.piperRemove, async (_e, id: string) => {
    if (typeof id !== 'string' || !ttsService.piperModels.byId(id)) {
      throw new Error(`unknown piper voice: ${id}`)
    }
    if (piperDownloading.has(id)) {
      throw new Error(createT()('piper.downloadInProgress'))
    }
    await ttsService.piperModels.remove(id)
  })
}

/**
 * 校验并规范化角色语音配置。
 * 兼容两种文件形态：包装版 { roleSettings: {...} } 与裸 RoleVoiceSettings。
 * 返回全量 15 键 settings（缺失角色补默认值），以及 activeIds（文件中实际出现的合法角色，
 * 按 A→O 排序）——渲染层据此决定界面展开到多少个角色卡片。
 * 至少有一个角色选择了发音人才视为有效配置。
 */
function normalizeRoleSettings(input: unknown): LoadedRoleSettings {
  const source = (input ?? {}) as Record<string, unknown>
  const rawSettings =
    typeof source['roleSettings'] === 'object' && source['roleSettings'] !== null
      ? (source['roleSettings'] as Record<string, unknown>)
      : source

  const clamp = (v: unknown): number => {
    const n = typeof v === 'number' && Number.isFinite(v) ? Math.round(v) : 0
    return Math.max(-100, Math.min(100, n))
  }

  // 文件中实际出现的合法角色（去重、A→O 排序）
  const presentIds: RoleId[] = ALL_ROLE_IDS.filter((id) => id in rawSettings)

  const settings = {} as RoleVoiceSettings
  for (const id of ALL_ROLE_IDS) {
    const entry = (rawSettings[id] ?? {}) as Record<string, unknown>
    settings[id] = {
      voice: typeof entry.voice === 'string' ? entry.voice : '',
      rate: clamp(entry.rate),
      volume: clamp(entry.volume),
      pitch: clamp(entry.pitch)
    }
  }

  const anyVoice = presentIds.some((id) => settings[id].voice !== '')
  if (!anyVoice) throw new Error(createT()('dialog.noVoiceInConfig'))

  return { settings, activeIds: presentIds }
}
