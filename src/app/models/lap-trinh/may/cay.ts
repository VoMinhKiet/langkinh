// Model: cây cú pháp dùng chung cho ba ngôn ngữ. Bộ dịch gắn thêm vào mỗi biểu thức cách tính (`f`) và kiểu (`t`).
import type { GT } from './coSo.ts'

export type Kieu =
  | { k: 'int' | 'long' | 'float' | 'double' | 'char' | 'bool' | 'string' | 'void' | 'rong' | 'auto' | 'may-quet' }
  | { k: 'mang'; con: Kieu; n?: number }
  | { k: 'vec'; con: Kieu }
  | { k: 'tro'; con: Kieu }
  | { k: 'bg'; ten: string }

interface ChungBT {
  dong: number
  dau: number
  cuoi: number
  /** Biểu thức nằm trong chuỗi f: chữ gốc, vì vị trí trong file không còn đúng. */
  chuRieng?: string
  /** Có ngoặc tròn bao ngoài trong code. */
  ngoac?: boolean
  f?: () => GT
  t?: Kieu
  /** Tính lại bao nhiêu lần cũng được, không làm thay đổi gì. */
  thuan?: boolean
}
export type BT = ChungBT &
  (
    | { k: 'so'; v: number | bigint; thuc: boolean; chu: string; duoi?: string }
    | { k: 'chuoi'; v: string }
    | { k: 'kitu'; v: string }
    | { k: 'f'; phan: (string | { e: BT; dang?: BT; doi?: string; chu?: string })[] }
    | { k: 'dung'; v: boolean }
    | { k: 'rong' }
    | { k: 'ten'; ten: string }
    | { k: 'hai'; op: string; a: BT; b: BT }
    | { k: 'sanh'; ops: string[]; ds: BT[] }
    | { k: 'mot'; op: string; a: BT }
    | { k: 'tang'; op: '++' | '--'; truoc: boolean; a: BT }
    | { k: 'gan'; op: string; a: BT; b: BT }
    | { k: 'ba'; dk: BT; a: BT; b: BT }
    | { k: 'goi'; ham: BT; ds: BT[]; ten: Map<string, BT>; bung?: BT[]; kieu?: Kieu }
    | { k: 'cham'; a: BT; ten: string; mui: boolean }
    | { k: 'chiso'; a: BT; i: BT }
    | { k: 'cat'; a: BT; tu?: BT; den?: BT; buoc?: BT }
    | { k: 'ep'; kieu: Kieu; a: BT }
    | { k: 'moi'; kieu: Kieu; ds?: BT[]; co?: (BT | null)[]; dau_?: BT }
    | { k: 'ds'; ds: BT[] }
    | { k: 'bo'; ds: BT[] }
    | { k: 'tudien'; cap: [BT, BT][] }
    | { k: 'tap'; ds: BT[] }
    | { k: 'gop'; loai: 'ds' | 'tap' | 'tudien'; e: BT; gt?: BT; vong: { dich: BT; trong: BT; dk: BT[] }[] }
    | { k: 'lambda'; ts: string[]; e: BT }
  )

export interface KhaiBao {
  ten: string
  kieu: Kieu
  thamChieu?: boolean
  hang?: boolean
  khoi?: BT
  /** int a[n]: kích thước tính lúc chạy. */
  co?: (BT | null)[]
  /** Mở đầu bằng ngoặc: vector<int> a(n, 0). */
  doi?: BT[]
  dong: number
  dau: number
  cuoi: number
}
export interface NhanhChon {
  /** null là default hoặc case _. */
  mau: BT[] | null
  dk?: BT
  than: Lenh[]
  dong: number
}
export type Lenh = { dong: number } & (
  | { k: 'bt'; e: BT }
  | { k: 'khai'; ds: KhaiBao[] }
  | { k: 'neu'; dk: BT; dung: Lenh[]; sai?: Lenh[]; elif?: boolean }
  | { k: 'khi'; dk: BT; than: Lenh[]; khac?: Lenh[]; lamTruoc?: boolean; dongDk?: number }
  | { k: 'cho'; dau?: Lenh; dk?: BT; buoc?: BT[]; than: Lenh[] }
  | { k: 'cho-moi'; bien: KhaiBao; trong: BT; than: Lenh[] }
  | { k: 'cho-py'; dich: BT; trong: BT; than: Lenh[]; khac?: Lenh[] }
  | { k: 'chon'; e: BT; nhanh: NhanhChon[]; roi: boolean }
  | { k: 'thoat' }
  | { k: 'tiep' }
  | { k: 'tra'; e?: BT }
  | { k: 'khoi'; than: Lenh[] }
  | { k: 'gan-py'; dich: BT[]; e: BT }
  | { k: 'khai-py'; bien: BT; md?: BT }
  | { k: 'gan-kep'; op: string; a: BT; b: BT }
  | { k: 'ham'; ham: HamPy }
  | { k: 'lop'; ten: string; than: Lenh[]; duLieu: boolean; cha?: string }
  | { k: 'nhap-khau'; mo: string; ten?: string[]; bi?: string }
  | { k: 'toan-cuc'; ten: string[] }
  | { k: 'xoa'; e: BT }
  | { k: 'xoa-py'; ds: BT[] }
  | { k: 'bo-qua' }
)
export interface HamPy {
  ten: string
  ts: { ten: string; md?: BT }[]
  than: Lenh[]
  dong: number
}
export interface HamC {
  ten: string
  tra: Kieu
  ts: KhaiBao[]
  than: Lenh[] | null
  dong: number
  tinh: boolean
  /** Danh sách khởi tạo của hàm tạo C++: Diem(int a) : x(a) {} */
  khoiTao?: [string, BT][]
}
export interface LopC {
  ten: string
  truong: KhaiBao[]
  ham: HamC[]
  tao: HamC[]
  dong: number
  /** record của Java. */
  record?: boolean
}
export interface ChuongTrinhC {
  lop: Map<string, LopC>
  ham: HamC[]
  toanCuc: KhaiBao[]
}
