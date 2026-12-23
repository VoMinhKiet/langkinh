// Hàng khối 3D đứng trên bệ có đánh số ô: dùng cho sắp xếp, tìm kiếm. Mỗi khối có chiều cao, số và nét mặt riêng.
import type { Palette, View } from '../models/types.ts'
import { mauChu, phaMau, rongChu } from './drawing.ts'
import { chieu, datMay, mauSang, mauToi, veBong, veKhoi, veTheoSau, type May } from './khoi3d.ts'
import { veMat, type NetMat } from './nhanVat.ts'
import { chuVua, nuaManDT, phongMa, veKhung, type Khung } from './veTin.ts'

type Ctx = CanvasRenderingContext2D

export interface KhoiHang {
  /** Đang ở ô nào (có lẻ khi đang đi), lệch ra trước bao nhiêu, nâng lên bao nhiêu. */
  o: number
  truoc?: number
  nang?: number
  cao: number
  mau: string
  chu: string
  net?: NetMat | null
  sang?: string
  mo?: number
}
export interface HangKhoi {
  /** Chữ số ghi trên bệ của từng ô. */
  so: readonly string[]
  khoi: readonly KhoiHang[]
  /** Ô có bệ tô màu (ô đang xét, ô đã xong). */
  be?: readonly (string | undefined)[]
  /** Mũi tên có tên chỉ vào ô, nằm trước bệ. */
  mui?: readonly { o: number; ten: string; mau: string }[]
  /** Chóp chỉ xuống khối ở ô này (vd phần tử nhỏ nhất đang nhớ). */
  chop?: { o: number; tren: number; mau: string } | null
  /** Bậc kê dưới khối đang được nâng lên. */
  bac?: { o: number; truoc: number; cao: number; mau: string } | null
  /** Chỗ cao nhất cần chừa phía trên bệ. */
  tran: number
  /** Khung thấp và rộng (nửa màn điện thoại): khối lùn bớt để cả hàng được phóng to hơn. Mặc định 1. */
  lun?: number
}
export const RONG_O = 1.2
const RONG = 0.92

/** Chữ số in trên mặt khối: có bóng nhẹ cho nổi. */
export function chuMat(ctx: Ctx, chu: string, x: number, y: number, rong: number, co: number, c: Palette): void {
  const [toi, sang] = [mauToi(ctx, c), mauSang(ctx, c)]
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillStyle = phaMau(ctx, toi, sang, 0.04)
  chuVua(ctx, chu, x, y, rong, co, c.font, true)
}
const matSang = (c: Palette, ctx: Ctx): Palette => ({ ...c, ink: mauToi(ctx, c), surface: mauSang(ctx, c) })

/** Vẽ cả hàng vào khung `k`, trả về máy nhìn để bài vẽ thêm. */
export function veHangKhoi(ctx: Ctx, view: View, k: Khung, goc: HangKhoi, yaw: number): May {
  const l = goc.lun ?? 1
  const h = l === 1 ? goc : { ...goc, tran: goc.tran * l, khoi: goc.khoi.map((v) => ({ ...v, cao: v.cao * l, nang: (v.nang ?? 0) * l })), chop: goc.chop && { ...goc.chop, tren: goc.chop.tren * l }, bac: goc.bac && { ...goc.bac, cao: goc.bac.cao * l } }
  const { palette: c, coDien } = view
  const n = h.so.length
  const x = (o: number) => (o - (n - 1) / 2) * RONG_O
  const nua = (n * RONG_O) / 2 + 0.12
  const m = datMay(yaw, 17, k, { x1: -nua, x2: nua, y1: -0.7, y2: h.tran, z1: -1, z2: 1.4 }, Math.max(13, n * 2.6))
  const nen = coDien ? c.surface : phaMau(ctx, mauSang(ctx, c), c.accent, 0.26)
  veBong(ctx, m, 0, -0.7, 0.1, nua * 2, 2.4, c, 0.5)
  veKhoi(ctx, m, { x: 0, y: -0.7, z: 0.15, w: nua * 2, h: 0.27, d: 2.5, mau: phaMau(ctx, nen, mauToi(ctx, c), coDien ? 0 : 0.35) }, view)
  h.so.forEach((so, i) => {
    const be = h.be?.[i]
    veKhoi(ctx, m, {
      x: x(i), y: -0.44, z: 0.15, w: RONG_O - 0.08, h: 0.44, d: 2.2, mau: be ? phaMau(ctx, mauSang(ctx, c), be, 0.85) : nen,
      truoc: (g, w, d) => chuMat(g, so, w / 2, d * 0.54, w * 0.9, 33, c),
    }, view)
  })
  const vat = h.khoi.map((v) => {
    const [vx, vy, vz] = [x(v.o), v.nang ?? 0, v.truoc ?? 0]
    return {
      x: vx, y: 0, z: vz,
      ve: () => {
        veBong(ctx, m, vx, 0.005, vz, RONG, RONG, c, 0.75 / (1 + vy))
        veKhoi(ctx, m, {
          x: vx, y: vy, z: vz, w: RONG, h: v.cao, d: RONG, mau: v.mau, sang: v.sang, mo: v.mo,
          truoc: (g, w, cao) => {
            const mat = v.net && cao > 105
            chuMat(g, v.chu, w / 2, mat ? 34 : Math.min(cao / 2, 50), w * 0.86, 44, c)
            if (mat) veMat(g, w / 2, 82, 33, v.net!, matSang(c, g))
          },
        }, view)
      },
    }
  })
  if (h.bac) {
    const b = h.bac
    vat.push({ x: x(b.o), y: 0, z: b.truoc - 0.02, ve: () => veKhoi(ctx, m, { x: x(b.o), y: 0, z: b.truoc, w: RONG * 1.05, h: b.cao, d: RONG * 1.05, mau: b.mau }, view) })
  }
  veTheoSau(m, vat)
  if (h.chop) {
    const [cx, cy] = [x(h.chop.o), h.chop.tren + 0.14]
    const [a, b1, b2, giua] = [chieu(m, cx, cy, 0), chieu(m, cx - 0.3, cy + 0.42, 0), chieu(m, cx + 0.3, cy + 0.42, 0), chieu(m, cx + 0.06, cy + 0.38, 0.3)]
    for (const [p, q, mau] of [[b1, giua, h.chop.mau], [giua, b2, phaMau(ctx, h.chop.mau, mauToi(ctx, c), 0.3)]] as const) {
      ctx.fillStyle = mau
      ctx.beginPath()
      ctx.moveTo(a[0], a[1])
      ctx.lineTo(p[0], p[1])
      ctx.lineTo(q[0], q[1])
      ctx.fill()
    }
  }
  // Mũi tên chỉ số: cùng một ô thì viết chung một nhãn.
  const nhom = new Map<number, { ten: string[]; mau: string }>()
  for (const p of h.mui ?? []) {
    const cu = nhom.get(p.o)
    if (cu) cu.ten.push(p.ten)
    else nhom.set(p.o, { ten: [p.ten], mau: p.mau })
  }
  const co = Math.min(m.zoom * 0.3, c.fontPx * 1.25)
  for (const [o, { ten, mau }] of nhom) {
    const [px, py] = chieu(m, x(o), -0.72, 1.42)
    phongMa(ctx, co, true)
    const chu = ten.join(', ')
    const w = Math.max(co * 1.7, rongChu(ctx, chu) + co)
    ctx.fillStyle = mau
    ctx.beginPath()
    ctx.moveTo(px, py - co * 0.55)
    ctx.lineTo(px - co * 0.45, py + co * 0.12)
    ctx.lineTo(px + co * 0.45, py + co * 0.12)
    ctx.fill()
    veKhung(ctx, px - w / 2, py + co * 0.08, w, co * 1.5, co * 0.5, phaMau(ctx, c.surface, mau, 0.14), mau, 2.2 * c.line)
    ctx.fillStyle = mauChu(ctx, mau, c)
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(chu, px, py + co * 0.86)
  }
  return m
}

/** Chỗ đặt hàng khối. Trên nửa màn điện thoại, tên khung chiếm góc trái nên hàng khối dạt sang phải, lấy luôn khoảng trống phía trên. */
export function choHangKhoi(view: View, tren: number, day: number, le: number): { k: Khung; hep: boolean; lun: number } {
  const w = view.width
  const hep = nuaManDT(view)
  return hep ? { k: { x: w * 0.25, y: 6, w: w * 0.73, h: day - 8 }, hep, lun: 0.78 } : { k: { x: le, y: tren + le * 1.6, w: w - le * 2, h: day - tren - le * 1.6 }, hep, lun: 1 }
}

/** Thẻ so sánh phía trên hai khối: phép so và dấu đúng, sai. */
export function veTheSo(ctx: Ctx, x: number, y: number, t: { chu: string; dung: boolean }, c: Palette, co: number): void {
  const mau = t.dung ? c.green : c.red
  phongMa(ctx, co, true)
  const w = rongChu(ctx, t.chu) + co * 3
  veKhung(ctx, x - w / 2, y - co, w, co * 2, co, phaMau(ctx, c.surface, mau, 0.16), mau, 2.6 * c.line)
  ctx.fillStyle = c.text
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(t.chu, x - co * 0.7, y + co * 0.05)
  const [tx, r] = [x + w / 2 - co * 1.05, co * 0.4]
  ctx.strokeStyle = mau
  ctx.lineWidth = co * 0.2
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  ctx.beginPath()
  if (t.dung) for (const [a, b] of [[-1, 0.05], [-0.25, 0.8], [1, -0.75]]) ctx.lineTo(tx + a * r, y + b * r)
  else for (const d of [-1, 1]) {
    ctx.moveTo(tx - d * r * 0.8, y - r * 0.8)
    ctx.lineTo(tx + d * r * 0.8, y + r * 0.8)
  }
  ctx.stroke()
}
