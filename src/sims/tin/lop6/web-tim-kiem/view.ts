import type { KeVaChoi } from '../../../../engine/models/keVaChoi.ts'
import type { Params, View } from '../../../../engine/models/types.ts'
import { keoKe, veKe } from '../../../../engine/views/veKeVaChoi.ts'
import type { HinhVat, San, Vat } from '../../../../engine/views/veSan.ts'
import { BAI, GOC, khop, TRANG, TU_KHOA, type Canh } from './model.ts'

const HINH: HinhVat[] = ['sach', 'nhom', 'cayXanh', 'meo', 'cayXanh']

function web(cd: Canh): San {
  const t = TRANG[cd.trang]
  const cho = [[0.77, 0.2], [0.66, 0.5], [0.88, 0.5], [0.66, 0.8], [0.88, 0.8]]
  return {
    vat: [
      // Trình duyệt bên trái: khung, thanh địa chỉ, hình của trang, hai liên kết.
      { k: 'khung', hinh: 'o', x: 0.28, y: 0.5, r: 0.44, rong: 1, mau: 'surface' },
      { k: 'dc', hinh: 'o', x: 0.28, y: 0.145, r: 0.055, rong: 7.2, chu: GOC + t.duoi, mau: 'yellow', ma: true },
      { k: 'hinh', hinh: HINH[cd.trang], x: 0.28, y: 0.47, r: 0.12 },
      ...t.den.map((d, i): Vat => ({ k: `l${d}`, hinh: 'o', x: 0.28, dx: (i - 0.5) * 0.42, y: 0.82, r: 0.06, rong: 3.2, chu: TRANG[d].ten, mau: 'blue' })),
      // Sơ đồ các trang bên phải.
      ...TRANG.map((_, i): Vat => ({ k: `t${i}`, hinh: 'vanBan', x: cho[i][0], y: cho[i][1] - 0.04, r: 0.085, nhan: TRANG[i].ten, noi: i === cd.trang })),
    ],
    noi: [
      ...TRANG.slice(1).map((_, i) => ({ a: `t${i < 2 ? 0 : i - 1}`, b: `t${i + 1}`, mau: 'muted' as const })),
      ...t.den.map((d) => ({ a: `t${cd.trang}`, b: `t${d}`, mui: true, mau: 'blue' as const })),
    ],
    chu: [
      { chu: t.ten, x: 0.28, y: 0.27, co: 1.35, dam: true, w: 0.4 },
    ],
  }
}
function tim(cd: Canh): San {
  const khoa = TU_KHOA[cd.khoa]
  const xong = cd.da > BAI.length
  return {
    vat: [
      { k: 'o', hinh: 'o', x: 0.44, y: 0.11, r: 0.07, rong: 6, chu: khoa, mau: 'surface', noi: cd.da === 0 },
      ...BAI.map((b, i): Vat => {
        const da = i < cd.da
        const dung = da && khop(b, khoa)
        return { k: `b${i}`, hinh: 'o', x: 0.27 + (i % 2) * 0.47, y: 0.37 + Math.floor(i / 2) * 0.25, r: 0.085, rong: 3.55, chu: xuong(b), mau: dung ? 'green' : 'surface', mo: da && !dung ? 0.35 : 1 }
      }),
      ...BAI.flatMap((b, i): Vat[] => (i < cd.da ? [{ k: `d${i}`, hinh: khop(b, khoa) ? 'dung' : 'sai', x: 0.27 + (i % 2) * 0.47, dx: 0.3, dy: -0.07, y: 0.37 + Math.floor(i / 2) * 0.25, r: 0.035, mo: khop(b, khoa) ? 1 : 0.5 }] : [])),
      { k: 'kinh', hinh: 'timKiem', ...(xong || cd.da === 0 ? { x: 0.88, y: 0.11 } : { x: 0.27 + ((cd.da - 1) % 2) * 0.47, dx: -0.3, y: 0.42 + Math.floor((cd.da - 1) / 2) * 0.25 }), r: 0.085 },
    ],
  }
}
/** Tên bài dài thì chia hai dòng ở khoảng trắng gần giữa. */
function xuong(s: string): string {
  const tu = s.split(' ')
  const nua = Math.ceil(tu.length / 2)
  return `${tu.slice(0, nua).join(' ')}\n${tu.slice(nua).join(' ')}`
}
export const san = (cd: Canh): San => (cd.loai === 'web' ? web(cd) : tim(cd))
export const draw = (ctx: CanvasRenderingContext2D, s: KeVaChoi<Canh>, _p: Params, view: View): void => veKe(ctx, s, view, san)
export const keo = keoKe<Canh>(san, (p, k, cd) => (cd.loai === 'web' && /^[lt]\d$/.test(k) && TRANG[cd.trang].den.includes(Number(k[1])) ? { ...p, trang: Number(k[1]) } : null))
