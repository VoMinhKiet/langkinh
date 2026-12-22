// Vẽ trang tính: hàng tên cột, cột số thứ tự hàng, thanh công thức, ô đang chọn, các khối ô được tô. Chỉ có hình học và màu.
import { tenCot, type DiaChi } from '../models/bangTinh.ts'
import type { Palette } from '../models/types.ts'
import { phaMau } from './drawing.ts'
import { chuVua, phongChu, phongMa, veKhung, type Khung } from './veTin.ts'

export interface OVe {
  chu: string
  /** Số căn phải, chữ căn trái, như phần mềm bảng tính. */
  so?: boolean
  dam?: boolean
  giua?: boolean
  nen?: string
  mau?: string
}
export interface BangVe {
  /** Bề rộng tương đối của từng cột. */
  rongCot: readonly number[]
  soHang: number
  o(cot: number, hang: number): OVe | null
  /** Ô đang chọn. */
  chon?: { cot: number; hang: number } | null
  /** Các khối ô được viền màu (vùng dùng trong công thức). */
  khoi?: readonly { dau: DiaChi; cuoi: DiaChi; mau: string }[]
  /** Nội dung thanh công thức; không có thì không vẽ thanh. */
  thanh?: string
  /** Vùng đang kéo tay nắm để sao chép: khung nét đứt. */
  keo?: { cot1: number; hang1: number; cot2: number; hang2: number }
}

/** Hình học của trang tính trong khung `k`, dùng cho cả vẽ lẫn bấm chuột. */
export function hinhBangTinh(k: Khung, rongCot: readonly number[], soHang: number, coThanh: boolean): { x: number[]; y: number[]; co: number; cotSo: number; tieuDe: number; thanh: number } {
  const caoToiDa = k.h / (soHang + 1 + (coThanh ? 1.4 : 0))
  const cao = Math.min(caoToiDa, k.w * 0.075)
  const thanh = coThanh ? cao * 1.4 : 0
  const cotSo = Math.min(cao * 1.1, k.w * 0.07)
  const tong = rongCot.reduce((a, b) => a + b, 0)
  const x = [k.x + cotSo]
  for (const r of rongCot) x.push(x[x.length - 1] + ((k.w - cotSo) * r) / tong)
  const y = [k.y + thanh + cao]
  for (let i = 0; i < soHang; i++) y.push(y[i] + cao)
  return { x, y, co: cao * 0.6, cotSo, tieuDe: cao, thanh }
}

export function veBangTinh(ctx: CanvasRenderingContext2D, k: Khung, b: BangVe, c: Palette): ReturnType<typeof hinhBangTinh> {
  const g = hinhBangTinh(k, b.rongCot, b.soHang, b.thanh !== undefined)
  if (k.w < 20 || k.h < 20) return g
  const soCot = b.rongCot.length
  const [x2, y2] = [g.x[soCot], g.y[b.soHang]]
  ctx.save()
  ctx.textBaseline = 'middle'
  if (b.thanh !== undefined) {
    // Thanh công thức: địa chỉ ô bên trái, nội dung bên phải.
    const h = g.thanh * 0.76
    const wO = g.x[1] - k.x
    veKhung(ctx, k.x, k.y, wO, h, 4, c.surface, c.ink, 1.8 * c.line)
    veKhung(ctx, k.x + wO + 6, k.y, x2 - k.x - wO - 6, h, 4, c.surface, c.ink, 1.8 * c.line)
    ctx.fillStyle = c.text
    ctx.textAlign = 'center'
    if (b.chon) chuVua(ctx, tenCot(b.chon.cot) + (b.chon.hang + 1), k.x + wO / 2, k.y + h * 0.53, wO * 0.9, g.co * 1.05, c.font, true)
    ctx.textAlign = 'left'
    chuVua(ctx, b.thanh, k.x + wO + 6 + g.co * 0.6, k.y + h * 0.53, x2 - k.x - wO - 6 - g.co, g.co * 1.1, "Consolas, 'Cascadia Mono', monospace", true)
  }
  // Nền trắng, hàng tên cột, cột số hàng.
  ctx.fillStyle = c.surface
  ctx.fillRect(k.x, g.y[0] - g.tieuDe, x2 - k.x, y2 - g.y[0] + g.tieuDe)
  const nenDau = phaMau(ctx, c.surface, c.muted, 0.22)
  ctx.fillStyle = nenDau
  ctx.fillRect(k.x, g.y[0] - g.tieuDe, x2 - k.x, g.tieuDe)
  ctx.fillRect(k.x, g.y[0], g.cotSo, y2 - g.y[0])
  if (b.chon) {
    ctx.fillStyle = phaMau(ctx, c.surface, c.accent, 0.35)
    ctx.fillRect(g.x[b.chon.cot], g.y[0] - g.tieuDe, g.x[b.chon.cot + 1] - g.x[b.chon.cot], g.tieuDe)
    ctx.fillRect(k.x, g.y[b.chon.hang], g.cotSo, g.y[b.chon.hang + 1] - g.y[b.chon.hang])
  }
  const cacO: { o: OVe; cot: number; hang: number }[] = []
  for (let cot = 0; cot < soCot; cot++) for (let hang = 0; hang < b.soHang; hang++) {
    const o = b.o(cot, hang)
    if (!o) continue
    cacO.push({ o, cot, hang })
    if (o.nen) {
      ctx.fillStyle = o.nen
      ctx.fillRect(g.x[cot], g.y[hang], g.x[cot + 1] - g.x[cot], g.y[hang + 1] - g.y[hang])
    }
  }
  // Đường kẻ.
  ctx.strokeStyle = phaMau(ctx, c.surface, c.muted, 0.55)
  ctx.lineWidth = 1 * c.line
  ctx.beginPath()
  for (const x of g.x) {
    ctx.moveTo(x, g.y[0] - g.tieuDe)
    ctx.lineTo(x, y2)
  }
  for (const y of g.y) {
    ctx.moveTo(k.x, y)
    ctx.lineTo(x2, y)
  }
  ctx.stroke()
  for (const { o, cot, hang } of cacO) {
    const [x, y, h] = [g.x[cot], g.y[hang], g.y[hang + 1] - g.y[hang]]
    let w = g.x[cot + 1] - x
    if (!o.so && !o.giua && !o.nen) {
      // Chữ dài tràn sang các ô trống bên phải, như phần mềm thật.
      phongChu(ctx, c, g.co, o.dam)
      const can = ctx.measureText(o.chu).width + g.co
      let den = cot + 1
      while (g.x[den] - x < can && den < soCot && !cacO.some((q) => q.cot === den && q.hang === hang)) den++
      if (den > cot + 1) {
        w = g.x[den] - x
        ctx.fillStyle = c.surface
        ctx.fillRect(x + 1, y + 1, Math.min(w, can) - 2, h - 2)
      }
    }
    ctx.fillStyle = o.mau ?? c.text
    const le = g.co * 0.45
    ctx.textAlign = o.giua ? 'center' : o.so ? 'right' : 'left'
    chuVua(ctx, o.chu, o.giua ? x + w / 2 : o.so ? x + w - le : x + le, y + h * 0.54, w - 2 * le, g.co, c.font, o.dam)
  }
  ctx.fillStyle = c.text
  ctx.textAlign = 'center'
  phongChu(ctx, c, g.co * 0.95, true)
  for (let i = 0; i < soCot; i++) ctx.fillText(tenCot(i), (g.x[i] + g.x[i + 1]) / 2, g.y[0] - g.tieuDe * 0.47)
  for (let i = 0; i < b.soHang; i++) ctx.fillText(String(i + 1), k.x + g.cotSo / 2, (g.y[i] + g.y[i + 1]) / 2)
  for (const v of b.khoi ?? []) {
    const [c1, c2] = [Math.min(v.dau.cot, v.cuoi.cot), Math.max(v.dau.cot, v.cuoi.cot)]
    const [h1, h2] = [Math.min(v.dau.hang, v.cuoi.hang), Math.max(v.dau.hang, v.cuoi.hang)]
    if (c2 >= soCot || h2 >= b.soHang) continue
    ctx.globalAlpha = 0.16
    ctx.fillStyle = v.mau
    ctx.fillRect(g.x[c1], g.y[h1], g.x[c2 + 1] - g.x[c1], g.y[h2 + 1] - g.y[h1])
    ctx.globalAlpha = 1
    veKhung(ctx, g.x[c1] + 1, g.y[h1] + 1, g.x[c2 + 1] - g.x[c1] - 2, g.y[h2 + 1] - g.y[h1] - 2, 2, null, v.mau, 2.8 * c.line)
  }
  if (b.keo) {
    const q = b.keo
    ctx.setLineDash([6, 4])
    veKhung(ctx, g.x[q.cot1], g.y[q.hang1], g.x[q.cot2 + 1] - g.x[q.cot1], g.y[q.hang2 + 1] - g.y[q.hang1], 2, null, c.accent, 2.4 * c.line)
    ctx.setLineDash([])
  }
  if (b.chon) {
    const [x, y, xb, yb] = [g.x[b.chon.cot], g.y[b.chon.hang], g.x[b.chon.cot + 1], g.y[b.chon.hang + 1]]
    veKhung(ctx, x, y, xb - x, yb - y, 1, null, c.accent, 3.4 * c.line)
    // Tay nắm góc dưới phải.
    ctx.fillStyle = c.accent
    ctx.strokeStyle = c.surface
    ctx.lineWidth = 1.4 * c.line
    const s = Math.max(4, g.co * 0.32)
    ctx.beginPath()
    ctx.rect(xb - s / 2, yb - s / 2, s, s)
    ctx.fill()
    ctx.stroke()
  }
  veKhung(ctx, k.x, g.y[0] - g.tieuDe, x2 - k.x, y2 - g.y[0] + g.tieuDe, 3, null, c.ink, 2.2 * c.line)
  ctx.restore()
  return g
}

/** Ô nằm dưới con trỏ, hoặc null. */
export function oDuoiConTro(g: ReturnType<typeof hinhBangTinh>, x: number, y: number): { cot: number; hang: number } | null {
  const tim = (ds: readonly number[], v: number) => ds.findIndex((a, i) => i < ds.length - 1 && v >= a && v < ds[i + 1])
  const [cot, hang] = [tim(g.x, x), tim(g.y, y)]
  return cot < 0 || hang < 0 ? null : { cot, hang }
}

/** Chữ mã đứng riêng một dòng dưới trang tính (vd công thức đang giải thích). */
export function veDongMa(ctx: CanvasRenderingContext2D, chu: string, x: number, y: number, rong: number, co: number, c: Palette): void {
  ctx.save()
  phongMa(ctx, co, true)
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  const w = Math.min(rong, ctx.measureText(chu).width + co * 1.4)
  veKhung(ctx, x - w / 2, y - co, w, co * 2, co * 0.4, c.surface, c.ink, 2 * c.line)
  ctx.fillStyle = c.text
  chuVua(ctx, chu, x, y + 1, w - co, co, "Consolas, 'Cascadia Mono', monospace", true)
  ctx.restore()
}
