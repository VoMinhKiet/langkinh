import { formatDecimal } from '../../../../engine/models/decimal.ts'
import type { KeVaChoi } from '../../../../engine/models/keVaChoi.ts'
import type { Params, View } from '../../../../engine/models/types.ts'
import { veBieuTuong } from '../../../../engine/views/bieuTuong.ts'
import { phaMau } from '../../../../engine/views/drawing.ts'
import { keoKe, veKe, vePhuKe } from '../../../../engine/views/veKeVaChoi.ts'
import type { San, Vat } from '../../../../engine/views/veSan.ts'
import { chuVua } from '../../../../engine/views/veTin.ts'
import { type Canh, CHU, ME_CUNG, RA } from './model.ts'

export function san(cd: Canh): San {
  if (cd.loai === 'me' && cd.o && cd.vet) {
    const [cot, hang] = [ME_CUNG[0].length, ME_CUNG.length]
    const o = 0.98 / Math.max(hang, cot * 0.62)
    const cho = (x: number, y: number) => ({ dx: (x - (cot - 1) / 2) * o, dy: (y - (hang - 1) / 2) * o })
    const vet = cd.vet
    return {
      rieng(ctx, p, s, c, co) {
        const [cx, cy] = p(0.5, 0.5)
        const X = (x: number) => cx + cho(x, 0).dx * s
        const Y = (y: number) => cy + cho(0, y).dy * s
        const e = o * s
        ctx.fillStyle = c.surface
        ctx.fillRect(X(0) - e / 2, Y(0) - e / 2, e * cot, e * hang)
        ME_CUNG.forEach((d, y) => [...d].forEach((k, x) => {
          if (k !== '#') return
          ctx.fillStyle = phaMau(ctx, c.surface, c.particle2, 0.6)
          ctx.fillRect(X(x) - e / 2, Y(y) - e / 2, e + 0.5, e + 0.5)
        }))
        ctx.fillStyle = phaMau(ctx, c.surface, c.green, 0.6)
        ctx.fillRect(X(RA[0]) - e / 2, Y(RA[1]) - e / 2, e, e)
        ctx.strokeStyle = c.red
        ctx.lineWidth = 4 * c.line
        ctx.lineJoin = 'round'
        ctx.beginPath()
        vet.forEach((b) => ctx.lineTo(X(b.x), Y(b.y)))
        ctx.stroke()
        ctx.fillStyle = c.text
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        if (cd.o?.x !== RA[0]) veBieuTuong(ctx, 'co', X(RA[0]), Y(RA[1]), e * 0.4, c)
        ctx.textAlign = 'right'
        chuVua(ctx, CHU.ra, X(RA[0]) + e * 0.36, Y(RA[1] + 1) + e * 0.02, e * 4, Math.min(co, e * 0.62), c.font, true)
      },
      vat: [{ k: 'robot', hinh: 'robot', x: 0.5, y: 0.5, ...cho(cd.o.x, cd.o.y), r: o * 0.42, net: cd.o.x === RA[0] ? 'cuoi' : 'vui' }],
    }
  }
  if (cd.loai === 'luong') {
    const gio = cd.gio ?? 0
    return {
      dat: 0.86,
      vat: [
        { k: 'ban', hinh: 'ban1', x: 0.17, y: 0.64, r: 0.24, net: cd.loi ? 'ngac' : cd.tien ? 'cuoi' : 'vui' },
        { k: 'dh', hinh: 'dongHo', x: 0.42, y: 0.26, r: 0.11 },
        { k: 'g', hinh: 'o', x: 0.72, y: 0.26, r: 0.085, rk: 0.36, chu: `${formatDecimal(gio, 1)} ${CHU.gio}`, mau: cd.loi ? 'red' : 'sky' },
        ...(cd.loi ? [{ k: 'x', hinh: 'sai', x: 0.72, y: 0.52, r: 0.1 } as Vat] : []),
        ...(cd.thuong !== undefined ? [{ k: 't', hinh: 'o', x: 0.5, y: 0.5, r: 0.075, rk: 0.3, chu: `${CHU.chuan}: ${formatDecimal(cd.thuong, 1)}`, mau: 'green', tu: 'g' } as Vat] : []),
        ...(cd.them ? [{ k: 'm', hinh: 'o', x: 0.83, y: 0.5, r: 0.075, rk: 0.3, chu: `${CHU.them}: ${formatDecimal(cd.them, 1)}`, mau: 'yellow', tu: 'g' } as Vat] : []),
        ...(cd.tien ? [{ k: 'l', hinh: 'tien', x: 0.42, y: 0.74, r: 0.09 } as Vat, { k: 'tt', hinh: 'o', x: 0.74, y: 0.74, r: 0.085, rk: 0.42, chu: `${cd.tien} ${CHU.nghin}`, mau: 'accent' } as Vat] : []),
      ],
    }
  }
  const [n, i] = [cd.n ?? 2, cd.i]
  // n chấm xếp thành hàng i chấm: vừa khít hình chữ nhật là chia hết. Nhiều quá thì chỉ hiện phép chia.
  const nhieu = n > 60
  return {
    vat: [
      { k: 'n', hinh: 'o', x: 0.26, y: 0.13, r: 0.085, rk: 0.26, chu: `n = ${n}`, mau: 'accent' },
      ...(i ? [{ k: 'i', hinh: 'o', x: 0.72, y: 0.13, r: 0.085, rk: 0.26, chu: `i = ${i}`, mau: 'yellow' } as Vat] : []),
      ...(cd.ket ? [{ k: 'kl', hinh: 'o', x: 0.5, y: 0.9, r: 0.08, rk: 0.5, chu: cd.ket === 'nt' ? CHU.nt : CHU.hop, mau: cd.ket === 'nt' ? 'green' : 'red', noi: true } as Vat] : []),
      ...(nhieu && i ? [{ k: 'pc', hinh: 'o', x: 0.5, y: 0.5, r: 0.12, rk: 0.7, chu: `${n} = ${i} × ${Math.floor(n / i)}${n % i ? ` + ${n % i}` : ''}`, mau: 'surface' } as Vat] : []),
    ],
    rieng(ctx, p, _s, c) {
      if (nhieu) return
      const k = i ?? 10
      const hang = Math.ceil(n / k)
      const [a, b] = p(0.05, 0.26)
      const [d, e] = p(0.95, 0.75)
      // Nằm ngang: mỗi cột có k chấm.
      const o = Math.min((d - a) / hang, (e - b) / k)
      const [x0, y0] = [(a + d) / 2 - (hang * o) / 2, (b + e) / 2 - (k * o) / 2]
      for (let t = 0; t < n; t++) {
        const cotT = Math.floor(t / k)
        const du = i !== undefined && n % i !== 0 && cotT === hang - 1
        ctx.fillStyle = du ? c.red : c.blue
        ctx.beginPath()
        ctx.arc(x0 + (cotT + 0.5) * o, y0 + ((t % k) + 0.5) * o, o * (du ? 0.3 : 0.36), 0, Math.PI * 2)
        ctx.fill()
      }
    },
  }
}
export const draw = (ctx: CanvasRenderingContext2D, s: KeVaChoi<Canh>, _p: Params, view: View): void => veKe(ctx, s, view, san)
export const drawPhu = vePhuKe
export const keo = keoKe<Canh>(san)
