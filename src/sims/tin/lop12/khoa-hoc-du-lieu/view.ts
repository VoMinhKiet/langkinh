import { formatDecimal } from '../../../../engine/models/decimal.ts'
import type { KeVaChoi } from '../../../../engine/models/keVaChoi.ts'
import type { Params, View } from '../../../../engine/models/types.ts'
import { phaMau } from '../../../../engine/views/drawing.ts'
import { keoKe, veKe, vePhuKe } from '../../../../engine/views/veKeVaChoi.ts'
import type { San, Vat } from '../../../../engine/views/veSan.ts'
import { chuVua, veKhung } from '../../../../engine/views/veTin.ts'
import { type Canh, CHU, PHAN } from './model.ts'

const san = (p: Params) => (cd: Canh): San => {
  if (cd.loai === 'tong' && cd.bang) return { chua: true, vat: [], bang: [{ ...cd.bang, x: 0.04, y: 0.05, w: 0.92, h: 0.9 }] }
  if (cd.loai === 'may') {
    const [xong, lam] = [cd.daXong ?? 0, cd.dangLam ?? 0]
    const m = p.may
    const hai = m > 6
    const vat: Vat[] = []
    const cho = (i: number) => {
      const [hang, n] = hai ? [i < Math.ceil(m / 2) ? 0 : 1, 0] : [0, 0]
      const cot = hai ? (hang ? i - Math.ceil(m / 2) : i) : i
      const so_ = hai ? (hang ? Math.floor(m / 2) : Math.ceil(m / 2)) : m
      return { x: 0.5 + ((cot - (so_ - 1) / 2) * 0.92) / Math.max(so_, 3), y: (hai ? 0.44 + hang * 0.34 : 0.58) + n }
    }
    const r = hai ? 0.085 : m > 4 ? 0.1 : 0.13
    for (let i = 0; i < m; i++) vat.push({ k: `m${i}`, hinh: 'mayTinh', ...cho(i), r, net: cd.gio === 0 ? 'vui' : i < lam ? 'cuoi' : 'ngu', nhan: hai ? undefined : `${CHU.ten} ${i + 1}` })
    for (let i = 0; i < PHAN; i++) {
      const o = { k: `p${i}`, hinh: 'tep' as const, r: 0.05 }
      if (i < xong) vat.push({ ...o, x: 0.06 + (i * 0.88) / (PHAN - 1), y: 0.13, mau: 'green' })
      else if (i < xong + lam) {
        const q = cho(i - xong)
        vat.push({ ...o, x: q.x, y: q.y, dy: -r * 1.35, r: 0.055, mau: 'yellow' })
      } else vat.push({ ...o, x: 0.06 + (i * 0.88) / (PHAN - 1), y: 0.13 })
    }
    return { chua: true, vat }
  }
  const muc = cd.muc ?? 0
  if (cd.bang) return { chua: true, vat: [{ k: 'ban', hinh: 'ban1', x: 0.12, y: 0.66, r: 0.17, net: 'vui' }], bang: [{ ...cd.bang, x: 0.27, y: 0.05, w: 0.7, h: 0.9 }] }
  if (cd.cot) {
    const to = Math.max(...cd.cot.map((q) => q.v))
    return {
      vat: [
        { k: 'ban', hinh: 'ban1', x: 0.12, y: 0.66, r: 0.17, net: 'cuoi' },
        ...(muc === 5 ? [{ k: 'banh', hinh: 'banh' as const, x: 0.88, y: 0.5, r: 0.13, nhan: `${Math.round(cd.cot[p.mai].v)}` }] : []),
      ],
      chu: [{ chu: CHU.hinh, x: 0.52, y: 0.1, w: 0.6, dam: true }, ...cd.cot.map((q, i) => ({ chu: q.ten, x: 0.4 + i * 0.24, y: 0.93, w: 0.23, dam: true }))],
      rieng: (ctx, o, _s, c, co) =>
        cd.cot!.forEach((q, i) => {
          const [x, y1] = o(0.4 + i * 0.24, 0.86)
          const [, y0] = o(0, 0.86 - (q.v / to) * 0.6)
          const w = o(0.15, 0)[0]
          veKhung(ctx, x - w / 2, y0, w, y1 - y0, 6, phaMau(ctx, c.surface, i ? c.blue : c.yellow, 0.7), muc === 5 && i === p.mai ? c.red : c.ink, (muc === 5 && i === p.mai ? 4 : 2.2) * c.line)
          ctx.fillStyle = c.text
          ctx.textAlign = 'center'
          ctx.textBaseline = 'middle'
          chuVua(ctx, formatDecimal(q.v, 1), x, y0 + co * 1.1, w, co * 1.2, c.font, true)
        }),
    }
  }
  return {
    vat: [{ k: 'ban', hinh: 'ban1', x: 0.3, y: 0.6, r: 0.22, net: 'ngac' }, { k: 'banh', hinh: 'banh', x: 0.68, y: 0.6, r: 0.18, nhan: '?' }],
    dat: 0.86,
    chu: [{ chu: CHU.canTin, x: 0.5, y: 0.12, co: 1.3, dam: true, nen: 'yellow' }],
  }
}
export const draw = (ctx: CanvasRenderingContext2D, s: KeVaChoi<Canh>, p: Params, view: View): void => veKe(ctx, s, view, san(p))
export const drawPhu = vePhuKe<Canh>
export const keo = keoKe<Canh>(san({}))
