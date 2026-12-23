// Đồ vật và nhân vật hoạt hình dùng chung cho các bài Tin học: bạn nhỏ, máy tính, điện thoại, robot, thư, tệp, thư mục... Mỗi hình vẽ quanh tâm (x, y).
import type { Palette } from '../models/types.ts'
import { phaMau } from './drawing.ts'
import { mauSang, mauToi } from './khoi3d.ts'
import { veBongDat } from './veKhoiXien.ts'
import { veMat, type NetMat } from './nhanVat.ts'
import { veKhung } from './veTin.ts'

type Ctx = CanvasRenderingContext2D
const net = (c: Palette, r: number) => Math.max(1.4, Math.min(3, r * 0.07)) * Math.max(1, c.line * 0.9)

/** Màu áo, để các bạn nhỏ khác nhau. */
export const MAU_AO = ['red', 'blue', 'green', 'yellow', 'accent', 'particle2'] as const

/** Bạn nhỏ đứng, chân chạm đất ở (x, y), cao `cao` pixel. Bạn cao thấp khác nhau thì thân dài ngắn khác nhau, đầu giữ nguyên cỡ `dau`. */
export function veBanNho(ctx: Ctx, x: number, y: number, cao: number, dau: number, ao: string, nm: NetMat, c: Palette, toc = 0): void {
  c = mauNguoi(ctx, c)
  const r = dau / 2
  const than = cao - dau
  ctx.save()
  ctx.strokeStyle = c.ink
  ctx.lineWidth = net(c, r)
  ctx.lineJoin = 'round'
  ctx.lineCap = 'round'
  const chan = Math.max(3, than * 0.3)
  // Chân và giày.
  for (const h of [-1, 1]) {
    ctx.beginPath()
    ctx.moveTo(x + h * r * 0.3, y - chan)
    ctx.lineTo(x + h * r * 0.3, y - r * 0.1)
    ctx.stroke()
    ctx.fillStyle = c.ink
    ctx.beginPath()
    ctx.ellipse(x + h * r * 0.42, y - r * 0.08, r * 0.26, r * 0.13, 0, 0, Math.PI * 2)
    ctx.fill()
  }
  // Áo.
  ctx.fillStyle = ao
  ctx.beginPath()
  ctx.moveTo(x - r * 0.42, y - than - r * 0.05)
  ctx.lineTo(x + r * 0.42, y - than - r * 0.05)
  ctx.lineTo(x + r * 0.62, y - chan)
  ctx.lineTo(x - r * 0.62, y - chan)
  ctx.closePath()
  ctx.fill()
  ctx.stroke()
  // Tay.
  for (const h of [-1, 1]) {
    ctx.beginPath()
    ctx.moveTo(x + h * r * 0.45, y - than * 0.92)
    ctx.quadraticCurveTo(x + h * r * 0.95, y - than * 0.75, x + h * r * 0.8, y - Math.max(chan, than * 0.45))
    ctx.stroke()
  }
  veDau(ctx, x, y - than - r * 0.92, r, nm, c, toc)
  ctx.restore()
}

/** Người thì tóc luôn sẫm, da luôn sáng, kể cả khi hình có phông tối. */
const mauNguoi = (ctx: Ctx, c: Palette): Palette => ({ ...c, ink: mauToi(ctx, c), surface: mauSang(ctx, c) })

/** Chỉ cái đầu bạn nhỏ. `toc`: 0 tóc ngắn, 1 hai bím, 2 đội mũ. */
export function veDau(ctx: Ctx, x: number, y: number, r: number, nm: NetMat, c: Palette, toc = 0): void {
  c = mauNguoi(ctx, c)
  const da = phaMau(ctx, phaMau(ctx, c.yellow, c.red, 0.12), c.surface, 0.55)
  const mauToc = phaMau(ctx, c.ink, c.red, 0.12)
  ctx.save()
  ctx.strokeStyle = c.ink
  ctx.lineWidth = net(c, r)
  ctx.lineJoin = 'round'
  if (toc === 1) {
    ctx.fillStyle = mauToc
    for (const h of [-1, 1]) {
      ctx.beginPath()
      ctx.ellipse(x + h * r * 1.05, y + r * 0.25, r * 0.24, r * 0.45, h * -0.3, 0, Math.PI * 2)
      ctx.fill()
      ctx.stroke()
    }
  }
  // Da sáng ở phía có nắng, sẫm dần xuống cằm cho đầu tròn khối.
  const g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.3, r * 0.1, x, y, r * 1.1)
  g.addColorStop(0, phaMau(ctx, da, c.surface, 0.35))
  g.addColorStop(1, phaMau(ctx, da, c.red, 0.2))
  ctx.fillStyle = g
  ctx.beginPath()
  ctx.arc(x, y, r, 0, Math.PI * 2)
  ctx.fill()
  ctx.stroke()
  ctx.fillStyle = toc === 2 ? c.red : mauToc
  ctx.beginPath()
  ctx.arc(x, y, r, Math.PI * 1.08, Math.PI * 1.92)
  ctx.quadraticCurveTo(x, y - r * (toc === 2 ? 0.15 : 0.5), x - r * 0.97, y - r * 0.25)
  ctx.closePath()
  ctx.fill()
  ctx.stroke()
  // Vệt bóng trên tóc.
  ctx.strokeStyle = phaMau(ctx, toc === 2 ? c.red : mauToc, c.surface, 0.45)
  ctx.lineWidth = r * 0.09
  ctx.lineCap = 'round'
  ctx.beginPath()
  ctx.arc(x, y, r * 0.8, Math.PI * 1.22, Math.PI * 1.42)
  ctx.stroke()
  veMat(ctx, x, y + r * 0.2, r * 0.9, nm, c)
  ctx.restore()
}

/** Máy tính để bàn có mặt. `r` là nửa bề ngang màn hình. */
export function veMayTinh(ctx: Ctx, x: number, y: number, r: number, nm: NetMat | null, c: Palette, man: string = c.sky): void {
  ctx.save()
  const n = net(c, r)
  veKhung(ctx, x - r * 0.22, y + r * 0.6, r * 0.44, r * 0.32, 2, c.grid, c.ink, n)
  veKhung(ctx, x - r * 0.55, y + r * 0.88, r * 1.1, r * 0.16, r * 0.08, c.grid, c.ink, n)
  veKhung(ctx, x - r, y - r * 0.72, r * 2, r * 1.36, r * 0.16, c.surface, c.ink, n)
  veKhung(ctx, x - r * 0.86, y - r * 0.59, r * 1.72, r * 1.1, r * 0.08, man, c.ink, n * 0.7)
  if (nm) veMat(ctx, x, y - r * 0.05, r * 0.56, nm, c)
  ctx.restore()
}

/** Máy tính xách tay có mặt. */
export function veLaptop(ctx: Ctx, x: number, y: number, r: number, nm: NetMat | null, c: Palette, man: string = c.sky): void {
  ctx.save()
  const n = net(c, r)
  veKhung(ctx, x - r * 0.82, y - r * 0.8, r * 1.64, r * 1.16, r * 0.12, c.surface, c.ink, n)
  veKhung(ctx, x - r * 0.7, y - r * 0.68, r * 1.4, r * 0.92, r * 0.06, man, c.ink, n * 0.7)
  if (nm) veMat(ctx, x, y - r * 0.24, r * 0.48, nm, c)
  ctx.fillStyle = c.grid
  ctx.strokeStyle = c.ink
  ctx.lineWidth = n
  ctx.beginPath()
  ctx.moveTo(x - r * 0.82, y + r * 0.36)
  ctx.lineTo(x + r * 0.82, y + r * 0.36)
  ctx.lineTo(x + r * 1.05, y + r * 0.64)
  ctx.lineTo(x - r * 1.05, y + r * 0.64)
  ctx.closePath()
  ctx.fill()
  ctx.stroke()
  ctx.restore()
}

/** Điện thoại có mặt; `r` là nửa chiều cao. */
export function veDienThoai(ctx: Ctx, x: number, y: number, r: number, nm: NetMat | null, c: Palette, man: string = c.sky): void {
  ctx.save()
  const n = net(c, r)
  veKhung(ctx, x - r * 0.56, y - r, r * 1.12, r * 2, r * 0.2, c.ink, c.ink, n)
  veKhung(ctx, x - r * 0.46, y - r * 0.82, r * 0.92, r * 1.52, r * 0.08, man, null)
  if (nm) veMat(ctx, x, y - r * 0.1, r * 0.4, nm, c)
  ctx.fillStyle = c.surface
  ctx.beginPath()
  ctx.arc(x, y + r * 0.85, r * 0.07, 0, Math.PI * 2)
  ctx.fill()
  ctx.restore()
}

/** Máy chủ: ba ngăn có đèn, mặt ở ngăn trên. */
export function veMayChu(ctx: Ctx, x: number, y: number, r: number, nm: NetMat | null, c: Palette, mau: string = c.blue): void {
  ctx.save()
  const n = net(c, r)
  const w = r * 1.35
  veKhung(ctx, x - w / 2, y - r, w, r * 2, r * 0.14, phaMau(ctx, mau, c.surface, 0.55), c.ink, n)
  ctx.strokeStyle = c.ink
  ctx.lineWidth = n * 0.8
  for (const k of [0.25, 0.62]) {
    ctx.beginPath()
    ctx.moveTo(x - w / 2, y + r * k)
    ctx.lineTo(x + w / 2, y + r * k)
    ctx.stroke()
  }
  for (const [k, m] of [[0.44, c.green], [0.81, c.yellow]] as const) {
    ctx.fillStyle = m
    ctx.beginPath()
    ctx.arc(x - w * 0.32, y + r * k, r * 0.08, 0, Math.PI * 2)
    ctx.fill()
    ctx.stroke()
    ctx.beginPath()
    ctx.moveTo(x - w * 0.12, y + r * k)
    ctx.lineTo(x + w * 0.36, y + r * k)
    ctx.stroke()
  }
  if (nm) veMat(ctx, x, y - r * 0.38, r * 0.5, nm, c)
  ctx.restore()
}

/** Bộ định tuyến: hộp dẹt có râu. */
export function veRouter(ctx: Ctx, x: number, y: number, r: number, nm: NetMat | null, c: Palette, mau: string = c.green): void {
  ctx.save()
  const n = net(c, r)
  ctx.strokeStyle = c.ink
  ctx.lineWidth = n * 1.3
  ctx.lineCap = 'round'
  for (const h of [-1, 1]) {
    ctx.beginPath()
    ctx.moveTo(x + h * r * 0.6, y - r * 0.3)
    ctx.lineTo(x + h * r * 0.78, y - r * 1.05)
    ctx.stroke()
  }
  veKhung(ctx, x - r, y - r * 0.42, r * 2, r * 0.95, r * 0.28, phaMau(ctx, mau, c.surface, 0.4), c.ink, n)
  if (nm) veMat(ctx, x, y + r * 0.02, r * 0.5, nm, c)
  ctx.restore()
}

/** Bộ chia mạng: hộp dẹt có dãy cổng. */
export function veSwitch(ctx: Ctx, x: number, y: number, r: number, c: Palette, mau: string = c.yellow, soCong = 5): void {
  ctx.save()
  const n = net(c, r)
  veKhung(ctx, x - r * 1.15, y - r * 0.38, r * 2.3, r * 0.76, r * 0.14, phaMau(ctx, mau, c.surface, 0.35), c.ink, n)
  const b = (r * 1.9) / soCong
  for (let i = 0; i < soCong; i++) veKhung(ctx, x - r * 0.95 + i * b + b * 0.14, y - r * 0.12, b * 0.72, r * 0.3, 2, c.ink, null)
  ctx.restore()
}

/** Robot nhỏ: đầu vuông có râu. */
export function veRobot(ctx: Ctx, x: number, y: number, r: number, nm: NetMat, c: Palette, mau: string = c.blue): void {
  ctx.save()
  const n = net(c, r)
  ctx.strokeStyle = c.ink
  ctx.fillStyle = c.red
  ctx.lineWidth = n
  ctx.beginPath()
  ctx.moveTo(x, y - r * 0.8)
  ctx.lineTo(x, y - r * 1.1)
  ctx.stroke()
  ctx.beginPath()
  ctx.arc(x, y - r * 1.18, r * 0.13, 0, Math.PI * 2)
  ctx.fill()
  ctx.stroke()
  for (const h of [-1, 1]) veKhung(ctx, x + h * r * 0.98 - r * 0.12, y - r * 0.25, r * 0.24, r * 0.5, r * 0.08, c.grid, c.ink, n)
  veKhung(ctx, x - r * 0.9, y - r * 0.8, r * 1.8, r * 1.6, r * 0.3, phaMau(ctx, mau, c.surface, 0.5), c.ink, n)
  veKhung(ctx, x - r * 0.66, y - r * 0.55, r * 1.32, r * 1.1, r * 0.2, c.surface, c.ink, n * 0.7)
  veMat(ctx, x, y - r * 0.02, r * 0.62, nm, c)
  ctx.restore()
}

/** Lá thư. */
export function veThu(ctx: Ctx, x: number, y: number, r: number, c: Palette, mau: string = c.surface): void {
  ctx.save()
  const n = net(c, r)
  veKhung(ctx, x - r, y - r * 0.66, r * 2, r * 1.32, r * 0.1, mau, c.ink, n)
  ctx.beginPath()
  ctx.moveTo(x - r * 0.94, y - r * 0.58)
  ctx.lineTo(x, y + r * 0.14)
  ctx.lineTo(x + r * 0.94, y - r * 0.58)
  ctx.strokeStyle = c.ink
  ctx.lineWidth = n
  ctx.lineJoin = 'round'
  ctx.stroke()
  ctx.restore()
}

/** Tờ giấy gập góc: tệp dữ liệu. */
export function veTep(ctx: Ctx, x: number, y: number, r: number, c: Palette, mau: string = c.surface): void {
  ctx.save()
  const w = r * 0.78
  const g = r * 0.42
  ctx.fillStyle = mau
  ctx.strokeStyle = c.ink
  ctx.lineWidth = net(c, r)
  ctx.lineJoin = 'round'
  ctx.beginPath()
  ctx.moveTo(x - w, y - r)
  ctx.lineTo(x + w - g, y - r)
  ctx.lineTo(x + w, y - r + g)
  ctx.lineTo(x + w, y + r)
  ctx.lineTo(x - w, y + r)
  ctx.closePath()
  ctx.fill()
  ctx.stroke()
  ctx.beginPath()
  ctx.moveTo(x + w - g, y - r)
  ctx.lineTo(x + w - g, y - r + g)
  ctx.lineTo(x + w, y - r + g)
  ctx.stroke()
  ctx.restore()
}

/** Thư mục màu vàng. */
export function veThuMuc(ctx: Ctx, x: number, y: number, r: number, c: Palette, mau: string = c.yellow): void {
  ctx.save()
  ctx.fillStyle = mau
  ctx.strokeStyle = c.ink
  ctx.lineWidth = net(c, r)
  ctx.lineJoin = 'round'
  ctx.beginPath()
  ctx.moveTo(x - r, y - r * 0.7)
  ctx.lineTo(x - r * 0.25, y - r * 0.7)
  ctx.lineTo(x - r * 0.05, y - r * 0.45)
  ctx.lineTo(x + r, y - r * 0.45)
  ctx.lineTo(x + r, y + r * 0.7)
  ctx.lineTo(x - r, y + r * 0.7)
  ctx.closePath()
  ctx.fill()
  ctx.stroke()
  ctx.beginPath()
  ctx.moveTo(x - r, y - r * 0.2)
  ctx.lineTo(x + r, y - r * 0.2)
  ctx.stroke()
  ctx.restore()
}

/** Dấu đúng (V) hoặc sai (X) trong vòng tròn. */
export function veDauDungSai(ctx: Ctx, x: number, y: number, r: number, dung: boolean, c: Palette): void {
  ctx.save()
  ctx.fillStyle = dung ? c.green : c.red
  ctx.strokeStyle = c.ink
  ctx.lineWidth = net(c, r)
  ctx.beginPath()
  ctx.arc(x, y, r, 0, Math.PI * 2)
  ctx.fill()
  ctx.stroke()
  ctx.strokeStyle = c.surface
  ctx.lineWidth = r * 0.26
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  ctx.beginPath()
  if (dung) {
    ctx.moveTo(x - r * 0.45, y + r * 0.02)
    ctx.lineTo(x - r * 0.1, y + r * 0.38)
    ctx.lineTo(x + r * 0.48, y - r * 0.35)
  } else {
    ctx.moveTo(x - r * 0.36, y - r * 0.36)
    ctx.lineTo(x + r * 0.36, y + r * 0.36)
    ctx.moveTo(x + r * 0.36, y - r * 0.36)
    ctx.lineTo(x - r * 0.36, y + r * 0.36)
  }
  ctx.stroke()
  ctx.restore()
}

/** Ổ khóa đóng hoặc mở. */
export function veKhoa(ctx: Ctx, x: number, y: number, r: number, dong: boolean, c: Palette, mau: string = c.yellow): void {
  ctx.save()
  ctx.strokeStyle = c.ink
  ctx.lineWidth = r * 0.22
  ctx.beginPath()
  const cx = dong ? x : x + r * 0.55
  ctx.arc(cx, y - r * 0.35, r * 0.45, Math.PI, 0)
  ctx.lineTo(cx + r * 0.45, y)
  if (dong) {
    ctx.moveTo(cx - r * 0.45, y - r * 0.35)
    ctx.lineTo(cx - r * 0.45, y)
  }
  ctx.stroke()
  veKhung(ctx, x - r * 0.75, y - r * 0.05, r * 1.5, r * 1.05, r * 0.2, mau, c.ink, net(c, r))
  ctx.fillStyle = c.ink
  ctx.beginPath()
  ctx.arc(x, y + r * 0.38, r * 0.15, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillRect(x - r * 0.06, y + r * 0.4, r * 0.12, r * 0.32)
  ctx.restore()
}

/** Bong bóng lời thoại, đuôi chỉ về (tx, ty). Đuôi tự mọc ra ở cạnh gần điểm đó nhất. */
export function veLoiThoai(ctx: Ctx, x: number, y: number, w: number, h: number, tx: number, ty: number, c: Palette, nen: string = c.surface): void {
  ctx.save()
  const ngang = tx < x || tx > x + w
  const nua = Math.min(h * 0.18, w * 0.12)
  const kep = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v))
  // Hai gốc của đuôi nằm trên cạnh bên (đuôi chỉ sang ngang) hoặc cạnh trên, dưới.
  const [gx, gy] = ngang ? [tx < x ? x : x + w, kep(ty, y + h * 0.4, y + h * 0.6)] : [kep(tx, x + h * 0.35, x + w - h * 0.35), ty > y + h / 2 ? y + h : y]
  const [dx, dy] = ngang ? [0, nua] : [nua, 0]
  veKhung(ctx, x, y, w, h, Math.min(w, h) * 0.24, nen, c.ink, 2 * c.line)
  ctx.beginPath()
  ctx.moveTo(gx - dx, gy - dy)
  ctx.lineTo(tx, ty)
  ctx.lineTo(gx + dx, gy + dy)
  ctx.fillStyle = nen
  ctx.fill()
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2 * c.line
  ctx.lineJoin = 'round'
  ctx.stroke()
  // Xóa đoạn viền giữa hai gốc cho đuôi liền với bong bóng.
  ctx.strokeStyle = nen
  ctx.lineWidth = 3.4 * c.line
  ctx.beginPath()
  ctx.moveTo(gx - dx * 0.72, gy - dy * 0.72)
  ctx.lineTo(gx + dx * 0.72, gy + dy * 0.72)
  ctx.stroke()
  ctx.restore()
}

/** Thân mèo ngồi, đuôi cong; đầu mèo là vật `meo` đặt chồng lên trên. */
export function veThanMeo(ctx: Ctx, x: number, y: number, r: number, c: Palette): void {
  const mau = phaMau(ctx, c.yellow, c.red, 0.12)
  veBongDat(ctx, x, y + r * 1.02, r * 1.1, c)
  ctx.lineCap = 'round'
  for (const [m, n] of [[c.ink, r * 0.34], [mau, r * 0.34 - 4 * c.line]] as const) {
    ctx.strokeStyle = m
    ctx.lineWidth = n
    ctx.beginPath()
    ctx.moveTo(x - r * 0.5, y + r * 0.85)
    ctx.bezierCurveTo(x - r * 1.5, y + r * 0.9, x - r * 1.35, y - r * 0.05, x - r * 1.05, y - r * 0.1)
    ctx.stroke()
  }
  ctx.fillStyle = mau
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2.4 * c.line
  ctx.beginPath()
  ctx.ellipse(x, y + r * 0.25, r * 0.68, r * 0.8, 0, 0, Math.PI * 2)
  ctx.fill()
  ctx.stroke()
  ctx.fillStyle = c.surface
  ctx.beginPath()
  ctx.ellipse(x, y + r * 0.4, r * 0.36, r * 0.5, 0, 0, Math.PI * 2)
  ctx.fill()
  for (const p of [-1, 1]) {
    ctx.fillStyle = mau
    ctx.beginPath()
    ctx.ellipse(x + p * r * 0.38, y + r * 0.95, r * 0.3, r * 0.17, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.stroke()
  }
}
