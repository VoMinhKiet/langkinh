// Model: sắp xếp và lọc một bảng khảo sát. Thuần TS, không React/DOM.
// Nguồn: Tin học 8, Kết nối tri thức, Bài 6 "Sắp xếp và lọc dữ liệu" (trang 27–31): bảng kết quả khảo sát lớp 8A, sắp xếp theo tên, theo tổ; lọc dữ liệu.
// Tên học sinh và số liệu là của bài này tự đặt. (TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng, MKiet đối chiếu sách giấy.)
// ĐƠN GIẢN HÓA (ghi trong content.md): bảng chỉ có tám bạn; phần mềm thật cho đặt nhiều tiêu chí và nhiều kiểu lọc hơn.
import { moKichBan, type KichBan } from '../../../../engine/models/kichBan.ts'
import { tienThoiGian } from '../../../../engine/models/tungDong.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'

export const NHIP = 3.2
export const BUOC = { sapXep: 0, haiTieuChi: 1, loc: 2, ketHop: 3 }
export interface HocSinh {
  hoDem: string
  ten: string
  to: number
  gio: number
}
export const LOP: readonly HocSinh[] = [
  { hoDem: 'Lê Minh', ten: 'Khoa', to: 2, gio: 6 },
  { hoDem: 'Trần Thu', ten: 'An', to: 1, gio: 9 },
  { hoDem: 'Phạm Gia', ten: 'Hưng', to: 3, gio: 4 },
  { hoDem: 'Nguyễn Hà', ten: 'Vy', to: 1, gio: 7 },
  { hoDem: 'Đỗ Quang', ten: 'Đạt', to: 2, gio: 10 },
  { hoDem: 'Vũ Ngọc', ten: 'Bích', to: 3, gio: 8 },
  { hoDem: 'Bùi Hải', ten: 'An', to: 2, gio: 3 },
  { hoDem: 'Hồ Tuấn', ten: 'Duy', to: 1, gio: 5 },
]
export const COT = { hoDem: 'Họ đệm', ten: 'Tên', to: 'Tổ', gio: 'Giờ tự học' }

const chu = (a: string, b: string) => a.localeCompare(b, 'vi')
type SoSanh = (a: HocSinh, b: HocSinh) => number
export const TIEU_CHI: readonly (SoSanh | null)[] = [null, (a, b) => chu(a.ten, b.ten), (a, b) => a.to - b.to, (a, b) => a.gio - b.gio]
const TEN_COT = ['', 'Tên', 'Tổ', 'Giờ tự học']

/** Thứ tự các bạn (chỉ số trong LOP) sau khi sắp xếp. Bằng nhau thì giữ thứ tự cũ. */
export function sapXep(theo: readonly { cot: number; giam: boolean }[]): number[] {
  return LOP.map((_, i) => i).sort((i, j) => {
    for (const t of theo) {
      const f = TIEU_CHI[t.cot]
      const d = f ? f(LOP[i], LOP[j]) : 0
      if (d !== 0) return t.giam ? -d : d
    }
    return i - j
  })
}
export const khopLoc = (h: HocSinh, to: number, gio: number): boolean => (to === 0 || h.to === to) && h.gio >= gio

export interface Canh extends LoiKe {
  /** Thứ tự các bạn trong bảng (gồm cả hàng ẩn). */
  thuTu: number[]
  /** Những bạn đang hiện. */
  hien: boolean[]
  /** Các cột đang dùng làm tiêu chí: 1 tên, 2 tổ, 3 giờ. */
  cot: { cot: number; dau: string }[]
}
export type TrangThai = KichBan<Canh>

const goc = LOP.map((_, i) => i)
const het = LOP.map(() => true)
/** Số hàng (như bên lề trái bảng tính, hàng 1 là tiêu đề) của các hàng đang hiện, từ trên xuống. */
export const soHangHien = (c: Canh): number[] => c.thuTu.flatMap((b, i) => (c.hien[b] ? [i + 2] : []))

export function init(p: Params): TrangThai {
  const giam = p.chieu === 1
  const dau = giam ? '▼' : '▲'
  const chieu = giam ? 'giảm dần' : 'tăng dần'
  if (p.buoc === BUOC.sapXep) {
    const thuTu = sapXep([{ cot: p.theo, giam }])
    const dauTien = LOP[thuTu[0]]
    return moKichBan<Canh>([
      { thuTu: goc, hien: het, cot: [], nhan: 'Bảng gốc', chu: 'Phiếu khảo sát được nhập theo thứ tự nộp nên khó tìm.' },
      p.theo === 0
        ? { thuTu: goc, hien: het, cot: [], nhan: 'Giữ nguyên', chu: 'Chưa chọn cột nào để sắp xếp nên bảng không đổi.' }
        : { thuTu, hien: het, cot: [{ cot: p.theo, dau }], nhan: 'Sắp xếp', chu: `Xếp cột ${TEN_COT[p.theo]} ${chieu}: ${dauTien.hoDem} ${dauTien.ten} đứng đầu. Cả hàng đi cùng nhau.` },
    ])
  }
  if (p.buoc === BUOC.haiTieuChi) {
    return moKichBan<Canh>([
      { thuTu: goc, hien: het, cot: [], nhan: 'Bảng gốc', chu: 'Cô giáo cần danh sách theo tổ, trong mỗi tổ thì xếp theo tên.' },
      { thuTu: sapXep([{ cot: 2, giam: false }]), hien: het, cot: [{ cot: 2, dau: '▲' }], nhan: 'Tiêu chí 1', chu: 'Xếp theo Tổ trước. Các bạn cùng tổ đứng cạnh nhau nhưng tên còn lộn xộn.' },
      { thuTu: sapXep([{ cot: 2, giam: false }, { cot: 1, giam: false }]), hien: het, cot: [{ cot: 2, dau: '1▲' }, { cot: 1, dau: '2▲' }], nhan: 'Tiêu chí 2', chu: 'Cùng tổ thì xét tiếp cột Tên. Danh sách đã đúng ý cô.' },
    ])
  }
  const thuTu = p.buoc === BUOC.loc ? goc : sapXep([{ cot: p.theo, giam }])
  const hien = LOP.map((h) => khopLoc(h, p.to, p.gio))
  const soHien = hien.filter(Boolean).length
  const dk = [p.to > 0 ? `tổ ${p.to}` : '', p.gio > 0 ? `tự học từ ${p.gio} giờ` : ''].filter(Boolean).join(' và ')
  const loc: Canh = { thuTu, hien, cot: p.buoc === BUOC.loc || p.theo === 0 ? [] : [{ cot: p.theo, dau }], nhan: 'Lọc', chu: dk ? `Chỉ hiện ${dk}: còn ${soHien} hàng. Các hàng khác bị ẩn, không bị xóa.` : 'Chưa đặt điều kiện lọc nên hiện đủ mọi hàng.' }
  if (p.buoc === BUOC.loc) return moKichBan<Canh>([{ thuTu: goc, hien: het, cot: [], nhan: 'Bảng gốc', chu: 'Muốn xem riêng một nhóm thì không cần đổi thứ tự, chỉ cần lọc.' }, loc])
  return moKichBan<Canh>([
    { thuTu: goc, hien: het, cot: [], nhan: 'Bảng gốc', chu: 'Dùng cả hai: sắp xếp để có thứ tự, lọc để bớt hàng.' },
    ...(p.theo === 0 ? [] : [{ thuTu, hien: het, cot: loc.cot, nhan: 'Sắp xếp', chu: `Trước hết xếp cột ${TEN_COT[p.theo]} ${chieu}.` }]),
    loc,
  ])
}
export const step = (s: TrangThai, dt: number): void => tienThoiGian(s, dt, NHIP)
export { loiKeCanh as loiKe } from '../../../../engine/models/kichBan.ts'
/** Chữ khi không còn hàng nào. */
export const KHONG_CO = 'Không có hàng nào khớp điều kiện'
