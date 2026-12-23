// Các cảnh nhỏ đặt phía trên bộ nhớ của bài Python: ngã rẽ if, dải số có robot nhảy, xâu kí tự thành chuỗi hạt, cỗ máy hàm. Chỉ vẽ.
import type { Palette } from '../models/types.ts'
import { drawArrow, phaMau } from './drawing.ts'
import { mauSang, mauToi } from './khoi3d.ts'
import { veMat } from './nhanVat.ts'
import { veDauDungSai, veRobot } from './veDoVat.ts'
import { giaySang, veBongDat, veHopXien } from './veKhoiXien.ts'
import { chuVua, phongMa, PHONG_MA, veKhung, type Khung } from './veTin.ts'

type Ctx = CanvasRenderingContext2D
const giua = (ctx: Ctx, chu: string, x: number, y: number, rong: number, co: number, c: Palette, ma = false) => {
  ctx.fillStyle = c.text
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  chuVua(ctx, chu, x, y, rong, co, ma ? PHONG_MA : c.font, true)
}

export interface NgaRe {
  hoi: string
  /** Các ngả từ trái sang phải; `chon` là ngả đang đi (−1 là chưa chọn). */
  nga: readonly string[]
  chon: number
  /** Đi được mấy phần quãng đường tới ngả đã chọn, 0–1. */
  u?: number
}
/** Ngã rẽ: con đường tách ra trước bảng câu hỏi, có kết quả thì robot chạy xuống đúng ngả. */
export function veNgaRe(ctx: Ctx, k: Khung, p: NgaRe, c: Palette, co: number): void {
  const n = p.nga.length
  const g = giaySang(ctx, c)
  const hO = Math.min(k.h * 0.24, co * 2)
  const y1 = k.y + hO / 2 + 2
  const yD = k.y + k.h * 0.4
  const y2 = k.y + k.h - hO * 0.7 - 2
  const wH = Math.min(k.w * 0.56, co * 13)
  const wN = Math.min((k.w / n) * 0.86, co * 12)
  const xN = (i: number) => k.x + (k.w * (i + 0.5)) / n
  const xG = k.x + k.w / 2
  const be = Math.min(k.h * 0.17, (k.w / n) * 0.3, co * 2.4)
  const diem = (i: number, t: number): [number, number] => {
    // Đường cong Bézier từ chân bảng câu hỏi tới biển của ngả i.
    const [x0, y0, x3, y3] = [xG, y1, xN(i), y2]
    const [a, b, d, e] = [(1 - t) ** 3, 3 * t * (1 - t) ** 2, 3 * t * t * (1 - t), t ** 3]
    return [a * x0 + b * x0 + d * x3 + e * x3, a * y0 + b * (yD + k.h * 0.12) + d * (yD - k.h * 0.02) + e * y3]
  }
  const duong = (i: number) => {
    ctx.beginPath()
    for (let j = 0; j <= 24; j++) {
      const [x, y] = diem(i, j / 24)
      if (j) ctx.lineTo(x, y)
      else ctx.moveTo(x, y)
    }
  }
  const nhua = phaMau(ctx, mauToi(ctx, c), mauSang(ctx, c), 0.42)
  ctx.save()
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  const thu = [...p.nga.keys()].sort((a, b) => Number(a === p.chon) - Number(b === p.chon))
  for (const [rong, mau] of [[be + 4 * c.line, g.ink], [be, nhua]] as const) {
    ctx.lineWidth = rong
    ctx.strokeStyle = mau
    for (const i of thu) {
      duong(i)
      ctx.stroke()
    }
  }
  if (p.chon >= 0) {
    ctx.lineWidth = be * 0.82
    ctx.strokeStyle = phaMau(ctx, c.green, g.surface, 0.15)
    duong(p.chon)
    ctx.stroke()
  }
  ctx.setLineDash([be * 0.4, be * 0.5])
  ctx.lineCap = 'butt'
  ctx.lineWidth = Math.max(1.5, be * 0.09)
  ctx.strokeStyle = g.surface
  for (const i of thu) {
    duong(i)
    ctx.stroke()
  }
  ctx.restore()
  // Biển của từng ngả.
  p.nga.forEach((t, i) => {
    const chon = p.chon === i
    const mo = p.chon >= 0 && !chon
    veKhung(ctx, xN(i) - wN / 2 + 3, y2 - hO / 2 + 5, wN, hO, 9, phaMau(ctx, g.ink, g.surface, 0.35), null)
    veKhung(ctx, xN(i) - wN / 2, y2 - hO / 2, wN, hO, 9, phaMau(ctx, g.surface, [c.green, c.blue, c.particle2][i % 3], mo ? 0.08 : chon ? 0.55 : 0.28), chon ? c.red : g.ink, (chon ? 3.4 : 1.8) * c.line)
    giua(ctx, t, xN(i), y2, wN * 0.92, co, mo ? { ...g, text: g.muted } : g)
  })
  veKhung(ctx, xG - wH / 2 + 3, y1 - hO / 2 + 5, wH, hO, hO / 2, phaMau(ctx, g.ink, g.surface, 0.35), null)
  veKhung(ctx, xG - wH / 2, y1 - hO / 2, wH, hO, hO / 2, phaMau(ctx, g.surface, c.yellow, 0.6), g.ink, 2.2 * c.line)
  giua(ctx, p.hoi, xG, y1, wH * 0.9, co * 1.1, g, true)
  const r = Math.min(co * 1.3, k.h * 0.13)
  if (p.chon >= 0) {
    const [x, y] = diem(p.chon, 0.3 + 0.36 * (p.u ?? 1))
    veRobot(ctx, x, y - r * 0.4, r, 'cuoi', c)
  } else veRobot(ctx, xG, y1 + hO / 2 + r * 1.35, r, 'vui', c)
}

export interface DaiSo {
  tu: number
  den: number
  /** Số đang xét; để trống là chưa bắt đầu hoặc đã xong. */
  dang?: number
  /** Các số được tô nổi (đã nhận), và các số đã xét qua. */
  chon?: ReadonlySet<number>
  qua?: ReadonlySet<number>
  /** Robot nhảy tới từ số này; `u` là phần đường đã nhảy, 0–1. */
  tuSo?: number
  u?: number
}
/** Dãy khối đánh số, robot nhảy lần lượt lên từng khối. Khối đã nhận thì có dấu đúng. */
export function veDaiSo(ctx: Ctx, k: Khung, p: DaiSo, c: Palette, co: number): void {
  const n = p.den - p.tu + 1
  const g = giaySang(ctx, c)
  const o = Math.min((k.w * 0.96) / n, k.h * 0.46)
  const x0 = k.x + (k.w - o * n) / 2 - o * 0.08
  const y = k.y + k.h - o - 3
  veBongDat(ctx, x0 + (o * n) / 2, k.y + k.h - 2, (o * n) / 2, c, 0.18)
  for (let i = 0; i < n; i++) {
    const v = p.tu + i
    const [dang, chon, qua] = [v === p.dang, p.chon?.has(v), p.qua?.has(v)]
    const lun = dang && (p.u ?? 1) > 0.9 ? o * 0.05 : 0
    veHopXien(ctx, x0 + i * o + 1, y + lun, o * 0.86, o - lun, o * 0.14, phaMau(ctx, g.surface, chon ? c.green : dang ? c.yellow : qua ? g.muted : c.blue, chon ? 0.6 : dang ? 0.75 : qua ? 0.4 : 0.22), g, dang ? c.red : g.ink, (dang ? 2.8 : 1.4) * c.line)
    giua(ctx, String(v), x0 + (i + 0.43) * o, y + lun + o * 0.54, o * 0.72, Math.min(o * 0.5, co * 1.4), g)
  }
  const r = Math.min(o * 0.62, (k.h - o) * 0.36, co * 1.6)
  if (p.dang !== undefined && p.dang >= p.tu && p.dang <= p.den) {
    const u = p.u ?? 1
    const tu = p.tuSo ?? p.dang
    const x = x0 + (tu + (p.dang - tu) * u - p.tu + 0.46) * o
    veRobot(ctx, x, y - r * 0.95 - Math.sin(u * Math.PI) * Math.min(o * 0.7, k.h * 0.18), r, u < 1 ? 'cuoi' : 'vui', c)
  }
}

export interface ChuoiHat {
  xau: string
  /** Vị trí được tô nổi. */
  chon?: ReadonlySet<number>
  /** Vị trí đã duyệt qua. */
  qua?: number
  /** Hạt được chọn nảy lên theo nhịp này, 0–1. */
  u?: number
}
/** Xâu kí tự thành chuỗi hạt có bóng khối, sợi dây luồn qua, chỉ số từ 0 ghi ở dưới. */
export function veChuoiHat(ctx: Ctx, k: Khung, p: ChuoiHat, c: Palette, co: number): void {
  const kt = [...p.xau]
  const n = Math.max(1, kt.length)
  const g = giaySang(ctx, c)
  const o = Math.min((k.w * 0.94) / n, k.h * 0.56)
  const x0 = k.x + (k.w - o * n) / 2
  const cs = Math.min(co, o * 0.5)
  const y = k.y + (k.h - o - cs * 1.4) / 2
  const vong = (i: number) => y + o / 2 + Math.sin((i / Math.max(1, n - 1)) * Math.PI) * o * 0.14
  ctx.save()
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2.6 * c.line
  ctx.beginPath()
  ctx.moveTo(k.x, y + o * 0.2)
  for (let i = 0; i < n; i++) ctx.lineTo(x0 + (i + 0.5) * o, vong(i))
  ctx.lineTo(k.x + k.w, y + o * 0.2)
  ctx.stroke()
  kt.forEach((h, i) => {
    const chon = p.chon?.has(i)
    const da = (p.qua ?? -1) > i
    const x = x0 + (i + 0.5) * o
    const yH = vong(i) - (chon ? Math.sin((p.u ?? 1) * Math.PI) * o * 0.22 : 0)
    const r = o * 0.46
    const mau = phaMau(ctx, g.surface, chon ? c.yellow : da ? g.muted : c.blue, chon ? 0.9 : 0.45)
    const bong = ctx.createRadialGradient(x - r * 0.35, yH - r * 0.4, r * 0.1, x, yH, r)
    bong.addColorStop(0, phaMau(ctx, mau, mauSang(ctx, c), 0.75))
    bong.addColorStop(0.55, mau)
    bong.addColorStop(1, phaMau(ctx, mau, mauToi(ctx, c), 0.28))
    ctx.beginPath()
    ctx.arc(x, yH, r, 0, Math.PI * 2)
    ctx.fillStyle = bong
    ctx.fill()
    ctx.lineWidth = (chon ? 3.4 : 1.6) * c.line
    ctx.strokeStyle = chon ? c.red : g.ink
    ctx.stroke()
    giua(ctx, h === ' ' ? '␣' : h, x, yH + o * 0.02, o * 0.8, Math.min(o * 0.55, co * 1.7), g, true)
    ctx.fillStyle = chon ? c.text : c.muted
    phongMa(ctx, cs * 0.95, chon)
    ctx.fillText(String(i), x, y + o * 1.14 + cs * 0.75)
  })
  ctx.restore()
}

export interface MayHam {
  ten: string
  vao: readonly string[]
  /** Giá trị trả về; để trống là chưa trả hoặc hàm không trả về gì. */
  ra?: string
  dangChay: boolean
  /** Hộp đang trượt vào hoặc ra được mấy phần, 0–1. */
  uVao?: number
  uRa?: number
}
/** Cỗ máy hàm trên băng chuyền: đối số đi vào bên trái, kết quả đi ra bên phải, bánh răng quay khi máy đang chạy. */
export function veMayHam(ctx: Ctx, k: Khung, p: MayHam, c: Palette, co: number): void {
  const g = giaySang(ctx, c)
  const hB = Math.min(k.h * 0.13, co * 0.9)
  const yB = k.y + k.h - hB - 2
  const wM = Math.min(k.w * 0.36, co * 11)
  const hM = Math.min(k.h * 0.74, co * 5.4)
  const xG = k.x + k.w * 0.5
  const [x1, x2] = [xG - wM / 2, xG + wM / 2]
  const d = Math.min(co * 0.7, hM * 0.12)
  // Băng chuyền.
  veKhung(ctx, k.x, yB, k.w, hB, hB / 2, phaMau(ctx, g.ink, g.surface, 0.3), g.ink, 2 * c.line)
  for (let x = k.x + hB * 0.7; x < k.x + k.w - hB * 0.4; x += hB * 1.5) {
    ctx.beginPath()
    ctx.arc(x, yB + hB / 2, hB * 0.24, 0, Math.PI * 2)
    ctx.fillStyle = phaMau(ctx, g.surface, g.ink, 0.3)
    ctx.fill()
  }
  const wT = Math.min(x1 - k.x - d - 6, co * 8)
  const hop = (chu: string, x: number, y: number, h: number, mau: string, manh = false) => {
    veHopXien(ctx, x, y, wT - d, h, d * 0.7, mau, g, manh ? c.red : g.ink, (manh ? 2.6 : 1.6) * c.line)
    giua(ctx, chu, x + (wT - d) / 2, y + h / 2, (wT - d) * 0.92, co * (manh ? 1.2 : 1.05), g, true)
  }
  const nV = p.vao.length
  const hT = Math.min(co * 2.1, (hM * 0.96) / Math.max(1, nV) - d)
  const vao = p.uVao ?? 1
  p.vao.forEach((v, i) => hop(v, k.x + 2 - (1 - vao) * wT * 0.8, yB - (nV - i) * (hT + d * 0.5), hT, phaMau(ctx, g.surface, c.blue, 0.4)))
  if (p.ra !== undefined) {
    const h = Math.min(co * 2.4, hM * 0.6)
    hop(p.ra, x2 + d + 6 - (1 - (p.uRa ?? 1)) * wT * 0.9, yB - h, h, phaMau(ctx, g.surface, c.green, 0.6), true)
  }
  // Thân máy che lên chỗ hộp chui vào, chui ra.
  veHopXien(ctx, x1, yB - hM, wM, hM, d, phaMau(ctx, g.surface, p.dangChay ? c.yellow : c.particle2, p.dangChay ? 0.8 : 0.4), g, g.ink, 2.4 * c.line)
  for (const x of [x1, x2 - co * 0.5]) veKhung(ctx, x, yB - hM * 0.52, co * 0.5, hM * 0.5, 3, phaMau(ctx, g.ink, g.surface, 0.15), g.ink, 1.4 * c.line)
  veKhung(ctx, x1 + wM * 0.1, yB - hM * 0.9, wM * 0.8, hM * 0.32, 6, phaMau(ctx, g.ink, g.surface, 0.08), g.ink, 1.6 * c.line)
  giua(ctx, `${p.ten}( )`, xG, yB - hM * 0.735, wM * 0.74, co * 1.25, { ...g, text: g.surface }, true)
  const rR = Math.min(hM * 0.17, wM * 0.12)
  const goc = p.dangChay ? (p.uVao ?? 1) * Math.PI : 0
  for (const [dx, ch] of [[-0.75, 1], [1.05, -1]] as const) veBanhRang(ctx, xG + dx * rR, yB - hM * 0.29, rR, goc * ch, g, p.dangChay ? c.red : g.muted)
}
/** Bánh răng tám răng. */
function veBanhRang(ctx: Ctx, x: number, y: number, r: number, goc: number, c: Palette, mau: string): void {
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(goc)
  ctx.beginPath()
  for (let i = 0; i < 32; i++) {
    const a = (i / 32) * Math.PI * 2
    const b = i % 4 < 2 ? r : r * 0.74
    ctx.lineTo(Math.cos(a) * b, Math.sin(a) * b)
  }
  ctx.closePath()
  ctx.fillStyle = phaMau(ctx, c.surface, mau, 0.6)
  ctx.fill()
  ctx.lineWidth = 1.5 * c.line
  ctx.strokeStyle = c.ink
  ctx.stroke()
  ctx.beginPath()
  ctx.arc(0, 0, r * 0.28, 0, Math.PI * 2)
  ctx.fillStyle = c.ink
  ctx.fill()
  ctx.restore()
}

export interface HaiThe {
  trai: { nhan: string; gt: string }
  phai: { nhan: string; gt: string }
  /** Hai bên có khớp không; để trống là chưa biết. */
  khop?: boolean
}
/** Hai tấm thẻ đặt cạnh nhau để so: kết quả mong đợi và kết quả chương trình in ra. */
export function veHaiThe(ctx: Ctx, k: Khung, p: HaiThe, c: Palette, co: number): void {
  const w = Math.min(k.w * 0.38, co * 12)
  const h = Math.min(k.h * 0.94, co * 4.6)
  const y = k.y + (k.h - h) / 2
  const xG = k.x + k.w / 2
  const ho = Math.min(k.w * 0.1, co * 2.4)
  const g = giaySang(ctx, c)
  for (const [the, x, mau, nghieng] of [[p.trai, xG - ho - w, c.blue, -0.025], [p.phai, xG + ho, c.yellow, 0.025]] as const) {
    ctx.save()
    ctx.translate(x + w / 2, y + h / 2)
    ctx.rotate(nghieng)
    veKhung(ctx, -w / 2 + 3, -h / 2 + 5, w, h, 10, phaMau(ctx, g.ink, g.surface, 0.4), null)
    veKhung(ctx, -w / 2, -h / 2, w, h, 10, phaMau(ctx, g.surface, mau, 0.42), g.ink, 2 * c.line)
    veKhung(ctx, -co * 1.4, -h / 2 - co * 0.4, co * 2.8, co * 0.8, 2, phaMau(ctx, g.surface, c.red, 0.4), null)
    giua(ctx, the.nhan, 0, -h * 0.2, w * 0.92, co, g)
    giua(ctx, the.gt, 0, h * 0.2, w * 0.9, co * 1.8, g, true)
    ctx.restore()
  }
  if (p.khop === undefined) giua(ctx, '?', xG, y + h / 2, ho * 1.6, co * 2, c)
  else veDauDungSai(ctx, xG, y + h / 2, Math.min(ho * 0.7, h * 0.3), p.khop, c)
}

export interface DoanTau {
  ten: string
  muc: readonly string[]
  /** Toa vừa đổi. */
  vua?: ReadonlySet<number>
  conTro?: { i: number; ten: string }
}
/** Danh sách là một đoàn tàu: đầu tàu mang tên danh sách, mỗi toa chở một phần tử, chỉ số ghi ở dưới. */
export function veDoanTau(ctx: Ctx, k: Khung, p: DoanTau, c: Palette, co: number): void {
  const n = p.muc.length
  const nen = c
  c = giaySang(ctx, c)
  const o = Math.min(k.w / (Math.max(n, 4) + 1.7), k.h * 0.5)
  const y = k.y + k.h - o * 1.55
  const x0 = k.x + (k.w - o * (n + 1.5)) / 2
  const banh = (x: number) => {
    ctx.beginPath()
    ctx.arc(x, y + o * 1.02, o * 0.13, 0, Math.PI * 2)
    ctx.fillStyle = c.muted
    ctx.fill()
    ctx.lineWidth = 2 * c.line
    ctx.strokeStyle = c.ink
    ctx.stroke()
  }
  // Đầu tàu quay sang trái.
  veKhung(ctx, x0 + o * 0.16, y - o * 0.12, o * 0.26, o * 0.4, 3, c.muted, c.ink, 2 * c.line)
  veKhung(ctx, x0, y + o * 0.2, o * 1.3, o * 0.74, o * 0.16, phaMau(ctx, c.surface, c.red, 0.65), c.ink, 2.4 * c.line)
  veKhung(ctx, x0 + o * 0.62, y - o * 0.2, o * 0.68, o * 1.14, o * 0.1, phaMau(ctx, c.surface, c.red, 0.65), c.ink, 2.4 * c.line)
  veMat(ctx, x0 + o * 0.3, y + o * 0.56, o * 0.28, n ? 'cuoi' : 'ngac', c)
  giua(ctx, p.ten, x0 + o * 0.96, y + o * 0.36, o * 0.6, o * 0.5, c, true)
  banh(x0 + o * 0.28)
  banh(x0 + o * 0.98)
  p.muc.forEach((g, i) => {
    const x = x0 + o * (1.5 + i)
    ctx.strokeStyle = c.ink
    ctx.lineWidth = 4 * c.line
    ctx.beginPath()
    ctx.moveTo(x - o * 0.22, y + o * 0.8)
    ctx.lineTo(x + o * 0.1, y + o * 0.8)
    ctx.stroke()
    const vua = p.vua?.has(i)
    const tro = p.conTro?.i === i
    veHopXien(ctx, x, y + o * 0.12, o * 0.8, o * 0.8, o * 0.12, phaMau(ctx, c.surface, vua || tro ? c.yellow : c.blue, vua || tro ? 0.75 : 0.35), c, vua ? c.red : c.ink, (vua ? 3 : 1.8) * c.line)
    giua(ctx, g, x + o * 0.4, y + o * 0.52, o * 0.74, Math.min(o * 0.46, co * 1.7), c, true)
    banh(x + o * 0.22)
    banh(x + o * 0.68)
    ctx.fillStyle = nen.muted
    phongMa(ctx, Math.min(co, o * 0.34), true)
    ctx.fillText(String(i), x + o * 0.45, y + o * 1.34)
    if (tro) {
      const yT = y - Math.min(o * 0.5, k.h * 0.2)
      drawArrow(ctx, x + o * 0.45, yT, x + o * 0.45, y + o * 0.02, c.red, 3 * c.line)
      giua(ctx, p.conTro!.ten, x + o * 0.45, yT - co * 0.6, o, co * 1.2, nen, true)
    }
  })
}
