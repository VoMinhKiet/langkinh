import { afterEach, describe, expect, it, vi } from 'vitest'
import { defineSim } from '../models/types.ts'
import { SimRunner } from './SimRunner.ts'

afterEach(() => vi.unstubAllGlobals())

function taoSim(mode: 'time' | 'static' = 'time') {
  const dem = { buoc: 0 }
  const def = defineSim<{ t: number }>({
    id: 'thu',
    title: 'Thử',
    mon: 'vatly',
    lop: 10,
    chuDe: 'Thử',
    params: [],
    cauHoiGoiY: [],
    content: '',
    mode,
    init: () => ({ t: 0 }),
    step: (s, dt) => {
      dem.buoc++
      s.t += dt
    },
    draw: () => {},
  })
  return { dem, def }
}

describe('SimRunner.stepOnce', () => {
  it('tiến đúng một nhịp 1/30 s = 4 bước cố định 1/120 s', () => {
    const { dem, def } = taoSim()
    const r = new SimRunner(def, { autoStart: false })
    r.stepOnce()
    expect(dem.buoc).toBe(4)
    expect(r.time).toBeCloseTo(1 / 30, 10)
    r.stepOnce()
    expect(dem.buoc).toBe(8)
  })
  it('đang chạy thì tự tạm dừng', () => {
    const { def } = taoSim()
    const r = new SimRunner(def, { autoStart: false })
    vi.stubGlobal('requestAnimationFrame', () => 1) // Node không có rAF
    vi.stubGlobal('cancelAnimationFrame', () => {})
    r.setRunning(true)
    r.stepOnce()
    expect(r.ui.running).toBe(false)
  })
  it('bài static không có tác dụng', () => {
    const { dem, def } = taoSim('static')
    const r = new SimRunner(def, { autoStart: false })
    r.stepOnce()
    expect(dem.buoc).toBe(0)
  })
  it('đặt lại đưa thời gian về 0', () => {
    const { def } = taoSim()
    const r = new SimRunner(def, { autoStart: false })
    r.stepOnce()
    r.reset()
    expect(r.time).toBe(0)
  })
})

describe('SimRunner.stepBack', () => {
  it('tiến 3 nhịp rồi lùi 1 nhịp thì về đúng thời điểm 2 nhịp', () => {
    const { def } = taoSim()
    const r = new SimRunner(def, { autoStart: false })
    r.stepOnce()
    r.stepOnce()
    r.stepOnce()
    r.stepBack()
    expect(r.time).toBeCloseTo(2 / 30, 10)
    expect((r.state as { t: number }).t).toBeCloseTo(2 / 30, 10)
  })
  it('lùi hết thì về 0 và không lùi thêm', () => {
    const { def } = taoSim()
    const r = new SimRunner(def, { autoStart: false })
    r.stepOnce()
    expect(r.canStepBack()).toBe(true)
    r.stepBack()
    expect(r.time).toBe(0)
    expect(r.canStepBack()).toBe(false)
    r.stepBack()
    expect(r.time).toBe(0)
  })
  it('bài static không lùi', () => {
    const { def } = taoSim('static')
    expect(new SimRunner(def, { autoStart: false }).canStepBack()).toBe(false)
  })
})

describe('SimRunner điều khiển', () => {
  it('đổi tốc độ khi đang chạy không reset', () => {
    const { def } = taoSim()
    const r = new SimRunner(def, { autoStart: false })
    r.stepOnce()
    const t = r.time
    r.setSpeed(2)
    expect(r.time).toBe(t)
    expect(r.ui.speed).toBe(2)
  })
})
