/**
 * Azure 音色目录：拉取 voices/list（含 StyleList）、进程内缓存、连接测试。
 *
 * 缓存键 = endpoint + subscriptionKey：配置变更（换区域/换 key）后自动失效，
 * 避免把 A 区域的音色列表误展示给 B 区域。
 */
import { unlink } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createT } from '../../../shared/i18n'
import type { CloudTestResult, VoiceInfo } from '../../../shared/types'
import { getAzureSettings, isAzureEnabled } from '../../settings'
import { cloudFetch } from '../cloud/proxy'
import {
  AZURE_DEFAULT_OUTPUT_FORMAT,
  type AzureConfig,
  AzureTTSProvider,
  resolveAzureEndpoint
} from './azureProvider'

const AZURE_LIST_TIMEOUT_MS = 30_000

/** Azure voices/list 单条响应（仅取我们需要的字段） */
interface AzureVoiceEntry {
  ShortName?: unknown
  DisplayName?: unknown
  LocalName?: unknown
  Locale?: unknown
  Gender?: unknown
  StyleList?: unknown
}

export function getAzureConfig(): AzureConfig {
  const a = getAzureSettings()
  return {
    region: a.region.trim(),
    endpoint: resolveAzureEndpoint(a.region, a.endpoint),
    subscriptionKey: a.subscriptionKey.trim(),
    outputFormat: AZURE_DEFAULT_OUTPUT_FORMAT
  }
}

function mapAzureVoice(v: AzureVoiceEntry): VoiceInfo | null {
  const shortName = typeof v.ShortName === 'string' ? v.ShortName : ''
  if (!shortName) return null
  const styles = Array.isArray(v.StyleList)
    ? (v.StyleList.filter((s): s is string => typeof s === 'string') as string[])
    : undefined
  return {
    shortName,
    friendlyName:
      (typeof v.LocalName === 'string' && v.LocalName) ||
      (typeof v.DisplayName === 'string' && v.DisplayName) ||
      shortName,
    locale: typeof v.Locale === 'string' ? v.Locale : '',
    gender: typeof v.Gender === 'string' ? v.Gender : '',
    styles: styles && styles.length > 0 ? styles : undefined
  }
}

/** 直接拉取音色列表（不读缓存），供连接测试与缓存未命中时使用 */
export async function fetchAzureVoices(
  config: AzureConfig,
  fetchImpl: typeof cloudFetch = cloudFetch
): Promise<VoiceInfo[]> {
  const res = await fetchImpl(`${config.endpoint}/tts/cognitiveservices/voices/list`, {
    method: 'GET',
    headers: { 'Ocp-Apim-Subscription-Key': config.subscriptionKey },
    signal: AbortSignal.timeout(AZURE_LIST_TIMEOUT_MS)
  })
  if (!res.ok) {
    const body = await res.text().catch(() => '')
    throw new Error(`azure voices http ${res.status}: ${body.slice(0, 200)}`)
  }
  const data = (await res.json()) as unknown
  if (!Array.isArray(data)) throw new Error('azure voices: invalid response (not an array)')
  const voices = (data as AzureVoiceEntry[])
    .map(mapAzureVoice)
    .filter((v): v is VoiceInfo => v !== null)
  voices.sort((a, b) => a.shortName.localeCompare(b.shortName))
  return voices
}

let voicesCache: { key: string; voices: VoiceInfo[] } | null = null

/** 带进程内缓存的音色列表；同一 endpoint+key 重复请求直接命中缓存 */
export async function getAzureVoices(config: AzureConfig): Promise<VoiceInfo[]> {
  const key = `${config.endpoint}|${config.subscriptionKey}`
  if (voicesCache && voicesCache.key === key) return voicesCache.voices
  const voices = await fetchAzureVoices(config)
  voicesCache = { key, voices }
  return voices
}

/** 配置变更后调用（如对话框保存），强制下次重新拉取 */
export function resetAzureVoicesCache(): void {
  voicesCache = null
}

/**
 * 连接测试：先拉 voices/list（验证密钥 + 区域有效），再用首音色做一次微型合成
 * （验证合成端点 + SSML 通路），丢弃音频。
 */
export async function testAzureConnection(
  config: AzureConfig = getAzureConfig()
): Promise<CloudTestResult> {
  const t = createT()
  try {
    if (!isAzureEnabled()) {
      return { ok: false, error: t('azure.notConfigured') }
    }
    const voices = await fetchAzureVoices(config)
    if (voices.length === 0) {
      return { ok: false, error: 'azure returned no voices for this region/key' }
    }

    const first = voices[0]
    const tmp = join(tmpdir(), `edge-tts-roles-azure-test-${Date.now()}.mp3`)
    const provider = new AzureTTSProvider(config)
    try {
      // 合成失败时用本地化错误包装（azure.failed），与外层 catch 配合回显给渲染层
      const outcome = await provider
        .synthesizeSegment(
          {
            text: '你好',
            voice: first.shortName,
            rate: 0,
            volume: 0,
            pitch: 0,
            tone: null
          },
          tmp,
          {},
          () => false
        )
        .catch((e) => {
          throw new Error(t('azure.failed', { msg: e instanceof Error ? e.message : String(e) }))
        })
      return outcome.complete
        ? { ok: true }
        : { ok: false, error: t('azure.failed', { msg: 'incomplete audio' }) }
    } finally {
      await unlink(tmp).catch(() => {})
    }
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : String(e) }
  }
}
