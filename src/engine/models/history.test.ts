import { describe, expect, it } from 'vitest'
import { GraphHistory } from './history.ts'

describe('GraphHistory', () => {
  it('ghi đúng các điểm và đúng số đường', () => {
    const h = new GraphHistory(2)
    h.record(0, [1, 2])
    h.record(1, [3, 4])
    expect(h.xs).toEqual([0, 1])
    expect(h.ys).toEqual([[1, 3], [2, 4]])
  })
  it('không bao giờ vượt quá maxPoints dù ghi rất nhiều (bộ nhớ không tăng mãi)', () => {
    const h = new GraphHistory(1, 100)
    for (let i = 0; i < 100000; i++) h.record(i, [i])
    expect(h.xs.length).toBeLessThanOrEqual(100)
    expect(h.ys[0].length).toBe(h.xs.length)
  })
  it('sau khi bớt điểm vẫn giữ điểm đầu và điểm mới nhất để đường vẽ tới thời điểm hiện tại', () => {
    const h = new GraphHistory(1, 10)
    for (let i = 0; i < 10; i++) h.record(i, [i])
    expect(h.xs[0]).toBe(0)
    expect(h.xs.at(-1)).toBe(9)
  })
  it('xs luôn tăng dần sau nhiều lần bớt điểm', () => {
    const h = new GraphHistory(1, 50)
    for (let i = 0; i < 5000; i++) h.record(i, [i])
    for (let i = 1; i < h.xs.length; i++) expect(h.xs[i]).toBeGreaterThan(h.xs[i - 1])
  })
  it('reset xóa sạch và ghi lại từ đầu được', () => {
    const h = new GraphHistory(1, 10)
    for (let i = 0; i < 100; i++) h.record(i, [i])
    h.reset()
    expect(h.xs).toEqual([])
    h.record(0, [5])
    expect(h.xs).toEqual([0])
  })
})
