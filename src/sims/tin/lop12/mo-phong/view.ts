import { formatDecimal } from '../../../../engine/models/decimal.ts'
import type { KeVaChoi } from '../../../../engine/models/keVaChoi.ts'
import type { Params, View } from '../../../../engine/models/types.ts'
import { mauChu, phaMau } from '../../../../engine/views/drawing.ts'
import { keoKe, veKe, vePhuKe } from '../../../../engine/views/veKeVaChoi.ts'
import type { San, Vat } from '../../../../engine/views/veSan.ts'
import { chuVua, phongChu, veKhung } from '../../../../engine/views/veTin.ts'
import { type Canh, CHU, COT_LOP } from './model.ts'

const NHIEU = 24
const san = (p: Params) => (cd: Canh): San => {
  if (cd.loai === 'cang') {
    const vat: Vat[] = []
    for (let q = 0; q < p.quay; q++) vat.push({ k: `q${q}`, hinh: 'o', x: 0.91, y: (q + 0.5) / p.quay, r: 0.085, rk: 0.15, chu: `${CHU.quay} ${q + 1}`, mau: 'yellow' })
    cd.mua?.forEach((id, q) => vat.push({ k: `n${id}`, hinh: `dau${id % 3 as 0 | 1 | 2}`, x: 0.755, y: (q + 0.5) / p.quay, r: 0.085, net: 'cuoi' }))
    cd.cho?.slice(0, NHIEU).forEach((id, i) => vat.push({ k: `n${id}`, hinh: `dau${id % 3 as 0 | 1 | 2}`, x: 0.63 - (i % 6) * 0.112, y: 0.13 + Math.floor(i / 6) * 0.225, r: 0.078, net: i < 6 ? 'vui' : 'ngac' }))
    const du = (cd.cho?.length ?? 0) - NHIEU
    return { chua: true, vang: true, vat, chu: du > 0 ? [{ chu: `+ ${du} ${CHU.nua}`, x: 0.35, y: 0.95, w: 0.5, dam: true, nen: 'red' }] : [] }
  }
  if (cd.loai === 'benh') {
    const vat: Vat[] = []
    cd.lop!.forEach((v, i) => {
      const [h, k] = [Math.floor(i / COT_LOP), i % COT_LOP]
      const o = { x: 0.5 + (k - (COT_LOP - 1) / 2) * 0.155, y: 0.1 + h * 0.2 }
      vat.push({ k: `b${i}`, hinh: `dau${i % 3 as 0 | 1 | 2}`, ...o, r: 0.076, net: v === 1 || v === 3 ? 'ngac' : v === 2 ? 'cuoi' : 'vui', mo: v === 3 ? 0.35 : 1 })
      if (v) vat.push({ k: `${v === 2 ? 'k' : 'v'}${i}`, hinh: v === 2 ? 'khien' : 'virus', x: o.x, y: o.y, dx: 0.085, dy: -0.035, r: 0.048, mo: v === 3 ? 0.5 : 1 })
    })
    return { chua: true, vang: true, vat }
  }
  const tong = cd.dem!.reduce((a, b) => a + b, 0)
  const ti = cd.dem!.map((d) => (tong ? d / tong : 0))
  const cao = Math.max(0.34, ...ti)
  return {
    chua: true,
    vat: [1, 2, 3, 4, 5, 6].map((m, i) => ({ k: `x${m}`, hinh: 'o', x: 0.13 + i * 0.148, y: 0.92, r: 0.062, rong: 1, chu: String(m) })),
    rieng: (ctx, o, _s, c, co) => {
      const yD = o(0, 0.84)[1]
      const cot = (t: number) => o(0, 0.84 - (t / cao) * 0.72)[1]
      const w = o(0.1, 0)[0]
      ti.forEach((t, i) => {
        const x = o(0.13 + i * 0.148, 0)[0]
        if (t) veKhung(ctx, x - w / 2, cot(t), w, yD - cot(t), 4, phaMau(ctx, c.surface, c.blue, 0.6), c.ink, 2 * c.line)
      })
      const yL = cot(1 / 6)
      ctx.strokeStyle = c.red
      ctx.lineWidth = 3 * c.line
      ctx.setLineDash([8, 6])
      ctx.beginPath()
      ctx.moveTo(o(0.04, 0)[0], yL)
      ctx.lineTo(o(0.97, 0)[0], yL)
      ctx.stroke()
      ctx.setLineDash([])
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.lineJoin = 'round'
      if (tong) ti.forEach((t, i) => {
        const [x, y, chu] = [o(0.13 + i * 0.148, 0)[0], cot(t) - co * 0.75, `${formatDecimal(t * 100, 1)}%`]
        phongChu(ctx, c, Math.min(co, w * 0.36), true)
        ctx.strokeStyle = c.surface
        ctx.lineWidth = 5 * c.line
        ctx.strokeText(chu, x, y)
        ctx.fillStyle = c.text
        ctx.fillText(chu, x, y)
      })
      if (!tong) {
        ctx.fillStyle = mauChu(ctx, c.red, c)
        chuVua(ctx, CHU.ly, o(0.5, 0)[0], yL - co, o(0.8, 0)[0], co * 1.1, c.font, true)
      }
    },
  }
}
export const draw = (ctx: CanvasRenderingContext2D, s: KeVaChoi<Canh>, p: Params, view: View): void => veKe(ctx, s, view, san(p))
export const drawPhu = vePhuKe<Canh>
export const keo = keoKe<Canh>(() => ({ vat: [] }))
