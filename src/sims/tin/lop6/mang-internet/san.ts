// Sân chơi "Thành phố nối mạng": đặt máy, kéo dây qua các bộ định tuyến rồi gửi thư. Phần luật, thuần TS.
// Đơn giản hóa: thư luôn đi con đường qua ít chặng nhất và chỉ bộ định tuyến mới chuyển tiếp thư. Mạng thật chọn đường theo nhiều yếu tố hơn.
import type { LuatSan } from '../../../../engine/models/sanChoi.ts'
import { camNut, choTrong, dangKeoToi, datNut, dayDuoiTay, keoDay, lang, noiDay, nutDuoiTay, nutTheoId, type NutSan, type SanNoi, viTri, xoaNut } from '../../../../engine/models/sanNoi.ts'
import type { LoiKe } from '../../../../engine/models/types.ts'

export const LOAI = { may: 0, dienThoai: 1, dinhTuyen: 2 }
export const MON = { may: 0, dienThoai: 1, dinhTuyen: 2, day: 3, thu: 4, xoa: 5 }
export interface ThanhPhoMang extends SanNoi {
  /** Lá thư đang đi: các chặng, và đã đi được mấy chặng. */
  thu: { duong: number[]; t: number } | null
  nhac: string
}
const TOI_DA = 16
const NHIP_CHANG = 0.75
const TEN_LOAI = ['Máy', 'Điện thoại', 'Bộ định tuyến']
/** "Máy 1", "Điện thoại 2"... đếm riêng từng loại. */
export function tenMay(s: SanNoi, id: number): string {
  const n = nutTheoId(s.nut, id)
  return n ? `${TEN_LOAI[n.loai]} ${s.nut.filter((x) => x.loai === n.loai).indexOf(n) + 1}` : ''
}
/** Đường qua ít chặng nhất từ `a` tới `b`; chỉ bộ định tuyến chuyển tiếp được thư. */
export function timDuong(s: SanNoi, a: number, b: number): number[] | null {
  const tu = new Map<number, number>([[a, -1]])
  const cho = [a]
  for (let i = 0; i < cho.length; i++) {
    const n = cho[i]
    if (n === b) {
      const duong: number[] = []
      for (let x = b; x !== -1; x = tu.get(x) ?? -1) duong.unshift(x)
      return duong
    }
    if (n !== a && nutTheoId(s.nut, n)?.loai !== LOAI.dinhTuyen) continue
    for (const k of lang(s, n)) if (!tu.has(k)) {
      tu.set(k, n)
      cho.push(k)
    }
  }
  return null
}
const { may, dienThoai, dinhTuyen } = LOAI
const MAU: { nut: [number, number, number][]; day: [number, number][] }[] = [
  {
    nut: [[may, 0.11, 0.28], [dienThoai, 0.11, 0.72], [dinhTuyen, 0.3, 0.5], [dinhTuyen, 0.5, 0.2], [dinhTuyen, 0.5, 0.78], [dinhTuyen, 0.7, 0.5], [may, 0.89, 0.28], [dienThoai, 0.89, 0.72]],
    day: [[0, 2], [1, 2], [2, 3], [2, 4], [3, 5], [4, 5], [5, 6], [5, 7]],
  },
  { nut: [[dinhTuyen, 0.5, 0.48], [may, 0.2, 0.25], [may, 0.8, 0.25], [dienThoai, 0.2, 0.75], [may, 0.8, 0.75]], day: [[0, 1], [0, 2], [0, 3], [0, 4]] },
  { nut: [], day: [] },
]
export const luat: LuatSan<ThanhPhoMang> = {
  ten: 'Thành phố nối mạng',
  loiMoi: 'Chọn "Gửi thư" rồi kéo từ máy này sang máy kia. Gửi được rồi thì xóa thử một sợi dây, gửi lại xem lá thư đi lối nào.',
  nen: 'banDo',
  mau: ['Hai khu phố', 'Một nhà', 'Khu đất trống'],
  cam: MON.thu,
  hopDo: [
    { ten: 'Máy tính', hinh: 'mayTinh' },
    { ten: 'Điện thoại', hinh: 'dienThoai' },
    { ten: 'Bộ định tuyến', hinh: 'boDinhTuyen' },
    { ten: 'Nối dây', hinh: 'noiDay' },
    { ten: 'Gửi thư', hinh: 'guiThu' },
    { ten: 'Xóa', hinh: 'dong' },
  ],
  khoiTao(mau) {
    const m = MAU[mau]
    return { nut: m.nut.map(([loai, x, y], id): NutSan => ({ id, loai, x, y })), day: m.day.map(([a, b]) => [a, b]), so: m.nut.length, keo: null, thu: null, nhac: '' }
  },
  xuong(s, d, mon) {
    const n = nutDuoiTay(s.nut, d)
    s.nhac = ''
    if (mon === MON.xoa) {
      const i = n ? -1 : dayDuoiTay(s, d)
      if (n) xoaNut(s, n.id)
      else if (i >= 0) s.day.splice(i, 1)
      else return false
      s.thu = null
      return 'xong'
    }
    if (n) {
      if (mon === MON.day || mon === MON.thu) {
        s.thu = null
        keoDay(s, n.id, d)
      } else camNut(s, n, d)
      return true
    }
    if (mon === MON.day || mon === MON.thu) return false
    if (!datNut(s, d, mon, TOI_DA)) return false
    return 'xong'
  },
  di: dangKeoToi,
  tha(s, d, mon) {
    const k = s.keo
    s.keo = null
    if (k?.kieu !== 'day') return
    const n = nutDuoiTay(s.nut, d, 1.6)
    if (!n || n.id === k.tu) return
    if (mon === MON.day) {
      noiDay(s, k.tu, n.id)
      return
    }
    const [a, b] = [tenMay(s, k.tu), tenMay(s, n.id)]
    if ([nutTheoId(s.nut, k.tu), n].some((x) => x?.loai === LOAI.dinhTuyen)) {
      s.nhac = 'Bộ định tuyến chỉ chuyển thư giúp. Bạn kéo từ một máy hoặc điện thoại sang máy khác nhé.'
      return
    }
    const duong = timDuong(s, k.tu, n.id)
    if (duong) s.thu = { duong, t: 0 }
    else s.nhac = `Không có đường từ ${a} tới ${b}. Nối thêm dây qua bộ định tuyến xem.`
  },
  buoc(s, dt) {
    if (!s.thu) return false
    const het = s.thu.duong.length - 1
    s.thu.t = Math.min(het, s.thu.t + dt / NHIP_CHANG)
    return s.thu.t < het
  },
  diem: (s, k) => [...s.nut.map((n) => ({ x: viTri(n, k)[0], y: viTri(n, k)[1], nhan: `${tenMay(s, n.id)}, có ${lang(s, n.id).length} dây` })), ...choTrong(s, k)],
  loiKe(s): LoiKe {
    if (s.nhac) return { nhan: 'Chưa tới', chu: s.nhac }
    if (s.nut.length === 0) return { nhan: 'Đất trống', chu: 'Đặt vài cái máy và một bộ định tuyến, rồi nối dây cho chúng.' }
    if (s.thu) {
      const { duong, t } = s.thu
      const [a, b] = [duong[0], duong[duong.length - 1]].map((i) => tenMay(s, i))
      const tram = duong.length - 2
      if (t < duong.length - 1) return { nhan: 'Đang gửi', chu: `Lá thư rời ${tenMay(s, duong[Math.floor(t)])}, tới ${tenMay(s, duong[Math.floor(t) + 1])}.` }
      return { nhan: 'Đã tới', chu: `${b} nhận được thư của ${a}${tram > 0 ? `, qua ${tram} bộ định tuyến` : ', nối thẳng'}.` }
    }
    return { nhan: 'Sẵn sàng', chu: s.day.length === 0 ? 'Các máy còn đứng riêng. Chọn "Nối dây" rồi kéo từ máy này sang máy kia.' : 'Chọn "Gửi thư" rồi kéo từ một máy sang máy khác.' }
  },
}
