import type { KeVaChoi } from '../../../../engine/models/keVaChoi.ts'
import type { KeoDef, Palette, Params, View } from '../../../../engine/models/types.ts'
import { drawArrow, phaMau } from '../../../../engine/views/drawing.ts'
import { type San, type Vat, veSan } from '../../../../engine/views/veSan.ts'
import { chuVua, coTo, nenPhang, PHONG_MA, veKhung } from '../../../../engine/views/veTin.ts'
import { type Canh, CHU, doi, DON_VI, maHex, NGHIA, nhiPhan, SO_LIEU, tenKiTu, TU, utf8 } from './model.ts'

type Ctx = CanvasRenderingContext2D
export const COT = 16
const giua = (ctx: Ctx, chu: string, x: number, y: number, rong: number, co: number, c: Palette, ma = false) => {
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  chuVua(ctx, chu, x, y, rong, co, ma ? PHONG_MA : c.font, true)
}
/** Khung của bảng ASCII: 6 hàng (hàng 2 tới 7), 16 cột. */
function khungBang(w: number, h: number) {
  const k = { x: w * 0.05, y: h * 0.1, w: w * 0.92, h: h * 0.62 }
  return { ...k, o: k.w / (COT + 1), cao: k.h / 7 }
}
export function draw(ctx: Ctx, s: KeVaChoi<Canh>, p: Params, view: View): void {
  const cd = s.canh[s.i]
  const { width: w, height: h, palette: c } = view
  const co = coTo(view)
  if (cd.loai === 'nghia') return veSan(ctx, view, sanNghia(p.nghia))
  nenPhang(ctx, view)
  if (cd.loai === 'don-vi') {
    const cao = p.dv + 1
    const hB = Math.min(h * 0.17, h / (cao + 1.6))
    for (let i = 0; i <= cao; i++) {
      const y = h * 0.06 + i * ((h * 0.9) / (cao + 1))
      const xong = i <= (cd.nac ?? 0)
      const dang = i === cd.nac
      const x = w * (0.03 + i * 0.04)
      const wB = w * 0.6
      veKhung(ctx, x, y, wB, hB, 8, phaMau(ctx, c.surface, [c.red, c.yellow, c.green, c.blue, c.particle2][cao - i], xong ? 0.45 : 0.12), dang ? c.accent : c.ink, (dang ? 4 : 2) * c.line)
      ctx.fillStyle = xong ? c.text : c.muted
      giua(ctx, xong ? `${doi(p.dl, p.dv, i).toLocaleString('vi-VN')} ${DON_VI[cao - i]}` : DON_VI[cao - i], x + wB / 2, y + hB / 2, wB * 0.94, co * 1.3, c)
      if (i < cao) {
        ctx.fillStyle = c.text
        giua(ctx, '× 1024', x + wB + w * 0.1, y + hB * 1.05, w * 0.15, co * 1.1, c)
        drawArrow(ctx, x + wB + w * 0.018, y + hB * 0.7, x + wB + w * 0.018, y + hB * 1.45, c.ink, 2.6 * c.line)
      }
    }
    return
  }
  if (cd.loai === 'ascii') {
    const g = khungBang(w, h)
    const [hang, cot] = [p.ma >> 4, p.ma & 15]
    for (let i = 0; i <= 6; i++) for (let j = 0; j <= COT; j++) {
      const [x, y] = [g.x + j * g.o, g.y + i * g.cao]
      const ma = (i + 1) * 16 + j - 1
      const dau = i === 0 || j === 0
      const chon = !dau && ma === p.ma
      const tren = (i === 0 && j - 1 === cot) || (j === 0 && i + 1 === hang)
      if (ma === 127 && !dau) continue
      if (i === 0 && j === 0) continue
      veKhung(ctx, x + 1, y + 1, g.o - 2, g.cao - 2, 3, chon ? phaMau(ctx, c.surface, c.yellow, 0.8) : tren ? phaMau(ctx, c.surface, i === 0 ? c.blue : c.red, 0.5) : dau ? null : c.surface, chon ? c.ink : dau ? null : c.grid, (chon ? 3 : 1) * c.line)
      ctx.fillStyle = dau && !tren ? c.muted : c.text
      giua(ctx, dau ? (i === 0 ? (j - 1).toString(16).toUpperCase() : String(i + 1)) : ma === 32 ? '␣' : String.fromCharCode(ma), x + g.o / 2, y + g.cao * 0.53, g.o * 0.9, Math.min(co * 1.05, g.cao * 0.72), c, true)
    }
    const b = nhiPhan(p.ma)
    const o = Math.min(w * 0.055, h * 0.13)
    const xB = w * 0.55 - o * 4.2
    ctx.fillStyle = c.text
    giua(ctx, tenKiTu(p.ma), xB - w * 0.13, h * 0.85, w * 0.13, co * 1.6, c, p.ma !== 32)
    drawArrow(ctx, xB - w * 0.055, h * 0.85, xB - w * 0.012, h * 0.85, c.ink, 2.8 * c.line)
    ;[...b].forEach((k, i) => {
      const x = xB + i * o + (i > 3 ? o * 0.4 : 0)
      veKhung(ctx, x + 1, h * 0.85 - o / 2, o - 2, o, 4, phaMau(ctx, c.surface, i < 4 ? c.red : c.blue, 0.4), c.ink, 2 * c.line)
      ctx.fillStyle = c.text
      giua(ctx, k, x + o / 2, h * 0.855, o, o * 0.62, c, true)
    })
    ctx.fillStyle = c.text
    giua(ctx, `${CHU.hang} ${hang}`, xB + o * 2, h * 0.85 + o / 2 + co * 0.65, o * 4, co * 0.95, c)
    giua(ctx, `${CHU.cot} ${cot}`, xB + o * 6.4, h * 0.85 + o / 2 + co * 0.65, o * 4, co * 0.95, c)
    return
  }
  // Unicode: mỗi chữ cái một cột, bên dưới là các byte của nó.
  const kt = [...TU[p.tu]]
  const o = Math.min((w * 0.94) / kt.length, w * 0.24)
  const x0 = (w - o * kt.length) / 2
  let tong = 0
  kt.forEach((k, i) => {
    const xong = i < (cd.so ?? 0)
    const x = x0 + (i + 0.5) * o
    const dang = i === (cd.so ?? 0) - 1
    veKhung(ctx, x - o * 0.3, h * 0.07, o * 0.6, h * 0.24, 8, dang ? phaMau(ctx, c.surface, c.yellow, 0.6) : c.surface, dang ? c.accent : c.ink, (dang ? 3.6 : 2) * c.line)
    ctx.fillStyle = c.text
    giua(ctx, k === ' ' ? '␣' : k, x, h * 0.195, o * 0.5, Math.min(h * 0.17, o * 0.42), c)
    if (!xong) return
    const m = k.codePointAt(0) ?? 0
    giua(ctx, maHex(m), x, h * 0.37, o * 0.9, co * 1.05, c, true)
    utf8(m).forEach((b, j) => {
      const y = h * (0.44 + j * 0.135)
      veKhung(ctx, x - o * 0.44, y, o * 0.88, h * 0.115, 5, phaMau(ctx, c.surface, [c.green, c.blue, c.particle2, c.red][j], 0.4), c.ink, 1.8 * c.line)
      ctx.fillStyle = c.text
      giua(ctx, nhiPhan(b), x, y + h * 0.06, o * 0.82, co * 1.1, c, true)
      tong++
    })
  })
  ctx.fillStyle = c.text
  giua(ctx, CHU.tong(tong), w / 2, h * 0.93, w * 0.8, co * 1.2, c)
}
function sanNghia(i: number): San {
  const n = NGHIA[i]
  return {
    dat: 0.86,
    vat: [
      ...(n.hinh === 'hop' ? [{ k: 'v', hinh: 'o', x: 0.24, y: 0.58, r: 0.2, rong: 1.5, chu: CHU.giay, mau: 'yellow' } as Vat] : [{ k: 'v', hinh: n.hinh, x: 0.24, y: 0.58, r: 0.24 } as Vat]),
      { k: 'so', hinh: 'o', x: 0.24, y: 0.17, r: 0.1, rong: 1.7, chu: SO_LIEU, mau: 'sky' },
      { k: 'ban', hinh: 'ban1', x: 0.76, y: 0.64, r: 0.24, net: i === 0 ? 'ngac' : 'cuoi' },
    ],
    thoai: [{ k: 'ban', chu: n.ket, x: 0.62, y: 0.2, w: 0.34 }],
  }
}
export const keo: KeoDef<KeVaChoi<Canh>> = {
  tim(s, _p, d) {
    if (s.canh[s.i].loai !== 'ascii') return null
    const g = khungBang(d.width, d.height)
    const [i, j] = [Math.floor((d.y - g.y) / g.cao), Math.floor((d.x - g.x) / g.o)]
    const ma = (i + 1) * 16 + j - 1
    return i >= 1 && i <= 6 && j >= 1 && j <= COT && ma <= 126 ? `ma${ma}` : null
  },
  toi: (_s, p) => p,
  bam: (_s, p, ten) => ({ ...p, ma: Number(ten.slice(2)) }),
}
