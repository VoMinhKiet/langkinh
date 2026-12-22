// Model: cấu trúc phân cấp, tiêu chí trang chiếu dễ đọc, thứ tự hiệu ứng. Thuần TS, không React/DOM.
// Nguồn: Tin học 7, Kết nối tri thức, Bài 11 "Tạo bài trình chiếu" (trang 55–60), Bài 12 "Định dạng đối tượng trên trang chiếu" (trang 61–67), Bài 13 "Hoàn thiện bài trình chiếu" (trang 68–70): dự án "Trường học xanh". (TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng, MKiet đối chiếu sách giấy.)
// Cỡ chữ theo SGK Bài 12: tiêu đề nên từ 40 đến 50, văn bản từ 18 trở lên; chữ tương phản với nền; mỗi trang một ý chính, ít chữ.
// ĐƠN GIẢN HÓA (ghi trong content.md): "tối đa 6 ý" là lời khuyên thường gặp, SGK chỉ nói không dùng quá nhiều chữ.
import { type KeVaChoi, moChoi, moKe } from '../../../../engine/models/keVaChoi.ts'
import type { BoThe } from '../../../../engine/models/phanLoai.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'

export const DONG = ['Trồng cây', 'Chọn cây dễ sống', 'Chia nhau tưới nước', 'Phân loại rác', 'Đặt ba thùng rác']
/** Cấp đúng: 0 là ý lớn, 1 là ý nhỏ. */
export const CAP_DUNG = [0, 1, 1, 0, 1]
export const CAP_TOI_DA = 2
/** Cấp của các dòng 1–4 gói trong một số (cơ số 3); dòng đầu luôn là cấp 0. */
export const docCap = (n: number): number[] => [0, ...[0, 1, 2, 3].map((i) => Math.floor(n / 3 ** i) % 3)]
export const vietCap = (cap: readonly number[]): number => cap.slice(1).reduce((t, v, i) => t + v * 3 ** i, 0)
/** Bấm vào dòng i: tăng một cấp, quá cấp cho phép (hơn dòng trên một cấp) thì về 0. */
export function tangCap(n: number, i: number): number {
  const cap = docCap(n)
  if (i === 0) return n
  const toi = Math.min(CAP_TOI_DA, cap[i - 1] + 1)
  cap[i] = cap[i] >= toi ? 0 : cap[i] + 1
  for (let j = i + 1; j < cap.length; j++) cap[j] = Math.min(cap[j], cap[j - 1] + 1)
  return vietCap(cap)
}
export const TIEU_DE = 'Trường học xanh'
export const Y_NGAN = ['Trồng thêm cây', 'Tiết kiệm điện', 'Tiết kiệm nước', 'Phân loại rác', 'Đi xe đạp', 'Dùng chai riêng', 'Dọn sân trường', 'Làm góc xanh']
export const MAU_CHU: { chu: 'toi' | 'sang' | 'vang' | 'xanh'; nen: 'sang' | 'toi'; ro: boolean }[] = [
  { chu: 'toi', nen: 'sang', ro: true }, { chu: 'vang', nen: 'sang', ro: false }, { chu: 'sang', nen: 'toi', ro: true }, { chu: 'xanh', nen: 'toi', ro: false },
]
export const CO_NHO_NHAT = 18
export const Y_NHIEU_NHAT = 6
export const xetTrang = (co: number, mau: number, y: number): [string, boolean][] => [
  [`Cỡ chữ ${co} (nên từ ${CO_NHO_NHAT})`, co >= CO_NHO_NHAT],
  ['Màu chữ nổi trên nền', MAU_CHU[mau].ro],
  [`${y} ý trên một trang (nên ít)`, y <= Y_NHIEU_NHAT],
]
export interface Canh extends LoiKe {
  loai: 'cap' | 'doc' | 'hieu-ung'
  cap: number[]
  co: number
  mau: number
  y: number
  /** Số lần đã nháy chuột ở bước hiệu ứng. */
  nhay: number
}
const nen = { cap: [], co: 24, mau: 0, y: 3, nhay: 0 }
function capDong(n: number): Canh {
  const cap = docCap(n)
  const dung = cap.filter((c, i) => c === CAP_DUNG[i]).length
  const xong = dung === cap.length
  return { ...nen, loai: 'cap', cap, nhan: xong ? 'Rõ ràng' : `Đúng ${dung}/5`, chu: xong ? 'Hai ý lớn, mỗi ý có ý nhỏ thụt vào trong. Nhìn qua là hiểu bố cục.' : 'Dòng nào giải thích cho dòng trên thì đẩy vào trong. Bấm vào dòng đó.' }
}
function deDoc(co: number, mau: number, y: number): Canh {
  const loi = xetTrang(co, mau, y).filter(([, d]) => !d).length
  return { ...nen, loai: 'doc', co, mau, y, nhan: loi ? `Còn ${loi} lỗi` : 'Dễ đọc', chu: loi === 0 ? 'Chữ to, màu nổi, ít ý. Bạn ngồi cuối lớp cũng đọc được.' : co < CO_NHO_NHAT ? 'Chữ nhỏ quá, bạn ngồi cuối lớp phải nheo mắt. Tăng cỡ chữ lên.' : !MAU_CHU[mau].ro ? 'Chữ chìm vào nền. Chọn chữ và nền một tối một sáng.' : 'Nhiều ý quá, người xem không biết nhìn đâu. Bớt ý hoặc tách sang trang khác.' }
}
const HIEU_UNG: [string, string][] = [
  ['Trang mới', 'Hiệu ứng chuyển trang: trang sau trượt vào thay trang trước. Lúc này chỉ có tiêu đề.'],
  ['Nháy lần 1', 'Hiệu ứng cho đối tượng: ý đầu tiên xuất hiện. Người nói trình bày ý này.'],
  ['Nháy lần 2', 'Nói xong ý đầu mới cho ý thứ hai hiện ra. Người xem không đọc trước.'],
  ['Nháy lần 3', 'Hình ảnh xuất hiện sau cùng để minh họa.'],
  ['Nháy lần 4', 'Hết đối tượng, nháy tiếp thì chuyển sang trang kế. Dùng ít hiệu ứng thôi nhé!'],
]
export const CHU = { ket: 'Cảm ơn các bạn!', banTrinhBay: 'Cuối lớp' }
export const BO_THE: BoThe = {
  hoi: 'Khi làm bài trình chiếu, việc này nên hay không nên?',
  gio: ['Nên', 'Không nên'],
  the: [
    { ten: 'Mỗi trang tập trung vào một ý chính', hinh: 'chieu', gio: 0, vi: 'người xem dễ theo dõi và dễ nhớ.', goi: 'Nhiều ý cùng lúc thì có dễ nhớ không?' },
    { ten: 'Chép nguyên đoạn văn 200 chữ lên trang', hinh: 'vanBan', gio: 1, vi: 'chữ sẽ rất nhỏ, người xem mải đọc mà không nghe.', goi: '200 chữ thì cỡ chữ phải bé cỡ nào?' },
    { ten: 'Chọn ảnh đúng với nội dung, rõ nét', hinh: 'anh', gio: 0, vi: 'ảnh minh họa giúp trang trực quan, ấn tượng.', goi: 'Ảnh hợp nội dung thì giúp ích gì?' },
    { ten: 'Kéo ảnh lệch cho kín trang, hình bị méo', hinh: 'nguoi', gio: 1, vi: 'nên giữ đúng tỉ lệ của ảnh.', goi: 'Khuôn mặt bị kéo dẹt trông có đẹp không?' },
    { ten: 'Mỗi trang một kiểu chữ, một bộ màu', hinh: 'thietKe', gio: 1, vi: 'cả bài nên thống nhất phông chữ và màu sắc.', goi: 'Trông có giống cùng một bài không?' },
    { ten: 'Trang đầu là trang tiêu đề', hinh: 'bao', gio: 0, vi: 'người xem biết ngay chủ đề và ai trình bày.', goi: 'Người xem cần biết điều gì trước tiên?' },
  ],
}
export function init(p: Params): KeVaChoi<Canh> {
  if (p.buoc === 2) return moChoi<Canh>(BO_THE, p)
  if (p.buoc === 3) return moKe(HIEU_UNG.map(([nhan, chu], nhay): Canh => ({ ...nen, loai: 'hieu-ung', nhay, nhan, chu })))
  return moKe([p.buoc === 0 ? capDong(p.cap) : deDoc(p.co, p.mau, p.y)])
}
