import { GraphHistory } from '../models/history.ts'
import { planSteps } from '../models/timestep.ts'
import type { AnySimDefinition, Params } from '../models/types.ts'

/** Trạng thái điều khiển mà giao diện cần theo dõi. Mỗi lần đổi là một object mới. */
export interface RunnerUi {
  running: boolean
  speed: number
  params: Params
}

const MAX_FRAME_DT = 0.1
const MAX_STEPS_PER_FRAME = 20
const GRAPH_SAMPLE_DT = 1 / 30

/**
 * Giữ trạng thái một sim đang chạy: vòng lặp requestAnimationFrame với bước thời gian cố định,
 * tham số, lịch sử đồ thị. Không phụ thuộc React; các view đăng ký nhận thông báo qua subscribe.
 */
export class SimRunner {
  readonly def: AnySimDefinition
  state: unknown
  ui: RunnerUi
  readonly histories: GraphHistory[]
  time = 0

  private readonly fixedDt: number
  private readonly sampleEvery: number
  private readonly frameListeners = new Set<() => void>()
  private readonly uiListeners = new Set<() => void>()
  private raf = 0
  private last: number | null = null
  private acc = 0
  private stepCount = 0

  /** autoStart = false: bài mở ra ở trạng thái dừng, chờ bấm Chạy. Mặc định tự chạy. */
  constructor(def: AnySimDefinition, options: { autoStart?: boolean } = {}) {
    this.def = def
    this.fixedDt = def.fixedDt ?? 1 / 120
    this.sampleEvery = Math.max(1, Math.round(GRAPH_SAMPLE_DT / this.fixedDt))
    const params: Params = {}
    for (const p of def.params) params[p.key] = p.default
    this.ui = { running: def.mode === 'time' && (options.autoStart ?? true), speed: 1, params }
    this.histories = (def.graphs ?? []).map((g) => new GraphHistory(g.series.length))
    this.state = def.init(params)
    this.recordSample()
  }

  /** Nhận thông báo mỗi khi cần vẽ lại (có bước mới, reset, đổi tham số). */
  subscribe = (fn: () => void): (() => void) => {
    this.frameListeners.add(fn)
    return () => {
      this.frameListeners.delete(fn)
    }
  }

  /** Nhận thông báo khi ui (chạy/dừng, tốc độ, tham số) đổi. Dùng với useSyncExternalStore. */
  subscribeUi = (fn: () => void): (() => void) => {
    this.uiListeners.add(fn)
    return () => {
      this.uiListeners.delete(fn)
    }
  }

  /** Bắt đầu (hoặc tiếp tục) vòng lặp nếu sim đang ở trạng thái chạy. */
  start(): void {
    this.last = null
    this.schedule()
  }

  /** Dừng vòng lặp rAF (khi rời trang). Không đổi trạng thái chạy/dừng của người dùng. */
  stop(): void {
    if (this.raf) cancelAnimationFrame(this.raf)
    this.raf = 0
  }

  setRunning(running: boolean): void {
    if (this.def.mode !== 'time' || running === this.ui.running) return
    this.ui = { ...this.ui, running }
    this.notifyUi()
    if (running) this.start()
    else this.stop()
  }

  setSpeed(speed: number): void {
    if (speed === this.ui.speed) return
    this.ui = { ...this.ui, speed }
    this.notifyUi()
  }

  setParam(key: string, value: number): void {
    const pd = this.def.params.find((p) => p.key === key)
    if (!pd || !Number.isFinite(value)) return
    const v = Number(Math.min(pd.max, Math.max(pd.min, value)).toFixed(6))
    if (v === this.ui.params[key]) return
    this.ui = { ...this.ui, params: { ...this.ui.params, [key]: v } }
    this.notifyUi()
    if (this.def.mode === 'time' && pd.live) this.notifyFrame()
    else this.reset()
  }

  reset(): void {
    this.state = this.def.init(this.ui.params)
    for (const h of this.histories) h.reset()
    this.time = 0
    this.acc = 0
    this.stepCount = 0
    this.recordSample()
    this.notifyFrame()
  }

  private schedule(): void {
    if (this.raf || !this.ui.running || this.def.mode !== 'time') return
    this.raf = requestAnimationFrame(this.frame)
  }

  private frame = (now: number): void => {
    this.raf = 0
    if (!this.ui.running) return
    const frameDt = this.last === null ? 0 : (now - this.last) / 1000
    this.last = now
    const plan = planSteps(this.acc, frameDt, this.ui.speed, this.fixedDt, MAX_FRAME_DT, MAX_STEPS_PER_FRAME)
    this.acc = plan.acc
    const { step } = this.def
    for (let i = 0; i < plan.steps; i++) {
      step?.(this.state, this.fixedDt, this.ui.params)
      this.time += this.fixedDt
      if (++this.stepCount % this.sampleEvery === 0) this.recordSample()
    }
    if (plan.steps > 0) this.notifyFrame()
    this.schedule()
  }

  private recordSample(): void {
    const graphs = this.def.graphs
    if (!graphs) return
    for (let i = 0; i < graphs.length; i++) {
      const g = graphs[i]
      this.histories[i].record(
        g.x(this.state),
        g.series.map((s) => s.value(this.state)),
      )
    }
  }

  private notifyFrame(): void {
    for (const fn of this.frameListeners) fn()
  }

  private notifyUi(): void {
    for (const fn of this.uiListeners) fn()
  }
}
