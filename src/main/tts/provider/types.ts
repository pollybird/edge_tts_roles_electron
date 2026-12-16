import type { ToneId } from '../../../shared/types'

/** 单片段合成请求参数 */
export interface TtsSegmentRequest {
  /** 已裁剪的待合成文本 */
  text: string
  /** 发音人内部代号，如 zh-CN-XiaoxiaoNeural */
  voice: string
  /** 语速百分比偏移 -100~+100 */
  rate: number
  /** 音量百分比偏移 -100~+100 */
  volume: number
  /** 音调 Hz 偏移 -100~+100 */
  pitch: number
  /**
   * 原始语气（未 applyTone 折叠）：支持原生情感的 Provider（如 Azure）据此渲染
   * <mstts:express-as>；不支持的 Provider 忽略此字段（编排层已提前折叠为数值偏移）。
   */
  tone?: ToneId | null
  /** 该音色支持的原生 style 列表（Azure voices/list 的 StyleList），供原生语气能力判定 */
  supportedStyles?: string[]
}

/** 单片段合成过程中的事件钩子 */
export interface TtsSynthesisHooks {
  /** 每收到一包音频数据回调（用于传输进度观测） */
  onAudioChunk?: () => void
}

/**
 * 单片段合成结果：
 * complete 表示音频流按服务端收尾信号（turn.end）正常结束；
 * serverEndMs 为服务端宣告的语音终点（最后一个字的结束时刻，毫秒），
 * 用于调用方交叉校验音频时长是否被服务端提前收尾截断；未知时为 -1。
 * spokenTail 为服务端逐词边界元数据（WordBoundary）的文本拼接（已去空白标点符号），
 * 是唯一不依赖服务端自宣告的完整性先验：服务端提前收尾时，
 * 被丢弃文本的词边界不会推送，调用方以此与源文本尾部比对判定吞字。
 */
export interface SynthesisOutcome {
  complete: boolean
  serverEndMs: number
  spokenTail: string
}

/**
 * 直通模式合成结果：跳过 WAV 中间层编解码，直接返回原始 PCM。
 * 由 PiperProvider 等本地引擎实现，SegmentSynthesizer 优先调用以省去
 * buildWav → writeFile → readFile → decodeAudioToPcm 的往返开销。
 */
export interface RawSynthesisResult {
  /** 完整性判据（与 synthesizeSegment 相同语义） */
  outcome: SynthesisOutcome
  /** 原始 s16le interleaved PCM 数据 */
  rawPcm: Buffer
  sampleRate: number
  channels: number
}

/**
 * TTS 语音合成 Provider 抽象：
 * 将「单片段文本 → 音频文件」的传输实现与合成器的重试编排、磁盘缓存解耦。
 * 当前默认实现为 {@link EdgeTTSProvider}（edge-tts-universal 在线服务）；
 * 预留后续引入 ONNX 本地推理作为无网络离线回退的扩展点。
 */
export interface TTSProvider {
  /** 实现标识，用于日志与未来按设置选择实现 */
  readonly name: string
  /**
   * 是否能用引擎原生能力渲染目标语气（如 Azure 的 <mstts:express-as style>）。
   * 返回 true 时编排层把原始 tone 透传给 Provider、不做 applyTone 数值折叠；
   * 返回 false（或未实现）时编排层回退到 applyTone 把语气折算为 rate/volume/pitch 偏移。
   * 为可选方法：Edge / Piper 等不实现即恒按回退处理，调用方用 `?.() ?? false` 判定。
   */
  supportsNativeTone?(tone: ToneId, voice: string, supportedStyles?: string[]): boolean
  /**
   * 合成单个文本片段并写入 outPath。
   *
   * 返回 outcome.complete 为 false 表示流不完整
   * （连接提前断开 / 数据间隔超时 / 收到停止信号），调用方按需重试。
   * complete 为 true 但实际音频时长明显短于 serverEndMs 时，
   * 说明服务端在推完音频前就提前收尾（无法从流信号察觉），调用方同样应重试。
   * 传输层错误（如服务端 50x）直接抛出，由调用方统一处理。
   */
  synthesizeSegment(
    req: TtsSegmentRequest,
    outPath: string,
    hooks: TtsSynthesisHooks,
    isStopped: () => boolean
  ): Promise<SynthesisOutcome>

  /**
   * 可选直通模式：直接返回原始 PCM，跳过 WAV 编解码往返。
   * SegmentSynthesizer 在此方法存在时优先调用，省去临时文件 I/O。
   * 本地引擎（Piper）宜实现；在线流式引擎（Edge）不实现。
   */
  synthesizeRaw?(
    req: TtsSegmentRequest,
    hooks: TtsSynthesisHooks,
    isStopped: () => boolean
  ): Promise<RawSynthesisResult>
}
