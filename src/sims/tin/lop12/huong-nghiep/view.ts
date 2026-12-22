import type { KeVaChoi } from '../../../../engine/models/keVaChoi.ts'
import type { Params, View } from '../../../../engine/models/types.ts'
import { keoKe, veKe, vePhuKe } from '../../../../engine/views/veKeVaChoi.ts'
import type { San, Vat } from '../../../../engine/views/veSan.ts'
import { BENH, type Canh, CHU, LINH_VUC } from './model.ts'

function sanBenh(cd: Canh): San {
  const B = BENH[cd.b ?? 0]
  const k = cd.k ?? -1
  const K = B.kiem[Math.min(k, B.kiem.length - 1)]
  return {
    dat: 0.86,
    chua: true,
    vat: [
      { k: 't', hinh: 'ban2', x: k < 0 ? 0.2 : 0.33, y: 0.68, r: 0.18, net: K?.trung || cd.sua ? 'cuoi' : 'vui', nhan: CHU.tho },
      { k: 'm', hinh: 'mayTinh', x: 0.56, y: 0.7, r: 0.15, mo: cd.sua ? 1 : 0.65, noi: cd.sua },
      { k: 'n', hinh: 'ban1', x: 0.84, y: 0.68, r: 0.18, net: cd.sua ? 'cuoi' : 'ngac', nhan: CHU.khach },
      ...(k >= 0 ? [{ k: `k${Math.min(k, B.kiem.length - 1)}`, hinh: K.hinh, x: 0.2, y: 0.23, r: 0.1, noi: K.trung, nhan: cd.sua ? B.sua : K.ten }] : []),
      ...(k >= 0 && !cd.sua ? [{ k: `d${k}`, hinh: (K.trung ? 'dung' : 'timKiem') as 'dung' | 'timKiem', x: 0.33, y: 0.18, r: 0.05 }] : []),
    ],
    thoai: k < 0 || cd.sua ? [{ k: 'n', chu: cd.sua ? CHU.xong : B.bao, x: 0.7, y: 0.22, w: 0.46 }] : [],
  }
}
function sanNoi(cd: Canh): San {
  const L = LINH_VUC[cd.lv ?? 0]
  const v = cd.v ?? -1
  const cho = [[0.17, 0.3], [0.5, 0.2], [0.83, 0.3]]
  return {
    dat: 0.88,
    chua: true,
    vat: [
      { k: 'l', hinh: L.hinh, x: 0.68, y: 0.68, r: 0.14, nhan: L.ten },
      { k: 't', hinh: 'ban0', x: 0.35, y: 0.7, r: 0.17, net: v < 0 ? 'vui' : 'cuoi', nhan: CHU.nguoi },
      ...L.viec.map((w, i): Vat => ({ k: `v${i}`, hinh: w.hinh, x: cho[i][0], y: cho[i][1], r: i === v ? 0.12 : 0.09, nhan: w.ngan, noi: i === v, mo: v >= 0 && i !== v ? 0.5 : 1 })),
    ],
    noi: v >= 0 ? [{ a: 't', b: `v${v}`, dam: true, mau: 'accent' }] : [],
  }
}
const san = (cd: Canh): San => (cd.loai === 'benh' ? sanBenh(cd) : sanNoi(cd))
export const draw = (ctx: CanvasRenderingContext2D, s: KeVaChoi<Canh>, _p: Params, view: View): void => veKe(ctx, s, view, san)
export const drawPhu = vePhuKe<Canh>
export const keo = keoKe<Canh>(san)
