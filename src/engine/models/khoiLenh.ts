// Chương trình kiểu khối lệnh kéo thả (như Scratch): chạy thật từng khối, ghi lại vết để hình vẽ theo. Thuần TS.
// ĐƠN GIẢN HÓA: chỉ có một nhân vật, một chồng khối lệnh; mỗi khối chạy xong mới tới khối sau.
import type { LoiKe } from './types.ts'

export type GiaTriKhoi = number | string
export type LoaiLenh = 'su-kien' | 'bien' | 'noi' | 'di' | 'dieu-khien' | 'hoi' | 'but'
export interface May {
  bien: Record<string, GiaTriKhoi>
  /** Vị trí, hướng (độ, 90 là sang phải như Scratch) của nhân vật. */
  x: number
  y: number
  huong: number
  but: boolean
  net: readonly (readonly [number, number, number, number])[]
  noi: string
  traLoi: GiaTriKhoi
}
export interface KhoiLenh {
  loai: LoaiLenh
  /** Chữ trên khối; phần trong ngoặc vuông vẽ thành ô bo tròn, trong ngoặc nhọn vẽ thành ô điều kiện. */
  chu: string
  /** Việc khối này làm. */
  lam?(m: May): void
  /** Lời kể sau khi khối chạy xong. */
  giai?(m: May): string
  /** Khối lặp: số lần lặp. */
  lap?(m: May): number
  /** Khối nếu, hoặc lặp cho đến khi: điều kiện. */
  dieuKien?(m: May): boolean
  kieu?: 'neu' | 'lap-den'
  than?: readonly KhoiLenh[]
  khac?: readonly KhoiLenh[]
}
export interface BuocKhoi extends LoiKe {
  /** Số thứ tự khối đang chạy theo `duyetKhoi`; −1 là chưa chạy. */
  khoi: number
  may: May
}
/** Trải chồng khối thành hàng, kèm cấp thụt; `duoi` là đáy của khối chữ C, `khac` là phần "nếu không thì". */
export interface HangKhoi {
  khoi: KhoiLenh
  id: number
  cap: number
  phan: 'dau' | 'khac' | 'duoi'
}
export function duyetKhoi(ds: readonly KhoiLenh[]): HangKhoi[] {
  const kq: HangKhoi[] = []
  let id = 0
  const di = (khoi: readonly KhoiLenh[], cap: number) => {
    for (const k of khoi) {
      const so = id++
      kq.push({ khoi: k, id: so, cap, phan: 'dau' })
      if (!k.than) continue
      di(k.than, cap + 1)
      if (k.khac) {
        kq.push({ khoi: k, id: so, cap, phan: 'khac' })
        di(k.khac, cap + 1)
      }
      kq.push({ khoi: k, id: so, cap, phan: 'duoi' })
    }
  }
  di(ds, 0)
  return kq
}
const NHAN: Record<LoaiLenh, string> = { 'su-kien': 'Bắt đầu', bien: 'Biến', noi: 'Nói', di: 'Di chuyển', 'dieu-khien': 'Điều khiển', hoi: 'Hỏi', but: 'Bút vẽ' }
export const mayMoi = (bien: May['bien'] = {}): May => ({ bien, x: 0, y: 0, huong: 90, but: false, net: [], noi: '', traLoi: '' })
/** Đi thẳng `n` bước theo hướng đang quay; bút đang hạ thì để lại nét. */
export function tienToi(m: May, n: number): void {
  const g = (m.huong * Math.PI) / 180
  const [x, y] = [m.x + n * Math.sin(g), m.y + n * Math.cos(g)]
  if (m.but) m.net = [...m.net, [m.x, m.y, x, y]]
  m.x = x
  m.y = y
}

/** Chạy cả chồng khối. Quá `toiDa` bước thì dừng và nói rõ là lặp mãi. */
export function chayKhoi(ds: readonly KhoiLenh[], dau: { bien?: May['bien']; moDau: string; ketThuc: (m: May) => string }, toiDa = 200): BuocKhoi[] {
  const m = mayMoi(dau.bien)
  const kq: BuocKhoi[] = [{ khoi: -1, may: { ...m, bien: { ...m.bien } }, nhan: 'Sẵn sàng', chu: dau.moDau }]
  const so = new Map<KhoiLenh, number>()
  duyetKhoi(ds).forEach((h) => so.set(h.khoi, h.id))
  const ghi = (k: KhoiLenh, nhan: string, chu: string) => {
    if (kq.length >= toiDa) throw new Error('lap-mai')
    kq.push({ khoi: so.get(k)!, may: { ...m, bien: { ...m.bien } }, nhan, chu })
  }
  const chay = (khoi: readonly KhoiLenh[]) => {
    for (const k of khoi) {
      if (k.lap) {
        const n = k.lap(m)
        for (let i = 1; i <= n; i++) {
          ghi(k, `Lần ${i}/${n}`, k.giai?.(m) ?? `Vào lần lặp thứ ${i}: làm các khối nằm trong vòng lặp.`)
          chay(k.than ?? [])
        }
        ghi(k, 'Hết lặp', `Đã lặp đủ ${n} lần, đi tiếp xuống dưới.`)
      } else if (k.kieu === 'lap-den') {
        for (;;) {
          const dung = k.dieuKien!(m)
          ghi(k, dung ? 'Hết lặp' : 'Lặp tiếp', k.giai?.(m) ?? (dung ? 'Điều kiện đã đúng, ra khỏi vòng lặp.' : 'Điều kiện chưa đúng, làm các khối bên trong.'))
          if (dung) break
          chay(k.than ?? [])
        }
      } else if (k.kieu === 'neu') {
        const dung = k.dieuKien!(m)
        ghi(k, dung ? 'Đúng' : 'Sai', k.giai?.(m) ?? (dung ? 'Điều kiện đúng, làm các khối bên trong.' : k.khac ? 'Điều kiện sai, làm phần "nếu không thì".' : 'Điều kiện sai, bỏ qua các khối bên trong.'))
        chay(dung ? (k.than ?? []) : (k.khac ?? []))
      } else {
        k.lam?.(m)
        ghi(k, NHAN[k.loai], k.giai?.(m) ?? k.chu.replace(/[[\]<>]/g, ''))
      }
    }
  }
  try {
    chay(ds)
    kq.push({ khoi: -1, may: { ...m, bien: { ...m.bien } }, nhan: 'Xong', chu: dau.ketThuc(m) })
  } catch (e) {
    if ((e as Error).message !== 'lap-mai') throw e
    kq.push({ khoi: -1, may: { ...m, bien: { ...m.bien } }, nhan: 'Lặp mãi', chu: 'Chương trình không bao giờ dừng. Hãy xem lại điều kiện của vòng lặp.' })
  }
  return kq
}
