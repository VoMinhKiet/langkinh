import type { DiemVe, Palette, Params, View } from '../../../../engine/models/types.ts'
import { drawArrow, drawLabel, mauChu, phaMau, rongChu } from '../../../../engine/views/drawing.ts'
import { veMat } from '../../../../engine/views/nhanVat.ts'
import { BAN_KINH, bomDangLam, KHUNG, KIEU, NUA_KENH, nhanTrenHinh, type MangState } from './model.ts'

const TAU = Math.PI * 2
const coChu = (w: number, h: number, c: Palette) => Math.min(c.fontPx, w / 26, h / 15)
/** Dải trên cùng dành cho tên hình, nút và mái nhà. */
const DAI_TREN = 58

/**
 * Ngoài tế bào ở bên trái, trong tế bào ở bên phải: trục `y` của model (từ ngoài vào trong) nằm ngang trên màn hình,
 * trục `x` của model (dọc theo màng) nằm dọc. Hai chiều co giãn riêng cho vừa khung.
 */
function boCuc(w: number, h: number) {
  const tren = Math.max(DAI_TREN, h * 0.17)
  const duoi = h - Math.max(26, h * 0.12)
  const kx = w / KHUNG.cao
  const ky = (duoi - tren) / KHUNG.rong
  return { tren, duoi, kx, ky, X: (y: number) => y * kx, Y: (x: number) => tren + x * ky, xPin: w - Math.max(24, w * 0.055) }
}

/** Bức tường, hoặc cục pin ATP khi có bơm. */
export function timMang(_s: MangState, p: Params, d: DiemVe): 'tuong' | 'pin' | null {
  const b = boCuc(d.width, d.height)
  if (p.kieu === KIEU.DON_GIAN) return null
  if (p.kieu === KIEU.CHU_DONG && Math.abs(d.x - b.xPin) < 24 && Math.abs(d.y - (b.duoi - 26)) < 34) return 'pin'
  return d.x > b.X(KHUNG.mangTren) - 6 && d.x < b.X(KHUNG.mangDuoi) + 6 && d.y > b.tren && d.y < b.duoi ? 'tuong' : null
}

/** Ngôi nhà tế bào: tường là lớp kép phospholipid, cửa và máy bơm là protein trên màng. */
export function drawMang(ctx: CanvasRenderingContext2D, s: MangState, p: Params, view: View): void {
  const { width: w, height: h, palette: c } = view
  const fs = coChu(w, h, c)
  const b = boCuc(w, h)
  const [xT, xP] = [b.X(KHUNG.mangTren), b.X(KHUNG.mangDuoi)]
  const chu = nhanTrenHinh(s, p)

  ctx.fillStyle = phaMau(ctx, c.surface, c.sky, 0.6)
  ctx.fillRect(0, 0, w, h)
  ctx.fillStyle = phaMau(ctx, c.surface, c.yellow, 0.22)
  ctx.fillRect((xT + xP) / 2, b.tren, w, b.duoi - b.tren)
  veMai(ctx, xT, w, b.tren, c)
  ctx.fillStyle = c.ground
  ctx.fillRect(0, b.duoi, w, h - b.duoi)
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2.2 * c.line
  ctx.beginPath()
  ctx.moveTo(0, b.duoi)
  ctx.lineTo(w, b.duoi)
  ctx.stroke()

  veTuong(ctx, s, b, c)
  for (let i = 0; i < s.protein.length; i++) {
    const y = b.Y(s.protein[i])
    if (p.kieu === KIEU.CHU_DONG) veBom(ctx, xT, xP, y, NUA_KENH * b.ky, bomDangLam(s, i), p.hetATP === 1, c, fs)
    else veCua(ctx, xT, xP, y, NUA_KENH * b.ky, c)
  }

  // Đông phân tử thì vẽ nhỏ lại cho đỡ chồng nhau.
  const r = Math.max(BAN_KINH * Math.min(b.kx, b.ky * 1.25), 8) * Math.min(1, Math.sqrt(60 / Math.max(1, s.n)))
  for (let i = 0; i < s.n; i++) {
    const x = Math.min(w - r - 2, Math.max(r + 2, b.X(s.y[i])))
    const y = Math.min(b.duoi - r - 1, Math.max(b.tren + r + 1, b.Y(s.x[i])))
    vePhanTu(ctx, x, y, r, p.kieu, s.xuyen[i] >= 0, c)
  }
  if (p.kieu === KIEU.CHU_DONG) vePin(ctx, b.xPin, b.duoi - 26, p.hetATP === 1, c, fs)

  ctx.font = `bold ${fs}px ${c.font}`
  ctx.textBaseline = 'middle'
  ctx.textAlign = 'center'
  const y = (b.duoi + h) / 2
  drawLabel(ctx, `${chu.ngoai} ${chu.chat}`, xT / 2, y, c)
  drawLabel(ctx, `${chu.trong} ${chu.chat}`, (xP + w) / 2, y, c)
  drawLabel(ctx, chu.mang, (xT + xP) / 2, y, c)
}

/** Mái nhà trên phần trong tế bào. */
function veMai(ctx: CanvasRenderingContext2D, x: number, w: number, yDuoi: number, c: Palette): void {
  ctx.fillStyle = phaMau(ctx, c.red, c.surface, 0.25)
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2.4 * c.line
  ctx.lineJoin = 'round'
  ctx.beginPath()
  ctx.moveTo(x - 14, yDuoi)
  ctx.lineTo(x + (w - x) * 0.3, Math.max(8, yDuoi * 0.18))
  ctx.lineTo(w + 6, Math.max(8, yDuoi * 0.18))
  ctx.lineTo(w + 6, yDuoi)
  ctx.closePath()
  ctx.fill()
  ctx.stroke()
}

/** Lớp kép phospholipid: hai hàng đầu ưa nước quay ra hai phía, đuôi kị nước quay vào giữa. */
function veTuong(ctx: CanvasRenderingContext2D, s: MangState, b: ReturnType<typeof boCuc>, c: Palette): void {
  const [xT, xP] = [b.X(KHUNG.mangTren), b.X(KHUNG.mangDuoi)]
  const r = Math.min((xP - xT) * 0.13, 9)
  const so = Math.max(4, Math.round((b.duoi - b.tren) / (r * 2.2)))
  const buoc = (b.duoi - b.tren) / so
  const giua = (xT + xP) / 2
  ctx.fillStyle = phaMau(ctx, c.surface, c.yellow, 0.4)
  ctx.fillRect(xT + r, b.tren, xP - xT - 2 * r, b.duoi - b.tren)
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 1.3 * c.line
  ctx.beginPath()
  for (let i = 0; i < so; i++) {
    const y = b.tren + (i + 0.5) * buoc
    if (s.protein.some((x) => Math.abs(b.Y(x) - y) < NUA_KENH * b.ky)) continue
    for (const d of [-0.22, 0.22]) {
      ctx.moveTo(xT + 2 * r, y + d * buoc)
      ctx.lineTo(giua - 2, y + d * buoc * 1.3)
      ctx.moveTo(xP - 2 * r, y + d * buoc)
      ctx.lineTo(giua + 2, y + d * buoc * 1.3)
    }
  }
  ctx.stroke()
  ctx.fillStyle = phaMau(ctx, c.surface, c.green, 0.75)
  ctx.beginPath()
  for (let i = 0; i < so; i++) {
    const y = b.tren + (i + 0.5) * buoc
    for (const x of [xT + r, xP - r]) {
      ctx.moveTo(x + r, y)
      ctx.arc(x, y, r, 0, TAU)
    }
  }
  ctx.fill()
  ctx.stroke()
}

/** Cửa protein: hai trụ và lối đi ở giữa. */
function veCua(ctx: CanvasRenderingContext2D, xT: number, xP: number, y: number, nua: number, c: Palette): void {
  const day = Math.max(5, nua * 0.4)
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2 * c.line
  ctx.fillStyle = c.surface
  ctx.fillRect(xT - 3, y - nua, xP - xT + 6, 2 * nua)
  ctx.fillStyle = phaMau(ctx, c.surface, c.blue, 0.6)
  for (const d of [-1, 1]) {
    ctx.beginPath()
    ctx.roundRect(xT - 4, d < 0 ? y - nua - day * 0.4 : y + nua - day * 0.6, xP - xT + 8, day, day * 0.45)
    ctx.fill()
    ctx.stroke()
  }
}

/** Máy bơm protein: có mặt, thức khi đang làm, ngủ khi hết ATP; mũi tên chỉ một chiều vào trong. */
function veBom(ctx: CanvasRenderingContext2D, xT: number, xP: number, y: number, nua: number, lam: boolean, ngu: boolean, c: Palette, fs: number): void {
  const x = (xT + xP) / 2
  ctx.fillStyle = phaMau(ctx, c.surface, ngu ? c.muted : c.blue, ngu ? 0.3 : lam ? 0.75 : 0.5)
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2.2 * c.line
  ctx.beginPath()
  ctx.roundRect(xT - 6, y - nua * 1.05, xP - xT + 12, nua * 2.1, nua * 0.6)
  ctx.fill()
  ctx.stroke()
  drawArrow(ctx, xT + 2, y + nua * 0.62, xP - 2, y + nua * 0.62, c.ink, 2.4 * c.line)
  veMat(ctx, x, y - nua * 0.25, Math.min(nua * 0.85, (xP - xT) * 0.4), ngu ? 'ngu' : lam ? 'cuoi' : 'vui', c)
  if (lam && !ngu) {
    ctx.font = `bold ${fs * 0.9}px ${c.font}`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    // Thẻ nhỏ gài ở mép trên máy bơm, có nền riêng nên không lẫn vào các hạt của màng.
    const [chu, yT] = ['−1 ATP', y - nua * 1.05]
    const rong = rongChu(ctx, chu) + fs * 0.9
    ctx.fillStyle = c.surface
    ctx.strokeStyle = c.red
    ctx.lineWidth = 2 * c.line
    ctx.beginPath()
    ctx.roundRect(x - rong / 2, yT - fs * 0.75, rong, fs * 1.4, fs * 0.5)
    ctx.fill()
    ctx.stroke()
    ctx.fillStyle = mauChu(ctx, c.red, c)
    ctx.fillText(chu, x, yT)
  }
}

/** Pin ATP, bấm vào để bật tắt nguồn năng lượng. */
function vePin(ctx: CanvasRenderingContext2D, x: number, y: number, het: boolean, c: Palette, fs: number): void {
  const [a, d] = [15, 20]
  ctx.strokeStyle = c.ink
  ctx.lineWidth = 2 * c.line
  ctx.fillStyle = c.surface
  ctx.beginPath()
  ctx.roundRect(x - 5, y - d - 5, 10, 6, 2)
  ctx.roundRect(x - a, y - d, 2 * a, 2 * d, 5)
  ctx.fill()
  ctx.stroke()
  if (!het) {
    ctx.fillStyle = c.yellow
    ctx.beginPath()
    ctx.roundRect(x - a + 3, y - d + 6, 2 * a - 6, 2 * d - 9, 3)
    ctx.fill()
  }
  ctx.fillStyle = c.text
  ctx.font = `bold ${Math.min(fs, 12)}px ${c.font}`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(het ? '0' : 'ATP', x, y + 2)
}

/** O₂: hai hình tròn dính nhau. Glucose: lục giác. Ion: hình tròn có dấu cộng. */
function vePhanTu(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, kieu: number, dangQua: boolean, c: Palette): void {
  ctx.strokeStyle = c.ink
  ctx.lineWidth = Math.min(1.8 * c.line, r * 0.2)
  if (kieu === KIEU.DON_GIAN) {
    ctx.fillStyle = phaMau(ctx, c.red, c.surface, 0.2)
    for (const d of [0.55, -0.35]) {
      ctx.beginPath()
      ctx.arc(x + d * r, y, r * 0.78, 0, TAU)
      ctx.fill()
      ctx.stroke()
    }
    if (r >= 7) veMat(ctx, x - r * 0.35, y, r * 0.72, dangQua ? 'cuoi' : 'vui', c)
    return
  }
  ctx.fillStyle = kieu === KIEU.TANG_CUONG ? phaMau(ctx, c.yellow, c.red, 0.25) : phaMau(ctx, c.surface, c.particle2, 0.55)
  ctx.beginPath()
  if (kieu === KIEU.TANG_CUONG) {
    for (let i = 0; i < 6; i++) ctx.lineTo(x + Math.cos((i / 6) * TAU) * r * 1.1, y + Math.sin((i / 6) * TAU) * r * 1.1)
    ctx.closePath()
  } else ctx.arc(x, y, r, 0, TAU)
  ctx.fill()
  ctx.stroke()
  if (r >= 7) veMat(ctx, x, y, r * 0.95, dangQua ? 'cuoi' : 'vui', c)
  if (kieu === KIEU.CHU_DONG) {
    // Dấu cộng nhỏ ở góc: ion mang điện.
    const [px, py, q] = [x + r * 0.85, y - r * 0.85, r * 0.42]
    ctx.fillStyle = c.surface
    ctx.beginPath()
    ctx.arc(px, py, q, 0, TAU)
    ctx.fill()
    ctx.stroke()
    ctx.beginPath()
    ctx.moveTo(px - q * 0.55, py)
    ctx.lineTo(px + q * 0.55, py)
    ctx.moveTo(px, py - q * 0.55)
    ctx.lineTo(px, py + q * 0.55)
    ctx.stroke()
  }
}

/** Hình thứ hai: số phân tử hai bên theo thời gian. Ngoài là nét liền, trong là nét đứt. */
export function drawHaiBen(ctx: CanvasRenderingContext2D, s: MangState, p: Params, view: View): void {
  const { width: w, height: h, palette: c } = view
  const fs = coChu(w, h, c)
  const chu = nhanTrenHinh(s, p)
  ctx.fillStyle = phaMau(ctx, c.surface, c.sky, 0.25)
  ctx.fillRect(0, 0, w, h)
  const tren = Math.max(DAI_TREN, 14 + c.fontPx * 2.6) + (p.kieu === KIEU.CHU_DONG ? fs * 1.6 : 0)
  const [x0, y0] = [fs * 2.6, h - fs * 2.2]
  const phai = w - fs * 6.2 // chừa chỗ ghi tên hai đường ở đầu mút
  const tMax = Math.max(20, s.t)
  const X = (t: number) => x0 + ((phai - x0) * t) / tMax
  const Y = (n: number) => y0 - ((y0 - tren) * n) / Math.max(1, s.n)
  // Vạch giữa: mức hai bên bằng nhau.
  ctx.strokeStyle = c.muted
  ctx.lineWidth = 1.4 * c.line
  ctx.setLineDash([4 * c.line, 5 * c.line])
  ctx.beginPath()
  ctx.moveTo(x0, Y(s.n / 2))
  ctx.lineTo(phai, Y(s.n / 2))
  ctx.stroke()
  ctx.setLineDash([])
  drawArrow(ctx, x0, y0, w - fs * 0.6, y0, c.ink, 2 * c.line)
  drawArrow(ctx, x0, y0, x0, tren - fs * 0.6, c.ink, 2 * c.line)
  ctx.font = `${fs * 0.88}px ${c.font}`
  ctx.textBaseline = 'middle'
  ctx.textAlign = 'right'
  drawLabel(ctx, String(s.n), x0 - fs * 0.5, Y(s.n), c)
  drawLabel(ctx, '0', x0 - fs * 0.5, y0, c)
  if (s.n % 2 === 0 && s.n > 0) drawLabel(ctx, String(s.n / 2), x0 - fs * 0.5, Y(s.n / 2), c)
  drawLabel(ctx, 't (s)', w - fs * 0.8, y0 + fs * 1.1, c)
  ctx.textAlign = 'center'
  const chia = tMax > 200 ? 100 : tMax > 80 ? 40 : tMax > 40 ? 20 : 5
  for (let t = chia; t <= tMax; t += chia) if (X(t) < w - fs * 5) drawLabel(ctx, String(t), X(t), y0 + fs * 1.1, c)

  ctx.lineWidth = 3.4 * c.line
  ctx.lineJoin = 'round'
  for (const [mau, dut, gt] of [[c.blue, false, (n: number) => s.n - n], [c.red, true, (n: number) => n]] as const) {
    ctx.strokeStyle = mau
    ctx.setLineDash(dut ? [9 * c.line, 5 * c.line] : [])
    ctx.beginPath()
    s.mau.forEach((n, i) => ctx.lineTo(X(Math.min(s.t, i * s.mauDt)), Y(gt(n))))
    ctx.lineTo(X(s.t), Y(gt(s.nTrong)))
    ctx.stroke()
  }
  ctx.setLineDash([])
  // Hai nhãn ở đầu mút; gần nhau thì tách ra cho khỏi chồng.
  let [yN, yT] = [Y(s.nNgoai), Y(s.nTrong)]
  const gan = fs * 1.3 - Math.abs(yN - yT)
  if (gan > 0) {
    const d = yN <= yT ? -gan / 2 : gan / 2
    yN += d
    yT -= d
  }
  ctx.font = `bold ${fs}px ${c.font}`
  ctx.textAlign = 'left'
  drawLabel(ctx, chu.ngoai, X(s.t) + fs * 0.5, yN, c, c.blue)
  drawLabel(ctx, chu.trong, X(s.t) + fs * 0.5, yT, c, c.red)
  if (p.kieu === KIEU.CHU_DONG) drawLabel(ctx, chu.atp, x0 + fs, tren - fs * 1.1, c)
}
