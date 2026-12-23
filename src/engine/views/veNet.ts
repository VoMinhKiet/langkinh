import type { DiemLaser, MucBut, Net } from '../models/giang.ts'

function duongNet(ctx: CanvasRenderingContext2D, n: Net, w: number, h: number, day: number): void {
  const d = n.diem
  const [x0, y0] = [d[0] * w, d[1] * h]
  ctx.beginPath()
  if (n.kieu === 'tuDo') {
    ctx.moveTo(x0, y0)
    // Nối qua trung điểm bằng đường cong nên nét không gãy khúc.
    for (let i = 2; i < d.length - 2; i += 2) ctx.quadraticCurveTo(d[i] * w, d[i + 1] * h, ((d[i] + d[i + 2]) / 2) * w, ((d[i + 1] + d[i + 3]) / 2) * h)
    ctx.lineTo(d[d.length - 2] * w + (d.length === 2 ? 0.01 : 0), d[d.length - 1] * h)
    return
  }
  if (d.length < 4) return
  const [x1, y1] = [d[2] * w, d[3] * h]
  if (n.kieu === 'khoanh') {
    ctx.ellipse((x0 + x1) / 2, (y0 + y1) / 2, Math.abs(x1 - x0) / 2, Math.abs(y1 - y0) / 2, 0, 0, Math.PI * 2)
    return
  }
  const goc = Math.atan2(y1 - y0, x1 - x0)
  const dau = Math.min(day * 4.5, Math.hypot(x1 - x0, y1 - y0) * 0.5)
  ctx.moveTo(x0, y0)
  ctx.lineTo(x1, y1)
  for (const k of [-1, 1]) {
    ctx.moveTo(x1, y1)
    ctx.lineTo(x1 - dau * Math.cos(goc + k * 0.55), y1 - dau * Math.sin(goc + k * 0.55))
  }
}

/** Vẽ mọi nét bút lên lớp phủ trong suốt. `day`: độ dày nét tính bằng pixel. */
export function veCacNet(ctx: CanvasRenderingContext2D, cac: readonly Net[], w: number, h: number, muc: MucBut, day: number): void {
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  for (const n of cac) {
    duongNet(ctx, n, w, h, day)
    ctx.strokeStyle = muc.vien
    ctx.lineWidth = day + 3
    ctx.stroke()
    ctx.strokeStyle = muc[n.mau]
    ctx.lineWidth = day
    ctx.stroke()
  }
}

/** Vệt laser: đoạn đuôi mảnh và nhạt dần, đầu là chấm sáng. `vet` xếp cũ trước mới sau. */
export function veLaser(ctx: CanvasRenderingContext2D, vet: readonly DiemLaser[], mau: string, loi: string, co: number): void {
  ctx.lineCap = 'round'
  ctx.strokeStyle = mau
  for (let i = 1; i < vet.length; i++) {
    const m = 1 - vet[i].tuoi
    ctx.globalAlpha = m * 0.7
    ctx.lineWidth = co * 0.4 + co * 0.8 * m
    ctx.beginPath()
    ctx.moveTo(vet[i - 1].x, vet[i - 1].y)
    ctx.lineTo(vet[i].x, vet[i].y)
    ctx.stroke()
  }
  const dau = vet[vet.length - 1]
  const cham = (r: number, m: string, a: number) => {
    ctx.globalAlpha = a
    ctx.fillStyle = m
    ctx.beginPath()
    ctx.arc(dau.x, dau.y, r, 0, Math.PI * 2)
    ctx.fill()
  }
  cham(co * 2, mau, 0.25)
  cham(co, mau, 1)
  cham(co * 0.4, loi, 1)
  ctx.globalAlpha = 1
}
