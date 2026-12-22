import type { KeVaChoi } from '../../../../engine/models/keVaChoi.ts'
import type { Params, View } from '../../../../engine/models/types.ts'
import { keoKe, veKe } from '../../../../engine/views/veKeVaChoi.ts'
import type { San, Vat } from '../../../../engine/views/veSan.ts'
import { DAC_DIEM, MAY, TEN, type Canh } from './model.ts'

function lan(cd: Canh): San {
  const may: Vat[] = [
    { k: 'm0', hinh: 'mayTinh', x: 0.14, y: 0.26, r: 0.14, nhan: MAY[0] },
    { k: 'm1', hinh: 'laptop', x: 0.14, y: 0.72, r: 0.14, nhan: MAY[1] },
    { k: 'm2', hinh: 'dienThoai', x: 0.5, y: 0.76, r: 0.13, nhan: MAY[2] },
  ]
  const noi = cd.muc >= 1
  const cho = [null, null, { x: 0.5, y: 0.3 }, { x: 0.84, y: 0.34 }, { x: 0.84, y: 0.34 }][cd.muc]
  const g = may[cd.gui]
  return {
    vat: [
      ...may.map((m, i) => ({ ...m, noi: cd.muc >= 1 && cd.muc <= 2 && i === cd.gui, net: noi ? 'vui' as const : 'ngac' as const })),
      { k: 'in', hinh: 'mayIn', x: 0.84, y: 0.5, r: 0.17, nhan: TEN.mayIn, noi: cd.muc === 3 },
      ...(noi ? [{ k: 'sw', hinh: 'switch', x: 0.5, y: 0.42, r: 0.14, nhan: '' } satisfies Vat] : []),
      ...(cd.muc === 1 ? [{ k: 'bai', hinh: 'vanBan', x: g.x, y: g.y, r: 0.05, mo: 0 } satisfies Vat] : []),
      ...(cho && cd.muc < 4 ? [{ k: 'bai', hinh: 'vanBan', ...cho, r: 0.075 } satisfies Vat] : []),
      ...(cd.muc === 4 ? [0, 1, 2].map((i): Vat => ({ k: `ra${i}`, hinh: 'vanBan', x: 0.76 + i * 0.08, y: 0.24, r: 0.07, tu: 'in' })) : []),
    ],
    noi: noi ? ['m0', 'm1', 'm2', 'in'].map((k) => ({ a: k, b: 'sw', dam: true, mau: 'blue' as const })) : [],
    chu: noi ? [{ chu: TEN.boChia, x: 0.5, y: 0.17, w: 0.36, dam: true, co: 0.95 }] : [],
  }
}
function net(cd: Canh): San {
  const x = [0.1, 0.3, 0.5, 0.7, 0.9]
  const y = [0.62, 0.42, 0.36, 0.42, 0.62]
  const i = cd.muc === 5 ? 0 : cd.muc
  return {
    dat: 0.86,
    vat: [
      { k: 'm', hinh: 'laptop', x: x[0], y: y[0], r: 0.12 },
      { k: 'n1', hinh: 'mayChu', x: x[1], y: y[1], r: 0.13 },
      { k: 'the', hinh: 'quaCau', x: x[2], y: y[2], r: 0.2 },
      { k: 'n2', hinh: 'mayChu', x: x[3], y: y[3], r: 0.13, mau: 'green' },
      { k: 'd', hinh: 'dienThoai', x: x[4], y: y[4], r: 0.13 },
      { k: 'thu', hinh: 'email', x: x[i], y: y[i] - 0.24, r: 0.075, noi: true },
    ],
    noi: [['m', 'n1'], ['n1', 'the'], ['the', 'n2'], ['n2', 'd']].map(([a, b]) => ({ a, b, dam: true, mau: 'blue' as const })),
    chu: [
      { chu: TEN.nha, x: x[0] + 0.02, y: 0.93, w: 0.23, co: 0.9, dam: true },
      { chu: TEN.ncc1, x: x[1], y: 0.7, w: 0.19, co: 0.9, dam: true },
      { chu: TEN.the, x: x[2], y: 0.68, w: 0.2, co: 1.05, dam: true, mau: 'blue' },
      { chu: TEN.ncc2, x: x[3], y: 0.7, w: 0.19, co: 0.9, dam: true },
      { chu: TEN.ban, x: x[4] - 0.02, y: 0.93, w: 0.23, co: 0.9, dam: true },
    ],
    thoai: cd.muc === 0 ? [{ k: 'm', chu: TEN.loi, x: 0.36, y: 0.12, w: 0.22 }] : cd.muc === 4 ? [{ k: 'd', chu: TEN.dap, x: 0.64, y: 0.12, w: 0.22 }] : [],
  }
}
function dac(cd: Canh): San {
  const hinh = ['banDo', 'hopChat', 'camUng', 'nhom'] as const
  const goc = [[0.16, 0.3], [0.84, 0.3], [0.16, 0.72], [0.84, 0.72]]
  return {
    vat: [
      { k: 'the', hinh: 'quaCau', x: 0.5, y: 0.44, r: 0.25 },
      ...hinh.map((h, i): Vat => ({ k: `d${i}`, hinh: h, x: goc[i][0], y: goc[i][1] - 0.07, r: 0.12, nhan: DAC_DIEM[i], mo: i <= cd.muc ? 1 : 0.25, noi: i === cd.muc })),
      { k: 'ban', hinh: 'dau1', x: 0.5, y: 0.86, r: 0.1, net: 'cuoi' },
    ],
    noi: hinh.slice(0, cd.muc + 1).map((_, i) => ({ a: 'the', b: `d${i}`, dut: true, mau: 'accent' as const })),
  }
}
export const san = (cd: Canh): San => ({ lan, net, dac })[cd.loai](cd)
export const draw = (ctx: CanvasRenderingContext2D, s: KeVaChoi<Canh>, _p: Params, view: View): void => veKe(ctx, s, view, san, 0.4)
export const keo = keoKe<Canh>(san, (p, k, cd) => (cd.loai === 'lan' && /^m\d$/.test(k) ? { ...p, gui: Number(k[1]) } : null))
