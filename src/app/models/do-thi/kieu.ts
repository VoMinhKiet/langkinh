// Model: kiểu dữ liệu chung của công cụ đồ thị.

/** Giá trị các tham số a, b, c... của một phương trình. */
export type GiaTri = Record<string, number>
export type Diem3 = readonly [number, number, number]
/** Một dòng thông tin: nhãn và chữ. Trong chữ, {n} là vectơ n. */
export type Dong = readonly [string, string]

/** Một mảnh của khuôn công thức: chữ, ô điền tham số (`duoi`: ô nằm ở chỉ số dưới), số mũ, hoặc phân số. */
export type ManhCT = string | { o: string; duoi?: boolean } | { mu: string } | { tu: readonly ManhCT[]; mau: readonly ManhCT[] }

export interface ThamSoDT {
  k: string
  /** Tên hiện ra nếu khác `k`, ví dụ x₀. */
  ten?: string
  mac: number
  min: number
  max: number
  buoc: number
}

/** Điểm nắm trên hình: kéo tới (x, y) thì tham số đổi thành gì. */
export interface DiemNam {
  x: number
  y: number
  /** Nấc tròn khi kéo; bỏ trống thì theo nấc của tham số đầu. */
  buoc?: number
  /** Điểm chỉ kéo lên xuống nên không làm tròn x. */
  dung?: boolean
  keo: (x: number, y: number, p: GiaTri) => GiaTri
}

export interface PhuongTrinh<K> {
  id: string
  ten: string
  nhom: string
  ct: readonly ManhCT[]
  /** Công thức dài, cần viết sít lại. */
  gon?: boolean
  /** Chữ người dùng tự gõ (chỉ có ở phương trình tự gõ). */
  go?: string
  ts: readonly ThamSoDT[]
  viet: (p: GiaTri) => string
  tinh: (p: GiaTri) => K
  /** Mỗi tham số làm gì với hình, viết theo giá trị đang đặt. */
  nghia: Readonly<Record<string, (p: GiaTri) => string>>
  nam?: (p: GiaTri) => DiemNam[]
}

interface KetQua {
  /** Không có gì để vẽ. */
  rong?: boolean
  dong: Dong[]
  /** Lời báo khi tham số làm phương trình mất ý nghĩa hoặc đổi loại. */
  bao?: string
}

export interface DiemTen {
  x: number
  y: number
  ten: string
  /** Vòng rỗng: điểm không thuộc đồ thị. */
  rong?: boolean
}
export type HamSo = (x: number) => number
/** Đường cong cho bởi tham số t. `kin`: đường khép kín. `trong`: có tô phần bên trong. */
export interface DuongCong {
  f: (t: number) => readonly [number, number]
  t0: number
  t1: number
  kin?: boolean
  trong?: boolean
}
/** Đồ thị trong mặt phẳng: hàm số `ham`, hoặc các đường cong `cong`. `an(x, y)` bằng 0 trên đồ thị. */
export interface DoThiPhang extends KetQua {
  ham?: HamSo
  cong?: DuongCong[]
  an?: (x: number, y: number) => number
  diem: DiemTen[]
  /** Điểm bị thủng trên đồ thị. */
  thung?: { x: number; y: number }[]
  /** Tiệm cận: x = hằng số, hoặc y = ax + b. */
  tiemCan?: ({ x: number } | { a: number; b: number })[]
  /** Hoành độ các chỗ đồ thị đứt trong [a, b]. */
  cuc?: (a: number, b: number) => number[]
  /** Chỗ đứt nào cũng là tiệm cận đứng (tan). */
  tiemCanTheoCuc?: boolean
  /** Hoành độ điểm đầu của đồ thị (căn). */
  dau?: number
  /** Mép của tập xác định trong [a, b]. */
  mep?: (a: number, b: number) => number[]
  /** Đoạn nét đứt [x1, y1, x2, y2], ví dụ bán kính. */
  doan?: (readonly [number, number, number, number])[]
  duongChuan?: number
}

/** Một mảnh mặt cong cho bởi hai tham số u, v: chia nu × nv ô, cứ bu, bv ô thì có một đường phân cách. */
export interface MatCong {
  f: (u: number, v: number) => Diem3
  u: readonly [number, number]
  v: readonly [number, number]
  nu: number
  nv: number
  bu: number
  bv: number
}
/** Hình trong không gian: mặt cong hoặc đường thẳng qua M hướng u. `an` bằng 0 trên mặt. */
export interface DoThiKhoi extends KetQua {
  mat?: (R: number) => MatCong[]
  duong?: { M: Diem3; u: Diem3 }
  vecto?: { goc: Diem3; huong: Diem3; ten: string }[]
  diem?: { q: Diem3; ten: string }[]
  an?: (x: number, y: number, z: number) => number
}

export type PTPhang = PhuongTrinh<DoThiPhang>
export type PTKhoi = PhuongTrinh<DoThiKhoi>
