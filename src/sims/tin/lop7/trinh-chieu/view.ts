import type { KeVaChoi } from '../../../../engine/models/keVaChoi.ts'
import type { Params, View } from '../../../../engine/models/types.ts'
import { phaMau } from '../../../../engine/views/drawing.ts'
import { keoKe, veKe } from '../../../../engine/views/veKeVaChoi.ts'
import { giaySang } from '../../../../engine/views/veKhoiXien.ts'
import type { San, Vat } from '../../../../engine/views/veSan.ts'
import { chuVua, veKhung } from '../../../../engine/views/veTin.ts'
import { type Canh, CHU, DONG, MAU_CHU, tangCap, TIEU_DE, xetTrang, Y_NGAN } from './model.ts'

const TRANG = { x: 0.5, y: 0.5 }

function capDong(cd: Canh): San {
  const y = (i: number) => 0.33 + i * 0.135
  return {
    // Trang chiếu đo theo khung vẽ để sáu dòng luôn nằm gọn trong trang, kể cả khung gần vuông.
    rieng(ctx, p, _s, nen) {
      const c = giaySang(ctx, nen)
      const [x1, y1] = p(0.07, 0.04)
      const [x2, y2] = p(0.93, 0.97)
      veKhung(ctx, x1, y1, x2 - x1, y2 - y1, 10, c.surface, c.ink, 2.6 * c.line)
    },
    vat: [
      ...DONG.map((d, i): Vat => ({ k: `d${i}`, hinh: 'o', x: 0.42 + cd.cap[i] * 0.085, y: y(i), r: 0.055, rong: 4.4, rk: 0.5, chu: d, mau: cd.cap[i] === 0 ? 'green' : cd.cap[i] === 1 ? 'yellow' : 'sky' })),
    ],
    chu: [{ chu: TIEU_DE, ...TRANG, y: 0.16, co: 1.5, dam: true, nen: 'accent' }],
  }
}
function deDoc(cd: Canh): San {
  const m = MAU_CHU[cd.mau]
  const xet = xetTrang(cd.co, cd.mau, cd.y)
  return {
    rieng(ctx, p, _s, nen) {
      const c = giaySang(ctx, nen) // trang chiếu "nền sáng" phải sáng thật, kể cả khi hình có phông tối
      const mau = { toi: c.ink, sang: c.surface, vang: phaMau(ctx, c.yellow, c.surface, 0.35), xanh: phaMau(ctx, c.ink, c.blue, 0.4) }
      const [x1, y1] = p(0.04, 0.06)
      const [xP, yP] = p(0.6, 0.94)
      // Trang chiếu tỉ lệ 4 : 3, cao tương ứng cỡ chữ 540 (khổ mặc định của phần mềm).
      const w = Math.min(xP - x1, ((yP - y1) * 4) / 3)
      const h = (w * 3) / 4
      const y0 = (y1 + yP - h) / 2
      veKhung(ctx, x1, y0, w, h, 4, m.nen === 'sang' ? c.surface : c.ink, c.ink, 2.4 * c.line)
      const pt = h / 540
      ctx.fillStyle = mau[m.chu]
      ctx.textBaseline = 'middle'
      ctx.textAlign = 'center'
      chuVua(ctx, TIEU_DE, x1 + w / 2, y0 + 56 * pt, w * 0.9, 44 * pt, c.font, true)
      ctx.textAlign = 'left'
      const buoc = Math.min(385 / cd.y, 80)
      for (let i = 0; i < cd.y; i++) chuVua(ctx, `• ${Y_NGAN[i]}`, x1 + 40 * pt, y0 + (122 + (i + 0.5) * buoc) * pt, w - 60 * pt, cd.co * pt * 1.15, c.font)
    },
    vat: [
      ...xet.map(([, d], i): Vat => ({ k: `x${i}`, hinh: d ? 'dung' : 'sai', x: 0.66, y: 0.2 + i * 0.2, r: 0.045 })),
      { k: 'ban', hinh: 'dau2', x: 0.81, y: 0.8, r: 0.1, net: xet.every(([, d]) => d) ? 'cuoi' : 'ngac' },
    ],
    chu: xet.map(([t], i) => ({ chu: t, x: 0.705, y: 0.2 + i * 0.2, w: 0.28, trai: true, dam: true, co: 0.95 })),
  }
}
function hieuUng(cd: Canh): San {
  const n = cd.nhay
  const ket = n === 4
  const cu = (x: number) => (ket ? x - 1.1 : x)
  const hien = (k: number) => (n >= k ? 1 : 0)
  return {
    vat: [
      { k: 'trang', hinh: 'o', x: cu(0.5), y: 0.5, r: 0.45, rong: 1.4, rk: 0.77, mau: 'sky' },
      { k: 'tieu', hinh: 'o', x: cu(0.5), y: 0.18, r: 0.08, rong: 4.6, chu: TIEU_DE, mau: 'accent' },
      ...[0, 1].map((i): Vat => ({ k: `y${i}`, hinh: 'o', x: cu(0.33), y: 0.44 + i * 0.22, r: 0.065, rong: 3.2, chu: Y_NGAN[i === 0 ? 0 : 3], mau: 'green', mo: hien(i + 1), noi: n === i + 1 })),
      { k: 'anh', hinh: 'cayXanh', x: cu(0.7), y: 0.56, r: 0.17, mo: hien(3), noi: n === 3 },
      { k: 'trang2', hinh: 'o', x: ket ? 0.5 : 1.6, y: 0.5, r: 0.45, rong: 1.4, rk: 0.77, chu: CHU.ket, mau: 'yellow' },
      { k: 'chuot', hinh: 'chuot', x: 0.945, y: 0.86, r: 0.06, noi: n > 0 },
    ],
  }
}
export const san = (cd: Canh): San => (cd.loai === 'cap' ? capDong(cd) : cd.loai === 'doc' ? deDoc(cd) : hieuUng(cd))
export const draw = (ctx: CanvasRenderingContext2D, s: KeVaChoi<Canh>, _p: Params, view: View): void => veKe(ctx, s, view, san)
export const keo = keoKe<Canh>(san, (p, k, cd) => (cd.loai === 'cap' && /^d[1-4]$/.test(k) ? { ...p, cap: tangCap(p.cap, Number(k[1])) } : null))
