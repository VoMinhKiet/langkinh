// Các cảnh của bài thuật toán: bảng ô hai chiều, dãy thẻ bài, thanh bị chia đôi, chồng lời gọi hàm, tháp Hà Nội, bàn cờ xếp hậu. Chỉ vẽ.
import type { Palette, View } from '../models/types.ts'
import { drawArrow, phaMau } from './drawing.ts'
import { chieu, datMay, veBong, veKhoi, veTheoSau, veTru } from './khoi3d.ts'
import { veMat } from './nhanVat.ts'
import { giaySang, veHopXien } from './veKhoiXien.ts'
import { chuVua, PHONG_MA, veKhung, type Khung } from './veTin.ts'

type Ctx = CanvasRenderingContext2D
const giua = (ctx: Ctx, chu: string, x: number, y: number, rong: number, co: number, c: Palette, ma = false, mau = c.text) => {
  ctx.fillStyle = mau
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  chuVua(ctx, chu, x, y, rong, co, ma ? PHONG_MA : c.font, true)
}

export interface LuoiO {
  hang: readonly (readonly string[])[]
  /** Hàng và cột đang xét; chỉ có hàng thì tô cả hàng. */
  i?: number
  j?: number
  /** Các ô vừa đổi hoặc đã đi qua, viết "hàng,cột". */
  vua?: ReadonlySet<string>
  qua?: ReadonlySet<string>
}
/** Bảng ô hai chiều có chỉ số hàng bên trái, chỉ số cột ở trên. */
export function veLuoiO(ctx: Ctx, k: Khung, p: LuoiO, c: Palette, co: number): void {
  const n = p.hang.length
  if (n === 0) return
  const m = Math.max(1, ...p.hang.map((h) => h.length))
  const h = Math.min(k.h / (n + 0.75), co * 3)
  const w = Math.min((k.w * 0.95) / (m + 0.9), h * 2)
  const x0 = k.x + (k.w - w * (m + 0.9)) / 2 + w * 0.9
  const y0 = k.y + (k.h - h * (n + 0.75)) / 2 + h * 0.75
  const cc = Math.min(co * 1.05, h * 0.42)
  const g = giaySang(ctx, c)
  const d = Math.min(w, h) * 0.16
  for (let j = 0; j < m; j++) giua(ctx, String(j), x0 + (j + 0.5) * w, y0 - h * 0.35, w, cc, c, true, p.j === j ? c.red : c.muted)
  p.hang.forEach((hang, i) => {
    giua(ctx, String(i), x0 - w * 0.4, y0 + (i + 0.5) * h, w * 0.6, cc, c, true, p.i === i ? c.red : c.muted)
    hang.forEach((v, j) => {
      const dang = p.i === i && (p.j === undefined || p.j === j)
      const [vua, qua] = [p.vua?.has(`${i},${j}`), p.qua?.has(`${i},${j}`)]
      const lun = dang ? d * 0.5 : 0
      veHopXien(ctx, x0 + j * w + 2, y0 + i * h + d * 0.6 - lun, w - 4 - d, h - 4 - d * 0.6, d + lun, phaMau(ctx, g.surface, dang ? c.yellow : vua ? c.green : qua ? g.muted : c.blue, dang ? 0.8 : vua ? 0.6 : qua ? 0.35 : 0.2), g, dang || vua ? c.red : g.ink, (dang || vua ? 2.8 : 1.4) * c.line)
      giua(ctx, v, x0 + (j + 0.5) * w - d / 2, y0 + (i + 0.5) * h + d * 0.2 - lun, w * 0.76, Math.min(h * 0.48, co * 1.4), g, true)
    })
  })
}

export interface TheBai {
  /** Chữ ghi phía trên dãy thẻ. */
  nhan?: string
  so: readonly string[]
  /** Những thẻ đã lật. */
  mo: ReadonlySet<number>
  /** Những thẻ đã loại. */
  bo?: ReadonlySet<number>
  dang?: number
  thay?: number
  moc?: readonly { i: number; ten: string }[]
}
/** Dãy hộp đóng nắp; mở tới hộp nào thì tấm thẻ mang số nhô lên từ hộp đó. */
export function veTheBai(ctx: Ctx, k: Khung, p: TheBai, c: Palette, co: number): void {
  const n = p.so.length
  const g = giaySang(ctx, c)
  // Khung thấp (nửa màn điện thoại): biển ghi số cần tìm dời lên ngang tên khung, mốc viết sát dưới chỉ số, bỏ mũi tên.
  const thap = k.h < 140
  const yN = thap ? k.y - co * 2.3 : k.y
  const w = Math.min((k.w * 0.99) / n, k.h * 0.34)
  const h = Math.min(w * 1.25, k.h * 0.26)
  const d = w * 0.16
  const x0 = k.x + (k.w - w * n) / 2
  const y = k.y + k.h * (thap ? 0.3 : 0.52)
  const hThe = Math.min(h * 1.05, k.h * 0.2)
  if (p.nhan) {
    const wN = Math.min(co * 9, k.w * 0.5)
    const xN = thap ? k.x + k.w * 0.96 - wN : k.x + k.w / 2 - wN / 2
    veKhung(ctx, xN + 3, yN + 5, wN, co * 2, co, phaMau(ctx, g.ink, g.surface, 0.35), null)
    veKhung(ctx, xN, yN, wN, co * 2, co, phaMau(ctx, g.surface, c.yellow, 0.6), g.ink, 2 * c.line)
    giua(ctx, p.nhan, xN + wN / 2, yN + co * 1.05, wN * 0.9, co * 1.3, g, true)
  }
  const cs = Math.min(co, w * 0.42)
  // Mặt bàn dưới dãy hộp.
  veHopXien(ctx, x0 - 2, y + h, w * n - d, co * 0.5, d * 1.6, phaMau(ctx, phaMau(ctx, c.yellow, c.red, 0.35), g.ink, 0.3), g, g.ink, 1.4 * c.line)
  p.so.forEach((v, i) => {
    const x = x0 + i * w
    const mo = p.mo.has(i)
    const thay = p.thay === i
    const dang = p.dang === i
    const bo = p.bo?.has(i) && !thay
    const vien = thay ? c.green : dang ? c.red : g.ink
    const net = (dang || thay ? 3 : 1.5) * c.line
    ctx.globalAlpha = bo ? 0.42 : 1
    const go = phaMau(ctx, g.surface, bo ? g.muted : c.accent, bo ? 0.5 : dang ? 0.75 : 0.55)
    if (mo) {
      // Nắp dựng phía sau, thẻ số nhô lên, thân hộp che chân thẻ.
      veHopXien(ctx, x + w * 0.08 + d, y - d * 0.62 - h * 0.3, w * 0.8 - d, h * 0.3, 1, phaMau(ctx, go, g.ink, 0.3), g, g.ink, 1.2 * c.line)
      const yT = y - hThe
      veKhung(ctx, x + w * 0.1, yT, w * 0.72, hThe + 6, Math.min(7, w * 0.1), phaMau(ctx, g.surface, thay ? c.green : c.yellow, thay ? 0.6 : 0.3), vien, net)
      giua(ctx, v, x + w * 0.46, yT + hThe * 0.5, w * 0.62, Math.min(w * 0.46, co * 1.5), g, true)
    }
    veHopXien(ctx, x + w * 0.04, y, w * 0.92 - d, h, mo ? d * 0.5 : d, go, g, vien, net)
    if (thay) veMat(ctx, x + w * 0.42, y + h * 0.52, Math.min(w, h) * 0.4, 'cuoi', g)
    else if (!mo) giua(ctx, '?', x + w * 0.5 - d / 2, y + h * 0.54, w, Math.min(w * 0.5, co * 1.6), { ...g, text: g.ink }, true)
    giua(ctx, String(i), x + w / 2, y + h + co * 0.5 + cs * 0.85, w, cs * 0.95, c, true, dang ? c.red : c.muted)
    ctx.globalAlpha = 1
  })
  const theo = new Map<number, string[]>()
  for (const m of p.moc ?? []) theo.set(m.i, [...(theo.get(m.i) ?? []), m.ten])
  for (const [i, ten] of theo) {
    if (i < 0 || i >= n) continue
    const x = x0 + (i + 0.5) * w
    const yT = y + h + co * 0.5 + cs * (thap ? 0.35 : 1.5)
    if (!thap) drawArrow(ctx, x, yT + cs * 1.2, x, yT, c.red, 2.8 * c.line)
    giua(ctx, ten.join(', '), Math.max(k.x + cs * 2, Math.min(k.x + k.w - cs * 2, x)), yT + cs * 1.8, w * 3, cs * 1.15, c, true, c.red)
  }
}

/** Thanh dài tỉ lệ với n so với lúc đầu: thấy ngay việc chia đôi nhanh cỡ nào. */
export function veThanhDai(ctx: Ctx, k: Khung, p: { n: number; goc: number; chu: string }, c: Palette, co: number): void {
  const h = Math.min(k.h * 0.42, co * 2.6)
  const y = k.y + (k.h - h) / 2
  veKhung(ctx, k.x, y, k.w, h, 8, c.surface, c.muted, 1.6 * c.line)
  const w = Math.max(3, (k.w * p.n) / p.goc)
  if (p.n > 0) veKhung(ctx, k.x, y, w, h, Math.min(8, w / 2), phaMau(ctx, c.surface, c.green, 0.75), c.ink, 2.2 * c.line)
  giua(ctx, p.chu, k.x + k.w / 2, y - co * 0.9, k.w, co * 1.25, c)
}

export interface LoiGoi {
  ten: string
  /** Việc còn dở của lời gọi này. */
  viec: string
  ra?: string
}
/** Chồng lời gọi hàm: gọi sâu thêm thì chồng cao thêm, trả về thì gỡ từ trên xuống. */
export function veChongGoi(ctx: Ctx, k: Khung, ds: readonly LoiGoi[], toiDa: number, c: Palette, co: number): void {
  const h = Math.min(k.h / toiDa, co * 2.3)
  const w = Math.min(k.w * 0.72, co * 22)
  const buoc = Math.min((k.w - w) / Math.max(1, toiDa - 1), co * 1.6)
  const x0 = k.x + (k.w - w - buoc * (toiDa - 1)) / 2
  const s = giaySang(ctx, c)
  const d = Math.min(h * 0.4, co * 0.8)
  ds.forEach((g, i) => {
    const x = x0 + i * buoc
    const y = k.y + k.h - (i + 1) * h
    const tren = i === ds.length - 1
    veHopXien(ctx, x, y + d * 0.5, w - d, h - d * 0.55, d, phaMau(ctx, s.surface, g.ra !== undefined ? c.green : tren ? c.yellow : c.blue, g.ra !== undefined ? 0.6 : tren ? 0.75 : 0.25 + 0.06 * (i % 4)), s, tren ? c.red : s.ink, (tren ? 2.8 : 1.5) * c.line)
    giua(ctx, g.ten, x + w * 0.24, y + h / 2 + d * 0.22, w * 0.44, Math.min(co * 1.2, h * 0.62), s, true)
    giua(ctx, g.ra !== undefined ? `= ${g.ra}` : g.viec, x + w * 0.69, y + h / 2 + d * 0.22, w * 0.48, Math.min(co * 1.1, h * 0.58), s, true)
  })
}

export interface ThapHaNoi {
  /** Mỗi cọc là danh sách đĩa từ dưới lên, đĩa 1 nhỏ nhất. */
  coc: readonly (readonly number[])[]
  tong: number
  ten: readonly string[]
  /** Đĩa đang bay từ cọc này sang cọc kia; u từ 0 tới 1. */
  bay?: { tu: number; den: number; u: number }
}
/** Tháp Hà Nội dựng bằng khối 3D: đế gỗ, ba cọc, đĩa tròn có số ở mặt trước. Đĩa đang chuyển thì nhấc lên, bay ngang rồi hạ xuống. */
export function veThapHaNoi(ctx: Ctx, k: Khung, p: ThapHaNoi, view: View, co: number): void {
  const { palette: c } = view
  const g = giaySang(ctx, c)
  const H = 0.36
  const cao = H * p.tong + 0.42
  const xC = (i: number) => (i - 1) * 2.3
  const rD = (d: number) => 0.42 + (0.62 * d) / p.tong
  const m = datMay(0, 20, { x: k.x, y: k.y, w: k.w, h: k.h - co * 0.4 }, { x1: -3.5, x2: 3.5, y1: -0.3, y2: cao + H * 1.5, z1: -1.1, z2: 1.5 }, 15)
  const go = phaMau(ctx, phaMau(ctx, c.yellow, c.red, 0.3), g.ink, 0.22)
  veBong(ctx, m, 0, -0.3, 0.1, 7, 2.5, c, 0.5)
  veKhoi(ctx, m, { x: 0, y: -0.3, z: 0.1, w: 7, h: 0.3, d: 2.5, mau: go }, view)
  const mau = [c.red, c.yellow, c.green, c.blue, c.particle2]
  const dia = (d: number, x: number, y: number) => {
    const r = rD(d)
    veTru(ctx, m, { x, y, z: 0, r, h: H - 0.03, mau: mau[(d - 1) % 5] }, view)
    const [px, py] = chieu(m, x, y + H * 0.42, r)
    giua(ctx, String(d), px, py, m.zoom * r, Math.min(m.zoom * H * 0.62, co * 1.3), g)
  }
  const bay = p.bay
  veTheoSau(m, [0, 1, 2].map((i) => ({ x: xC(i), y: 0, z: 0, ve: () => {
    const ds = p.coc[i]
    const so = bay?.tu === i ? ds.length - 1 : ds.length
    ds.slice(0, so).forEach((d, j) => dia(d, xC(i), j * H))
    veTru(ctx, m, { x: xC(i), y: so * H, z: 0, r: 0.09, h: cao - so * H, mau: go }, view)
    const [tx, ty] = chieu(m, xC(i), -0.15, 1.35)
    giua(ctx, p.ten[i], tx, ty, m.zoom, Math.min(co * 1.2, m.zoom * 0.3), { ...g, text: g.surface })
  } })))
  if (bay) {
    const { tu, den, u } = bay
    const ds = p.coc[tu]
    const [y1, y2, yT] = [(ds.length - 1) * H, p.coc[den].length * H, cao + H * 0.3]
    // Nhấc lên, đi ngang, hạ xuống.
    const x = u < 0.3 ? xC(tu) : u > 0.7 ? xC(den) : xC(tu) + ((xC(den) - xC(tu)) * (u - 0.3)) / 0.4
    const y = u < 0.3 ? y1 + ((yT - y1) * u) / 0.3 : u > 0.7 ? yT + ((y2 - yT) * (u - 0.7)) / 0.3 : yT
    dia(ds[ds.length - 1], x, y)
    // Phần cọc xuyên qua lỗ giữa đĩa.
    const cocGan = u < 0.5 ? tu : den
    if (Math.abs(x - xC(cocGan)) < 0.01 && y + H < cao) veTru(ctx, m, { x, y: y + H, z: 0, r: 0.09, h: cao - y - H, mau: go }, view)
  }
}

export interface BanCo {
  n: number
  /** Cột của quân hậu ở từng hàng đã đặt. */
  hau: readonly number[]
  /** Ô đang thử; `duoc` là kết quả xét. */
  thu?: { r: number; c: number; duoc?: boolean }
}
export function veBanCo(ctx: Ctx, k: Khung, p: BanCo, c: Palette): void {
  c = giaySang(ctx, c)
  const o = (Math.min(k.w, k.h) * 0.93) / p.n
  const x0 = k.x + (k.w - o * p.n) / 2
  const y0 = k.y + (k.h - o * p.n) / 2
  const go = phaMau(ctx, phaMau(ctx, c.yellow, c.red, 0.3), c.ink, 0.35)
  veHopXien(ctx, x0 - o * 0.12, y0 - o * 0.12, o * (p.n + 0.24), o * (p.n + 0.24), o * 0.14, go, c, c.ink, 1.8 * c.line)
  const biAn = (r: number, cot: number) => p.hau.some((h, i) => i < r && (h === cot || Math.abs(h - cot) === r - i))
  for (let r = 0; r < p.n; r++) for (let j = 0; j < p.n; j++) {
    ctx.fillStyle = (r + j) % 2 ? phaMau(ctx, c.surface, c.green, 0.42) : phaMau(ctx, c.surface, c.yellow, 0.12)
    ctx.fillRect(x0 + j * o, y0 + r * o, o, o)
    if (r >= p.hau.length && biAn(r, j)) {
      ctx.strokeStyle = c.muted
      ctx.lineWidth = 2 * c.line
      ctx.beginPath()
      ctx.moveTo(x0 + (j + 0.4) * o, y0 + (r + 0.4) * o)
      ctx.lineTo(x0 + (j + 0.6) * o, y0 + (r + 0.6) * o)
      ctx.moveTo(x0 + (j + 0.6) * o, y0 + (r + 0.4) * o)
      ctx.lineTo(x0 + (j + 0.4) * o, y0 + (r + 0.6) * o)
      ctx.stroke()
    }
  }
  veKhung(ctx, x0, y0, o * p.n, o * p.n, 2, null, c.ink, 3 * c.line)
  p.hau.forEach((j, r) => veHau(ctx, x0 + (j + 0.5) * o, y0 + (r + 0.5) * o, o * 0.38, 'vui', c, c.yellow))
  if (p.thu) {
    const { r, c: j, duoc } = p.thu
    veKhung(ctx, x0 + j * o + 2, y0 + r * o + 2, o - 4, o - 4, 4, null, duoc === undefined ? c.accent : duoc ? c.green : c.red, 5 * c.line)
    if (p.hau[r] !== j) {
      ctx.globalAlpha = 0.65
      veHau(ctx, x0 + (j + 0.5) * o, y0 + (r + 0.5) * o, o * 0.34, duoc === false ? 'ngac' : 'vui', c, duoc === false ? c.red : c.surface)
      ctx.globalAlpha = 1
    }
  }
}
function veHau(ctx: Ctx, x: number, y: number, r: number, net: 'vui' | 'ngac', c: Palette, mau: string): void {
  ctx.fillStyle = mau
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2.2 * c.line
  ctx.lineJoin = 'round'
  ctx.beginPath()
  ctx.moveTo(x - r * 0.8, y + r)
  ctx.lineTo(x - r, y - r * 0.5)
  ctx.lineTo(x - r * 0.45, y - r * 0.05)
  ctx.lineTo(x, y - r)
  ctx.lineTo(x + r * 0.45, y - r * 0.05)
  ctx.lineTo(x + r, y - r * 0.5)
  ctx.lineTo(x + r * 0.8, y + r)
  ctx.closePath()
  ctx.fill()
  ctx.stroke()
  veMat(ctx, x, y + r * 0.45, r * 0.5, net, c)
}
