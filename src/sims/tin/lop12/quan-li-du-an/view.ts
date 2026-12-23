// Hình: tờ lịch treo tường, mỗi việc là một thanh gỗ 3D trượt vào đúng ngày của nó. Chỉ có hình học và màu.
import type { KeVaChoi } from '../../../../engine/models/keVaChoi.ts'
import { canhNay } from '../../../../engine/models/kichBan.ts'
import { buocCu, vaoBuoc } from '../../../../engine/models/tungDong.ts'
import type { Palette, Params, View } from '../../../../engine/models/types.ts'
import { type TenBieuTuong, veBieuTuong } from '../../../../engine/views/bieuTuong.ts'
import { phaMau } from '../../../../engine/views/drawing.ts'
import { vePhuKe } from '../../../../engine/views/veKeVaChoi.ts'
import { veHopXien } from '../../../../engine/views/veKhoiXien.ts'
import { chuaNut, chuVua, coTo, nenPhang, veKhung } from '../../../../engine/views/veTin.ts'
import { type Canh, CHU, SO_NGAY, type Thanh } from './model.ts'

type Ctx = CanvasRenderingContext2D
/** Hình nhỏ của từng việc, cùng thứ tự với VIEC. */
const HINH: readonly TenBieuTuong[] = ['vanBan', 'lich', 'qua', 'nhac', 'nha', 'co']
const lan = (a: number, b: number, u: number) => a + (b - a) * u
/** Lá cờ đích ở cuối ngày dự án xong. */
function veCo(ctx: Ctx, x: number, y1: number, y2: number, co: number, chu: string, c: Palette): void {
  ctx.strokeStyle = c.red
  ctx.lineWidth = 3 * c.line
  ctx.setLineDash([8, 6])
  ctx.beginPath()
  ctx.moveTo(x, y1)
  ctx.lineTo(x, y2)
  ctx.stroke()
  ctx.setLineDash([])
  const [w, h] = [co * 3.4, co * 1.35]
  veKhung(ctx, x - w / 2, y1 - h, w, h, h * 0.3, c.red, c.ink, 2 * c.line)
  ctx.fillStyle = c.surface
  ctx.textAlign = 'center'
  chuVua(ctx, chu, x, y1 - h / 2 + 1, w * 0.88, co * 0.8, c.font, true)
}
export function draw(ctx: Ctx, s: KeVaChoi<Canh>, _p: Params, view: View): void {
  nenPhang(ctx, view)
  const { width: w, height: h, palette: c } = view
  const nay = canhNay(s)
  const cu = s.canh[buocCu(s)]
  const u = vaoBuoc(s)
  const co = coTo(view) * 0.85
  const tren = view.haiHinh === false && w > 480 && h >= 480 ? chuaNut(view) * 0.9 : chuaNut(view)
  const [x0, y0, x1, y1] = [w * 0.02, tren + 4, w * 0.98, h - 10]
  veKhung(ctx, x0 + 4, y0 + 5, x1 - x0, y1 - y0, 12, phaMau(ctx, c.surface, c.ink, 0.25), null)
  veKhung(ctx, x0, y0, x1 - x0, y1 - y0, 12, c.surface, c.ink, 2.4 * c.line)
  const xT = x0 + (x1 - x0) * (w < 480 ? 0.29 : 0.21)
  const o = (x1 - xT - 10) / SO_NGAY
  const cD = Math.min(co * 1.5, (y1 - y0) * 0.12)
  const cCo = co * 1.6
  const yH = y0 + cD + cCo
  const hH = (y1 - yH - 6) / nay.thanh.length
  ctx.textBaseline = 'middle'
  // Hàng số ngày.
  veKhung(ctx, xT, y0 + 4, o * SO_NGAY, cD, 6, phaMau(ctx, c.surface, c.blue, 0.22), null)
  ctx.fillStyle = c.text
  ctx.textAlign = 'right'
  chuVua(ctx, CHU.ngay, xT - 8, y0 + 4 + cD / 2, xT - x0 - 12, co * 0.8, c.font, true)
  ctx.textAlign = 'center'
  for (let i = 0; i < SO_NGAY; i++) chuVua(ctx, String(i + 1), xT + (i + 0.5) * o, y0 + 4 + cD / 2, o * 0.9, co * 0.85, c.font, true)
  nay.thanh.forEach((t, i) => {
    if (t.dang) veKhung(ctx, x0 + 3, yH + i * hH, x1 - x0 - 6, hH, 4, phaMau(ctx, c.surface, c.yellow, 0.35), null)
    else if (i % 2) veKhung(ctx, x0 + 3, yH + i * hH, x1 - x0 - 6, hH, 4, phaMau(ctx, c.surface, c.blue, 0.06), null)
  })
  ctx.strokeStyle = c.grid
  ctx.lineWidth = 1
  ctx.beginPath()
  for (let i = 0; i <= SO_NGAY; i++) {
    ctx.moveTo(xT + i * o, y0 + 4 + cD)
    ctx.lineTo(xT + i * o, y1 - 4)
  }
  ctx.stroke()
  const cao = hH * 0.6
  const day = Math.min(cao * 0.3, o * 0.3)
  const yB = (i: number) => yH + (i + 0.5) * hH - cao / 2 + day * 0.3
  const mau = [c.blue, c.green, c.particle2, c.yellow, c.green, c.blue]
  const cho = (i: number): Thanh => {
    const [a, b] = [cu.thanh[i], nay.thanh[i]]
    if (!b.hien || a.hien === b.hien) return { ...b, bd: lan(a.bd, b.bd, u), kt: lan(a.kt, b.kt, u) }
    const xa = (1 - u) * (SO_NGAY - b.bd) // thanh mới trượt từ mép phải vào
    return { ...b, bd: b.bd + xa, kt: b.kt + xa }
  }
  const tong = lan(cu.tong, nay.tong, u)
  if (tong > 0) veCo(ctx, xT + tong * o, yH - 2, y1 - 6, co, `${CHU.xong}: ${Math.round(tong)}`, c)
  ctx.save()
  ctx.beginPath()
  ctx.rect(x0 + 1, y0, x1 - x0 - 2, y1 - y0)
  ctx.clip()
  nay.thanh.forEach((t, i) => {
    ctx.fillStyle = c.text
    ctx.textAlign = 'right'
    chuVua(ctx, t.ten, xT - 8, yH + (i + 0.5) * hH, xT - x0 - 14, co * 0.88, c.font, true)
    if (!t.hien) return
    const v = cho(i)
    const [x, rong] = [xT + v.bd * o + 2, (v.kt - v.bd) * o - 4]
    const rH = Math.min(cao * 0.36, o * 0.36)
    veHopXien(ctx, x, yB(i), rong, cao, day, t.gang ? c.red : mau[i], c, c.ink, (t.dang ? 3 : 1.8) * c.line)
    // Tem hình việc dán ở đầu thanh.
    veKhung(ctx, x + o * 0.5 - 2 - rH * 1.12, yB(i) + cao / 2 - rH * 1.12, rH * 2.24, rH * 2.24, rH * 0.5, c.surface, null)
    veBieuTuong(ctx, HINH[i], x + o * 0.5 - 2, yB(i) + cao / 2, rH, c)
    if (t.them > 0) {
      const rT = Math.min(rong, t.them * o * (cu.thanh[i].them === t.them ? 1 : u))
      ctx.save()
      ctx.beginPath()
      ctx.rect(x + rong - rT, yB(i), rT, cao)
      ctx.clip()
      ctx.strokeStyle = c.surface
      ctx.lineWidth = 4 * c.line
      ctx.beginPath()
      for (let k = -cao; k < rT; k += 13) {
        ctx.moveTo(x + rong - rT + k, yB(i) + cao)
        ctx.lineTo(x + rong - rT + k + cao, yB(i))
      }
      ctx.stroke()
      ctx.restore()
    }
    if (t.du !== undefined) {
      ctx.textAlign = 'left'
      ctx.fillStyle = c.text
      chuVua(ctx, CHU.du(t.du), xT + v.kt * o + day + 5, yH + (i + 0.5) * hH, o * 2.4, co * 0.85, c.font, true)
    }
  })
  // Mũi tên "xong việc này mới tới việc kia".
  ctx.lineWidth = 3 * c.line
  ctx.globalAlpha = u
  for (const [a, b] of nay.noi) {
    const [ta, tb] = [nay.thanh[a], nay.thanh[b]]
    const [ax, ay, bx, by] = [xT + ta.kt * o - 4, yB(a) + cao, xT + tb.bd * o + Math.min(12, o * 0.3), yB(b) - day * 0.62 - 3]
    ctx.strokeStyle = c.ink
    ctx.fillStyle = c.ink
    ctx.lineJoin = 'round'
    ctx.beginPath()
    ctx.moveTo(ax, ay)
    ctx.quadraticCurveTo(ax, by - (by - ay) * 0.45, bx, by - 6)
    ctx.stroke()
    ctx.beginPath()
    ctx.moveTo(bx, by + 2)
    ctx.lineTo(bx - 7 * c.line, by - 9 * c.line)
    ctx.lineTo(bx + 7 * c.line, by - 9 * c.line)
    ctx.closePath()
    ctx.fill()
  }
  ctx.globalAlpha = 1
  ctx.restore()
}
export const drawPhu = vePhuKe<Canh>
