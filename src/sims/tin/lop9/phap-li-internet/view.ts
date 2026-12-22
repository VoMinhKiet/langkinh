import type { KeVaChoi } from '../../../../engine/models/keVaChoi.ts'
import type { Params, View } from '../../../../engine/models/types.ts'
import { phaMau } from '../../../../engine/views/drawing.ts'
import { keoKe, veKe, vePhuKe } from '../../../../engine/views/veKeVaChoi.ts'
import type { San, Vat } from '../../../../engine/views/veSan.ts'
import { chuVua, phongChu, veKhung } from '../../../../engine/views/veTin.ts'
import { type Canh, CHU, DU_NGU, GIO_DAY, GIO_NGU, nguDuoc, TINH_HUONG } from './model.ts'

export function san(cd: Canh): San {
  if (cd.loai === 'dem') {
    const gio = cd.gio ?? 0
    const n = nguDuoc(gio)
    const du = n >= DU_NGU
    return {
      rieng(ctx, p, _s, c, co) {
        const tong = 24 - GIO_NGU + GIO_DAY
        const [x0, y0] = p(0.06, 0.7)
        const [x1, y1] = p(0.94, 0.84)
        const x = (h: number) => x0 + ((x1 - x0) * h) / tong
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        for (const [a, b, m, chu] of [[0, gio, c.red, CHU.choi], [gio, tong, du ? c.green : c.yellow, CHU.ngu]] as const) {
          if (b <= a) continue
          veKhung(ctx, x(a), y0, x(b) - x(a), y1 - y0, 6, phaMau(ctx, c.surface, m, 0.55), c.ink, 2 * c.line)
          ctx.fillStyle = c.text
          chuVua(ctx, chu, (x(a) + x(b)) / 2, (y0 + y1) / 2, x(b) - x(a) - 6, co * 1.1, c.font, true)
        }
        ctx.fillStyle = c.text
        for (let h = 0; h <= tong; h += 3) {
          phongChu(ctx, c, co)
          ctx.fillText(CHU.gio(GIO_NGU + h), x(h), y1 + co)
        }
      },
      vat: [
        { k: 'minh', hinh: 'ban0', x: 0.35, y: 0.36, r: 0.26, net: du ? 'cuoi' : 'ngu' },
        { k: 'dt', hinh: gio > 0 ? 'dienThoai' : 'sach', x: 0.62, y: 0.4, r: 0.15, net: du ? 'ngu' : 'vui' },
      ],
    }
  }
  const t = TINH_HUONG[cd.th ?? 0]
  const so = cd.so ?? 0
  return {
    dat: 0.86,
    vat: [
      { k: 'minh', hinh: 'ban0', x: 0.18, y: 0.66, r: 0.22, net: cd.xong ? (cd.dat ? 'cuoi' : 'ngac') : 'vui' },
      { k: 'bai', hinh: t.hinh, x: 0.56, y: 0.31, r: 0.16, nhan: t.viec },
      ...t.tra.slice(0, so).map((x, i): Vat => ({ k: `d${i}`, hinh: x.dat ? 'dung' : 'sai', x: 0.4 + i * 0.16, y: 0.76, r: 0.065 })),
      ...(cd.xong && !cd.dat ? [{ k: 'cam', hinh: 'sai', x: 0.86, y: 0.36, r: 0.1 } as Vat] : cd.xong ? [{ k: 'ok', hinh: 'dung', x: 0.86, y: 0.36, r: 0.1 } as Vat] : []),
    ],
  }
}
export const draw = (ctx: CanvasRenderingContext2D, s: KeVaChoi<Canh>, _p: Params, view: View): void => veKe(ctx, s, view, san)
export const drawPhu = vePhuKe
export const keo = keoKe<Canh>(san)
