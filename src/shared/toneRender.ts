/**
 * 语气原生渲染（SSML）纯函数模块。
 *
 * 设计目标：把「应用语气标签 → 各引擎原生情感表达」的映射集中在这里，
 * 与具体 Provider 的传输实现解耦，便于单元测试，并复用到 Azure / Google / 讯飞 / 火山。
 *
 * - Azure：用 <mstts:express-as style="..."> 原生情感（6 个语气 1:1 命中 Azure style）；
 * - 不支持目标 style 的音色：回退到 applyTone 的数值韵律偏移（在编排层决定，本模块只判定能力）；
 * - 本模块无 Electron / 网络依赖，可在 vitest（纯 Node）下直接测试。
 */
import type { ToneId } from './types'

/** 应用语气 → Azure 原生 style（6 个语气均能直接命中 Azure 官方 style） */
export const TONE_TO_AZURE_STYLE: Record<ToneId, string> = {
  happy: 'cheerful',
  sad: 'sad',
  angry: 'angry',
  gentle: 'gentle',
  excited: 'excited',
  calm: 'calm'
}

/** 语气对应的 Azure style；未知 tone 返回 null */
export function azureStyleForTone(tone: ToneId | null | undefined): string | null {
  if (!tone) return null
  return TONE_TO_AZURE_STYLE[tone] ?? null
}

/**
 * 判定该音色能否原生渲染目标语气：
 * 必须有 tone 映射，且该音色的 StyleList 包含对应 style。
 * supportedStyles 为空/缺失时返回 false（编排层会回退 applyTone 数值偏移，
 * 避免 Azure 因 style 不被支持而忽略整个 express-as、读成中性）。
 */
export function toneSupportsAzureStyle(
  tone: ToneId | null | undefined,
  supportedStyles?: string[] | null
): boolean {
  const style = azureStyleForTone(tone)
  if (!style) return false
  return !!supportedStyles && supportedStyles.includes(style)
}

/** XML 转义（用户文本可能含 & < > " '，必须转义否则破坏 SSML 结构） */
export function escapeXml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

/** 从音色 ShortName 推断 xml:lang（取前两段，如 zh-CN-XiaoxiaoNeural → zh-CN） */
export function langFromVoice(shortName: string): string {
  const parts = shortName.split('-')
  return parts.length >= 2 ? `${parts[0]}-${parts[1]}` : shortName
}

/** 语速百分比偏移 → SSML rate 属性值（与 edge-tts 一致：+10% / -15%） */
export function formatRateAttr(rate: number): string {
  return `${rate >= 0 ? '+' : ''}${rate}%`
}

/** 音量百分比偏移 → SSML volume 属性值（与 edge-tts 一致：+6% / -6%） */
export function formatVolumeAttr(volume: number): string {
  return `${volume >= 0 ? '+' : ''}${volume}%`
}

/** 音调 Hz 偏移 → SSML pitch 属性值（与 edge-tts 一致：+20Hz / -20Hz；Azure 同引擎接受） */
export function formatPitchAttr(pitch: number): string {
  return `${pitch >= 0 ? '+' : ''}${pitch}Hz`
}

/** buildAzureSsml 的入参（与 TtsSegmentRequest 对齐，便于 Provider 直接透传） */
export interface AzureSsmlInput {
  text: string
  voice: string
  rate: number
  volume: number
  pitch: number
  /** 原始语气（未折叠）；为 null/undefined 时不渲染 express-as */
  tone?: ToneId | null
  /** 该音色支持的 style 列表（来自 Azure voices/list 的 StyleList） */
  supportedStyles?: string[] | null
}

/**
 * 构造 Azure TTS 合成请求的 SSML。
 *
 * 始终用 <prosody> 包裹基础 rate/volume/pitch（用户设置）；
 * 当 tone 命中该音色支持的原生 style 时，再在内层用 <mstts:express-as> 渲染情感。
 * 文本先经 XML 转义，避免破坏结构。
 */
export function buildAzureSsml(input: AzureSsmlInput): string {
  const { text, voice, rate, volume, pitch, tone, supportedStyles } = input
  const lang = langFromVoice(voice)
  const escaped = escapeXml(text)

  let body = escaped
  if (toneSupportsAzureStyle(tone, supportedStyles)) {
    const style = azureStyleForTone(tone) as string
    body = `<mstts:express-as style="${style}">${body}</mstts:express-as>`
  }

  const prosody = `<prosody rate="${formatRateAttr(rate)}" volume="${formatVolumeAttr(
    volume
  )}" pitch="${formatPitchAttr(pitch)}">${body}</prosody>`

  return (
    `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" ` +
    `xmlns:mstts="https://www.w3.org/2001/mstts" xml:lang="${lang}">` +
    `<voice name="${voice}">${prosody}</voice></speak>`
  )
}
