import { type BaiPython, buocDang } from '../../../../engine/models/python/baiPython.ts'
import type { Palette, Params, View } from '../../../../engine/models/types.ts'
import { phaMau } from '../../../../engine/views/drawing.ts'
import { veHaiThe } from '../../../../engine/views/veCanhPython.ts'
import { veMaPython, vePython } from '../../../../engine/views/vePython.ts'
import { chuVua, type Khung, veKhung } from '../../../../engine/views/veTin.ts'
import { BUOC, CHU, dapAn, gio, nTang, O_LON, soCham } from './model.ts'

export function draw(ctx: CanvasRenderingContext2D, s: BaiPython, p: Params, view: View): void {
  const c = view.palette
  const ra = buocDang(s).ra.trim()
  vePython(ctx, s, view, {
    ngang: p.buoc === BUOC.gio ? 0.42 : 0.55,
    canh: {
      phan: p.buoc === BUOC.dung ? 0.32 : 0.46,
      ve: (k, co) => {
        if (p.buoc === BUOC.dung) veHaiThe(ctx, k, { trai: { nhan: CHU.mong, gt: String(dapAn(p.n)) }, phai: { nhan: CHU.ra, gt: ra || '…' }, khop: ra ? Number(ra) === dapAn(p.n) : undefined }, c, co)
        else if (p.buoc === BUOC.dem) veChamO(ctx, k, p.n, p.kieu ? p.n : 1, soCham(s), c, co)
        else if (p.buoc === BUOC.tang) {
          const n = nTang(s)
          const w = k.w * 0.46
          veChamO(ctx, { ...k, w }, n || 1, 1, n, c, co, CHU.n)
          veChamO(ctx, { ...k, x: k.x + k.w - w, w }, n || 1, n || 1, n * n, c, co, CHU.nn)
        } else veBaThe(ctx, k, gio(s, p), c, co)
      },
    },
  })
}
/** Lưới chấm: `cot` cột, `hang` hàng, `da` chấm đã hiện. */
function veChamO(ctx: CanvasRenderingContext2D, k: Khung, cot: number, hang: number, da: number, c: Palette, co: number, ten = ''): void {
  const hChu = co * 1.6
  const o = Math.min(k.w / cot, (k.h - hChu) / hang, co * 2.2)
  const x0 = k.x + (k.w - o * cot) / 2
  const y0 = k.y + hChu + (k.h - hChu - o * hang) / 2
  for (let i = 0; i < cot * hang; i++) {
    ctx.beginPath()
    ctx.arc(x0 + ((i % cot) + 0.5) * o, y0 + (Math.floor(i / cot) + 0.5) * o, o * 0.38, 0, Math.PI * 2)
    ctx.fillStyle = i < da ? (i === da - 1 && !ten ? c.yellow : c.green) : c.surface
    ctx.fill()
    if (o > 8) {
      ctx.strokeStyle = i < da ? c.ink : c.muted
      ctx.lineWidth = 1.5 * c.line
      ctx.stroke()
    }
  }
  ctx.fillStyle = c.text
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  chuVua(ctx, ten ? `${ten} = ${da}` : CHU.cham(da), k.x + k.w / 2, k.y + hChu * 0.45, k.w, co * 1.2, c.font, true)
}
function veBaThe(ctx: CanvasRenderingContext2D, k: Khung, gt: readonly string[], c: Palette, co: number): void {
  const w = k.w / 3
  const h = Math.min(k.h * 0.92, co * 5.4)
  const y = k.y + (k.h - h) / 2
  gt.forEach((t, i) => {
    veKhung(ctx, k.x + i * w + w * 0.05, y, w * 0.9, h, 12, phaMau(ctx, c.surface, [c.green, c.yellow, c.red][i], 0.5), c.ink, 2.2 * c.line)
    ctx.fillStyle = c.text
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    chuVua(ctx, O_LON[i], k.x + (i + 0.5) * w, y + h * 0.28, w * 0.8, co * 1.5, c.font, true)
    chuVua(ctx, t, k.x + (i + 0.5) * w, y + h * 0.68, w * 0.82, co * 1.2, c.font, true)
  })
}
export const drawPhu = (ctx: CanvasRenderingContext2D, s: BaiPython, _p: Params, view: View): void => veMaPython(ctx, s, view)
