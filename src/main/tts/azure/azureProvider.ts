/**
 * Azure TTS Provider：通过 REST + SSML 一次性合成完整音频。
 *
 * 与 GoogleProvider 同构（一次性响应，无流式 WordBoundary），故：
 * - 完整性尾部校验（spokenTail）不可用，返回 complete:true 信任完整响应（v1 取舍）；
 * - 重试次数由编排层按云服务商标准控制（3 次），不在此硬编码。
 *
 * 密钥不在任何日志/错误中回显：HTTP 错误正文截断到 200 字符，key 仅出现在请求头。
 */
import { writeFile } from 'node:fs/promises'
import type { SynthesisOutcome, TTSProvider, TtsSegmentRequest } from '../provider/types'
import type { ToneId } from '../../../shared/types'
import { buildAzureSsml, toneSupportsAzureStyle } from '../../../shared/toneRender'
import { cloudFetch } from '../cloud/proxy'

export const AZURE_DEFAULT_OUTPUT_FORMAT = 'audio-24khz-48kbitrate-mono-mp3'
const AZURE_SYNTHESIS_TIMEOUT_MS = 30_000

/** Azure 端点配置（已解析好基地址，不含末尾斜杠） */
export interface AzureConfig {
  region: string
  /** 基地址，如 https://eastus.tts.speech.microsoft.com */
  endpoint: string
  subscriptionKey: string
  outputFormat: string
}

/**
 * 自定义端点优先于 region；region 缺省时回退 eastus（调用方应保证至少其一非空）。
 * Azure 中国（21Vianet）使用独立域名 *.tts.speech.azure.cn，其余全球区域走
 * *.tts.speech.microsoft.com；鉴权头与 REST 路径两侧一致。
 */
export function resolveAzureEndpoint(region: string, endpoint: string): string {
  const ep = endpoint.trim()
  if (ep) return ep.replace(/\/+$/, '')
  const r = region.trim() || 'eastus'
  const domain = r.toLowerCase().startsWith('china')
    ? 'tts.speech.azure.cn'
    : 'tts.speech.microsoft.com'
  return `https://${r}.${domain}`
}

export class AzureTTSProvider implements TTSProvider {
  readonly name = 'azure' as const

  constructor(
    private readonly config: AzureConfig,
    private readonly fetchImpl: typeof cloudFetch = cloudFetch
  ) {}

  supportsNativeTone(tone: ToneId, _voice: string, supportedStyles?: string[]): boolean {
    return toneSupportsAzureStyle(tone, supportedStyles)
  }

  async synthesizeSegment(
    req: TtsSegmentRequest,
    outPath: string,
    _hooks: unknown,
    isStopped: () => boolean
  ): Promise<SynthesisOutcome> {
    if (isStopped()) throw new Error('azure: synthesis stopped')

    const ssml = buildAzureSsml({
      text: req.text,
      voice: req.voice,
      rate: req.rate,
      volume: req.volume,
      pitch: req.pitch,
      tone: req.tone ?? null,
      supportedStyles: req.supportedStyles
    })

    const res = await this.fetchImpl(`${this.config.endpoint}/cognitiveservices/v1`, {
      method: 'POST',
      headers: {
        'Ocp-Apim-Subscription-Key': this.config.subscriptionKey,
        'Content-Type': 'application/ssml+xml',
        'X-Microsoft-OutputFormat': this.config.outputFormat,
        'User-Agent': 'edge-tts-roles-electron'
      },
      body: ssml,
      signal: AbortSignal.timeout(AZURE_SYNTHESIS_TIMEOUT_MS)
    })

    if (!res.ok) {
      const body = await res.text().catch(() => '')
      // 截断错误正文，且绝不包含订阅密钥（key 只在请求头，不在响应里）
      throw new Error(`azure http ${res.status}: ${body.slice(0, 200)}`)
    }

    const buf = Buffer.from(await res.arrayBuffer())
    if (buf.length === 0) throw new Error('azure: empty audio response')
    await writeFile(outPath, buf)

    return { complete: true, serverEndMs: -1, spokenTail: '' }
  }
}
