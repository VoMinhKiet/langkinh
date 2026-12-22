import type { KeVaChoi } from '../../../../engine/models/keVaChoi.ts'
import type { Palette, Params, View } from '../../../../engine/models/types.ts'
import { veBieuTuong } from '../../../../engine/views/bieuTuong.ts'
import { phaMau } from '../../../../engine/views/drawing.ts'
import { chuVua, coTo, type Khung, nenPhang, PHONG_MA, phongChu, veKhung } from '../../../../engine/views/veTin.ts'
import { BIT_MAU, type Canh, CAO_ANH, CHU, diemAnh, DO_SAU, doMau, dungLuong, giaTri, layMau, mbAnh, RONG_ANH, song, TAN_SO } from './model.ts'

type Ctx = CanvasRenderingContext2D
// Màu điểm ảnh và màu đèn là dữ liệu của bài nên được tính ra rgb(), không lấy từ bảng màu giao diện.
const rgb = ([r, g, b]: readonly [number, number, number]) => `rgb(${r} ${g} ${b})`
const giua = (ctx: Ctx, chu: string, x: number, y: number, rong: number, co: number, c: Palette, ma = false) => {
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  chuVua(ctx, chu, x, y, rong, co, ma ? PHONG_MA : c.font, true)
}
export function draw(ctx: Ctx, _s: KeVaChoi<Canh>, p: Params, view: View): void {
  nenPhang(ctx, view)
  ;[veSong, veDungLuong, veRgb, veDoSau][p.buoc](ctx, p, view)
}
function veSong(ctx: Ctx, p: Params, view: View): void {
  const { width: w, height: h, palette: c } = view
  const co = coTo(view)
  const g: Khung = { x: w * 0.06, y: h * 0.13, w: w * 0.9, h: h * 0.76 }
  veKhung(ctx, g.x, g.y, g.w, g.h, 6, c.surface, c.ink, 2 * c.line)
  const Y = (v: number) => g.y + g.h * (0.5 - v * 0.45)
  const X = (t: number) => g.x + t * g.w
  if (p.bit <= 5) {
    ctx.strokeStyle = c.grid
    ctx.lineWidth = 1
    ctx.beginPath()
    for (let m = 0; m < 2 ** p.bit; m++) {
      ctx.moveTo(g.x, Y(giaTri(m, p.bit)))
      ctx.lineTo(g.x + g.w, Y(giaTri(m, p.bit)))
    }
    ctx.stroke()
  }
  const mau = layMau(p.mau, p.bit)
  const o = 1 / p.mau
  ctx.fillStyle = phaMau(ctx, c.surface, c.red, 0.28)
  for (const m of mau) ctx.fillRect(X(m.t), Y(giaTri(m.muc, p.bit)), o * g.w + 0.5, g.y + g.h - Y(giaTri(m.muc, p.bit)) - 1)
  ctx.lineWidth = 3.4 * c.line
  ctx.strokeStyle = c.blue
  ctx.beginPath()
  for (let i = 0; i <= 200; i++) ctx.lineTo(X(i / 200), Y(song(i / 200)))
  ctx.stroke()
  ctx.strokeStyle = c.red
  ctx.beginPath()
  for (const m of mau) {
    ctx.lineTo(X(m.t), Y(giaTri(m.muc, p.bit)))
    ctx.lineTo(X(m.t + o), Y(giaTri(m.muc, p.bit)))
  }
  ctx.stroke()
  const r = Math.min(g.w / p.mau / 3.4, 5)
  ctx.fillStyle = c.ink
  for (const m of mau) {
    ctx.beginPath()
    ctx.arc(X(m.t), Y(giaTri(m.muc, p.bit)), r, 0, Math.PI * 2)
    ctx.fill()
  }
  for (const [x, m, t] of [[0.2, c.blue, CHU.that], [0.55, c.red, CHU.so]] as const) {
    ctx.strokeStyle = m
    ctx.lineWidth = 5 * c.line
    ctx.beginPath()
    ctx.moveTo(w * x, h * 0.065)
    ctx.lineTo(w * x + co * 2, h * 0.065)
    ctx.stroke()
    ctx.fillStyle = c.text
    ctx.textAlign = 'left'
    ctx.textBaseline = 'middle'
    phongChu(ctx, c, co, true)
    ctx.fillText(t, w * x + co * 2.5, h * 0.065)
  }
}
function veDungLuong(ctx: Ctx, p: Params, view: View): void {
  const { width: w, height: h, palette: c } = view
  const co = coTo(view)
  veBieuTuong(ctx, 'nhac', w * 0.5, h * 0.18, h * 0.12, c)
  const so = [TAN_SO[p.tan], BIT_MAU, p.kenh + 1, p.giay]
  const rong = w * 0.2
  so.forEach((v, i) => {
    const x = w * (0.14 + i * 0.24)
    veKhung(ctx, x - rong / 2, h * 0.38, rong, h * 0.17, 8, phaMau(ctx, c.surface, [c.blue, c.green, c.yellow, c.red][i], 0.4), c.ink, 2 * c.line)
    ctx.fillStyle = c.text
    giua(ctx, v.toLocaleString('vi-VN'), x, h * 0.468, rong * 0.9, co * 1.35, c)
    giua(ctx, CHU.nhan[i], x, h * 0.61, rong * 1.12, co, c)
    if (i < 3) giua(ctx, '×', x + w * 0.12, h * 0.468, w * 0.04, co * 1.5, c)
  })
  ctx.fillStyle = c.text
  giua(ctx, ': 8 : 1024 : 1024 =', w * 0.33, h * 0.83, w * 0.42, co * 1.3, c)
  veKhung(ctx, w * 0.57, h * 0.73, w * 0.34, h * 0.2, 10, phaMau(ctx, c.surface, c.accent, 0.35), c.ink, 2.6 * c.line)
  ctx.fillStyle = c.text
  giua(ctx, CHU.ra(dungLuong(p.tan, p.kenh, p.giay)), w * 0.74, h * 0.835, w * 0.3, co * 1.7, c)
}
function veRgb(ctx: Ctx, p: Params, view: View): void {
  const { width: w, height: h, palette: c } = view
  const co = coTo(view)
  // Phòng tối: ba vòng sáng chồng nhau, chỗ chồng cộng sáng.
  const g: Khung = { x: w * 0.03, y: h * 0.05, w: w * 0.5, h: h * 0.9 }
  ctx.save()
  ctx.beginPath()
  ctx.rect(g.x, g.y, g.w, g.h)
  ctx.clip()
  ctx.fillStyle = rgb([0, 0, 0])
  ctx.fillRect(g.x, g.y, g.w, g.h)
  ctx.globalCompositeOperation = 'lighter'
  const r = Math.min(g.w, g.h) * 0.29
  const [cx, cy] = [g.x + g.w / 2, g.y + g.h * 0.53]
  ;[[p.r, 0, 0], [0, p.g, 0], [0, 0, p.b]].forEach((m, i) => {
    const a = ((-90 + i * 120) * Math.PI) / 180
    ctx.fillStyle = rgb(m as [number, number, number])
    ctx.beginPath()
    ctx.arc(cx + Math.cos(a) * r * 0.62, cy + Math.sin(a) * r * 0.62, r, 0, Math.PI * 2)
    ctx.fill()
  })
  ctx.restore()
  veKhung(ctx, g.x, g.y, g.w, g.h, 0, null, c.ink, 2.6 * c.line)
  const x = w * 0.77
  veKhung(ctx, x - w * 0.19, h * 0.05, w * 0.38, h * 0.3, 10, rgb([p.r, p.g, p.b]), c.ink, 2.8 * c.line)
  ctx.fillStyle = c.text
  giua(ctx, CHU.ma(p.r, p.g, p.b), x, h * 0.43, w * 0.4, co * 1.3, c)
  ;[p.r, p.g, p.b].forEach((v, i) => {
    const y = h * (0.52 + i * 0.155)
    veKhung(ctx, x - w * 0.19, y, w * 0.38, h * 0.13, 6, phaMau(ctx, c.surface, [c.red, c.green, c.blue][i], 0.4), c.ink, 2 * c.line)
    ctx.fillStyle = c.text
    giua(ctx, `${'RGB'[i]}  ${v.toString(2).padStart(8, '0')}`, x, y + h * 0.068, w * 0.35, co * 1.25, c, true)
  })
}
function veDoSau(ctx: Ctx, p: Params, view: View): void {
  const { width: w, height: h, palette: c } = view
  const co = coTo(view)
  const o = Math.min((w * 0.62) / RONG_ANH, (h * 0.9) / CAO_ANH)
  const [x0, y0] = [w * 0.04, (h - o * CAO_ANH) / 2]
  for (let i = 0; i < CAO_ANH; i++) for (let j = 0; j < RONG_ANH; j++) {
    ctx.fillStyle = rgb(doMau(diemAnh(i, j), p.do))
    ctx.fillRect(x0 + j * o, y0 + i * o, o + 0.5, o + 0.5)
  }
  veKhung(ctx, x0, y0, o * RONG_ANH, o * CAO_ANH, 0, null, c.ink, 2.6 * c.line)
  // Ba cột so dung lượng.
  const xT = x0 + o * RONG_ANH + w * 0.03
  const o2 = (w * 0.98 - xT) / 3
  const max = mbAnh(2)
  DO_SAU.forEach((d, i) => {
    const hC = Math.max(4, (h * 0.62 * mbAnh(i)) / max)
    const x = xT + (i + 0.5) * o2
    const chon = i === p.do
    veKhung(ctx, x - o2 * 0.36, h * 0.86 - hC, o2 * 0.72, hC, 4, phaMau(ctx, c.surface, chon ? c.accent : c.muted, chon ? 0.6 : 0.3), c.ink, (chon ? 3 : 1.6) * c.line)
    ctx.fillStyle = c.text
    giua(ctx, CHU.ra(mbAnh(i)), x, h * 0.86 - hC - co * 0.9, o2 * 0.98, co, c)
    giua(ctx, `${d} bit`, x, h * 0.93, o2 * 0.8, co * 1.05, c)
  })
}
