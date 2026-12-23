import type { KeVaChoi } from '../../../../engine/models/keVaChoi.ts'
import type { Params, View } from '../../../../engine/models/types.ts'
import { keoKe, veKe, vePhuKe } from '../../../../engine/views/veKeVaChoi.ts'
import type { San, Vat } from '../../../../engine/views/veSan.ts'
import { type Canh, CHU, LAM_MIN, MO_DUN, phaiSua, TEN_MD } from './model.ts'

export const san = (p: Params) => (cd: Canh): San => {
  if (cd.loai === 'min') {
    const [v1, v2] = LAM_MIN
    return {
      vat: [
        { k: 'g', hinh: 'o', x: 0.5, y: 0.14, r: 0.09, rk: 0.5, chu: CHU.bai, mau: 'yellow', noi: cd.i === 0 },
        ...(cd.i >= 1 ? [{ k: 'a', hinh: 'o', x: 0.25, y: 0.46, r: 0.1, rk: 0.44, chu: v1.ten, mau: cd.i === 3 ? 'green' : 'sky', tu: 'g' } as Vat, { k: 'b', hinh: 'o', x: 0.75, y: 0.46, r: 0.1, rk: 0.44, chu: v2.ten, mau: cd.i === 3 ? 'green' : 'sky', tu: 'g', noi: cd.i === 1 } as Vat] : []),
        ...(cd.i >= 2 ? v2.con!.map((t, k): Vat => ({ k: `c${k}`, hinh: 'o', x: 0.17 + k * 0.33, y: 0.81, r: 0.11, rk: 0.31, chu: t, mau: cd.i === 3 ? 'green' : 'particle2', tu: 'b' })) : []),
      ],
      noi: [...(cd.i >= 1 ? [{ a: 'g', b: 'a', mui: true }, { a: 'g', b: 'b', mui: true }] : []), ...(cd.i >= 2 ? v2.con!.map((_, k) => ({ a: 'b', b: `c${k}`, mui: true })) : [])],
    }
  }
  if (cd.loai === 'moDun') {
    const sua = phaiSua(p.doi)
    const X = (k: number) => 0.14 + k * 0.24
    return {
      vat: [
        ...MO_DUN.map((_, k): Vat => ({ k: `m${k}`, hinh: 'robot', x: X(k), y: 0.3, r: 0.13, net: cd.i === k + 1 ? 'cuoi' : 'vui', noi: cd.i === k + 1, mau: sua === k ? 'yellow' : 'blue' })),
        ...(sua >= 0 ? [{ k: 'bv', hinh: 'banhRang', x: X(sua), y: 0.3, dx: 0.12, dy: -0.12, r: 0.06 } as Vat] : []),
        ...(cd.goi ? [{ k: 'goi', hinh: 'o', x: Math.max(0.24, Math.min(0.76, X(cd.i - 1))), y: 0.78, r: 0.15, rk: 0.34, chu: cd.goi, mau: 'green' } as Vat] : []),
      ],
      noi: [0, 1, 2].map((k) => ({ a: `m${k}`, b: `m${k + 1}`, mui: true, dam: cd.i === k + 2 })),
      chu: TEN_MD.map((t, k) => ({ chu: t, x: X(k), y: 0.53, w: 0.23, dam: cd.i === k + 1 || (cd.i === 0 && sua === k) })),
    }
  }
  if (cd.loai === 'thuVien') {
    const kho = cd.i >= 1
    const goi = (k: number) => cd.i >= k + 2
    return {
      vat: [
        ...(kho ? [{ k: 'kho', hinh: 'sach', x: 0.5, y: 0.2, r: 0.13 } as Vat] : []),
        ...[0, 1].map((k): Vat => ({ k: `p${k}`, hinh: 'vanBan', x: 0.2 + k * 0.6, y: 0.66, r: 0.14, nhan: CHU.ct[k] })),
        ...(kho ? [{ k: 'h0', hinh: 'o', x: 0.5, y: 0.52, r: 0.07, rk: 0.4, chu: CHU.ham, ma: true, mau: 'yellow' } as Vat] : [0, 1].map((k): Vat => ({ k: `h${k}`, hinh: 'o', x: 0.2 + k * 0.6, y: 0.4, r: 0.07, rk: 0.38, chu: CHU.ham, ma: true, mau: 'red' }))),
      ],
      noi: kho ? [0, 1].filter(goi).map((k) => ({ a: 'h0', b: `p${k}`, mui: true, dam: true, mau: 'green' as const })) : [],
      chu: kho ? [{ chu: CHU.kho, x: 0.5, y: 0.39, w: 0.5, dam: true }] : [],
    }
  }
  const n = cd.node!
  const X = (i: number) => 0.27 + i * 0.162
  // Xếp so le để node đủ to và mũi tên đủ dài.
  const Y = (i: number) => (i % 2 ? 0.52 : 0.32)
  return {
    vat: [
      { k: 'head', hinh: 'o', x: 0.1, y: 0.32, r: 0.06, rk: 0.14, chu: CHU.head, ma: true, mau: 'yellow' },
      ...n.map((d, i): Vat => ({ k: d.k, hinh: 'tron', x: X(i), y: Y(i), r: 0.11, chu: String(d.v), mau: cd.dang === i ? 'yellow' : 'sky', noi: cd.dang === i })),
      { k: 'none', hinh: 'o', x: X(n.length), y: Y(n.length), r: 0.055, rk: 0.13, chu: CHU.none, ma: true, mau: 'muted' },
      ...(cd.le ? [{ k: cd.le.k, hinh: 'tron', x: X(0), y: 0.8, r: 0.11, chu: String(cd.le.v), mau: 'green', mo: p.thao === 1 ? 0.5 : 1 } as Vat] : []),
    ],
    noi: [{ a: 'head', b: n[0]?.k ?? 'none', mui: true, dam: true }, ...n.map((d, i) => ({ a: d.k, b: n[i + 1]?.k ?? 'none', mui: true })), ...(cd.le?.noi ? [{ a: cd.le.k, b: n[0].k, mui: true, dut: p.thao === 1 }] : [])],
  }
}
export const draw = (ctx: CanvasRenderingContext2D, s: KeVaChoi<Canh>, p: Params, view: View): void => veKe(ctx, s, view, san(p))
export const drawPhu = vePhuKe<Canh>
export const keo = keoKe<Canh>(() => ({ vat: [] }))
