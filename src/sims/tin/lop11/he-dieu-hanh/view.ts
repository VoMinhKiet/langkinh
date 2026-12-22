import type { KeVaChoi } from '../../../../engine/models/keVaChoi.ts'
import type { Params, View } from '../../../../engine/models/types.ts'
import { keoKe, veKe } from '../../../../engine/views/veKeVaChoi.ts'
import type { San, Vat } from '../../../../engine/views/veSan.ts'
import { type Canh, CHU, CT, SO_LUOT, VIEC } from './model.ts'

export const san = (p: Params) => (cd: Canh): San => {
  if (cd.loai === 'lop') {
    const v = VIEC[p.viec]
    const o = (k: string, chu: string, y: number, x: number, rk: number, mau: Vat['mau'], noi: boolean): Vat => ({ k, hinh: 'o', x, y, r: 0.085, rk, chu, mau, noi })
    const tin = [null, [0.29, 0.33], [0.29, 0.51], [0.29, 0.72], null][cd.i]
    return {
      vat: [
        { k: 'em', hinh: 'dau0', x: 0.5, y: 0.13, r: 0.085, net: cd.i === 4 ? 'cuoi' : 'vui' },
        o('ung', v.ung, 0.38, 0.62, 0.4, 'sky', cd.i === 1),
        { k: 'hu', hinh: v.hinhUng, x: 0.9, y: 0.38, r: 0.07 },
        o('hdh', CHU.hdh, 0.6, 0.62, 0.4, 'yellow', cd.i === 2),
        { k: 'rb', hinh: 'robot', x: 0.9, y: 0.6, r: 0.08, net: 'vui' },
        o('may', v.may, 0.83, 0.62, 0.4, 'green', cd.i === 3 || cd.i === 4),
        { k: 'hm', hinh: v.hinhMay, x: 0.9, y: 0.83, r: 0.08 },
        ...(tin ? [{ k: 'tin', hinh: 'o', x: 0.2, y: tin[1], r: 0.075, rk: 0.33, chu: cd.i === 3 ? CHU.lenh : v.nho, mau: 'surface' } as Vat] : []),
      ],
      chu: [{ chu: CHU.em, x: 0.38, y: 0.13, w: 0.1, dam: true }],
      noi: [{ a: 'em', b: 'ung', mui: true, dam: cd.i === 1 }, { a: 'ung', b: 'hdh', mui: true, dam: cd.i === 2 }, { a: 'hdh', b: 'may', mui: true, dam: cd.i === 3 }],
    }
  }
  if (cd.loai === 'cpu') {
    const n = p.n
    const X = (k: number) => (k + 0.5) / n
    return {
      vat: [
        { k: 'cpu', hinh: 'cpu', x: 0.5, y: 0.13, r: 0.1 },
        ...CT.slice(0, n).map((t, k): Vat => ({ k: `c${k}`, hinh: t.hinh, x: X(k), y: 0.4, r: 0.085, noi: cd.dang === k, mo: cd.dang === k || cd.i === 0 || cd.i === n * SO_LUOT ? 1 : 0.5 })),
        ...CT.slice(0, n).flatMap((_, k) => Array.from({ length: SO_LUOT }, (_, j): Vat => ({ k: `t${k}${j}`, hinh: 'o', x: X(k), y: 0.72, dx: (j - 1) * 0.085, r: 0.034, rong: 1, mau: j < cd.da![k] ? 'green' : 'surface', chu: j < cd.da![k] ? '✓' : '' }))),
        ...cd.day!.map((k, i): Vat => ({ k: `d${i}`, hinh: 'o', x: 0.3 + (i * 0.68) / (n * SO_LUOT), y: 0.91, r: 0.045, rong: 1, chu: String(k + 1), mau: (['sky', 'yellow', 'green', 'particle2'] as const)[k], noi: i === cd.day!.length - 1, tu: 'cpu' })),
      ],
      noi: cd.dang! >= 0 ? [{ a: 'cpu', b: `c${cd.dang}`, mui: true, dam: true, mau: 'red' }] : [],
      chu: [...CT.slice(0, n).map((t, k) => ({ chu: `${k + 1}. ${t.ten}`, x: X(k), y: 0.6, w: 0.96 / n, dam: cd.dang === k })), { chu: CHU.luot, x: 0.13, y: 0.91, w: 0.24 }],
    }
  }
  const giau = p.dong === 1 && cd.i >= 3
  return {
    vat: [
      { k: 'an', hinh: 'ban0', x: 0.14, y: 0.34, r: 0.2, net: giau ? 'ngac' : 'cuoi', nhan: CHU.an },
      { k: 'b', hinh: 'ban1', x: 0.5, y: 0.34, r: 0.2, net: giau ? 'ngac' : cd.i ? 'cuoi' : 'vui', nhan: CHU.binh },
      { k: 'c', hinh: 'ban2', x: 0.86, y: 0.34, r: 0.2, net: cd.i === 4 ? (giau ? 'ngac' : 'cuoi') : 'vui', nhan: CHU.chi, mo: cd.i === 4 ? 1 : 0.4 },
      { k: 'm0', hinh: 'o', x: 0.14, y: 0.74, r: 0.07, rk: 0.26, chu: CHU.ma, mau: 'green' },
      ...(cd.i >= 1 ? [{ k: 'm1', hinh: 'o', x: 0.5, y: 0.74, r: 0.07, rk: 0.26, chu: giau ? CHU.kin : cd.i >= 2 ? CHU.sua : CHU.ma, mau: giau ? 'red' : cd.i >= 2 ? 'yellow' : 'green', tu: 'm0' } as Vat] : []),
      ...(cd.i === 4 && !giau ? [{ k: 'm2', hinh: 'o', x: 0.86, y: 0.74, r: 0.07, rk: 0.26, chu: CHU.sua, mau: 'yellow', tu: 'm1' } as Vat] : []),
      ...(giau ? [{ k: 'x', hinh: 'sai', x: cd.i === 4 ? 0.68 : 0.5, y: cd.i === 4 ? 0.74 : 0.9, r: 0.055 } as Vat, { k: 'kh', hinh: 'khoa', x: 0.5, y: 0.57, dx: 0.2, r: 0.06 } as Vat] : []),
      ...(cd.i === 3 && !giau ? [{ k: 'v', hinh: 'dung', x: 0.5, y: 0.9, r: 0.055 } as Vat] : []),
    ],
    noi: [...(cd.i >= 1 ? [{ a: 'm0', b: 'm1', mui: true }] : []), ...(cd.i === 4 && !giau ? [{ a: 'm1', b: 'm2', mui: true }] : [])],
    chu: [{ chu: CHU.gpl, x: 0.14, y: 0.91, w: 0.27, dam: true }],
  }
}
export const draw = (ctx: CanvasRenderingContext2D, s: KeVaChoi<Canh>, p: Params, view: View): void => veKe(ctx, s, view, san(p))
export const keo = keoKe<Canh>(() => ({ vat: [] }))
