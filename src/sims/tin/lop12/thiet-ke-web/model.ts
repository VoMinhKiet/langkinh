// Model: các phần của một trang web, cây trang con và đường đi, biểu mẫu và thống kê câu trả lời. Thuần TS, không React/DOM.
// Nguồn: Tin học 12, Kết nối tri thức, phần Tin học ứng dụng: Bài 23 "Chuẩn bị xây dựng trang web", 24 "Xây dựng phần đầu trang web", 25 "Xây dựng phần thân và chân trang web", 26 "Liên kết và thanh điều hướng", 27 "Biểu mẫu trên trang web", 28 "Thực hành tổng hợp". (TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng, MKiet đối chiếu sách giấy.)
// ĐƠN GIẢN HÓA (ghi trong content.md): trang minh họa vẽ trong khung hình, không phải Google Sites thật; 19 câu trả lời có sẵn là số đặt ra để tính cho gọn.
import { formatDecimal } from '../../../../engine/models/decimal.ts'
import { type KeVaChoi, moChoi, moKe, type PhuKe } from '../../../../engine/models/keVaChoi.ts'
import type { BoThe } from '../../../../engine/models/phanLoai.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'
import { NHIP_KE } from '../../../../engine/models/kichBan.ts'
export type HinhWeb = 'sach' | 'cayXanh' | 'meo' | 'anh' | 'lich' | 'phim' | 'banDo'

export const BUOC = { lap: 0, cay: 1, mau: 2, choi: 3 }
export const DE: readonly { ten: string; diaChi: string; hinh: HinhWeb; muc: readonly string[]; bai: readonly string[]; khoi: readonly { ten: string; hinh: HinhWeb }[]; hoi: string; y: readonly string[]; san: readonly number[] }[] = [
  { ten: 'CLB Đọc sách', diaChi: 'docsach.vidu', hinh: 'sach', muc: ['Giới thiệu', 'Sách hay', 'Sự kiện'], bai: ['Dế Mèn', 'Đất rừng', 'Đổi sách', 'Ngày hội'], khoi: [{ ten: 'Sách mới', hinh: 'sach' }, { ten: 'Ảnh', hinh: 'anh' }, { ten: 'Lịch họp', hinh: 'lich' }], hoi: 'Bạn thích đọc loại nào nhất?', y: ['Truyện tranh', 'Khoa học', 'Lịch sử'], san: [8, 6, 5] },
  { ten: 'Vườn rau của trường', diaChi: 'vuonrau.vidu', hinh: 'cayXanh', muc: ['Giới thiệu', 'Rau lá', 'Củ quả'], bai: ['Rau cải', 'Rau muống', 'Cà rốt', 'Cà chua'], khoi: [{ ten: 'Cây mới', hinh: 'cayXanh' }, { ten: 'Video', hinh: 'phim' }, { ten: 'Bản đồ', hinh: 'banDo' }], hoi: 'Bạn muốn trồng gì nhất?', y: ['Rau cải', 'Cà rốt', 'Cà chua'], san: [7, 9, 3] },
  { ten: 'Cứu hộ mèo', diaChi: 'cuuhomeo.vidu', hinh: 'meo', muc: ['Giới thiệu', 'Nhận nuôi', 'Chăm sóc'], bai: ['Mèo Mun', 'Mèo Mướp', 'Ăn uống', 'Tiêm phòng'], khoi: [{ ten: 'Cần nhà', hinh: 'meo' }, { ten: 'Ảnh', hinh: 'anh' }, { ten: 'Lịch tiêm', hinh: 'lich' }], hoi: 'Bạn muốn giúp mèo thế nào?', y: ['Nhận nuôi', 'Góp thức ăn', 'Đến chơi'], san: [4, 10, 5] },
]
export const CHU = { chuTrang: 'Trang chủ', lienHe: '© Lớp 12A · Liên hệ', gui: 'Gửi', bieuMau: 'Biểu mẫu', ketQua: 'Kết quả', dau: 'Đầu trang', dh: 'Điều hướng', than: 'Thân trang', chan: 'Chân trang' }
export interface Canh extends LoiKe {
  loai: 'lap' | 'cay' | 'mau'
  de: number
  /** Lắp trang: đã có mấy phần (1 tên thẻ, 2 đầu trang, 3 điều hướng, 4 thân, 5 chân); phần đang nói. */
  phan?: number
  noi?: number
  /** Cây trang: trang đang đứng và các trang đã qua. */
  o?: number
  qua?: readonly number[]
  dich?: number
  /** Biểu mẫu: 0 mới có câu hỏi, 1 có các ý, 2 đã nhúng, 3 đang chọn, 4 biểu đồ. */
  gd?: number
  chon?: number
  dem?: readonly number[]
  phu?: PhuKe
}
function keLap(p: Params): Canh[] {
  const D = DE[p.de]
  const c = { loai: 'lap' as const, de: p.de }
  const phu = (dang: number): PhuKe => ({ buoc: { buoc: ['Tên trang và favicon trên thẻ', 'Đầu trang: hình nền, logo, tên trang', 'Thanh điều hướng', 'Thân trang: các khối nội dung', 'Chân trang: bản quyền, liên hệ'], dang } })
  const cb = (dang: number): PhuKe => ({ buoc: { buoc: ['Định hình ý tưởng: làm cho ai, nói gì', 'Thiết kế: vẽ phác các trang ra giấy', 'Chuẩn bị phần mềm và tư liệu'], dang } })
  return [
    { ...c, phan: 0, nhan: 'Chuẩn bị', chu: 'Đừng vội mở máy. Nghĩ ý tưởng, vẽ phác, gom ảnh và bài viết trước đã.', phu: cb(1) },
    { ...c, phan: 1, noi: 1, nhan: 'Tên trang', chu: `Thẻ của trình duyệt hiện tên trang và một hình nhỏ gọi là favicon.`, phu: phu(1) },
    { ...c, phan: 2, noi: 2, nhan: CHU.dau, chu: `Giống bìa sách: có hình nền, logo và tên "${D.ten}".`, phu: phu(2) },
    { ...c, phan: 3, noi: 3, nhan: CHU.dh, chu: 'Thanh điều hướng giống mục lục: bấm vào mục nào thì tới trang đó.', phu: phu(3) },
    { ...c, phan: 4, noi: 4, nhan: CHU.than, chu: 'Nội dung chính, chia thành các khối chữ nhật. Mỗi khối một ý, có tiêu đề riêng.', phu: phu(4) },
    { ...c, phan: 5, noi: 5, nhan: CHU.chan, chu: 'Thông tin ngắn: ai làm trang này, bản quyền, cách liên hệ.', phu: phu(5) },
  ]
}
/** Cây trang: 0 là trang chủ, 1–3 là các mục, 4–7 là bài viết. */
export const CHA = [-1, 0, 0, 0, 2, 2, 3, 3]
export const tenMuc = (de: number, k: number): string => (k === 0 ? CHU.chuTrang : k < 4 ? DE[de].muc[k - 1] : DE[de].bai[k - 4])
/** Đường đi từ trang chủ tới trang k. */
export const duongToi = (k: number): number[] => (k < 0 ? [] : [...duongToi(CHA[k]), k])
function keCay(p: Params): Canh[] {
  const d = duongToi(p.dich)
  const c = { loai: 'cay' as const, de: p.de, dich: p.dich }
  const ten = (k: number) => tenMuc(p.de, k)
  const phu = (n: number): PhuKe => ({ bang: { dau: ['Lần bấm', 'Đang ở trang'], hang: d.map((k, i) => [String(i), i <= n ? ten(k) : '...']), dang: n } })
  return [
    { ...c, o: 0, qua: [0], nhan: 'Trang chủ', chu: `Các trang nối với nhau thành cây, gốc là trang chủ. Cần tới trang "${ten(p.dich)}".`, phu: phu(0) },
    ...d.slice(1).map((k, i): Canh => ({ ...c, o: k, qua: d.slice(0, i + 2), nhan: `Bấm lần ${i + 1}`, chu: i === 0 ? `Trên thanh điều hướng, bấm "${ten(k)}".` : `Trong trang này có liên kết tới bài "${ten(k)}". Bấm vào đó.`, phu: phu(i + 1) })),
    { ...c, o: p.dich, qua: d, nhan: 'Tới nơi', chu: `Mất ${d.length - 1} lần bấm. Bài dài để ở trang con thì trang chủ gọn, khách dễ tìm.`, phu: phu(d.length - 1) },
  ]
}
/** Số người chọn từng ý, tính cả người dùng. */
export const demPhieu = (de: number, tl: number): number[] => DE[de].san.map((n, i) => n + (i === tl ? 1 : 0))
export const phanTram = (dem: readonly number[], i: number): number => (dem[i] * 100) / dem.reduce((a, b) => a + b, 0)
function keMau(p: Params): Canh[] {
  const D = DE[p.de]
  const c = { loai: 'mau' as const, de: p.de }
  const dem = demPhieu(p.de, p.tl)
  const phu = (n: 0 | 1 | 2): PhuKe => {
    const so = n === 2 ? dem : D.san
    return { bang: { dau: ['Lựa chọn', 'Số người', 'Tỉ lệ'], hang: D.y.map((y, i) => [y, n ? String(so[i]) : '...', n === 2 ? `${formatDecimal(phanTram(so, i), 0)}%` : '...']), dang: n === 2 ? p.tl : -1 } }
  }
  const max = Math.max(...dem)
  const dau = D.y.filter((_, i) => dem[i] === max)
  return [
    { ...c, gd: 0, nhan: 'Câu hỏi', chu: 'Muốn biết khách nghĩ gì thì tạo biểu mẫu, ví dụ bằng Google Forms.', phu: phu(0) },
    { ...c, gd: 1, nhan: 'Các ý', chu: 'Câu hỏi trắc nghiệm có sẵn vài ý, khách chỉ việc bấm. Nhờ vậy dễ đếm.', phu: phu(0) },
    { ...c, gd: 2, nhan: 'Nhúng', chu: 'Nhúng biểu mẫu vào trang web: khách trả lời ngay trên trang. Đã có 19 người trả lời.', phu: phu(1) },
    { ...c, gd: 3, chon: p.tl, nhan: 'Trả lời', chu: `Bạn chọn "${D.y[p.tl]}" rồi bấm Gửi. Muốn đổi thì bấm vào ý khác.`, phu: phu(1) },
    { ...c, gd: 4, chon: p.tl, dem, nhan: 'Thống kê', chu: `Máy tự đếm 20 câu trả lời và vẽ biểu đồ. Nhiều nhất: ${dau.join(' và ')}.`, phu: phu(2) },
  ]
}
export const BO_PHAN: BoThe = {
  hoi: 'Nên đặt ở phần nào của trang web?',
  gio: ['Đầu trang', 'Thân trang', 'Chân trang'],
  the: [
    { ten: 'Logo và tên câu lạc bộ', hinh: 'thietKe', gio: 0, vi: 'khách vào là biết ngay đang ở trang nào.', goi: 'Thứ gì giống bìa của một cuốn sách?' },
    { ten: 'Bài viết về ngày hội sách', hinh: 'vanBan', gio: 1, vi: 'đó là nội dung chính của trang.', goi: 'Khách vào trang để đọc gì?' },
    { ten: 'Dòng bản quyền', hinh: 'banQuyen', gio: 2, vi: 'thông tin ngắn về chủ trang, đặt ở cuối.', goi: 'Có phải thứ khách cần xem đầu tiên không?' },
    { ten: 'Bảng chọn tới các trang con', hinh: 'lienKet', gio: 0, vi: 'thanh điều hướng ở trên cùng để lúc nào cũng dễ thấy.', goi: 'Khách cần nó ngay khi mở trang.' },
    { ten: 'Ảnh hoạt động có chú thích', hinh: 'anh', gio: 1, vi: 'mỗi khối ở thân trang trình bày một nội dung.', goi: 'Ảnh này là nội dung hay là thông tin chủ trang?' },
    { ten: 'Địa chỉ email liên hệ', hinh: 'email', gio: 2, vi: 'khách quen tìm cách liên hệ ở cuối trang.', goi: 'Thường kéo xuống đâu để tìm cách liên hệ?' },
  ],
}
export function init(p: Params): KeVaChoi<Canh> {
  if (p.buoc === BUOC.choi) return moChoi<Canh>(BO_PHAN, p)
  return moKe<Canh>([keLap, keCay, keMau][p.buoc](p))
}
/** Bấm một ý thì tới luôn cảnh trả lời; đang xem biểu đồ thì biểu đồ đổi tại chỗ. */
export function capNhat(s: KeVaChoi<Canh>, p: Params): void {
  if (s.the || p.buoc !== BUOC.mau) return
  s.canh = init(p).canh
  s.i = Math.max(s.i, 3)
  s.t = Math.max(s.t, s.i * NHIP_KE)
}
export const bamTrang = (p: Params, k: string): Params | null => (p.buoc === BUOC.cay && /^t[1-7]$/.test(k) ? { ...p, dich: Number(k[1]) } : null)
