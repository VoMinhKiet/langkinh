import type { KeVaChoi } from '../../../../engine/models/keVaChoi.ts'
import type { Params, View } from '../../../../engine/models/types.ts'
import { keoKe, veKe, vePhuKe } from '../../../../engine/views/veKeVaChoi.ts'
import type { San, Vat } from '../../../../engine/views/veSan.ts'
import { type Canh, NGHE, NHAN_VAT, QUY_TRINH } from './model.ts'

export function san(cd: Canh): San {
  if (cd.loai === 'quy-trinh') {
    const q = QUY_TRINH[cd.i]
    return {
      dat: 0.84,
      vat: [
        { k: 'a', hinh: 'ban2', x: 0.16, y: 0.64, r: 0.22, net: cd.i === 4 ? 'ngac' : 'vui' },
        { k: 'b', hinh: 'ban1', x: 0.84, y: 0.64, r: 0.22, net: cd.i >= 5 ? 'cuoi' : 'vui' },
        { k: `v${cd.i}`, hinh: q.hinh, x: 0.5, y: 0.46, r: 0.2, nhan: q.ten },
      ],
    }
  }
  if (cd.loai === 'nghe') {
    const n = NGHE[cd.i]
    return {
      vat: [
        ...NGHE.map((v, i): Vat => ({ k: `ng${i}`, hinh: v.hinh, x: 0.09 + i * 0.164, y: 0.17, r: 0.085, noi: i === cd.i, mo: i === cd.i ? 1 : 0.55 })),
        { k: 'nguoi', hinh: (['ban0', 'ban2', 'ban1'] as const)[cd.i % 3], x: 0.24, y: 0.64, r: 0.24, nhan: n.ten },
        { k: 'cc', hinh: n.hinh2, x: 0.68, y: 0.58, r: 0.17, nhan: n.dung },
      ],
      noi: [{ a: 'nguoi', b: 'cc', mui: true }],
    }
  }
  const t = NHAN_VAT[cd.i]
  return {
    dat: 0.84,
    vat: [
      ...NHAN_VAT.map((v, i): Vat => ({ k: `nv${i}`, hinh: i === 2 ? 'ban0' : 'ban1', x: 0.2 + i * 0.3, y: i === cd.i ? 0.62 : 0.7, r: i === cd.i ? 0.24 : 0.16, mo: i === cd.i ? 1 : 0.5, mau: (['particle2', 'blue', 'green'] as const)[i], net: i === cd.i ? 'cuoi' : 'vui', nhan: v.ten })),
      { k: 'nam', hinh: 'o', x: 0.2 + cd.i * 0.3, y: 0.17, r: 0.08, rong: 2.2, rk: 0.14, chu: t.nam, mau: 'yellow' },
    ],
  }
}
export const draw = (ctx: CanvasRenderingContext2D, s: KeVaChoi<Canh>, _p: Params, view: View): void => veKe(ctx, s, view, san)
export const drawPhu = vePhuKe
export const keo = keoKe<Canh>(san, (p, k) => (/^ng\d$/.test(k) ? { ...p, ng: Number(k[2]) } : /^nv\d$/.test(k) ? { ...p, nu: Number(k[2]) } : null))
