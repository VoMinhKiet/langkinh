import type { KeVaChoi } from '../../../../engine/models/keVaChoi.ts'
import type { Params, View } from '../../../../engine/models/types.ts'
import { keoKe, veKe } from '../../../../engine/views/veKeVaChoi.ts'
import type { HinhVat, San, Vat } from '../../../../engine/views/veSan.ts'
import { type Canh, CHU, DIA_CHI } from './model.ts'

function diaChi(cd: Canh): San {
  const o = cd.o
  const noi = (i: number) => o === i
  return {
    vat: [
      { k: 'ten', hinh: 'o', x: 0.25, y: 0.38, r: 0.1, rong: 2.9, rk: 0.34, chu: DIA_CHI.ten, ma: true, mau: 'green', noi: noi(1) },
      { k: 'a', hinh: 'tron', x: 0.5, y: 0.38, r: 0.09, chu: '@', ma: true, mau: 'yellow', noi: noi(2) },
      { k: 'may', hinh: 'o', x: 0.75, y: 0.38, r: 0.1, rong: 2.9, rk: 0.34, chu: DIA_CHI.may, ma: true, mau: 'blue', noi: noi(3) },
      ...(o === 4 ? [{ k: 'khoa', hinh: 'khoa', x: 0.24, y: 0.8, r: 0.1, noi: true } satisfies Vat] : []),
    ],
    chu: [
      ...(o >= 1 && o < 4 ? [{ chu: CHU.dangNhap, x: 0.25, y: 0.62, w: 0.36, co: 1.1, dam: true }] : []),
      ...(o === 2 ? [{ chu: CHU.acong, x: 0.5, y: 0.62, w: 0.2, co: 1.1, dam: true }] : []),
      ...(o >= 3 && o < 4 ? [{ chu: CHU.mayChu, x: 0.76, y: 0.62, w: 0.42, co: 1.1, dam: true }] : []),
      ...(o === 4 ? [{ chu: CHU.matKhau, x: 0.62, y: 0.8, w: 0.6, co: 1.25, dam: true, nen: 'red' as const }] : []),
    ],
  }
}
function gui(cd: Canh): San {
  const hinh: HinhVat[] = ['laptop', 'mayChu', 'quaCau', 'mayChu', 'laptop']
  const x = [0.1, 0.31, 0.5, 0.69, 0.9]
  return {
    vat: [
      ...hinh.map((h, i): Vat => ({ k: `t${i}`, hinh: h, x: x[i], y: 0.55, r: i % 4 === 0 ? 0.12 : 0.11, nhan: CHU.tram[i], net: i === 4 && !cd.mo ? 'ngu' : i === cd.o ? 'cuoi' : 'vui', noi: i === cd.o, mo: i === 4 && !cd.mo ? 0.55 : 1 })),
      { k: 'thu', hinh: 'thu', x: cd.o === 4 ? 0.78 : x[cd.o], y: cd.o === 4 ? 0.36 : 0.3, r: 0.075, mau: 'yellow' },
    ],
    noi: [0, 1, 2, 3].map((i) => ({ a: `t${i}`, b: `t${i + 1}`, dam: i < cd.o, mau: i < cd.o ? ('green' as const) : ('muted' as const) })),
    chu: [
      ...(cd.o === 0 ? [{ chu: CHU.thu.join('\n'), x: 0.42, y: 0.15, w: 0.6, dam: true, nen: 'surface' as const }] : []),
      ...(!cd.mo ? [{ chu: CHU.tat, x: 0.9, y: 0.36, w: 0.2, dam: true, mau: 'muted' as const }] : []),
    ],
    thoai: cd.o === 4 ? [{ k: 't4', chu: CHU.doc, x: 0.84, y: 0.14, w: 0.32 }] : [],
  }
}
export const san = (cd: Canh): San => (cd.loai === 'gui' ? gui(cd) : diaChi(cd))
export const draw = (ctx: CanvasRenderingContext2D, s: KeVaChoi<Canh>, _p: Params, view: View): void => veKe(ctx, s, view, san)
export const keo = keoKe<Canh>(san)
