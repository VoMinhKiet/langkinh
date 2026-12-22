// Model: định dạng đoạn, trang, bảng; tìm kiếm và thay thế chạy từng chỗ. Thuần TS, không React/DOM.
// Nguồn: Tin học 6, Kết nối tri thức, Bài 11 "Định dạng văn bản" (trang 48–52), Bài 12 "Trình bày thông tin ở dạng bảng" (trang 53–57), Bài 13 "Thực hành: Tìm kiếm và thay thế" (trang 58–60), Bài 14 (hoàn thiện sổ lưu niệm). (TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng, MKiet đối chiếu sách giấy.)
// ĐƠN GIẢN HÓA (ghi trong content.md): chữ trên hình to hơn chữ thật trên giấy A4; phần mềm thật còn nhiều lựa chọn khác.
import { formatDecimal } from '../../../../engine/models/decimal.ts'
import { type KichBan, loiKeCanh, moKichBan, NHIP_KE } from '../../../../engine/models/kichBan.ts'
import { tienThoiGian } from '../../../../engine/models/tungDong.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'
import { thayTai, timTrong, type CanLe, type DoanVan } from '../../../../engine/models/vanBan.ts'

/** Khổ A4 (cm). */
export const A4 = { rong: 21, cao: 29.7 }
export const CAN: CanLe[] = ['trai', 'giua', 'phai', 'deu']
export const DOAN_1 = 'Lớp 6A của mình có ba mươi lăm bạn. Mỗi bạn một tính, nhưng ai cũng quý nhau. Cuốn sổ nhỏ này giữ lại những ngày vui đầu tiên ở trường mới.'
export const TIEU_DE = 'Lời mở đầu'
export const BANG = {
  dau: ['Họ tên', 'Môn thích', 'Sách đọc', 'Sinh nhật'],
  hang: [['An', 'Toán', '4', '12/3'], ['Bình', 'Tin', '7', '5/9'], ['Chi', 'Vẽ', '3', '20/1'], ['Dũng', 'Văn', '9', '8/8'], ['Em', 'Nhạc', '5', '30/4']],
}
export const VAN = 'Sáng Tết, bà dắt con mèo ra vườn. Tết này con mèo béo lắm. Mỗi dịp Tết đến, bà lại kể chuyện con mèo hồi còn bé.'
export const CAP = [
  { tim: 'Tết', thay: 'tết' },
  { tim: 'con mèo', thay: 'chú mèo' },
  { tim: 'bà', thay: 'bà ngoại' },
]
export interface Canh extends LoiKe {
  /** Bài viết ở bước tìm và thay, chỗ tô: vàng là đang xét, xanh là đã thay. */
  van?: DoanVan
}
/** Vùng viết được (cm) sau khi trừ lề. */
export function vungViet(p: Params): { rong: number; cao: number; trangRong: number; trangCao: number } {
  const [w, h] = p.huong ? [A4.cao, A4.rong] : [A4.rong, A4.cao]
  return { trangRong: w, trangCao: h, rong: w - 2 * p.le, cao: h - 2 * p.leTren }
}
function timThay(p: Params): Canh[] {
  const { tim, thay } = CAP[p.tu]
  const cho = timTrong(VAN, tim)
  const goc = (to: DoanVan['to'], chu = VAN): DoanVan => ({ chu, to, gian: 1.35 })
  const vang = (v: number) => [v, v + tim.length, 'yellow'] as const
  const dau: Canh = { nhan: 'Gõ từ cần tìm', chu: p.cach ? `Tìm "${tim}", thay bằng "${thay}".` : `Tìm "${tim}" rồi nhấn Enter.`, van: goc([]) }
  if (p.cach === 0) return [dau, ...cho.map((v, i): Canh => ({ nhan: `Chỗ ${i + 1}/${cho.length}`, chu: `Máy dò từ đầu bài, gặp "${VAN.slice(v, v + tim.length)}" thì dừng lại và tô vàng.`, van: goc(cho.slice(0, i + 1).map(vang)) })), { nhan: 'Tìm xong', chu: `Có ${cho.length} chỗ khớp. Tìm kiếm không làm đổi bài viết.`, van: goc(cho.map(vang)) }]
  /** Bài sau khi đã thay k chỗ đầu, và vị trí tô xanh của chúng. */
  const sau = (k: number) => {
    const lech = thay.length - tim.length
    return { chu: thayTai(VAN, tim, thay, cho.slice(0, k)), xanh: cho.slice(0, k).map((v, i) => [v + i * lech, v + i * lech + thay.length, 'green'] as const), ke: k < cho.length ? cho[k] + k * lech : -1 }
  }
  const het = sau(cho.length)
  if (p.cach === 2) return [dau, { nhan: 'Thay tất cả', chu: `Bấm một lần, cả ${cho.length} chỗ đổi cùng lúc. Nhanh, nhưng nhớ đọc lại cả bài.`, van: goc(het.xanh, het.chu) }]
  return [
    dau,
    ...cho.flatMap((_, i): Canh[] => {
      const [a, b] = [sau(i), sau(i + 1)]
      return [
        { nhan: `Tìm chỗ ${i + 1}`, chu: `Bấm Tìm tiếp: máy dừng ở chỗ khớp thứ ${i + 1}. Bạn xem có đúng chỗ cần đổi không.`, van: goc([...a.xanh, vang(a.ke)], a.chu) },
        { nhan: 'Thay', chu: `Bấm Thay thế: "${VAN.slice(cho[i], cho[i] + tim.length)}" thành "${thay}".`, van: goc(b.xanh, b.chu) },
      ]
    }),
    { nhan: 'Thay xong', chu: `Đã thay ${cho.length} chỗ. Thay từng chỗ thì chậm hơn nhưng bạn kiểm soát được.`, van: goc(het.xanh, het.chu) },
  ]
}
const LOI_CAN = [
  'Mép trái thẳng hàng, mép phải so le. Đây là kiểu thường gặp nhất.',
  'Mỗi dòng nằm giữa trang. Hợp với tiêu đề, bài thơ, lời chúc.',
  'Mép phải thẳng hàng. Hợp với ngày tháng, tên người viết ở cuối bài.',
  'Hai mép đều thẳng nhờ máy giãn khoảng trắng giữa các từ. Sách báo hay dùng.',
]
const MOT = ['Một cột', 'Hai cột', 'Ba cột', 'Bốn cột']
export function init(p: Params): KichBan<Canh> {
  if (p.buoc === 0) return moKichBan<Canh>([{ nhan: ['Lề trái', 'Căn giữa', 'Lề phải', 'Hai lề'][p.can], chu: LOI_CAN[p.can] }])
  if (p.buoc === 1) {
    const v = vungViet(p)
    const s = (x: number) => formatDecimal(x, 1)
    return moKichBan<Canh>([{ nhan: p.huong ? 'Nằm ngang' : 'Trang đứng', chu: `Giấy A4 ${s(v.trangRong)} × ${s(v.trangCao)} cm, trừ lề còn vùng viết ${s(v.rong)} × ${s(v.cao)} cm.` }])
  }
  if (p.buoc === 2) return moKichBan<Canh>([{ nhan: `Bảng ${p.hang + 1}×${p.cot}`, chu: `${MOT[p.cot - 1]}, một hàng tên cột và ${p.hang} hàng dữ liệu. Mỗi hàng nói về một bạn.` }])
  return moKichBan(timThay(p))
}
export const step = (s: KichBan<Canh>, dt: number): void => tienThoiGian(s, dt, NHIP_KE)
export const loiKe = (s: KichBan<Canh>): LoiKe => loiKeCanh(s)
export const CHU = { tren: 'Lề trên', trai: 'Lề trái', phai: 'Lề phải', duoi: 'Lề dưới' }
