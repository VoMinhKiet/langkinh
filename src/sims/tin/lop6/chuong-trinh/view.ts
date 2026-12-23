import { formatDecimal } from '../../../../engine/models/decimal.ts'
import type { KeVaChoi } from '../../../../engine/models/keVaChoi.ts'
import type { Palette, Params, View } from '../../../../engine/models/types.ts'
import { keoKe, veKe, vePhuKe } from '../../../../engine/views/veKeVaChoi.ts'
import type { San, Vat } from '../../../../engine/views/veSan.ts'
import { phaMau } from '../../../../engine/views/drawing.ts'
import { veThanMeo } from '../../../../engine/views/veDoVat.ts'
import { giaySang, veBongDat, veHopXien } from '../../../../engine/views/veKhoiXien.ts'
import { chuVua, veKhung } from '../../../../engine/views/veTin.ts'
import { BANG_QUAY, type Canh, type Quay } from './model.ts'

type Ctx = CanvasRenderingContext2D

/** Quầy có mái che sọc, thiệp bày thành xấp 5 tấm trên mặt quầy. */
function veQuay(ctx: Ctx, x: number, y: number, w: number, h: number, q: Quay, c0: Palette): void {
  const c = giaySang(ctx, c0)
  const [mat, mai] = [y + h * 0.62, y + h * 0.2]
  ctx.strokeStyle = c.ink
  // Hai cột đỡ mái.
  for (const t of [0.05, 0.92]) veKhung(ctx, x + w * t, mai, w * 0.03, mat - mai, 1, phaMau(ctx, c.yellow, c.red, 0.45), c.ink, 1.6 * c.line)
  // Thiệp: tối đa 12 xấp, xấp cuối có thể chưa đủ 5 tấm.
  const xap = Math.min(12, Math.ceil(q.tam / 5))
  const cot = Math.min(6, Math.max(1, xap))
  const o = (w * 0.8) / 6
  for (let i = 0; i < xap; i++) {
    const [hg, ct] = [Math.floor(i / 6), i % 6]
    const so = Math.min(5, q.tam - i * 5)
    const [tx, ty] = [x + w / 2 + (ct - (cot - 1) / 2) * o - o * 0.4, mat - hg * h * 0.17]
    for (let k = 0; k < so; k++) veKhung(ctx, tx + (k % 2) * 1.5, ty - (k + 1) * h * 0.03, o * 0.8, h * 0.03 + 1.5, 1.5, phaMau(ctx, [c.red, c.blue, c.green, c.yellow][(i + k) % 4], c.surface, 0.35), c.ink, 1.1 * c.line)
  }
  // Mặt quầy và thân quầy.
  veHopXien(ctx, x, mat, w, h * 0.38, h * 0.07, phaMau(ctx, c.yellow, c.red, 0.4), c)
  veKhung(ctx, x + w * 0.1, mat + h * 0.09, w * 0.8, h * 0.2, 5, phaMau(ctx, c.surface, c.yellow, 0.2), c.ink, 1.5 * c.line)
  ctx.fillStyle = c.text
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  chuVua(ctx, BANG_QUAY, x + w / 2, mat + h * 0.195, w * 0.74, h * 0.15, c.font, true)
  // Mái sọc, mép dưới lượn sóng.
  const n = 7
  const s = (w * 1.08) / n
  for (let i = 0; i < n; i++) {
    const sx = x - w * 0.04 + i * s
    ctx.fillStyle = i % 2 ? c.surface : c.red
    ctx.lineWidth = 1.8 * c.line
    ctx.beginPath()
    ctx.moveTo(sx + (x + w / 2 - sx) * 0.12, y)
    ctx.lineTo(sx + s + (x + w / 2 - sx - s) * 0.12, y)
    ctx.lineTo(sx + s, mai)
    ctx.arc(sx + s / 2, mai, s / 2, 0, Math.PI)
    ctx.closePath()
    ctx.fill()
    ctx.stroke()
  }
}
/** Lọ thủy tinh đựng tiền quỹ; vạch đứt là số tiền cần có. */
function veLo(ctx: Ctx, x: number, y: number, w: number, h: number, q: Quay, c0: Palette, co: number): void {
  const c = giaySang(ctx, c0)
  veBongDat(ctx, x + w / 2, y + h, w * 0.6, c)
  veKhung(ctx, x, y, w, h, w * 0.2, phaMau(ctx, c.surface, c.sky, 0.35), null)
  ctx.save()
  ctx.beginPath()
  ctx.roundRect(x, y, w, h, w * 0.2)
  ctx.clip()
  const yTien = y + h * (1 - q.day)
  ctx.fillStyle = phaMau(ctx, c.yellow, c.surface, 0.25)
  ctx.fillRect(x, yTien, w, h)
  const r = w * 0.13
  ctx.strokeStyle = phaMau(ctx, c.yellow, c.ink, 0.45)
  ctx.lineWidth = 1.4 * c.line
  for (let hg = 0, yy = y + h - r; yy - r * 0.6 > yTien; yy -= r * 1.5, hg++) {
    for (let xx = x + (hg % 2 ? r : 0); xx < x + w + r; xx += r * 2) {
      ctx.fillStyle = c.yellow
      ctx.beginPath()
      ctx.arc(xx, yy, r, 0, Math.PI * 2)
      ctx.fill()
      ctx.stroke()
    }
  }
  ctx.restore()
  veKhung(ctx, x, y, w, h, w * 0.2, null, c.ink, 2.4 * c.line)
  veKhung(ctx, x + w * 0.08, y - h * 0.09, w * 0.84, h * 0.11, 3, phaMau(ctx, c.accent, c.surface, 0.3), c.ink, 2 * c.line)
  veKhung(ctx, x + w * 0.12, y + h * 0.12, w * 0.07, h * 0.5, 3, c.surface, null)
  if (!q.vach) return
  const yV = y + h * (1 - q.vach.muc)
  ctx.strokeStyle = c.red
  ctx.lineWidth = 3 * c.line
  ctx.setLineDash([6, 4])
  ctx.beginPath()
  ctx.moveTo(x - w * 0.12, yV)
  ctx.lineTo(x + w * 1.12, yV)
  ctx.stroke()
  ctx.setLineDash([])
  const rong = co * 2.6
  veKhung(ctx, x - w * 0.12 - rong, yV - co * 0.75, rong, co * 1.5, 4, phaMau(ctx, c.surface, c.red, 0.2), c.red, 1.8 * c.line)
  ctx.fillStyle = c.text
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  chuVua(ctx, q.vach.chu, x - w * 0.12 - rong / 2, yV + 1, rong * 0.86, co, c.font, true)
}

export function san(cd: Canh): San {
  const m = cd.may
  if (cd.ve) {
    const tl = 0.0052
    const cho = (x: number, y: number) => ({ dx: (x - 50) * tl, dy: -(y + 50) * tl })
    return {
      rieng(ctx, p, s, c) {
        const [x0, y0] = p(0.5, 0.5)
        ctx.strokeStyle = c.red
        ctx.lineCap = 'round'
        ctx.lineWidth = 5 * c.line
        for (const [a, b, d, e] of m.net) {
          const [q, r] = [cho(a, b), cho(d, e)]
          ctx.beginPath()
          ctx.moveTo(x0 + q.dx * s, y0 + q.dy * s)
          ctx.lineTo(x0 + r.dx * s, y0 + r.dy * s)
          ctx.stroke()
        }
      },
      vat: [{ k: 'meo', hinh: 'meo', x: 0.5, y: 0.5, ...cho(m.x, m.y), r: 0.11 }],
    }
  }
  const bien = Object.entries(m.bien)
  const q = cd.quay
  return {
    dat: 0.86,
    rieng(ctx, p, s, c, co) {
      if (!q) return
      const [xM, yM] = p(0.13, 0.76)
      veThanMeo(ctx, xM, yM, s * 0.17, c)
      const [x1, y1] = p(0.29, 0.44)
      const [x2, y2] = p(0.68, 0.93)
      veQuay(ctx, x1, y1, x2 - x1, y2 - y1, q, c)
      const [xL, yL] = p(0.87, 0.58)
      const [, day] = p(0, 0.93)
      const wL = Math.min(s * 0.3, p(0.2, 0)[0])
      veLo(ctx, xL - wL / 2, yL, wL, day - yL, q, c, co)
    },
    vat: [
      { k: 'meo', hinh: 'meo', x: 0.13, y: 0.76, dy: -0.165, r: 0.15 },
      ...(q?.day ? [{ k: 'xu', hinh: 'tien', x: 0.87, y: 0.47, r: 0.055, tu: 'meo' } as Vat] : []),
      ...(q?.du ? [{ k: 's1', hinh: 'sao', x: 0.77, y: 0.5, r: 0.05, tu: 'xu' } as Vat, { k: 's2', hinh: 'sao', x: 0.96, y: 0.46, r: 0.05, tu: 'xu' } as Vat] : []),
      ...bien.map(([ten, gt], i): Vat => ({ k: `b${ten}`, hinh: 'o', x: 0.36 + i * 0.255, y: 0.08, r: 0.062, rk: 0.23, chu: `${ten}: ${typeof gt === 'number' ? formatDecimal(gt, 0) : gt}`, mau: 'accent' })),
    ],
    thoai: m.noi ? [{ k: 'meo', chu: m.noi, x: 0.38, y: 0.29, w: 0.58 }] : [],
  }
}
export const draw = (ctx: CanvasRenderingContext2D, s: KeVaChoi<Canh>, _p: Params, view: View): void => veKe(ctx, s, view, san)
export const drawPhu = vePhuKe
export const keo = keoKe<Canh>(san)
