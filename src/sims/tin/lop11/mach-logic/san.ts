// Sân chơi "Xưởng mạch": tự lắp công tắc, cổng lôgic và đèn. Phần luật, thuần TS.
import type { DiemPhim, KhungSan, LuatSan } from '../../../../engine/models/sanChoi.ts'
import { camNut, choTrong, dangKeoToi, datNut, keoDay, nuaCo, nutDuoiTay, nutTheoId, type NutSan, type SanNut, viTri } from '../../../../engine/models/sanNoi.ts'
import type { DiemVe, LoiKe } from '../../../../engine/models/types.ts'
import { CONG, tinhCong } from './model.ts'

/** Loại linh kiện: 0 công tắc, 1 đèn, từ 2 trở đi là cổng AND, OR, NOT, XOR. */
export const LK = { congTac: 0, den: 1, cong: 2 }
const NOT = LK.cong + 2
export interface LinhKien extends NutSan {
  bat: number
}
export interface Day {
  tu: number
  den: number
  cua: number
}
export interface XuongMach extends SanNut {
  nut: LinhKien[]
  day: Day[]
  /** Dòng điện chạy lại từ công tắc tới đèn sau mỗi lần đổi, 0 tới 1. */
  song: number
  /** Câu nhắc khi thao tác vừa rồi không làm được. */
  nhac: string
}
/** Món trong hộp đồ. */
export const MON = { tay: 0, congTac: 1, den: 2, xoa: 7 }
const TOI_DA = 22

export const soCua = (loai: number): number => (loai === LK.congTac ? 0 : loai === LK.den || loai === NOT ? 1 : 2)
/** Chấm nối bên phải (ra) và các chấm bên trái (vào) của một linh kiện, tính bằng điểm ảnh. */
export const chamRa = (n: LinhKien, k: KhungSan): [number, number] => [n.x * k.width + nuaCo(k) * 1.45, n.y * k.height]
export function chamVao(n: LinhKien, k: KhungSan, cua: number): [number, number] {
  const r = nuaCo(k)
  return [n.x * k.width - r * 1.45, n.y * k.height + (soCua(n.loai) === 2 ? (cua ? 1 : -1) * r * 0.5 : 0)]
}
/** Đường dây cong từ chấm ra tới chấm vào: hai điểm kéo của đường cong bậc ba. */
export function duongDay([ax, ay]: [number, number], [bx, by]: [number, number]): [number, number, number, number] {
  const g = Math.max(24, Math.abs(bx - ax) * 0.45)
  return [ax + g, ay, bx - g, by]
}
export function diemTrenDay(a: [number, number], b: [number, number], t: number): [number, number] {
  const [cx, cy, dx, dy] = duongDay(a, b)
  const u = 1 - t
  const [p, q, r, v] = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t]
  return [p * a[0] + q * cx + r * dx + v * b[0], p * a[1] + q * cy + r * dy + v * b[1]]
}
/** Hai đầu của một sợi dây. */
export function haiDauDay(s: XuongMach, d: Day, k: KhungSan): [[number, number], [number, number]] | null {
  const [a, b] = [nutTheoId(s.nut, d.tu), nutTheoId(s.nut, d.den)]
  return a && b ? [chamRa(a, k), chamVao(b, k, d.cua)] : null
}

/** Tín hiệu (0 hoặc 1) của mọi linh kiện. Cửa chưa có dây coi như 0. */
export function tinHieu(s: XuongMach): Map<number, number> {
  const kq = new Map<number, number>()
  const tinh = (id: number): number => {
    const co = kq.get(id)
    if (co !== undefined) return co
    const n = nutTheoId(s.nut, id)
    if (!n) return 0
    kq.set(id, 0)
    const vao = (cua: number) => {
      const d = s.day.find((x) => x.den === id && x.cua === cua)
      return d ? tinh(d.tu) : 0
    }
    const v = n.loai === LK.congTac ? n.bat : n.loai === LK.den ? vao(0) : tinhCong(n.loai - LK.cong, vao(0), vao(1))
    kq.set(id, v)
    return v
  }
  for (const n of s.nut) tinh(n.id)
  return kq
}
/** Nối `tu` vào `den` có tạo thành vòng kín không. */
const taoVong = (s: XuongMach, tu: number, den: number): boolean => tu === den || s.day.some((d) => d.den === tu && taoVong(s, d.tu, den))

export function noiVao(s: XuongMach, tu: number, den: number, cua: number): boolean {
  const n = nutTheoId(s.nut, den)
  if (!n || soCua(n.loai) === 0) return false
  if (taoVong(s, tu, den)) {
    s.nhac = 'Dây này nối thành vòng kín: đầu ra lại chạy về đầu vào của chính nó. Bạn nối sang chỗ khác nhé.'
    return false
  }
  s.day = s.day.filter((d) => d.den !== den || d.cua !== cua)
  s.day.push({ tu, den, cua })
  return true
}
/** Tên để gọi: công tắc là A, B, C...; đèn là Đèn 1, Đèn 2... */
export function tenLinhKien(s: XuongMach, n: LinhKien): string {
  const cung = s.nut.filter((x) => x.loai === n.loai).indexOf(n)
  return n.loai === LK.congTac ? String.fromCharCode(65 + cung) : n.loai === LK.den ? `Đèn ${cung + 1}` : CONG[n.loai - LK.cong]
}
/** Mạch của một linh kiện viết thành biểu thức lôgic. */
export function bieuThuc(s: XuongMach, id: number, trong = false): string {
  const n = nutTheoId(s.nut, id)
  if (!n) return '0'
  if (n.loai === LK.congTac) return tenLinhKien(s, n)
  const vao = (cua: number) => {
    const d = s.day.find((x) => x.den === id && x.cua === cua)
    return d ? bieuThuc(s, d.tu, n.loai !== LK.den) : '0'
  }
  if (n.loai === LK.den) return vao(0)
  if (n.loai === NOT) return `NOT ${vao(0)}`
  const b = `${vao(0)} ${CONG[n.loai - LK.cong]} ${vao(1)}`
  return trong ? `(${b})` : b
}
/** Thử mọi cách bật công tắc, đếm số cách làm đèn `id` sáng. */
export function soCachSang(s: XuongMach, id: number): { sang: number; tong: number } {
  const ct = s.nut.filter((n) => n.loai === LK.congTac)
  const tong = 2 ** ct.length
  let sang = 0
  for (let i = 0; i < tong; i++) {
    const thu: XuongMach = { ...s, nut: s.nut.map((n) => (n.loai === LK.congTac ? { ...n, bat: (i >> ct.indexOf(n)) & 1 } : n)) }
    sang += tinHieu(thu).get(id) ?? 0
  }
  return { sang, tong }
}

type Mau = { nut: [number, number, number, number?][]; day: [number, number, number][] }
const MAU: Mau[] = [
  // Đèn cầu thang: gạt công tắc nào cũng đổi trạng thái đèn.
  { nut: [[LK.congTac, 0.2, 0.3, 1], [LK.congTac, 0.2, 0.7], [LK.cong + 3, 0.5, 0.5], [LK.den, 0.8, 0.5]], day: [[0, 2, 0], [1, 2, 1], [2, 3, 0]] },
  // Mạch cộng 1 bit của bài.
  { nut: [[LK.congTac, 0.17, 0.27, 1], [LK.congTac, 0.17, 0.72, 1], [LK.cong + 3, 0.53, 0.27], [LK.cong, 0.53, 0.72], [LK.den, 0.84, 0.27], [LK.den, 0.84, 0.72]], day: [[0, 2, 0], [1, 2, 1], [0, 3, 0], [1, 3, 1], [2, 4, 0], [3, 5, 0]] },
  { nut: [], day: [] },
]

const cuaGan = (s: XuongMach, d: DiemVe): { n: LinhKien; cua: number } | null => {
  const tam = Math.max(16, nuaCo(d) * 0.55)
  for (const n of s.nut)
    for (let cua = 0; cua < soCua(n.loai); cua++) {
      const [x, y] = chamVao(n, d, cua)
      if (Math.hypot(x - d.x, y - d.y) <= tam) return { n, cua }
    }
  return null
}
const dayGan = (s: XuongMach, d: DiemVe): number =>
  s.day.findIndex((x) => {
    const h = haiDauDay(s, x, d)
    return h && Array.from({ length: 21 }, (_, i) => diemTrenDay(h[0], h[1], i / 20)).some(([a, b]) => Math.hypot(a - d.x, b - d.y) < 13)
  })
const chayLai = (s: XuongMach) => {
  s.song = 0
}

export const luat: LuatSan<XuongMach> = {
  ten: 'Xưởng mạch',
  loiMoi: 'Kéo từ chấm bên phải sang chấm bên trái để nối dây. Thử lắp cái đèn chỉ sáng khi cả ba công tắc cùng bật xem?',
  nen: 'mach',
  mau: ['Đèn cầu thang', 'Mạch cộng một bit', 'Bàn trống'],
  hopDo: [
    { ten: 'Tay', hinh: 'tay' },
    { ten: 'Công tắc', hinh: 'congTac' },
    { ten: 'Đèn', hinh: 'den' },
    { ten: 'AND', hinh: { chu: '&' } },
    { ten: 'OR', hinh: { chu: '≥1' } },
    { ten: 'NOT', hinh: { chu: '!' } },
    { ten: 'XOR', hinh: { chu: '=1' } },
    { ten: 'Xóa', hinh: 'dong' },
  ],
  khoiTao(mau) {
    const m = MAU[mau]
    return {
      nut: m.nut.map(([loai, x, y, bat], id) => ({ id, loai, x, y, bat: bat ?? 0 })),
      day: m.day.map(([tu, den, cua]) => ({ tu, den, cua })),
      so: m.nut.length, keo: null, song: 0, nhac: '',
    }
  },
  xuong(s, d, mon) {
    s.nhac = ''
    if (mon === MON.xoa) {
      const n = nutDuoiTay(s.nut, d)
      if (n) {
        s.nut = s.nut.filter((x) => x !== n)
        s.day = s.day.filter((x) => x.tu !== n.id && x.den !== n.id)
      } else {
        const i = dayGan(s, d)
        if (i < 0) return false
        s.day.splice(i, 1)
      }
      chayLai(s)
      return 'xong'
    }
    // Chấm ra: bắt đầu một sợi dây. Chấm vào đang có dây: rút đầu dây đó ra để cắm chỗ khác.
    const ra = s.nut.find((n) => n.loai !== LK.den && Math.hypot(chamRa(n, d)[0] - d.x, chamRa(n, d)[1] - d.y) <= Math.max(16, nuaCo(d) * 0.6))
    if (ra) {
      keoDay(s, ra.id, d)
      return true
    }
    const vao = cuaGan(s, d)
    const cu = vao && s.day.find((x) => x.den === vao.n.id && x.cua === vao.cua)
    if (cu) {
      s.day = s.day.filter((x) => x !== cu)
      keoDay(s, cu.tu, d)
      return true
    }
    const n = nutDuoiTay(s.nut, d, 1.1)
    if (n) {
      camNut(s, n, d)
      return true
    }
    if (mon === MON.tay) return false
    const moi = datNut(s, d, mon - 1, TOI_DA)
    if (!moi) {
      s.nhac = `Bàn đã đủ ${TOI_DA} món. Xóa bớt vài món rồi đặt tiếp nhé.`
      return 'xong'
    }
    ;(moi as LinhKien).bat = 0
    camNut(s, moi, d)
    s.keo = { ...(s.keo as Extract<XuongMach['keo'], { kieu: 'vat' }>), xa: true }
    return true
  },
  di: dangKeoToi,
  tha(s, d) {
    const k = s.keo
    s.keo = null
    if (!k) return
    if (k.kieu === 'vat') {
      const n = nutTheoId(s.nut, k.id)
      if (!k.xa && n?.loai === LK.congTac) {
        n.bat = 1 - n.bat
        chayLai(s)
      }
      return
    }
    // Thả lên thân món cũng được: chọn cửa còn trống.
    const than = nutDuoiTay(s.nut, d, 1.3)
    const cua = cuaGan(s, d) ?? (than && than.id !== k.tu && soCua(than.loai) > 0 ? { n: than, cua: soCua(than.loai) === 2 && s.day.some((x) => x.den === than.id && x.cua === 0) ? 1 : 0 } : null)
    if (cua && noiVao(s, k.tu, cua.n.id, cua.cua)) chayLai(s)
  },
  buoc(s, dt) {
    s.song = Math.min(1, s.song + dt / 1.1)
    return s.song < 1
  },
  diem(s, k): DiemPhim[] {
    const t = tinHieu(s)
    return [
      ...s.nut.flatMap((n) => {
        const ten = tenLinhKien(s, n)
        const [x, y] = viTri(n, k)
        const ds: DiemPhim[] = [{ x, y, nhan: n.loai === LK.congTac ? `Công tắc ${ten}, đang ${n.bat ? 'bật' : 'tắt'}` : n.loai === LK.den ? `${ten}, đang ${t.get(n.id) ? 'sáng' : 'tắt'}` : `Cổng ${ten}, đang ra ${t.get(n.id)}` }]
        if (n.loai !== LK.den) ds.push({ x: chamRa(n, k)[0], y: chamRa(n, k)[1], nhan: `Đầu ra của ${ten}` })
        for (let c = 0; c < soCua(n.loai); c++) ds.push({ x: chamVao(n, k, c)[0], y: chamVao(n, k, c)[1], nhan: `Đầu vào ${c + 1} của ${ten}` })
        return ds
      }),
      ...choTrong(s, k),
    ]
  },
  loiKe(s): LoiKe {
    if (s.nhac) return { nhan: 'Chưa được', chu: s.nhac }
    if (s.nut.length === 0) return { nhan: 'Bàn trống', chu: 'Chọn một món trong hộp đồ rồi bấm lên bàn để đặt.' }
    const den = s.nut.filter((n) => n.loai === LK.den)
    if (den.length === 0) return { nhan: 'Thiếu đèn', chu: 'Đặt một cái đèn để nhìn được kết quả của mạch.' }
    const noi = den.filter((n) => s.day.some((d) => d.den === n.id))
    if (noi.length === 0) return { nhan: 'Đèn chờ dây', chu: 'Kéo từ chấm bên phải của một món sang chấm bên trái của đèn.' }
    const t = tinHieu(s)
    const sang = den.filter((n) => t.get(n.id)).length
    const n = noi[0]
    const bt = `${tenLinhKien(s, n)} = ${bieuThuc(s, n.id)}.`
    const soCt = s.nut.filter((x) => x.loai === LK.congTac).length
    const cach = soCt > 0 && soCt <= 5 ? soCachSang(s, n.id) : null
    const dem = cach ? ` ${tenLinhKien(s, n)} sáng ở ${cach.sang} trong ${cach.tong} cách bật.` : ''
    return { nhan: `Sáng ${sang}/${den.length} đèn`, chu: bt.length <= 52 ? bt + dem : `Mạch đã khá dài.${dem}` }
  },
}
