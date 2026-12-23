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
const nhoRgb = new Map<string, readonly [number, number, number]>()
export function mauRgb(ctx: CanvasRenderingContext2D, mau: string): readonly [number, number, number] {
  let kq = nhoRgb.get(mau)
  if (!kq) {
    if (nhoRgb.size > 2000) nhoRgb.clear()
    nhoRgb.set(mau, (kq = docRgb(ctx, mau)))
  }
  return kq
}
function docRgb(ctx: CanvasRenderingContext2D, mau: string): [number, number, number] {
  ctx.save()
  ctx.fillStyle = mau
  const hex = String(ctx.fillStyle)
  ctx.restore()
  const n = hex.startsWith('#') ? parseInt(hex.slice(1), 16) : 0
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}

/**
 * Bề rộng của chữ theo phông đang đặt. Bề rộng tỉ lệ thuận với cỡ chữ (đã đo, lệch dưới 0,001%), nên mỗi chuỗi chỉ đo một lần
 * ở cỡ chuẩn rồi nhân lên. Nhờ vậy dò cỡ chữ vừa khung không bắt trình duyệt dựng phông cho từng cỡ thử.
 */
const CO_CHUAN = 32
const nhoRong = new Map<string, Map<string, number>>()
const nhoPhong = new Map<string, { chuan: string; co: number }>()
export function rongChu(ctx: CanvasRenderingContext2D, chu: string): number {
  const phong = String(ctx.font)
  let p = nhoPhong.get(phong)
  if (!p) {
    if (nhoPhong.size > 2000) nhoPhong.clear()
    const co = parseFloat(/([\d.]+)px/.exec(phong)?.[1] ?? '') || CO_CHUAN
    nhoPhong.set(phong, (p = { chuan: phong.replace(/[\d.]+px/, `${CO_CHUAN}px`), co }))
  }
  return (rongChuan(ctx, p.chuan, chu, phong) * p.co) / CO_CHUAN
}
/** Như `rongChu` nhưng nói thẳng phông và cỡ, khỏi đọc `ctx.font` (trình duyệt phải ghép lại chuỗi phông, gọi vài trăm lần mỗi khung là đáng kể). */
export function rongChuCo(ctx: CanvasRenderingContext2D, chu: string, dam: boolean, co: number, phong: string): number {
  return (rongChuan(ctx, `${dam ? 'bold ' : ''}${CO_CHUAN}px ${phong}`, chu) * co) / CO_CHUAN
}
function rongChuan(ctx: CanvasRenderingContext2D, chuan: string, chu: string, traLai?: string): number {
  let kho = nhoRong.get(chuan)
  if (!kho) nhoRong.set(chuan, (kho = new Map()))
  let rong = kho.get(chu)
  if (rong === undefined) {
    if (kho.size > 3000) kho.clear()
    ctx.font = chuan
    kho.set(chu, (rong = ctx.measureText(chu).width))
    if (traLai !== undefined) ctx.font = traLai
  }
  return rong
}

/**
 * Nhớ kết quả dàn chữ (cỡ chữ vừa khung, chỗ ngắt dòng). Tìm cỡ vừa khung phải đo chữ hàng trăm lần, mà nội dung chỉ đổi
 * khi sang bước mới, nên mỗi khung hình chỉ cần tra lại. `khoa` phải chứa mọi thứ ảnh hưởng tới kết quả.
 */
export function taoNho<T>(toiDa = 200): (khoa: string, tinh: () => T) => T {
  const kho = new Map<string, T>()
  return (khoa, tinh) => {
    let kq = kho.get(khoa)
    if (kq === undefined) {
      if (kho.size >= toiDa) kho.clear()
      kho.set(khoa, (kq = tinh()))
    }
    return kq
  }
}

/** Pha hai màu của giao diện: t = 0 là màu a, t = 1 là màu b. Nhớ kết quả vì mỗi khung hình gọi rất nhiều lần. */
const nhoPha = new Map<string, string>()
export function phaMau(ctx: CanvasRenderingContext2D, a: string, b: string, t: number): string {
  const khoa = `${a}|${b}|${t}`
  let kq = nhoPha.get(khoa)
  if (kq === undefined) {
    if (nhoPha.size > 3000) nhoPha.clear()
    nhoPha.set(khoa, (kq = tinhPha(ctx, a, b, t)))
  }
  return kq
}
function tinhPha(ctx: CanvasRenderingContext2D, a: string, b: string, t: number): string {
  const u = mauRgb(ctx, a)
  const v = mauRgb(ctx, b)
  // Vàng pha thẳng với nền xanh đêm ra màu bùn: chuyển sang hổ phách cho tươi và chữ sáng còn đọc được.
  if (t > 0.1 && t < 0.95 && u[0] + u[1] + u[2] < 200 && v[0] > 200 && v[1] > 140 && v[2] < 120) {
    const m = t ** 0.8
    return `rgb(${[235, 135, 25].map((k, i) => Math.round(k * m + u[i] * (1 - m) * 0.7)).join(', ')})`
  }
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
    rong = Math.max(rong, rongChu(ctx, dong[i]))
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
