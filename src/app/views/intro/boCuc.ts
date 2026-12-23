// View: bố cục của phim giới thiệu theo khung hình. Đơn vị: khung ngang cao ít nhất 900, khung dọc rộng ít nhất 900.
import type { Diem } from '../../models/nhipPhim.ts'
import { M } from './bangMau.ts'

export interface Khung { x: number; y: number; w: number; h: number }
export interface BoCuc {
  doc: boolean
  /** Tỉ lệ từ đơn vị phim ra điểm ảnh. */
  s: number
  VW: number
  VH: number
  /** Chân trời, tính theo khung ngoài trời. */
  hz: number
  /** Điểm trong phòng nằm giữa hình lúc đầu, và độ phóng lúc đầu. */
  goc: Diem
  z0: number
  cua: Khung
  ke: Diem
  dongHo: Diem
  /** Dây đèn: x đầu, x cuối, y. */
  dayDen: [number, number, number]
  /** Giấy nhớ: x, y, góc, màu, chữ. */
  giay: [number, number, number, string, string][]
  ly: Diem
  chong: Diem
  but: Diem
  den: Diem
  /** Giữa đám mây suy nghĩ; chỗ các chấm tròn bắt đầu trên đầu bạn học sinh; vị trí công thức bay quanh. */
  nghi: Diem
  dau: Diem
  roi: Diem[]
  /** Đỉnh gò cỏ. */
  go: number
  /** Cầu vồng: tâm, bán kính, chiều dài hai chân thẳng, bề dày một dải. */
  vong: { cx: number; cy: number; r: number; chan: number; day: number }
  bong: Diem[]
  coBong: number
  ten: { x: number; y: number; co: number; phu: number }
  coLang: number
  may: [number, number, number][]
  /** Nhà: x (phần của VW), y (phần của khoảng từ chân trời xuống đáy), cỡ, màu mái. */
  nha: [number, number, number, string][]
  cay: [number, number, number][]
}

/** Bố cục theo khung hình: ngang (máy tính, máy chiếu) và dọc (điện thoại). */
export function boCuc(w: number, h: number): BoCuc {
  const doc = w / h < 0.8
  const s = doc ? Math.min(w / 900, h / 1500) : Math.min(w / 1600, h / 900)
  const VW = w / s, VH = h / s, x = VW / 2
  const chung = { doc, s, VW, VH }
  if (doc) {
    const hz = VH * 0.76, d = (VH - 1500) * 0.5
    return { ...chung, hz, goc: [690, 330], z0: Math.max(1.06, VH / 1850), cua: { x: 640, y: -270, w: 430, h: 330 },
      ke: [120, -40], dongHo: [436, -196], dayDen: [180, 1220, -430], giay: [[392, 130, -0.07, M.vang14, 'v = v₀ + at'], [962, 214, 0.06, M.luc29, 'Fe + S → FeS']],
      ly: [920, 850], chong: [1010, 700], but: [905, 690], den: [318, 684], nghi: [672, 92], dau: [612, 262],
      roi: [[430, -44], [872, 268], [508, 268], [650, -72], [905, -58], [786, -84], [398, 236]],
      go: VH * 0.845, vong: { cx: x, cy: 830 + d * 0.5, r: 290, chan: 420 + d * 0.5, day: 22 },
      bong: [[x, 560 + d * 0.5], [x - 290, 800 + d * 0.5], [x + 290, 800 + d * 0.5], [x - 290, 1110 + d * 0.6], [x + 290, 1110 + d * 0.6]], coBong: 1.12,
      ten: { x, y: 215 + d * 0.25, co: 168, phu: 38 }, coLang: VH < 1800 ? 215 : 275,
      may: [[160, 330, 1], [760, 120, 0.8], [450, 900, 1.1], [90, 1000, 0.7], [820, 640, 0.7]], nha: [[0.13, 0.16, 1.1, M.do19], [0.87, 0.06, 0.9, M.cham28]], cay: [[0.24, 0.17, 1.2], [0.78, 0.08, 1], [0.97, 0.12, 1.3], [0.03, 0.2, 1.4]] }
  }
  const hz = VH * 0.775, cy = 1180, r = 770
  const tren = (g: number): Diem => [x + Math.sin(g) * r * Math.min(1.06, VW / 1600), cy - Math.cos(g) * r]
  return { ...chung, hz, goc: [800, 450], z0: Math.max(VW / 1600, VH / 900) * 1.02, cua: { x: 1010, y: 96, w: 420, h: 300 },
    ke: [60, 232], dongHo: [826, 150], dayDen: [-60, 890, 34], giay: [[498, 116, -0.05, M.vang14, 'x² − 5x + 6 = 0'], [682, 104, 0.04, M.luc29, 'Fe + S → FeS']],
    ly: [1068, 846], chong: [1330, 740], but: [1108, 716], den: [262, 716], nghi: [352, 172], dau: [508, 338],
    roi: [[812, 236], [918, 322], [716, 214], [196, 350], [930, 206], [424, 338], [100, 338]],
    go: VH - 118, vong: { cx: x, cy, r, chan: 0, day: 24 },
    bong: [-0.79, -0.4, 0, 0.4, 0.79].map(tren), coBong: 0.98, ten: { x, y: 142, co: 134, phu: 34 }, coLang: 196,
    may: [[190, 150, 1.05], [1390, 120, 1.15], [470, 330, 0.7], [1180, 300, 0.75], [60, 420, 0.8]], nha: [[0.07, 0.2, 1, M.do19], [0.93, 0.1, 0.9, M.cham28], [0.6, 0.02, 0.62, M.vang5]], cay: [[0.13, 0.2, 1.05], [0.02, 0.26, 1.3], [0.3, 0.28, 0.9], [0.68, 0.06, 0.7], [0.85, 0.08, 0.9], [0.985, 0.12, 1.25]] }
}
