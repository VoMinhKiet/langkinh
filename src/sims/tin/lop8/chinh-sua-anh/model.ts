// Model: ảnh là lưới điểm ảnh; ghép lớp, cắt, xoay, chỉnh độ sáng và độ tương phản. Thuần TS, không React/DOM.
// Nguồn: Tin học 8, Kết nối tri thức, Bài 8b "Phần mềm chỉnh sửa ảnh" (trang 56–61), Bài 9b "Thay đổi khung hình, kích thước ảnh" (62–65), Bài 10b "Thêm văn bản, tạo hiệu ứng cho ảnh" (66–69), Bài 11b "Thực hành tổng hợp" (72). (TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng, MKiet đối chiếu sách giấy.)
// Ảnh trong bài là ảnh xám 16 × 12, mỗi điểm một số từ 0 (đen) tới 255 (trắng).
// ĐƠN GIẢN HÓA (ghi trong content.md): ảnh màu thật có ba số cho mỗi điểm; công thức tương phản dùng ở đây là cách đơn giản nhất: (v − 128) × k + 128.
import { formatDecimal } from '../../../../engine/models/decimal.ts'
import { type KeVaChoi, moKe } from '../../../../engine/models/keVaChoi.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'

export type Anh = readonly (readonly number[])[]
/** Mỗi kí tự một điểm: . trời, - đất, # đen, + xám vừa, o trắng. */
const HINH = [
  '................',
  '...........oo...',
  '..........oooo..',
  '................',
  '....#...#.......',
  '....##.##.......',
  '....+++++.......',
  '....#+o+#...#...',
  '....+++++...#...',
  '-----+++++++----',
  '-----#+--+#-----',
  '----------------',
]
const GIA_TRI: Record<string, number> = { '.': 190, '-': 120, '#': 30, '+': 85, o: 250 }
export const ANH: Anh = HINH.map((d) => [...d].map((k) => GIA_TRI[k]))
export const rong = (a: Anh): number => a[0]?.length ?? 0
export const cao = (a: Anh): number => a.length
export const catAnh = (a: Anh, trai: number, phai: number): Anh => a.map((d) => d.slice(trai, d.length - phai))
/** Xoay 90° cùng chiều kim đồng hồ, `lan` lần. */
export function xoayAnh(a: Anh, lan: number): Anh {
  let kq = a
  for (let k = 0; k < lan; k++) {
    const cu = kq
    kq = cu[0].map((_, j) => cu.map((_d, i) => cu[cu.length - 1 - i][j]))
  }
  return kq
}
export const kep = (v: number): number => Math.max(0, Math.min(255, Math.round(v)))
export const chinhSang = (v: number, sang: number, tuong: number): number => kep((v - 128) * tuong + 128 + sang)
export const LOP = ['chu', 'meo', 'nen'] as const
export const TEN_LOP: Record<(typeof LOP)[number], string> = { chu: 'Lớp chữ', meo: 'Lớp mèo', nen: 'Lớp nền' }
/** Thứ tự lớp, từ trên xuống dưới. */
export const THU_TU: (typeof LOP)[number][][] = [['chu', 'meo', 'nen'], ['meo', 'chu', 'nen'], ['nen', 'meo', 'chu']]
export const CHU = { ten: 'MÈO MƯỚP', ket: 'Ảnh nhìn thấy', truoc: 'Trước', sau: 'Sau', nguyen: 'Ảnh gốc' }
export type Canh = LoiKe
export function init(p: Params): KeVaChoi<Canh> {
  if (p.buoc === 0) {
    if (p.lop === 2) return moKe([{ nhan: 'Bị che hết', chu: 'Lớp nền kín cả trang nằm trên cùng nên che hết các lớp dưới. Chúng vẫn còn đó.' }])
    if (!p.an) return moKe([{ nhan: 'Ẩn một lớp', chu: 'Lớp mèo bị ẩn chứ không bị xóa. Sửa lớp này không đụng tới lớp khác.' }])
    return moKe([p.lop === 0 ? { nhan: 'Ba lớp', chu: 'Các lớp như tờ giấy bóng kính xếp chồng. Lớp trên che lớp dưới ở chỗ có hình.' } : { nhan: 'Mèo lên trên', chu: 'Con mèo giờ che một phần dòng chữ vì lớp mèo nằm trên lớp chữ.' }])
  }
  if (p.buoc === 1) {
    const a = catAnh(ANH, p.trai, p.phai)
    const b = xoayAnh(a, p.xoay)
    const co = `${rong(b)} × ${cao(b)}`
    const bo = (p.trai + p.phai) * cao(ANH)
    return moKe([{ nhan: `${co}`, chu: bo === 0 && p.xoay === 0 ? `Ảnh gốc rộng 16, cao 12 điểm ảnh: 16 × 12 = 192 điểm.` : `${bo ? `Cắt bỏ ${bo} điểm ảnh, còn ${rong(b) * cao(b)} điểm.` : 'Không mất điểm ảnh nào.'}${p.xoay % 2 ? ' Xoay 90° nên rộng và cao đổi cho nhau.' : p.xoay === 2 ? ' Ảnh lộn ngược, kích thước giữ nguyên.' : ''}` }])
  }
  const k = formatDecimal(p.tuong, 2)
  const v = ANH[6][4]
  const s = chinhSang(v, p.sang, p.tuong)
  const chu = p.sang === 0 && p.tuong === 1 ? 'Mỗi ô là một điểm ảnh, số càng lớn càng sáng: 0 là đen, 255 là trắng.' : p.tuong === 0 ? 'Độ tương phản bằng 0: mọi điểm giống hệt nhau, ảnh biến mất.' : `Điểm có số ${v} thành (${v} − 128) × ${k} + 128 ${p.sang < 0 ? '−' : '+'} ${Math.abs(p.sang)} → ${s}. Số luôn nằm trong 0–255.`
  return moKe([{ nhan: p.sang > 0 ? 'Sáng lên' : p.sang < 0 ? 'Tối đi' : p.tuong > 1 ? 'Rõ nét hơn' : p.tuong < 1 ? 'Nhạt đi' : 'Ảnh gốc', chu }])
}
