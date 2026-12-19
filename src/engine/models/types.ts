// Model của engine: các kiểu dùng chung cho mọi bài mô phỏng. Thuần TS, không React/DOM.

export type MonHoc = 'vatly' | 'hoahoc' | 'sinhhoc' | 'toan' | 'tin'

export type Params = Record<string, number>

export interface ParamDef {
  /** Khóa trong `Params`, dùng trong công thức (vd 'h0', 'g'). */
  key: string
  /** Tên hiển thị trên bảng tham số (vd "Độ cao ban đầu"). */
  label: string
  /** Đơn vị hiển thị cạnh số (vd 'm', 'm/s²'). Không có thì không hiện. */
  unit?: string
  /** Giá trị nhỏ nhất cho phép. */
  min: number
  /** Giá trị lớn nhất cho phép. */
  max: number
  /** Bước của thanh trượt và mũi tên ô nhập. Cũng quyết định số chữ số thập phân hiển thị (0,05 -> 2 chữ số, xem decimalsOf). */
  step: number
  /** Giá trị ban đầu và giá trị khi bấm "Đặt lại". */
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
  /** Màu nét viền / bóng đổ của giao diện. */
  ink: string
  blue: string
  red: string
  green: string
  yellow: string
  /** Màu nền bầu trời và mặt đất cho cảnh minh họa. */
  sky: string
  ground: string
  /** Màu lưới, vectơ (vận tốc, gia tốc, lực) và hạt theo giao diện. */
  grid: string
  vectorV: string
  vectorA: string
  vectorF: string
  particle1: string
  particle2: string
  particle3: string
  font: string
  /** Cỡ chữ gốc (px) hiện tại; tăng 1.5 lần khi bật chế độ máy chiếu. */
  fontPx: number
  /** Hệ số độ dày nét vẽ: 1 ở chế độ thường, 1,5 ở chế độ máy chiếu. Nhân vào mọi lineWidth. */
  line: number
}

/** Kích thước vẽ tính bằng pixel CSS. Engine đã xử lý devicePixelRatio, sim cứ vẽ theo pixel CSS. */
export interface View {
  width: number
  height: number
  dpr: number
  palette: Palette
}

export interface GraphSeries<S> {
  /** Tên đường, hiện ở chú giải (vd "v"). */
  label: string
  /** Lấy giá trị cần vẽ từ trạng thái hiện tại. */
  value: (s: S) => number
}

/** Đồ thị đường theo thời gian (hoặc theo biến x bất kỳ). */
export interface GraphDef<S> {
  /** Tiêu đề đồ thị (vd "Đồ thị v theo t"). */
  title: string
  /** Giá trị trục hoành lấy từ trạng thái (thường là thời gian t). */
  x: (s: S) => number
  /** Tên và đơn vị trục hoành. */
  xLabel: string
  xUnit?: string
  /** Tên và đơn vị trục tung. */
  yLabel: string
  yUnit?: string
  /** Các đường vẽ trên đồ thị. */
  series: GraphSeries<S>[]
}

export interface ReadoutDef<S> {
  /** Tên đại lượng hiển thị (vd "Vận tốc"). */
  label: string
  /** Đơn vị hiển thị cạnh số. */
  unit?: string
  /** Số chữ số sau dấu phẩy, mặc định 2. */
  digits?: number
  value: (s: S) => number
}

/**
 * Thông tin "nhẹ" của một bài (tên, môn, lớp, chủ đề, tham số, câu hỏi gợi mở).
 * Nằm trong meta.ts của từng bài, không import code vẽ hay công thức, để trang chủ
 * liệt kê bài mà chưa phải tải cả bài.
 */
export interface SimMeta {
  /** Mã bài, cũng là đường dẫn /bai/:id. Chữ thường, không dấu, nối bằng gạch ngang, có tiền tố môn + lớp (vd vl10-nem-xien). */
  id: string
  /** Tên bài hiển thị. */
  title: string
  mon: MonHoc
  /** Khối lớp, từ 6 đến 12. */
  lop: number
  /** Chủ đề trong chương trình GDPT 2018 (vd "Chuyển động rơi tự do"). */
  chuDe: string
  /** Một câu tóm tắt bài, hiện trên thẻ bài ở trang chủ. */
  tomTat?: string
  /** Khóa hình minh họa của bài ở trang chủ (xem HinhBai.tsx). Không có thì dùng biểu tượng của môn. */
  hinh?: string
  /** true: nội dung bài còn là bản nháp AI, chưa đối chiếu SGK. Trang chủ hiện nhãn "Bản nháp". Bỏ dòng này khi MKiet duyệt (cùng lúc bỏ dòng NHAP-AI ở đầu content.md). */
  chuaDuyet?: boolean
  /** Tham số cho giáo viên và học sinh chỉnh. */
  params: ParamDef[]
  /** 2 đến 3 câu hỏi gợi mở; nhân vật Lăng dùng để nhắc học sinh suy nghĩ. */
  cauHoiGoiY: string[]
}

/** Một bài đầy đủ: meta cộng với phần chạy (model, vẽ, nội dung). */
export interface SimDefinition<S> extends SimMeta {
  /** Nội dung markdown (import ?raw từ content.md). */
  content: string
  /** 'time': chạy theo thời gian. 'static': chỉ vẽ lại khi đổi tham số. */
  mode: 'time' | 'static'
  /** Bước thời gian cố định (giây), mặc định 1/120. */
  fixedDt?: number
  /** Tạo trạng thái ban đầu từ tham số. Được gọi lại mỗi khi đặt lại hoặc đổi tham số không `live`. */
  init(p: Params): S
  /** Tiến trạng thái thêm `dt` giây (bước cố định, sửa thẳng `s`). Bài 'static' không cần. */
  step?(s: S, dt: number, p: Params): void
  /** Vẽ trạng thái hiện tại lên canvas, theo pixel CSS (engine đã xử lý devicePixelRatio). Không đổi `s`. */
  draw(ctx: CanvasRenderingContext2D, s: S, p: Params, view: View): void
  /** Đồ thị theo thời gian (không bắt buộc). */
  graphs?: GraphDef<S>[]
  /** Các số hiển thị bên cạnh hình (không bắt buộc). */
  readouts?: ReadoutDef<S>[]
}

/** Dạng đã xóa kiểu trạng thái, dùng cho registry và engine. */
export type AnySimDefinition = SimDefinition<unknown>

/** Khai báo một sim có kiểu trạng thái S rõ ràng, trả về dạng AnySimDefinition cho registry. */
export function defineSim<S>(def: SimDefinition<S>): AnySimDefinition {
  return def as unknown as AnySimDefinition
}
