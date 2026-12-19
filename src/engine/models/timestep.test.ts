import { describe, expect, it } from 'vitest'
import { planSteps } from './timestep.ts'

const DT = 1 / 120

describe('planSteps (bước cố định)', () => {
  it('một khung 1/60 s tốc độ 1 chạy đúng 2 bước 1/120 s, không dư', () => {
    const p = planSteps(0, 1 / 60, 1, DT, 0.1, 20)
    expect(p.steps).toBe(2)
    expect(p.acc).toBeCloseTo(0, 10)
  })
  it('phần dư được giữ lại cho khung sau', () => {
    const p = planSteps(0, 0.01, 1, DT, 0.1, 20) // 0,01 s = 1,2 bước
    expect(p.steps).toBe(1)
    expect(p.acc).toBeCloseTo(0.01 - DT, 10)
  })
  it('tốc độ 2x chạy gấp đôi số bước', () => {
    expect(planSteps(0, 1 / 60, 2, DT, 0.1, 20).steps).toBe(4)
  })
  it('tốc độ 0,5x chạy một nửa số bước', () => {
    expect(planSteps(0, 1 / 30, 0.5, DT, 0.1, 20).steps).toBe(2)
  })
  it('ẩn tab 10 s rồi quay lại: dt bị chặn ở 0,1 s, không nhảy cóc', () => {
    const p = planSteps(0, 10, 1, DT, 0.1, 20)
    expect(p.steps).toBe(12) // 0,1 s / (1/120) = 12 bước
  })
  it('trần số bước mỗi khung: bỏ phần dư để không bị xoắn ốc chết', () => {
    const p = planSteps(0, 0.1, 2, DT, 0.1, 20) // muốn 24 bước
    expect(p.steps).toBe(20)
    expect(p.acc).toBe(0)
  })
  it('dt âm bị coi là 0', () => {
    expect(planSteps(0, -1, 1, DT, 0.1, 20).steps).toBe(0)
  })
})
