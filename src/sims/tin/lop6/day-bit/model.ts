// Model: dãy bit cho số 0–7 (chia đôi trái phải), ảnh đen trắng 8 × 8, đơn vị đo dung lượng. Thuần TS, không React/DOM.
// Nguồn: Tin học 6, Kết nối tri thức, Bài 3 "Thông tin trong máy tính" (trang 12–15): hoạt động tìm số trong dãy 0–7 bằng trái (0), phải (1);
// ảnh thành dãy bit; bảng đơn vị B, KB, MB, GB, TB, mỗi đơn vị gấp 1024 lần đơn vị trước.
// (TODO-KIEMTRA: số trang lấy từ trang giải bài tập trên mạng, MKiet đối chiếu sách giấy.)
// ĐƠN GIẢN HÓA (ghi trong content.md): ảnh chỉ có hai màu, mỗi điểm một bit; cỡ các tệp ví dụ là ước chừng; thẻ nhớ thật dành một phần cho hệ thống.
import { moKichBan, NHIP_KE, type KichBan } from '../../../../engine/models/kichBan.ts'
import { tienThoiGian } from '../../../../engine/models/tungDong.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'

export const BUOC = { doan: 0, tranh: 1, donVi: 2, the: 3 }

export interface Canh extends LoiKe {
  loai: 'doan' | 'tranh' | 'donVi' | 'the'
  /** Bước đoán: khoảng số còn lại và các bit đã có. */
  dau: number
  cuoi: number
  bit: string
  so: number
  /** Bức tranh: 8 hàng bit; số hàng đã đọc. */
  hang: string[]
  doc: number
  /** Đơn vị: bậc đang xét. */
  bac: number
  /** Thẻ nhớ: các dòng phép tính. */
  dong: string[]
}
const NEN = { dau: 0, cuoi: 7, bit: '', so: 0, hang: [] as string[], doc: 0, bac: 0, dong: [] as string[] }

/** Chia đôi dãy 0–7 ba lần: nửa trái là 0, nửa phải là 1. */
export function chiaDoi(so: number): { dau: number; cuoi: number; bit: string }[] {
  const kq = [{ dau: 0, cuoi: 7, bit: '' }]
  let [dau, cuoi, bit] = [0, 7, '']
  while (dau < cuoi) {
    const giua = (dau + cuoi - 1) / 2
    if (so <= giua) {
      cuoi = giua
      bit += '0'
    } else {
      dau = giua + 1
      bit += '1'
    }
    kq.push({ dau, cuoi, bit })
  }
  return kq
}
export const DON_VI = [
  { ten: 'B', doc: 'byte', vi: 'Một chữ cái không dấu tốn khoảng 1 B, tức là 8 bit.' },
  { ten: 'KB', doc: 'ki-lô-bai', vi: '1 KB = 1 024 B. Một trang chữ tốn khoảng vài KB.' },
  { ten: 'MB', doc: 'mê-ga-bai', vi: '1 MB = 1 024 KB. Một bức ảnh chụp tốn khoảng vài MB.' },
  { ten: 'GB', doc: 'gi-ga-bai', vi: '1 GB = 1 024 MB. Một bộ phim tốn khoảng vài GB.' },
  { ten: 'TB', doc: 'tê-ra-bai', vi: '1 TB = 1 024 GB. Ổ đĩa cứng của máy tính chứa được cỡ này.' },
]
export const CO_THE = [8, 16, 32, 64, 128]
/** Số ảnh nguyên vẹn chứa được trong thẻ. */
export const soAnh = (gb: number, mb: number): number => Math.floor((gb * 1024) / mb)
export const vietSo = (n: number): string => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0')

export function init(p: Params): KichBan<Canh> {
  if (p.buoc === BUOC.doan) {
    const cd = chiaDoi(p.so)
    return moKichBan(cd.map((c, i): Canh => {
      const nen = { ...NEN, ...c, loai: 'doan' as const, so: p.so }
      if (i === 0) return { ...nen, nhan: `Tìm số ${p.so}`, chu: 'Chia đôi dãy số nhiều lần. Đi sang nửa trái thì ghi 0, sang nửa phải thì ghi 1.' }
      const phai = c.bit.endsWith('1')
      const xong = c.dau === c.cuoi
      return { ...nen, nhan: phai ? 'Phải: ghi 1' : 'Trái: ghi 0', chu: xong ? `Chỉ còn số ${p.so}. Ba lần chia cho ba bit: ${p.so} được ghi là ${c.bit}.` : `Số ${p.so} nằm ở nửa ${phai ? 'phải' : 'trái'}, từ ${c.dau} đến ${c.cuoi}.` }
    }))
  }
  if (p.buoc === BUOC.tranh) {
    const hang = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => p[`h${i}`].toString(2).padStart(8, '0'))
    const nen = { ...NEN, loai: 'tranh' as const, hang }
    return moKichBan<Canh>([
      { ...nen, nhan: 'Lưới ô', chu: 'Chia bức tranh thành các ô vuông nhỏ. Ô có màu ghi 1, ô trắng ghi 0.' },
      ...hang.map((h, i) => ({ ...nen, doc: i + 1, nhan: `Hàng ${i + 1}`, chu: `Đọc từ trái sang phải: ${h}. Tám bit là một byte.` })),
      { ...nen, doc: 9, nhan: 'Đủ bức tranh', chu: 'Cả bức tranh là 64 bit, bằng 8 byte. Máy tính chỉ cần nhớ dãy bit này.' },
    ])
  }
  if (p.buoc === BUOC.donVi) return moKichBan(DON_VI.map((d, i): Canh => ({ ...NEN, loai: 'donVi', bac: i, nhan: `1 ${d.ten}`, chu: d.vi })))
  const gb = CO_THE[p.the]
  const n = soAnh(gb, p.anh)
  return moKichBan<Canh>([{ ...NEN, loai: 'the', dong: [`${gb} GB = ${vietSo(gb * 1024)} MB`, `${vietSo(gb * 1024)} : ${vietSo(p.anh)} ${(gb * 1024) % p.anh ? '≈' : '='} ${vietSo(n)}`], bac: n, nhan: `${vietSo(n)} ảnh`, chu: `Đổi ra cùng đơn vị MB rồi chia. Thẻ ${gb} GB chứa được khoảng ${vietSo(n)} tấm ảnh ${vietSo(p.anh)} MB.` }])
}
export const step = (s: KichBan<Canh>, dt: number): void => tienThoiGian(s, dt, NHIP_KE)
export { loiKeCanh as loiKe } from '../../../../engine/models/kichBan.ts'
/** Bấm một ô của bức tranh: đổi màu ô ở hàng i, cột j. */
export const doiO = (p: Params, i: number, j: number): Params => ({ ...p, [`h${i}`]: p[`h${i}`] ^ (1 << (7 - j)) })
export const CHU = { trai: '0', phai: '1', dayBit: 'Dãy bit', lan: '× 1 024', anh: 'tấm ảnh' }
