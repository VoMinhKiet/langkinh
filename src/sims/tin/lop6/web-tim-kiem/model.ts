// Model: các trang web nối nhau bằng liên kết; máy tìm kiếm lọc trang theo từ khóa. Thuần TS, không React/DOM.
// Nguồn: Tin học 6, Kết nối tri thức, Bài 6 "Mạng thông tin toàn cầu" (trang 23–26), Bài 7 "Tìm kiếm thông tin trên Internet" (trang 27–30):
// ví dụ từ khóa "vai trò của tầng ozon". (TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng, MKiet đối chiếu sách giấy.)
// ĐƠN GIẢN HÓA (ghi trong content.md): chỉ có sáu trang bịa để minh họa; máy tìm kiếm thật còn tìm từ gần nghĩa và xếp hạng theo nhiều tiêu chí.
// Địa chỉ web dùng tên miền example.com, tên dành riêng cho ví dụ.
import { moChoi, moKe, type KeVaChoi } from '../../../../engine/models/keVaChoi.ts'
import type { BoThe } from '../../../../engine/models/phanLoai.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'

export const TRANG = [
  { ten: 'Trang chủ', duoi: '', den: [1, 2] },
  { ten: 'Động vật', duoi: '/dong-vat', den: [0, 3] },
  { ten: 'Cây cối', duoi: '/cay-coi', den: [0, 4] },
  { ten: 'Con mèo', duoi: '/meo', den: [0, 1] },
  { ten: 'Cây tre', duoi: '/tre', den: [0, 2] },
]
export const GOC = 'www.example.com'
export const TU_KHOA = ['ozon', 'tầng ozon', '"tầng ozon"', '"vai trò của tầng ozon"']
export const BAI = ['Máy khử mùi bằng ozon', 'Nhà ba tầng dùng máy ozon', 'Tầng ozon nằm ở đâu?', 'Vai trò của tầng ozon', 'Cách nấu canh chua', 'Lỗ thủng tầng ozon']

/** Trang có khớp từ khóa không: trong ngoặc kép thì phải có đúng cả cụm, không có ngoặc thì chỉ cần đủ các từ. */
export function khop(bai: string, khoa: string): boolean {
  const b = bai.toLowerCase()
  const cum = /^"(.*)"$/.exec(khoa)
  if (cum) return b.includes(cum[1].toLowerCase())
  const tu = b.split(/[\s?,.]+/)
  return khoa.toLowerCase().split(' ').every((t) => tu.includes(t))
}

export interface Canh extends LoiKe {
  loai: 'web' | 'tim'
  trang: number
  khoa: number
  /** Số bài đã tra; trước đó là 0. */
  da: number
}
function timKiem(k: number): Canh[] {
  const khoa = TU_KHOA[k]
  const n = BAI.filter((b) => khop(b, khoa)).length
  const nen = { loai: 'tim' as const, trang: 0, khoa: k }
  return [
    { ...nen, da: 0, nhan: 'Gõ từ khóa', chu: `Gõ ${khoa} vào ô tìm kiếm rồi nhấn Enter.${khoa.startsWith('"') ? ' Dấu ngoặc kép bắt máy tìm đúng cả cụm.' : ''}` },
    ...BAI.map((b, i) => ({ ...nen, da: i + 1, nhan: `Trang ${i + 1}`, chu: khop(b, khoa) ? `"${b}": khớp từ khóa, đưa vào kết quả.` : `"${b}": không khớp, bỏ qua.` })),
    { ...nen, da: BAI.length + 1, nhan: `${n} kết quả`, chu: n > 3 ? 'Nhiều kết quả quá, có bài không liên quan. Hãy viết từ khóa cụ thể hơn.' : n > 1 ? 'Đã bớt đi nhiều. Thử từ khóa cụ thể hơn nữa xem sao.' : 'Ra đúng bài cần tìm! Từ khóa cụ thể giúp tìm nhanh và chính xác.' },
  ]
}
export const BO_THE: BoThe = {
  hoi: 'Đây là gì? Chọn chiếc giỏ đúng.',
  gio: ['Trình duyệt', 'Máy tìm kiếm', 'Địa chỉ website'],
  the: [
    { ten: 'Firefox', hinh: 'quaCau', gio: 0, vi: 'phần mềm cài trong máy để mở và xem các trang web.', goi: 'Nó là phần mềm hay một trang web?' },
    { ten: 'www.google.com', hinh: 'timKiem', gio: 1, vi: 'website đặc biệt, giúp tìm thông tin bằng từ khóa.', goi: 'Người ta vào đó để làm gì?' },
    { ten: 'www.example.com', hinh: 'lienKet', gio: 2, vi: 'địa chỉ chung của các trang web trong một website.', goi: 'Nhìn vào cách viết: www và tên miền.' },
    { ten: 'Cốc Cốc', hinh: 'quaCau', gio: 0, vi: 'phần mềm do người Việt làm để truy cập các trang web.', goi: 'Biểu tượng của nó nằm trên màn hình máy tính.' },
    { ten: 'www.bing.com', hinh: 'timKiem', gio: 1, vi: 'gõ từ khóa vào thì nhận được danh sách trang web.', goi: 'Trang này có ô gõ từ khóa.' },
    { ten: 'Chrome', hinh: 'quaCau', gio: 0, vi: 'phần mềm dùng để mở website, không phải là website.', goi: 'Đừng nhầm Chrome với Google Tìm kiếm.' },
  ],
}
export function init(p: Params): KeVaChoi<Canh> {
  if (p.buoc === 2) return moChoi<Canh>(BO_THE, p)
  if (p.buoc === 1) return moKe(timKiem(p.khoa))
  const t = TRANG[p.trang]
  return moKe<Canh>([{ loai: 'web', trang: p.trang, khoa: 0, da: 0, nhan: t.ten, chu: p.trang === 0 ? 'Ô màu xanh ở cuối trang là liên kết. Bấm vào thì sang trang khác.' : `Đã sang trang ${t.ten}. Địa chỉ đổi, nhưng vẫn bắt đầu bằng ${GOC}.` }])
}
