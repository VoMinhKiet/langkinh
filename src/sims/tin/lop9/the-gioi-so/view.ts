import type { KeVaChoi } from '../../../../engine/models/keVaChoi.ts'
import type { Params, View } from '../../../../engine/models/types.ts'
import { keoKe, veKe } from '../../../../engine/views/veKeVaChoi.ts'
import type { San, Vat } from '../../../../engine/views/veSan.ts'
import { type Canh, CHU, THIET_BI } from './model.ts'

export function san(cd: Canh): San {
  if (cd.loai === 'tinh') {
    const co2 = cd.muc >= 2
    return {
      dat: 0.62,
      vat: [
        { k: 'ban', hinh: 'ban1', x: 0.27, y: 0.42, r: 0.2, net: 'ngac' },
        { k: 'may', hinh: 'mayTinh', x: 0.73, y: 0.44, r: 0.18, net: co2 ? 'cuoi' : 'vui' },
        { k: 't1', hinh: 'o', x: 0.27, y: 0.83, r: 0.075, rk: 0.4, chu: cd.tg?.[0], mau: 'red' },
        ...(co2 ? [{ k: 't2', hinh: 'o', x: 0.73, y: 0.83, r: 0.075, rk: 0.4, chu: cd.tg?.[1], mau: 'green' } as Vat] : []),
      ],
      chu: [{ chu: CHU.nguoi, x: 0.27, y: 0.1, dam: true, co: 1.2 }, { chu: CHU.may, x: 0.73, y: 0.1, dam: true, co: 1.2 }],
    }
  }
  const t = THIET_BI[cd.tb]
  const o = [t.do, t.xuLi, t.lam]
  return {
    vat: [
      ...THIET_BI.map((v, i): Vat => ({ k: `tb${i}`, hinh: v.hinh, x: 0.1 + i * 0.2, y: 0.2, r: 0.1, noi: i === cd.tb, mo: i === cd.tb ? 1 : 0.55 })),
      ...(cd.muc ? [] : [{ k: 'to', hinh: t.hinh, x: 0.5, y: 0.64, r: 0.22, nhan: t.ten } as Vat]),
      ...o.flatMap((chu, i): Vat[] => i < cd.muc ? [
        { k: `h${i}`, hinh: (['mayAnh', 'cpu', 'banhRang'] as const)[i], x: 0.18 + i * 0.32, y: 0.56, r: 0.1, tu: i ? `h${i - 1}` : `tb${cd.tb}` },
        { k: `o${i}`, hinh: 'o', x: 0.18 + i * 0.32, y: 0.83, r: 0.09, rk: 0.29, chu, mau: (['sky', 'yellow', 'green'] as const)[i], tu: i ? `h${i - 1}` : `tb${cd.tb}` },
      ] : []),
    ],
    noi: [0, 1].filter((i) => i + 1 < cd.muc).map((i) => ({ a: `h${i}`, b: `h${i + 1}`, mui: true })),
  }
}
export const draw = (ctx: CanvasRenderingContext2D, s: KeVaChoi<Canh>, _p: Params, view: View): void => veKe(ctx, s, view, san)
export const keo = keoKe<Canh>(san, (p, k) => (k.startsWith('tb') ? { ...p, tb: Number(k[2]) } : null))
