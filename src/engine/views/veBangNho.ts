// Bảng quy tắc nhỏ (bảng cộng nhị phân, bảng chân lí, bảng chia...) tự co cho vừa khung, hàng đang dùng được tô và có mũi tên.
import type { Palette } from '../models/types.ts'
import { phaMau, rongChu, taoNho } from './drawing.ts'
import { phongChu, veKhung, type Khung } from './veTin.ts'

export interface BangNho {
  dau: readonly string[]
  hang: readonly (readonly string[])[]
  /** Hàng đang dùng (từ 0); −1 hoặc bỏ trống là không tô hàng nào. */
  dang?: number
  /** Vẽ mũi tên đi lên bên phải cột cuối (vd đọc số dư từ dưới lên). */
  muiLen?: boolean
}

const nhoCo = taoNho<number>()
/** Ô mở đầu bằng ✓ hoặc ✗: dấu do app tự vẽ, không nhờ phông chữ của máy. Phần chữ đứng sau dấu. */
function veODau(ctx: CanvasRenderingContext2D, chu: string, giua: number, y: number, co: number, c: Palette): void {
  const dung = chu[0] === '✓'
  const con = chu.slice(1).trim()
  const x = giua - (con ? co * 0.95 + rongChu(ctx, con) : co * 0.7) / 2
  ctx.save()
  ctx.strokeStyle = dung ? c.green : c.red
  ctx.lineWidth = Math.max(1.6, co * 0.17)
  ctx.lineCap = ctx.lineJoin = 'round'
  ctx.beginPath()
  if (dung) {
    ctx.moveTo(x, y + co * 0.02)
    ctx.lineTo(x + co * 0.25, y + co * 0.28)
    ctx.lineTo(x + co * 0.7, y - co * 0.3)
  } else {
    ctx.moveTo(x + co * 0.08, y - co * 0.28)
    ctx.lineTo(x + co * 0.62, y + co * 0.28)
    ctx.moveTo(x + co * 0.62, y - co * 0.28)
    ctx.lineTo(x + co * 0.08, y + co * 0.28)
  }
  ctx.stroke()
  ctx.restore()
  if (!con) return
  ctx.textAlign = 'left'
  ctx.fillText(con, x + co * 0.95, y)
  ctx.textAlign = 'center'
}
export function veBangNho(ctx: CanvasRenderingContext2D, k: Khung, b: BangNho, c: Palette, coLonNhat: number): void {
  if (k.w < 30 || k.h < 30) return
  ctx.save()
  const n = b.hang.length + 1
  const du = b.muiLen ? 2 : 0
  let co = Math.min(coLonNhat, k.h / n / 1.5)
  let rong: number[] = []
  const do_ = () => {
    phongChu(ctx, c, co, true)
    rong = b.dau.map((d, i) => Math.max(rongChu(ctx, d), ...b.hang.map((h) => rongChu(ctx, h[i] ?? ''))) + co * 1.5)
    return rong.reduce((a, x) => a + x, 0) + co * (1.4 + du)
  }
  co = nhoCo([k.w.toFixed(1), co.toFixed(2), du, c.font, b.dau.join('\t'), ...b.hang.map((h) => h.join('\t'))].join('|'), () => {
    while (do_() > k.w && co > 6) co *= 0.95
    return co
  })
  const cao = Math.min(k.h / n, co * 2.5)
  // Còn chỗ thì nới các cột ra cho thoáng.
  const noi = Math.min(co * 2, (k.w - do_()) / rong.length)
  rong = rong.map((r) => r + noi)
  const w = rong.reduce((a, x) => a + x, 0) + co * 1.4
  const x0 = k.x + (k.w - w - co * du) / 2
  const y0 = k.y + (k.h - cao * n) / 2
  veKhung(ctx, x0, y0, w, cao * n, co * 0.5, c.surface, null)
  ctx.save()
  ctx.beginPath()
  ctx.roundRect(x0, y0, w, cao * n, co * 0.5)
  ctx.clip()
  ctx.fillStyle = phaMau(ctx, c.surface, c.accent, 0.25)
  ctx.fillRect(x0, y0, w, cao)
  const dang = b.dang ?? -1
  if (dang >= 0) {
    ctx.fillStyle = phaMau(ctx, c.surface, c.yellow, 0.6)
    ctx.fillRect(x0, y0 + cao * (dang + 1), w, cao)
  }
  ctx.restore()
  ctx.strokeStyle = c.grid
  ctx.lineWidth = 1.5 * c.line
  ctx.beginPath()
  for (let i = 1; i < n; i++) {
    ctx.moveTo(x0, y0 + cao * i)
    ctx.lineTo(x0 + w, y0 + cao * i)
  }
  ctx.stroke()
  if (dang >= 0) {
    const y = y0 + cao * (dang + 1.5)
    ctx.fillStyle = c.accent
    ctx.beginPath()
    ctx.moveTo(x0 + co * 0.35, y - co * 0.42)
    ctx.lineTo(x0 + co * 1.15, y)
    ctx.lineTo(x0 + co * 0.35, y + co * 0.42)
    ctx.closePath()
    ctx.fill()
  }
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillStyle = c.text
  ;[b.dau, ...b.hang].forEach((h, i) => {
    let x = x0 + co * 1.4
    phongChu(ctx, c, co, i === 0 || i - 1 === dang)
    h.forEach((chu, j) => {
      const giua = x + rong[j] / 2
      const y = y0 + cao * (i + 0.52)
      if (/^[✓✗]/.test(chu)) veODau(ctx, chu, giua, y, co, c)
      else ctx.fillText(chu, giua, y)
      x += rong[j]
    })
  })
  veKhung(ctx, x0, y0, w, cao * n, co * 0.5, null, c.ink, 2.2 * c.line)
  if (b.muiLen) {
    const x = x0 + w + co
    ctx.strokeStyle = c.accent
    ctx.lineWidth = 3.5 * c.line
    ctx.lineCap = 'round'
    ctx.beginPath()
    ctx.moveTo(x, y0 + cao * n)
    ctx.lineTo(x, y0 + cao * 1.1)
    ctx.moveTo(x - co * 0.45, y0 + cao * 1.1 + co * 0.6)
    ctx.lineTo(x, y0 + cao * 1.1)
    ctx.lineTo(x + co * 0.45, y0 + cao * 1.1 + co * 0.6)
    ctx.stroke()
  }
  ctx.restore()
}
