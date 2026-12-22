import type { KeVaChoi } from '../../../../engine/models/keVaChoi.ts'
import type { Palette, Params, View } from '../../../../engine/models/types.ts'
import { keoKe, veKe, vePhuKe } from '../../../../engine/views/veKeVaChoi.ts'
import type { San } from '../../../../engine/views/veSan.ts'
import { chuaNut, chuVua, coTo, nenPhang } from '../../../../engine/views/veTin.ts'
import { type Canh, CHU, trangThai } from './model.ts'
import { veDau } from '../../../../engine/views/veDoVat.ts'

const san = (cd: Canh): San => {
  const xong = cd.dap !== undefined
  return {
    dat: 0.86,
    chua: true,
    vat: [
      { k: 'e', hinh: 'ban0', x: 0.15, y: 0.68, r: 0.18, net: cd.em && !xong ? 'ngac' : 'vui', nhan: CHU.em },
      { k: 'b', hinh: 'ban1', x: 0.85, y: 0.68, r: 0.18, net: xong ? (['vui', 'cuoi', 'ngac'] as const)[cd.net ?? 0] : 'vui', nhan: CHU.ban },
      { k: 'd1', hinh: 'dienThoai', x: 0.31, y: 0.72, r: 0.09 },
      { k: 'd2', hinh: 'dienThoai', x: 0.69, y: 0.72, r: 0.09 },
      ...(cd.em ? [{ k: 't', hinh: 'thu' as const, x: xong ? 0.6 : 0.4, y: 0.72, r: 0.06, noi: !xong }] : []),
      ...(xong && cd.net ? [{ k: 'h', hinh: (cd.net === 1 ? 'traiTim' : 'mua') as 'traiTim' | 'mua', x: 0.5, y: 0.54, r: 0.07, tu: 't' }] : []),
    ],
    thoai: [...(cd.em ? [{ k: 'e', chu: cd.em, x: 0.27, y: 0.22, w: 0.44 }] : []), { k: 'b', chu: cd.dap ?? cd.ban ?? '', x: 0.76, y: 0.22, w: 0.4 }],
  }
}
/** Cây lan tin, trái sang phải: mình, 3 bạn, 9 người, rồi mỗi hàng 3 người của lượt 3. */
export function draw(ctx: CanvasRenderingContext2D, s: KeVaChoi<Canh>, _p: Params, view: View): void {
  const cd = s.canh[s.i]
  if (s.the || cd.loai !== 'lan') return veKe(ctx, s, view, san)
  const { width: w, height: h, palette: c } = view
  nenPhang(ctx, view)
  const co = coTo(view)
  const tren = chuaNut(view)
  const duoi = co * 1.9
  const [y0, y1] = [tren + co * 1.7, h - duoi - 4]
  const o = (y1 - y0) / 9
  const r = [Math.min(o * 1.5, w * 0.06), Math.min(o * 1.15, w * 0.05), Math.min(o * 0.4, w * 0.026), Math.min(o * 0.36, w * 0.02)]
  const cho = (l: number, i: number): [number, number] => {
    if (l === 3) return [w * 0.8 + (i % 3) * Math.min(w * 0.065, r[3] * 3.4), y0 + (Math.floor(i / 3) + 0.5) * o]
    const n = 3 ** l
    return [w * [0.1, 0.32, 0.56][l], y0 + ((i + 0.5) * (y1 - y0)) / n]
  }
  const chan = cd.chan ?? 0
  const luot = cd.luot ?? 0
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillStyle = c.text
  CHU.luot.forEach((t, l) => chuVua(ctx, t, l === 3 ? cho(3, 1)[0] : cho(l, 0)[0], y0 - co * 0.8, w * 0.2, co * 1.05, c.font, true))
  // Đường nối tới người đã nhận tin.
  for (let l = 1; l <= luot; l++) for (let i = 0; i < 3 ** l; i++) {
    if (trangThai(l, i, chan) === 'chua') continue
    const cha = Math.floor(i / 3)
    if (l === 3 && i % 3) continue
    const [ax, ay] = cho(l - 1, cha)
    const [bx, by] = cho(l, i)
    ctx.strokeStyle = l === luot ? c.red : c.muted
    ctx.lineWidth = (l === luot ? 2.6 : 1.6) * c.line
    ctx.beginPath()
    ctx.moveTo(ax + r[l - 1], ay)
    ctx.lineTo(bx - r[l] - 2, by)
    ctx.stroke()
  }
  for (let l = 0; l <= 3; l++) for (let i = 0; i < 3 ** l; i++) {
    const [x, y] = cho(l, i)
    const tt = l > luot || (l === 0 && chan === 3 && luot === 0) ? 'cho' : l === 1 && luot === 1 && trangThai(l, i, chan) === 'dung' ? 'tin' : trangThai(l, i, chan)
    if (l < 2) {
      ctx.globalAlpha = tt === 'cho' && l > 0 || tt === 'chua' ? 0.35 : 1
      veDau(ctx, x, y, r[l] * 0.86, tt === 'tin' ? 'ngac' : 'vui', c, l === 0 ? 0 : 1 + (i % 2))
      ctx.globalAlpha = 1
      if (tt === 'tin' || tt === 'dung') veDauNho(ctx, x + r[l] * 0.8, y - r[l] * 0.75, Math.max(6, r[l] * 0.4), tt, c)
    } else if (tt === 'tin') veDauNho(ctx, x, y, r[l], 'tin', c)
    else {
      ctx.beginPath()
      ctx.arc(x, y, r[l], 0, Math.PI * 2)
      ctx.fillStyle = c.surface
      ctx.fill()
      ctx.strokeStyle = c.muted
      ctx.lineWidth = 1.6 * c.line
      ctx.stroke()
    }
  }
  // Chú giải: hình và dấu, không chỉ màu.
  const muc: ['tin' | 'dung', string][] = [['tin', CHU.tin], ['dung', CHU.dung]]
  muc.forEach(([m, t], i) => {
    const x = w * (i ? 0.42 : 0.05) + co * 0.6
    veDauNho(ctx, x, h - duoi / 2, co * 0.5, m, c)
    ctx.fillStyle = c.text
    ctx.textAlign = 'left'
    chuVua(ctx, t, x + co * 0.8, h - duoi / 2, w * (i ? 0.48 : 0.28), co, c.font, true)
  })
}
/** Đĩa nhỏ có dấu: chấm than là tin giả, dấu tích là đã dừng. */
function veDauNho(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, loai: 'tin' | 'dung', c: Palette): void {
  ctx.beginPath()
  ctx.arc(x, y, r, 0, Math.PI * 2)
  ctx.fillStyle = loai === 'tin' ? c.red : c.green
  ctx.fill()
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 1.4 * c.line
  ctx.stroke()
  ctx.strokeStyle = c.surface
  ctx.lineWidth = Math.max(1.6, r * 0.26)
  ctx.lineCap = 'round'
  ctx.beginPath()
  if (loai === 'tin') {
    ctx.moveTo(x, y - r * 0.55)
    ctx.lineTo(x, y + r * 0.1)
    ctx.moveTo(x, y + r * 0.5)
    ctx.lineTo(x, y + r * 0.52)
  } else {
    ctx.moveTo(x - r * 0.45, y)
    ctx.lineTo(x - r * 0.1, y + r * 0.38)
    ctx.lineTo(x + r * 0.48, y - r * 0.38)
  }
  ctx.stroke()
  ctx.lineCap = 'butt'
}
export const drawPhu = vePhuKe<Canh>
export const keo = keoKe<Canh>(san)
