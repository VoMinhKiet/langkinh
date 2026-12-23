// Model của engine: các kiểu dùng chung cho mọi bài mô phỏng. Thuần TS, không React/DOM.

import type { TenPhong } from './phongNen.ts'
import type { SanCuaBai } from './sanChoi.ts'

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
  /**
   * Tham số kiểu chọn một trong nhiều phương án (vd loại vận chuyển): tên các phương án, giá trị trong `Params` là số thứ tự 0, 1, 2...
   * Khi có, bảng tham số hiện hộp chọn thay cho thanh trượt; min = 0, max = số phương án − 1, step = 1.
   */
  luaChon?: readonly string[]
  /**
   * Cho gõ tay số tùy ý, rộng hoặc mịn hơn thanh trượt (thanh trượt chỉ là khoảng hay dùng).
   * Khoảng này phải là khoảng mà công thức và hình vẽ của bài còn đúng. `digits`: số chữ số thập phân giữ lại, mặc định 2.
   */
  nhap?: { min: number; max: number; digits?: number }
  /** Tham số chỉ đổi góc nhìn của hình chính: hình thứ hai và lời kể không dùng tới, nên đang xoay thì khỏi vẽ lại hình thứ hai. */
  chiXoay?: boolean
}

/**
 * Một bước dạy: bài chia thành vài bước, mỗi bước chỉ thêm một ý mới, giáo viên bấm sang bước sau khi lớp đã hiểu.
 * Số thứ tự bước (từ 0) nằm trong `Params` ở khóa `buoc`, để model và hình biết đang ở bước nào.
 */
export interface BuocDay {
  /** Tên ngắn trên thanh bước (vd "Thả phao"). */
  ten: string
  /** Câu hỏi cho học sinh ở bước này, Lăng nói thay cho `cauHoiGoiY`. */
  hoi: string
  /** Khóa các tham số hiện ra ở bước này. Để trống thì ẩn bảng tham số. */
  thamSo: readonly string[]
  /** Giá trị tham số khi vào bước, chỗ không ghi thì lấy `default`. */
  dat?: Params
  /** Hiện số đo và đồ thị. Các bước đầu nên để ẩn cho đỡ rối. */
  soLieu?: boolean
}

/** Một câu ngắn nói điều đang xảy ra trong hình, bằng lời thường cho người mới học. */
export interface LoiKe {
  /** Tên hiện tượng hoặc trạng thái (vd "Cực đại"). */
  nhan: string
  /** Một câu giải thích, không dùng thuật ngữ chưa học. */
  chu: string
}

/** Vị trí con trỏ trên canvas và kích thước canvas, theo pixel CSS. */
export interface DiemVe {
  x: number
  y: number
  width: number
  height: number
}

/** Kéo trực tiếp vật trên hình. Kết quả luôn là giá trị tham số nên thanh trượt và ô nhập tự khớp theo. */
export interface KeoDef<S> {
  /** Tên vật nằm dưới con trỏ, hoặc null nếu không có vật nào kéo được ở đó. */
  tim(s: S, p: Params, d: DiemVe): string | null
  /** Các tham số mới khi kéo vật `ten` tới điểm `d`. `dau`: chỗ bắt đầu kéo và tham số lúc đó. */
  toi(s: S, p: Params, ten: string, d: DiemVe, dau?: { d: DiemVe; p: Params }): Params
  /** Các tham số mới khi chỉ bấm vào vật `ten` rồi nhả, không kéo (vd bấm để mở khóa). Không có thì bấm không làm gì. */
  bam?(s: S, p: Params, ten: string): Params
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
  /** true khi hình thứ hai (`hinhPhu`) đang mở bên cạnh; bài có thể vẽ thêm dấu nối hai hình. */
  haiHinh?: boolean
  /** Đang vẽ nháp một nhịp sắp tới (viewmodels/veNhap.ts), không phải hình đang hiện: đừng ghi nhớ chỗ bấm chuột. */
  nhap?: boolean
  /** Phông nền của hình đang vẽ (xem `nen` của bài). */
  nen?: TenPhong
  /** true ở giao diện Cổ điển: hình vẽ nét mảnh như hình SGK. */
  coDien?: boolean
}

export interface GraphSeries<S> {
  /** Tên đường, hiện ở chú giải (vd "v"). */
  label: string
  /** Lấy giá trị cần vẽ từ trạng thái hiện tại. */
  value: (s: S) => number
  /** Màu đường, để khớp với màu của vật trong hình. Không có thì theo thứ tự mặc định. */
  mau?: 'accent' | 'red' | 'blue' | 'green' | 'vectorV' | 'vectorA'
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
/** Bài này ứng với bài nào trong SGK Kết nối tri thức. Các số lấy từ mục lục trên mạng, TODO-KIEMTRA với sách giấy. */
export interface BaiSgk {
  /** Số bài đúng như sách ghi: '4', '4, 5', '26–28', '8a–11a'. Mô phỏng gộp nhiều bài thì ghi đủ. */
  bai: string
  /** Tin 11, 12: hai định hướng đánh số bài trùng nhau nên phải nói rõ. Phần học chung thì bỏ trống. */
  dinhHuong?: 'khmt' | 'ungdung'
  /** Số chuyên đề, khi bài nằm ở sách Chuyên đề học tập (đánh số bài riêng). */
  chuyenDe?: number
}

export interface SimMeta {
  /** Mã bài, cũng là đường dẫn /bai/:id. Chữ thường, không dấu, nối bằng gạch ngang, có tiền tố môn + lớp (vd vl10-nem-xien). */
  id: string
  /** Tên bài hiển thị. */
  title: string
  mon: MonHoc
  /** Khối lớp, từ 6 đến 12. */
  lop: number
  /** Số bài trong SGK, để hiện trên thẻ bài và xếp thứ tự. */
  sgk?: BaiSgk
  /** Chủ đề trong chương trình GDPT 2018 (vd "Chuyển động rơi tự do"). */
  chuDe: string
  /** Một câu tóm tắt bài, hiện trên thẻ bài ở trang chủ. */
  tomTat?: string
  /** Khóa hình minh họa của bài ở trang chủ (xem HinhBai.tsx). Không có thì dùng biểu tượng của môn. */
  hinh?: string
  /** true: nội dung bài còn là bản nháp AI, chưa đối chiếu SGK. Trang chủ hiện nhãn "Bản nháp". Bỏ dòng này khi MKiet duyệt (cùng lúc bỏ dòng NHAP-AI ở đầu content.md). */
  chuaDuyet?: boolean
  /** true: cuối bài có sân sáng tạo (viewModel khai báo `san`). Trang chủ gắn nhãn cho dễ tìm. */
  coSan?: boolean
  /** true: không hiện ở trang chủ (vd bài thử khung), vẫn mở được bằng đường dẫn /bai/:id. */
  an?: boolean
  /** Tham số cho giáo viên và học sinh chỉnh. */
  params: ParamDef[]
  /** Các bước dạy, từ dễ tới đủ. Không có thì bài mở ra với mọi thứ cùng lúc. */
  cacBuoc?: readonly BuocDay[]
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
  /**
   * Bài chạy từng dòng, từng bước (thuật toán, chương trình): độ dài một nhịp (giây). Có thì nút Tiến, Lùi nhảy đúng tới đầu nhịp sau,
   * nhịp trước. Không có thì mỗi lần bấm đi 1/30 giây.
   */
  nhip?: number | ((p: Params) => number)
  /** Bài có điểm kết thúc: trả về true thì engine tự dừng, không đếm thêm thời gian. Bấm Chạy lần nữa là chạy lại từ đầu. */
  xong?(s: S, p: Params): boolean
  /** true khi hình đang chuyển từ bước trước sang bước này (xem tungDong.ts). Đang tạm dừng thì engine vẫn cho chạy nốt đoạn này. */
  dangVao?(s: S): boolean
  /** true: hình thứ hai mở sẵn khi vào bài (vd chương trình đi kèm hình minh họa). Người học vẫn đóng được. */
  moSanHinhPhu?: boolean
  /** Tạo trạng thái ban đầu từ tham số. Được gọi lại mỗi khi đặt lại hoặc đổi tham số không `live`. */
  init(p: Params): S
  /** Tiến trạng thái thêm `dt` giây (bước cố định, sửa thẳng `s`). Bài 'static' không cần. */
  step?(s: S, dt: number, p: Params): void
  /** Tính lại số đo khi đổi tham số `live`, để số đo khớp với hình cả khi đang tạm dừng. Không tiến thời gian. */
  capNhat?(s: S, p: Params): void
  /** Câu lời kể hiện phía trên hình (không bắt buộc). */
  loiKe?(s: S, p: Params): LoiKe
  /** Kéo trực tiếp vật trên hình (không bắt buộc). */
  keo?: KeoDef<S>
  /** Phông nền của hình chính (không bắt buộc), có thể khác nhau theo bước dạy. */
  nen?: TenPhong | ((p: Params) => TenPhong)
  /** Vẽ trạng thái hiện tại lên canvas, theo pixel CSS (engine đã xử lý devicePixelRatio). Không đổi `s`. */
  draw(ctx: CanvasRenderingContext2D, s: S, p: Params, view: View): void
  /** Các hình thứ hai (không bắt buộc). Mỗi bước dạy dùng hình đầu tiên có ghi bước đó. */
  hinhPhu?: readonly HinhPhu<S>[]
  /** Sân chơi tự do (không bắt buộc), tải riêng khi người học mở tia Sáng tạo. */
  san?: SanCuaBai
  /** Đồ thị theo thời gian (không bắt buộc). */
  graphs?: GraphDef<S>[]
  /** Các số hiển thị bên cạnh hình (không bắt buộc). */
  readouts?: ReadoutDef<S>[]
}

/**
 * Hình thứ hai của bài: cùng một trạng thái, cùng một lúc, nhưng nhìn từ góc khác hoặc nhìn dưới dạng đồ thị, chương trình.
 * Người học bấm nút trên hình chính thì hình này bật ra bên phải, cùng cỡ, để so hai hình cạnh nhau.
 */
export interface HinhPhu<S> {
  /** Tên hình thứ hai, cũng là chữ trên nút bật (vd "Nhìn ngang"). */
  ten: string
  /** Tên hình chính, chỉ hiện khi hai hình đứng cạnh nhau (vd "Nhìn từ trên"). */
  tenHinhChinh: string
  /** Các bước dạy (từ 0) có hình này. Không ghi thì bước nào cũng có. */
  buoc?: readonly number[]
  nen?: TenPhong | ((p: Params) => TenPhong)
  draw(ctx: CanvasRenderingContext2D, s: S, p: Params, view: View): void
  keo?: KeoDef<S>
}

/** Dạng đã xóa kiểu trạng thái, dùng cho registry và engine. */
export type AnySimDefinition = SimDefinition<unknown>

/** Khai báo một sim có kiểu trạng thái S rõ ràng, trả về dạng AnySimDefinition cho registry. */
export function defineSim<S>(def: SimDefinition<S>): AnySimDefinition {
  return def as unknown as AnySimDefinition
}
