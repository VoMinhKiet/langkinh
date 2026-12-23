// Hình: sa bàn nhìn từ trên xuống, robot hai bánh có mặt cười, hộp cản cao, vạch đen. Chỉ có hình học và màu.
import type { Palette, Params, View } from '../../../../engine/models/types.ts'
import { phaMau, rongChu } from '../../../../engine/views/drawing.ts'
import { veMat } from '../../../../engine/views/nhanVat.ts'
import { chuaNut, chuaNutPhu, coChu, coTo, nenPhang, veChuongTrinh, veKhung } from '../../../../engine/views/veTin.ts'
import { BAN, type KhungBan, khungBan, BUOC, CHU, choMat, chuongTrinh, type D2, GOC_QUET, type HopCan, type SaBan, type TrangThai, type Xe, XE } from './model.ts'

type Ctx = CanvasRenderingContext2D
/** Mặt bàn, thành sa bàn, vạch đen. */
export function veSaBan(ctx: Ctx, b: KhungBan, san: SaBan, c: Palette): void {
  const { x, y, k } = b
  const [w, h] = [BAN.w * k, BAN.h * k]
  const go = phaMau(ctx, c.yellow, c.red, 0.4)
  veKhung(ctx, x - 7, y - 3, w + 14, h + 17, 12, phaMau(ctx, go, c.ink, 0.45), c.ink, 2 * c.line)
  veKhung(ctx, x - 7, y - 7, w + 14, h + 14, 12, phaMau(ctx, go, c.surface, 0.3), c.ink, 2.2 * c.line)
  veKhung(ctx, x, y, w, h, 5, phaMau(ctx, c.surface, c.sky, 0.25), c.ink, 1.4 * c.line)
  ctx.strokeStyle = phaMau(ctx, c.surface, c.blue, 0.22)
  ctx.lineWidth = 1
  ctx.beginPath()
  for (let i = 12; i < BAN.w; i += 12) {
    ctx.moveTo(x + i * k, y + 2)
    ctx.lineTo(x + i * k, y + h - 2)
  }
  for (let i = 12; i < BAN.h; i += 12) {
    ctx.moveTo(x + 2, y + i * k)
    ctx.lineTo(x + w - 2, y + i * k)
  }
  ctx.stroke()
  ctx.strokeStyle = c.ink
  ctx.lineWidth = XE.rongVach * 2 * k
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  for (const v of san.vach) {
    ctx.beginPath()
    v.forEach(([a, d], i) => (i ? ctx.lineTo(x + a * k, y + d * k) : ctx.moveTo(x + a * k, y + d * k)))
    ctx.stroke()
  }
}
const CAO = 5
/** Hộp cản: mặt trên nhô lên khỏi mặt bàn. */
export function veHopCan(ctx: Ctx, b: KhungBan, h: HopCan, i: number, c: Palette): void {
  const [x, y, w, d, cao] = [b.x + h.x * b.k, b.y + h.y * b.k, h.w * b.k, h.h * b.k, CAO * b.k]
  const mau = [c.particle2, c.green, c.red, c.accent][i % 4]
  ctx.globalAlpha = 0.18
  ctx.fillStyle = c.ink
  ctx.fillRect(x + 5, y + 4, w + 3, d + 3)
  ctx.globalAlpha = 1
  veKhung(ctx, x, y + d - cao - 6, w, cao + 6, 4, phaMau(ctx, mau, c.ink, 0.35), c.ink, 2 * c.line)
  veKhung(ctx, x, y - cao, w, d, 4, phaMau(ctx, mau, c.surface, 0.18), c.ink, 2 * c.line)
  ctx.strokeStyle = phaMau(ctx, mau, c.surface, 0.55)
  ctx.lineWidth = 3 * c.line
  ctx.beginPath()
  ctx.moveTo(x + 7, y - cao + 7)
  ctx.lineTo(x + w - 7, y - cao + 7)
  ctx.stroke()
}
/** Vùng cảm biến khoảng cách đang quét, đỏ lên khi có vật ở gần. */
export function veQuet(ctx: Ctx, b: KhungBan, xe: Xe, gan: boolean, c: Palette): void {
  const xa = Math.min(xe.kc, 26) + XE.r
  const [px, py] = [b.x + xe.x * b.k, b.y + xe.y * b.k]
  const [g1, g2] = [xe.goc + GOC_QUET[0], xe.goc + GOC_QUET[GOC_QUET.length - 1]]
  ctx.fillStyle = gan ? c.red : c.blue
  ctx.globalAlpha = 0.16
  ctx.beginPath()
  ctx.moveTo(px, py)
  ctx.arc(px, py, xa * b.k, g1, g2)
  ctx.closePath()
  ctx.fill()
  ctx.globalAlpha = 0.75
  ctx.strokeStyle = gan ? c.red : c.blue
  ctx.lineWidth = 2.2 * c.line
  for (let r = XE.r + 4; r < xa; r += 6) {
    ctx.beginPath()
    ctx.arc(px, py, r * b.k, g1 + 0.12, g2 - 0.12)
    ctx.stroke()
  }
  ctx.globalAlpha = 1
}
export function veVet(ctx: Ctx, b: KhungBan, vet: readonly D2[], c: Palette): void {
  if (vet.length < 2) return
  ctx.strokeStyle = c.accent
  ctx.lineWidth = 3 * c.line
  ctx.setLineDash([2, 8])
  ctx.lineCap = 'round'
  ctx.globalAlpha = 0.8
  ctx.beginPath()
  vet.forEach(([a, d], i) => (i ? ctx.lineTo(b.x + a * b.k, b.y + d * b.k) : ctx.moveTo(b.x + a * b.k, b.y + d * b.k)))
  ctx.stroke()
  ctx.setLineDash([])
  ctx.globalAlpha = 1
}
/** Robot. `lanT`, `lanP`: quãng đường hai bánh đã lăn (cm), để gai lốp chạy theo. */
export function veRobotXe(ctx: Ctx, b: KhungBan, xe: Xe, lanT: number, lanP: number, matDo: boolean, c: Palette, buon = false): void {
  const { k } = b
  const r = XE.r * k
  const [px, py] = [b.x + xe.x * k, b.y + xe.y * k]
  ctx.fillStyle = c.ink
  ctx.globalAlpha = 0.2
  ctx.beginPath()
  ctx.ellipse(px + 3, py + r * 0.22, r * 1.08, r * 1.02, 0, 0, Math.PI * 2)
  ctx.fill()
  ctx.globalAlpha = 1
  ctx.save()
  ctx.translate(px, py)
  ctx.rotate(xe.goc)
  for (const [phia, da] of [[-1, lanT], [1, lanP]] as const) {
    const [bw, bh] = [r * 0.95, r * 0.36]
    const by = phia * (XE.banh / 2) * k - bh / 2
    veKhung(ctx, -bw / 2, by, bw, bh, bh * 0.3, phaMau(ctx, c.ink, c.muted, 0.25), c.ink, 1.6 * c.line)
    ctx.strokeStyle = phaMau(ctx, c.ink, c.surface, 0.55)
    ctx.lineWidth = 2 * c.line
    ctx.beginPath()
    const buocGai = bw / 4
    for (let i = 0; i < 4; i++) {
      const gx = -bw / 2 + ((((i * buocGai + da * k) % bw) + bw) % bw)
      if (gx < -bw / 2 + 2 || gx > bw / 2 - 2) continue
      ctx.moveTo(gx, by + 2)
      ctx.lineTo(gx, by + bh - 2)
    }
    ctx.stroke()
  }
  // Thanh gắn hai mắt dò vạch ở trước mũi.
  if (matDo) {
    veKhung(ctx, r * 0.55, -XE.lech * k * 1.5, XE.mat * k - r * 0.35, XE.lech * k * 3, 5, phaMau(ctx, c.green, c.ink, 0.2), c.ink, 1.6 * c.line)
  }
  ctx.beginPath()
  ctx.arc(0, 0, r * 0.9, 0, Math.PI * 2)
  const g = ctx.createRadialGradient(-r * 0.3, -r * 0.3, r * 0.1, 0, 0, r)
  g.addColorStop(0, phaMau(ctx, c.yellow, c.surface, 0.55))
  g.addColorStop(1, phaMau(ctx, c.yellow, c.red, 0.12))
  ctx.fillStyle = g
  ctx.fill()
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2.6 * c.line
  ctx.stroke()
  // Cảm biến khoảng cách: hai ống tròn như hai con mắt nhìn về phía trước.
  veKhung(ctx, r * 0.52, -r * 0.44, r * 0.3, r * 0.88, 4, c.blue, c.ink, 1.8 * c.line)
  for (const p of [-1, 1]) {
    ctx.beginPath()
    ctx.arc(r * 0.76, p * r * 0.23, r * 0.15, 0, Math.PI * 2)
    ctx.fillStyle = c.surface
    ctx.fill()
    ctx.stroke()
  }
  ctx.restore()
  veMat(ctx, px - Math.cos(xe.goc) * r * 0.16, py - Math.sin(xe.goc) * r * 0.16, r * 0.5, buon ? 'ngac' : 'vui', c)
  if (!matDo) return
  choMat(xe).forEach(([a, d], i) => {
    ctx.beginPath()
    ctx.arc(b.x + a * k, b.y + d * k, XE.rongVach * k * 0.72, 0, Math.PI * 2)
    ctx.fillStyle = xe.mat[i] ? c.red : c.surface
    ctx.fill()
    ctx.strokeStyle = c.ink
    ctx.lineWidth = 2 * c.line
    ctx.stroke()
  })
}
/** Chữ có viền sáng, đọc được trên mọi nền. */
function chuNoi(ctx: Ctx, chu: string, x: number, y: number, co: number, c: Palette): void {
  ctx.font = `700 ${co}px ${c.font}`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.lineJoin = 'round'
  ctx.strokeStyle = c.surface
  ctx.lineWidth = 5 * c.line
  ctx.strokeText(chu, x, y)
  ctx.fillStyle = c.text
  ctx.fillText(chu, x, y)
}
/** Mũi tên tốc độ của một bánh: dài theo tốc độ, quay về sau khi bánh lùi. */
function veTocDo(ctx: Ctx, b: KhungBan, xe: Xe, phia: -1 | 1, v: number, c: Palette, co: number): void {
  const [cs, sn] = [Math.cos(xe.goc), Math.sin(xe.goc)]
  const l = phia * (XE.banh / 2 + 2.6)
  const [x, y] = [b.x + (xe.x - sn * l) * b.k, b.y + (xe.y + cs * l) * b.k]
  const dai = v * 0.55 * b.k
  const [x2, y2] = [x + cs * dai, y + sn * dai]
  const mau = phia < 0 ? c.red : c.blue
  if (Math.abs(dai) > 6) {
    ctx.strokeStyle = mau
    ctx.fillStyle = mau
    ctx.lineWidth = 4.5 * c.line
    ctx.lineCap = 'round'
    ctx.beginPath()
    ctx.moveTo(x, y)
    ctx.lineTo(x2, y2)
    ctx.stroke()
    const d = Math.sign(dai) * 9 * c.line
    ctx.beginPath()
    ctx.moveTo(x2 + cs * d, y2 + sn * d)
    ctx.lineTo(x2 - sn * d * 0.75, y2 + cs * d * 0.75)
    ctx.lineTo(x2 + sn * d * 0.75, y2 - cs * d * 0.75)
    ctx.closePath()
    ctx.fill()
  }
  const xa = l + phia * 5.5
  chuNoi(ctx, `${phia < 0 ? CHU.trai : CHU.phai}: ${v}`, b.x + (xe.x - sn * xa) * b.k, b.y + (xe.y + cs * xa) * b.k, co, c)
}
export function draw(ctx: Ctx, s: TrangThai, p: Params, view: View): void {
  nenPhang(ctx, view)
  const { width: w, height: h, palette: c } = view
  const b = khungBan(w, h, view.haiHinh !== false ? chuaNut(view) : 12)
  const co = coTo(view) * 0.85
  const { xe, san } = s
  veSaBan(ctx, b, san, c)
  veVet(ctx, b, s.vet, c)
  const gan = p.buoc === BUOC.vatCan && xe.kc < p.nguong
  if (p.buoc === BUOC.vatCan) veQuet(ctx, b, xe, gan, c)
  // Vật nào ở phía trên vẽ trước, để robot đi trước hộp thì che được hộp.
  const sau = san.hop.filter((o) => o.y + o.h / 2 > xe.y)
  san.hop.forEach((o, i) => { if (!sau.includes(o)) veHopCan(ctx, b, o, i, c) })
  veRobotXe(ctx, b, xe, s.t * xe.vT, s.t * xe.vP, p.buoc === BUOC.vach, c, s.lac || s.cham)
  san.hop.forEach((o, i) => { if (sau.includes(o)) veHopCan(ctx, b, o, i, c) })
  if (p.buoc === BUOC.banh) {
    veTocDo(ctx, b, xe, -1, p.vT, c, co)
    veTocDo(ctx, b, xe, 1, p.vP, c, co)
  }
  if (p.buoc === BUOC.vatCan) {
    const chu = `${CHU.truoc}: ${Math.round(xe.kc)} ${CHU.cm}`
    ctx.font = `700 ${co * 1.1}px ${c.font}`
    const [rong, x, y] = [rongChu(ctx, chu) + co * 1.6, b.x + (BAN.w * b.k) / 2, b.y - co * 0.25]
    veKhung(ctx, x - rong / 2, y - co * 0.95, rong, co * 1.9, co * 0.95, phaMau(ctx, c.surface, gan ? c.red : c.blue, 0.22), gan ? c.red : c.ink, 2.2 * c.line)
    ctx.fillStyle = c.text
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(chu, x, y + co * 0.05)
  }
}
export function drawPhu(ctx: Ctx, s: TrangThai, p: Params, view: View): void {
  nenPhang(ctx, view)
  const { width: w, height: h, palette: c } = view
  const co = coChu(view, 24)
  const le = Math.max(8, co * 0.8)
  const tren = chuaNutPhu(view)
  veChuongTrinh(ctx, { x: le, y: tren, w: w - 2 * le, h: h - tren - le }, chuongTrinh(s, p), c, co * 1.1)
}
