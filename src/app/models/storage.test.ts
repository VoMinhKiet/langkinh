import { afterEach, describe, expect, it, vi } from 'vitest'
import { boolCodec, enumCodec, loadPref, savePref, type Pref } from './storage.ts'

afterEach(() => vi.unstubAllGlobals())

function khoGia() {
  const du = new Map<string, string>()
  return {
    du,
    getItem: (k: string) => du.get(k) ?? null,
    setItem: (k: string, v: string) => void du.set(k, v),
  }
}

describe('boolCodec', () => {
  const c = boolCodec(true)
  it('đọc 1/0, chuỗi lạ hoặc null dùng mặc định', () => {
    expect(c.parse('1')).toBe(true)
    expect(c.parse('0')).toBe(false)
    expect(c.parse('abc')).toBe(true)
    expect(c.parse(null)).toBe(true)
  })
  it('ghi 1/0', () => {
    expect(c.serialize(true)).toBe('1')
    expect(c.serialize(false)).toBe('0')
  })
})

describe('enumCodec', () => {
  const c = enumCodec(['sinhdong', 'codien'] as const, 'sinhdong')
  it('giá trị lạ về mặc định', () => {
    expect(c.parse('codien')).toBe('codien')
    expect(c.parse('khac')).toBe('sinhdong')
    expect(c.parse(null)).toBe('sinhdong')
  })
})

describe('loadPref / savePref', () => {
  const pref: Pref<boolean> = { key: 'thu', codec: boolCodec(false) }

  it('ghi rồi đọc lại đúng giá trị', () => {
    vi.stubGlobal('localStorage', khoGia())
    savePref(pref, true)
    expect(loadPref(pref)).toBe(true)
  })
  it('chưa lưu thì dùng mặc định', () => {
    vi.stubGlobal('localStorage', khoGia())
    expect(loadPref(pref)).toBe(false)
  })
  it('localStorage ném lỗi: đọc về mặc định, ghi bỏ qua, không văng lỗi', () => {
    const hong = {
      getItem: () => {
        throw new Error('bị chặn')
      },
      setItem: () => {
        throw new Error('đầy')
      },
    }
    vi.stubGlobal('localStorage', hong)
    expect(loadPref(pref)).toBe(false)
    expect(() => savePref(pref, true)).not.toThrow()
  })
})
