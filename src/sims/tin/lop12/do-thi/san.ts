// Sân chơi "Quần đảo": tự đặt đảo, bắc cầu, rồi xem hai cách đi hết quần đảo. Phần luật, thuần TS.
import type { LuatSan } from '../../../../engine/models/sanChoi.ts'
import { camNut, choTrong, dangKeoToi, datNut, dayDuoiTay, keoDay, lang, noiDay, nutDuoiTay, type NutSan, type SanNoi, viTri, xoaNut } from '../../../../engine/models/sanNoi.ts'
import type { LoiKe } from '../../../../engine/models/types.ts'

export const CACH = { rong: 0, sau: 1 }
export interface Duyet {
  cach: number
  /** Mã các đảo theo thứ tự ghé thăm, và đảo đã dẫn tới nó (−1: điểm xuất phát). */
  thuTu: number[]
  cha: number[]
  /** Số đảo đã thắp đèn, phần lẻ là đang trên đường tới đảo kế. */
  t: number
}
export interface QuanDao extends SanNoi {
  duyet: Duyet | null
}
export const MON = { dao: 0, cau: 1, rong: 2, sau: 3, xoa: 4 }
const TOI_DA = 14
/** Mỗi đảo một nhịp (giây). */
export const NHIP_DAO = 0.85

/** Tên đảo theo thứ tự đặt: A, B, C... */
export const tenDao = (s: SanNoi, id: number): string => String.fromCharCode(65 + s.nut.findIndex((n) => n.id === id))
/** Đi hết từ `bd`. Rộng: dùng hàng đợi. Sâu: đi tới cùng rồi mới quay lại. Các đảo kề xét theo thứ tự chữ cái. */
export function duyetDao(s: SanNoi, bd: number, cach: number): Omit<Duyet, 't'> {
  const thuTuDat = s.nut.map((n) => n.id)
  const ke = (id: number) => [...new Set(lang(s, id))].sort((a, b) => thuTuDat.indexOf(a) - thuTuDat.indexOf(b))
  const thuTu: number[] = []
  const cha: number[] = []
  const ghe = (id: number, tu: number) => {
    thuTu.push(id)
    cha.push(tu)
  }
  if (cach === CACH.sau) {
    const sau = (id: number, tu: number) => {
      ghe(id, tu)
      for (const k of ke(id)) if (!thuTu.includes(k)) sau(k, id)
    }
    sau(bd, -1)
  } else {
    ghe(bd, -1)
    for (let i = 0; i < thuTu.length; i++) for (const k of ke(thuTu[i])) if (!thuTu.includes(k)) ghe(k, thuTu[i])
  }
  return { cach, thuTu, cha }
}

const MAU: { nut: [number, number][]; day: [number, number][] }[] = [
  { nut: [[0.14, 0.5], [0.35, 0.22], [0.36, 0.76], [0.58, 0.45], [0.8, 0.2], [0.82, 0.74]], day: [[0, 1], [0, 2], [1, 3], [2, 3], [1, 4], [3, 5], [2, 5]] },
  { nut: [[0.5, 0.15], [0.28, 0.42], [0.72, 0.42], [0.15, 0.75], [0.4, 0.75], [0.62, 0.75], [0.86, 0.75]], day: [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]] },
  { nut: [], day: [] },
]

export const luat: LuatSan<QuanDao> = {
  ten: 'Quần đảo',
  loiMoi: 'Chọn một cách duyệt rồi bấm vào đảo xuất phát. Xóa hoặc bắc thêm vài cây cầu, đi lại xem thứ tự đổi ra sao.',
  nen: 'tron',
  mau: ['Sáu hòn đảo', 'Hình cái cây', 'Biển trống'],
  cam: MON.rong,
  hopDo: [
    { ten: 'Đặt đảo', hinh: 'dao' },
    { ten: 'Bắc cầu', hinh: 'cau' },
    { ten: 'Duyệt rộng', hinh: 'duyetRong' },
    { ten: 'Duyệt sâu', hinh: 'duyetSau' },
    { ten: 'Xóa', hinh: 'dong' },
  ],
  khoiTao(mau) {
    const m = MAU[mau]
    return { nut: m.nut.map(([x, y], id): NutSan => ({ id, loai: 0, x, y })), day: m.day.map(([a, b]) => [a, b]), so: m.nut.length, keo: null, duyet: null }
  },
  xuong(s, d, mon) {
    const n = nutDuoiTay(s.nut, d)
    if (mon === MON.rong || mon === MON.sau) {
      if (!n) return false
      s.duyet = { ...duyetDao(s, n.id, mon === MON.sau ? CACH.sau : CACH.rong), t: 0 }
      return 'xong'
    }
    if (mon === MON.xoa) {
      const i = n ? -1 : dayDuoiTay(s, d)
      if (n) xoaNut(s, n.id)
      else if (i >= 0) s.day.splice(i, 1)
      else return false
      s.duyet = null
      return 'xong'
    }
    if (n && mon === MON.cau) {
      keoDay(s, n.id, d)
      return true
    }
    if (n) {
      camNut(s, n, d)
      return true
    }
    if (mon !== MON.dao) return false
    if (!datNut(s, d, 0, TOI_DA)) return false
    s.duyet = null
    return 'xong'
  },
  di: dangKeoToi,
  tha(s, d) {
    const k = s.keo
    s.keo = null
    if (k?.kieu !== 'day') return
    const n = nutDuoiTay(s.nut, d, 1.6)
    if (n && noiDay(s, k.tu, n.id)) s.duyet = null
  },
  buoc(s, dt) {
    if (!s.duyet) return false
    s.duyet.t = Math.min(s.duyet.thuTu.length, s.duyet.t + dt / NHIP_DAO)
    return s.duyet.t < s.duyet.thuTu.length
  },
  diem: (s, k) => [...s.nut.map((n) => ({ x: viTri(n, k)[0], y: viTri(n, k)[1], nhan: `Đảo ${tenDao(s, n.id)}, có ${lang(s, n.id).length} cây cầu` })), ...choTrong(s, k)],
  loiKe(s): LoiKe {
    if (s.nut.length === 0) return { nhan: 'Biển trống', chu: 'Chọn "Đặt đảo" rồi bấm lên mặt biển.' }
    const y = s.duyet
    if (!y) return { nhan: `${s.nut.length} đảo`, chu: s.day.length === 0 ? 'Chưa có cây cầu nào. Chọn "Bắc cầu" rồi kéo từ đảo này sang đảo kia.' : 'Chọn một cách đi rồi bấm vào đảo xuất phát.' }
    const xong = y.t >= y.thuTu.length
    const da = y.thuTu.slice(0, Math.max(1, Math.floor(y.t)))
    const sot = s.nut.length - y.thuTu.length
    const day = da.map((id) => tenDao(s, id)).join(' ')
    return {
      nhan: xong ? 'Đã đi hết' : y.cach === CACH.sau ? 'Đi sâu' : 'Tỏa ra',
      chu: `${day}.${xong ? (sot > 0 ? ` Còn ${sot} đảo không có đường tới.` : '') : y.cach === CACH.sau ? ' Còn đường thì đi tiếp, hết đường mới quay lại.' : ' Thăm hết các đảo gần rồi mới tới đảo xa hơn.'}`,
    }
  },
}
