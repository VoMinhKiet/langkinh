import { describe, expect, it } from 'vitest'
import type { Params } from '../../../../engine/models/types.ts'
import { initBall, stepBall } from './model.ts'

const DT = 1 / 120
const p = (h0: number, g: number, e: number): Params => ({ h0, g, e })

/** Chạy tới khi `dung(s)` đúng hoặc hết `toiDa` giây; trả về trạng thái. */
function chay(params: Params, toiDa: number, dung: (s: ReturnType<typeof initBall>) => boolean = () => false) {
  const s = initBall(params)
  for (let i = 0; i < Math.round(toiDa / DT) && !dung(s); i++) stepBall(s, DT, params)
  return s
}

describe('model bóng rơi (so với số tính tay)', () => {
  it('trạng thái đầu: ở độ cao h₀, đứng yên, chưa nảy', () => {
    expect(initBall(p(10, 9.8, 0.6))).toEqual({ t: 0, y: 10, v: 0, bounces: 0 })
  })
  it('rơi tự do 1 s từ 10 m, g = 9,8: v ≈ −9,8 m/s, y ≈ 10 − 4,9 = 5,1 m (sai số Euler < 0,05)', () => {
    const s = chay(p(10, 9.8, 0.6), 1)
    expect(s.v).toBeCloseTo(-9.8, 1)
    expect(Math.abs(s.y - 5.1)).toBeLessThan(0.05)
  })
  it('chạm sàn lần đầu sau t = √(2h₀/g) ≈ 1,43 s', () => {
    const s = chay(p(10, 9.8, 0.6), 5, (x) => x.bounces === 1)
    expect(s.bounces).toBe(1)
    expect(s.t).toBeCloseTo(Math.sqrt((2 * 10) / 9.8), 1)
  })
  it('sau va chạm đầu: vận tốc ≈ e·g·t ≈ 0,5 × 14,0 = 7,0 m/s hướng lên', () => {
    const s = chay(p(10, 9.8, 0.5), 5, (x) => x.bounces === 1)
    expect(s.v).toBeGreaterThan(0)
    expect(s.v).toBeCloseTo(0.5 * Math.sqrt(2 * 9.8 * 10), 0)
  })
  it('độ cao cực đại sau lần nảy đầu ≈ h₀·e² (e = 0,5 -> 2,5 m)', () => {
    const params = p(10, 9.8, 0.5)
    const s = initBall(params)
    let cao = 0
    while (s.bounces < 1) stepBall(s, DT, params)
    while (s.v > 0) {
      stepBall(s, DT, params)
      cao = Math.max(cao, s.y)
    }
    expect(cao).toBeCloseTo(10 * 0.25, 1)
  })
  it('e = 0: chạm sàn là nằm yên, không nảy lại', () => {
    const s = chay(p(10, 9.8, 0), 5)
    expect(s.y).toBe(0)
    expect(s.v).toBe(0)
    expect(s.bounces).toBe(1)
  })
  it('bóng không bao giờ lọt xuống dưới sàn và cuối cùng nằm yên', () => {
    const params = p(5, 9.8, 0.6)
    const s = initBall(params)
    for (let i = 0; i < 120 * 60; i++) {
      stepBall(s, DT, params)
      expect(s.y).toBeGreaterThanOrEqual(0)
    }
    expect(s.v).toBe(0)
    expect(s.y).toBe(0)
  })
  it('g lớn hơn thì chạm sàn sớm hơn', () => {
    const a = chay(p(10, 5, 0.6), 5, (x) => x.bounces === 1)
    const b = chay(p(10, 20, 0.6), 5, (x) => x.bounces === 1)
    expect(b.t).toBeLessThan(a.t)
  })
})
