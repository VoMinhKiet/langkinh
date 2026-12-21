import { describe, expect, it } from 'vitest'
import { formatNumber, niceTicks } from './ticks.ts'

describe('niceTicks (vạch chia 1, 2, 5 × 10ⁿ)', () => {
  it('0 → 10: bước 2', () => {
    const t = niceTicks(0, 10)
    expect(t.step).toBe(2)
    expect(t.ticks).toEqual([0, 2, 4, 6, 8, 10])
  })
  it('0 → 1: bước 0,2 (không sinh sai số kiểu 0,30000000000000004)', () => {
    const t = niceTicks(0, 1)
    expect(t.ticks).toEqual([0, 0.2, 0.4, 0.6, 0.8, 1])
  })
  it('−3 → 7: phủ cả đoạn, bước 2', () => {
    const t = niceTicks(-3, 7)
    expect(t.step).toBe(2)
    expect(t.min).toBe(-4)
    expect(t.max).toBe(8)
    expect(t.ticks[0]).toBe(-4)
    expect(t.ticks.at(-1)).toBe(8)
  })
  it('0 → 100: bước 20', () => {
    expect(niceTicks(0, 100).step).toBe(20)
  })
  it('0 → 0,37: bước 0,1, phủ tới 0,4', () => {
    const t = niceTicks(0, 0.37)
    expect(t.step).toBeCloseTo(0.1, 10)
    expect(t.max).toBeCloseTo(0.4, 10)
  })
  it('mọi bước đều có dạng 1, 2 hoặc 5 nhân luỹ thừa 10, và vạch phủ kín khoảng', () => {
    for (const [a, b] of [[0, 3.3], [0, 14], [5, 6], [-1000, 250], [0, 0.0042], [0, 9999]]) {
      const t = niceTicks(a, b)
      const mant = t.step / 10 ** Math.floor(Math.log10(t.step))
      expect([1, 2, 5, 10]).toContain(Math.round(mant * 1e6) / 1e6)
      expect(t.min).toBeLessThanOrEqual(a + 1e-12)
      expect(t.max).toBeGreaterThanOrEqual(b - 1e-12)
    }
  })
  it('khoảng suy biến (max <= min) vẫn trả về vạch hợp lệ', () => {
    const t = niceTicks(5, 5)
    expect(t.ticks.length).toBeGreaterThanOrEqual(2)
    expect(t.max).toBeGreaterThan(t.min)
  })
})

describe('formatNumber (dấu phẩy thập phân kiểu SGK)', () => {
  it('1.25 → "1,25"', () => expect(formatNumber(1.25)).toBe('1,25'))
  it('-0 và số âm rất nhỏ → "0", không phải "-0"', () => {
    expect(formatNumber(-0)).toBe('0')
    expect(formatNumber(-0.0001)).toBe('0')
  })
  it('số âm dùng dấu trừ toán học (−) như trong công thức', () => {
    expect(formatNumber(-13.15)).toBe('−13,15')
    expect(formatNumber(-3, 2, true)).toBe('−3,00')
  })
  it('số nguyên không thêm chữ số thừa; fixed thì luôn đủ chữ số', () => {
    expect(formatNumber(3)).toBe('3')
    expect(formatNumber(3, 2, true)).toBe('3,00')
    expect(formatNumber(1.236, 2)).toBe('1,24')
  })
})
