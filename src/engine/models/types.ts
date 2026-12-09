// Model của engine: các kiểu dùng chung cho mọi bài mô phỏng. Thuần TS, không React/DOM.

export type MonHoc = 'vatly' | 'hoahoc' | 'sinhhoc' | 'toan' | 'tin'

export type Params = Record<string, number>

export interface ParamDef {
  key: string
  label: string
  unit?: string
  min: number
  max: number
  step: number
  default: number
  /** true: đổi khi đang chạy thì sim cập nhật ngay (step/draw đọc thẳng p). false/không có: đổi là reset. */
  live?: boolean
}

/** Màu và cỡ chữ lấy từ theme hiện tại, để canvas đổi theo theme và chế độ máy chiếu. */
export interface Palette {
  text: string
  muted: string
  accent: string
  surface: string
  border: string
  font: string
  /** Cỡ chữ gốc (px) hiện tại; tăng 1.5 lần khi bật chế độ máy chiếu. */
  fontPx: number
}

/** Kích thước vẽ tính bằng pixel CSS. Engine đã xử lý devicePixelRatio, sim cứ vẽ theo pixel CSS. */
export interface View {
  width: number
  height: number
  dpr: number
  palette: Palette
}

export interface GraphSeries<S> {
  label: string
  value: (s: S) => number
}

/** Đồ thị đường theo thời gian (hoặc theo biến x bất kỳ). */
export interface GraphDef<S> {
  title: string
  x: (s: S) => number
  xLabel: string
  xUnit?: string
  yLabel: string
  yUnit?: string
  series: GraphSeries<S>[]
}

export interface ReadoutDef<S> {
  label: string
  unit?: string
  /** Số chữ số sau dấu phẩy, mặc định 2. */
  digits?: number
  value: (s: S) => number
}

export interface SimDefinition<S> {
  id: string
  title: string
  mon: MonHoc
  lop: number
  tomTat?: string
  /** Nội dung markdown (import ?raw từ content.md). */
  content: string
  params: ParamDef[]
  /** 'time': chạy theo thời gian. 'static': chỉ vẽ lại khi đổi tham số. */
  mode: 'time' | 'static'
  /** Bước thời gian cố định (giây), mặc định 1/120. */
  fixedDt?: number
  init(p: Params): S
  step?(s: S, dt: number, p: Params): void
  draw(ctx: CanvasRenderingContext2D, s: S, p: Params, view: View): void
  graphs?: GraphDef<S>[]
  readouts?: ReadoutDef<S>[]
}

/** Dạng đã xóa kiểu trạng thái, dùng cho registry và engine. */
export type AnySimDefinition = SimDefinition<unknown>

/** Khai báo một sim có kiểu trạng thái S rõ ràng, trả về dạng AnySimDefinition cho registry. */
export function defineSim<S>(def: SimDefinition<S>): AnySimDefinition {
  return def as unknown as AnySimDefinition
}
