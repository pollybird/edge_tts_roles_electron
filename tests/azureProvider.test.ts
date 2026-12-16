import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest'
import { writeFile } from 'node:fs/promises'
import {
  AzureTTSProvider,
  AZURE_DEFAULT_OUTPUT_FORMAT,
  resolveAzureEndpoint,
  type AzureConfig
} from '../src/main/tts/azure/azureProvider'
import { buildAzureSsml } from '../src/shared/toneRender'
import type { TtsSegmentRequest } from '../src/main/tts/provider/types'

vi.mock('node:fs/promises', () => ({
  writeFile: vi.fn().mockResolvedValue(undefined)
}))

const writeFileMock = vi.mocked(writeFile)

const KEY = 'test-subscription-key-0123456789'

const makeConfig = (
  over: Partial<{ endpoint: string; outputFormat: string }> = {}
): AzureConfig => ({
  region: 'eastus',
  endpoint: over.endpoint ?? 'https://eastus.tts.speech.microsoft.com',
  subscriptionKey: KEY,
  outputFormat: over.outputFormat ?? AZURE_DEFAULT_OUTPUT_FORMAT
})

const baseReq = (over: Partial<TtsSegmentRequest> = {}): TtsSegmentRequest => ({
  text: '你好世界',
  voice: 'zh-CN-XiaoxiaoNeural',
  rate: 0,
  volume: 0,
  pitch: 0,
  ...over
})

type FetchMock = ReturnType<typeof vi.fn>

/** 构造一个成功响应（返回给定字节的 arrayBuffer） */
function okResponse(bytes: Uint8Array): FetchMock {
  return vi.fn(async () => ({
    ok: true,
    status: 200,
    arrayBuffer: async () =>
      bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength)
  })) as unknown as FetchMock
}

beforeEach(() => {
  vi.clearAllMocks()
})

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('AzureTTSProvider 请求构造（URL / 方法 / 头 / SSML body）', () => {
  it('POST 到 <endpoint>/cognitiveservices/v1，携带鉴权与输出格式头', async () => {
    const fetchImpl = okResponse(Buffer.from('mp3'))
    const provider = new AzureTTSProvider(makeConfig(), fetchImpl)
    await provider.synthesizeSegment(baseReq(), '/tmp/azure-out.mp3', {}, () => false)

    expect(fetchImpl).toHaveBeenCalledTimes(1)
    const [url, init] = fetchImpl.mock.calls[0] as [string, RequestInit]
    expect(String(url)).toBe('https://eastus.tts.speech.microsoft.com/cognitiveservices/v1')
    expect(init.method).toBe('POST')

    const headers = init.headers as Record<string, string>
    expect(headers['Ocp-Apim-Subscription-Key']).toBe(KEY)
    expect(headers['Content-Type']).toBe('application/ssml+xml')
    expect(headers['X-Microsoft-OutputFormat']).toBe(AZURE_DEFAULT_OUTPUT_FORMAT)
    expect(headers['User-Agent']).toBeTruthy()
  })

  it('请求体 = buildAzureSsml 输出（tone/supportedStyles 透传到 SSML）', async () => {
    const fetchImpl = okResponse(Buffer.from('mp3'))
    const provider = new AzureTTSProvider(makeConfig(), fetchImpl)
    const req = baseReq({ tone: 'happy', supportedStyles: ['cheerful'] })
    await provider.synthesizeSegment(req, '/tmp/out.mp3', {}, () => false)

    const init = fetchImpl.mock.calls[0][1] as RequestInit
    expect(String(init.body)).toBe(
      buildAzureSsml({
        text: req.text,
        voice: req.voice,
        rate: req.rate,
        volume: req.volume,
        pitch: req.pitch,
        tone: req.tone ?? null,
        supportedStyles: req.supportedStyles
      })
    )
    expect(String(init.body)).toContain('<mstts:express-as style="cheerful">')
  })
})

describe('AzureTTSProvider 结果与错误处理', () => {
  it('成功：writeFile 写入响应字节，返回 complete outcome（与 Google 同构）', async () => {
    const bytes = Buffer.from('real-mp3-bytes')
    const fetchImpl = okResponse(bytes)
    const provider = new AzureTTSProvider(makeConfig(), fetchImpl)

    const outcome = await provider.synthesizeSegment(
      baseReq(),
      '/tmp/azure-out.mp3',
      {},
      () => false
    )
    expect(writeFileMock).toHaveBeenCalledExactlyOnceWith('/tmp/azure-out.mp3', bytes)
    expect(outcome).toEqual({ complete: true, serverEndMs: -1, spokenTail: '' })
  })

  it('HTTP 401 → 抛错含状态码与正文（截断到 200 字符），且错误信息不含配置里的订阅密钥', async () => {
    // 响应体自身不含密钥（provider 只回显服务端返回，绝不主动拼接自己的 key）
    const longBody = 'X'.repeat(500)
    const fetchImpl = vi.fn(async () => ({
      ok: false,
      status: 401,
      text: async () => longBody
    })) as unknown as FetchMock
    const provider = new AzureTTSProvider(makeConfig(), fetchImpl)

    let msg = ''
    try {
      await provider.synthesizeSegment(baseReq(), '/tmp/out.mp3', {}, () => false)
    } catch (e) {
      msg = e instanceof Error ? e.message : String(e)
    }
    expect(msg).toContain('azure http 401')
    expect(msg).not.toContain(KEY)
    // 正文截断到 200 字符：前缀 + 200 个 X
    expect(msg).toBe(`azure http 401: ${'X'.repeat(200)}`)
  })

  it('空响应体 → 抛 empty audio，且不写文件', async () => {
    const fetchImpl = vi.fn(async () => ({
      ok: true,
      status: 200,
      arrayBuffer: async () => new ArrayBuffer(0)
    })) as unknown as FetchMock
    const provider = new AzureTTSProvider(makeConfig(), fetchImpl)

    await expect(
      provider.synthesizeSegment(baseReq(), '/tmp/out.mp3', {}, () => false)
    ).rejects.toThrow('azure: empty audio response')
    expect(writeFileMock).not.toHaveBeenCalled()
  })

  it('isStopped() 为 true → 直接抛 stopped，不发起 fetch', async () => {
    const fetchImpl = vi.fn() as unknown as FetchMock
    const provider = new AzureTTSProvider(makeConfig(), fetchImpl)
    await expect(
      provider.synthesizeSegment(baseReq(), '/tmp/out.mp3', {}, () => true)
    ).rejects.toThrow('stopped')
    expect(fetchImpl).not.toHaveBeenCalled()
  })
})

describe('AzureTTSProvider.supportsNativeTone 能力查询', () => {
  it('委托 toneSupportsAzureStyle：StyleList 含映射 style 才为 true', () => {
    const provider = new AzureTTSProvider(makeConfig())
    expect(provider.supportsNativeTone('happy', 'zh-CN-XiaoxiaoNeural', ['cheerful'])).toBe(true)
    expect(provider.supportsNativeTone('happy', 'zh-CN-XiaoxiaoNeural', ['sad'])).toBe(false)
    expect(provider.supportsNativeTone('calm', 'zh-CN-XiaoxiaoNeural', [])).toBe(false)
  })
})

describe('resolveAzureEndpoint 端点解析', () => {
  it('自定义端点优先，并去掉末尾斜杠', () => {
    expect(resolveAzureEndpoint('eastus', 'https://myres.cognitiveservices.azure.com/')).toBe(
      'https://myres.cognitiveservices.azure.com'
    )
  })

  it('自定义端点为空时用 region 拼默认端点', () => {
    expect(resolveAzureEndpoint('japaneast', '')).toBe('https://japaneast.tts.speech.microsoft.com')
  })

  it('region 与 endpoint 都为空时回退 eastus（不抛错）', () => {
    expect(resolveAzureEndpoint('', '')).toBe('https://eastus.tts.speech.microsoft.com')
  })

  it('中国区（china*）走 *.tts.speech.azure.cn 独立域名（21Vianet）', () => {
    expect(resolveAzureEndpoint('chinaeast2', '')).toBe('https://chinaeast2.tts.speech.azure.cn')
    expect(resolveAzureEndpoint('chinanorth3', '')).toBe('https://chinanorth3.tts.speech.azure.cn')
  })

  it('非中国区仍走全球 *.tts.speech.microsoft.com（自定义端点优先级不受影响）', () => {
    expect(resolveAzureEndpoint('eastus', '')).toBe('https://eastus.tts.speech.microsoft.com')
    expect(resolveAzureEndpoint('chinaeast2', 'https://custom.example.cn/')).toBe(
      'https://custom.example.cn'
    )
  })
})
