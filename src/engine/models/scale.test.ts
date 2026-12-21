import { describe, expect, it } from 'vitest'
import { createScale } from './scale.ts'

// Thế giới: x từ 0 đến 10 m, y từ 0 đến 5 m. Màn hình: hộp 200×100 px, lề trái 30, lề trên 10.
const world = { xMin: 0, xMax: 10, yMin: 0, yMax: 5 }
const box = { left: 30, top: 10, width: 200, height: 100 }

describe('createScale', () => {
  const s = createScale(world, box)

  it('góc thế giới ứng với góc hộp, y hướng lên', () => {
    expect(s.px(0)).toBe(30)
    expect(s.px(10)).toBe(230)
    expect(s.py(0)).toBe(110) // y = 0 ở mép dưới
    expect(s.py(5)).toBe(10) // y lớn nhất ở mép trên
  })
  it('tính tay một điểm giữa: (2,5 m; 1 m) -> (80 px; 90 px)', () => {
    expect(s.px(2.5)).toBeCloseTo(80, 10)
    expect(s.py(1)).toBeCloseTo(90, 10)
  })
  it('đổi qua lại hai chiều trả về đúng số ban đầu', () => {
    for (const [x, y] of [[0, 0], [3.7, 4.2], [10, 5], [-2, 7]]) {
      expect(s.x(s.px(x))).toBeCloseTo(x, 10)
      expect(s.y(s.py(y))).toBeCloseTo(y, 10)
    }
    for (const [px, py] of [[30, 110], [123, 45], [400, -20]]) {
      expect(s.px(s.x(px))).toBeCloseTo(px, 10)
      expect(s.py(s.y(py))).toBeCloseTo(py, 10)
    }
  })
  it('độ dài: 1 m theo x = 20 px, 1 m theo y = 20 px', () => {
    expect(s.lenX(1)).toBe(20)
    expect(s.lenY(1)).toBe(20)
  })
  it('khoảng suy biến không sinh NaN hay vô cực', () => {
    const d = createScale({ xMin: 3, xMax: 3, yMin: 1, yMax: 1 }, box)
    expect(Number.isFinite(d.px(3))).toBe(true)
    expect(Number.isFinite(d.py(1))).toBe(true)
  })
})
