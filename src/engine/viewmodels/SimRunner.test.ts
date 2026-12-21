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

function taoSimCoThamSo() {
  return defineSim<{ t: number; h: number }>({
    id: 'thu-tham-so',
    title: 'Thử tham số',
    mon: 'vatly',
    lop: 10,
    chuDe: 'Thử',
    params: [
      { key: 'h', label: 'Độ cao', min: 1, max: 20, step: 0.5, default: 10 },
      { key: 'g', label: 'g', min: 1, max: 25, step: 0.1, default: 9.8, live: true },
    ],
    cauHoiGoiY: [],
    content: '',
    mode: 'time',
    init: (p) => ({ t: 0, h: p.h }),
    step: (s, dt) => {
      s.t += dt
    },
    draw: () => {},
  })
}

describe('SimRunner: tham số', () => {
  it('đổi tham số không live giữa lúc chạy thì về t = 0 với tham số mới', () => {
    const r = new SimRunner(taoSimCoThamSo(), { autoStart: false })
    r.stepOnce()
    r.stepOnce()
    expect(r.time).toBeGreaterThan(0)
    r.setParam('h', 5)
    expect(r.time).toBe(0)
    expect((r.state as { h: number }).h).toBe(5)
  })
  it('đổi tham số live thì giữ nguyên thời gian', () => {
    const r = new SimRunner(taoSimCoThamSo(), { autoStart: false })
    r.stepOnce()
    const t = r.time
    r.setParam('g', 3)
    expect(r.time).toBe(t)
    expect(r.ui.params.g).toBe(3)
  })
  it('giá trị ngoài khoảng bị kẹp vào [min, max]', () => {
    const r = new SimRunner(taoSimCoThamSo(), { autoStart: false })
    r.setParam('h', 999)
    expect(r.ui.params.h).toBe(20)
    r.setParam('h', -5)
    expect(r.ui.params.h).toBe(1)
  })
  it('giá trị lệch lưới được làm tròn về bước gần nhất (tính từ min)', () => {
    const r = new SimRunner(taoSimCoThamSo(), { autoStart: false })
    r.setParam('h', 12.3) // bước 0,5 từ min 1: 12,0 hoặc 12,5 -> 12,5 (gần nhất 12,5)
    expect(r.ui.params.h).toBe(12.5)
    r.setParam('g', 9.84) // bước 0,1 từ min 1
    expect(r.ui.params.g).toBe(9.8)
  })
  it('giá trị không phải số bị bỏ qua', () => {
    const r = new SimRunner(taoSimCoThamSo(), { autoStart: false })
    r.setParam('h', Number.NaN)
    expect(r.ui.params.h).toBe(10)
  })
  it('resetParams đưa mọi tham số về mặc định và đặt lại t = 0', () => {
    const r = new SimRunner(taoSimCoThamSo(), { autoStart: false })
    r.setParam('g', 3)
    r.setParam('h', 4)
    r.stepOnce()
    expect(r.hasChangedParams()).toBe(true)
    r.resetParams()
    expect(r.ui.params).toEqual({ h: 10, g: 9.8 })
    expect(r.time).toBe(0)
    expect(r.hasChangedParams()).toBe(false)
  })
  it('resetParams khi đã ở mặc định thì không đặt lại mô phỏng', () => {
    const r = new SimRunner(taoSimCoThamSo(), { autoStart: false })
    r.stepOnce()
    const t = r.time
    r.resetParams()
    expect(r.time).toBe(t)
  })
})
