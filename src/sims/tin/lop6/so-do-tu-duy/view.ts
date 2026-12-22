import type { KeVaChoi } from '../../../../engine/models/keVaChoi.ts'
import type { Params, View } from '../../../../engine/models/types.ts'
import { keoKe, veKe } from '../../../../engine/views/veKeVaChoi.ts'
import type { MauVat, NoiVat, San, Vat } from '../../../../engine/views/veSan.ts'
import { batNhanh, type Canh, CHU_DE, DOAN, NHANH } from './model.ts'

const CHO = [
  { x: 0.29, y: 0.23, con: [[0.09, 0.12], [0.09, 0.34]] },
  { x: 0.71, y: 0.23, con: [[0.91, 0.12], [0.91, 0.34]] },
  { x: 0.71, y: 0.77, con: [[0.91, 0.66], [0.91, 0.88]] },
  { x: 0.29, y: 0.77, con: [[0.09, 0.66], [0.09, 0.88]] },
]
const MAU: MauVat[] = ['blue', 'green', 'red', 'particle2']

export function san(cd: Canh): San {
  if (cd.van) return { vat: [], chu: [{ chu: DOAN, x: 0.5, y: 0.5, w: 0.86, co: 1.3, nen: 'surface' }] }
  const vat: Vat[] = [{ k: 'tam', hinh: 'o', x: 0.5, y: 0.5, r: 0.115, rong: 1.75, rk: 0.21, chu: CHU_DE, mau: 'yellow', noi: cd.noi === -1 }]
  const noi: NoiVat[] = []
  NHANH.slice(0, cd.so).forEach((n, i) => {
    vat.push({ k: `n${i}`, hinh: 'o', x: CHO[i].x, y: CHO[i].y, r: 0.068, rong: 2.15, rk: 0.18, chu: n.ten, mau: MAU[i], tu: 'tam', noi: cd.noi === i })
    noi.push({ a: 'tam', b: `n${i}`, dam: true, mau: MAU[i] })
    if (!(cd.mo & (1 << i))) return
    n.con.forEach((t, j) => {
      const [x, y] = CHO[i].con[j]
      vat.push({ k: `c${i}${j}`, hinh: 'o', x, y, r: 0.07, rong: 1.95, rk: 0.165, chu: t, mau: 'surface', tu: `n${i}` })
      noi.push({ a: `n${i}`, b: `c${i}${j}`, mau: MAU[i] })
    })
  })
  return { vat, noi }
}
export const draw = (ctx: CanvasRenderingContext2D, s: KeVaChoi<Canh>, _p: Params, view: View): void => veKe(ctx, s, view, san)
export const keo = keoKe<Canh>(san, (p, k, cd) => (cd.cham && /^n\d$/.test(k) ? { ...p, mo: batNhanh(p.mo, Number(k[1])) } : null))
