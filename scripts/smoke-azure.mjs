#!/usr/bin/env node
/**
 * Azure TTS 冒烟脚本（最薄真实网络校验）。
 *
 * 用途：在接入业务链路之前，先证明 Azure REST 契约 + 凭据 + SSML 通路可用：
 *   1. GET  voices/list  → 验证密钥 / 区域 / 端点有效，并取音色 StyleList；
 *   2. POST cognitiveservices/v1 → 对 6 个语气各合成一句短文本到 /tmp，断言非空。
 *
 * 运行：
 *   AZURE_SUBSCRIPTION_KEY=xxx AZURE_REGION=eastus node scripts/smoke-azure.mjs
 *   # 或用自定义端点：
 *   AZURE_SUBSCRIPTION_KEY=xxx AZURE_ENDPOINT=https://myres.cognitiveservices.azure.com node scripts/smoke-azure.mjs
 *
 * 未设置 AZURE_SUBSCRIPTION_KEY 时打印用法并退出 0（不破坏 CI）。
 *
 * ⚠️ 本脚本的 SSML 模板与请求头镜像自 src/shared/toneRender.ts (buildAzureSsml)
 *    和 src/main/tts/azure/azureProvider.ts；若那边改动，此处需同步。
 *    密钥绝不打印：只输出是否存在与长度。
 */
import { writeFile } from 'node:fs/promises'

const TONE_TO_STYLE = {
  happy: 'cheerful',
  sad: 'sad',
  angry: 'angry',
  gentle: 'gentle',
  excited: 'excited',
  calm: 'calm'
}

function escapeXml(s) {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

function langFromVoice(shortName) {
  const parts = shortName.split('-')
  return parts.length >= 2 ? `${parts[0]}-${parts[1]}` : shortName
}

/** 镜像 buildAzureSsml：始终 prosody 包裹；命中支持 style 时内层 express-as */
function buildSsml(text, voice, style) {
  const lang = langFromVoice(voice)
  const escaped = escapeXml(text)
  const body = style
    ? `<mstts:express-as style="${style}">${escaped}</mstts:express-as>`
    : escaped
  const prosody = `<prosody rate="+0%" volume="+0%" pitch="+0Hz">${body}</prosody>`
  return (
    `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" ` +
    `xmlns:mstts="https://www.w3.org/2001/mstts" xml:lang="${lang}">` +
    `<voice name="${voice}">${prosody}</voice></speak>`
  )
}

const KEY = process.env.AZURE_SUBSCRIPTION_KEY?.trim() ?? ''
if (!KEY) {
  console.log('[smoke-azure] 未设置 AZURE_SUBSCRIPTION_KEY，跳过（设置后再运行）。')
  console.log(
    '  AZURE_SUBSCRIPTION_KEY=xxx AZURE_REGION=eastus node scripts/smoke-azure.mjs'
  )
  process.exit(0)
}

const REGION = process.env.AZURE_REGION?.trim() || 'eastus'
const CUSTOM = process.env.AZURE_ENDPOINT?.trim() || ''
// 镜像 resolveAzureEndpoint：中国区（china*）走 *.tts.speech.azure.cn，其余走全球域名
const DOMAIN = REGION.toLowerCase().startsWith('china')
  ? 'tts.speech.azure.cn'
  : 'tts.speech.microsoft.com'
const ENDPOINT = CUSTOM ? CUSTOM.replace(/\/+$/, '') : `https://${REGION}.${DOMAIN}`
const OUTPUT_FORMAT = 'audio-24khz-48kbitrate-mono-mp3'
const TIMEOUT_MS = 30_000

console.log(`[smoke-azure] endpoint = ${ENDPOINT}`)
console.log(`[smoke-azure] key present = true, length = ${KEY.length}`)

async function main() {
  // ── 1. 拉音色列表（验证密钥 + 区域 + 端点） ──────────────────────────────
  const listRes = await fetch(`${ENDPOINT}/tts/cognitiveservices/voices/list`, {
    method: 'GET',
    headers: { 'Ocp-Apim-Subscription-Key': KEY },
    signal: AbortSignal.timeout(TIMEOUT_MS)
  })
  if (!listRes.ok) {
    const body = (await listRes.text().catch(() => '')).slice(0, 200)
    throw new Error(`voices/list HTTP ${listRes.status}: ${body}`)
  }
  const voices = await listRes.json()
  if (!Array.isArray(voices) || voices.length === 0) {
    throw new Error('voices/list 返回为空')
  }
  console.log(`[smoke-azure] voices count = ${voices.length}`)
  const first = voices[0]
  console.log(
    `[smoke-azure] first voice = ${first.ShortName}  styles = ${JSON.stringify(first.StyleList ?? [])}`
  )

  // 为每个语气找一个支持对应 style 的音色（找不到则用首音色，express-as 会被 Azure 忽略）
  function voiceForStyle(style) {
    return (
      voices.find((v) => Array.isArray(v.StyleList) && v.StyleList.includes(style)) ?? first
    )
  }

  // ── 2. 6 个语气各合成一句短文本 ─────────────────────────────────────────
  const SAMPLE = '今天天气真不错，我们一起出去走走吧。'
  let failures = 0
  for (const [tone, style] of Object.entries(TONE_TO_STYLE)) {
    const voice = voiceForStyle(style)
    const styleSupported =
      Array.isArray(voice.StyleList) && voice.StyleList.includes(style)
    const ssml = buildSsml(SAMPLE, voice.ShortName, styleSupported ? style : null)
    const outPath = `/tmp/azure-smoke-${tone}.mp3`

    const res = await fetch(`${ENDPOINT}/cognitiveservices/v1`, {
      method: 'POST',
      headers: {
        'Ocp-Apim-Subscription-Key': KEY,
        'Content-Type': 'application/ssml+xml',
        'X-Microsoft-OutputFormat': OUTPUT_FORMAT,
        'User-Agent': 'edge-tts-roles-smoke'
      },
      body: ssml,
      signal: AbortSignal.timeout(TIMEOUT_MS)
    })
    if (!res.ok) {
      const body = (await res.text().catch(() => '')).slice(0, 200)
      console.error(
        `[smoke-azure] FAIL tone=${tone} voice=${voice.ShortName} HTTP ${res.status}: ${body}`
      )
      failures++
      continue
    }
    const buf = Buffer.from(await res.arrayBuffer())
    if (buf.length === 0) {
      console.error(`[smoke-azure] FAIL tone=${tone} empty audio`)
      failures++
      continue
    }
    await writeFile(outPath, buf)
    console.log(
      `[smoke-azure] OK   tone=${tone} (style=${style}, native=${styleSupported}) ` +
        `voice=${voice.ShortName} bytes=${buf.length} -> ${outPath}`
    )
  }

  if (failures > 0) {
    throw new Error(`${failures} 个语气合成失败`)
  }
  console.log('[smoke-azure] 全部通过 ✅')
}

main().catch((err) => {
  console.error('[smoke-azure] 失败:', err instanceof Error ? err.message : String(err))
  process.exit(1)
})
