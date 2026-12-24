import type { KeVaChoi } from '../../../../engine/models/keVaChoi.ts'
import type { Params, View } from '../../../../engine/models/types.ts'
import { phaMau, rongChu } from '../../../../engine/views/drawing.ts'
import { keoKe, veKe } from '../../../../engine/views/veKeVaChoi.ts'
import type { MauVat, San, Vat } from '../../../../engine/views/veSan.ts'
import { chuVua, phongChu } from '../../../../engine/views/veTin.ts'
import { BAN, type Canh, CHU, motNgay } from './model.ts'

/** Chỗ đứng của mười hai bạn, theo cột từ trái sang phải. */
const CHO = [[0.08, 0.5], [0.29, 0.2], [0.29, 0.5], [0.29, 0.8], [0.5, 0.1], [0.5, 0.36], [0.5, 0.63], [0.5, 0.89], [0.71, 0.2], [0.71, 0.5], [0.71, 0.8], [0.92, 0.5]]

function lan(cd: Canh): San {
  const biet = (i: number) => cd.doc[i] >= 0 && cd.doc[i] <= cd.vong
  return {
    vat: [
      ...CHO.map(([x, y], i): Vat => ({ k: `b${i}`, hinh: (['dau0', 'dau1', 'dau2'] as const)[i % 3], x, y, r: 0.075, net: biet(i) ? 'cuoi' : 'ngu', mo: biet(i) ? 1 : 0.45, nhan: i ? undefined : CHU.an })),
      ...CHO.flatMap(([x, y], i): Vat[] => (biet(i) && !(i === 0 && cd.xoa) ? [{ k: `t${i}`, hinh: 'hopChat', x, y, dx: 0.075, dy: -0.055, r: 0.045, tu: i ? `t${BAN[i].find((j) => cd.doc[j] === cd.doc[i] - 1)}` : undefined }] : [])),
      ...(cd.xoa ? [{ k: 'xoa', hinh: 'sai', x: CHO[0][0], y: CHO[0][1], dx: 0.075, dy: -0.055, r: 0.045 } satisfies Vat] : []),
    ],
    noi: BAN.flatMap((ds, i) => ds.filter((j) => j > i).map((j) => ({ a: `b${i}`, b: `b${j}`, mau: biet(i) && biet(j) ? ('accent' as const) : ('muted' as const), dut: !(biet(i) && biet(j)) }))),
  }
}
const MAU: MauVat[] = ['blue', 'yellow', 'surface', 'green', 'particle2', 'red']
function ngay(cd: Canh): San {
  const ds = motNgay(cd.gio)
  return {
    rieng(ctx, p, _s, c, co) {
      let x = 0.04
      let thu = 0
      // Mép phải của nhãn sau cùng ở phía trên, phía dưới: nhãn sau mà chạm thì lùi ra một hàng.
      const mep = [-99, -99]
      ds.forEach((d, i) => {
        if (d.gio === 0) return
        const w = (0.92 * d.gio) / 24
        const [x1, y1] = p(x, 0.42)
        const [x2, y2] = p(x + w, 0.66)
        ctx.fillStyle = MAU[i] === 'surface' ? c.surface : phaMau(ctx, c.surface, c[MAU[i]], 0.6)
        ctx.strokeStyle = c.ink
        ctx.lineWidth = 2 * c.line
        ctx.fillRect(x1, y1, x2 - x1, y2 - y1)
        ctx.strokeRect(x1, y1, x2 - x1, y2 - y1)
        ctx.fillStyle = c.text
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        chuVua(ctx, String(d.gio), (x1 + x2) / 2, (y1 + y2) / 2, x2 - x1 - 4, co * 1.5, c.font, true)
        // Tên từng phần: xen kẽ trên và dưới thanh cho khỏi đè nhau.
        const tren = thu++ % 2 === 0
        phongChu(ctx, c, co, true)
        const nua = rongChu(ctx, d.ten) / 2 + co * 0.7
        const xC = Math.max(nua, Math.min(p(1, 0)[0] - nua, (x1 + x2) / 2))
        const them = xC - nua < mep[tren ? 0 : 1] ? co * 1.15 : 0
        if (!them) mep[tren ? 0 : 1] = xC + nua
        const yC = tren ? y1 - co * 1.1 - them : y2 + co * 1.1 + them
        ctx.lineWidth = 1.5 * c.line
        ctx.beginPath()
        ctx.moveTo((x1 + x2) / 2, tren ? y1 : y2)
        ctx.lineTo((x1 + x2) / 2, tren ? y1 - co * 0.4 - them : y2 + co * 0.4 + them)
        ctx.stroke()
        ctx.fillText(d.ten, xC, yC)
        x += w
      })
    },
    vat: [
      { k: 'ban', hinh: 'dau1', x: 0.12, y: 0.17, r: 0.1, net: cd.gio <= 2 ? 'cuoi' : cd.gio <= 4 ? 'vui' : cd.gio > 7 ? 'ngu' : 'ngac' },
      { k: 'may', hinh: 'dienThoai', x: 0.67, y: 0.15, r: 0.095, net: null },
    ],
    chu: [{ chu: `${cd.gio}/24`, x: 0.5, y: 0.16, co: 2, dam: true }],
  }
}
export const san = (cd: Canh): San => (cd.loai === 'lan' ? lan(cd) : ngay(cd))
export const draw = (ctx: CanvasRenderingContext2D, s: KeVaChoi<Canh>, _p: Params, view: View): void => veKe(ctx, s, view, san)
export const keo = keoKe<Canh>(san)
