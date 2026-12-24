import { chuCua, type NutHtml } from '../../../../engine/models/html.ts'
import type { KeVaChoi } from '../../../../engine/models/keVaChoi.ts'
import { canhNay } from '../../../../engine/models/kichBan.ts'
import type { KeoDef, Params, View } from '../../../../engine/models/types.ts'
import { phaMau } from '../../../../engine/views/drawing.ts'
import { veKeTrang } from '../../../../engine/views/veKeTrang.ts'
import { veKe, vePhuKe } from '../../../../engine/views/veKeVaChoi.ts'
import type { San, Vat } from '../../../../engine/views/veSan.ts'
import { chuaNut, chuVua, coTo, nenPhang, PHONG_MA, veKhung } from '../../../../engine/views/veTin.ts'
import { BUOC, type Canh, CHU, MUC } from './model.ts'

type Ctx = CanvasRenderingContext2D
/** Cây phần tử của bước 2. */
function sanCay(cd: Canh): San {
  const doan = (k: string, x: number, y: number): Vat => {
    const kq = cd.trung?.[k]
    return { k, hinh: 'o', x, y, r: 0.08, rk: 0.17, chu: `p ${k}`, ma: true, mau: kq ? 'red' : 'surface', noi: cd.xet === k, mo: kq === false ? 0.55 : 1 }
  }
  const the = (k: string, x: number, y: number, chu = k): Vat => ({ k, hinh: 'o', x, y, r: 0.08, rk: 0.17, chu, ma: true, mau: 'sky' })
  return {
    vat: [
      the('div', 0.5, 0.14), the('h2', 0.13, 0.41, 'h2 A'), doan('B', 0.38, 0.41), the('ul', 0.63, 0.41), doan('D', 0.88, 0.41), the('li', 0.63, 0.63), doan('C', 0.63, 0.86),
      ...['B', 'C', 'D'].filter((k) => cd.trung?.[k] !== undefined).map((k): Vat => ({ k: `d${k}`, hinh: cd.trung![k] ? 'dung' : 'sai', x: { B: 0.38, C: 0.79, D: 0.88 }[k]!, y: k === 'C' ? 0.86 : 0.58, r: 0.05 })),
    ],
    noi: [['div', 'h2'], ['div', 'B'], ['div', 'ul'], ['div', 'D'], ['ul', 'li'], ['li', 'C']].map(([a, b]) => ({ a, b })),
  }
}
/** Vị trí các mục trong lần vẽ gần nhất, để bắt chỗ bấm chuột. */
let mucVe: { x: number; y: number; w: number; h: number }[] = []
export function draw(ctx: Ctx, s: KeVaChoi<Canh>, p: Params, view: View): void {
  const cd = canhNay(s)
  if (cd.loai === 'cay') return veKe(ctx, s, view, sanCay)
  if (cd.loai === 'diem') return veDiem(ctx, cd, view)
  if (p.buoc !== BUOC.gia) return void veKeTrang(ctx, view, cd)
  const laMuc = (n: NutHtml, i: number) => n.the === 'a' && chuCua(n) === MUC[i]
  const vien = veKeTrang(ctx, view, cd, { chiChuot: (n) => laMuc(n, p.chuot - 1) })
  const muc = MUC.map((_, i) => [...vien].find(([n]) => laMuc(n, i))![1])
  if (!view.nhap) mucVe = muc
  if (!p.chuot) return
  // Mũi tên chuột.
  const o = muc[p.chuot - 1]
  const c = view.palette
  const [x, y, r] = [o.x + o.w * 0.75, o.y + o.h * 0.5, coTo(view) * 1.3]
  ctx.fillStyle = c.surface
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2.4 * c.line
  ctx.lineJoin = 'round'
  ctx.beginPath()
  for (const [a, b] of [[0, 0], [0, 1], [0.26, 0.76], [0.42, 1.12], [0.6, 1.03], [0.44, 0.7], [0.74, 0.7]]) ctx.lineTo(x + a * r, y + b * r)
  ctx.closePath()
  ctx.fill()
  ctx.stroke()
}
/** Bảng điểm: mỗi mẫu một hàng, thanh dài theo số chữ số của điểm, người thắng có cúp. */
function veDiem(ctx: Ctx, cd: Canh, view: View): void {
  nenPhang(ctx, view)
  const { width: w, height: h, palette: c } = view
  const co = coTo(view)
  const y0 = chuaNut(view) + co * 0.6
  const thi = cd.thi!
  const nhat = thi.find((t) => t.thang)!
  const cao = Math.min((h - y0 - co * 2.5) / 5, co * 2.5)
  ctx.textBaseline = 'middle'
  ctx.textAlign = 'center'
  veKhung(ctx, w * 0.2, y0 - co * 0.4, w * 0.6, co * 2.2, 8, c.surface, c.ink, 2.4 * c.line)
  // Màu chữ là giá trị trong mẫu CSS, dữ liệu của bài.
  ctx.fillStyle = nhat.mau
  chuVua(ctx, 'Tin hay', w / 2, y0 + co * 0.72, w * 0.55, co * 1.7, c.font, true)
  thi.forEach((t, i) => {
    const y = y0 + co * 2.2 + i * cao
    veKhung(ctx, w * 0.04, y, w * 0.92, cao * 0.84, 6, t.thang ? phaMau(ctx, c.surface, c.yellow, 0.6) : c.surface, t.thang ? c.ink : c.muted, (t.thang ? 3 : 1.6) * c.line)
    const yG = y + cao * 0.42
    const coC = Math.min(co * 1.05, cao * 0.58)
    ctx.fillStyle = t.mau
    ctx.beginPath()
    ctx.arc(w * 0.04 + cao * 0.5, yG, cao * 0.22, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = c.text
    ctx.textAlign = 'left'
    chuVua(ctx, t.chon + (t.manh ? ` ${CHU.manh}` : ''), w * 0.04 + cao, yG, w * 0.42, coC, PHONG_MA, true)
    ctx.textAlign = 'right'
    chuVua(ctx, `${t.so} ${CHU.diem}`, w * 0.7, yG, w * 0.2, coC, c.font, true)
    if (t.thang) chuVua(ctx, CHU.vua, w * 0.945, yG, w * 0.2, coC * 0.9, c.font, true)
  })
}
export const drawPhu = vePhuKe<Canh>
export const keo: KeoDef<KeVaChoi<Canh>> = {
  tim: (_s, p, d) => {
    if (p.buoc !== BUOC.gia) return null
    const i = mucVe.findIndex((o) => d.x >= o.x - 10 && d.x <= o.x + o.w + 10 && d.y >= o.y - 8 && d.y <= o.y + o.h + 8)
    return i < 0 ? null : String(i + 1)
  },
  toi: (_s, p) => p,
  bam: (_s, p, ten) => ({ ...p, chuot: p.chuot === Number(ten) ? 0 : Number(ten) }),
}
