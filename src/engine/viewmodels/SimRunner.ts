import { GraphHistory } from '../models/history.ts'
import { chuanHoa } from '../models/param.ts'
import { planSteps } from '../models/timestep.ts'
import type { AnySimDefinition, BuocDay, HinhPhu, Params } from '../models/types.ts'

/** Trạng thái điều khiển mà giao diện cần theo dõi. Mỗi lần đổi là một object mới. */
export interface RunnerUi {
  running: boolean
  speed: number
  params: Params
  /** Người học muốn xem thêm hình thứ hai. Bước không có hình thứ hai thì tạm ẩn, sang bước có lại hiện. */
  haiHinh: boolean
}

const MAX_FRAME_DT = 0.1
const MAX_STEPS_PER_FRAME = 20
const GRAPH_SAMPLE_DT = 1 / 30
/** Một lần bấm "Từng bước" (tiến hoặc lùi) đi một nhịp 1/30 s (4 bước cố định), đủ để thấy hình đổi. */
const STEP_ONCE_DT = 1 / 30

/** Máy đặt giảm chuyển động (hoặc môi trường không có khung hình, như lúc chạy thử): hình nhảy thẳng tới nơi. */
const hoiGiamChuyenDong = (): { readonly matches: boolean } | null => (typeof matchMedia === 'function' ? matchMedia('(prefers-reduced-motion: reduce)') : null)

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
  /** Đổi mỗi khi nội dung các nhịp có thể khác đi (tham số, bước dạy). Xoay góc nhìn thì giữ nguyên. */
  khoaNhip = 0
  /** Đang ở trong lượt vẽ của trình duyệt (requestAnimationFrame): hình vẽ được ngay, xem useCanvasRenderer. */
  trongKhung = false
  /** Người dùng đang kéo thẳng trên hình: bảng tham số bên cạnh chỉ cần cập nhật thưa, xem UiThua. */
  keoTrenHinh = false

  private readonly fixedDt: number
  private readonly sampleEvery: number
  private readonly frameListeners = new Set<() => void>()
  private readonly uiListeners = new Set<() => void>()
  private raf = 0
  private last: number | null = null
  private acc = 0
  private stepCount = 0
  /** Bài chạy tới hết nên engine tự dừng (khác với người dùng bấm dừng): đặt lại hoặc đổi tham số thì chạy tiếp. */
  private tuDung = false

  /** autoStart = false: bài mở ra ở trạng thái dừng, chờ bấm Chạy. Mặc định tự chạy. */
  /** Hỏi một lần rồi giữ lại (`matches` tự đổi theo máy), vì mỗi khung hình đều cần. */
  private readonly giamChuyenDong = hoiGiamChuyenDong()
  private khongChuyenDong(): boolean {
    return typeof requestAnimationFrame === 'undefined' || this.giamChuyenDong?.matches === true
  }

  constructor(def: AnySimDefinition, options: { autoStart?: boolean; tocDo?: number } = {}) {
    this.def = def
    this.fixedDt = def.fixedDt ?? 1 / 120
    this.sampleEvery = Math.max(1, Math.round(GRAPH_SAMPLE_DT / this.fixedDt))
    const params = this.macDinh(0)
    this.ui = { running: def.mode === 'time' && (options.autoStart ?? true), speed: options.tocDo ?? 1, params, haiHinh: def.moSanHinhPhu === true }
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

  /** Hình đang chuyển từ bước trước sang bước này. Đang tạm dừng thì engine vẫn cho chạy nốt đoạn này rồi mới đứng yên. */
  private dangVao(): boolean {
    return this.def.dangVao?.(this.state) === true
  }

  /** Đưa hình tới chỗ đứng yên của bước đang mở, không chờ. */
  private vaoNgay(): void {
    for (let k = this.stepsPerBeat(); k > 0 && this.dangVao(); k--) this.advance(1)
  }

  /** Đang dừng mà hình chưa tới nơi: chạy nốt, hoặc nhảy tới nơi nếu máy không cho chuyển động. */
  private chayNot(): void {
    if (this.ui.running || !this.dangVao()) return
    if (this.khongChuyenDong()) this.vaoNgay()
    else this.start()
  }

  /** Dừng vòng lặp rAF (khi rời trang). Không đổi trạng thái chạy/dừng của người dùng. */
  stop(): void {
    if (this.raf) cancelAnimationFrame(this.raf)
    this.raf = 0
  }

  setRunning(running: boolean): void {
    if (this.def.mode !== 'time' || running === this.ui.running) return
    this.tuDung = false
    if (running && this.daXong()) this.reset()
    this.ui = { ...this.ui, running }
    this.notifyUi()
    if (running) this.start()
    else if (!this.dangVao()) this.stop()
  }

  /**
   * Từng bước: tạm dừng (nếu đang chạy) rồi tiến đúng một nhịp STEP_ONCE_DT (làm tròn thành số bước cố định).
   * Không tác dụng với bài 'static'.
   */
  stepOnce(): void {
    if (this.def.mode !== 'time') return
    this.setRunning(false)
    this.tuDung = false
    const nhip = this.stepsPerBeat()
    this.advance(this.def.nhip ? nhip - (this.stepCount % nhip) : nhip)
    this.acc = 0
    this.chayNot()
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
    this.tuDung = false
    const nhip = this.stepsPerBeat()
    const target = Math.max(0, this.def.nhip ? (Math.floor(this.stepCount / nhip) - 1) * nhip : this.stepCount - nhip)
    this.state = this.def.init(this.ui.params)
    for (const h of this.histories) h.reset()
    this.time = 0
    this.acc = 0
    this.stepCount = 0
    this.recordSample()
    this.advance(target)
    this.vaoNgay()
    this.notifyFrame()
  }

  private stepsPerBeat(): number {
    return Math.max(1, Math.round(((typeof this.def.nhip === 'function' ? this.def.nhip(this.ui.params) : this.def.nhip) ?? STEP_ONCE_DT) / this.fixedDt))
  }

  /**
   * Trạng thái của các nhịp từ đầu bước đang mở tới hết, tính trên một bản riêng, không đụng tới hình đang chạy. Mỗi nhịp đưa ra hai lần:
   * lúc vừa vào nhịp và lúc hình đã đứng yên. Chỉ có với bài kể theo nhịp. Cùng một object được tiến dần nên phải dùng ngay.
   */
  *cacNhipToi(toiDa = 60): Generator<unknown> {
    const { def, fixedDt } = this
    if (!def.nhip || !def.step) return
    const params = this.ui.params
    const s = def.init(params)
    const nhip = this.stepsPerBeat()
    const vao = Math.min(nhip - 1, Math.round(0.3 / fixedDt))
    for (let i = 0; i < toiDa && !def.xong?.(s, params); i++) {
      for (let k = 0; k < nhip; k++) {
        def.step(s, fixedDt, params)
        if (k === vao || k === nhip - 1) yield s
      }
    }
  }

  private daXong(): boolean {
    return this.def.xong?.(this.state, this.ui.params) === true
  }

  /** Hình thứ hai của bước đang mở, hoặc null nếu bước này không có. */
  hinhPhu = (): HinhPhu<unknown> | null => this.def.hinhPhu?.find((h) => !h.buoc || h.buoc.includes(this.ui.params.buoc)) ?? null

  /** Bật hoặc tắt hình thứ hai. Giữ nguyên khi sang bước dạy khác. */
  setHaiHinh(mo: boolean): void {
    if (!this.hinhPhu() || mo === this.ui.haiHinh) return
    this.ui = { ...this.ui, haiHinh: mo }
    this.notifyUi()
    this.notifyFrame()
  }

  setSpeed(speed: number): void {
    if (speed === this.ui.speed) return
    this.ui = { ...this.ui, speed }
    this.notifyUi()
  }

  setParam(key: string, value: number): void {
    this.setParams({ [key]: value })
  }

  /** Đổi nhiều tham số một lượt (vd kéo một điểm đổi cả x lẫn y). Giá trị được kẹp và làm tròn theo `chuanHoa`. */
  setParams(moi: Params): void {
    const params = { ...this.ui.params }
    let doi = false
    let live = this.def.mode === 'time'
    for (const pd of this.def.params) {
      const value = moi[pd.key]
      if (value === undefined || !Number.isFinite(value)) continue
      const v = chuanHoa(pd, value)
      if (v === params[pd.key]) continue
      params[pd.key] = v
      doi = true
      live &&= pd.live === true
      if (!pd.chiXoay) this.khoaNhip++
    }
    if (!doi) return
    this.ui = { ...this.ui, params }
    this.notifyUi()
    if (live) {
      this.def.capNhat?.(this.state, params)
      this.notifyFrame()
    } else this.reset()
  }

  /** Bước dạy đang mở, hoặc null nếu bài không chia bước. */
  buocDay = (): BuocDay | null => this.def.cacBuoc?.[this.ui.params.buoc] ?? null

  /** Sang bước dạy thứ `i` (từ 0): tham số về giá trị của bước đó, mô phỏng chạy lại từ đầu, giữ nguyên chạy/dừng. */
  setBuoc(i: number): void {
    if (!this.def.cacBuoc?.[i] || i === this.ui.params.buoc) return
    this.datThamSo(this.macDinh(i))
  }

  /** Giá trị mặc định của mọi tham số ở bước dạy `buoc`. */
  private macDinh(buoc: number): Params {
    const params: Params = {}
    for (const p of this.def.params) params[p.key] = p.default
    return this.def.cacBuoc ? { ...params, ...this.def.cacBuoc[buoc].dat, buoc } : params
  }

  private datThamSo(params: Params): void {
    this.khoaNhip++
    this.ui = { ...this.ui, params }
    this.notifyUi()
    this.reset()
  }

  /** Đưa mọi tham số về giá trị mặc định (của bước đang mở) rồi đặt lại mô phỏng. Không làm gì nếu đã ở mặc định. */
  resetParams(): void {
    if (this.hasChangedParams()) this.datThamSo(this.macDinh(this.ui.params.buoc))
  }

  /** Đã có tham số nào khác mặc định chưa (để bật/tắt nút "Về mặc định"). */
  hasChangedParams = (): boolean => {
    const goc = this.macDinh(this.ui.params.buoc)
    return this.def.params.some((p) => this.ui.params[p.key] !== goc[p.key])
  }

  reset(): void {
    this.state = this.def.init(this.ui.params)
    for (const h of this.histories) h.reset()
    this.time = 0
    this.acc = 0
    this.stepCount = 0
    this.recordSample()
    if (this.tuDung) this.setRunning(true)
    else this.chayNot()
    this.notifyFrame()
  }

  private schedule(): void {
    if (this.raf || this.def.mode !== 'time' || !(this.ui.running || this.dangVao())) return
    this.raf = requestAnimationFrame(this.frame)
  }

  private frame = (now: number): void => {
    this.raf = 0
    const not = !this.ui.running // chỉ chạy nốt đoạn chuyển cảnh
    if (not && !this.dangVao()) return
    const frameDt = this.last === null ? 0 : (now - this.last) / 1000
    this.last = now
    const plan = planSteps(this.acc, frameDt, this.ui.speed, this.fixedDt, MAX_FRAME_DT, MAX_STEPS_PER_FRAME)
    this.acc = plan.acc
    for (let k = 0; k < plan.steps && !(not && !this.dangVao()); k++) this.advance(1)
    if (this.khongChuyenDong()) this.vaoNgay()
    if (plan.steps > 0) {
      this.trongKhung = true
      this.notifyFrame()
      this.trongKhung = false
    }
    if (!not && this.daXong()) {
      this.setRunning(false)
      this.tuDung = true
    }
    this.schedule()
  }

  /** Chạy `n` bước cố định: tiến trạng thái, thời gian và lấy mẫu đồ thị. */
  private advance(n: number): void {
    const { step } = this.def
    for (let i = 0; i < n; i++) {
      if (this.daXong()) return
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
