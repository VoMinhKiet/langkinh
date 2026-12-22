import type { KeVaChoi } from '../../../../engine/models/keVaChoi.ts'
import type { Params, View } from '../../../../engine/models/types.ts'
import { keoKe, veKe } from '../../../../engine/views/veKeVaChoi.ts'
import type { San, Vat } from '../../../../engine/views/veSan.ts'
import { veKhung } from '../../../../engine/views/veTin.ts'
import { ANH_GOC, anhPhoto, type Canh, CAU_HOI, CHU, CO_ANH, soOSai, TIN } from './model.ts'

function chep(cd: Canh): San {
  const hai = [anhPhoto(cd.lan), ANH_GOC]
  return {
    rieng(ctx, p, s, c) {
      const o = (s * 0.62) / CO_ANH
      hai.forEach((anh, k) => {
        const [xt, yt] = p(k ? 0.73 : 0.27, 0.48)
        const [x0, y0] = [xt - (o * CO_ANH) / 2, yt - (o * CO_ANH) / 2]
        veKhung(ctx, x0 - 6, y0 - 6, o * CO_ANH + 12, o * CO_ANH + 12, 6, c.surface, c.ink, 2.2 * c.line)
        anh.forEach((d, i) => [...d].forEach((v, j) => {
          ctx.fillStyle = v === '#' ? c.ink : v === '+' ? c.yellow : c.surface
          ctx.fillRect(x0 + j * o, y0 + i * o, o + 0.4, o + 0.4)
          if (v === ANH_GOC[i][j]) return
          // Ô sai có dấu gạch đỏ, không chỉ báo bằng màu.
          ctx.strokeStyle = c.red
          ctx.lineWidth = 2 * c.line
          ctx.strokeRect(x0 + j * o + 1, y0 + i * o + 1, o - 2, o - 2)
        }))
      })
    },
    vat: [],
    chu: [
      { chu: CHU.giay, x: 0.27, y: 0.07, w: 0.44, dam: true, co: 1.15 },
      { chu: CHU.so, x: 0.73, y: 0.07, w: 0.44, dam: true, co: 1.15 },
      ...hai.map((anh, k) => ({ chu: CHU.sai(soOSai(anh)), x: k ? 0.73 : 0.27, y: 0.91, dam: true, co: 1.2, nen: soOSai(anh) ? ('red' as const) : ('green' as const) })),
    ],
  }
}
function kiem(cd: Canh): San {
  const t = TIN[cd.tin]
  const het = cd.da === 5
  const dat = t.tra.every(([, d]) => d)
  return {
    vat: [
      { k: 'tin', hinh: 'o', x: 0.21, y: 0.32, r: 0.17, rong: 1.1, rk: 0.34, chu: t.ten, mau: het ? (dat ? 'green' : 'red') : 'yellow' },
      { k: 'ban', hinh: 'ban2', x: 0.21, y: 0.76, r: 0.17, net: het ? (dat ? 'cuoi' : 'ngac') : 'vui' },
      ...CAU_HOI.map((q, i): Vat => ({ k: `q${i}`, hinh: 'o', x: 0.67, y: 0.14 + i * 0.235, r: 0.095, rong: 3.4, rk: 0.52, chu: i < cd.da ? `${q}\n${t.tra[i][0]}` : q, mau: i < cd.da ? (t.tra[i][1] ? 'green' : 'red') : 'surface', noi: i === cd.da - 1 })),
      ...CAU_HOI.flatMap((_, i): Vat[] => (i < cd.da ? [{ k: `d${i}`, hinh: t.tra[i][1] ? 'dung' : 'sai', x: 0.955, y: 0.14 + i * 0.235, r: 0.045 }] : [])),
    ],
  }
}
export const san = (cd: Canh): San => (cd.loai === 'chep' ? chep(cd) : kiem(cd))
export const draw = (ctx: CanvasRenderingContext2D, s: KeVaChoi<Canh>, _p: Params, view: View): void => veKe(ctx, s, view, san)
export const keo = keoKe<Canh>(san)
