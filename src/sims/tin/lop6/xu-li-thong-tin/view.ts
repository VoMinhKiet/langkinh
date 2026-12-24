import type { KeVaChoi } from '../../../../engine/models/keVaChoi.ts'
import type { Params, View } from '../../../../engine/models/types.ts'
import { keoKe, veKe } from '../../../../engine/views/veKeVaChoi.ts'
import type { HinhVat, San, Vat } from '../../../../engine/views/veSan.ts'
import { CHU, VIEC, type Canh } from './model.ts'

/** Cảnh qua đường: cột đèn bên trái, bạn nhỏ bên phải. */
function duong(cd: Canh): San {
  const buoc = cd.muc === 3 && cd.den === 1
  const mau = cd.den ? 'green' : 'red'
  return {
    dat: 0.82,
    vat: [
      { k: 'cot', hinh: 'o', x: 0.2, y: 0.66, r: 0.16, rong: 0.12, mau: 'muted' },
      { k: 'den', hinh: 'denGiaoThong', x: 0.2, y: 0.34, r: 0.24, noi: cd.muc === 0 },
      { k: 'sang', hinh: 'tron', x: 0.2, y: cd.den ? 0.466 : 0.216, r: 0.075, mau },
      { k: 'ban', hinh: 'ban1', x: buoc ? 0.52 : 0.72, y: 0.7, r: 0.21, net: cd.muc >= 2 ? 'cuoi' : 'vui' },
      ...(cd.muc === 1 ? [{ k: 'tia', hinh: 'tron', x: 0.56, y: 0.5, r: 0.05, mau, tu: 'sang' } satisfies Vat] : []),
      ...(cd.muc === 3 ? [{ k: 'dau', hinh: 'dung', x: 0.9, y: 0.66, r: 0.07 } satisfies Vat] : []),
    ],
    noi: cd.muc === 1 ? [{ a: 'sang', b: 'tia', dut: true, mau }] : [],
    chu: [
      ...(cd.muc === 0 ? [{ chu: CHU.vatMang, x: 0.2, y: 0.72, co: 1.1, dam: true, nen: 'yellow' as const }] : []),
      ...(cd.muc >= 1 ? [{ chu: CHU.duLieu[cd.den], x: 0.49, y: 0.1, co: 1.1, dam: true, nen: mau as 'red' | 'green' }] : []),
    ],
    thoai: cd.muc >= 2 ? [{ k: 'ban', chu: CHU.thongTin[cd.den], x: buoc ? 0.8 : 0.83, y: buoc ? 0.34 : 0.29, w: 0.3 }] : [],
  }
}
/** Bốn việc xếp thành hàng, thẻ thông tin đi từ việc này sang việc kia. */
function bonViec(cd: Canh): San {
  const may = cd.loai === 'may'
  const hinh: HinhVat[] = may ? ['banPhim', 'ram', 'cpu', 'manHinh'] : ['dau0', 'sach', 'den', 'bong']
  const x = [0.14, 0.38, 0.62, 0.86]
  const v = cd.viec
  return {
    vang: true,
    vat: [
      ...hinh.map((h, i): Vat => ({ k: `v${i}`, hinh: h, x: x[i], y: 0.5, r: 0.13, noi: i === v, mo: v >= 0 && v < 4 && i > v ? 0.45 : 1, nhan: (may ? CHU.may : CHU.nguoi)[i] })),
      ...(may && v >= 0 && v < 4 ? [{ k: 'so', hinh: 'o', x: x[v], y: 0.2, r: 0.075, rong: v === 2 ? 2.6 : 1.8, chu: CHU.phep[v], mau: 'yellow', ma: true } satisfies Vat] : []),
    ],
    noi: [0, 1, 2].map((i) => ({ a: `v${i}`, b: `v${i + 1}`, mui: true, dam: i < v, mau: i < v ? 'accent' as const : 'muted' as const })),
    chu: VIEC.map((t, i) => ({ chu: t, x: x[i], y: 0.86, w: 0.24, co: 1.1, dam: true, nen: i <= v ? 'green' as const : 'surface' as const })),
  }
}
export const san = (cd: Canh): San => (cd.loai === 'duong' ? duong(cd) : bonViec(cd))

export const draw = (ctx: CanvasRenderingContext2D, s: KeVaChoi<Canh>, _p: Params, view: View): void => veKe(ctx, s, view, san)
export const keo = keoKe<Canh>(san, (p, k, cd) => (cd.loai === 'duong' && (k === 'den' || k === 'sang') ? { ...p, den: 1 - p.den } : null))
