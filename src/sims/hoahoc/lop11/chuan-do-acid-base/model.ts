// Model: chuẩn độ dung dịch HCl bằng dung dịch NaOH, chất chỉ thị phenolphthalein. Thuần TS, không React/DOM.
// Nguồn: Hóa học 11, Kết nối tri thức, Bài 2 "Cân bằng trong dung dịch nước", thực hành trang 25, câu hỏi trang 26
// (TODO-KIEMTRA: MKiet đối chiếu sách giấy):
//   Lấy 10 mL HCl 0,1 M vào bình tam giác, thêm 1–2 giọt phenolphthalein. Nhỏ từng giọt NaOH (khoảng 0,1 M) từ burette, lắc đều,
//   tới khi xuất hiện màu hồng nhạt bền khoảng 10 giây thì dừng. HCl đã biết nồng độ, NaOH là nồng độ cần tìm.
//   NaOH + HCl → NaCl + H₂O, nên khi phản ứng vừa đủ: V(HCl)·C(HCl) = V(NaOH)·C(NaOH).
//   pH = −lg[H⁺]; tích số ion của nước Kw = [H⁺][OH⁻] = 10⁻¹⁴ ở 25 °C.
// Khoảng đổi màu của phenolphthalein: pH 8,3–10 (chm.bris.ac.uk/motm/phenolphthalein; vài nguồn khác ghi 8,2–9,8. TODO-KIEMTRA theo SGK).
// ĐƠN GIẢN HÓA (ghi cả trong content.md):
// - HCl và NaOH điện li hoàn toàn, thể tích cộng được với nhau, nhiệt độ 25 °C.
// - Độ đậm của màu hồng tăng dần theo pH cho dễ nhìn; phenolphthalein thật nhạt màu lại khi pH trên 13.
// - Mỗi giọt 0,05 mL. Hình "Nhìn thật gần" chỉ vẽ vài ion H⁺ và OH⁻, không vẽ Na⁺, Cl⁻, và không đúng tỉ lệ số hạt.
import { formatNumber } from '../../../../engine/models/ticks.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'

/** Các bước dạy, đúng thứ tự `cacBuoc` trong meta.ts. */
export const BUOC = { nhoGiot: 0, dongKhoa: 1, thuocPH: 2, tinh: 3 }
export const KHOA = { dong: 0, tungGiot: 1, nhanh: 2 }

const KW = 1e-14
/** Thể tích một giọt và dung tích burette (mL). */
export const GIOT = 0.05
export const BURETTE = 25
/** Nhỏ từng giọt: thời gian giữa hai giọt (s). Chảy nhanh: mL mỗi giây. */
const NHIP_GIOT = 1.2
const TOC_DO = 0.6
/** Bước Thước pH: còn cách điểm tương đương ngần này mL thì tự vặn nhỏ khóa để kịp nhìn pH nhảy. */
const GAN = 0.5
const TOC_DO_GAN = 0.12
/** Bước Đóng khóa: bạn khác đã nhỏ sẵn tới khi chỉ còn thiếu ngần này mL. */
const CON_THIEU = 1
/** Vệt hồng do giọt vừa rơi tan hết sau ngần này giây. */
export const TAN_MAU = 1.1
/** SGK: màu hồng nhạt phải bền khoảng 10 giây. */
export const BEN_MAU = 10
/** pH bắt đầu thấy hồng, pH coi là hồng đậm (quá tay). */
export const PH_HONG = { nhat: 8.3, het: 10, dam: 11 }

export interface ChuanDoState {
  t: number
  /** Thể tích NaOH đã nhỏ (mL). */
  V: number
  /** Giọt đang hình thành ở đầu burette, từ 0 (vừa rơi xong giọt trước) đến 1 (chạm dung dịch). */
  giot: number
  /** Vệt hồng của giọt vừa rơi: 1 khi vừa chạm, giảm về 0. */
  vet: number
  /** Đã đợi bao lâu kể từ khi đóng khóa mà dung dịch vẫn hồng (s). */
  doi: number
  pH: number
}

/** pH của dung dịch sau khi thêm V mL NaOH: acid mạnh, base mạnh, có tính cả sự điện li của nước. */
export function tinhPH(p: Params, V: number): number {
  const du = (p.cA * p.vA - p.cB * V) / (p.vA + V) // [H⁺] − [OH⁻], mol/L
  const lon = (Math.abs(du) + Math.sqrt(du * du + 4 * KW)) / 2 // ion nhiều hơn; tính trước để không trừ hai số gần bằng nhau
  return -Math.log10(du >= 0 ? lon : KW / lon)
}

/** Thể tích NaOH vừa đủ để trung hòa hết HCl (mL): điểm tương đương. */
export const vTuongDuong = (p: Params): number => (p.cA * p.vA) / p.cB

/** Độ đậm màu hồng, từ 0 (không màu) đến 1. */
export const doHong = (pH: number): number => Math.min(1, Math.max(0, (pH - PH_HONG.nhat) / (12.2 - PH_HONG.nhat)))

/** Nồng độ NaOH tính từ thể tích đọc được trên burette. */
export const tinhNongDo = (p: Params, V: number): number => (p.cA * p.vA) / V

export function initChuanDo(p: Params): ChuanDoState {
  const V = p.buoc === BUOC.dongKhoa ? Math.max(0, vTuongDuong(p) - CON_THIEU) : 0
  return { t: 0, V, giot: 0, vet: 0, doi: 0, pH: tinhPH(p, V) }
}

const congV = (s: ChuanDoState, dV: number) => {
  s.V = Math.min(BURETTE, Number((s.V + dV).toFixed(6)))
}
export const hetNaOH = (s: ChuanDoState): boolean => s.V >= BURETTE

export function stepChuanDo(s: ChuanDoState, dt: number, p: Params): void {
  s.t += dt
  s.vet = Math.max(0, s.vet - dt / TAN_MAU)
  if (hetNaOH(s)) s.giot = 0
  else if (p.khoa === KHOA.tungGiot) {
    s.giot += dt / NHIP_GIOT
    if (s.giot >= 1 - 1e-9) {
      s.giot = Math.max(0, s.giot - 1) // giữ phần lẻ để nhịp giọt không chậm dần
      s.vet = 1
      congV(s, GIOT)
    }
  } else if (p.khoa === KHOA.nhanh) {
    s.giot = 0
    s.vet = 1
    const vanNho = p.buoc === BUOC.thuocPH && Math.abs(vTuongDuong(p) - s.V) < GAN
    congV(s, (vanNho ? TOC_DO_GAN : TOC_DO) * dt)
  }
  capNhatChuanDo(s, p)
  s.doi = p.khoa === KHOA.dong && doHong(s.pH) > 0 ? s.doi + dt : 0
}

export function capNhatChuanDo(s: ChuanDoState, p: Params): void {
  if (p.khoa !== KHOA.tungGiot) s.giot = 0 // đóng khóa thì giọt đang treo không rơi nữa
  s.pH = tinhPH(p, s.V)
}

export type TrangThai = 'con-acid' | 'vua-het' | 'qua-tay'
export const trangThai = (s: ChuanDoState): TrangThai => (doHong(s.pH) === 0 ? 'con-acid' : s.pH <= PH_HONG.dam ? 'vua-het' : 'qua-tay')

const so = (v: number, digits = 2) => formatNumber(v, digits)

export function loiKe(s: ChuanDoState, p: Params): LoiKe {
  const tt = trangThai(s)
  if (hetNaOH(s) && tt === 'con-acid') return { nhan: 'Hết NaOH', chu: 'Burette hết 25 mL mà acid vẫn còn. Lấy ít HCl hơn hoặc dùng NaOH đặc hơn.' }
  if (p.buoc === BUOC.nhoGiot) {
    if (tt === 'con-acid') return { nhan: 'Còn acid', chu: 'Giọt NaOH hồng lên rồi mất màu ngay: acid trong bình đã phản ứng hết với nó.' }
    return { nhan: 'Hết acid', chu: 'Acid trong bình đã hết nên màu hồng không mất nữa.' }
  }
  if (p.buoc === BUOC.thuocPH) {
    if (s.pH < 3) return { nhan: 'pH nhích dần', chu: 'Đổ khá nhiều NaOH mà pH chỉ nhích từng chút: acid vẫn còn nhiều.' }
    if (s.pH <= PH_HONG.dam) return { nhan: 'pH nhảy vọt', chu: 'Chỉ thêm vài giọt mà pH vọt lên: đây là lúc acid vừa hết.' }
    return { nhan: 'Dư NaOH', chu: 'Dung dịch đã thành base, có màu hồng. pH lại chỉ nhích từng chút.' }
  }
  if (tt === 'con-acid') {
    if (p.khoa === KHOA.dong) return { nhan: 'Khóa đóng', chu: 'Bấm vào khóa để nhỏ giọt. Thấy màu hồng không mất nữa thì đóng ngay!' }
    if (vTuongDuong(p) - s.V > CON_THIEU + GIOT) return { nhan: 'Đang nhỏ', chu: 'Màu hồng mất ngay: acid còn nhiều, cứ nhỏ tiếp.' }
    if (p.khoa === KHOA.nhanh) return { nhan: 'Vặn nhỏ lại', chu: 'Acid sắp hết. Chuyển khóa sang Từng giọt để khỏi quá tay!' }
    return { nhan: 'Đang nhỏ', chu: 'Màu hồng còn mất đi thì acid vẫn còn. Nhìn kĩ, sắp tới rồi!' }
  }
  if (tt === 'qua-tay') return { nhan: 'Quá tay', chu: 'Hồng đậm là đã dư nhiều NaOH. Bấm Đặt lại để thử lần nữa.' }
  if (p.khoa !== KHOA.dong) return { nhan: 'Dừng lại!', chu: 'Màu hồng nhạt không mất nữa. Bấm vào khóa để đóng ngay!' }
  if (s.doi < BEN_MAU) return { nhan: 'Chờ xem', chu: `Đợi 10 giây xem màu hồng có bền không: ${Math.floor(s.doi)} giây.` }
  if (p.buoc === BUOC.tinh)
    return { nhan: 'Điểm cuối', chu: `C(NaOH) = ${so(p.cA, 3)} × ${so(p.vA, 1)} : ${so(s.V)} = ${so(tinhNongDo(p, s.V), 3)} mol/L.` }
  return { nhan: 'Điểm cuối', chu: `Màu hồng nhạt bền: acid vừa hết. Đã dùng ${so(s.V)} mL NaOH.` }
}

/** Chữ ghi trên hình. */
export function nhanTrenHinh(s: ChuanDoState, p: Params) {
  return {
    burette: p.buoc === BUOC.tinh ? 'NaOH (cần tìm)' : `NaOH ${so(p.cB, 3)} mol/L`,
    binh: [`HCl ${so(p.cA, 3)} mol/L`, `${so(p.vA, 1)} mL`],
    /** Số đọc trên burette: bản đầy đủ và bản ngắn cho khung hẹp. */
    daDung: [`Đã dùng ${formatNumber(s.V, 2, true)} mL`, `${formatNumber(s.V, 2, true)} mL`],
    pH: `pH ${formatNumber(s.pH, 1, true)}`,
  }
}

/** Lúc nào thì nhắc bấm vào khóa: đang đóng mà acid còn. */
export const nhacMoKhoa = (s: ChuanDoState, p: Params): boolean => p.khoa === KHOA.dong && trangThai(s) === 'con-acid' && !hetNaOH(s)
export const NHAC_MO_KHOA = '← Bấm để mở'

export const NHAN_PH = { acid: 'acid', trungTinh: 'trung tính', base: 'base' }
export const NHAN_DO_THI = { doiMau: 'Phenolphthalein đổi màu', tuongDuong: 'Điểm tương đương', trucV: 'V NaOH (mL)', trucPH: 'pH' }
export const PHUONG_TRINH = 'H⁺ + OH⁻ → H₂O'

/** Nhìn thật gần: số ion H⁺ còn lại hoặc OH⁻ dư được vẽ, nhiều nhất 8. Càng gần điểm tương đương càng ít. */
export function soHat(s: ChuanDoState, p: Params): { H: number; OH: number } {
  const lech = Number(((vTuongDuong(p) - s.V) / GIOT).toFixed(3)) // còn thiếu bao nhiêu giọt; âm là dư
  return lech > 0 ? { H: Math.min(8, Math.ceil(lech * 0.4)), OH: 0 } : { H: 0, OH: Math.min(8, Math.ceil(Math.abs(lech))) }
}

/** Đi dọc đường pH từ 0 tới V mL, dày điểm hơn ở quanh điểm tương đương vì đường ở đó gần như thẳng đứng. */
export function diDuongPH(p: Params, V: number, ve: (v: number, pH: number) => void): void {
  const vTD = vTuongDuong(p)
  const di = (tu: number, den: number, n: number) => {
    for (let i = 0; i < n; i++) {
      const v = tu + ((den - tu) * i) / n
      if (v <= V) ve(v, tinhPH(p, v))
    }
  }
  const a = Math.max(0, vTD - 0.3)
  di(0, a, 60)
  // Trong khoảng ±0,3 mL, bước chia nhỏ dần về phía điểm tương đương.
  for (let i = -20; i <= 20; i++) {
    const v = vTD + Math.sign(i) * 0.3 * Math.abs(i / 20) ** 3
    if (v >= a && v <= V) ve(v, tinhPH(p, v))
  }
  di(vTD + 0.3, Math.max(vTD + 0.3, BURETTE), 80)
  ve(V, tinhPH(p, V))
}

/** Trục V của đồ thị: tới gấp đôi điểm tương đương, làm tròn lên bội của 5, không quá dung tích burette. */
export const vLonNhat = (p: Params): number => Math.min(BURETTE, Math.max(5, Math.ceil((2 * vTuongDuong(p)) / 5) * 5))
