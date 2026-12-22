// Model: số hóa âm thanh (lấy mẫu, chia mức), dung lượng âm thanh, hệ màu RGB, độ sâu màu của ảnh. Thuần TS, không React/DOM.
// Nguồn: Tin học 10, Kết nối tri thức, Bài 6 "Dữ liệu âm thanh và hình ảnh" (trang 29–34). (TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng, MKiet đối chiếu sách giấy.)
// Sóng trong bài là tổng của hai sóng sin do bài tự đặt. Công thức đổi màu ra xám: 0,299R + 0,587G + 0,114B (chuẩn ITU-R BT.601).
// ĐƠN GIẢN HÓA (ghi trong content.md): dung lượng tính cho âm thanh chưa nén, bỏ qua phần đầu tệp.
import { formatDecimal } from '../../../../engine/models/decimal.ts'
import { type KeVaChoi, moKe } from '../../../../engine/models/keVaChoi.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'

/** Sóng âm liên tục, t từ 0 tới 1, giá trị từ −1 tới 1. */
export const song = (t: number): number => (Math.sin(2 * Math.PI * 1.5 * t + 0.4) + 0.45 * Math.sin(2 * Math.PI * 4 * t)) / 1.45
export interface Mau {
  t: number
  /** Mức nguyên từ 0 tới 2^bit − 1. */
  muc: number
}
export function layMau(n: number, bit: number): Mau[] {
  const max = 2 ** bit - 1
  return Array.from({ length: n }, (_, i) => ({ t: i / n, muc: Math.round(((song(i / n) + 1) / 2) * max) }))
}
export const giaTri = (muc: number, bit: number): number => (muc / (2 ** bit - 1)) * 2 - 1
export const TAN_SO = [8000, 22050, 44100]
export const BIT_MAU = 16
export const tocDoBit = (tan: number, kenh: number): number => TAN_SO[tan] * BIT_MAU * (kenh + 1)
export const MB = 1024 * 1024
export const dungLuong = (tan: number, kenh: number, giay: number): number => (tocDoBit(tan, kenh) * giay) / 8 / MB
type Rgb = readonly [number, number, number]
export const xam = ([r, g, b]: Rgb): number => Math.round(0.299 * r + 0.587 * g + 0.114 * b)
export const DO_SAU = [1, 8, 24]
export function doMau(m: Rgb, d: number): Rgb {
  if (d === 2) return m
  const x = xam(m)
  const v = d === 1 ? x : x >= 128 ? 255 : 0
  return [v, v, v]
}
/** Ảnh hoàng hôn 24 × 14 điểm, tính từng điểm. */
export const RONG_ANH = 24
export const CAO_ANH = 14
export function diemAnh(i: number, j: number): Rgb {
  const mt = Math.hypot(j - 15.5, i - 6.5)
  if (mt < 3.2) return [255, 225, 90]
  if (i >= 9) {
    if ((i === 11 && j >= 3 && j <= 8) || (i === 10 && j >= 4 && j <= 7) || (i < 10 && i > 5 && j === 5)) return [110, 40, 30]
    return Math.abs(j - 15.5) < 3 && i % 2 === 1 ? [250, 190, 80] : [30, 80 + (13 - i) * 8, 150]
  }
  if (i >= 5 && i < 9 && j >= 6 && j <= 6 + (i - 5)) return [245, 245, 245]
  return [250 - i * 4, 90 + i * 14, 110 - i * 6]
}
export type Canh = LoiKe
/** Ảnh thật để tính dung lượng. */
export const ANH_THAT = [1920, 1080] as const
export const mbAnh = (d: number): number => (ANH_THAT[0] * ANH_THAT[1] * DO_SAU[d]) / 8 / MB
export const CHU = { that: 'sóng thật', so: 'bản số', giay: 'giây', nhan: ['Số mẫu mỗi giây', 'Bit mỗi mẫu', 'Số kênh', 'Số giây'], ra: (n: number) => `${formatDecimal(n, 2)} MB`, ma: (r: number, g: number, b: number) => `(${r}, ${g}, ${b})` }
export function tenMau(r: number, g: number, b: number): string {
  const m = [r, g, b].map((v) => (v >= 200 ? 1 : v <= 55 ? 0 : -9))
  return ['đen', 'lam', 'lục', 'xanh lơ', 'đỏ', 'hồng sẫm', 'vàng', 'trắng'][m[0] * 4 + m[1] * 2 + m[2]] ?? 'màu pha trộn'
}
export function init(p: Params): KeVaChoi<Canh> {
  if (p.buoc === 0) return moKe([{ nhan: `${2 ** p.bit} mức`, chu: `Đo ${p.mau} lần, mỗi lần ghi một mức bằng ${p.bit} bit. ${p.mau * p.bit <= 40 ? 'Bậc thang còn thô, nghe sẽ rè.' : p.mau >= 32 && p.bit >= 5 ? 'Bậc thang đã rất sát sóng thật.' : 'Đo dày hơn, chia mức mịn hơn thì sát sóng thật hơn.'}` }])
  if (p.buoc === 1) return moKe([{ nhan: 'Chưa nén', chu: `Tốc độ bit ${formatDecimal(tocDoBit(p.tan, p.kenh) / 1000, 1)} nghìn bit mỗi giây. Cả bài nặng ${formatDecimal(dungLuong(p.tan, p.kenh, p.giay), 2)} MB.` }])
  if (p.buoc === 2) return moKe([{ nhan: 'Ba đèn màu', chu: `Mã (${p.r}, ${p.g}, ${p.b}) cho ${tenMau(p.r, p.g, p.b)}. Mỗi màu 8 bit, cả điểm ảnh 24 bit.` }])
  return moKe([{ nhan: `${DO_SAU[p.do]} bit`, chu: `Mỗi điểm ${DO_SAU[p.do]} bit: ${['chỉ có đen hoặc trắng', '256 sắc độ xám', 'hơn 16 triệu màu'][p.do]}. Ảnh ${ANH_THAT[0]} × ${ANH_THAT[1]} nặng ${formatDecimal(mbAnh(p.do), 2)} MB.` }])
}
