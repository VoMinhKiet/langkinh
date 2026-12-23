// Hình của "Thành phố nối mạng": máy có mặt cười đứng trên thảm cỏ, dây mạng, lá thư bay theo dây.
import { taoSan } from '../../../../engine/models/sanChoi.ts'
import { nuaCo, nutTheoId, viTri } from '../../../../engine/models/sanNoi.ts'
import type { Palette, View } from '../../../../engine/models/types.ts'
import { phaMau } from '../../../../engine/views/drawing.ts'
import { veDienThoai, veMayTinh, veRouter, veThu } from '../../../../engine/views/veDoVat.ts'
import { chuVua, coTo, nenPhang } from '../../../../engine/views/veTin.ts'
import { LOAI, luat, tenMay, type ThanhPhoMang } from './san.ts'

type Ctx = CanvasRenderingContext2D
type D2 = [number, number]
function veDayMang(ctx: Ctx, a: D2, b: D2, c: Palette, kieu: 'thuong' | 'dang' | 'moi'): void {
  const net = (mau: string, day: number) => {
    ctx.strokeStyle = mau
    ctx.lineWidth = day * c.line
    ctx.beginPath()
    ctx.moveTo(...a)
    ctx.lineTo(...b)
    ctx.stroke()
  }
  ctx.lineCap = 'round'
  if (kieu === 'moi') ctx.setLineDash([9, 7])
  net(c.ink, 8)
  net(kieu === 'dang' ? c.yellow : kieu === 'moi' ? c.accent : phaMau(ctx, c.blue, c.surface, 0.35), 4.5)
  ctx.setLineDash([])
}
function draw(ctx: Ctx, s: ThanhPhoMang, view: View): void {
  nenPhang(ctx, view)
  const c = view.palette
  const r = nuaCo(view)
  const co = coTo(view)
  const vt = (id: number): D2 => {
    const n = nutTheoId(s.nut, id)
    return n ? viTri(n, view) : [0, 0]
  }
  const thu = s.thu
  for (const [a, b] of s.day) {
    const qua = thu?.duong.some((id, i) => i + 1 < thu.duong.length && i < thu.t && ((id === a && thu.duong[i + 1] === b) || (id === b && thu.duong[i + 1] === a)))
    veDayMang(ctx, vt(a), vt(b), c, qua ? 'dang' : 'thuong')
  }
  if (s.keo?.kieu === 'day') veDayMang(ctx, vt(s.keo.tu), [s.keo.x * view.width, s.keo.y * view.height], c, 'moi')
  const het = thu ? thu.t >= thu.duong.length - 1 : false
  for (const n of s.nut) {
    const [x, y] = viTri(n, view)
    ctx.fillStyle = phaMau(ctx, c.green, c.surface, 0.35)
    ctx.strokeStyle = phaMau(ctx, c.green, c.ink, 0.35)
    ctx.lineWidth = 2 * c.line
    ctx.beginPath()
    ctx.ellipse(x, y + r * 0.85, r * 1.35, r * 0.5, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.stroke()
    const mat = het && thu?.duong[thu.duong.length - 1] === n.id ? 'cuoi' : 'vui'
    if (n.loai === LOAI.may) veMayTinh(ctx, x, y, r, mat, c)
    else if (n.loai === LOAI.dienThoai) veDienThoai(ctx, x, y, r, mat, c)
    else veRouter(ctx, x, y, r, mat, c)
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.lineJoin = 'round'
    ctx.font = `700 ${Math.min(co * 0.8, r * 0.62)}px ${c.font}`
    ctx.strokeStyle = c.surface
    ctx.lineWidth = 5 * c.line
    ctx.strokeText(tenMay(s, n.id), x, y + r * 1.62)
    ctx.fillStyle = c.text
    chuVua(ctx, tenMay(s, n.id), x, y + r * 1.62, r * 5, Math.min(co * 0.8, r * 0.62), c.font, true)
  }
  if (thu) {
    const i = Math.min(Math.floor(thu.t), thu.duong.length - 2)
    const [a, b] = [vt(thu.duong[i]), vt(thu.duong[i + 1])]
    const u = thu.t - i
    const muot = u * u * (3 - 2 * u)
    veThu(ctx, a[0] + (b[0] - a[0]) * muot, a[1] + (b[1] - a[1]) * muot - r * (het ? 1.5 : 0.35 + Math.sin(u * Math.PI) * 0.5), r * 0.6, c)
  }
}
export const san = taoSan<ThanhPhoMang>({ ...luat, draw })
