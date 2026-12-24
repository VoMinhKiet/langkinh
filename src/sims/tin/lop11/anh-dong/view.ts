import type { Palette, Params, View } from '../../../../engine/models/types.ts'
import { veBieuTuong } from '../../../../engine/views/bieuTuong.ts'
import { drawArrow, phaMau } from '../../../../engine/views/drawing.ts'
import { veMat } from '../../../../engine/views/nhanVat.ts'
import { chuVua, coTo, nenPhang, veKhung } from '../../../../engine/views/veTin.ts'
import { A4, BUOC, CHU, khoIn, khungDang, type TrangThai } from './model.ts'

type Ctx = CanvasRenderingContext2D
const viet = (ctx: Ctx, chu: string, x: number, y: number, rong: number, co: number, c: Palette) => {
  ctx.fillStyle = c.text
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  chuVua(ctx, chu, x, y, rong, co, c.font, true)
}
/** Phong cảnh đơn giản: trời, đồi, cỏ, mây. */
function vePhongCanh(ctx: Ctx, x: number, y: number, w: number, h: number, c: Palette): void {
  ctx.save()
  ctx.beginPath()
  ctx.rect(x, y, w, h)
  ctx.clip()
  ctx.fillStyle = c.sky
  ctx.fillRect(x, y, w, h)
  ctx.fillStyle = c.yellow
  ctx.beginPath()
  ctx.arc(x + w * 0.86, y + h * 0.2, h * 0.1, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = phaMau(ctx, c.surface, c.green, 0.55)
  ctx.beginPath()
  ctx.ellipse(x + w * 0.3, y + h, w * 0.5, h * 0.38, 0, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = phaMau(ctx, c.surface, c.green, 0.85)
  ctx.beginPath()
  ctx.ellipse(x + w * 0.85, y + h * 1.05, w * 0.6, h * 0.36, 0, 0, Math.PI * 2)
  ctx.fill()
  veMayTrang(ctx, x + w * 0.2, y + h * 0.24, h * 0.09, c)
  ctx.restore()
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2.4 * c.line
  ctx.strokeRect(x, y, w, h)
}
const veMayTrang = (ctx: Ctx, x: number, y: number, r: number, c: Palette) => {
  ctx.fillStyle = c.surface
  ctx.beginPath()
  for (const [dx, k] of [[-1, 0.7], [0, 1], [1.05, 0.75]]) {
    ctx.moveTo(x + dx * r + k * r, y)
    ctx.arc(x + dx * r, y, k * r, 0, Math.PI * 2)
  }
  ctx.fill()
}
export function draw(ctx: Ctx, s: TrangThai, p: Params, view: View): void {
  const { width: w, height: h, palette: c } = view
  nenPhang(ctx, view)
  const co = coTo(view)
  if (p.buoc === BUOC.in) return veIn(ctx, p, w, h, co, c)
  if (p.buoc === BUOC.chon) return veChon(ctx, p, w, h, c)
  if (p.buoc === BUOC.nhan) return veNhanBan(ctx, p, w, h, co, c)
  veDong(ctx, s, p, w, h, co, c)
}
function veIn(ctx: Ctx, p: Params, w: number, h: number, co: number, c: Palette): void {
  const k = khoIn(p.px, p.dpi)
  // Khung nhìn tự nới để luôn thấy trọn cả ảnh in và tờ A4.
  const [rong, cao] = [Math.max(k.cmW, A4.w), Math.max(k.cmH, A4.h)]
  const tl = Math.min((w * 0.9) / rong, (h - co * 5) / cao)
  const [xG, yG] = [w / 2, co * 2.4 + (h - co * 5) / 2]
  const [aw, ah] = [A4.w * tl, A4.h * tl]
  const [iw, ih] = [k.cmW * tl, k.cmH * tl]
  const giay = () => {
    veKhung(ctx, xG - aw / 2, yG - ah / 2, aw, ah, 3, null, c.accent, 3 * c.line)
    ctx.textAlign = 'center'
  }
  if (ih <= ah) {
    ctx.fillStyle = c.surface
    ctx.fillRect(xG - aw / 2, yG - ah / 2, aw, ah)
  }
  vePhongCanh(ctx, xG - iw / 2, yG - ih / 2, iw, ih, c)
  giay()
  viet(ctx, `${CHU.a4}: ${CHU.cm(A4.w)}`, w * 0.23, co * 1.2, w * 0.42, co * 1.1, { ...c, text: c.accent })
  viet(ctx, `${CHU.in}: ${CHU.cm(k.cmW)} × ${CHU.cm(k.cmH)}`, w * 0.72, co * 1.2, w * 0.52, co * 1.1, c)
}
function veTao(ctx: Ctx, x: number, y: number, r: number, mau: string, c: Palette): void {
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 3 * c.line
  ctx.fillStyle = mau
  ctx.beginPath()
  ctx.arc(x, y, r, 0, Math.PI * 2)
  ctx.fill()
  ctx.stroke()
  ctx.beginPath()
  ctx.moveTo(x, y - r * 0.9)
  ctx.quadraticCurveTo(x + r * 0.1, y - r * 1.25, x + r * 0.3, y - r * 1.3)
  ctx.stroke()
  veMat(ctx, x, y + r * 0.1, r * 0.7, 'vui', c)
}
function veChon(ctx: Ctx, p: Params, w: number, h: number, c: Palette): void {
  const [ah, aw] = [h * 0.86, Math.min(w * 0.86, h * 1.35)]
  const [x, y] = [(w - aw) / 2, h * 0.07]
  const [xT, yT, r] = [w / 2, h * 0.53, h * 0.24]
  const goc = c.red
  const moi = [c.red, c.green, c.yellow][p.mau]
  const khan = (m: string) => {
    ctx.fillStyle = phaMau(ctx, c.surface, m, 0.55)
    ctx.fillRect(x, y, aw, ah)
    ctx.fillStyle = phaMau(ctx, c.surface, m, 0.35)
    for (let i = 0; i < 8; i++) if (i % 2) ctx.fillRect(x + (i * aw) / 8, y, aw / 8, ah)
  }
  const doi = p.mau > 0
  khan(doi && p.chon === 0 ? moi : goc)
  if (p.chon === 1) {
    ctx.save()
    ctx.beginPath()
    ctx.rect(xT - r * 1.08, yT - r * 1.08, r * 2.16, r * 2.16)
    ctx.clip()
    khan(doi ? moi : goc)
    ctx.restore()
  }
  veTao(ctx, xT, yT, r, doi ? moi : goc, c)
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2.4 * c.line
  ctx.strokeRect(x, y, aw, ah)
  if (p.chon) {
    ctx.setLineDash([9, 6])
    ctx.strokeStyle = c.surface
    ctx.lineWidth = 6 * c.line
    const duong = () => {
      ctx.beginPath()
      if (p.chon === 1) ctx.rect(xT - r * 1.08, yT - r * 1.08, r * 2.16, r * 2.16)
      else ctx.arc(xT, yT, r * 1.05, 0, Math.PI * 2)
      ctx.stroke()
    }
    ctx.setLineDash([])
    duong()
    ctx.setLineDash([9, 6])
    ctx.strokeStyle = c.ink
    ctx.lineWidth = 3 * c.line
    duong()
    ctx.setLineDash([])
  }
}
function veNhanBan(ctx: Ctx, p: Params, w: number, h: number, co: number, c: Palette): void {
  const [ah, aw] = [h * 0.88, Math.min(w * 0.94, h * 1.5)]
  const [x, y] = [(w - aw) / 2, h * 0.06]
  vePhongCanh(ctx, x, y, aw, ah, c)
  const r = ah * 0.13
  const [xC, yC] = [x + aw * 0.56, y + ah * 0.3]
  const mauO = [[x + aw * 0.4, yC], [x + aw * 0.72, y + ah * 0.86], [x + aw * 0.2, y + ah * 0.24]][p.x]
  if (!mauO) {
    // Con chim: hai cánh cong.
    ctx.strokeStyle = c.ink
    ctx.lineWidth = 6 * c.line
    ctx.lineCap = 'round'
    ctx.beginPath()
    ctx.moveTo(xC - r * 0.8, yC - r * 0.2)
    ctx.quadraticCurveTo(xC - r * 0.35, yC - r * 0.7, xC, yC)
    ctx.quadraticCurveTo(xC + r * 0.35, yC - r * 0.7, xC + r * 0.8, yC - r * 0.2)
    ctx.stroke()
    ctx.lineCap = 'butt'
  } else {
    // Chép đúng phần ảnh quanh điểm lấy mẫu sang chỗ con chim.
    ctx.save()
    ctx.beginPath()
    ctx.arc(xC, yC, r, 0, Math.PI * 2)
    ctx.clip()
    vePhongCanh(ctx, x + xC - mauO[0], y + yC - mauO[1], aw, ah, c)
    ctx.restore()
    veVong(ctx, mauO[0], mauO[1], r, c, c.accent)
    const g = Math.atan2(yC - mauO[1], xC - mauO[0])
    const kc = Math.hypot(xC - mauO[0], yC - mauO[1])
    if (kc > r * 2.4) drawArrow(ctx, mauO[0] + Math.cos(g) * r * 1.1, mauO[1] + Math.sin(g) * r * 1.1, xC - Math.cos(g) * r * 1.15, yC - Math.sin(g) * r * 1.15, c.accent, 4 * c.line)
    viet(ctx, CHU.mau, mauO[0], mauO[1] + r + co * 1.2, r * 4, co * 1.1, c)
  }
  veVong(ctx, xC, yC, r, c, c.red)
  if (!mauO) viet(ctx, CHU.chim, xC, yC + r + co * 1.2, r * 6, co * 1.1, c)
}
const veVong = (ctx: Ctx, x: number, y: number, r: number, c: Palette, mau: string) => {
  ctx.strokeStyle = mau
  ctx.lineWidth = 3.4 * c.line
  ctx.setLineDash([7, 5])
  ctx.beginPath()
  ctx.arc(x, y, r, 0, Math.PI * 2)
  ctx.stroke()
  ctx.setLineDash([])
}
/** Một khung của ảnh động: mèo đuổi theo quả bóng nảy. */
function veKhungAnh(ctx: Ctx, x: number, y: number, w: number, h: number, i: number, so: number, c: Palette): void {
  ctx.save()
  ctx.beginPath()
  ctx.rect(x, y, w, h)
  ctx.clip()
  ctx.fillStyle = c.sky
  ctx.fillRect(x, y, w, h)
  ctx.fillStyle = phaMau(ctx, c.surface, c.green, 0.7)
  ctx.fillRect(x, y + h * 0.78, w, h * 0.22)
  const u = so > 1 ? i / (so - 1) : 0
  const nay = Math.abs(Math.sin(u * Math.PI * 2))
  veBieuTuong(ctx, 'bong', x + w * (0.3 + 0.58 * u), y + h * (0.7 - 0.42 * nay), h * 0.11, c)
  veBieuTuong(ctx, 'meo', x + w * (0.13 + 0.55 * u), y + h * (0.6 - 0.05 * (i % 2)), h * 0.2, c)
  ctx.restore()
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2.2 * c.line
  ctx.strokeRect(x, y, w, h)
}
function veDong(ctx: Ctx, s: TrangThai, p: Params, w: number, h: number, co: number, c: Palette): void {
  const i = khungDang(s.t, p.so, p.ms)
  const hN = Math.min(h * 0.2, ((w * 0.96) / p.so - 8) / 1.5)
  const wN = hN * 1.5
  const bN = (w * 0.96) / p.so
  const yN = h - hN - co * 1.9
  const hL = yN - co * 1.4
  const wL = Math.min(hL * 1.7, w * 0.8)
  veKhungAnh(ctx, (w - wL) / 2, co * 0.7, wL, hL, i, p.so, c)
  for (let k = 0; k < p.so; k++) {
    const x = w * 0.02 + bN * k + (bN - wN) / 2
    if (k === i) veKhung(ctx, x - 5, yN - 5, wN + 10, hN + 10, 6, c.yellow, c.red, 3 * c.line)
    veKhungAnh(ctx, x, yN, wN, hN, k, p.so, c)
    viet(ctx, CHU.lop(k), x + wN / 2, yN + hN + co * 1.05, bN, co * 0.95, c)
  }
}
