// Model: tìm kiếm tuần tự. Thuần TS, không React/DOM.
// Nguồn: Tin học 7, Kết nối tri thức, Bài 14 "Thuật toán tìm kiếm tuần tự" (trang 72–73). Năm bước mô tả thuật toán theo SGK.
// (TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng, MKiet đối chiếu sách giấy.)
import { moKichBan, type KichBan } from '../../../../engine/models/kichBan.ts'
import { tienThoiGian } from '../../../../engine/models/tungDong.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'

export const NHIP = 2.2
export const PHO: readonly string[] = ['Hoa', 'Dũng', 'Trúc', 'An', 'Khôi', 'Lan', 'Bình', 'Giang']
/** Người không ở phố này, để xem trường hợp không tìm thấy. */
export const NGUOI_LA = 'Minh'

export const CAC_BUOC: readonly string[] = [
  'Bước 1. Xét phần tử đầu tiên của danh sách.',
  'Bước 2. Nếu giá trị của phần tử đang xét bằng giá trị cần tìm thì chuyển sang Bước 4, nếu không thì sang Bước 3.',
  'Bước 3. Đã hết danh sách thì chuyển sang Bước 5, chưa hết thì xét phần tử tiếp theo và lặp lại từ Bước 2.',
  'Bước 4. Trả lời "Tìm thấy", chỉ ra vị trí tìm được. Kết thúc.',
  'Bước 5. Trả lời "Không tìm thấy". Kết thúc.',
]

export interface Canh extends LoiKe {
  /** Bước đang làm của thuật toán (1–5), 0 là chưa bắt đầu. */
  buoc: number
  /** Nhà đang đứng trước cửa, từ 0; -1 là chưa tới nhà nào. */
  nha: number
  /** Số nhà đã mở cửa. */
  daMo: number
  /** 1 tìm thấy, -1 không tìm thấy, 0 chưa xong. */
  ketQua: number
}
export interface TrangThai extends KichBan<Canh> {
  ds: readonly string[]
  can: string
}

export function dungCanh(ds: readonly string[], can: string): Canh[] {
  const kq: Canh[] = [{ nhan: 'Cần tìm', chu: `Bạn giao hàng cần tìm nhà bạn ${can} nhưng không biết số nhà.`, buoc: 0, nha: -1, daMo: 0, ketQua: 0 }]
  kq.push({ nhan: 'Bước 1', chu: 'Bắt đầu từ nhà số 1.', buoc: 1, nha: 0, daMo: 0, ketQua: 0 })
  for (let i = 0; i < ds.length; i++) {
    const dung = ds[i] === can
    kq.push({ nhan: 'Bước 2', chu: dung ? `Nhà số ${i + 1} là nhà bạn ${ds[i]}. Đúng người cần tìm!` : `Nhà số ${i + 1} là nhà bạn ${ds[i]}, không phải ${can}.`, buoc: 2, nha: i, daMo: i + 1, ketQua: 0 })
    if (dung) {
      kq.push({ nhan: 'Bước 4', chu: `Tìm thấy bạn ${can} ở nhà số ${i + 1}, sau ${i + 1} lần gõ cửa. Dừng lại, không cần đi tiếp.`, buoc: 4, nha: i, daMo: i + 1, ketQua: 1 })
      return kq
    }
    const het = i === ds.length - 1
    kq.push({ nhan: 'Bước 3', chu: het ? 'Đã hết phố, không còn nhà nào để gõ cửa.' : `Chưa hết phố, đi tiếp sang nhà số ${i + 2}.`, buoc: 3, nha: i, daMo: i + 1, ketQua: 0 })
  }
  kq.push({ nhan: 'Bước 5', chu: `Không tìm thấy bạn ${can}. Phải gõ đủ ${ds.length} cửa mới dám chắc.`, buoc: 5, nha: ds.length - 1, daMo: ds.length, ketQua: -1 })
  return kq
}

export function init(p: Params): TrangThai {
  const ds = PHO.slice(0, p.n)
  const can = PHO[p.can] ?? NGUOI_LA
  return { ...moKichBan(dungCanh(ds, can)), ds, can }
}
export const step = (s: TrangThai, dt: number): void => tienThoiGian(s, dt, NHIP)
export { loiKeCanh as loiKe } from '../../../../engine/models/kichBan.ts'
export const CHU = { tim: 'Tìm:' }
