import { describe, expect, it } from 'vitest'
import {
  TONE_TO_AZURE_STYLE,
  azureStyleForTone,
  buildAzureSsml,
  escapeXml,
  formatPitchAttr,
  formatRateAttr,
  formatVolumeAttr,
  langFromVoice,
  toneSupportsAzureStyle
} from '../src/shared/toneRender'
import type { ToneId } from '../src/shared/types'

describe('TONE_TO_AZURE_STYLE 映射（6 个语气 1:1 命中 Azure 官方 style）', () => {
  it('happy/sad/angry/gentle/excited/calm 均有映射且值符合 Azure 命名', () => {
    expect(TONE_TO_AZURE_STYLE).toEqual({
      happy: 'cheerful',
      sad: 'sad',
      angry: 'angry',
      gentle: 'gentle',
      excited: 'excited',
      calm: 'calm'
    })
  })

  it('映射恰好覆盖全部 ToneId，无遗漏无多余', () => {
    const allTones: ToneId[] = ['happy', 'sad', 'angry', 'gentle', 'excited', 'calm']
    expect(Object.keys(TONE_TO_AZURE_STYLE).sort()).toEqual([...allTones].sort())
  })
})

describe('azureStyleForTone / toneSupportsAzureStyle 能力判定', () => {
  it('tone 为空时返回 null / false（不渲染原生情感）', () => {
    expect(azureStyleForTone(null)).toBeNull()
    expect(azureStyleForTone(undefined)).toBeNull()
    expect(toneSupportsAzureStyle(null, ['cheerful'])).toBe(false)
    expect(toneSupportsAzureStyle(undefined, ['cheerful'])).toBe(false)
  })

  it('tone 有映射且 StyleList 包含该 style → 支持', () => {
    expect(azureStyleForTone('happy')).toBe('cheerful')
    expect(toneSupportsAzureStyle('happy', ['cheerful', 'sad'])).toBe(true)
    expect(toneSupportsAzureStyle('sad', ['sad'])).toBe(true)
  })

  it('StyleList 不含目标 style → 不支持（回退 applyTone，避免 Azure 忽略 express-as 读成中性）', () => {
    expect(toneSupportsAzureStyle('happy', ['sad'])).toBe(false)
    expect(toneSupportsAzureStyle('happy', [])).toBe(false)
    expect(toneSupportsAzureStyle('happy', undefined)).toBe(false)
    expect(toneSupportsAzureStyle('happy', null)).toBe(false)
  })
})

describe('escapeXml 文本转义（防止破坏 SSML 结构）', () => {
  it('转义 & < > " \' 五个特殊字符', () => {
    expect(escapeXml(`a & b <c> "d" 'e'`)).toBe('a &amp; b &lt;c&gt; &quot;d&quot; &apos;e&apos;')
  })

  it('普通文本原样返回', () => {
    expect(escapeXml('你好，世界！')).toBe('你好，世界！')
  })
})

describe('langFromVoice / 属性格式化（镜像 edge-tts 约定）', () => {
  it('langFromVoice 取 ShortName 前两段', () => {
    expect(langFromVoice('zh-CN-XiaoxiaoNeural')).toBe('zh-CN')
    expect(langFromVoice('en-US-AriaNeural')).toBe('en-US')
  })

  it('langFromVoice 单段短名原样返回（不崩溃）', () => {
    expect(langFromVoice('weird')).toBe('weird')
  })

  it('rate/volume 百分比：正值带 + 号、负值带 - 号、0 为 +0%', () => {
    expect(formatRateAttr(0)).toBe('+0%')
    expect(formatRateAttr(10)).toBe('+10%')
    expect(formatRateAttr(-15)).toBe('-15%')
    expect(formatVolumeAttr(6)).toBe('+6%')
    expect(formatVolumeAttr(-6)).toBe('-6%')
  })

  it('pitch Hz 偏移：+20Hz / -20Hz / +0Hz', () => {
    expect(formatPitchAttr(0)).toBe('+0Hz')
    expect(formatPitchAttr(20)).toBe('+20Hz')
    expect(formatPitchAttr(-20)).toBe('-20Hz')
  })
})

describe('buildAzureSsml 输出结构', () => {
  const base = {
    text: '你好',
    voice: 'zh-CN-XiaoxiaoNeural',
    rate: 0,
    volume: 0,
    pitch: 0
  }

  it('基础结构：speak + voice + prosody，xml:lang 取自音色，无 tone 时不含 express-as', () => {
    const ssml = buildAzureSsml(base)
    expect(ssml).toContain('<speak version="1.0"')
    expect(ssml).toContain('xmlns:mstts="https://www.w3.org/2001/mstts"')
    expect(ssml).toContain('xml:lang="zh-CN"')
    expect(ssml).toContain('<voice name="zh-CN-XiaoxiaoNeural">')
    expect(ssml).toContain('<prosody rate="+0%" volume="+0%" pitch="+0Hz">')
    expect(ssml).toContain('你好')
    expect(ssml).not.toContain('mstts:express-as')
  })

  it('prosody 属性反映非零 rate/volume/pitch', () => {
    const ssml = buildAzureSsml({ ...base, rate: 10, volume: -6, pitch: 20 })
    expect(ssml).toContain('<prosody rate="+10%" volume="-6%" pitch="+20Hz">')
  })

  it('tone 命中支持的 style：prosody 内层包裹 mstts:express-as', () => {
    const ssml = buildAzureSsml({ ...base, tone: 'happy', supportedStyles: ['cheerful', 'sad'] })
    expect(ssml).toContain('<mstts:express-as style="cheerful">你好</mstts:express-as>')
    // express-as 必须在 prosody 内部
    const prosodyOpen = ssml.indexOf('<prosody')
    const expressOpen = ssml.indexOf('<mstts:express-as')
    const expressClose = ssml.indexOf('</mstts:express-as>')
    const prosodyClose = ssml.indexOf('</prosody>')
    expect(prosodyOpen).toBeLessThan(expressOpen)
    expect(expressClose).toBeLessThan(prosodyClose)
  })

  it('tone 存在但音色不支持该 style：不渲染 express-as（回退中性风险规避）', () => {
    const ssml = buildAzureSsml({ ...base, tone: 'happy', supportedStyles: ['sad'] })
    expect(ssml).not.toContain('mstts:express-as')
  })

  it('supportedStyles 为空数组：不渲染 express-as', () => {
    const ssml = buildAzureSsml({ ...base, tone: 'sad', supportedStyles: [] })
    expect(ssml).not.toContain('mstts:express-as')
  })

  it('文本含 XML 特殊字符：输出转义后不出现原始 < > &', () => {
    const ssml = buildAzureSsml({ ...base, text: `a & b <c>` })
    expect(ssml).toContain('a &amp; b &lt;c&gt;')
    // 原始危险字符不应以未转义形式出现在文本节点位置
    expect(ssml).not.toContain(' <c>')
  })
})
