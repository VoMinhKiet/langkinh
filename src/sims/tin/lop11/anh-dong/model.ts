// Model: kích thước ảnh in, vùng chọn, cọ nhân bản và ảnh động ghép từ các lớp. Thuần TS, không React/DOM.
// Nguồn: Tin học 11 (Tin học ứng dụng), Kết nối tri thức, Bài 25 "Phần mềm chỉnh sửa ảnh" (trang 116–121), Bài 26 "Công cụ tinh chỉnh màu sắc và công cụ chọn" (122–127), Bài 27 "Công cụ vẽ và một số ứng dụng" (128–132), Bài 28 "Tạo ảnh động" (133–136), Bài 29–31 làm phim (137–154). (TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng, MKiet đối chiếu sách giấy.)
// Kích thước in (inch) = số điểm ảnh : độ phân giải (dpi). 1 inch = 2,54 cm. Tỉ lệ ảnh giữ 3 : 2.
// ĐƠN GIẢN HÓA (ghi trong content.md): ảnh vẽ bằng hình đơn giản; ảnh động có các khung hiện đều nhau.
import { formatDecimal } from '../../../../engine/models/decimal.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'

export const BUOC = { in: 0, chon: 1, nhan: 2, dong: 3 }
export interface TrangThai { t: number }
export const init = (): TrangThai => ({ t: 0 })
export const step = (s: TrangThai, dt: number): void => { s.t += dt }
export const inch = (px: number, dpi: number): number => px / dpi
export const khoIn = (px: number, dpi: number): { w: number; h: number; cmW: number; cmH: number } => {
  const [w, h] = [inch(px, dpi), inch((px * 2) / 3, dpi)]
  return { w, h, cmW: w * 2.54, cmH: h * 2.54 }
}
/** Tờ A4 đặt ngang, cm. */
export const A4 = { w: 29.7, h: 21 }
export const vuaA4 = (px: number, dpi: number): boolean => { const k = khoIn(px, dpi); return k.cmW <= A4.w && k.cmH <= A4.h }
/** Khung đang hiện của ảnh động lúc t giây. */
export const khungDang = (t: number, so: number, ms: number): number => Math.floor((t * 1000) / ms + 1e-6) % so
export const vong = (so: number, ms: number): number => (so * ms) / 1000
export const CHU = { a4: 'Giấy A4', in: 'Ảnh in ra', chim: 'Chỗ cần xóa', mau: 'Mẫu', lop: (i: number) => `Lớp ${i + 1}`, cm: (v: number) => `${formatDecimal(v, 1)} cm`, phim: 'Ảnh động' }
export const MAU_TEN = ['đỏ', 'xanh lá', 'vàng']
export const NGUON = ['bầu trời', 'bãi cỏ', 'đám mây']
export function loiKe(s: TrangThai, p: Params): LoiKe {
  if (p.buoc === BUOC.in) {
    const k = khoIn(p.px, p.dpi)
    return { nhan: `${formatDecimal(k.w, 1)} × ${formatDecimal(k.h, 1)} inch`.slice(0, 40).length > 13 ? `${formatDecimal(k.w, 0)} inch` : `${formatDecimal(k.w, 1)} inch`, chu: `${p.px} : ${p.dpi} = ${formatDecimal(k.w, 1)} inch, tức ${formatDecimal(k.cmW, 1)} cm. ${p.dpi < 150 ? 'Điểm in to, nhìn gần thấy rỗ.' : vuaA4(p.px, p.dpi) ? 'Vừa tờ A4.' : 'Lớn hơn tờ A4.'}` }
  }
  if (p.buoc === BUOC.chon) return p.mau === 0 ? { nhan: 'Ảnh gốc', chu: 'Quả táo đỏ trên khăn trải bàn đỏ. Chọn màu khác để xem lệnh đổi màu.' } : [{ nhan: 'Đổi hết', chu: `Không chọn vùng nào thì cả ảnh cùng thành màu ${MAU_TEN[p.mau]}.` }, { nhan: 'Dính góc', chu: 'Vùng chữ nhật bao trọn quả táo nhưng dính cả phần khăn ở bốn góc.' }, { nhan: 'Vừa khít', chu: `Vùng chọn tròn ôm sát quả táo: chỉ quả táo thành màu ${MAU_TEN[p.mau]}.` }][p.chon]
  if (p.buoc === BUOC.nhan) return p.x === 3 ? { nhan: 'Con chim', chu: 'Muốn xóa con chim giữa trời. Hãy chọn nơi lấy mẫu để chép đè lên.' } : p.x === 0 ? { nhan: 'Khéo lắm', chu: 'Chép bầu trời ở ngay bên cạnh đè lên con chim, không còn dấu vết.' } : { nhan: 'Lộ rồi', chu: `Lấy mẫu ở ${NGUON[p.x]} thì chỗ vá khác hẳn xung quanh.` }
  const i = khungDang(s.t, p.so, p.ms)
  return { nhan: `Khung ${i + 1}/${p.so}`, chu: `Mỗi khung hiện ${p.ms} ms, hết một vòng là ${formatDecimal(vong(p.so, p.ms), 1)} giây rồi lặp lại. ${p.ms <= 200 ? 'Trông khá mượt.' : 'Còn thấy giật từng nấc.'}` }
}
