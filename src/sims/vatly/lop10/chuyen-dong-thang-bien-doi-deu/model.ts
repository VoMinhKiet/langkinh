// Model: chuyển động thẳng biến đổi đều. Thuần TS, không React/DOM.
// Nguồn: Vật lí 10, Kết nối tri thức, Bài 9 "Chuyển động thẳng biến đổi đều", trang 40–43 (TODO-KIEMTRA: MKiet đối chiếu sách giấy).
//   v = v₀ + at              (vận tốc tức thời, chọn t₀ = 0)
//   d = v₀t + ½at²           (độ dịch chuyển)
//   v² − v₀² = 2ad           (dùng để kiểm tra trong test)
//   x = x₀ + d               (tọa độ trên trục Ox)
// Đơn giản hóa (ghi cả trong content.md): xe là chất điểm, vị trí tính ở mũi xe; gia tốc không đổi suốt thời gian chạy.
// "Hết giờ" (t = tMax) thì hình dừng lại để quan sát, không có nghĩa là xe dừng. Riêng bước Phanh lại, xe dừng hẳn khi v = 0
// (phanh chỉ làm xe chậm lại, không kéo xe chạy lùi).
import { formatNumber } from '../../../../engine/models/ticks.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'

/** Các bước dạy, đúng thứ tự `cacBuoc` trong meta.ts. */
export const BUOC = { roiTram: 0, phanh: 1, muiTen: 2, soLieu: 3 }
/** Vạch dừng trước đàn vịt ở bước Phanh lại (m). */
export const VACH = 20
/** Dừng cách vạch không quá ngần này thì coi là sát vạch (m). */
const SAT_VACH = 1

export interface XeState {
  t: number
  x: number
  v: number
  /** Độ dịch chuyển (m), có dấu. */
  d: number
  /** Quãng đường đi được (m), luôn không giảm. */
  s: number
}

export const vanToc = (p: Params, t: number): number => p.v0 + p.a * t
export const doDichChuyen = (p: Params, t: number): number => p.v0 * t + 0.5 * p.a * t * t
export const toaDo = (p: Params, t: number): number => p.x0 + doDichChuyen(p, t)

/** Thời điểm (s) vận tốc bằng 0 rồi đổi chiều; null nếu không có (v₀ và a cùng chiều, hoặc một trong hai bằng 0). */
export function thoiDiemDoiChieu(p: Params): number | null {
  return p.v0 * p.a < 0 ? -p.v0 / p.a : null
}

/** Quãng đường: bằng |d| khi chưa đổi chiều; sau khi đổi chiều phải cộng đoạn đi và đoạn quay lại. */
export function quangDuong(p: Params, t: number): number {
  const td = thoiDiemDoiChieu(p)
  if (td === null || t <= td) return Math.abs(doDichChuyen(p, t))
  const den = doDichChuyen(p, td)
  return Math.abs(den) + Math.abs(doDichChuyen(p, t) - den)
}

export type LoaiChuyenDong = 'Đứng yên' | 'Thẳng đều' | 'Nhanh dần đều' | 'Chậm dần đều'

/** Nhanh dần khi v và a cùng dấu (kể cả bắt đầu từ v = 0), chậm dần khi trái dấu. */
export function loaiChuyenDong(v: number, a: number): LoaiChuyenDong {
  if (a === 0) return v === 0 ? 'Đứng yên' : 'Thẳng đều'
  return v * a < -1e-9 ? 'Chậm dần đều' : 'Nhanh dần đều'
}

/** Lúc hình dừng lại: hết giờ, hoặc ở bước Phanh lại thì khi xe đã dừng hẳn. */
export function lucKetThuc(p: Params): number {
  const td = thoiDiemDoiChieu(p)
  return p.buoc === BUOC.phanh && td !== null ? Math.min(td, p.tMax) : p.tMax
}

/** Khoảng tọa độ xe đi qua cho tới lúc kết thúc (gồm cả gốc O và vạch dừng nếu có), để khung hình không phải đổi tỉ lệ khi đang chạy. */
export function phamViToaDo(p: Params): [number, number] {
  const het = lucKetThuc(p)
  const cuoi = toaDo(p, het)
  let min = Math.min(0, p.x0, cuoi)
  let max = Math.max(p.buoc === BUOC.phanh ? VACH : 0, p.x0, cuoi)
  const td = thoiDiemDoiChieu(p)
  if (td !== null && td < het) {
    min = Math.min(min, toaDo(p, td))
    max = Math.max(max, toaDo(p, td))
  }
  return [min, max]
}

/** Tốc độ lớn nhất cho tới lúc kết thúc, để chọn tỉ lệ mũi tên vận tốc. */
export const tocDoLonNhat = (p: Params): number => Math.max(Math.abs(p.v0), Math.abs(vanToc(p, lucKetThuc(p))))

export function initXe(p: Params): XeState {
  return { t: 0, x: p.x0, v: p.v0, d: 0, s: 0 }
}

export function stepXe(s: XeState, dt: number, p: Params): void {
  // Tính thẳng từ công thức theo t (không cộng dồn), nên không có sai số tích lũy.
  s.t = Math.min(s.t + dt, lucKetThuc(p))
  s.v = vanToc(p, s.t)
  s.d = doDichChuyen(p, s.t)
  s.x = p.x0 + s.d
  s.s = quangDuong(p, s.t)
}

export const daXong = (s: XeState, p: Params): boolean => s.t >= lucKetThuc(p)

/** Thời điểm đổi chiều nếu xe đã đổi chiều, chưa thì null. */
export function daDoiChieuLuc(s: XeState, p: Params): number | null {
  const td = thoiDiemDoiChieu(p)
  return td !== null && s.t >= td ? td : null
}

export type KetQuaPhanh = 'dang' | 'khongPhanh' | 'xa' | 'sat' | 'lo'
/** Kết quả phanh so với vạch dừng. Mũi xe vượt vạch lúc nào là lố lúc đó. */
export function ketQuaPhanh(s: XeState, p: Params): KetQuaPhanh {
  if (s.x > VACH + 1e-6) return 'lo'
  if (p.v0 * p.a >= 0) return 'khongPhanh'
  if (!daXong(s, p)) return 'dang'
  return VACH - s.x <= SAT_VACH ? 'sat' : 'xa'
}

/** Các giọt sơn đã nhỏ: tọa độ mũi xe sau mỗi giây. Đếm theo t nên bấm Lùi thì giọt cũng mất đi. */
export function soGiotSon(s: XeState): number {
  return Math.floor(s.t + 1e-6) + 1
}

const so = (v: number) => formatNumber(v)
/** Số âm trong phép tính thì đặt trong ngoặc như SGK. */
const trongNgoac = (v: number) => (v < 0 ? `(${so(v)})` : so(v))

/** Câu lời kể phía trên hình. */
export function loiKe(s: XeState, p: Params): LoiKe {
  const loai = loaiChuyenDong(s.v, p.a)
  if (p.buoc === BUOC.roiTram) {
    if (p.a === 0) return { nhan: 'Đứng yên', chu: 'Gia tốc bằng 0 nên xe vẫn đứng ở trạm. Kéo thanh gia tốc để xe chạy.' }
    if (s.t < 1) return { nhan: 'Xuất phát', chu: 'Mỗi giây xe nhỏ một giọt sơn xuống đường. Nhìn khoảng cách giữa các giọt nhé.' }
    if (daXong(s, p)) return { nhan: 'Nhanh dần', chu: 'Giọt sơn càng lúc càng thưa: giây sau xe đi được xa hơn giây trước.' }
    return { nhan: 'Nhanh dần', chu: `Sau ${Math.floor(s.t)} giây xe chạy ${so(Math.abs(vanToc(p, Math.floor(s.t))))} m/s. Cứ mỗi giây lại nhanh thêm ${so(Math.abs(p.a))} m/s.` }
  }
  if (p.buoc === BUOC.phanh) {
    const kq = ketQuaPhanh(s, p)
    if (kq === 'lo') return { nhan: 'Lố vạch rồi', chu: daXong(s, p) ? `Xe lố vạch ${so(s.x - VACH)} m, đàn vịt phải nhảy tránh. Phanh mạnh hơn nhé.` : 'Xe chưa dừng kịp, đàn vịt phải nhảy tránh. Phanh mạnh hơn nhé.' }
    if (kq === 'khongPhanh') return { nhan: 'Chưa phanh', chu: 'Muốn chậm lại thì gia tốc phải ngược chiều vận tốc. Kéo a sang số trái dấu với v₀.' }
    if (kq === 'dang') return { nhan: 'Đang phanh', chu: `Cứ mỗi giây xe chậm đi ${so(Math.abs(p.a))} m/s. Các giọt sơn gần nhau dần.` }
    if (kq === 'sat') return { nhan: 'Tuyệt vời', chu: 'Xe dừng ngay sát vạch. Đàn vịt qua đường an toàn.' }
    return { nhan: 'Dừng sớm', chu: `Xe dừng an toàn nhưng còn cách vạch ${so(VACH - s.x)} m. Thử phanh nhẹ hơn một chút.` }
  }
  if (p.buoc === BUOC.muiTen) {
    if (loai === 'Đứng yên') return { nhan: loai, chu: 'Không có vận tốc, cũng không có gia tốc. Xe đứng yên.' }
    if (loai === 'Thẳng đều') return { nhan: loai, chu: 'Gia tốc bằng 0 nên mũi tên v giữ nguyên. Các giọt sơn cách đều nhau.' }
    if (loai === 'Chậm dần đều') return { nhan: loai, chu: 'Hai mũi tên ngược chiều nên xe chậm dần. Mũi tên v đang ngắn lại.' }
    return daDoiChieuLuc(s, p) !== null
      ? { nhan: 'Đổi chiều', chu: 'Xe dừng một khoảnh khắc rồi chạy ngược lại. Hai mũi tên đã cùng chiều nên xe nhanh dần.' }
      : { nhan: loai, chu: 'Hai mũi tên cùng chiều nên xe nhanh dần. Mũi tên v đang dài ra.' }
  }
  const k = Math.floor(s.t + 1e-6)
  return { nhan: loai, chu: `Lúc t = ${k} s: v = v₀ + at = ${so(p.v0)} + ${trongNgoac(p.a)} × ${k} = ${so(vanToc(p, k))} m/s.` }
}

/** Chữ trên hình. */
export const nhanTrenHinh = (s: XeState, p: Params) => ({
  v: `v = ${formatNumber(s.v, 1)} m/s`,
  a: `a = ${so(p.a)} m/s²`,
  d: `Diện tích tô màu: d = ${formatNumber(s.d, 1)} m`,
  vach: 'Vạch dừng',
  tram: 'Trạm',
})
/** Xe đi được bao xa trong giây thứ k (từ k − 1 tới k). */
export const chuMoiGiay = (p: Params, k: number): string => `${formatNumber(Math.abs(toaDo(p, k) - toaDo(p, k - 1)), 1)} m`
