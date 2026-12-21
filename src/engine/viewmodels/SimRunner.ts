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
/** Một lần bấm "Từng bước" (tiến hoặc lùi) đi một nhịp 1/30 s (4 bước cố định), đủ để thấy hình đổi. */
const STEP_ONCE_DT = 1 / 30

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

  /**
   * Từng bước: tạm dừng (nếu đang chạy) rồi tiến đúng một nhịp STEP_ONCE_DT (làm tròn thành số bước cố định).
   * Không tác dụng với bài 'static'.
   */
  stepOnce(): void {
    if (this.def.mode !== 'time') return
    this.setRunning(false)
    this.advance(this.stepsPerBeat())
    this.acc = 0
    this.notifyFrame()
  }

  /** Có thể lùi được không: đã chạy ít nhất một bước (chỉ bài 'time'). */
  canStepBack = (): boolean => this.def.mode === 'time' && this.stepCount > 0

  /**
   * Lùi một nhịp: tạm dừng, rồi tính lại từ đầu đến thời điểm sớm hơn một nhịp (mô phỏng là tất định theo bước cố định,
   * nên cách này không tốn bộ nhớ và đồ thị tự khớp). Dùng tham số hiện tại. Bài có số ngẫu nhiên sẽ không lùi đúng.
   */
  stepBack(): void {
    if (!this.canStepBack()) return
    this.setRunning(false)
    const target = Math.max(0, this.stepCount - this.stepsPerBeat())
    this.state = this.def.init(this.ui.params)
    for (const h of this.histories) h.reset()
    this.time = 0
    this.acc = 0
    this.stepCount = 0
    this.recordSample()
    this.advance(target)
    this.notifyFrame()
  }

  private stepsPerBeat(): number {
    return Math.max(1, Math.round(STEP_ONCE_DT / this.fixedDt))
  }

  setSpeed(speed: number): void {
    if (speed === this.ui.speed) return
    this.ui = { ...this.ui, speed }
    this.notifyUi()
  }

  setParam(key: string, value: number): void {
    const pd = this.def.params.find((p) => p.key === key)
    if (!pd || !Number.isFinite(value)) return
    // Kẹp vào [min, max] rồi làm tròn về bước gần nhất (tính từ min), để ô nhập "12,25" với bước 0,5
    // không để lại giá trị lệch lưới mà ô hiển thị làm tròn khác (12,3) còn thanh trượt chỉ 12,5.
    const clamped = Math.min(pd.max, Math.max(pd.min, value))
    const snapped = pd.step > 0 ? pd.min + Math.round((clamped - pd.min) / pd.step) * pd.step : clamped
    const v = Number(Math.min(pd.max, Math.max(pd.min, snapped)).toFixed(6))
    if (v === this.ui.params[key]) return
    this.ui = { ...this.ui, params: { ...this.ui.params, [key]: v } }
    this.notifyUi()
    if (this.def.mode === 'time' && pd.live) this.notifyFrame()
    else this.reset()
  }

  /** Đưa mọi tham số về giá trị mặc định rồi đặt lại mô phỏng (t = 0). Không làm gì nếu đã ở mặc định. */
  resetParams(): void {
    const params: Params = {}
    for (const p of this.def.params) params[p.key] = p.default
    if (this.def.params.every((p) => this.ui.params[p.key] === p.default)) return
    this.ui = { ...this.ui, params }
    this.notifyUi()
    this.reset()
  }

  /** Đã có tham số nào khác mặc định chưa (để bật/tắt nút "Về mặc định"). */
  hasChangedParams = (): boolean => this.def.params.some((p) => this.ui.params[p.key] !== p.default)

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
    this.advance(plan.steps)
    if (plan.steps > 0) this.notifyFrame()
    this.schedule()
  }

  /** Chạy `n` bước cố định: tiến trạng thái, thời gian và lấy mẫu đồ thị. */
  private advance(n: number): void {
    const { step } = this.def
    for (let i = 0; i < n; i++) {
      step?.(this.state, this.fixedDt, this.ui.params)
      this.time += this.fixedDt
      if (++this.stepCount % this.sampleEvery === 0) this.recordSample()
    }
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
