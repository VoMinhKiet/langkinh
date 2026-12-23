// Model: năm thí nghiệm nhỏ ở màn hình cuối của phần giới thiệu. Thuần số, có test; view chỉ vẽ.
import { doan, muot, giua, kep, type Diem } from './nhipPhim.ts'

/** Thời gian rơi từ điểm cao nhất tới mặt đất (giây, chọn cho dễ nhìn). */
export const T_ROI = 0.85

/**
 * Vật lý: bóng thả rơi tự do rồi nảy lên. Đơn giản hóa: va chạm đàn hồi, không mất năng lượng, bỏ qua lực cản.
 * `quang`: phần quãng đường đã rơi (0 ở cao nhất, 1 ở mặt đất), tỉ lệ t². `v`: vận tốc so với lúc chạm đất, dương là đi xuống, tỉ lệ t.
 */
export function bongRoi(t: number): { quang: number; v: number } {
  const q = (t % (2 * T_ROI)) / T_ROI, tuDinh = q < 1 ? q : 2 - q
  return { quang: tuDinh * tuDinh, v: q < 1 ? tuDinh : -tuDinh }
}

export interface NguyenTu { loai: 'H' | 'O'; x: number; y: number }
/** Nửa góc liên kết H–O–H (104,5° / 2), tính bằng radian. */
const NUA_GOC_NUOC = (104.5 / 2) * (Math.PI / 180)
const nuoc = (x: number, y: number): Diem[] => [-1, 1].map((d) => [x + d * Math.sin(NUA_GOC_NUOC) * 28, y + Math.cos(NUA_GOC_NUOC) * 28])
const TRUOC: Diem[] = [[-58, -30], [-34, -30], [-58, 24], [-34, 24], [28, -4], [58, -4]]
const SAU: Diem[] = [...nuoc(-42, -16), ...nuoc(42, -16), [-42, -16], [42, -16]]

/**
 * Hóa học: 2H₂ + O₂ → 2H₂O. Lúc nào cũng đủ 4 nguyên tử H và 2 nguyên tử O, chỉ đổi cách liên kết.
 * `lienKet`: [nguyên tử, nguyên tử, độ rõ 0..1]. Cỡ nguyên tử và khoảng cách chỉ minh họa.
 */
export function phanUng(t: number): { nguyenTu: NguyenTu[]; lienKet: [number, number, number][] } {
  const q = t % 4, k = muot(doan(q, 0.7, 1.7)) * (1 - muot(doan(q, 3.4, 4))), lac = Math.sin(t * 2) * 1.5 * (1 - k)
  const nguyenTu = TRUOC.map(([x, y], i): NguyenTu => ({
    loai: i > 3 ? 'O' : 'H',
    x: giua(x, SAU[i][0], k),
    y: giua(y, SAU[i][1], k) + lac * (i % 2 ? 1 : -1) - Math.sin(k * Math.PI) * 14,
  }))
  const cu = kep(1 - k / 0.3), moi = kep((k - 0.7) / 0.3)
  const lienKet: [number, number, number][] = []
  if (cu > 0) lienKet.push([0, 1, cu], [2, 3, cu], [4, 5, cu])
  if (moi > 0) lienKet.push([0, 4, moi], [1, 4, moi], [2, 5, moi], [3, 5, moi])
  return { nguyenTu, lienKet }
}

/** Sinh học: các cặp base của ADN, A luôn nối T và G luôn nối C. */
export const CAP_BASE = [['A', 'T'], ['G', 'C'], ['T', 'A'], ['C', 'G']] as const
/** Điểm trên mạch ADN ở bậc i: [ngang, gần (dương) hay xa]. Xoắn phải: càng lên cao, nửa phía trước đi từ trái sang phải. */
export function machAdn(i: number, t: number, machHai: boolean): Diem {
  const a = i * 0.62 + t * 1.5 + (machHai ? Math.PI : 0)
  return [Math.sin(a), Math.cos(a)]
}

/** Toán: y = x² − 2x − 3 và hai nghiệm của x² − 2x − 3 = 0. */
export const bacHai = (x: number): number => x * x - 2 * x - 3
export const NGHIEM = [-1, 3] as const

export const DAY_SO = [4, 2, 5, 1, 3] as const
const LUOT: number[] = []
for (let i = 0; i < DAY_SO.length - 1; i++) for (let j = 0; j < DAY_SO.length - 1 - i; j++) LUOT.push(j)
const MOI_LUOT = 0.42

/** Tin học: sắp xếp nổi bọt. `sang`: vị trí đầu của cặp đang so sánh (−1 khi xong); `doi`: tiến độ đổi chỗ của cặp đó (0 nếu không đổi). */
export function noiBot(t: number): { mang: number[]; sang: number; doi: number } {
  const buoc = (t % 6) / MOI_LUOT, n = Math.floor(buoc), mang: number[] = [...DAY_SO]
  for (let i = 0; i < Math.min(n, LUOT.length); i++) {
    const j = LUOT[i]
    if (mang[j] > mang[j + 1]) [mang[j], mang[j + 1]] = [mang[j + 1], mang[j]]
  }
  if (n >= LUOT.length) return { mang, sang: -1, doi: 0 }
  const sang = LUOT[n]
  return { mang, sang, doi: mang[sang] > mang[sang + 1] ? muot(kep((buoc - n) * 1.2)) : 0 }
}
