// Sân chơi "Bảng đèn 0 và 1": tô tranh điểm ảnh, mỗi ô một bit. Phần luật, thuần TS.
import type { KhungSan, LuatSan } from '../../../../engine/models/sanChoi.ts'
import type { DiemVe, LoiKe } from '../../../../engine/models/types.ts'

export const COT = 16
export const HANG = 12
export interface TranhBit {
  o: number[]
  /** Nét đang tô: ghi số mấy, và dòng vừa chạm (−1: chưa tô). */
  ghi: number
  hang: number
  truoc: { x: number; y: number } | null
}
export const MON = { but: 0, tay: 1 }

const doc = (ve: readonly string[]): number[] => ve.flatMap((d) => Array.from({ length: COT }, (_, i) => (d[i] === '#' ? 1 : 0)))
const MAT_CUOI = ['....########....', '..##........##..', '.#............#.', '.#..##....##..#.', '#...##....##...#', '#..............#', '#..#........#..#', '#...#......#...#', '.#...######...#.', '.#............#.', '..##........##..', '....########....']
const TEN_LUA = ['.......##.......', '......####......', '.....##..##.....', '.....##..##.....', '.....######.....', '.....######.....', '....########....', '...####..####...', '..##.######.##..', '.....#.##.#.....', '......#..#......', '.......##.......']

/** Khung của bảng đèn trong hình: góc trên trái và cỡ một ô. */
export function khungBang(k: KhungSan): { x: number; y: number; o: number } {
  const o = Math.min((k.width * 0.94) / COT, (k.height * 0.94) / HANG)
  return { x: (k.width - o * COT) / 2, y: (k.height - o * HANG) / 2, o }
}
/** Các bit của một dòng, chia nhóm bốn cho dễ đọc. */
export const dayBitCuaHang = (s: TranhBit, h: number): string => s.o.slice(h * COT, (h + 1) * COT).join('').replace(/(.{4})(?=.)/g, '$1 ')
const toO = (s: TranhBit, x: number, y: number) => {
  if (x < 0 || y < 0 || x >= COT || y >= HANG) return
  s.o[y * COT + x] = s.ghi
  s.hang = y
}
/** Tô mọi ô nằm trên đường từ chỗ chạm trước tới chỗ mới, để kéo nhanh vẫn liền nét. */
function toToi(s: TranhBit, d: DiemVe): void {
  const b = khungBang(d)
  const [x, y] = [(d.x - b.x) / b.o, (d.y - b.y) / b.o]
  const t = s.truoc ?? { x, y }
  const n = Math.max(1, Math.ceil(Math.hypot(x - t.x, y - t.y) * 2))
  for (let i = 0; i <= n; i++) toO(s, Math.floor(t.x + ((x - t.x) * i) / n), Math.floor(t.y + ((y - t.y) * i) / n))
  s.truoc = { x, y }
}
export const luat: LuatSan<TranhBit> = {
  ten: 'Bảng đèn 0 và 1',
  loiMoi: 'Kéo ngón tay để tô. Ô sáng ghi là 1, ô tắt ghi là 0. Vẽ tên của bạn xem, rồi đọc dãy bit của từng dòng.',
  nen: 'dem',
  mau: ['Mặt cười', 'Tên lửa', 'Bảng tắt hết'],
  hopDo: [
    { ten: 'Bật đèn (1)', hinh: 'den' },
    { ten: 'Tắt đèn (0)', hinh: 'denTat' },
  ],
  khoiTao: (mau) => ({ o: mau === 0 ? doc(MAT_CUOI) : mau === 1 ? doc(TEN_LUA) : new Array<number>(COT * HANG).fill(0), ghi: 1, hang: -1, truoc: null }),
  xuong(s, d, mon) {
    const b = khungBang(d)
    if (d.x < b.x || d.y < b.y || d.x >= b.x + b.o * COT || d.y >= b.y + b.o * HANG) return false
    s.ghi = mon === MON.tay ? 0 : 1
    s.truoc = null
    toToi(s, d)
    return true
  },
  di: toToi,
  tha(s) {
    s.truoc = null
  },
  chay: {
    ten: 'Đổi 0 thành 1, 1 thành 0',
    lam(s) {
      s.o = s.o.map((v) => 1 - v)
      s.hang = -1
    },
  },
  diem(s, k) {
    const b = khungBang(k)
    return s.o.map((v, i) => ({ x: b.x + ((i % COT) + 0.5) * b.o, y: b.y + (Math.floor(i / COT) + 0.5) * b.o, nhan: `Dòng ${Math.floor(i / COT) + 1}, cột ${(i % COT) + 1}, đang là ${v}` }))
  },
  loiKe(s): LoiKe {
    const bat = s.o.filter(Boolean).length
    if (s.hang < 0) return { nhan: `${COT * HANG} bit`, chu: `Bảng có ${HANG} dòng, mỗi dòng ${COT} ô: ${COT * HANG} bit, tức ${(COT * HANG) / 8} byte. Đang sáng ${bat} ô.` }
    return { nhan: `Dòng ${s.hang + 1}`, chu: `Máy lưu dòng này là ${dayBitCuaHang(s, s.hang)} (${COT / 8} byte).` }
  },
}
