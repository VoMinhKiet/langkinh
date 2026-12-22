import type { KeVaChoi } from '../../../../engine/models/keVaChoi.ts'
import type { Params, View } from '../../../../engine/models/types.ts'
import { phaMau } from '../../../../engine/views/drawing.ts'
import { keoKe, veKe } from '../../../../engine/views/veKeVaChoi.ts'
import type { San, Vat } from '../../../../engine/views/veSan.ts'
import { veKhung } from '../../../../engine/views/veTin.ts'
import { type Canh, CHU, NGUONG_NONG, NGUONG_TOI, type NoiO, TANG, TANG_THUE } from './model.ts'

const CHO: Record<NoiO, readonly [number, number]> = { dt: [0.13, 0.66], in: [0.13, 0.24], router: [0.4, 0.45], isp: [0.66, 0.45], web: [0.89, 0.45] }
export function san(cd: Canh): San {
  if (cd.loai === 'mang') {
    const o = cd.o ?? 'dt'
    const [x, y] = CHO[o]
    return {
      rieng(ctx, p, _s, c) {
        const [a, b] = p(0.015, 0.04)
        const [d, e] = p(0.52, 0.9)
        veKhung(ctx, a, b, d - a, e - b, 16, phaMau(ctx, c.surface, c.green, 0.22), c.green, 2.4 * c.line)
      },
      vat: [
        { k: 'dt', hinh: 'dienThoai', x: CHO.dt[0], y: CHO.dt[1], r: 0.1, nhan: CHU.dt, net: o === 'dt' ? 'cuoi' : 'vui' },
        { k: 'in', hinh: 'mayIn', x: CHO.in[0], y: CHO.in[1], r: 0.1, nhan: CHU.in },
        { k: 'router', hinh: 'router', x: CHO.router[0], y: CHO.router[1], r: 0.1, nhan: CHU.router },
        { k: 'isp', hinh: 'banDo', x: CHO.isp[0], y: CHO.isp[1], r: 0.1, nhan: 'ISP', mo: cd.viec ? 1 : 0.35 },
        { k: 'web', hinh: 'mayChu', x: CHO.web[0], y: CHO.web[1], r: 0.13, nhan: CHU.web, mo: cd.viec ? 1 : 0.35 },
        { k: 'goi', hinh: cd.viec ? 'email' : 'vanBan', x, y: y - 0.15, r: 0.055 },
      ],
      noi: [{ a: 'dt', b: 'router', dut: true }, { a: 'in', b: 'router', dut: true }, { a: 'router', b: 'isp' }, { a: 'isp', b: 'web' }],
      chu: [{ chu: CHU.lan, x: 0.36, y: 0.12, w: 0.3, dam: true }, { chu: CHU.wan, x: 0.77, y: 0.12, dam: true }],
    }
  }
  if (cd.loai === 'may') {
    const thue = TANG_THUE[cd.mh ?? 0]
    return {
      vat: [
        ...TANG.map((t, i): Vat => {
          const ho = 3 - i <= thue
          return { k: `t${i}`, hinh: 'o', x: ho ? 0.63 : 0.38, y: 0.32 + i * 0.25, r: 0.095, rk: 0.46, chu: t.replace(': ', '\n'), mau: ho ? 'sky' : 'yellow' }
        }),
        { k: 'em', hinh: 'ban1', x: 0.065, y: 0.6, r: 0.12, net: thue === 3 ? 'cuoi' : thue === 0 ? 'ngac' : 'vui' },
        { k: 'mc', hinh: 'mayTroi', x: 0.935, y: 0.32, r: 0.08 },
        { k: 'mc2', hinh: 'mayChu', x: 0.935, y: 0.7, r: 0.085 },
      ],
      chu: [{ chu: CHU.em, x: 0.24, y: 0.11, dam: true, nen: 'yellow' }, { chu: CHU.ho, x: 0.76, y: 0.11, dam: true, nen: 'sky' }],
    }
  }
  const [nd, as, muc] = [cd.nd ?? 0, cd.as ?? 0, cd.muc ?? 0]
  const [nong, toi] = [nd >= NGUONG_NONG, as < NGUONG_TOI]
  return {
    vat: [
      { k: 'nk', hinh: 'nhietKe', x: 0.13, y: 0.24, r: 0.12, nhan: `${nd} °C` },
      { k: 'mt', hinh: toi ? 'mayTroi' : 'nang', x: 0.13, y: 0.68, r: 0.11, nhan: `${as}%` },
      { k: 'nao', hinh: 'cpu', x: 0.47, y: 0.44, r: 0.13, nhan: CHU.nao, noi: muc === 1 },
      { k: 'dh', hinh: 'dieuHoa', x: 0.82, y: 0.24, r: 0.13, mo: muc === 2 && nong ? 1 : 0.35, noi: muc === 2 && nong, nhan: muc === 2 ? `${CHU.quat}: ${nong ? CHU.bat : CHU.tat}` : CHU.quat },
      { k: 'den', hinh: 'den', x: 0.82, y: 0.68, r: 0.11, mo: muc === 2 && toi ? 1 : 0.35, noi: muc === 2 && toi, nhan: muc === 2 ? `${CHU.den}: ${toi ? CHU.bat : CHU.tat}` : CHU.den },
    ],
    noi: [
      { a: 'nk', b: 'nao', mui: true, dam: muc === 0, mau: muc === 0 ? 'red' : undefined }, { a: 'mt', b: 'nao', mui: true, dam: muc === 0, mau: muc === 0 ? 'red' : undefined },
      { a: 'nao', b: 'dh', mui: true, dam: muc === 2, mau: muc === 2 ? 'red' : undefined }, { a: 'nao', b: 'den', mui: true, dam: muc === 2, mau: muc === 2 ? 'red' : undefined },
    ],
  }
}
export const draw = (ctx: CanvasRenderingContext2D, s: KeVaChoi<Canh>, _p: Params, view: View): void => veKe(ctx, s, view, san, 0.4)
export const keo = keoKe<Canh>(san)
