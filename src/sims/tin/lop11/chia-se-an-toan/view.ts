import type { KeVaChoi } from '../../../../engine/models/keVaChoi.ts'
import type { Params, View } from '../../../../engine/models/types.ts'
import { keoKe, veKe } from '../../../../engine/views/veKeVaChoi.ts'
import type { San, Vat } from '../../../../engine/views/veSan.ts'
import { type Canh, CHU, duocLam, khop, QUYEN, THU, VIEC } from './model.ts'

export const san = (p: Params) => (cd: Canh): San => {
  if (cd.loai === 'chiaSe') {
    const viec = cd.i - 2
    return {
      vat: [
        { k: 'an', hinh: 'ban0', x: 0.1, y: 0.36, r: 0.18, net: 'cuoi', nhan: CHU.an },
        { k: 'binh', hinh: 'ban1', x: 0.9, y: 0.36, r: 0.18, net: viec >= 0 && !duocLam(p.quyen, viec) ? 'ngac' : cd.i ? 'cuoi' : 'vui', nhan: CHU.binh },
        { k: 'may', hinh: 'mayTroi', x: 0.5, y: 0.22, r: 0.19 },
        { k: 'tep', hinh: 'vanBan', x: 0.5, y: 0.2, r: 0.09, tu: 'an' },
        ...VIEC.map((v, k): Vat => ({ k: `v${k}`, hinh: 'o', x: 0.26 + k * 0.24, y: 0.76, r: 0.07, rk: 0.21, chu: v, mau: viec >= k ? (duocLam(p.quyen, k) ? 'green' : 'red') : 'surface', noi: viec === k })),
        ...VIEC.flatMap((_, k): Vat[] => (viec >= k ? [{ k: `d${k}`, hinh: duocLam(p.quyen, k) ? 'dung' : 'sai', x: 0.26 + k * 0.24, y: 0.92, r: 0.05 }] : [])),
      ],
      noi: [{ a: 'an', b: 'may', mui: true, dam: cd.i === 0 }, ...(cd.i ? [{ a: 'may', b: 'binh', mui: true, dam: cd.i === 1 }] : [])],
      ...(cd.i >= 1 ? { chu: [{ chu: QUYEN[p.quyen], x: 0.5, y: 0.53, w: 0.4, dam: true, nen: 'yellow' as const }] } : {}),
    }
  }
  if (cd.loai === 'loc') {
    const da = THU.map((t, k) => cd.i > k && khop(t, p.loc))
    let [n1, n2] = [0, 0]
    return {
      vat: THU.map((t, k): Vat => {
        const hang = da[k] ? n2++ : n1++
        return { k: `t${k}`, hinh: 'o', x: da[k] ? 0.75 : 0.25, y: 0.28 + hang * 0.152, r: 0.06, rk: 0.44, chu: `${t.ten}: ${t.chuDe}${t.dinhKem ? CHU.coTep : ''}`, mau: da[k] ? 'green' : 'surface', noi: cd.i === k + 1 }
      }),
      chu: [{ chu: CHU.hop, x: 0.25, y: 0.09, w: 0.4, dam: true, co: 1.2 }, { chu: CHU.nhan(p.loc), x: 0.75, y: 0.09, w: 0.46, dam: true, co: 1.2, nen: 'yellow' }],
    }
  }
  const lam = p.lam === 1
  return {
    vat: [
      { k: 'em', hinh: 'ban1', x: 0.5, y: 0.66, r: 0.22, net: cd.i === 0 ? 'ngac' : lam ? (cd.i === 3 ? 'cuoi' : 'vui') : 'ngac', nhan: CHU.em },
      { k: 'la', hinh: 'ban2', x: 0.12, y: 0.66, r: 0.2, mau: 'muted', net: !lam && cd.i >= 2 ? 'cuoi' : 'vui', nhan: CHU.la },
      ...(cd.i >= 2 ? [{ k: 'ha', hinh: 'ban0', x: 0.88, y: 0.66, r: 0.2, net: 'ngac', nhan: CHU.that } as Vat] : []),
      ...(!lam && cd.i >= 1 ? [{ k: 'tien', hinh: 'tien', x: cd.i >= 2 ? 0.12 : 0.31, y: 0.52, dx: cd.i >= 2 ? 0.2 : 0, r: 0.07, tu: 'em' } as Vat] : []),
      ...(lam && cd.i === 1 ? [{ k: 'dh', hinh: 'dongHo', x: 0.72, y: 0.46, r: 0.1 } as Vat] : []),
      ...(lam && cd.i === 3 ? [{ k: 'kh', hinh: 'khien', x: 0.5, y: 0.24, r: 0.1 } as Vat] : []),
    ],
    thoai: cd.i === 0 || (cd.i === 1 && !lam) ? [{ k: 'la', chu: CHU.xin, x: 0.25, y: 0.17, w: 0.42 }]
      : lam && cd.i === 2 ? [{ k: 'em', chu: CHU.goi, x: 0.5, y: 0.17, w: 0.4 }]
        : lam && cd.i === 3 ? [{ k: 'ha', chu: CHU.khong, x: 0.8, y: 0.17, w: 0.36 }] : [],
  }
}
export const draw = (ctx: CanvasRenderingContext2D, s: KeVaChoi<Canh>, p: Params, view: View): void => veKe(ctx, s, view, san(p))
export const keo = keoKe<Canh>(() => ({ vat: [] }))
