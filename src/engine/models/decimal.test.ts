import { describe, expect, it } from 'vitest'
import { decimalsOf, formatDecimal, parseDecimal } from './decimal.ts'

describe('decimalsOf', () => {
  it('đếm số chữ số thập phân của bước', () => {
    expect(decimalsOf(1)).toBe(0)
    expect(decimalsOf(0.5)).toBe(1)
    expect(decimalsOf(0.05)).toBe(2)
    expect(decimalsOf(0.125)).toBe(3)
  })
})

describe('formatDecimal (làm tròn và dấu phẩy)', () => {
  it('dùng dấu phẩy thập phân như SGK', () => {
    expect(formatDecimal(1.25, 2)).toBe('1,25')
    expect(formatDecimal(9.8, 1)).toBe('9,8')
  })
  it('làm tròn đến số chữ số yêu cầu, bỏ số 0 thừa', () => {
    expect(formatDecimal(3.14159, 2)).toBe('3,14')
    expect(formatDecimal(2.5, 2)).toBe('2,5')
    expect(formatDecimal(4, 2)).toBe('4')
    expect(formatDecimal(2.675, 0)).toBe('3')
  })
  it('không in -0', () => {
    expect(formatDecimal(-0.001, 2)).toBe('0')
  })
  it('số âm', () => {
    expect(formatDecimal(-9.81, 1)).toBe('-9,8')
  })
})

describe('parseDecimal', () => {
  it('nhận cả dấu phẩy lẫn dấu chấm', () => {
    expect(parseDecimal('9,8')).toBe(9.8)
    expect(parseDecimal('9.8')).toBe(9.8)
    expect(parseDecimal('-0,5')).toBe(-0.5)
    expect(parseDecimal(',5')).toBe(0.5)
    expect(parseDecimal(' 12 ')).toBe(12)
  })
  it('không hợp lệ thì trả NaN', () => {
    for (const s of ['', 'abc', '1,2,3', '1e3', '--1', ',', '1 2']) {
      expect(Number.isNaN(parseDecimal(s)), s).toBe(true)
    }
  })
})
