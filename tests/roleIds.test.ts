import { describe, expect, it } from 'vitest'
import { ALL_ROLE_IDS, DEFAULT_ROLE_IDS, MAX_ROLES, isRoleId } from '../src/shared/types'

// 角色扩展（v2.1.0）：上限 15（A–O），默认 4（A–D），isRoleId 用于解析器/配置加载的合法性校验
describe('角色 ID 常量与校验', () => {
  it('ALL_ROLE_IDS 共 15 个，A→O 顺序', () => {
    expect(ALL_ROLE_IDS).toHaveLength(15)
    expect(ALL_ROLE_IDS[0]).toBe('A')
    expect(ALL_ROLE_IDS[14]).toBe('O')
    expect(ALL_ROLE_IDS.join('')).toBe('ABCDEFGHIJKLMNO')
  })

  it('MAX_ROLES = 15', () => {
    expect(MAX_ROLES).toBe(15)
  })

  it('DEFAULT_ROLE_IDS = A–D（默认 4 个）', () => {
    expect(DEFAULT_ROLE_IDS).toEqual(['A', 'B', 'C', 'D'])
    expect(DEFAULT_ROLE_IDS.length).toBe(4)
  })

  it('isRoleId: A–O 全部合法', () => {
    for (const id of ALL_ROLE_IDS) expect(isRoleId(id)).toBe(true)
  })

  it('isRoleId: 超出范围 / 非法输入返回 false', () => {
    expect(isRoleId('P')).toBe(false) // 超出上限
    expect(isRoleId('Z')).toBe(false)
    expect(isRoleId('a')).toBe(false) // 区分大小写
    expect(isRoleId('1')).toBe(false)
    expect(isRoleId('AB')).toBe(false)
    expect(isRoleId('')).toBe(false)
  })
})
