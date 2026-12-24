import type { KeVaChoi } from '../../../../engine/models/keVaChoi.ts'
import type { Palette, Params, View } from '../../../../engine/models/types.ts'
import { veBieuTuong } from '../../../../engine/views/bieuTuong.ts'
import { drawArrow, phaMau } from '../../../../engine/views/drawing.ts'
import { chuVua, coTo, nenPhang, phongChu, veKhung } from '../../../../engine/views/veTin.ts'
import { type Anh, ANH, type Canh, cao, catAnh, chinhSang, CHU, LOP, rong, TEN_LOP, THU_TU, xoayAnh } from './model.ts'

type Ctx = CanvasRenderingContext2D
const xam = (ctx: Ctx, v: number, c: Palette) => phaMau(ctx, c.ink, c.surface, v / 255)

function veAnh(ctx: Ctx, a: Anh, x: number, y: number, o: number, c: Palette, so = false): void {
  const [w, h] = [rong(a) * o, cao(a) * o]
  a.forEach((d, i) => d.forEach((v, j) => {
    ctx.fillStyle = xam(ctx, v, c)
    ctx.fillRect(x + j * o, y + i * o, o + 0.5, o + 0.5)
  }))
  if (so) {
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    phongChu(ctx, c, o * 0.42, true)
    a.forEach((d, i) => d.forEach((v, j) => {
      ctx.fillStyle = v > 128 ? c.ink : c.surface
      ctx.fillText(String(v), x + (j + 0.5) * o, y + (i + 0.52) * o)
    }))
  }
  veKhung(ctx, x, y, w, h, 0, null, c.ink, 2.2 * c.line)
}
export function draw(ctx: Ctx, _s: KeVaChoi<Canh>, p: Params, view: View): void {
  nenPhang(ctx, view)
  if (p.buoc === 0) veLop(ctx, p, view)
  else if (p.buoc === 1) veCat(ctx, p, view)
  else veSang(ctx, p, view)
}
/** Nội dung của một lớp vẽ trong khung (x, y, w, h). */
function noiLop(ctx: Ctx, ten: (typeof LOP)[number], x: number, y: number, w: number, h: number, c: Palette): void {
  if (ten === 'nen') {
    ctx.fillStyle = phaMau(ctx, c.surface, c.blue, 0.4)
    ctx.fillRect(x, y, w, h * 0.7)
    ctx.fillStyle = phaMau(ctx, c.surface, c.green, 0.7)
    ctx.fillRect(x, y + h * 0.7, w, h * 0.3)
    veBieuTuong(ctx, 'nang', x + w * 0.84, y + h * 0.2, h * 0.13, c)
  } else if (ten === 'meo') veBieuTuong(ctx, 'meo', x + w * 0.5, y + h * 0.52, h * 0.3, c)
  else {
    ctx.fillStyle = c.red
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    chuVua(ctx, CHU.ten, x + w / 2, y + h * 0.72, w * 0.9, h * 0.2, c.font, true)
  }
}
function veLop(ctx: Ctx, p: Params, view: View): void {
  const { width: w, height: h, palette: c } = view
  const co = coTo(view)
  const tt = THU_TU[p.lop]
  const hien = (t: string) => t !== 'meo' || p.an === 1
  // Bên trái: ba tờ xếp chồng lệch nhau, tờ trên cùng ở trước. Bên phải: ảnh ghép.
  const [wT, hT] = [Math.min(w * 0.24, h * 0.42), Math.min(w * 0.24, h * 0.42) * 0.7]
  const x0 = w * 0.05
  const buoc = Math.min((h * 0.9 - hT) / 2, hT * 1.12)
  const y0 = (h - hT - buoc * 2) / 2
  const wP = Math.min(w * 0.44, h * 1.1)
  // Vẽ từ tờ dưới cùng lên: mỗi tờ là một tấm phim nằm nghiêng, chồng lên nhau theo chiều cao.
  const nghieng = 0.42
  for (const [t, i] of tt.map((t, i) => [t, i] as const).reverse()) {
    const y = y0 + i * buoc
    ctx.save()
    ctx.translate(x0, y)
    ctx.transform(1, 0, -nghieng, 1, nghieng * hT, 0)
    veKhung(ctx, 4, 7, wT, hT, 2, phaMau(ctx, c.ink, c.surface, 0.45), null)
    ctx.globalAlpha = hien(t) ? (t === 'nen' ? 1 : 0.88) : 0.3
    veKhung(ctx, 0, 0, wT, hT, 2, c.surface, null)
    ctx.globalAlpha = hien(t) ? 1 : 0.3
    ctx.save()
    ctx.beginPath()
    ctx.rect(0, 0, wT, hT)
    ctx.clip()
    noiLop(ctx, t, 0, 0, wT, hT, c)
    ctx.restore()
    veKhung(ctx, 0, 0, wT, hT, 2, null, c.ink, 2 * c.line)
    ctx.restore()
    ctx.fillStyle = c.text
    ctx.textAlign = 'left'
    ctx.textBaseline = 'middle'
    chuVua(ctx, `${i + 1}. ${TEN_LOP[t]}`, x0 + wT + nghieng * hT * 0.5 + co * 0.6, y + hT / 2, w * 0.95 - wP - x0 - wT - nghieng * hT * 0.5 - co * 0.6, co, c.font, true)
  }
  const hP = wP * 0.7
  const [xP, yP] = [w * 0.97 - wP, (h - hP) / 2 + co * 0.6]
  ctx.save()
  ctx.beginPath()
  ctx.rect(xP, yP, wP, hP)
  ctx.clip()
  for (const t of [...tt].reverse()) if (hien(t)) noiLop(ctx, t, xP, yP, wP, hP, c)
  ctx.restore()
  veKhung(ctx, xP, yP, wP, hP, 2, null, c.ink, 2.6 * c.line)
  ctx.fillStyle = c.text
  ctx.textAlign = 'center'
  chuVua(ctx, CHU.ket, xP + wP / 2, yP - co * 0.9, wP, co * 1.1, c.font, true)
}
function veCat(ctx: Ctx, p: Params, view: View): void {
  const { width: w, height: h, palette: c } = view
  const co = coTo(view)
  const kq = xoayAnh(catAnh(ANH, p.trai, p.phai), p.xoay)
  const o = Math.min((w * 0.92) / 38, (h - co * 5) / 16)
  const yT = h / 2 - co * 0.2
  /** Hai chú thích cùng một hàng, ngay dưới ảnh cao hơn. */
  const yNhan = Math.min(h - co, yT + (Math.max(12, cao(kq)) / 2) * o + co * 1.3)
  const nhan = (chu: string, x: number, y: number) => {
    ctx.fillStyle = c.text
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    phongChu(ctx, c, co * 1.05, true)
    ctx.fillText(chu, x, y)
  }
  // Ảnh gốc bên trái, phần sẽ bị cắt bị gạch chéo và mờ đi.
  const [xA, yA] = [w * 0.27 - 8 * o, yT - 6 * o]
  veAnh(ctx, ANH, xA, yA, o, c)
  for (const [x, so] of [[xA, p.trai], [xA + (16 - p.phai) * o, p.phai]] as const) {
    if (!so) continue
    ctx.save()
    ctx.beginPath()
    ctx.rect(x, yA, so * o, 12 * o)
    ctx.clip()
    ctx.fillStyle = c.surface
    ctx.globalAlpha = 0.65
    ctx.fillRect(x, yA, so * o, 12 * o)
    ctx.globalAlpha = 1
    ctx.strokeStyle = c.red
    ctx.lineWidth = 2 * c.line
    ctx.beginPath()
    for (let k = -12; k < 16; k++) {
      ctx.moveTo(x + k * o * 1.2, yA + 12 * o)
      ctx.lineTo(x + k * o * 1.2 + 12 * o, yA)
    }
    ctx.stroke()
    ctx.restore()
  }
  nhan(`${CHU.nguyen}: ${rong(ANH)} × ${cao(ANH)}`, w * 0.27, yNhan)
  const [xB, yB] = [w * 0.75 - (rong(kq) * o) / 2, yT - (cao(kq) * o) / 2]
  veAnh(ctx, kq, xB, yB, o, c)
  nhan(`${CHU.sau}: ${rong(kq)} × ${cao(kq)}`, w * 0.75, yNhan)
  drawArrow(ctx, w * 0.27 + 8.6 * o, yT, w * 0.75 - 8.6 * o, yT, c.accent, 3.4 * c.line)
}
function veSang(ctx: Ctx, p: Params, view: View): void {
  const { width: w, height: h, palette: c } = view
  const co = coTo(view)
  const o = Math.min((w * 0.46) / 16, (h - co * 3) / 12)
  const y = (h - 12 * o) / 2 + co * 0.8
  const sau = ANH.map((d) => d.map((v) => chinhSang(v, p.sang, p.tuong)))
  ctx.fillStyle = c.text
  ;[ANH, sau].forEach((a, k) => {
    const x = w * (k ? 0.745 : 0.255) - 8 * o
    veAnh(ctx, a, x, y, o, c, o >= 17)
    ctx.fillStyle = c.text
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    phongChu(ctx, c, co * 1.1, true)
    ctx.fillText(k ? CHU.sau : CHU.truoc, x + 8 * o, y - co)
  })
}
