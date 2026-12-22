// Hàm vẽ dùng chung cho các bài: mũi tên vectơ có nhãn, chữ có viền để dễ đọc trên nền tranh.
import type { Palette } from '../models/types.ts'

/** Vẽ mũi tên từ (x1,y1) đến (x2,y2). Mũi tên quá ngắn thì bỏ qua. */
export function drawArrow(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  width = 4,
): void {
  const dx = x2 - x1
  const dy = y2 - y1
  const len = Math.hypot(dx, dy)
  if (len < 3) return
  const ux = dx / len
  const uy = dy / len
  const head = Math.min(len * 0.6, width * 3.2)
  const bx = x2 - ux * head
  const by = y2 - uy * head
  ctx.save()
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  ctx.strokeStyle = color
  ctx.fillStyle = color
  ctx.lineWidth = width
  ctx.beginPath()
  ctx.moveTo(x1, y1)
  ctx.lineTo(bx, by)
  ctx.stroke()
  ctx.beginPath()
  ctx.moveTo(x2, y2)
  ctx.lineTo(bx - uy * head * 0.55, by + ux * head * 0.55)
  ctx.lineTo(bx + uy * head * 0.55, by - ux * head * 0.55)
  ctx.closePath()
  ctx.fill()
  ctx.restore()
}

/** Đọc màu CSS bất kỳ thành [đỏ, lục, lam] 0–255 (nhờ canvas tự chuẩn hóa về #rrggbb). */
export function mauRgb(ctx: CanvasRenderingContext2D, mau: string): [number, number, number] {
  ctx.save()
  ctx.fillStyle = mau
  const hex = String(ctx.fillStyle)
  ctx.restore()
  const n = hex.startsWith('#') ? parseInt(hex.slice(1), 16) : 0
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}

/** Pha hai màu của giao diện: t = 0 là màu a, t = 1 là màu b. */
export function phaMau(ctx: CanvasRenderingContext2D, a: string, b: string, t: number): string {
  const u = mauRgb(ctx, a)
  const v = mauRgb(ctx, b)
  return `rgb(${u.map((k, i) => Math.round(k + (v[i] - k) * t)).join(', ')})`
}

/** Bảng chữ nhỏ bo góc, góc trên bên trái ở (x, y). Dòng đầu in đậm, to hơn. Trả về kích thước của bảng. */
export function drawBang(ctx: CanvasRenderingContext2D, dong: readonly string[], x: number, y: number, c: Palette, fs: number): { rong: number; cao: number } {
  const phong = (i: number) => (i === 0 ? `bold ${fs}px ${c.font}` : `${fs * 0.88}px ${c.font}`)
  const le = fs * 0.55
  const cao = fs * 1.35
  let rong = 0
  for (let i = 0; i < dong.length; i++) {
    ctx.font = phong(i)
    rong = Math.max(rong, ctx.measureText(dong[i]).width)
  }
  const h = cao * dong.length + le
  ctx.save()
  ctx.fillStyle = c.surface
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 1.5 * c.line
  ctx.beginPath()
  ctx.roundRect(x, y, rong + 2 * le, h, fs * 0.45)
  ctx.fill()
  ctx.stroke()
  ctx.fillStyle = c.text
  ctx.textAlign = 'left'
  ctx.textBaseline = 'middle'
  for (let i = 0; i < dong.length; i++) {
    ctx.font = phong(i)
    ctx.fillText(dong[i], x + le, y + le / 2 + cao * (i + 0.5))
  }
  ctx.restore()
  return { rong: rong + 2 * le, cao: h }
}

/** Màu đã làm đậm để viết chữ: màu tươi của giao diện để nguyên thì chữ quá nhạt (dưới 4,5:1). Nhớ sẵn vì được gọi mỗi khung hình. */
const nhoMauChu = new Map<string, string>()
export function mauChu(ctx: CanvasRenderingContext2D, mau: string, c: Palette): string {
  if (mau === c.text) return mau
  const khoa = mau + c.ink
  let kq = nhoMauChu.get(khoa)
  if (!kq) nhoMauChu.set(khoa, (kq = phaMau(ctx, mau, c.ink, 0.4)))
  return kq
}

/** Chữ có viền màu nền (surface) quanh chữ, đọc được trên mọi nền. Chữ màu tự được làm đậm (xem mauChu). */
export function drawLabel(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  palette: Palette,
  color: string = palette.text,
): void {
  ctx.save()
  ctx.lineJoin = 'round'
  ctx.lineWidth = 4 * palette.line
  ctx.strokeStyle = palette.surface
  ctx.strokeText(text, x, y)
  ctx.fillStyle = mauChu(ctx, color, palette)
  ctx.fillText(text, x, y)
  ctx.restore()
}
