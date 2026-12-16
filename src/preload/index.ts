import { contextBridge, ipcRenderer } from 'electron'
import { electronAPI } from '@electron-toolkit/preload'
import { IpcChannels } from '../shared/ipc'
import type {
  AudioFormat,
  CloudProviderId,
  CloudTestResult,
  CloudVoicesPayload,
  ErrorPayload,
  StoppedPayload,
  FinishedPayload,
  GenerateRequest,
  LoadedRoleSettings,
  PiperDownloadProgress,
  PiperListPayload,
  PreviewRequest,
  ProgressPayload,
  RoleVoiceSettings,
  UpdateEvent,
  VoiceInfo
} from '../shared/types'

function subscribe<T>(channel: string, cb: (payload: T) => void): () => void {
  const listener = (_e: Electron.IpcRendererEvent, payload: T): void => cb(payload)
  ipcRenderer.on(channel, listener)
  return () => {
    ipcRenderer.removeListener(channel, listener)
  }
}

/** 暴露给渲染进程的 API（类型见 src/preload/index.d.ts） */
const api = {
  // TTS
  listVoices: (): Promise<VoiceInfo[]> => ipcRenderer.invoke(IpcChannels.listVoices),
  generate: (req: GenerateRequest): Promise<void> => ipcRenderer.invoke(IpcChannels.generate, req),
  preview: (req: PreviewRequest): Promise<void> => ipcRenderer.invoke(IpcChannels.preview, req),
  stop: (): Promise<void> => ipcRenderer.invoke(IpcChannels.stop),

  // 设置持久化
  getSetting: <T = unknown>(key: string): Promise<T> =>
    ipcRenderer.invoke(IpcChannels.settingsGet, key),
  setSetting: (key: string, value: unknown): Promise<void> =>
    ipcRenderer.invoke(IpcChannels.settingsSet, key, value),

  // 文件对话框
  openTextFile: (): Promise<{ path: string; content: string } | null> =>
    ipcRenderer.invoke(IpcChannels.dialogOpenTextFile),
  saveTextFile: (content: string): Promise<string | null> =>
    ipcRenderer.invoke(IpcChannels.dialogSaveTextFile, content),
  saveAudioFile: (format: AudioFormat): Promise<string | null> =>
    ipcRenderer.invoke(IpcChannels.dialogSaveAudioFile, format),
  pickAudioFile: (): Promise<string | null> => ipcRenderer.invoke(IpcChannels.dialogPickAudioFile),
  readAudioFile: (filePath: string): Promise<Uint8Array> =>
    ipcRenderer.invoke(IpcChannels.readAudioFile, filePath),

  // 角色语音配置文件
  saveRoleSettings: (settings: RoleVoiceSettings): Promise<string | null> =>
    ipcRenderer.invoke(IpcChannels.configSaveRoleSettings, settings),
  loadRoleSettings: (): Promise<LoadedRoleSettings | null> =>
    ipcRenderer.invoke(IpcChannels.configLoadRoleSettings),

  // 界面语言：订阅主进程“语言”菜单的切换广播（启动偏好通过 getSetting('locale') 读取）
  onLocaleChanged: (cb: (code: string) => void): (() => void) =>
    subscribe(IpcChannels.localeChanged, cb),

  // 拒绝用户协议：退出应用
  quitApp: (): Promise<void> => ipcRenderer.invoke(IpcChannels.appQuit),

  // 自动更新
  checkForUpdates: (): Promise<void> => ipcRenderer.invoke(IpcChannels.updateCheck),
  installUpdate: (): Promise<void> => ipcRenderer.invoke(IpcChannels.updateInstall),
  downloadUpdate: (): Promise<void> => ipcRenderer.invoke(IpcChannels.updateDownload),
  skipUpdateVersion: (version: string): Promise<void> =>
    ipcRenderer.invoke(IpcChannels.updateSkipVersion, version),
  onUpdateEvent: (cb: (event: UpdateEvent) => void): (() => void) => {
    const channels: Array<[string, UpdateEvent['type']]> = [
      [IpcChannels.updateChecking, 'checking'],
      [IpcChannels.updateAvailable, 'available'],
      [IpcChannels.updateNotAvailable, 'not-available'],
      [IpcChannels.updateDownloadProgress, 'download-progress'],
      [IpcChannels.updateDownloaded, 'downloaded'],
      [IpcChannels.updateError, 'error']
    ]
    const listeners = channels.map(([channel, type]) => {
      const listener = (_e: Electron.IpcRendererEvent, payload: unknown): void => {
        cb({ type, ...(payload as object) } as UpdateEvent)
      }
      ipcRenderer.on(channel, listener)
      return { channel, listener }
    })
    return () => {
      listeners.forEach(({ channel, listener }) => ipcRenderer.removeListener(channel, listener))
    }
  },

  // 主菜单动作
  onMenuAction: (cb: (actionId: string) => void): (() => void) =>
    subscribe(IpcChannels.menuAction, cb),

  // Piper 离线引擎：模型清单 / 下载（进度推送）/ 删除
  piperList: (): Promise<PiperListPayload> => ipcRenderer.invoke(IpcChannels.piperList),
  piperDownload: (id: string): Promise<void> => ipcRenderer.invoke(IpcChannels.piperDownload, id),
  piperRemove: (id: string): Promise<void> => ipcRenderer.invoke(IpcChannels.piperRemove, id),
  onPiperDownloadProgress: (cb: (p: PiperDownloadProgress) => void): (() => void) =>
    subscribe(IpcChannels.piperDownloadProgress, cb),

  // 云服务商：音色清单 / 凭据连接测试
  cloudVoices: (): Promise<CloudVoicesPayload> => ipcRenderer.invoke(IpcChannels.cloudVoices),
  cloudTest: (provider: CloudProviderId): Promise<CloudTestResult> =>
    ipcRenderer.invoke(IpcChannels.cloudTest, { provider }),

  // Azure 语音服务：凭据连接测试（音色清单走 listVoices，启用时服务端自动切换）
  azureTest: (): Promise<CloudTestResult> => ipcRenderer.invoke(IpcChannels.azureTest),

  // 外部链接（主进程 https 白名单校验后经 shell.openExternal 打开系统浏览器）
  openExternal: (url: string): Promise<void> => ipcRenderer.invoke(IpcChannels.openExternal, url),

  // 事件订阅（返回取消订阅函数）
  onProgress: (cb: (payload: ProgressPayload) => void): (() => void) =>
    subscribe(IpcChannels.progress, cb),
  onFinished: (cb: (payload: FinishedPayload) => void): (() => void) =>
    subscribe(IpcChannels.finished, cb),
  onError: (cb: (payload: ErrorPayload) => void): (() => void) =>
    subscribe(IpcChannels.taskError, cb),
  onStopped: (cb: (payload: StoppedPayload) => void): (() => void) =>
    subscribe(IpcChannels.taskStopped, cb)
}

if (process.contextIsolated) {
  try {
    contextBridge.exposeInMainWorld('electron', electronAPI)
    contextBridge.exposeInMainWorld('api', api)
  } catch (error) {
    console.error(error)
  }
} else {
  // @ts-ignore (define in dts)
  window.electron = electronAPI
  // @ts-ignore (define in dts)
  window.api = api
}
