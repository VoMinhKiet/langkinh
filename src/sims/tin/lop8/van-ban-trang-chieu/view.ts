import type { KeVaChoi } from '../../../../engine/models/keVaChoi.ts'
import type { Params, View } from '../../../../engine/models/types.ts'
import { veBieuTuong } from '../../../../engine/views/bieuTuong.ts'
import { phaMau, rongChu } from '../../../../engine/views/drawing.ts'
import { chuVua, coTo, type Khung, nenPhang, phongChu, veKhung } from '../../../../engine/views/veTin.ts'
import { type Canh, CHU, danhSach, DAU_TRANG, DOAN, SO_TRANG, THAN } from './model.ts'
import { veGiay, veVanBan } from '../../../../engine/views/veTrang.ts'

type Ctx = CanvasRenderingContext2D
export function draw(ctx: Ctx, _s: KeVaChoi<Canh>, p: Params, view: View): void {
  nenPhang(ctx, view, p.buoc < 2)
  const { width: w, height: h, palette: c } = view
  const co = coTo(view)
  const le = Math.max(8, h * 0.05)
  if (p.buoc === 2) return baTrang(ctx, p, view)
  if (p.buoc === 3) return banMau(ctx, p, view)
  const rong = Math.min(w - 2 * le, h * 1.9)
  const g: Khung = { x: (w - rong) / 2, y: le, w: rong, h: h - 2 * le }
  veGiay(ctx, g, c)
  const t: Khung = { x: g.x + co * 1.5, y: g.y + co * 1.1, w: g.w - co * 3, h: g.h - co * 2 }
  if (p.buoc === 0) veVanBan(ctx, t, danhSach(p.kieu, p.muc === 1), co * 1.5, c)
  else anhVaChu(ctx, p.bao, t, view)
}
/** Chữ xếp tay từng dòng để thấy chữ chảy quanh ảnh. */
function anhVaChu(ctx: Ctx, bao: number, t: Khung, { palette: c }: View): void {
  const veAnh = (x: number, y: number, r: number) => {
    veKhung(ctx, x - r * 1.35, y - r, r * 2.7, r * 2, 4, phaMau(ctx, c.surface, c.sky, 0.8), c.ink, 2 * c.line)
    veBieuTuong(ctx, 'manHinh', x, y, r * 0.8, c)
  }
  const tu = DOAN.split(' ')
  /** Xếp chữ; trả về false nếu không đủ chỗ. */
  const xep = (co: number, ve: boolean): boolean => {
    phongChu(ctx, c, co)
    ctx.textAlign = 'left'
    ctx.textBaseline = 'middle'
    ctx.fillStyle = c.text
    const cach = rongChu(ctx, ' ')
    const cao = co * 1.5
    const rA = t.h * 0.23
    const oA = { x1: t.x + t.w * 0.5 - rA * 1.35 - co * 0.6, x2: t.x + t.w * 0.5 + rA * 1.35 + co * 0.6, y1: t.y + t.h * 0.42 - rA, y2: t.y + t.h * 0.42 + rA }
    let i = 0
    let y = t.y
    let dong = 0
    while (i < tu.length) {
      const caoDong = bao === 0 && dong === 1 ? rA * 2 + co * 0.3 : cao
      // Ảnh nằm cùng dòng: chiếm chỗ đầu dòng thứ hai như một chữ rất to, chữ đứng ở chân ảnh.
      let doan: [number, number][] = [[t.x, t.x + t.w]]
      if (bao === 0 && dong === 1) {
        doan = [[t.x + rA * 2.7 + cach * 2, t.x + t.w]]
        if (ve) veAnh(t.x + rA * 1.35, y + rA, rA)
        ctx.fillStyle = c.text
        phongChu(ctx, c, co)
        ctx.textAlign = 'left'
        ctx.textBaseline = 'middle'
      }
      if (bao === 1 && y + cao > oA.y1 && y < oA.y2) doan = [[t.x, oA.x1], [oA.x2, t.x + t.w]]
      for (const [a, b] of doan) {
        let x = a
        while (i < tu.length) {
          const wT = rongChu(ctx, tu[i])
          if (x + wT > b) break
          if (ve) ctx.fillText(tu[i], x, bao === 0 && dong === 1 ? y + caoDong - cao / 2 : y + cao / 2)
          x += wT + cach
          i++
        }
      }
      y += caoDong
      dong++
      if (y > t.y + t.h + 1 || dong > 40) return i >= tu.length && y <= t.y + t.h + 1
    }
    return true
  }
  const co0 = Math.min(t.w / 24, t.h / 8)
  let co = co0
  while (co > 6 && !xep(co, false)) co *= 0.95
  const rA = t.h * 0.23
  const [xA, yA] = [t.x + t.w * 0.5, t.y + t.h * 0.42]
  if (bao === 2) {
    ctx.save()
    ctx.globalAlpha = 0.35
    veAnh(xA, yA, rA)
    ctx.restore()
  }
  xep(co, true)
  if (bao === 1 || bao === 3) veAnh(xA, yA, rA)
}
function baTrang(ctx: Ctx, p: Params, view: View): void {
  const { width: w, height: h, palette: c } = view
  const co = coTo(view)
  const cao = Math.min(h * 0.88, ((w * 0.9) / SO_TRANG) * 1.3)
  const rong = Math.min(cao * 0.8, (w * 0.92) / SO_TRANG)
  const khe = Math.min(co * 1.6, (w - rong * SO_TRANG) / (SO_TRANG + 1))
  const x0 = (w - rong * SO_TRANG - khe * (SO_TRANG - 1)) / 2
  const y0 = (h - cao) / 2
  for (let i = 0; i < SO_TRANG; i++) {
    const g: Khung = { x: x0 + i * (rong + khe), y: y0, w: rong, h: cao }
    veGiay(ctx, g, c)
    const dai = cao * 0.13
    ctx.fillStyle = phaMau(ctx, c.surface, c.yellow, 0.4)
    ctx.fillRect(g.x + 2, g.y + 2, rong - 4, dai)
    if (p.so) ctx.fillRect(g.x + 2, g.y + cao - dai - 2, rong - 4, dai)
    ctx.fillStyle = c.text
    ctx.textBaseline = 'middle'
    ctx.textAlign = 'center'
    chuVua(ctx, DAU_TRANG[p.ghi], g.x + rong / 2, g.y + dai / 2 + 2, rong * 0.92, co, c.font, true)
    if (p.so) {
      ctx.textAlign = p.so === 1 ? 'center' : 'right'
      chuVua(ctx, String(i + 1), p.so === 1 ? g.x + rong / 2 : g.x + rong * 0.92, g.y + cao - dai / 2 - 2, rong * 0.5, co * 1.2, c.font, true)
    }
    ctx.textAlign = 'left'
    chuVua(ctx, THAN[i], g.x + rong * 0.08, g.y + dai + cao * 0.09, rong * 0.84, co * 1.05, c.font, true)
    ctx.strokeStyle = phaMau(ctx, c.surface, c.ink, 0.35)
    ctx.lineWidth = Math.max(2, cao * 0.012)
    ctx.beginPath()
    for (let k = 0; k < 7; k++) {
      const y = g.y + dai + cao * (0.2 + k * 0.075)
      ctx.moveTo(g.x + rong * 0.08, y)
      ctx.lineTo(g.x + rong * (k % 3 === 2 ? 0.6 : 0.92), y)
    }
    ctx.stroke()
  }
}
function banMau(ctx: Ctx, p: Params, view: View): void {
  const { width: w, height: h, palette: c } = view
  const cao = Math.min(h * 0.88, w * 0.56)
  const g: Khung = { x: (w - cao * 1.55) / 2, y: (h - cao) / 2, w: cao * 1.55, h: cao }
  veGiay(ctx, g, c)
  const m = p.mau
  if (m) {
    ctx.fillStyle = phaMau(ctx, c.surface, c.blue, 0.22)
    ctx.fillRect(g.x + 1, g.y + 1, g.w - 2, g.h - 2)
    ctx.fillStyle = c.blue
    ctx.fillRect(g.x + 1, g.y + 1, g.w - 2, g.h * 0.2)
    ctx.fillStyle = c.yellow
    ctx.fillRect(g.x + 1, g.y + g.h * 0.2, g.w - 2, g.h * 0.03)
  }
  ctx.textBaseline = 'middle'
  ctx.textAlign = 'center'
  ctx.fillStyle = m ? c.surface : c.text
  chuVua(ctx, m === 2 ? CHU.mauCo[0] : CHU.trong, g.x + g.w / 2, g.y + g.h * 0.105, g.w * 0.9, cao * 0.1, c.font, true)
  ctx.fillStyle = c.text
  if (m < 2) {
    ctx.strokeStyle = c.muted
    ctx.lineWidth = 1.8 * c.line
    ctx.setLineDash([6, 6])
    ctx.strokeRect(g.x + g.w * 0.08, g.y + g.h * 0.32, g.w * 0.84, g.h * 0.56)
    ctx.setLineDash([])
    ctx.fillStyle = c.muted
    chuVua(ctx, CHU.goiY[0], g.x + g.w / 2, g.y + g.h * 0.6, g.w * 0.7, cao * 0.065, c.font)
    return
  }
  ctx.textAlign = 'left'
  CHU.mauCo.slice(1).forEach((t, i) => chuVua(ctx, t, g.x + g.w * 0.08, g.y + g.h * (0.4 + i * 0.17), g.w * 0.5, cao * 0.07, c.font, true))
  veKhung(ctx, g.x + g.w * 0.62, g.y + g.h * 0.34, g.w * 0.31, g.h * 0.5, 6, c.surface, c.ink, 2 * c.line)
  veBieuTuong(ctx, 'nhom', g.x + g.w * 0.775, g.y + g.h * 0.59, g.h * 0.19, c)
}
