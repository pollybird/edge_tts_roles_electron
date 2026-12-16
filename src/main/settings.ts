import { safeStorage } from 'electron'
import Store from 'electron-store'
import type {
  AudioFormat,
  AzureSettings,
  CloudProvidersSettings,
  CloudProxySettings,
  PiperFallback,
  RoleId,
  RoleVoiceSettings
} from '../shared/types'
import {
  ALL_ROLE_IDS,
  DEFAULT_ROLE_IDS,
  isRoleId,
  createDefaultCloudProviders,
  createDefaultAzureSettings,
  DEFAULT_CLOUD_PROXY
} from '../shared/types'

export type { PiperFallback }

export interface SettingsSchema {
  roleSettings: RoleVoiceSettings
  /** 当前界面激活的角色列表（A–O 子集，长度 4–15；默认 A–D），跨重启持久化 */
  activeRoleIds: RoleId[]
  outputPath: string
  audioFormat: AudioFormat
  /** 界面语言偏好（'' = 跟随系统语言） */
  locale: string
  /** 用户是否已同意用户协议（首次运行为 false，必须在协议弹窗中同意后才能使用） */
  agreementAccepted: boolean
  /** 用户选择“不再提示”的更新版本号（'' = 未跳过任何版本；更高版本仍会弹出更新确认） */
  updateSkippedVersion: string
  /** Piper 离线兜底策略（默认 fallback：单段在线重试耗尽后自动离线合成） */
  piperFallback: PiperFallback
  /** 云服务商凭据（Google/讯飞/火山引擎；敏感字段经 safeStorage 加密后落盘） */
  cloudProviders: CloudProvidersSettings
  cloudProxy: CloudProxySettings
  /** Azure 语音服务凭据（启用后替换默认 Edge 在线引擎与发音人列表；subscriptionKey 加密落盘） */
  azure: AzureSettings
}

const defaultRoleSettings = (): RoleVoiceSettings =>
  Object.fromEntries(
    ALL_ROLE_IDS.map((id) => [id, { voice: '', rate: 0, volume: 0, pitch: 0 }])
  ) as RoleVoiceSettings

/** 用户设置持久化（基于 electron-store，字段写入后自动落盘） */
const store = new Store<SettingsSchema>({
  defaults: {
    roleSettings: defaultRoleSettings(),
    activeRoleIds: [...DEFAULT_ROLE_IDS],
    outputPath: '',
    audioFormat: 'wav',
    locale: '',
    agreementAccepted: false,
    updateSkippedVersion: '',
    piperFallback: 'fallback',
    cloudProviders: createDefaultCloudProviders(),
    cloudProxy: DEFAULT_CLOUD_PROXY,
    azure: createDefaultAzureSettings()
  }
})

/**
 * safeStorage 是否可用（Linux 需系统钥匙串，且需 app.ready 之后；单测中 electron 被 mock
 * 时 safeStorage 可能为 undefined）。不可用时回退为明文，保证功能不被阻断。
 */
function canEncrypt(): boolean {
  return !!(
    safeStorage &&
    typeof safeStorage.isEncryptionAvailable === 'function' &&
    safeStorage.isEncryptionAvailable()
  )
}

/** 加密单个凭据字段：空串不加密，保持默认值可读；加密失败回退明文 */
function encryptSecret(value: string): string {
  if (!value) return ''
  if (!canEncrypt()) return value
  try {
    return safeStorage.encryptString(value).toString('base64')
  } catch {
    return value
  }
}

/** 解密单个凭据字段：空串直接返回；解密失败视为历史明文数据，原样返回（兼容迁移） */
function decryptSecret(value: string): string {
  if (!value) return ''
  if (!canEncrypt()) return value
  try {
    return safeStorage.decryptString(Buffer.from(value, 'base64'))
  } catch {
    return value
  }
}

function encryptCloudProviders(cp: CloudProvidersSettings): CloudProvidersSettings {
  return {
    google: { enabled: cp.google.enabled, apiKey: encryptSecret(cp.google.apiKey) },
    xfyun: {
      enabled: cp.xfyun.enabled,
      appId: encryptSecret(cp.xfyun.appId),
      apiKey: encryptSecret(cp.xfyun.apiKey),
      apiSecret: encryptSecret(cp.xfyun.apiSecret)
    },
    volc: {
      enabled: cp.volc.enabled,
      appId: encryptSecret(cp.volc.appId),
      apiKey: encryptSecret(cp.volc.apiKey)
    }
  }
}

function decryptCloudProviders(cp: CloudProvidersSettings): CloudProvidersSettings {
  return {
    google: { enabled: cp.google.enabled, apiKey: decryptSecret(cp.google.apiKey) },
    xfyun: {
      enabled: cp.xfyun.enabled,
      appId: decryptSecret(cp.xfyun.appId),
      apiKey: decryptSecret(cp.xfyun.apiKey),
      apiSecret: decryptSecret(cp.xfyun.apiSecret)
    },
    volc: {
      enabled: cp.volc.enabled,
      appId: decryptSecret(cp.volc.appId),
      apiKey: decryptSecret(cp.volc.apiKey)
    }
  }
}

function encryptAzureSettings(a: AzureSettings): AzureSettings {
  return { ...a, subscriptionKey: encryptSecret(a.subscriptionKey) }
}

function decryptAzureSettings(a: AzureSettings): AzureSettings {
  return { ...a, subscriptionKey: decryptSecret(a.subscriptionKey) }
}

/**
 * 规范化角色设置：保证返回值含全部 15 个角色键（兼容旧版本只存了 A–D 的存量数据）。
 * 缺失角色补默认值，不丢弃已有配置。
 */
function normalizeRoleSettings(value: unknown): RoleVoiceSettings {
  const merged = defaultRoleSettings()
  const raw = (value ?? {}) as Record<string, unknown>
  for (const id of ALL_ROLE_IDS) {
    const entry = (raw[id] ?? {}) as Record<string, unknown>
    merged[id] = {
      voice: typeof entry.voice === 'string' ? entry.voice : '',
      rate: typeof entry.rate === 'number' && Number.isFinite(entry.rate) ? entry.rate : 0,
      volume: typeof entry.volume === 'number' && Number.isFinite(entry.volume) ? entry.volume : 0,
      pitch: typeof entry.pitch === 'number' && Number.isFinite(entry.pitch) ? entry.pitch : 0
    }
  }
  return merged
}

/**
 * 规范化激活角色列表：过滤非法 ID、去重、保持 A→O 顺序，并保证至少含默认 4 个。
 */
function normalizeActiveRoleIds(value: unknown): RoleId[] {
  const raw = Array.isArray(value) ? value : []
  const set = new Set<RoleId>(DEFAULT_ROLE_IDS)
  for (const id of raw) {
    if (typeof id === 'string' && isRoleId(id)) set.add(id)
  }
  return ALL_ROLE_IDS.filter((id) => set.has(id))
}

export function getSetting<K extends keyof SettingsSchema>(key: K): SettingsSchema[K] {
  if (key === 'roleSettings') {
    return normalizeRoleSettings(store.get(key)) as SettingsSchema[K]
  }
  if (key === 'activeRoleIds') {
    return normalizeActiveRoleIds(store.get(key)) as SettingsSchema[K]
  }
  const value = store.get(key)
  if (key === 'cloudProviders') {
    return decryptCloudProviders(value as CloudProvidersSettings) as SettingsSchema[K]
  }
  if (key === 'azure') {
    // 合并默认值，兼容存量配置里缺失字段 / 部分写入的损坏数据，再解密密钥
    const base = createDefaultAzureSettings()
    const saved = (value ?? {}) as Partial<AzureSettings>
    return decryptAzureSettings({ ...base, ...saved }) as SettingsSchema[K]
  }
  return value
}

export function setSetting<K extends keyof SettingsSchema>(key: K, value: SettingsSchema[K]): void {
  if (key === 'cloudProviders') {
    value = encryptCloudProviders(value as CloudProvidersSettings) as SettingsSchema[K]
  }
  if (key === 'azure') {
    value = encryptAzureSettings(value as AzureSettings) as SettingsSchema[K]
  }
  store.set(key, value)
}

/** 读取 Azure 设置（缺省/损坏时回退默认值，保证老配置文件平滑升级） */
export function getAzureSettings(): AzureSettings {
  try {
    const saved = getSetting('azure')
    if (saved) return saved
  } catch {
    // 设置存储不可用时按未配置处理
  }
  return createDefaultAzureSettings()
}

/**
 * Azure 是否真正可用：必须同时满足 启用开关 + 非空订阅密钥 + 区域或自定义端点至少一个。
 * 任一缺失都视为未配置，合成与列表回退到 Edge，避免误配导致全量失败。
 */
export function isAzureEnabled(): boolean {
  const a = getAzureSettings()
  return a.enabled && !!a.subscriptionKey.trim() && !!(a.region.trim() || a.endpoint.trim())
}
