import type { KeVaChoi } from '../../../../engine/models/keVaChoi.ts'
import type { Params, View } from '../../../../engine/models/types.ts'
import { phaMau } from '../../../../engine/views/drawing.ts'
import { keoKe, veKe } from '../../../../engine/views/veKeVaChoi.ts'
import type { HinhVat, San, Vat } from '../../../../engine/views/veSan.ts'
import { veKhung } from '../../../../engine/views/veTin.ts'
import { type Canh, CHU, CONG, type DangCong, DAY, VIEC, vua } from './model.ts'

const HINH: [HinhVat, HinhVat][] = [['banPhim', 'manHinh'], ['micro', 'loa'], ['mayQuet', 'mayIn'], ['camUng', 'camUng']]

function chay(cd: Canh): San {
  const v = VIEC[cd.viec]
  const [hv, hr] = HINH[cd.viec]
  const motMay = cd.viec === 3
  // Bốn chỗ đứng quanh một vòng; dữ liệu đi theo chiều mũi tên.
  const cho = { ban: [0.14, 0.5], vao: [0.5, motMay ? 0.36 : 0.24], may: [0.86, 0.5], ra: [0.5, 0.7] }
  const goi = [[0.14, 0.17], [0.7, 0.13], [0.86, 0.2], [0.71, 0.84], [0.14, 0.17]][cd.o]
  const chu = [v.gui, v.so, v.so, v.so, v.nhan][cd.o]
  const bit = cd.o > 0 && cd.o < 4
  return {
    vang: true,
    vat: [
      { k: 'ban', hinh: 'ban1', x: cho.ban[0], y: cho.ban[1], r: 0.18, net: cd.o === 4 ? 'cuoi' : 'vui', noi: cd.o % 4 === 0, nhan: CHU.ban },
      { k: 'vao', hinh: hv, x: cho.vao[0], y: motMay ? 0.5 : cho.vao[1], r: motMay ? 0.17 : 0.12, noi: cd.o === 1 || (motMay && cd.o === 3), nhan: motMay ? undefined : v.vao },
      { k: 'may', hinh: 'mayTinh', x: cho.may[0], y: cho.may[1], r: 0.15, net: cd.o === 2 ? 'cuoi' : 'vui', noi: cd.o === 2, nhan: CHU.may },
      ...(motMay ? [] : [{ k: 'ra', hinh: hr, x: cho.ra[0], y: cho.ra[1], r: 0.12, noi: cd.o === 3, nhan: v.ra } satisfies Vat]),
      { k: 'goi', hinh: 'o', x: motMay && (cd.o === 1 || cd.o === 3) ? 0.5 : goi[0], y: motMay && (cd.o === 1 || cd.o === 3) ? 0.17 : goi[1], r: 0.058, rong: 2.9, chu, ma: bit, mau: bit ? 'green' : 'yellow' },
    ],
    noi: motMay
      ? [{ a: 'ban', b: 'vao', dam: cd.o === 1 || cd.o === 4, mau: 'accent' }, { a: 'vao', b: 'may', dam: cd.o === 2 || cd.o === 3, mau: 'accent' }]
      : [['ban', 'vao'], ['vao', 'may'], ['may', 'ra'], ['ra', 'ban']].map(([a, b], i) => ({ a, b, mui: true, dam: cd.o === i + 1, mau: cd.o >= i + 1 ? ('accent' as const) : ('muted' as const) })),
    chu: motMay ? [{ chu: v.vao, x: 0.5, y: 0.84, w: 0.5, co: 1.1, dam: true }] : [],
  }
}
/** Đường viền của một cổng hoặc đầu cắm, tâm (x, y), nửa cỡ r. */
function duongCong(ctx: CanvasRenderingContext2D, d: DangCong, x: number, y: number, r: number): void {
  ctx.beginPath()
  if (d === 'tron') ctx.arc(x, y, r * 0.62, 0, Math.PI * 2)
  else if (d === 'chu-nhat') ctx.rect(x - r, y - r * 0.4, 2 * r, r * 0.8)
  else if (d === 'vuong') {
    ctx.rect(x - r * 0.72, y - r * 0.55, r * 1.44, r * 1.1)
    ctx.moveTo(x + r * 0.36, y - r * 0.55)
    ctx.rect(x - r * 0.36, y - r * 0.85, r * 0.72, r * 0.32)
  } else {
    ctx.moveTo(x - r, y - r * 0.5)
    ctx.lineTo(x + r, y - r * 0.5)
    ctx.lineTo(x + r, y)
    ctx.lineTo(x + r * 0.62, y + r * 0.5)
    ctx.lineTo(x - r * 0.62, y + r * 0.5)
    ctx.lineTo(x - r, y)
    ctx.closePath()
  }
}
const X_CONG = [0.19, 0.4, 0.6, 0.81]
function cam(cd: Canh): San {
  const dung = vua(cd.day, cd.cong)
  const xd = cd.cong ? X_CONG[cd.cong - 1] : 0.5
  const yd = cd.cong ? (dung ? 0.45 : 0.62) : 0.72
  return {
    vang: true,
    rieng(ctx, p, s, c) {
      const [x1, y1] = p(0.05, 0.025)
      const [x2, y2] = p(0.95, 0.52)
      veKhung(ctx, x1, y1, x2 - x1, y2 - y1, 12, phaMau(ctx, c.surface, c.grid, 0.8), c.ink, 2.2 * c.line)
      ctx.lineWidth = 2 * c.line
      ctx.strokeStyle = c.ink
      CONG.forEach((q, i) => {
        const [x, y] = p(X_CONG[i], 0.32)
        const da = dung && cd.cong === i + 1
        ctx.fillStyle = da ? c.green : c.ink
        duongCong(ctx, q.dang, x, y, s * 0.085)
        ctx.fill()
        ctx.stroke()
      })
      // Đầu dây đang cầm: phần kim loại phía trên, cán và dây phía dưới.
      const [x, y] = p(xd, yd)
      const [, day] = p(0, 1)
      ctx.strokeStyle = c.ink
      ctx.lineWidth = s * 0.03
      ctx.beginPath()
      ctx.moveTo(x, y + s * 0.2)
      ctx.quadraticCurveTo(x, day - s * 0.04, x + s * 0.12, day + s * 0.05)
      ctx.stroke()
      ctx.lineWidth = 2.2 * c.line
      veKhung(ctx, x - s * 0.085, y + s * 0.06, s * 0.17, s * 0.15, 8, c.blue, c.ink, 2.2 * c.line)
      ctx.fillStyle = phaMau(ctx, c.surface, c.yellow, 0.7)
      duongCong(ctx, DAY[cd.day].dang, x, y, s * 0.085)
      ctx.fill()
      ctx.stroke()
    },
    vat: [
      ...CONG.map((_, i): Vat => ({ k: `c${i}`, hinh: 'tron', x: X_CONG[i], y: 0.3, r: 0.13, mo: 0 })),
      ...(cd.cong ? [{ k: 'kq', hinh: dung ? 'dung' : 'sai', x: xd, y: 0.32, dx: 0.125, r: 0.04 } satisfies Vat] : []),
    ],
    chu: [...CONG.map((q, i) => ({ chu: q.ten, x: X_CONG[i], y: 0.155, w: 0.2, dam: true })), { chu: DAY[cd.day].ten, x: xd > 0.6 ? xd - 0.24 : xd + 0.24, y: 0.84, w: 0.3, co: 1.15, dam: true, nen: 'yellow' }],
  }
}
export const san = (cd: Canh): San => (cd.loai === 'chay' ? chay(cd) : cam(cd))
export const draw = (ctx: CanvasRenderingContext2D, s: KeVaChoi<Canh>, _p: Params, view: View): void => veKe(ctx, s, view, san)
export const keo = keoKe<Canh>(san, (p, k, cd) => (cd.loai === 'cam' && /^c\d$/.test(k) ? { ...p, cong: Number(k[1]) + 1 } : null))
