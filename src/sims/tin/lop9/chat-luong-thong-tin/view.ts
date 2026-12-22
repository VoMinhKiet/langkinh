import type { KeVaChoi } from '../../../../engine/models/keVaChoi.ts'
import type { Params, View } from '../../../../engine/models/types.ts'
import { keoKe, veKe } from '../../../../engine/views/veKeVaChoi.ts'
import type { San, Vat } from '../../../../engine/views/veSan.ts'
import { type Canh, CHU, NGUON, NHANH, TINH } from './model.ts'

export function san(cd: Canh): San {
  if (cd.loai === 'chon') {
    const toi = cd.ket !== undefined
    return {
      dat: 0.84,
      vat: [
        { k: 'truong', hinh: 'truongHoc', x: 0.83, y: 0.6, r: 0.24, nhan: CHU.truong },
        { k: 'an', hinh: 'ban2', x: toi ? 0.5 : 0.18, y: 0.66, r: 0.22, net: toi ? (cd.vui ? 'cuoi' : 'ngac') : 'vui' },
        { k: 'tin', hinh: 'o', x: toi ? 0.19 : 0.46, y: toi ? 0.4 : 0.32, r: 0.13, rk: 0.34, chu: cd.tin, mau: 'yellow' },
        ...(toi ? [{ k: 'kq', hinh: cd.vui ? 'dung' : 'sai', x: 0.19, y: 0.7, r: 0.09 } as Vat] : []),
      ],
      thoai: cd.ket ? [{ k: 'an', chu: cd.ket, x: 0.5, y: 0.16, w: 0.36 }] : [],
    }
  }
  if (cd.loai === 'danh-gia') {
    return {
      vat: [
        { k: 'ng', hinh: NGUON[cd.ng ?? 0].hinh, x: 0.2, y: 0.42, r: 0.2, nhan: NGUON[cd.ng ?? 0].ten.replace(' của ', '\ncủa ') },
        ...TINH.flatMap((t, i): Vat[] => {
          const c = cd.cham?.[i]
          return [
            { k: `t${i}`, hinh: 'o', x: 0.62, y: 0.16 + i * 0.225, r: 0.082, rk: 0.36, chu: t, mau: c === undefined ? 'surface' : c ? 'green' : 'red' },
            ...(c === undefined ? [] : [{ k: `d${i}`, hinh: c ? 'dung' : 'sai', x: 0.89, y: 0.16 + i * 0.225, r: 0.06 } as Vat]),
          ]
        }),
      ],
    }
  }
  const goc = [[0.2, 0.2], [0.8, 0.2], [0.2, 0.78], [0.8, 0.78]] as const
  return {
    vat: [
      { k: 'goc', hinh: 'o', x: 0.5, y: 0.49, r: 0.1, rk: 0.26, chu: CHU.dich, mau: 'accent' },
      ...NHANH.map((n, i): Vat => ({ k: `n${i}`, hinh: 'o', x: goc[i][0], y: goc[i][1], r: 0.075, rk: 0.24, chu: n.ten, mau: (['red', 'blue', 'green', 'yellow'] as const)[i], noi: i === cd.dk })),
      ...NHANH.map((n, i): Vat => ({ k: `h${i}`, hinh: n.hinh, x: goc[i][0] + (i % 2 ? -0.2 : 0.2), y: goc[i][1], r: i === cd.dk ? 0.09 : 0.05, mo: i === cd.dk ? 1 : 0.6 })),
    ],
    noi: NHANH.map((_, i) => ({ a: 'goc', b: `n${i}`, dam: true, mau: (['red', 'blue', 'green', 'yellow'] as const)[i] })),
  }
}
export const draw = (ctx: CanvasRenderingContext2D, s: KeVaChoi<Canh>, _p: Params, view: View): void => veKe(ctx, s, view, san)
export const keo = keoKe<Canh>(san, (p, k, cd) => (cd.loai === 'so-do' && /^[nh]\d$/.test(k) ? { ...p, dk: Number(k[1]) } : null))
