import { describe, expect, it } from 'vitest'
import { parseText } from '../src/shared/textParser'
import { TONE_IDS } from '../src/shared/types'

// parseText 的行为以 src/shared/textParser.ts 源码为准：
// 带捕获组的 split 交错返回命中的标记；[A-D] 切换角色、[数字] 停顿、[R] 蜂鸣，其余一律按文本处理
describe('parseText', () => {
  it('空文本返回空数组', () => {
    expect(parseText('')).toEqual([])
  })

  it('纯文本（首标记之前）默认角色 A', () => {
    expect(parseText('你好世界')).toEqual([{ type: 'text', text: '你好世界', role: 'A' }])
  })

  it('角色切换标记 [A]/[B]/[C]/[D]', () => {
    expect(parseText('[A]甲[B]乙[C]丙[D]丁')).toEqual([
      { type: 'text', text: '甲', role: 'A' },
      { type: 'text', text: '乙', role: 'B' },
      { type: 'text', text: '丙', role: 'C' },
      { type: 'text', text: '丁', role: 'D' }
    ])
  })

  it('停顿标记 [数字] 解析为毫秒', () => {
    expect(parseText('[1000]')).toEqual([{ type: 'pause', durationMs: 1000 }])
    expect(parseText('[250]')).toEqual([{ type: 'pause', durationMs: 250 }])
  })

  it('停顿时长超过上限 [9999999999] 被 clamp 到 MAX_PAUSE_MS（防 OOM）', () => {
    // 粘贴路径不经 UI 校验：超大值必须在解析侧截断，否则 createSilence 分配超大 Float32Array 会崩
    expect(parseText('[9999999999]')).toEqual([{ type: 'pause', durationMs: 10000 }])
    expect(parseText('[99999999999999999999]')).toEqual([{ type: 'pause', durationMs: 10000 }])
  })

  it('停顿时长低于下限 [0]/[5] 被 clamp 到 MIN_PAUSE_MS', () => {
    expect(parseText('[0]')).toEqual([{ type: 'pause', durationMs: 10 }])
    expect(parseText('[5]')).toEqual([{ type: 'pause', durationMs: 10 }])
  })

  it('正常范围 [10]/[10000] 不被截断', () => {
    expect(parseText('[10]')).toEqual([{ type: 'pause', durationMs: 10 }])
    expect(parseText('[10000]')).toEqual([{ type: 'pause', durationMs: 10000 }])
  })

  it('蜂鸣标记 [R]', () => {
    expect(parseText('[R]')).toEqual([{ type: 'beep' }])
  })

  it('混合序列保持顺序与角色状态', () => {
    expect(parseText('[B]你好[500][R]喂[A]！[1000]')).toEqual([
      { type: 'text', text: '你好', role: 'B' },
      { type: 'pause', durationMs: 500 },
      { type: 'beep' },
      { type: 'text', text: '喂', role: 'B' },
      { type: 'text', text: '！', role: 'A' },
      { type: 'pause', durationMs: 1000 }
    ])
  })

  it('角色标记在切换后持续生效', () => {
    expect(parseText('[C]一[200]二')).toEqual([
      { type: 'text', text: '一', role: 'C' },
      { type: 'pause', durationMs: 200 },
      { type: 'text', text: '二', role: 'C' }
    ])
  })

  it('未知标记（如 [X]）不匹配语法，按普通文本保留', () => {
    // MARKER_PATTERN 不含 [X]，split 不会拆分，整体落在文本片段里
    expect(parseText('前[X]后')).toEqual([{ type: 'text', text: '前[X]后', role: 'A' }])
  })

  it('连续标记之间无文本时不产生空文本片段', () => {
    expect(parseText('[A][B]内容')).toEqual([{ type: 'text', text: '内容', role: 'B' }])
    expect(parseText('[A][500][R]')).toEqual([{ type: 'pause', durationMs: 500 }, { type: 'beep' }])
  })

  it('标记后无文本时尾部不产生片段', () => {
    expect(parseText('正文[R]')).toEqual([
      { type: 'text', text: '正文', role: 'A' },
      { type: 'beep' }
    ])
  })

  it('仅角色标记时无任何片段', () => {
    expect(parseText('[D]')).toEqual([])
  })

  it('未知标记（如 [X]）不匹配语法，按普通文本保留', () => {
    // MARKER_PATTERN 不含 [X]，split 不会拆分，整体落在文本片段里
    expect(parseText('前[X]后')).toEqual([{ type: 'text', text: '前[X]后', role: 'A' }])
  })

  it('未知方括号词（如 [foo]）按普通文本保留，不识别为语气', () => {
    expect(parseText('数[foo]组')).toEqual([{ type: 'text', text: '数[foo]组', role: 'A' }])
  })
})

// 语气标签（v2.0.8）：[tone] 开启、[/tone] 关闭；嵌套 = 直接切换，未闭合延续到文末
describe('parseText 语气标签', () => {
  it('开标签后的文本片段带 tone', () => {
    expect(parseText('[sad]唉')).toEqual([{ type: 'text', text: '唉', role: 'A', tone: 'sad' }])
  })

  it('闭标签后的文本恢复无语气', () => {
    expect(parseText('[sad]唉[/sad]好')).toEqual([
      { type: 'text', text: '唉', role: 'A', tone: 'sad' },
      { type: 'text', text: '好', role: 'A' }
    ])
  })

  it('嵌套开标签直接切换语气', () => {
    expect(parseText('[sad]唉[happy]哈')).toEqual([
      { type: 'text', text: '唉', role: 'A', tone: 'sad' },
      { type: 'text', text: '哈', role: 'A', tone: 'happy' }
    ])
  })

  it('未闭合并延续到文末；语气标签间无文本时不产生片段', () => {
    expect(parseText('开头[excited]中间[/calm]结尾')).toEqual([
      { type: 'text', text: '开头', role: 'A' },
      { type: 'text', text: '中间', role: 'A', tone: 'excited' },
      { type: 'text', text: '结尾', role: 'A' }
    ])
  })

  it('与角色/停顿标记共存，语气跨停顿持续', () => {
    expect(parseText('[B]正常[angry]怒了[500]还怒')).toEqual([
      { type: 'text', text: '正常', role: 'B' },
      { type: 'text', text: '怒了', role: 'B', tone: 'angry' },
      { type: 'pause', durationMs: 500 },
      { type: 'text', text: '还怒', role: 'B', tone: 'angry' }
    ])
  })

  it('语气跨角色切换持续', () => {
    expect(parseText('[gentle]轻[A]也轻')).toEqual([
      { type: 'text', text: '轻', role: 'A', tone: 'gentle' },
      { type: 'text', text: '也轻', role: 'A', tone: 'gentle' }
    ])
  })

  it('全部六种语气均可识别', () => {
    for (const tone of TONE_IDS) {
      expect(parseText(`[${tone}]词`)).toEqual([{ type: 'text', text: '词', role: 'A', tone }])
    }
  })

  it('闭标签出现在无语气时无害', () => {
    expect(parseText('[/happy]词')).toEqual([{ type: 'text', text: '词', role: 'A' }])
  })
})

// 角色扩展（v2.1.0）：[E]…[O] 共 11 个新增角色标记可识别并切换；[P] 及以后按普通文本
describe('parseText 角色扩展 A–O', () => {
  it('[E]…[O] 均可切换角色', () => {
    expect(parseText('[E]五[F]六[G]七[H]八[I]九[J]十[K]十一[L]十二[M]十三[N]十四[O]十五')).toEqual([
      { type: 'text', text: '五', role: 'E' },
      { type: 'text', text: '六', role: 'F' },
      { type: 'text', text: '七', role: 'G' },
      { type: 'text', text: '八', role: 'H' },
      { type: 'text', text: '九', role: 'I' },
      { type: 'text', text: '十', role: 'J' },
      { type: 'text', text: '十一', role: 'K' },
      { type: 'text', text: '十二', role: 'L' },
      { type: 'text', text: '十三', role: 'M' },
      { type: 'text', text: '十四', role: 'N' },
      { type: 'text', text: '十五', role: 'O' }
    ])
  })

  it('新增角色与默认角色混用并持续生效', () => {
    expect(parseText('[A]甲[E]乙[500]丙')).toEqual([
      { type: 'text', text: '甲', role: 'A' },
      { type: 'text', text: '乙', role: 'E' },
      { type: 'pause', durationMs: 500 },
      { type: 'text', text: '丙', role: 'E' }
    ])
  })

  it('[P] 超出 A–O 范围，按普通文本保留（不切换角色）', () => {
    expect(parseText('[O]末[P]文')).toEqual([{ type: 'text', text: '末[P]文', role: 'O' }])
  })
})
