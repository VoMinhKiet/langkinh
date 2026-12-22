// Model: biểu diễn nhị phân 8 bit, đổi số, cộng nhị phân và phép toán lôgic trên từng bit. Thuần TS, không React/DOM.
// Nguồn: Tin học 10, Kết nối tri thức, Bài 4 "Hệ nhị phân và dữ liệu số nguyên" (trang 20–23) và Bài 5 "Dữ liệu lôgic" (trang 24–27).
// (TODO-KIEMTRA: MKiet đối chiếu sách giấy, nhất là phép XOR: trang tóm tắt trên mạng chỉ nêu AND, OR, NOT là ba phép quan trọng nhất.)
// ĐƠN GIẢN HÓA (ghi trong content.md): chỉ xét số nguyên không âm trong 1 byte (0–255), không xét số âm. Kết quả phép cộng có thể cần bit thứ 9.
// SGK Bài 5 mở rộng phép toán lôgic cho dãy bit: làm riêng từng cặp bit cùng cột (0 là Sai, 1 là Đúng).
import { moKichBan, type KichBan } from '../../../../engine/models/kichBan.ts'
import { tienThoiGian } from '../../../../engine/models/tungDong.ts'
import type { LoiKe, Params } from '../../../../engine/models/types.ts'

export const NHIP = 2.6
export const BUOC = { dayDen: 0, doi: 1, cong: 2, logic: 3 }
export const SO_BIT = 8
/** Thêm một cột bên trái (2⁸) cho kết quả phép cộng. */
export const SO_COT = SO_BIT + 1
export const PHEP = { AND: 0, OR: 1, XOR: 2, NOT: 3 } as const
/** Kí hiệu phép toán, xếp theo thứ tự của PHEP. */
export const KY_HIEU = ['AND', 'OR', 'XOR', 'NOT'] as const

export type Bit = 0 | 1

/** Các bit của n, phần tử thứ i ứng với 2^i (bit thấp nhất đứng đầu). */
export const sangNhiPhan = (n: number, soBit: number): Bit[] => Array.from({ length: soBit }, (_, i) => ((n >> i) & 1) as Bit)
export const sangThapPhan = (bit: readonly Bit[]): number => bit.reduce<number>((tong, b, i) => tong + b * 2 ** i, 0)
/** Viết dãy bit theo cách đọc thông thường (bit cao bên trái), bỏ các số 0 thừa ở đầu. */
export const vietNhiPhan = (n: number): string => n.toString(2)
/** Viết n thành tổng các lũy thừa của 2 (vd 47 = 32 + 8 + 4 + 2 + 1). */
export function tachLuyThua(n: number): string {
  if (n === 0) return '0'
  return sangNhiPhan(n, SO_COT).map((b, i) => (b ? 2 ** i : 0)).filter(Boolean).reverse().join(' + ')
}

/** Phép toán lôgic trên một cặp bit. */
export function phepLogic(phep: number, a: Bit, b: Bit): Bit {
  switch (phep) {
    case PHEP.AND: return (a & b) as Bit
    case PHEP.OR: return (a | b) as Bit
    case PHEP.XOR: return (a ^ b) as Bit
    default: return (1 - a) as Bit // NOT a
  }
}

/** Các lần chia liên tiếp cho 2 cho tới khi thương bằng 0. */
export function chiaLienTiep(n: number): { n: number; thuong: number; du: Bit }[] {
  const kq: { n: number; thuong: number; du: Bit }[] = []
  do {
    kq.push({ n, thuong: Math.floor(n / 2), du: (n % 2) as Bit })
    n = Math.floor(n / 2)
  } while (n > 0)
  return kq
}

/** Cộng từng cột từ phải sang trái. nho[i] là số nhớ đi vào cột i. */
export function congNhiPhan(a: readonly Bit[], b: readonly Bit[]): { bit: Bit[]; nho: Bit[] } {
  const bit: Bit[] = []
  const nho: Bit[] = [0]
  for (let i = 0; i < SO_COT; i++) {
    const tong = (a[i] ?? 0) + (b[i] ?? 0) + nho[i]
    bit.push((tong % 2) as Bit)
    nho.push((tong >= 2 ? 1 : 0) as Bit)
  }
  return { bit, nho }
}

export interface Canh extends LoiKe {
  /** Số cột kết quả đã có, tính từ bên phải. */
  xong: number
  /** Cột đang làm; −1 là không có. */
  dang: number
  /** Hàng của bảng quy tắc đang dùng; −1 là không có. */
  luat: number
}
export interface TrangThai extends KichBan<Canh> {
  A: number
  B: number
  bitA: Bit[]
  bitB: Bit[]
  /** Bit của hàng kết quả và các số nhớ đi vào từng cột. */
  kq: Bit[]
  nho: Bit[]
  chia: ReturnType<typeof chiaLienTiep>
}

const LUAT_LOGIC = [
  ['Cả hai cùng là 1 nên được 1', 'Có số 0 nên được 0'],
  ['Có ít nhất một số 1 nên được 1', 'Cả hai đều là 0 nên được 0'],
  ['Hai bit khác nhau nên được 1', 'Hai bit giống nhau nên được 0'],
  ['Đảo 0 thành 1', 'Đảo 1 thành 0'],
]
const MO_DAU = ['AND nghĩa là "và": cả hai đều đúng thì mới đúng.', 'OR nghĩa là "hoặc": có ít nhất một cái đúng là đúng.', 'XOR: đúng khi hai bên khác nhau.', 'NOT nghĩa là "không": đúng đổi thành sai, sai đổi thành đúng.']

export function init(p: Params): TrangThai {
  const [A, B] = [p.A, p.B]
  const bitA = sangNhiPhan(A, SO_BIT)
  const bitB = sangNhiPhan(B, SO_BIT)
  const chia = chiaLienTiep(A)
  const nen = { A, B, bitA, bitB, kq: bitA, nho: [] as Bit[], chia }
  if (p.buoc === BUOC.dayDen) {
    return { ...nen, ...moKichBan<Canh>([{ xong: SO_BIT, dang: -1, luat: -1, nhan: `Số ${A}`, chu: A === 0 ? 'Mọi đèn đều ngủ (0) nên tổng bằng 0.' : `Cộng các số dưới đèn đang thức: ${tachLuyThua(A)}${bitA.filter(Boolean).length > 1 ? ` = ${A}` : ''}.` }]) }
  }
  if (p.buoc === BUOC.doi) {
    return {
      ...nen,
      ...moKichBan<Canh>([
        { xong: 0, dang: -1, luat: -1, nhan: `Đổi số ${A}`, chu: 'Chia số kẹo cho 2, ghi số dư, rồi lấy thương chia tiếp cho tới khi thương bằng 0.' },
        ...chia.map((d, i) => ({ xong: i + 1, dang: i, luat: i, nhan: `Lần ${i + 1}`, chu: `${d.n} : 2 = ${d.thuong} dư ${d.du}. ${d.du ? 'Thừa một viên: đèn này thức.' : 'Chia hết: đèn này ngủ.'}` })),
        { xong: chia.length, dang: -1, luat: -1, nhan: 'Kết quả', chu: `Đọc các số dư từ dưới lên: ${A} đổi sang hệ nhị phân là ${vietNhiPhan(A)}.` },
      ]),
    }
  }
  if (p.buoc === BUOC.cong) {
    const { bit, nho } = congNhiPhan(bitA, bitB)
    // Làm tới cột cao nhất còn số 1, các cột trống bên trái thì thôi.
    const soCot = Math.max(1, vietNhiPhan(Math.max(A, B)).length, vietNhiPhan(A + B).length)
    const canh: Canh[] = [{ xong: 0, dang: -1, luat: -1, nhan: 'Đặt tính', chu: 'Viết hai số thẳng cột rồi cộng từ phải sang trái, giống cộng thập phân.' }]
    for (let i = 0; i < soCot; i++) {
      const [a, b, n] = [bitA[i] ?? 0, bitB[i] ?? 0, nho[i]]
      canh.push({ xong: i + 1, dang: i, luat: a + b + n, nhan: `Cột ${2 ** i}`, chu: `${a} + ${b}${n ? ' + 1 (nhớ)' : ''}: viết ${bit[i]}${nho[i + 1] ? ', nhớ 1 sang cột bên trái' : ''}.` })
    }
    canh.push({ xong: soCot, dang: -1, luat: -1, nhan: 'Kết quả', chu: `${vietNhiPhan(A)} + ${vietNhiPhan(B)} = ${vietNhiPhan(A + B)}. Thử lại: ${A} + ${B} = ${A + B}.` })
    return { ...nen, kq: bit, nho, ...moKichBan(canh) }
  }
  const phep = p.phep
  const kq = bitA.map((a, i) => phepLogic(phep, a, bitB[i]))
  const n = sangThapPhan(kq)
  return {
    ...nen,
    kq,
    ...moKichBan<Canh>([
      { xong: 0, dang: -1, luat: -1, nhan: KY_HIEU[phep], chu: `${MO_DAU[phep]} Số 1 là Đúng, số 0 là Sai.` },
      ...kq.map((k, i) => {
        const [a, b] = [bitA[i], bitB[i]]
        const ve = phep === PHEP.NOT ? `NOT ${a}` : `${a} ${KY_HIEU[phep]} ${b}`
        return { xong: i + 1, dang: i, luat: phep === PHEP.NOT ? a : a * 2 + b, nhan: `Cột ${2 ** i}`, chu: `${ve} = ${k}. ${LUAT_LOGIC[phep][1 - k]}.` }
      }),
      { xong: SO_BIT, dang: -1, luat: -1, nhan: 'Kết quả', chu: `${phep === PHEP.NOT ? `NOT ${A}` : `${A} ${KY_HIEU[phep]} ${B}`} = ${n} trong một byte. Mỗi cột làm riêng, không có số nhớ.` },
    ]),
  }
}
export const step = (s: TrangThai, dt: number): void => tienThoiGian(s, dt, NHIP)
export { loiKeCanh as loiKe } from '../../../../engine/models/kichBan.ts'

/** Phép tính chia kẹo của cảnh đang xem; chưa bắt đầu thì null. */
export const lanChia = (s: TrangThai): { n: number; thuong: number; du: Bit } | null => s.chia[s.canh[s.i].dang] ?? null

/** Bảng ở hình bên phải: bảng chia, quy tắc cộng hoặc bảng chân lí. */
export function bangBen(s: TrangThai, p: Params): { dau: string[]; hang: string[][]; dang: number; muiLen: boolean } {
  const cd = s.canh[s.i]
  if (p.buoc === BUOC.doi) return { dau: ['Số bị chia', 'Thương', 'Dư'], hang: s.chia.map((d, i) => (i < cd.xong ? [String(d.n), String(d.thuong), String(d.du)] : ['', '', ''])), dang: cd.luat, muiLen: s.i === s.canh.length - 1 }
  if (p.buoc === BUOC.cong) return { dau: ['Trong cột có', 'Viết', 'Nhớ'], hang: [['0 + 0', '0', '0'], ['1 + 0', '1', '0'], ['1 + 1', '0', '1'], ['1 + 1 + 1', '1', '1']], dang: cd.luat, muiLen: false }
  if (p.phep === PHEP.NOT) return { dau: ['p', 'NOT p'], hang: ([0, 1] as Bit[]).map((a) => [String(a), String(phepLogic(PHEP.NOT, a, 0))]), dang: cd.luat, muiLen: false }
  const cap: [Bit, Bit][] = [[0, 0], [0, 1], [1, 0], [1, 1]]
  return { dau: ['p', 'q', `p ${KY_HIEU[p.phep]} q`], hang: cap.map(([a, b]) => [String(a), String(b), String(phepLogic(p.phep, a, b))]), dang: cd.luat, muiLen: false }
}

/** Bấm một đèn: đổi bit i của số n. */
export const doiBit = (n: number, i: number): number => n ^ (1 << i)

export const CHU = { nho: 'nhớ', nhiPhan: 'Nhị phân', keo: 'viên kẹo' }
